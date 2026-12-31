import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import data from './experiments.json';
import {cellId, processForEntry, PROCESSES, WORLDS} from './cells';
import mapStyles from './styles.module.css';
import styles from './overview.module.css';

// The research map of the front page (Display 1 there): the same grid as the
// Experiment Map on the evidence page, with one square per map entry in each
// cell, coloured by outcome (an entry is an experiment or a group of related
// ones). Each cell links to the same cell of the Experiment Map. The squares
// come from experiments.json, the file the Experiment Map reads, so the two
// displays cannot disagree.

const OUTCOME_ORDER = {ok: 0, no: 1, na: 2};
// The count under the squares, worded as in the Experiment Map's cells.
const COUNT_WORD = {ok: 'success', no: 'failure', na: 'grey'};
const OUTCOME_LABEL = {ok: 'success', no: 'failure', na: 'no verdict'};
const KEY = [
  ['ok', 'Success'],
  ['no', 'Failure'],
  ['na', 'No verdict yet or demonstration'],
];

// The level an entry reached by the framework's full test (1, 2 or 3), or 0.
// Partial tests that point to a level do not count: those entries get no ring.
function levelReached(entry) {
  const match = /^level ([123])$/.exec((entry.grade && entry.grade.level) || '');
  return match ? Number(match[1]) : 0;
}

// The key names the levels that occur, e.g. "Level 1 reached".
const LEVELS_REACHED = [...new Set(data.entries.map(levelReached).filter(Boolean))].sort();

// A cell's entries: successes first (those that reached a level before the
// others), then failures, then those without a verdict; otherwise in the
// file's order.
function cellEntries(process, world) {
  return data.entries
    .filter((e) => processForEntry(e) === process && e.world === world)
    .map((e, i) => [e, i])
    .sort(
      ([a, i], [b, j]) =>
        OUTCOME_ORDER[a.outcome] - OUTCOME_ORDER[b.outcome] ||
        (levelReached(a) || 9) - (levelReached(b) || 9) ||
        i - j,
    )
    .map(([e]) => e);
}

function words(n, one, many) {
  return `${n} ${n === 1 ? one : many}`;
}

// The cell in words, for screen readers: the squares and the short count are
// hidden from them, so this carries the outcomes and the levels reached.
function cellSummary(list, n) {
  if (list.length === 0) return 'No entry yet.';
  const outcomes = [
    n('ok') > 0 && words(n('ok'), 'success', 'successes'),
    n('no') > 0 && words(n('no'), 'failure', 'failures'),
    n('na') > 0 &&
      words(n('na'), 'demonstration or entry without a verdict', 'demonstrations or entries without a verdict'),
  ].filter(Boolean);
  const levels = [1, 2, 3]
    .map((level) => [level, list.filter((e) => levelReached(e) === level).length])
    .filter(([, count]) => count > 0)
    .map(([level, count]) => `${count} reached level ${level}`);
  const reached = levels.length > 0 ? `; ${levels.join(', ')}` : '';
  return `${words(list.length, 'entry', 'entries')}: ${outcomes.join(', ')}${reached}.`;
}

function Cell({process, world, worldName, rowName, topic, arrow}) {
  const list = cellEntries(process, world);
  const n = (k) => list.filter((e) => e.outcome === k).length;
  const goal = process === 'combined' && world === 'p';
  return (
    <Link
      className={clsx(styles.cell, goal && styles.goalCell, arrow && styles.arrow)}
      to={`/evidence-so-far#${cellId(process, world)}`}>
      <span className="sr-only">
        {rowName}, {worldName}:{' '}
      </span>
      <b>
        {topic[0]}
        <span className="sr-only">, </span>
      </b>
      <span className={styles.sub}>
        {topic[1]}
        <span className="sr-only">. </span>
      </span>
      <span className={styles.squares} aria-hidden="true">
        {list.map((e, i) => (
          <i
            key={`${e.name}-${i}`}
            className={clsx(styles.sq, styles[e.outcome], levelReached(e) > 0 && styles.level)}
            title={`${e.name}: ${(e.label || OUTCOME_LABEL[e.outcome]).toLowerCase()}${
              levelReached(e) > 0 ? `, level ${levelReached(e)} reached` : ''
            }`}
          />
        ))}
      </span>
      <span className={styles.count} aria-hidden="true">
        {list.length === 0
          ? 'No dedicated entry yet'
          : Object.keys(COUNT_WORD)
              .filter((k) => n(k) > 0)
              .map((k) => `${n(k)}\u00a0${COUNT_WORD[k]}`)
              .join(' · ')}
      </span>
      <span className="sr-only">{cellSummary(list, n)} Opens this cell in the Experiment Map.</span>
    </Link>
  );
}

export default function ResearchMapOverview() {
  return (
    <div className={clsx(mapStyles.wrap, styles.overview)}>
      <div className={styles.map}>
        <div className={clsx(styles.band, styles.headBand)}>
          <div className={clsx(styles.head, styles.wideOnly)}>
            <b>Category</b>
          </div>
          <div className={clsx(styles.head, styles.wideOnly)}>
            <b>Process</b>
          </div>
          {WORLDS.map(([w, name, sub]) => (
            <div key={w} className={styles.head}>
              <b>{name}</b>
              <span>{sub}</span>
            </div>
          ))}
        </div>
        {PROCESSES.map((row) => (
          <div key={row.id} className={styles.band}>
            <div className={clsx(styles.block, styles.category)}>
              <b>{row.category}</b>
            </div>
            <div className={clsx(styles.block, styles.process)}>
              <b>{row.label}</b>
            </div>
            {WORLDS.map(([w, worldName], i) => (
              <Cell
                key={w}
                process={row.id}
                world={w}
                worldName={worldName}
                rowName={`${row.category}: ${row.label}`}
                topic={row.topics[w]}
                arrow={i < WORLDS.length - 1}
              />
            ))}
          </div>
        ))}
      </div>
      <div className={styles.key}>
        {KEY.map(([k, label]) => (
          <span key={k}>
            <i className={clsx(styles.sq, styles[k])} />
            {label}
          </span>
        ))}
        {LEVELS_REACHED.length > 0 && (
          <span>
            <i className={clsx(styles.sq, styles.ok, styles.level)} />
            Level {LEVELS_REACHED.join(' or ')} reached
          </span>
        )}
      </div>
    </div>
  );
}
