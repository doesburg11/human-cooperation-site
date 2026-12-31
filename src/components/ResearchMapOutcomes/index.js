import React, {useEffect, useState} from 'react';
import Link from '@docusaurus/Link';
import {useLocation} from '@docusaurus/router';
import useBrokenLinks from '@docusaurus/useBrokenLinks';
import data from './experiments.json';
import {cellId} from './cells';
import styles from './styles.module.css';

// The research map of the front page (Display 1 there), with every experiment
// in its cell, coloured by outcome. Each entry opens to the text that was the
// Experiment Map tables' row for it. Data: experiments.json in this folder
// ("rows" holds the texts, "entries" places them on the map; one row can
// serve several entries, e.g. a ladder split by the world its rungs reached).

const PROCESSES = [
  ['evo', 'Through evolution', '1. When does cooperation arise, and when does it last?'],
  ['learn', 'Through learning', '1. When does cooperation arise, and when does it last?'],
  ['both', 'Both; not only cooperation', '2. How do nature and nurture combine?'],
  ['goal', 'Cooperation from both', 'Goal: 1 and 2 together'],
];
const WORLDS = [
  ['s', 'Simple worlds', 'Moran, matrix games'],
  ['e', 'Ecological', 'Space, resources'],
  ['p', 'PredPreyGrass', 'Main world'],
];
const OUTCOMES = [
  ['ok', 'Success'],
  ['no', 'Failure'],
  ['na', 'No verdict yet or demonstration'],
];

// The by-level view: every entry in one group, checked in this order (the
// first match wins). Levels reached by the framework's full test come first;
// from 2026-12-31 three entries reach level 1 (re-grade eleventh addendum).
const PROCESS_NAME = {evo: 'Evolution', learn: 'Learning', both: 'Nature and nurture', goal: 'Goal row'};
const WORLD_NAME = {s: 'simple world', e: 'ecological world', p: 'PredPreyGrass'};
const LEVEL_GROUPS = [
  ['full1', 'Level 1 reached', 'Cooperation arises and lasts while defectors keep arising, by the full test (the target).', (g) => g && g.level === 'level 1'],
  ['full2', 'Level 2 reached', 'Once common, cooperation lasts against each named invader, by the full test.', (g) => g && g.level === 'level 2'],
  ['full3', 'Level 3 reached', 'Cooperation arises from rare above a control and neutral markers, by the full test.', (g) => g && g.level === 'level 3'],
  ['p1', 'Partial tests point to level 1', 'Both parts passed a weaker comparison; not the level itself.', (g) => g && g.partial === 'level 1'],
  ['p2', 'Partial tests point to level 2', '"Lasts" passed a weaker comparison, e.g. invaders not introduced repeatedly or not compared with neutral markers.', (g) => g && g.partial === 'level 2'],
  ['p3', 'Partial tests point to level 3', '"Arises" passed a weaker comparison, e.g. no neutral markers, no mechanism-off control, or in learning only chance.', (g) => g && g.partial === 'level 3'],
  ['failed', 'A part failed', 'The test of arising or lasting that was run missed its registered criterion, or showed no detectable effect in an exploratory test; the entry says what was measured.', (g) => g && (g.arises === 'failed' || g.lasts === 'failed')],
  ['inconclusive', 'Inconclusive', 'The test ran but could not tell, e.g. neutral trials did not finish or training collapsed.', (g) => g && (g.arises === 'inconclusive' || g.lasts === 'inconclusive')],
  ['foothold', 'Spread from a foothold only', 'Spread only from a seeded group, which is not a level.', (g) => g && g.arises === 'foothold only'],
  ['untested', 'Neither part tested', 'Screens that stopped before a test of arising or lasting (most because help was worth too little), and demonstrations.', (g) => !!g],
  ['ungraded', 'Not graded', 'The nature-and-nurture row: mostly survival and bodies, with its own measures.', () => true],
];
const DILEMMA_ORDER = {yes: 0, mixed: 1, no: 2, 'not measured': 3};

function levelGroup(entry) {
  return LEVEL_GROUPS.find(([, , , test]) => test(entry.grade))[0];
}

// An entry's own "label" (e.g. "Demonstration") overrides the outcome label;
// the colour stays that of its outcome.
const OUTCOME_LABEL = {ok: 'Success', no: 'Failure', na: 'No verdict'};

const useCount = {};
for (const e of data.entries) for (const id of e.rows) useCount[id] = (useCount[id] || 0) + 1;

function count(list, outcome) {
  return list.filter((e) => e.outcome === outcome).length;
}

function Row({row}) {
  return (
    <div className={styles.part}>
      {row.track && <p className={styles.track}>{row.track}</p>}
      {row.src && <p className={styles.src}>{row.src}</p>}
      <h4>Status</h4>
      <p>{row.status}</p>
      <h4>What it shows</h4>
      <p>{row.shows}</p>
      {row.limit && (
        <>
          <h4>Main limitation</h4>
          <p>{row.limit}</p>
        </>
      )}
      <h4>Read next</h4>
      <p>
        {row.links.map(([href, text], i) => (
          <React.Fragment key={href}>
            {i > 0 && ', '}
            <Link to={href}>{text}</Link>
          </React.Fragment>
        ))}
      </p>
    </div>
  );
}

// Re-grade of 2026-12-19 with the research framework's two labels (level and
// dilemma), applied strictly; "partial" is the level partial tests point to.
// Records keep their own verdicts, which the colour shows.
function gradeLabel(g) {
  const level = g.level === 'none' ? 'No level' : g.level.charAt(0).toUpperCase() + g.level.slice(1);
  const dilemma = {yes: 'dilemma', no: 'no dilemma', mixed: 'dilemma differs by setting'}[g.dilemma] || 'dilemma not measured';
  return `${level}, ${dilemma}` + (g.partial ? ` · partial tests point to ${g.partial}` : '');
}

function Grade({g}) {
  const missing = g.missing && g.missing.length > 0 ? g.missing.join('; ') : null;
  return (
    <div className={styles.part}>
      <h4>Levels (re-grade of 2026-12-19{g.updated ? `, updated ${g.updated}` : ''})</h4>
      <p>
        <b>{gradeLabel(g)}.</b> Arises: {g.arises}. Lasts: {g.lasts}. Level-1 run: {g.level1}.
        {missing && <> Missing for the framework's test: {missing}.</>}
      </p>
      <p>{g.note}</p>
    </div>
  );
}

function Entry({entry, open, place}) {
  const shared = entry.rows.some((id) => useCount[id] > 1);
  return (
    <details className={`${styles.entry} ${styles[entry.outcome]}`} open={open || undefined}>
      <summary>
        <span className={styles.outcome}>{entry.label || OUTCOME_LABEL[entry.outcome]}</span>
        <b>{entry.name}</b>
        {place && (
          <span className={styles.place}>
            {PROCESS_NAME[entry.process]} · {WORLD_NAME[entry.world]}
          </span>
        )}
        <span className={styles.result}>{entry.result}</span>
        {entry.badges.length > 0 && (
          <span className={styles.badges}>
            {entry.badges.map((b, i) => (
              <React.Fragment key={b}>
                {i > 0 && ' · '}
                <span className={styles.badge}>{b}</span>
              </React.Fragment>
            ))}
          </span>
        )}
        {entry.grade && <span className={styles.level}>{gradeLabel(entry.grade)}</span>}
      </summary>
      <div className={styles.more}>
        {shared && (
          <p className={styles.note}>
            This text also covers other entries on the map: one track, split by world or by test.
          </p>
        )}
        {entry.rows.length > 1 && (
          <p className={styles.note}>Built from {entry.rows.length} tracks.</p>
        )}
        {entry.grade && <Grade g={entry.grade} />}
        {entry.site && entry.site.length > 0 && (
          <div className={styles.part}>
            <h4>More on this site</h4>
            <p>
              {entry.site.map(([href, text], i) => (
                <React.Fragment key={href}>
                  {i > 0 && ' · '}
                  <Link to={href}>{text}</Link>
                </React.Fragment>
              ))}
            </p>
          </div>
        )}
        {entry.code && entry.code.length > 0 && (
          <div className={styles.part}>
            <h4>Code and results</h4>
            <p className={styles.codeLinks}>
              {entry.code.map(([href, text], i) => (
                <React.Fragment key={href}>
                  {i > 0 && ' · '}
                  <Link to={href}>{text}</Link>
                </React.Fragment>
              ))}
            </p>
          </div>
        )}
        {entry.rows.map((id) => (
          <Row key={id} row={data.rows[id]} />
        ))}
      </div>
    </details>
  );
}

export default function ResearchMapOutcomes() {
  const [filter, setFilter] = useState('all');
  const [openAll, setOpenAll] = useState(false);
  const [view, setView] = useState('map');
  const all = data.entries;
  // Each cell of the map has an anchor (cells.js), which the front page's
  // research map links to. The anchors are registered for the build's link
  // check, and the cell a link points at is outlined. The hash is read
  // after mounting, because the prerendered page does not know it, and is
  // compared as written: the anchors are plain ASCII, so nothing is decoded.
  const brokenLinks = useBrokenLinks();
  PROCESSES.forEach(([p]) => WORLDS.forEach(([w]) => brokenLinks.collectAnchor(cellId(p, w))));
  const {hash} = useLocation();
  const [target, setTarget] = useState(null);
  useEffect(() => {
    setTarget(hash ? hash.slice(1) : null);
  }, [hash]);
  return (
    <div className={styles.wrap}>
      <div className={styles.totals}>
        <div className={styles.okText}>
          <b>{count(all, 'ok')}</b>successes
        </div>
        <div className={styles.noText}>
          <b>{count(all, 'no')}</b>failures
        </div>
        <div className={styles.naText}>
          <b>{count(all, 'na')}</b>demonstrations or without a verdict
        </div>
        <div>
          <b>{all.length}</b>map entries
        </div>
      </div>
      <div className={styles.tools} role="group" aria-label="Arrange">
        <span className={styles.toolLabel}>Arrange:</span>
        {[['map', 'On the research map'], ['level', 'By level']].map(([k, label]) => (
          <button key={k} type="button" aria-pressed={view === k} onClick={() => setView(k)}>
            {label}
          </button>
        ))}
      </div>
      <div className={styles.tools} role="group" aria-label="Filter and open">
        {[['all', 'All'], ...OUTCOMES].map(([k, label]) => (
          <button key={k} type="button" aria-pressed={filter === k} onClick={() => setFilter(k)}>
            {label}
          </button>
        ))}
        <span className={styles.spacer} />
        <button
          type="button"
          aria-pressed={openAll}
          onClick={() => setOpenAll(!openAll)}>
          {openAll ? 'Close all' : 'Open all'}
        </button>
      </div>
      {view === 'level' && LEVEL_GROUPS.map(([k, label, text]) => {
        const list = all
          .filter((e) => levelGroup(e) === k)
          .sort((a, b) =>
            a.grade && b.grade ? DILEMMA_ORDER[a.grade.dilemma] - DILEMMA_ORDER[b.grade.dilemma] : 0);
        const shown = list.filter((e) => filter === 'all' || e.outcome === filter);
        return (
          <section key={k} className={styles.process}>
            <div className={styles.processHead}>
              <b>{label}</b>
              <span>
                {list.length} {list.length === 1 ? 'entry' : 'entries'}. {text}
              </span>
            </div>
            {list.length === 0 ? (
              <p className={styles.empty}>No entry.</p>
            ) : (
              <div className={styles.levelList}>
                {shown.map((e) => (
                  <Entry key={`${e.name}-${openAll}`} entry={e} open={openAll} place />
                ))}
              </div>
            )}
          </section>
        );
      })}
      {view === 'map' && PROCESSES.map(([p, label, question]) => (
        <section key={p} className={styles.process}>
          <div className={styles.processHead}>
            <b>{label}</b>
            <span>{question}</span>
          </div>
          <div className={styles.cells}>
            {WORLDS.map(([w, world, sub]) => {
              const list = all.filter((e) => e.process === p && e.world === w);
              const shown = list.filter((e) => filter === 'all' || e.outcome === filter);
              const pct = (k) => (list.length ? (100 * count(list, k)) / list.length : 0);
              const counts = OUTCOMES.map(([k, l]) => [count(list, k), l.toLowerCase()])
                .filter(([c]) => c > 0)
                .map(([c, l]) => `${c} ${l === 'no verdict yet or demonstration' ? 'grey' : l}`)
                .join(' · ');
              return (
                <div
                  key={w}
                  id={cellId(p, w)}
                  className={`${styles.cell} ${p === 'goal' && w === 'p' ? styles.goal : ''} ${
                    target === cellId(p, w) ? styles.target : ''
                  }`}>
                  <div className={styles.world}>
                    <b>{world}</b> <span>{sub}</span>
                  </div>
                  <div className={styles.bar} aria-hidden="true">
                    <i className={styles.okBar} style={{width: `${pct('ok')}%`}} />
                    <i className={styles.noBar} style={{width: `${pct('no')}%`}} />
                    <i className={styles.naBar} style={{width: `${pct('na')}%`}} />
                  </div>
                  <p className={styles.counts}>{counts}</p>
                  {shown.map((e) => (
                    <Entry key={`${e.name}-${openAll}`} entry={e} open={openAll} />
                  ))}
                </div>
              );
            })}
          </div>
        </section>
      ))}
      <div className={styles.key}>
        {OUTCOMES.map(([k, l]) => (
          <span key={k}>
            <i className={styles[`${k}Bar`]} />
            {l}
          </span>
        ))}
        {view === 'map' && <span>Dashed outline: the goal cell</span>}
        {view === 'level' && <span>Within a group: dilemma first, then dilemma differing by setting, no dilemma, not measured</span>}
      </div>
    </div>
  );
}
