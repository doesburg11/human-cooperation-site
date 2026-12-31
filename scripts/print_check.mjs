#!/usr/bin/env node
// Checks how the two maps print: the research map on the front page (Display 1
// there) and the Experiment Map on the evidence page. Both pages are printed
// to PDF in headless Chrome and headless Firefox as a reader would print them
// (A4, backgrounds off), and the PDFs are tested for the faults that were
// found by eye and fixed in December 2026:
//
//   1. Fills lost. A browser prints no backgrounds by default, so the squares
//      of the research map and the navy headings of the Experiment Map vanish
//      unless the stylesheet keeps them (print-color-adjust).
//   2. The research map split over two pages, or parted from its caption.
//   3. A heading, a world label or a count line left as the last thing on a
//      page, with its entries on the next page.
//   4. The summary of an entry cut in two by a page break.
//   5. Text printed on top of other text (Firefox did this to a grid of
//      column flexboxes that ran over a page).
//   6. Text printed in a system font instead of the site's own. A font that
//      does not load is replaced without any notice, and then lines and pages
//      break elsewhere than for a reader (as they did on every machine before
//      the site served its font).
//
// Run it after a change to src/components/ResearchMapOutcomes/ (markup or
// styles), to print styles elsewhere, or to the fonts (static/fonts):
//
//   npm run build
//   npm run print-check                                # serves build/ itself
//   npm run print-check -- https://humanbehaviorpatterns.org   # a running site
//
// Options:
//   --out DIR     keep the PDFs in DIR (default: a new folder in the system's
//                 temporary directory; its path is printed at the end)
//   --css RULES   add style rules to each page before printing, to try a fix
//                 or to see a check fail
//
// The exit code is 1 if a check fails or no browser could be used. A browser
// that is not installed is skipped and named. The checks read text and colours
// from the PDFs; after a change of layout, also look at the PDFs.
//
// Needs Node 22 or later (built-in WebSocket), poppler-utils (pdftotext,
// pdftoppm, pdftohtml) and Chrome or Firefox. Other binaries: CHROME_BIN,
// FIREFOX_BIN.
//
// The page elements are found by the class names of the two CSS modules
// (overview_, sq_, processHead_, cell_, world_, counts_, entry_). If one is
// renamed, the check stops with "not found" instead of passing.

import {execFileSync, spawn} from 'node:child_process';
import {createReadStream, existsSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, statSync, writeFileSync} from 'node:fs';
import http from 'node:http';
import net from 'node:net';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const EVIDENCE = '/evidence-so-far/';

// What is printed: the front page, and the Experiment Map in its two
// arrangements, with a filter and with every entry open. "press" is the text
// of the button pressed first; "pressed" is what that button reads afterwards.
const VIEWS = [
  {key: 'front', title: 'Front page', path: '/', wait: '[class*="overview_"]'},
  {key: 'map', title: 'Experiment Map, on the research map', path: EVIDENCE, wait: '[class*="processHead_"]'},
  {key: 'level', title: 'Experiment Map, by level', path: EVIDENCE, wait: '[class*="processHead_"]', press: 'By level'},
  {key: 'failure', title: 'Experiment Map, failures only', path: EVIDENCE, wait: '[class*="processHead_"]', press: 'Failure'},
  {key: 'open', title: 'Experiment Map, all entries open', path: EVIDENCE, wait: '[class*="processHead_"]', press: 'Open all', pressed: 'Close all'},
];

// A fill counts as kept if the PDF page shows at least this share of the area
// it has on screen (print is narrower than the screen, so not all of it).
const FILL_SHARE = 0.3;
// A page is reported if at least this many pairs of words lie on top of each
// other (the Firefox fault gave 7 to 91 on a page; a correct page gives 0).
const OVERLAP_PAIRS = 3;
// The text counts as printed in the site's font if at least this share of the
// printed characters is in it (measured: 98.9% or more). The rest is in system
// fonts: characters the served files lack, and text inside images.
const FONT_SHARE = 0.9;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// ---------------------------------------------------------------------------
// Functions that run in the page. Each is sent as text, so it uses nothing
// from this file.

// Waits until the page has loaded, the element is there and the fonts are in.
function pageReady(selector) {
  return new Promise((resolve) => {
    const start = Date.now();
    (function poll() {
      if (document.readyState === 'complete' && document.querySelector(selector)) {
        document.fonts.ready.then(() => resolve(true));
      } else if (Date.now() - start > 20000) {
        resolve(false);
      } else {
        setTimeout(poll, 200);
      }
    })();
  });
}

// Presses the button with this text and waits until the page shows it as
// pressed. It tries again for a while, because a click does nothing before
// React has taken over the page.
function pagePress(label, pressedLabel) {
  return new Promise((resolve) => {
    const start = Date.now();
    const find = (text) => [...document.querySelectorAll('button')].find((b) => b.textContent.trim() === text);
    (function attempt() {
      const done = find(pressedLabel);
      if (done && done.getAttribute('aria-pressed') === 'true') return resolve(true);
      if (Date.now() - start > 15000) return resolve(false);
      const button = find(label);
      if (button) button.click();
      setTimeout(attempt, 300);
    })();
  });
}

function pageAddCss(css) {
  const style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);
  return true;
}

// What the checks need to know about the page: its text font, the texts of
// the research map and its caption, the colours and areas of its squares, and
// the headings, cell tops and entry summaries of the Experiment Map.
function pageInfo() {
  const clean = (text) => text.replace(/\s+/g, ' ').trim();
  const shown = (el) => el.getClientRects().length > 0;
  const all = (selector, root = document) => [...root.querySelectorAll(selector)].filter(shown);
  const rgb = (colour) => (colour.match(/[\d.]+/g) || []).map(Number);
  // The visible pieces of text in an element (text for screen readers only is
  // left out: it is not printed where it can be read).
  const texts = (root) => {
    const out = [];
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const parent = node.parentElement;
      if (!parent || parent.closest('.sr-only') || !shown(parent)) continue;
      const text = clean(node.textContent);
      if (text.length >= 3) out.push(text);
    }
    return out;
  };
  const text = (root, selector) => {
    const el = root.querySelector(selector);
    return el ? clean(el.textContent) : '';
  };
  const info = {};

  // The text font: the first family the page asks for, and whether the site
  // serves it (the page declares font files for that family).
  const bare = (name) => name.trim().replace(/^["']|["']$/g, '');
  const family = bare(getComputedStyle(document.body).fontFamily.split(',')[0]);
  info.font = {family, served: [...document.fonts].some((face) => bare(face.family) === family)};

  const overview = document.querySelector('[class*="overview_"]');
  if (overview) {
    const figure = overview.closest('figure');
    const fills = {};
    for (const square of all('[class*="sq_"]', overview)) {
      const style = getComputedStyle(square);
      const {width, height} = square.getBoundingClientRect();
      const back = rgb(style.backgroundColor);
      const filled = back.length === 3 || back[3] > 0;
      // A square without a fill is a frame: its border carries the colour.
      const frame = parseFloat(style.borderTopWidth) || 0;
      const hole = Math.max(0, width - 2 * frame) * Math.max(0, height - 2 * frame);
      const colour = (filled ? back : rgb(style.borderTopColor)).slice(0, 3).join(',');
      fills[colour] = (fills[colour] || 0) + (filled ? width * height : width * height - hole);
    }
    info.front = {
      texts: texts(overview),
      caption: figure ? text(figure, 'figcaption') : '',
      fills,
    };
  }

  const heads = all('[class*="processHead_"]');
  if (heads.length > 0) {
    const box = heads[0].getBoundingClientRect();
    info.map = {
      headings: heads.map((head) => [...head.children].map((part) => clean(part.textContent)).join(' ')),
      head: {
        colour: rgb(getComputedStyle(heads[0]).backgroundColor).slice(0, 3).join(','),
        area: box.width * box.height,
      },
      cells: all('[class*="cell_"][id^="map-"]').map((cell) => ({
        world: text(cell, '[class*="world_"]'),
        counts: text(cell, '[class*="counts_"]'),
        entries: all('details', cell).length,
      })),
      summaries: all('details[class*="entry_"] > summary').map(texts),
    };
  }
  return info;
}

// ---------------------------------------------------------------------------
// Browsers. Both are driven over a WebSocket: Chrome with the DevTools
// protocol, Firefox with WebDriver BiDi. Each gets a profile of its own in a
// temporary folder, so nothing is cached and the user's profile is not touched.

function findBinary(override, names) {
  if (override) return existsSync(override) ? override : null;
  for (const dir of (process.env.PATH || '').split(path.delimiter)) {
    for (const name of names) {
      if (dir && existsSync(path.join(dir, name))) return path.join(dir, name);
    }
  }
  return null;
}

function freePort() {
  return new Promise((resolve, reject) => {
    const server = net.createServer();
    server.on('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const {port} = server.address();
      server.close(() => resolve(port));
    });
  });
}

// A connection that sends numbered commands and resolves each with its answer.
async function connect(url) {
  const ws = new WebSocket(url);
  await new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      ws.close();
      reject(new Error(`no connection to ${url} within 15 seconds`));
    }, 15000);
    ws.onopen = () => {
      clearTimeout(timer);
      resolve();
    };
    ws.onerror = () => {
      clearTimeout(timer);
      reject(new Error(`no connection to ${url}`));
    };
  });
  let lastId = 0;
  const pending = new Map();
  const listeners = new Map();
  // If the browser goes away, the commands that wait for an answer fail at once.
  ws.onclose = () => {
    for (const {reject, timer, method} of pending.values()) {
      clearTimeout(timer);
      reject(new Error(`${method}: the browser closed the connection`));
    }
    pending.clear();
  };
  ws.onmessage = (message) => {
    const data = JSON.parse(message.data);
    if (data.id && pending.has(data.id)) {
      const {resolve, reject, timer, method} = pending.get(data.id);
      pending.delete(data.id);
      clearTimeout(timer);
      if (data.error) {
        const reason = typeof data.error === 'string' ? `${data.error}: ${data.message}` : data.error.message;
        reject(new Error(`${method}: ${reason}`));
      } else {
        resolve(data.result);
      }
    } else if (data.method && listeners.has(data.method)) {
      const waiting = listeners.get(data.method);
      listeners.delete(data.method);
      waiting.forEach((resolve) => resolve(data.params));
    }
  };
  return {
    send(method, params = {}) {
      return new Promise((resolve, reject) => {
        const id = ++lastId;
        const timer = setTimeout(() => {
          pending.delete(id);
          reject(new Error(`${method}: no answer within 3 minutes`));
        }, 180000);
        pending.set(id, {resolve, reject, timer, method});
        ws.send(JSON.stringify({id, method, params}));
      });
    },
    // Resolves at the next event of this name, or after the wait at the latest.
    once(event, wait) {
      return new Promise((resolve) => {
        const timer = setTimeout(resolve, wait);
        const heard = (params) => {
          clearTimeout(timer);
          resolve(params);
        };
        listeners.set(event, [...(listeners.get(event) || []), heard]);
      });
    },
    close() {
      ws.close();
    },
  };
}

// The text sent to the page: the function with its arguments, answering in JSON.
const call = (fn, args) =>
  `Promise.resolve((${fn})(${args.map((a) => JSON.stringify(a)).join(', ')})).then((v) => JSON.stringify(v === undefined ? null : v))`;

// What must be cleared away if this script ends before a browser was closed
// (an error outside the checks, or Ctrl-C): see the end of this file.
const leftovers = new Set();

// Starts a browser with a profile of its own. The binary is often a launcher
// script, so the browser gets a process group of its own, and the whole group
// is stopped and waited for before the profile is removed. "args" makes the
// arguments from the profile's folder.
function launch(bin, prefix, args, stdio) {
  const profile = mkdtempSync(path.join(os.tmpdir(), prefix));
  const child = spawn(bin, args(profile), {stdio, detached: true});
  const state = {error: null};
  child.on('error', (error) => {
    state.error = error;
  });
  // Sends a signal to the group; false if no process of it is left (or the
  // browser never started). Signal 0 only asks.
  const signal = (name) => {
    try {
      process.kill(-child.pid, name);
      return true;
    } catch {
      return false;
    }
  };
  const gone = async (wait) => {
    for (let waited = 0; waited < wait && signal(0); waited += 100) await sleep(100);
  };
  // Without waiting for the event loop, for the end of the script.
  const clear = () => {
    if (signal('SIGKILL')) Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 300);
    rmSync(profile, {recursive: true, force: true, maxRetries: 5, retryDelay: 100});
  };
  leftovers.add(clear);
  return {
    child,
    state,
    async stop() {
      signal('SIGTERM');
      await gone(5000);
      signal('SIGKILL');
      await gone(2000);
      rmSync(profile, {recursive: true, force: true, maxRetries: 5, retryDelay: 200});
      leftovers.delete(clear);
    },
  };
}

async function startChrome(bin) {
  const port = await freePort();
  const {state, stop} = launch(
    bin,
    'print-check-chrome-',
    (profile) => ['--headless=new', '--disable-gpu', '--no-first-run', '--hide-scrollbars', `--remote-debugging-port=${port}`,
      `--user-data-dir=${profile}`, 'about:blank'],
    'ignore',
  );
  try {
    let tabs = [];
    for (let i = 0; i < 80 && !state.error && !tabs.some((t) => t.type === 'page'); i++) {
      await sleep(250);
      try {
        tabs = await (await fetch(`http://127.0.0.1:${port}/json/list`, {signal: AbortSignal.timeout(2000)})).json();
      } catch {
        // Chrome is not listening yet.
      }
    }
    const tab = tabs.find((t) => t.type === 'page');
    if (!tab) throw new Error(`Chrome did not start${state.error ? `: ${state.error.message}` : ''}`);
    const cdp = await connect(tab.webSocketDebuggerUrl);
    await cdp.send('Page.enable');
    await cdp.send('Network.enable');
    await cdp.send('Network.setCacheDisabled', {cacheDisabled: true});
    await cdp.send('Emulation.setDeviceMetricsOverride', {width: 1440, height: 1100, deviceScaleFactor: 1, mobile: false});
    const version = await cdp.send('Browser.getVersion');
    return {
      name: version.product.replace('/', ' ').replace('HeadlessChrome', 'Chrome'),
      async open(url) {
        const loaded = cdp.once('Page.loadEventFired', 60000);
        await cdp.send('Page.navigate', {url});
        await loaded;
      },
      async run(fn, ...args) {
        const answer = await cdp.send('Runtime.evaluate', {expression: call(fn, args), awaitPromise: true, returnByValue: true});
        if (answer.exceptionDetails) throw new Error(`in the page: ${answer.exceptionDetails.text}`);
        return JSON.parse(answer.result.value);
      },
      async pdf() {
        // A4 in inches; backgrounds off, as in a browser's print dialog.
        const answer = await cdp.send('Page.printToPDF', {printBackground: false, paperWidth: 8.27, paperHeight: 11.69});
        return Buffer.from(answer.data, 'base64');
      },
      async close() {
        cdp.close();
        await stop();
      },
    };
  } catch (error) {
    await stop();
    throw error;
  }
}

async function startFirefox(bin) {
  const port = await freePort();
  const {child, state, stop} = launch(
    bin,
    'print-check-firefox-',
    (profile) => ['--headless', '--no-remote', '--profile', profile, `--remote-debugging-port=${port}`, 'about:blank'],
    ['ignore', 'ignore', 'pipe'],
  );
  // Firefox says on its error output when it is ready for commands.
  let log = '';
  child.stderr.on('data', (chunk) => {
    log += chunk;
  });
  try {
    for (let i = 0; i < 160 && !state.error && !/WebDriver BiDi listening/.test(log); i++) await sleep(250);
    if (!/WebDriver BiDi listening/.test(log)) {
      throw new Error(`Firefox did not start: ${state.error ? state.error.message : log.slice(-300)}`);
    }
    const bidi = await connect(`ws://127.0.0.1:${port}/session`);
    const session = await bidi.send('session.new', {capabilities: {}});
    const tree = await bidi.send('browsingContext.getTree', {});
    const context = tree.contexts[0].context;
    return {
      name: `Firefox ${session.capabilities.browserVersion}`,
      async open(url) {
        await bidi.send('browsingContext.navigate', {context, url, wait: 'complete'});
      },
      async run(fn, ...args) {
        const answer = await bidi.send('script.evaluate', {expression: call(fn, args), target: {context}, awaitPromise: true});
        if (answer.type !== 'success') throw new Error(`in the page: ${answer.exceptionDetails && answer.exceptionDetails.text}`);
        return JSON.parse(answer.result.value);
      },
      async pdf() {
        // A4 in centimetres; backgrounds off, as in a browser's print dialog.
        const answer = await bidi.send('browsingContext.print', {context, background: false, page: {width: 21.0, height: 29.7}});
        return Buffer.from(answer.data, 'base64');
      },
      async close() {
        bidi.close();
        await stop();
      },
    };
  } catch (error) {
    await stop();
    throw error;
  }
}

// ---------------------------------------------------------------------------
// A small server for build/, so that the check needs no second terminal.

const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
  '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.gif': 'image/gif', '.webp': 'image/webp', '.ico': 'image/x-icon',
  '.woff': 'font/woff', '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.mp4': 'video/mp4', '.webm': 'video/webm',
};

function serveBuild(dir) {
  const root = realpathSync(dir);
  const server = http.createServer((request, response) => {
    try {
      let file = path.join(root, decodeURIComponent(new URL(request.url, 'http://localhost').pathname));
      if (existsSync(file) && statSync(file).isDirectory()) file = path.join(file, 'index.html');
      // Only files inside build/ are served, also where a link points out of it.
      const real = existsSync(file) ? realpathSync(file) : '';
      if (!real.startsWith(root + path.sep)) {
        response.writeHead(404).end('Not found');
        return;
      }
      response.writeHead(200, {'Content-Type': TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream'});
      createReadStream(real)
        .on('error', () => response.destroy())
        .pipe(response);
    } catch {
      // An address that cannot be read.
      response.writeHead(400).end('Bad request');
    }
  });
  return new Promise((resolve) => {
    server.listen(0, '127.0.0.1', () => resolve({url: `http://127.0.0.1:${server.address().port}`, close: () => server.close()}));
  });
}

// ---------------------------------------------------------------------------
// Reading the PDFs.

// Text as it is compared: one form for ligatures and spaces, no upper case (a
// label can be printed in capitals), and no spaces or hyphens (a line break
// can fall anywhere, and pdftotext joins a word that is hyphenated at one).
const squash = (text) =>
  text.normalize('NFKC').toLowerCase().replace(/[\s\u00ad\u200b-\u200d\u2010\u2011\ufeff-]+/g, '');

const poppler = (tool, args) => execFileSync(tool, args, {encoding: 'utf8', maxBuffer: 1 << 28, stdio: ['ignore', 'pipe', 'ignore']});

// The words of a page as they are seen: line by line from the top, each line
// from the left.
function inLines(words) {
  const lines = [];
  for (const word of [...words].sort((a, b) => a.y0 + a.y1 - (b.y0 + b.y1))) {
    const line = lines.at(-1);
    if (line && (word.y0 + word.y1) / 2 < line.bottom) line.words.push(word);
    else lines.push({bottom: word.y1, words: [word]});
  }
  return lines.map((line) => line.words.sort((a, b) => a.x0 - b.x0).map((word) => word.text).join(' ')).join('\n');
}

const ENTITIES = {'&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'", '&apos;': "'"};

// The pages of a PDF. "text" is the page as pdftotext reads it: block by
// block, which keeps the lines of one paragraph together where two entries
// stand side by side. That order can put small pieces (the "+" of a closed
// entry) at the end of the page, so "seen" has the words in the order of their
// place on the page; it is used to tell what a page ends with. "words" are
// the boxes of the words.
function readPdf(file) {
  const texts = poppler('pdftotext', [file, '-']).split('\f');
  return poppler('pdftotext', ['-bbox', file, '-'])
    .split('<page ')
    .slice(1)
    .map((chunk, i) => {
      const words = [...chunk.matchAll(/<word xMin="(-?[\d.]+)" yMin="(-?[\d.]+)" xMax="(-?[\d.]+)" yMax="(-?[\d.]+)">([^<]*)<\/word>/g)]
        .map((match) => ({
          x0: Number(match[1]),
          y0: Number(match[2]),
          x1: Number(match[3]),
          y1: Number(match[4]),
          text: match[5].replace(/&(amp|lt|gt|quot|apos|#39);/g, (entity) => ENTITIES[entity]),
        }))
        .filter((word) => word.x1 - word.x0 > 0.5 && word.y1 - word.y0 > 0.5);
      return {number: i + 1, text: squash(texts[i] || ''), seen: squash(inLines(words)), words};
    });
}

// The number of pairs of words of which one covers at least a quarter of the other.
function overlappingPairs(words) {
  let pairs = 0;
  for (let a = 0; a < words.length; a++) {
    for (let b = a + 1; b < words.length; b++) {
      const [one, other] = [words[a], words[b]];
      const width = Math.min(one.x1, other.x1) - Math.max(one.x0, other.x0);
      const height = Math.min(one.y1, other.y1) - Math.max(one.y0, other.y0);
      if (width <= 0 || height <= 0) continue;
      const area = (word) => (word.x1 - word.x0) * (word.y1 - word.y0);
      if ((width * height) / Math.min(area(one), area(other)) > 0.25) pairs++;
    }
  }
  return pairs;
}

// The printed characters of a PDF by font: for each font name in the file, the
// number of characters set in it (white space left out). pdftohtml lists the
// fonts and gives the font of every run of text.
function fontUse(file) {
  const xml = poppler('pdftohtml', ['-xml', '-i', '-stdout', file]);
  const names = new Map([...xml.matchAll(/<fontspec\b[^>]*>/g)].map(([spec]) => [(spec.match(/\bid="([^"]*)"/) || [])[1], (spec.match(/\bfamily="([^"]*)"/) || [])[1] || '']));
  const use = new Map();
  for (const [, tag, body] of xml.matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
    const name = names.get((tag.match(/\bfont="([^"]*)"/) || [])[1]) || 'unnamed font';
    // Tags inside the run go; an entity such as &amp; is one character.
    const characters = body.replace(/<[^>]*>/g, '').replace(/&[#\w]+;/g, 'x').replace(/\s+/g, '').length;
    use.set(name, (use.get(name) || 0) + characters);
  }
  return use;
}

// The number of pixels of one page that have (nearly) each of the colours. The
// page is drawn at 96 dots per inch, so a pixel is a CSS pixel at full size.
function colouredPixels(file, page, colours, dir) {
  const stem = path.join(dir, `page-${process.pid}`);
  execFileSync('pdftoppm', ['-r', '96', '-f', String(page), '-l', String(page), '-singlefile', file, stem], {stdio: 'ignore'});
  const data = readFileSync(`${stem}.ppm`);
  rmSync(`${stem}.ppm`);
  // A PPM file: "P6", width, height and the largest value as text, one white
  // space, then three bytes per pixel.
  let at = 2;
  const number = () => {
    while (data[at] <= 32) at++;
    let digits = '';
    while (data[at] > 32) digits += String.fromCharCode(data[at++]);
    return Number(digits);
  };
  const [width, height] = [number(), number(), number()];
  at++;
  const counts = colours.map(() => 0);
  for (let i = 0; i < width * height; i++, at += 3) {
    colours.forEach(([r, g, b], c) => {
      if (Math.abs(data[at] - r) <= 30 && Math.abs(data[at + 1] - g) <= 30 && Math.abs(data[at + 2] - b) <= 30) counts[c]++;
    });
  }
  return counts;
}

// ---------------------------------------------------------------------------
// The checks. Each returns {ok, text}.

const short = (text) => (text.length > 60 ? `${text.slice(0, 57)}...` : text);
const pageList = (numbers) => `page${numbers.length === 1 ? '' : 's'} ${numbers.join(', ')}`;

function checkOverlap(pages) {
  const bad = pages.filter((page) => overlappingPairs(page.words) >= OVERLAP_PAIRS).map((page) => page.number);
  return bad.length === 0
    ? {ok: true, text: 'no text on top of other text'}
    : {ok: false, text: `text on top of other text on ${pageList(bad)}`};
}

// The text is printed in the site's own font: the page asks first for a font
// the site serves, and the PDF has its text in that font. Characters are
// counted, because one style that did load (bold, say) would otherwise stand
// for the others. A font name in a PDF has a prefix and often a style at the
// end ("ABCDEF+IBMPlexSans-Bold"), so the family is looked for inside it.
function checkFont(file, font) {
  if (!font.family || !font.served) {
    return {ok: false, text: `the font the page asks for first (${font.family || 'none'}) is not one the site serves`};
  }
  const use = [...fontUse(file)].sort((a, b) => b[1] - a[1]);
  const total = use.reduce((sum, [, n]) => sum + n, 0);
  const wanted = squash(font.family);
  const own = use.filter(([name]) => squash(name).includes(wanted)).reduce((sum, [, n]) => sum + n, 0);
  if (total > 0 && own >= FONT_SHARE * total) {
    return {ok: true, text: `text printed in the site's own font (${font.family}, ${((100 * own) / total).toFixed(1)}% of the characters)`};
  }
  const others = [...new Set(use.filter(([name]) => !squash(name).includes(wanted)).map(([name]) => name.replace(/^[A-Z]{6}\+/, '')))].slice(0, 3);
  return {
    ok: false,
    text: `${total > 0 ? ((100 * own) / total).toFixed(1) : 0}% of the printed characters are in the site's font (${font.family}), ${100 * FONT_SHARE}% needed${others.length ? `; printed in ${others.join(', ')}` : ''}`,
  };
}

// The fills, given as colour and area on screen, are on the page. Of the
// squares it is the green that decides: the grey also occurs at the edges of
// black letters, and a failure square is a frame, which is a border and is
// printed anyway.
function checkFills(file, page, fills, what, dir) {
  const colours = Object.keys(fills);
  const pixels = colouredPixels(file, page, colours.map((c) => c.split(',').map(Number)), dir);
  const lost = colours.filter((c, i) => pixels[i] < FILL_SHARE * fills[c]);
  return lost.length === 0
    ? {ok: true, text: `${what} (page ${page})`}
    : {ok: false, text: `${what}: lost for rgb(${lost.join('), rgb(')}) on page ${page}`};
}

// The research map and its caption are on one page: the page with the whole
// caption also holds every piece of text of the map. Texts are compared, not
// places, so a label that stands twice on that page could hide one that moved.
function checkOnePage(pages, front) {
  const caption = squash(front.caption);
  const pieces = [...new Set(front.texts.map(squash))];
  const withCaption = pages.filter((page) => page.text.includes(caption));
  if (withCaption.length === 0) return {ok: false, text: 'the caption of the research map is not on one page, or was not found in the PDF'};
  const whole = withCaption.find((page) => pieces.every((piece) => page.text.includes(piece)));
  if (whole) return {ok: true, text: `research map and its caption on one page (page ${whole.number})`, page: whole.number};
  const elsewhere = pieces.filter((piece) => !withCaption[0].text.includes(piece)).length;
  return {
    ok: false,
    text: `research map not on one page with its caption (page ${withCaption[0].number} lacks ${elsewhere} of its ${pieces.length} texts)`,
    page: withCaption[0].number,
  };
}

// No page ends with a heading, with a world label, or with the top of a cell
// (label and count line) that has entries. A cell without entries shown may
// end a page, so a top that also belongs to such a cell is not reported. This
// looks at the last text on the page, which is right as long as headings and
// cells are printed over the full width (the worlds are stacked in print); it
// would miss a cell top that ends one of two columns.
function checkPageEnds(pages, map) {
  const withEntries = new Set(map.cells.filter((cell) => cell.entries > 0).map((cell) => squash(cell.world + cell.counts)));
  map.cells.filter((cell) => cell.entries === 0).forEach((cell) => withEntries.delete(squash(cell.world + cell.counts)));
  const kinds = [
    ...map.headings.map((text) => ['heading', text]),
    ...map.cells.map((cell) => ['world label', cell.world]),
    ...map.cells.filter((cell) => withEntries.has(squash(cell.world + cell.counts))).map((cell) => ['cell top', `${cell.world} ${cell.counts}`]),
  ]
    .map(([kind, text]) => ({kind, text, piece: squash(text)}))
    .filter((entry) => entry.piece.length > 0)
    .sort((a, b) => b.piece.length - a.piece.length);
  const bad = [];
  for (const page of pages) {
    let rest = page.seen;
    let last = null;
    for (let found = true; found; ) {
      const match = kinds.find((entry) => rest.endsWith(entry.piece));
      found = Boolean(match);
      if (match) {
        rest = rest.slice(0, -match.piece.length);
        last = match;
      }
    }
    if (last) bad.push(`page ${page.number} (${last.kind} "${short(last.text)}")`);
  }
  return bad.length === 0
    ? {ok: true, text: 'no heading or cell top left at the foot of a page'}
    : {ok: false, text: `left at the foot of a page: ${bad.join('; ')}`};
}

// Every summary is on one page: one page holds all its pieces of text. (Two
// entries with the same name and result would cover for each other; there are
// none.)
function checkSummaries(pages, map) {
  const cut = map.summaries.filter((texts) => {
    const pieces = texts.map(squash).filter(Boolean);
    return !pages.some((page) => pieces.every((piece) => page.text.includes(piece)));
  });
  const names = cut.map((texts) => `"${short(texts.reduce((a, b) => (b.length > a.length ? b : a), ''))}"`);
  return cut.length === 0
    ? {ok: true, text: `no entry summary cut in two (${map.summaries.length} entries)`}
    : {ok: false, text: `${cut.length} of ${map.summaries.length} entry summaries cut in two or not found: ${names.slice(0, 4).join(', ')}${cut.length > 4 ? ', ...' : ''}`};
}

function checkView(view, info, file, dir) {
  const pages = readPdf(file);
  const results = [];
  if (view.key === 'front') {
    if (!info.front || info.front.texts.length === 0 || Object.keys(info.front.fills).length === 0) {
      return {pages: pages.length, results: [{ok: false, text: 'research map not found on the page (class names changed?)'}]};
    }
    const onePage = checkOnePage(pages, info.front);
    results.push(onePage);
    if (onePage.page) results.push(checkFills(file, onePage.page, info.front.fills, 'squares keep their colours', dir));
  } else {
    if (!info.map || info.map.summaries.length === 0 || info.map.headings.length === 0) {
      return {pages: pages.length, results: [{ok: false, text: 'Experiment Map not found on the page (class names changed?)'}]};
    }
    const first = squash(info.map.headings[0]);
    const page = pages.find((p) => p.text.includes(first));
    results.push(
      page
        ? // The first heading stands for all: they get their fill from one style rule.
          checkFills(file, page.number, {[info.map.head.colour]: info.map.head.area}, 'headings keep their fill', dir)
        : {ok: false, text: 'the first heading of the Experiment Map was not found in the PDF'},
    );
    results.push(checkPageEnds(pages, info.map));
    results.push(checkSummaries(pages, info.map));
  }
  results.push(checkOverlap(pages));
  results.push(checkFont(file, info.font || {}));
  return {pages: pages.length, results};
}

// ---------------------------------------------------------------------------

function parseArguments(argv) {
  const options = {url: '', out: '', css: ''};
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--out' || argv[i] === '--css') {
      if (i + 1 >= argv.length) throw new Error(`${argv[i]} needs a value`);
      options[argv[i].slice(2)] = argv[++i];
    } else if (argv[i] === '--help' || argv[i] === '-h') {
      options.help = true;
    } else if (argv[i].startsWith('-')) {
      throw new Error(`unknown option ${argv[i]}`);
    } else {
      options.url = argv[i].replace(/\/+$/, '');
    }
  }
  return options;
}

async function main() {
  const options = parseArguments(process.argv.slice(2));
  if (options.help) {
    // The comment at the top of this file is the help text.
    const lines = readFileSync(fileURLToPath(import.meta.url), 'utf8').split('\n').slice(1);
    const end = lines.findIndex((line) => !line.startsWith('//'));
    console.log(lines.slice(0, end).map((line) => line.replace(/^\/\/ ?/, '')).join('\n'));
    return 0;
  }
  if (typeof WebSocket === 'undefined') throw new Error('Node 22 or later is needed (built-in WebSocket)');
  for (const tool of ['pdftotext', 'pdftoppm', 'pdftohtml']) {
    if (!findBinary('', [tool])) throw new Error(`${tool} not found: install poppler-utils`);
  }

  let server = null;
  let base = options.url;
  if (!base) {
    const build = path.join(ROOT, 'build');
    if (!existsSync(path.join(build, 'index.html'))) throw new Error('no build/ folder: run "npm run build" first, or give the address of a running site');
    server = await serveBuild(build);
    base = server.url;
  }
  // A site on the web is asked for a fresh copy: its pages are cached for minutes.
  const fresh = server ? '' : `?print-check=${Date.now()}`;
  const out = options.out ? path.resolve(options.out) : mkdtempSync(path.join(os.tmpdir(), 'print-check-'));
  mkdirSync(out, {recursive: true});

  console.log(`Print check of ${options.url || 'build/'} (A4, backgrounds off)${options.css ? ', with extra style rules' : ''}`);
  const browsers = [
    ['Chrome', 'chrome', findBinary(process.env.CHROME_BIN, ['google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser']), startChrome],
    ['Firefox', 'firefox', findBinary(process.env.FIREFOX_BIN, ['firefox']), startFirefox],
  ];
  let failed = 0;
  let used = 0;
  try {
    for (const [label, key, bin, start] of browsers) {
      if (!bin) {
        console.log(`\n${label}: not installed, skipped`);
        continue;
      }
      const browser = await start(bin);
      used++;
      console.log(`\n${browser.name}`);
      try {
        for (const view of VIEWS) {
          await browser.open(base + view.path + fresh);
          if (!(await browser.run(pageReady, view.wait))) throw new Error(`${view.path}: the page did not load, or ${view.wait} was not found`);
          if (view.press && !(await browser.run(pagePress, view.press, view.pressed || view.press))) {
            throw new Error(`${view.path}: the button "${view.press}" was not found or did not respond`);
          }
          if (options.css) await browser.run(pageAddCss, options.css);
          await sleep(500);
          const info = await browser.run(pageInfo);
          const file = path.join(out, `${key}-${view.key}.pdf`);
          writeFileSync(file, await browser.pdf());
          const {pages, results} = checkView(view, info, file, out);
          console.log(`  ${view.title} (${pages} pages, ${path.basename(file)})`);
          for (const result of results) {
            console.log(`    ${result.ok ? 'ok  ' : 'FAIL'}  ${result.text}`);
            if (!result.ok) failed++;
          }
        }
      } finally {
        await browser.close();
      }
    }
  } finally {
    if (server) server.close();
  }

  console.log(`\nPDFs: ${out}`);
  if (used === 0) {
    console.log('No browser found: install Chrome or Firefox, or set CHROME_BIN or FIREFOX_BIN.');
    return 1;
  }
  console.log(failed === 0 ? 'All checks passed.' : `${failed} check${failed === 1 ? '' : 's'} failed.`);
  return failed === 0 ? 0 : 1;
}

// A browser that is still running when the script ends is stopped and its
// profile removed, also after Ctrl-C.
process.on('exit', () => leftovers.forEach((clear) => clear()));
process.on('SIGINT', () => process.exit(130));
process.on('SIGTERM', () => process.exit(143));

main().then(
  (code) => process.exit(code),
  (error) => {
    console.error(`print check stopped: ${error.message}`);
    process.exit(1);
  },
);
