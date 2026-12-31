#!/usr/bin/env node
// Turns the text of an SVG figure into outlines (shapes) of the site's fonts.
//
// Why: a figure shown through <img> cannot use the fonts the site serves. Its
// text is drawn in whatever font the reader's machine has, so the letters and
// their widths differ per machine. As outlines the letters are shapes, the same
// for every reader, on screen and in print.
//
// The figure with its text is kept in figure-sources/ and is the file to edit.
// This script writes the figure with outlines to the same path under static/,
// which is the file the site shows:
//
//   figure-sources/img/x/figure.svg  ->  static/img/x/figure.svg
//
// Usage:
//   node scripts/svg_text_to_outlines.mjs --fonts <folder> [figure-sources/....svg ...]
//
//   --fonts  a folder with IBM's font files in WOFF, TTF or OTF format (not
//            WOFF2: Inkscape cannot read it, and the site has only that format).
//            May be given more than once. How to get them: DEV_WORKFLOW.md,
//            section "Figures With Text".
//   Without a figure, every SVG under figure-sources/ is converted.
//
// Needs Inkscape and fontconfig's fc-list on the PATH. Inkscape gets to see the
// fonts in --fonts only, and the script stops at a figure that
//   - names a font that is not among them, or names no font at all;
//   - has a character that none of the fonts it names contains;
//   - links to an image file (Inkscape would rewrite the link).
// These checks read the usual ways of naming a font. They do not follow every
// style rule to every piece of text, so look at the figure after converting it.

import {spawnSync} from 'node:child_process';
import {copyFileSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, renameSync, rmSync, statSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {basename, dirname, extname, join, relative, resolve, sep} from 'node:path';
import {fileURLToPath} from 'node:url';
import {inflateSync} from 'node:zlib';

const SITE = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SOURCES = join(SITE, 'figure-sources');
const STATIC = join(SITE, 'static');

let work = null;

function fail(message) {
  console.error(`svg_text_to_outlines: ${message}`);
  if (work) {
    rmSync(work, {recursive: true, force: true});
  }
  process.exit(1);
}

// A WOFF file is an ordinary font file with each table compressed on its own.
// This writes the ordinary file back (the layout is in the WOFF 1.0 and
// OpenType specifications).
function woffToSfnt(woff) {
  if (woff.readUInt32BE(0) !== 0x774f4646) {
    throw new Error('not a WOFF file');
  }
  const flavor = woff.readUInt32BE(4);
  const count = woff.readUInt16BE(12);
  const tables = [];
  for (let i = 0; i < count; i++) {
    const at = 44 + 20 * i;
    const offset = woff.readUInt32BE(at + 4);
    const packedLength = woff.readUInt32BE(at + 8);
    const length = woff.readUInt32BE(at + 12);
    const packed = woff.subarray(offset, offset + packedLength);
    const data = packedLength < length ? inflateSync(packed) : packed;
    if (data.length !== length) {
      throw new Error('a table has the wrong length');
    }
    tables.push({tag: woff.subarray(at, at + 4), checksum: woff.readUInt32BE(at + 16), data});
  }
  const power = 2 ** Math.floor(Math.log2(count));
  const head = Buffer.alloc(12 + 16 * count);
  head.writeUInt32BE(flavor, 0);
  head.writeUInt16BE(count, 4);
  head.writeUInt16BE(power * 16, 6);
  head.writeUInt16BE(Math.log2(power), 8);
  head.writeUInt16BE(count * 16 - power * 16, 10);
  const parts = [head];
  let position = head.length;
  let headTable = -1;
  tables.forEach((table, i) => {
    const at = 12 + 16 * i;
    table.tag.copy(head, at);
    head.writeUInt32BE(table.checksum, at + 4);
    head.writeUInt32BE(position, at + 8);
    head.writeUInt32BE(table.data.length, at + 12);
    if (table.tag.toString('latin1') === 'head') {
      headTable = position;
    }
    const padded = Buffer.alloc(Math.ceil(table.data.length / 4) * 4);
    table.data.copy(padded);
    parts.push(padded);
    position += padded.length;
  });
  const font = Buffer.concat(parts);
  // The tables may now lie in another order than in the font the WOFF was made
  // from, so the check sum of the whole file (kept in the head table) is set anew.
  if (headTable >= 0) {
    font.writeUInt32BE(0, headTable + 8);
    let sum = 0;
    for (let i = 0; i < font.length; i += 4) {
      sum = (sum + font.readUInt32BE(i)) >>> 0;
    }
    font.writeUInt32BE((0xb1b0afba - sum) >>> 0, headTable + 8);
  }
  return {font, extension: flavor === 0x4f54544f ? '.otf' : '.ttf'};
}

function run(command, args, env) {
  const result = spawnSync(command, args, {encoding: 'utf8', env: {...process.env, ...env}});
  if (result.error) {
    fail(`${command} could not be started (${result.error.code}). It must be on the PATH.`);
  }
  return result;
}

function svgFiles(folder) {
  return readdirSync(folder, {withFileTypes: true}).flatMap((entry) => {
    const path = join(folder, entry.name);
    return entry.isDirectory() ? svgFiles(path) : entry.name.endsWith('.svg') ? [path] : [];
  });
}

// The first font of every font list in the figure: the font it really wants.
// A figure names its fonts in an attribute (font-family="..."), or in style
// rules (a style attribute or a <style> element), there also in the short form
// "font: 700 20px 'IBM Plex Sans', sans-serif".
const SIZE = String.raw`(?:(?:\d[\d.]*|\.\d+)(?:px|pt|pc|mm|cm|in|q|em|ex|ch|rem|vw|vh|vmin|vmax|%)|xx-small|x-small|small|medium|large|x-large|xx-large|xxx-large|smaller|larger)`;
const SHORT_FORM = new RegExp(String.raw`(?:^|[;{\s])font\s*:\s*(?:[^;}]*?\s)?${SIZE}(?:\s*\/\s*[^\s,;}]+)?\s+([^;}]+)`, 'gi');

function familiesAskedFor(svg) {
  const quoted = (name) => new RegExp(`\\s${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`, 'g');
  const lists = [...svg.matchAll(quoted('font-family'))].map((m) => m[1] ?? m[2]);
  const rules = [
    ...[...svg.matchAll(quoted('style'))].map((m) => m[1] ?? m[2]),
    ...[...svg.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style\s*>/g)].map((m) => m[1]),
  ].map((rule) => rule.replace(/\/\*[\s\S]*?\*\//g, ' '));
  for (const rule of rules) {
    lists.push(...[...rule.matchAll(/(?:^|[;{\s])font-family\s*:\s*([^;}]+)/gi)].map((m) => m[1]));
    lists.push(...[...rule.matchAll(SHORT_FORM)].map((m) => m[1]));
  }
  const first = (list) =>
    list
      .split(',')[0]
      .replace(/&quot;|&apos;|!important/g, '')
      .trim()
      .replace(/^['"]|['"]$/g, '')
      .trim();
  return [...new Set(lists.map(first))].filter(Boolean);
}

const ENTITIES = {amp: '&', lt: '<', gt: '>', quot: '"', apos: "'"};
const plain = (xml) =>
  xml.replace(/&(#x[0-9a-f]+|#\d+|amp|lt|gt|quot|apos);/gi, (whole, name) => {
    const key = name.toLowerCase();
    if (key.startsWith('#')) {
      return String.fromCodePoint(key[1] === 'x' ? parseInt(key.slice(2), 16) : Number(key.slice(1)));
    }
    return ENTITIES[key];
  });

// The text of every <text> element. A CDATA section is text too. Only plain
// white space is dropped: a no-break space is a character the font must have.
const textOf = (svg) =>
  [...svg.matchAll(/<text\b[^>]*>([\s\S]*?)<\/text>/g)].map((m) =>
    plain(m[1].replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, (whole, inside) => inside.replace(/&/g, '&amp;').replace(/</g, '&lt;')).replace(/<[^>]*>/g, ''))
      .replace(/[ \t\r\n]+/g, ' ')
      .replace(/^ | $/g, ''),
  );

// fc-list prints one line per font file: "Family,Other name:charset=20-7e a0-17f ...".
function charactersPerFamily(listing) {
  const families = new Map();
  for (const line of listing.split('\n')) {
    const [names, charset] = line.split(':charset=');
    if (charset === undefined) {
      continue;
    }
    const ranges = charset
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .map((range) => range.split('-').map((hex) => parseInt(hex, 16)))
      .map(([from, to = from]) => [from, to]);
    for (const name of names.split(',').map((n) => n.trim()).filter(Boolean)) {
      families.set(name, [...(families.get(name) || []), ...ranges]);
    }
  }
  return families;
}

// Inkscape writes the outlines with eight decimals. They are cut to a
// hundred-thousandth of the figure's size (two decimals for a figure 1600
// wide). Shapes the figure already had are left exactly as they are.
function shorten(made, source) {
  const kept = new Set([...source.matchAll(/\bd\s*=\s*(?:"([^"]*)"|'([^']*)')/g)].map((m) => m[1] ?? m[2]));
  const box = ((made.match(/\bviewBox\s*=\s*"([^"]*)"/) || [])[1] || '').trim().split(/[\s,]+/).map(Number);
  if (box.length !== 4 || !(box[2] > 0) || !(box[3] > 0)) {
    return made;
  }
  const decimals = Math.min(8, Math.max(0, Math.ceil(5 - Math.log10(Math.max(box[2], box[3])))));
  return made.replace(/\bd="([^"]*)"/g, (whole, d) => {
    if (kept.has(d)) {
      return whole;
    }
    const short = d.replace(/-?\d*\.\d+(?:e[-+]?\d+)?/gi, (n, at) => {
      const rounded = String(Number(Number(n).toFixed(decimals)));
      // A number that followed the one before it without a space ("1.5-.004",
      // "1.5.25") needs one when it now starts with a digit.
      return /[\d.]/.test(d[at - 1] || '') && /^\d/.test(rounded) ? ` ${rounded}` : rounded;
    });
    return `d="${short}"`;
  });
}

// ---- arguments ----
const fontFolders = [];
const figures = [];
const args = process.argv.slice(2);
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--fonts') {
    fontFolders.push(resolve(args[++i] || fail('--fonts needs a folder')));
  } else if (args[i].startsWith('--')) {
    fail(`unknown option ${args[i]}`);
  } else {
    figures.push(resolve(args[i]));
  }
}
if (fontFolders.length === 0) {
  fail('give the folder with the font files: --fonts <folder> (see DEV_WORKFLOW.md, "Figures With Text")');
}
const sources = figures.length > 0 ? figures : svgFiles(SOURCES);
if (sources.length === 0) {
  fail('no figure to convert');
}
for (const source of sources) {
  if (!source.startsWith(SOURCES + sep) || !source.endsWith('.svg')) {
    fail(`${source} is not an SVG under figure-sources/`);
  }
}

// ---- the fonts Inkscape gets to see ----
work = mkdtempSync(join(tmpdir(), 'svg-outlines-'));
let failed = false;
try {
  const fonts = join(work, 'fonts');
  mkdirSync(fonts);
  let fontCount = 0;
  for (const folder of fontFolders) {
    if (!statSync(folder, {throwIfNoEntry: false})?.isDirectory()) {
      fail(`${folder} is not a folder`);
    }
    for (const name of readdirSync(folder)) {
      const extension = extname(name).toLowerCase();
      if (extension === '.woff') {
        const {font, extension: ordinary} = woffToSfnt(readFileSync(join(folder, name)));
        writeFileSync(join(fonts, basename(name, extname(name)) + ordinary), font);
        fontCount++;
      } else if (extension === '.ttf' || extension === '.otf') {
        copyFileSync(join(folder, name), join(fonts, name));
        fontCount++;
      }
    }
  }
  if (fontCount === 0) {
    fail(`no font files (.woff, .ttf, .otf) in ${fontFolders.join(', ')}`);
  }
  const config = join(work, 'fonts.conf');
  writeFileSync(config, `<?xml version="1.0"?>\n<!DOCTYPE fontconfig SYSTEM "fonts.dtd">\n<fontconfig>\n  <dir>${fonts}</dir>\n  <cachedir>${join(work, 'cache')}</cachedir>\n</fontconfig>\n`);
  const env = {FONTCONFIG_FILE: config};
  const available = charactersPerFamily(run('fc-list', [':', 'family', 'charset'], env).stdout);
  if (available.size === 0) {
    fail('fontconfig (fc-list) found no usable font among the files given');
  }

  // ---- the figures ----
  for (const source of sources) {
    const label = relative(SITE, source);
    const complain = (message) => {
      console.error(`FAIL  ${label}: ${message}`);
      failed = true;
    };
    const file = readFileSync(source, 'utf8');
    // What a comment holds is not part of the figure.
    const svg = file.replace(/<!--[\s\S]*?-->/g, '');
    const text = textOf(svg);
    if (text.length === 0) {
      complain('no text in this figure');
      continue;
    }
    if (/<(?:\w+:)?image\b[^>]*?\bhref\s*=\s*["'](?!data:|#)/i.test(svg)) {
      complain('links to an image file. Put the image inside the figure (a data: address); Inkscape would rewrite the link.');
      continue;
    }
    const asked = familiesAskedFor(svg);
    const missing = asked.filter((family) => !available.has(family));
    if (asked.length === 0) {
      complain('names no font that this script can find, so it cannot tell which font the text would get');
      continue;
    }
    if (missing.length > 0) {
      complain(`asks for ${missing.join(', ')}, not among the fonts given (${[...available.keys()].sort().join(', ')})`);
      continue;
    }
    const ranges = asked.flatMap((family) => available.get(family));
    const absent = [...new Set(text.join('').replace(/ /g, ''))].filter((character) => !ranges.some(([from, to]) => character.codePointAt(0) >= from && character.codePointAt(0) <= to));
    if (absent.length > 0) {
      complain(`${asked.join(' and ')} lack${asked.length === 1 ? 's' : ''} ${absent.slice(0, 8).map((character) => `${character} (U+${character.codePointAt(0).toString(16).toUpperCase().padStart(4, '0')})`).join(', ')}`);
      continue;
    }
    const raw = join(work, 'out.svg');
    rmSync(raw, {force: true});
    const inkscape = run('inkscape', ['--export-text-to-path', '--export-plain-svg', `--export-filename=${raw}`, source], env);
    const made = statSync(raw, {throwIfNoEntry: false}) ? readFileSync(raw, 'utf8') : '';
    const paths = (xml) => (xml.match(/<path\b/g) || []).length;
    if (inkscape.status !== 0 || !/<\/svg>\s*$/.test(made) || /<text\b|<tspan\b/.test(made) || paths(made) <= paths(file) || /Could not load any face/.test(inkscape.stderr)) {
      complain(`Inkscape did not turn the text into outlines (exit ${inkscape.status})\n${inkscape.stderr.trim()}`);
      continue;
    }
    const target = join(STATIC, relative(SOURCES, source));
    const note = `<!-- Made by scripts/svg_text_to_outlines.mjs from ${label}: the text is drawn as outlines.\n     Edit that file and run the script again; do not edit this one. -->\n`;
    const out =
      note +
      shorten(made, file)
        .replace(/^<\?xml[^>]*\?>\s*/, '')
        .replace(/\s+xmlns:svg="[^"]*"/, '');
    mkdirSync(dirname(target), {recursive: true});
    // Written next to the figure and then moved, so that the site never has half a file.
    const fresh = `${target}.${process.pid}.new`;
    writeFileSync(fresh, out);
    renameSync(fresh, target);
    const characters = text.join('').replace(/ /g, '').length;
    console.log(`ok    ${label} -> ${relative(SITE, target)}: ${text.length} piece${text.length === 1 ? '' : 's'} of text, ${characters} characters, ${Buffer.byteLength(out)} bytes`);
  }
} finally {
  rmSync(work, {recursive: true, force: true});
}
process.exit(failed ? 1 : 0);
