import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { RefLink } from '../components/Blocks';
import { PageHead, RowLink } from '../components/ui';
import { drfCheck } from '../lib/drfCheck';
import { CALCULATORS, CALC_GROUPS } from '../content/calculators';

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
        <div className="flow-step">{r.verdict === 'operative' ? 'Consider operative fixation' : r.verdict === 'discuss' ? 'Individual decision with a senior' : 'Acceptable for non-operative care'}</div>
        <ul className="blist">{r.reasons.map((x) => <li key={x}>{x}</li>)}</ul>
        <RefLink id={r.ref} />
      </div>
      <Link className="btn ghost" to="/topic/distal-radius-fracture">Read Distal Radius Fracture</Link>
    </div>
  );
}

const SECTIONS = [
  { id: 'classifications', title: 'Classifications & Scores', icon: 'ListTree', items: [
    { to: '/topic/distal-radius-fracture', title: 'AO/OTA 2R3: distal radius', sub: 'Inside Distal Radius Fracture, section 04' },
    { to: '/topic/acl-injury', title: 'ACL injury types and laxity grades', sub: 'Inside ACL Injury, section 04' }
  ], planned: ['Garden / Pauwels', 'Lauge-Hansen / Weber', 'Schatzker'] },
  { id: 'rehab', title: 'Rehabilitation Protocols', icon: 'Dumbbell', items: [
    { to: '/topic/acl-injury', title: 'ACL reconstruction rehabilitation', sub: 'Phases and return-to-sport criteria' },
    { to: '/topic/distal-radius-fracture', title: 'Distal radius rehabilitation', sub: 'Home programme and milestones' }
  ], planned: ['Rotator cuff repair', 'Total knee arthroplasty'] },
  { id: 'imaging', title: 'Imaging & Investigation Guide', icon: 'ScanLine', items: [
    { to: '/topic/distal-radius-fracture', title: 'Distal radius: normal X-ray parameters', sub: 'Inclination, height, volar tilt, variance' },
    { to: '/topic/acl-injury', title: 'MRI signs of ACL tear', sub: 'Primary and secondary signs' }
  ], planned: ['Which test when (X-ray, CT, MRI, USG)'] }
];

export function ToolsPage() {
  const [p] = useSearchParams();
  const s = p.get('s');
  useEffect(() => { if (s) document.getElementById(`t-${s}`)?.scrollIntoView({ block: 'start' }); }, [s]);
  return (
    <div className="page">
      <PageHead title="Clinical Tools" sub="Scores, classifications, calculators, measurements and decision aids." />
      <section id="t-finder" className={s === 'finder' ? 'highlight' : ''}>
        <h2 className="h2"><Icon name="Layers" size={18} /> Splint, cast or brace finder</h2>
        <div className="list-card"><RowLink to="/finder" icon="Layers" title="Which splint, cast or brace?" sub="Pick the injury, get the support and how to apply it" /></div>
      </section>
      <section id="t-calculators" className={s === 'calculators' ? 'highlight' : ''}>
        <h2 className="h2"><Icon name="Calculator" size={18} /> Calculators and scores</h2>
        {CALC_GROUPS.map((g) => {
          const list = CALCULATORS.filter((c) => c.group === g.id);
          if (!list.length) return null;
          return (
            <div key={g.id} className="calc-group">
              <p className="drawer-label">{g.title}</p>
              <div className="list-card">{list.map((c) => <RowLink key={c.id} to={`/tools/${c.id}`} title={c.title} sub={c.sub} />)}</div>
            </div>
          );
        })}
      </section>
      {SECTIONS.map((sec) => (
        <section key={sec.id} id={`t-${sec.id}`} className={s === sec.id ? 'highlight' : ''}>
          <h2 className="h2"><Icon name={sec.icon} size={18} /> {sec.title}</h2>
          <div className="list-card">
            {sec.items.map((i) => <RowLink key={i.title} to={i.to} title={i.title} sub={i.sub} />)}
            {sec.planned.map((x) => <div key={x} className="rowlink is-muted static"><span className="rowlink-body"><b>{x}</b><small>Coming soon</small></span></div>)}
          </div>
        </section>
      ))}
    </div>
  );
}
