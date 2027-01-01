import React, {useState} from 'react';
import {cultures, mechanisms} from './data';
import photos from './photos.json';
import styles from './styles.module.css';

const statuses = {
  D: {label: 'Direct', className: 'direct'},
  I: {label: 'Indirect', className: 'indirect'},
  U: {label: 'Unclear', className: 'unclear'},
};

export default function ArchaeologicalEvidence() {
  const [selected, setSelected] = useState([0, 0]);
  const [row, col] = selected;
  const culture = cultures[col];
  const [status, description, objectSource] = culture.cells[row];
  return <>
    <figure className="site-table-figure">
      <div className={styles.legend}>
        {Object.values(statuses).map(s => <span key={s.label} className={styles[s.className]}>{s.label}</span>)}
      </div>
      <div className="site-table-scroll">
        <table className={"site-table site-table--striped " + styles.matrix} aria-label="Comparative archaeological evidence matrix">
          <colgroup><col style={{width: "28%"}} />{cultures.map(c => <col key={c.key} />)}</colgroup>
          <thead><tr><th scope="col">Organizational mechanism</th>{cultures.map(c => <th scope="col" key={c.key}>{c.name}</th>)}</tr></thead>
          <tbody>{mechanisms.map((m, r) => <tr key={m}>
            <th scope="row">{m}</th>
            {cultures.map((c, i) => {
              const s = statuses[c.cells[r][0]];
              const active = r === row && i === col;
              return <td key={c.key} className={styles.cell}>
                <button type="button" className={styles[s.className]} aria-pressed={active} aria-label={m + ', ' + c.name + ': ' + s.label} onClick={() => setSelected([r,i])}>{s.label}</button>
              </td>;
            })}
          </tr>)}</tbody>
        </table>
      </div>
      <figcaption className="site-table-caption"><strong>Display 1:</strong> Evidence of eight forms of organization in six early societies. Select a cell to inspect the specific evidence and its limitations.</figcaption>
      <div className={styles.detail} aria-live="polite">
        <div className={styles.detailHeader}><strong>{culture.name} — {mechanisms[row]}</strong><span className={styles[statuses[status].className]}>{statuses[status].label}</span></div>
        <p>{description}</p>
        <a href={objectSource ? culture.objectUrl : culture.url}>{objectSource ? 'Object record or photograph' : culture.source}</a>
        {' · '}<a href={'#artifact-' + culture.key}>Illustrated case</a>
      </div>
    </figure>
    <h2 id="material-evidence">Material evidence and museum objects</h2>
    <figure className={styles.galleryFigure}>
      <div className={styles.gallery}>
        {cultures.map(c => {
          const photo = photos[c.key];
          return <article className={styles.artifact} key={c.key} id={'artifact-' + c.key}>
            <a href={photo.source} className={styles.photo}><img src={'/img/early-civilizations/evidence/' + c.key + '.jpg'} alt={c.photoCaption} loading="lazy" /></a>
            <div className={styles.artifactBody}>
              <h3>{c.region} — {c.object}</h3>
              <p className={styles.date}>{c.date}<br />{c.location}</p>
              <p>{c.description}</p>
              <p><a href={c.objectUrl}>{c.key === 'olmec' ? 'Related jade pectoral' : 'Object / site record'}</a> · <a href={c.url}>Regional evidence</a></p>
              <small>{c.photoCaption} Photo: <a href={photo.source}>{photo.author}</a>, <a href={photo.licenseUrl}>{photo.license}</a>.</small>
            </div>
          </article>;
        })}
      </div>
      <figcaption className="site-table-caption"><strong>Display 2:</strong> Material examples relevant to the matrix. The objects illustrate particular indicators, not every mechanism in their culture; Caral is shown by its archaeological site, not a British Museum exhibit.</figcaption>
    </figure>
  </>;
}
