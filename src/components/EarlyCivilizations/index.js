import React, {useEffect, useMemo, useRef, useState} from 'react';
import {geoDistance, geoGraticule10, geoNaturalEarth1, geoOrthographic, geoPath} from 'd3';
import land from './land.json';
import styles from './styles.module.css';

// Representative locations and approximate phases, not territorial boundaries.
const places = [
  {name: 'Mesopotamia', site: 'Uruk', wikipedia: 'Uruk', region: 'Iraq · Tigris–Euphrates', xy: [45.64, 31.32], start: 4000, end: 3000, mature: 3500, phase: 'Uruk culture and urban expansion'},
  {name: 'China', site: 'Liangzhu', wikipedia: 'Liangzhu_culture', region: 'China · Lower Yangtze', xy: [119.98, 30.4], start: 3300, end: 2300, phase: 'Liangzhu regional state'},
  {name: 'Egypt', site: 'Memphis', wikipedia: 'Memphis,_Egypt', region: 'Egypt · Nile Valley', xy: [31.25, 29.85], start: 3100, end: 2686, phase: 'Early Dynastic period'},
  {name: 'Andes', site: 'Caral', wikipedia: 'Caral', region: 'Peru · Supe Valley', xy: [-77.52, -10.89], start: 3000, end: 1800, phase: 'Caral-Supe urban settlements'},
  {name: 'Indus Valley', site: 'Harappa', wikipedia: 'Harappa', region: 'Pakistan · Indus basin', xy: [72.86, 30.63], start: 2600, end: 1900, phase: 'Mature Harappan phase'},
  {name: 'Mesoamerica', site: 'San Lorenzo', wikipedia: 'San_Lorenzo_Tenochtitl%C3%A1n', region: 'Mexico · Gulf Coast', xy: [-94.79, 17.78], start: 1200, end: 850, phase: 'San Lorenzo Olmec growth'},
];
const sphere = {type: 'Sphere'};
const graticule = geoGraticule10();
const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
const percent = year => (4000 - year) / 40;
const dates = p => `${p.start}–${p.end} BCE`;
const wikiUrl = p => `https://en.wikipedia.org/wiki/${p.wikipedia}`;

// Spread neighboring pins just enough to keep their numbers separately readable;
// short leader lines retain the geographic location.
function visiblePins(projection, mode, center, width, height) {
  const pins = places.flatMap((p, i) => {
    if (mode === 'globe' && geoDistance(center, p.xy) > Math.PI / 2 - .025) return [];
    const [x,y] = projection(p.xy);
    if (x < 15 || x > width - 15 || y < 15 || y > height - 15) return [];
    return [{p, i, x, y, px: x, py: y}];
  });
  for (let k = 0; k < 12; k++) {
    for (let a = 0; a < pins.length; a++) for (let b = a + 1; b < pins.length; b++) {
      const first = pins[a], second = pins[b];
      const dx = second.px - first.px, dy = second.py - first.py;
      const d = Math.hypot(dx, dy);
      if (d >= 29) continue;
      const move = (29 - d) / 2;
      const ux = d ? dx / d : 1, uy = d ? dy / d : 0;
      first.px = clamp(first.px - ux * move, 15, width - 15);
      first.py = clamp(first.py - uy * move, 15, height - 15);
      second.px = clamp(second.px + ux * move, 15, width - 15);
      second.py = clamp(second.py + uy * move, 15, height - 15);
    }
  }
  return pins;
}

export default function EarlyCivilizations() {
  const stage = useRef(null);
  const drag = useRef(null);
  const [width, setWidth] = useState(500);
  const [mode, setMode] = useState('globe');
  const [center, setCenter] = useState([12, 15]);
  const [zoom, setZoom] = useState(1);
  const [flatPan, setFlatPan] = useState(0);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const observer = new ResizeObserver(entries => {
      setWidth(Math.max(1, Math.round(entries[0].contentRect.width)));
    });
    observer.observe(stage.current);
    return () => observer.disconnect();
  }, []);

  const height = Math.max(290, Math.min(width * 0.9, 475));
  // Keep the globe slightly left of center, entirely inside its own panel at normal zoom.
  const radius = Math.min(width * 0.39, height * 0.44);
  const offset = (mode === 'globe' ? -20 : flatPan) / 100 * Math.max(0, width / 2 - radius - 5);
  const projection = useMemo(() => {
    if (mode === 'globe') return geoOrthographic().rotate([-center[0], -center[1]])
      .scale(radius * zoom).translate([width / 2 + offset, height / 2]).clipAngle(90);
    const flat = geoNaturalEarth1().fitExtent([[17, 15], [width - 17, height - 15]], sphere);
    return flat.scale(flat.scale() * zoom).translate([width / 2 + offset, height / 2]);
  }, [mode, center, radius, zoom, width, offset, height]);
  const path = geoPath(projection);
  const select = i => { setSelected(i); setCenter(places[i].xy); };
  const reset = () => { setMode('globe'); setCenter([12,15]); setZoom(1); setFlatPan(0); setSelected(null); };
  const switchMode = m => { setMode(m); setZoom(1); setFlatPan(0); };

  function startDrag(e) {
    if (e.button !== 0 || e.target.closest('[data-pin]')) return;
    drag.current = {x: e.clientX, y: e.clientY, center, flatPan};
    e.currentTarget.setPointerCapture(e.pointerId);
  }
  function moveDrag(e) {
    if (!drag.current) return;
    const d = drag.current;
    if (mode === 'globe') {
      setCenter([d.center[0] - (e.clientX - d.x) * .5 / zoom,
        clamp(d.center[1] + (e.clientY - d.y) * .5 / zoom, -85, 85)]);
    } else setFlatPan(clamp(d.flatPan + (e.clientX - d.x), -100, 100));
  }

  return <div className={styles.exhibit}>
    <figure className={styles.figure}>
      <div className={styles.layout}>
        <div className={styles.mapColumn}>
          <div className={styles.controls}>
            <button type="button" aria-pressed={mode === 'globe'} onClick={() => switchMode('globe')}>Globe</button>
            <button type="button" aria-pressed={mode === 'flat'} onClick={() => switchMode('flat')}>Flat map</button>
            <button type="button" aria-label="Zoom out" onClick={() => setZoom(v => clamp(v / 1.18, .5, 2))}>−</button>
            <button type="button" aria-label="Zoom in" onClick={() => setZoom(v => clamp(v * 1.18, .5, 2))}>+</button>
            <button type="button" onClick={reset}>Reset</button>
          </div>
          <div ref={stage} className={styles.stage}>
            <svg viewBox={`0 0 ${width} ${height}`} aria-label="Interactive world map of six early civilizations" role="group"
              onPointerDown={startDrag} onPointerMove={moveDrag} onPointerUp={() => { drag.current = null; }}
              onPointerCancel={() => { drag.current = null; }} onLostPointerCapture={() => { drag.current = null; }}>
              <path d={path(sphere)} fill="#356b80"/>
              <path d={path(land)} fill="#d7d4b8" stroke="#677d75" strokeWidth=".65"/>
              <path d={path(graticule)} fill="none" stroke="#88a7b3" strokeWidth=".5" opacity=".55"/>
              {visiblePins(projection, mode, center, width, height).map(({p,i,x,y,px,py}) => (
                <React.Fragment key={p.site}>
                  {Math.hypot(px-x, py-y) > 1 && <line x1={x} y1={y} x2={px} y2={py} stroke="white" strokeWidth="1.5"/>}
                  <a data-pin="" data-selected={selected === i} className={styles.pin} href={wikiUrl(p)}
                    target="_blank" rel="noopener noreferrer" tabIndex={0} aria-label={`${p.name} — ${p.site} on Wikipedia (opens in a new tab)`}>
                    <g transform={`translate(${px},${py})`}>
                      <title>{p.name} — {p.site}</title>
                      <circle r={selected === i ? 13 : 10} fill={selected === i ? '#0f3368' : '#ac4b2d'} stroke="#fff" strokeWidth={selected === i ? 3 : 1.5}/>
                      <text fill="white" textAnchor="middle" dy=".35em" fontSize="11" fontWeight="700">{i+1}</text>
                    </g>
                  </a>
                </React.Fragment>
              ))}
            </svg>
          </div>
          <p className={styles.note}>Drag to rotate the globe or pan the flat map. Select a number in the legend to center the globe. Click a map marker or civilization name to open its article.</p>
        </div>
        <div className={styles.legend} aria-label="Civilizations in chronological order">
          {places.map((p,i) => <div className={styles.placeCard} key={p.site} data-selected={selected === i}>
            <button type="button" className={styles.number} aria-label={`Center globe on ${p.name} — ${p.site}`} title={`Center globe on ${p.site}`} aria-pressed={selected === i} onClick={() => select(i)}>{i+1}</button>
            <div className={styles.place}>
              <a className={styles.wikiLink} href={wikiUrl(p)} target="_blank" rel="noopener noreferrer" aria-label={`${p.name} — ${p.site} on Wikipedia (opens in a new tab)`}><strong>{p.name} — {p.site}</strong></a>
              <small>{dates(p)}</small><small>{p.region}</small>
            </div>
          </div>)}
        </div>
      </div>
      <figcaption className="site-table-caption"><strong>Display 1:</strong> Six early centers of complex social organization. Modern coastlines: Natural Earth (1:110 million); site coordinates approximate.</figcaption>
    </figure>

    <figure className={styles.figure}>
      <div className={styles.timeline} aria-label="Parallel chronology from 4000 BCE to 0">
        <div className={styles.axisRow}><span>Selected historical phases</span><div className={styles.axis}>
          {[4000,3000,2000,1000,0].map(y => <span key={y} style={{left:percent(y)+'%'}}>{y === 0 ? '1 CE' : y}</span>)}
        </div></div>
        {places.map((p,i) => <button type="button" className={styles.timeRow} key={p.site} aria-pressed={selected === i} onClick={() => select(i)}>
          <span className={styles.timeLabel}><strong>{i+1}. {p.name}</strong><small>{dates(p)}</small></span>
          <span className={styles.track}>
            {[4000,3000,2000,1000,0].map(y => <span key={y} className={styles.tick} style={{left:percent(y)+'%'}}/>)}
            {p.mature && <span className={styles.earlyBar} style={{left:percent(p.start)+'%', width:(percent(p.mature)-percent(p.start))+'%'}}/>}
            <span className={styles.bar} style={{left:percent(p.mature || p.start)+'%',width:(percent(p.end)-percent(p.mature || p.start))+'%'}}/>
          </span>
        </button>)}
        <p className={styles.note}>All dates are BCE; 1 CE marks the era boundary. The pale segment represents early Uruk culture (4000–3500 BCE), preceding major urban expansion. The bars show selected phases, not the entire lifespan of a civilization.</p>
      </div>
      <figcaption className="site-table-caption"><strong>Display 2:</strong> Parallel chronology on a common linear timescale. Select a row to highlight its corresponding location.</figcaption>
    </figure>
  </div>;
}
