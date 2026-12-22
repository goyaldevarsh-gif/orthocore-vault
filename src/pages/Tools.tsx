import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { RefLink } from '../components/Blocks';
import { PageHead, RowLink } from '../components/ui';
import { drfCheck } from '../lib/drfCheck';
import { LIVE_CALCULATORS as CALCULATORS, CALC_GROUPS } from '../content/calculators';
import { CLASSIFICATIONS } from '../content/classifications';
import { CHECKLISTS } from '../content/checklists';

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

export function ToolsPage() {
  const [p] = useSearchParams();
  const s = p.get('s');
  useEffect(() => { if (s) document.getElementById(`t-${s}`)?.scrollIntoView({ block: 'start' }); }, [s]);
  return (
    <div className="page">
      <PageHead title="Clinical Tools" sub="Scores, classifications and calculators for knee and hip arthroplasty." />
      <section id="t-classifications">
        <h2 className="h2"><Icon name="ListTree" size={18} /> Classifications</h2>
        <div className="list-card"><RowLink to="/classifications" title="All classifications" sub={`${CLASSIFICATIONS.length} for the knee and hip: arthritis grades, bone loss, fractures, radiographic zones`} /></div>
        <h2 className="h2" style={{ marginTop: 14 }}><Icon name="CircleCheck" size={18} /> Checklists</h2>
        <div className="list-card"><RowLink to="/checklists" title="All checklists" sub={`${CHECKLISTS.length}: examination, planning, theatre, follow-up, painful joint, infection`} /></div>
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
    </div>
  );
}
