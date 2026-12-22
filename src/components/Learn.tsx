import { useState } from 'react';
import type { Block } from '../content';
import { GAP_CREDIT, GAP_GRID, GAP_WORD, type GapCell, type GapState } from '../content/gaps';
import { WHY } from '../content/why';
import { Icon } from './Icon';

/** Study aids: gap grid, release ladder, memory lines and "if, then" rows. */

const STATES: GapState[] = [-1, 0, 1];
const U = 9;

/** One position of the knee: tibia and insert below, femur above. A red band is a gap that is too tight, amber is one that is too loose. */
function KneeView({ x, label, femur, tibia, insert, augment, gap, flexed }: { x: number; label: string; femur: number; tibia: number; insert: number; augment: number; gap: number; flexed: boolean }) {
  const top = 122 + tibia * U;
  const insertTop = top - 16 - insert * U;
  const contact = 106 - femur * U;
  const word = gap < 0 ? 'Tight' : gap > 0 ? 'Loose' : 'Fits';
  return (
    <g transform={`translate(${x} 0)`}>
      <text x="70" y="-3" className="kv-label">{label}</text>
      <g className="kv-move" style={{ transform: `translateY(${contact - 106}px)` }}>
        {flexed
          ? <path className="kv-bone" d="M-4 58 H52 Q92 52 98 78 Q100 98 84 98 H42 Q34 84 -4 84 Z" />
          : <path className="kv-bone" d="M54 22 V60 Q36 68 38 98 H102 Q104 68 86 60 V22 Z" />}
        {augment > 0 && <rect className="kv-aug" x="38" y={98 - augment * U} width="64" height={augment * U} />}
        <rect className="kv-metal" x="36" y="97" width="68" height="9" rx="4" />
      </g>
      <rect className="kv-bone kv-move" x="42" y="122" width="56" height="60" style={{ transform: `translateY(${top - 122}px)` }} />
      <g className="kv-move" style={{ transform: `translateY(${top - 122}px)` }}>
        <rect className="kv-metal" x="36" y="116" width="68" height="7" rx="2" />
      </g>
      <rect className="kv-insert" x="38" y={insertTop} width="64" height={top - 6 - insertTop} rx="3" />
      {gap > 0 && <rect className="kv-gap loose" x="38" y={contact} width="64" height={insertTop - contact} />}
      {gap < 0 && <rect className="kv-gap tight" x="38" y={insertTop} width="64" height={contact - insertTop} />}
      <text x="70" y="176" className={`kv-word ${gap < 0 ? 'tight' : gap > 0 ? 'loose' : 'ok'}`}>{word}</text>
    </g>
  );
}

function KneeDrawing({ c, fixed }: { c: GapCell; fixed: boolean }) {
  const f = fixed ? c.fix : { tibia: 0, distal: 0, posterior: 0, insert: 0 };
  const ext = c.ext + f.distal, flex = c.flex + f.posterior;
  const gapE = ext + f.tibia - f.insert, gapF = flex + f.tibia - f.insert;
  return (
    <svg className="kv" viewBox="0 -14 300 200" role="img" aria-label={`${fixed ? 'After the fix' : 'Before'}: extension gap ${gapE < 0 ? 'tight' : gapE > 0 ? 'loose' : 'fits'}, flexion gap ${gapF < 0 ? 'tight' : gapF > 0 ? 'loose' : 'fits'}`}>
      <KneeView x={4} label="Knee straight" femur={ext} tibia={f.tibia} insert={f.insert} augment={Math.max(0, -f.distal)} gap={gapE} flexed={false} />
      <KneeView x={156} label="Knee bent" femur={flex} tibia={f.tibia} insert={f.insert} augment={Math.max(0, -f.posterior)} gap={gapF} flexed />
    </svg>
  );
}

const KEY = (c: GapCell) => `${c.ext},${c.flex}`;

/** `closed`: only the grid at first (Quick); the drawing and steps open when a square is tapped. */
export function GapGrid({ closed = false }: { closed?: boolean }) {
  const [sel, setSel] = useState(closed ? '' : '-1,0');
  const [fixed, setFixed] = useState(false);
  const c = GAP_GRID.find((g) => KEY(g) === sel);
  const pick = (g: GapCell) => { setSel(KEY(g)); setFixed(false); };
  return (
    <figure className="gapgrid">
      <figcaption className="tbl-cap">The gap grid: tap what you feel at trial</figcaption>
      <div className="gg-axis">Flexion gap (knee bent)</div>
      <div className="gg" role="group" aria-label="Extension gap against flexion gap">
        <span className="gg-corner">Extension gap (knee straight)</span>
        {STATES.map((f) => <span key={f} className={`gg-h s${f}`}>{GAP_WORD[f]}</span>)}
        {STATES.map((e) => (
          <div key={e} className="gg-row">
            <span className={`gg-h s${e}`}>{GAP_WORD[e]}</span>
            {STATES.map((f) => {
              const g = GAP_GRID.find((q) => q.ext === e && q.flex === f)!;
              const on = KEY(g) === sel;
              return (
                <button key={f} type="button" className={`gg-c w-${g.where}${on ? ' on' : ''}`} aria-pressed={on}
                  aria-label={`Extension ${GAP_WORD[e]}, flexion ${GAP_WORD[f]}: ${g.act}`} onClick={() => pick(g)}>{g.act}</button>
              );
            })}
          </div>
        ))}
      </div>
      <div className="gg-key">
        <span><i className="w-tibia" />Tibia side: changes both gaps</span>
        <span><i className="w-femur" />Femur: changes one gap</span>
        <span><i className="w-both" />Femur first, then insert</span>
      </div>
      {c ? <div className="gg-info" aria-live="polite">
        <b className="gg-t">Extension {GAP_WORD[c.ext].toLowerCase()}, flexion {GAP_WORD[c.flex].toLowerCase()}</b>
        <p>{c.see}</p>
        <KneeDrawing c={c} fixed={fixed} />
        {c.where !== 'done' && (
          <button type="button" className="gg-fix" onClick={() => setFixed(!fixed)}>
            <Icon name={fixed ? 'RotateCcw' : 'Check'} size={16} /> {fixed ? 'Show the problem again' : `Show the fix: ${c.act.charAt(0).toLowerCase()}${c.act.slice(1)}`}
          </button>
        )}
        <ol className="gg-steps">{c.steps.map((s) => <li key={s}>{s}</li>)}</ol>
        {c.trap && <p className="gg-trap"><Icon name="TriangleAlert" size={16} /><span>{c.trap}</span></p>}
      </div> : <p className="gg-hint">Tap a square to see the knee and the steps.</p>}
      <small className="credit">{GAP_CREDIT}</small>
    </figure>
  );
}

const GAP_TAG = { start: 'First', ext: 'Extension', flex: 'Flexion', both: 'Both gaps', last: 'Last resort' } as const;

export function Ladder({ b }: { b: Extract<Block, { t: 'ladder' }> }) {
  const [tab, setTab] = useState(0);
  const [only, setOnly] = useState<'all' | 'ext' | 'flex'>('all');
  const t = b.tabs[tab];
  const mixed = t.steps.some((s) => s.gap === 'flex' && !s.tag);
  const dim = (g: string) => mixed && only !== 'all' && (g === 'ext' || g === 'flex') && g !== only;
  return (
    <figure className="ladder">
      <figcaption className="tbl-cap">{b.title}</figcaption>
      {b.tabs.length > 1 && <div className="ld-tabs" role="tablist">
        {b.tabs.map((x, i) => <button key={x.label} type="button" role="tab" aria-selected={i === tab} className={i === tab ? 'on' : ''} onClick={() => { setTab(i); setOnly('all'); }}>{x.label}</button>)}
      </div>}
      <p className="ld-tight">{t.tight}</p>
      {mixed && (
        <div className="ld-filter" role="group" aria-label="Where is it tight?">
          <span>Tight in</span>
          {([['all', 'Both'], ['ext', 'Extension'], ['flex', 'Flexion']] as const).map(([k, l]) => <button key={k} type="button" aria-pressed={only === k} className={only === k ? 'on' : ''} onClick={() => setOnly(k)}>{l}</button>)}
        </div>
      )}
      <ol className="ld-list">
        {t.steps.map((s) => (
          <li key={s.name} className={`g-${s.gap}${dim(s.gap) ? ' dim' : ''}`}>
            <span className="ld-tag">{s.tag ?? GAP_TAG[s.gap]}</span><b>{s.name}</b><span className="ld-x">{s.text}</span>
          </li>
        ))}
      </ol>
      {t.note && <p className="ld-note">{t.note}</p>}
      <small className="credit">{b.credit}</small>
    </figure>
  );
}

export function Remember({ b }: { b: Extract<Block, { t: 'remember' }> }) {
  return (
    <figure className="remember">
      <figcaption><Icon name="Brain" size={18} /> {b.title ?? 'Remember it like this'}</figcaption>
      <ul>{b.items.map((x) => <li key={x.hook}><b>{x.hook}</b><span>{x.text}</span></li>)}</ul>
      {b.credit && <small className="credit">{b.credit}</small>}
    </figure>
  );
}

export function IfThen({ b }: { b: Extract<Block, { t: 'ifthen' }> }) {
  return (
    <figure className="ifthen">
      <figcaption className="tbl-cap">{b.title}</figcaption>
      <ul>
        {b.items.map((x) => (
          <li key={x.if}>
            <span className="it-if"><small>If</small>{x.if}</span>
            <Icon name="ChevronRight" size={18} />
            <span className="it-then"><small>Then</small><b>{x.then}</b></span>
            {x.why && <em>{x.why}</em>}
            {!x.why && WHY[`${x.if} > ${x.then}`] && <em>{WHY[`${x.if} > ${x.then}`]}</em>}
          </li>
        ))}
      </ul>
      {b.credit && <small className="credit">{b.credit}</small>}
    </figure>
  );
}
