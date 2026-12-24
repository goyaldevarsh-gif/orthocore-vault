import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { RefLink } from '../components/Blocks';
import { PageHead, RowLink } from '../components/ui';
import { drfCheck } from '../lib/drfCheck';
import { AREAS, TYPES, TOOL_INDEX, type ToolArea, type ToolType } from '../content/toolIndex';
import { TOOL_NAMES } from '../lib/search';

function Num({ label, unit, value, onChange }: { label: string; unit: string; value: number; onChange: (n: number) => void }) {
  return (
    <label className="num">
      <span>{label}</span>
      <span className="num-input"><input type="number" inputMode="decimal" min={0} step={1} value={value} onChange={(e) => onChange(Math.max(0, Number(e.target.value) || 0))} /><em>{unit}</em></span>
    </label>
  );
}

export function DrfCheckTool() {
  const [age65, setAge] = useState(false);
  const [volar, setVolar] = useState(false);
  const [shortening, setS] = useState(0);
  const [dorsalTilt, setT] = useState(0);
  const [stepOff, setStep] = useState(0);
  const r = drfCheck({ age65, volar, shortening, dorsalTilt, stepOff });
  return (
    <div className="page">
      <PageHead back eyebrow="Calculator" title="Distal radius: acceptable reduction?" sub="Enter post-reduction measurements. Applies AAOS/ASSH 2020 thresholds and BOAST 2017 standards." />
      <div className="tool">
        <div className="segmented small">
          <button className={!age65 ? 'on' : ''} onClick={() => setAge(false)}>Under 65</button>
          <button className={age65 ? 'on' : ''} onClick={() => setAge(true)}>65 and over</button>
        </div>
        <label className="check"><input type="checkbox" checked={volar} onChange={(e) => setVolar(e.target.checked)} /> Volar displacement (Smith type)</label>
        <Num label="Radial shortening" unit="mm" value={shortening} onChange={setS} />
        <Num label="Dorsal tilt (from neutral)" unit="°" value={dorsalTilt} onChange={setT} />
        <Num label="Articular step-off" unit="mm" value={stepOff} onChange={setStep} />
      </div>
      <div className={`flow-result tone-${r.verdict === 'operative' ? 'op' : r.verdict === 'discuss' ? 'warn' : 'ok'}`} aria-live="polite">
        <div className="flow-step">{r.verdict === 'operative' ? 'Consider operative fixation' : r.verdict === 'discuss' ? 'Individual decision' : 'Acceptable for non-operative care'}</div>
        <ul className="blist">{r.reasons.map((x) => <li key={x}>{x}</li>)}</ul>
        <RefLink id={r.ref} />
      </div>
      <Link className="btn ghost" to="/topic/distal-radius-fracture">Read Distal Radius Fracture</Link>
    </div>
  );
}

const AREA_ICON: Record<ToolArea, string> = { arthroplasty: 'Bone', arthroscopy: 'Search', trauma: 'Siren', sports: 'Medal', general: 'ListTree' };
const TYPE_ICON: Record<ToolType, string> = { calc: 'Calculator', cls: 'ListTree', chk: 'CircleCheck', video: 'Video' };
const low = (x: string) => x.toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();

/**
 * Tools home: pick an area (Arthroplasty, Arthroscopy, Trauma, General) and a type (calculators, classifications,
 * checklists, videos), or type to search. Filters live in the address so Back keeps them.
 * Old links still work: ?s=calculators and ?s=trauma are mapped to the new filters.
 */
export function ToolsPage() {
  const [p, setP] = useSearchParams();
  const legacy = p.get('s');
  const area = (p.get('a') ?? (legacy === 'trauma' ? 'trauma' : '')) as ToolArea | '';
  const type = (p.get('t') ?? (legacy === 'calculators' ? 'calc' : '')) as ToolType | '';
  const q = p.get('q') ?? '';
  const set = (k: string, v: string) => {
    const n = new URLSearchParams(p); n.delete('s');
    if (!n.has('a') && area) n.set('a', area);
    if (!n.has('t') && type) n.set('t', type);
    if (v) n.set(k, v); else n.delete(k);
    setP(n, { replace: true });
  };
  const terms = low(q).split(' ').filter(Boolean);
  const hay = useMemo(() => new Map(TOOL_INDEX.map((t) => [t.type + t.id, low([t.title, t.sub, t.tag, ...(TOOL_NAMES[t.id] ?? [])].join(' '))])), []);
  const list = TOOL_INDEX.filter((t) => (!area || t.area === area) && (!type || t.type === type) && terms.every((w) => hay.get(t.type + t.id)!.includes(w)));
  const filtering = !!(area || type || terms.length);
  const count = (a: ToolArea, t: ToolType) => TOOL_INDEX.filter((x) => x.area === a && x.type === t).length;

  const grouped = (items: typeof list) => {
    const tags: string[] = [];
    items.forEach((t) => { if (!tags.includes(t.tag)) tags.push(t.tag); });
    return tags.map((tag) => (
      <div key={tag} className="calc-group">
        <p className="drawer-label">{tag}</p>
        <div className="list-card">{items.filter((t) => t.tag === tag).map((t) => (
          <RowLink key={t.type + t.id} to={t.to} title={t.title} sub={`${area ? '' : `${AREAS.find((a) => a.id === t.area)!.label} · `}${t.sub}`} />
        ))}</div>
      </div>
    ));
  };

  return (
    <div className="page">
      <PageHead title="Clinical Tools" sub={`${TOOL_INDEX.length} tools. Pick an area and a type, or search by name.`} />
      {!filtering && <Link to="/tools/xray" className="h4-ai" style={{ marginBottom: 12 }}><Icon name="Ruler" size={18} /><b>X-ray measure and templating</b><Icon name="ChevronRight" size={20} /></Link>}
      <input className="search-box" type="search" placeholder="Search tools: Vancouver, Harris, DVT, MRI…" aria-label="Search tools" value={q}
        onChange={(e) => set('q', e.target.value)} />
      <div className="chips" role="group" aria-label="Area">
        <button type="button" className={`chip${!area ? ' on' : ''}`} aria-pressed={!area} onClick={() => set('a', '')}>All areas</button>
        {AREAS.map((a) => <button key={a.id} type="button" className={`chip${area === a.id ? ' on' : ''}`} aria-pressed={area === a.id} onClick={() => set('a', a.id)}>{a.label}</button>)}
      </div>
      <div className="chips" role="group" aria-label="Type" style={{ marginTop: 8 }}>
        <button type="button" className={`chip${!type ? ' on' : ''}`} aria-pressed={!type} onClick={() => set('t', '')}>All types</button>
        {TYPES.map((t) => <button key={t.id} type="button" className={`chip${type === t.id ? ' on' : ''}`} aria-pressed={type === t.id} onClick={() => set('t', t.id)}>{t.plural}</button>)}
      </div>

      {!filtering && AREAS.map((a) => (
        <section key={a.id} className="tools-area">
          <h2 className="h2"><Icon name={AREA_ICON[a.id]} size={18} /> {a.label}</h2>
          <p className="muted" style={{ margin: '0 0 6px' }}>{a.sub}</p>
          <div className="list-card">
            {TYPES.map((t) => { const n = count(a.id, t.id); return n ? <RowLink key={t.id} icon={TYPE_ICON[t.id]} to={`/tools?a=${a.id}&t=${t.id}`} title={t.plural} sub={t.id === 'video' ? 'Open the video library' : `${n} ${n === 1 ? 'tool' : 'tools'}`} /> : null; })}
          </div>
        </section>
      ))}

      {filtering && (
        <>
          <p className="muted" style={{ margin: '12px 2px 0' }} aria-live="polite">{list.length} {list.length === 1 ? 'tool' : 'tools'}{area ? ` in ${AREAS.find((a) => a.id === area)!.label}` : ''}</p>
          {!list.length && <p className="muted">Nothing matches. Clear the search or choose All areas.</p>}
          {(type ? [type] : TYPES.map((t) => t.id)).map((tid) => {
            const items = list.filter((t) => t.type === tid);
            if (!items.length) return null;
            return (
              <section key={tid} id={`t-${tid}`}>
                <h2 className="h2" style={{ marginTop: 14 }}><Icon name={TYPE_ICON[tid]} size={18} /> {TYPES.find((t) => t.id === tid)!.plural}</h2>
                {grouped(items)}
              </section>
            );
          })}
        </>
      )}
    </div>
  );
}
