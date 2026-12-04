import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { TOOLS, TOOL_MAP } from '../content/tools';
import { REF_MAP } from '../content';
import { Icon } from '../components/Icon';
import { SectionTitle, copyText } from '../components/ui';
import { GCS_EYE, GCS_MOTOR, GCS_VERBAL, gcs, type GcsValue } from '../lib/calc/gcs';
import { HR_RANGE, SBP_RANGE, shockIndex } from '../lib/calc/shockIndex';
import { KEYS, pushRecent, useStored, type Recent } from '../lib/storage';
import { award, XP_RULES } from '../lib/xp';
import { NotFound } from './More';

const CATEGORIES = ['Trauma Scores', 'Fracture Classifications', 'Arthroplasty Scores', 'Functional Scores', 'Medical Calculators', 'Radiological Measurements', 'Rehabilitation Charts', 'Quick Reference Tables'] as const;

export function ToolsPage() {
  const [fav, setFav] = useStored<string[]>(KEYS.favTools, []);
  const [recent] = useStored<Recent[]>(KEYS.recentTools, []);
  return (
    <div className="stack">
      <h1>Resident Clinical Toolkit</h1>
      <div className="callout warn"><Icon name="AlertTriangle" /><div className="small">Scores and calculators support — never replace — clinical assessment, consultant judgement and institutional protocols.</div></div>
      {recent.length > 0 && (
        <div className="chips" aria-label="Recently used">
          <span className="small muted" style={{ alignSelf: 'center' }}>Recent:</span>
          {recent.map((r) => TOOL_MAP[r.id] && <Link key={r.id} className="chip" to={`/tools/${r.id}`}>{TOOL_MAP[r.id].title}</Link>)}
        </div>
      )}
      {CATEGORIES.map((c) => {
        const list = TOOLS.filter((t) => t.category === c);
        return (
          <div key={c}>
            <SectionTitle title={c} />
            {list.length ? (
              <div className="card list">
                {list.map((t) => (
                  <Link key={t.id} to={`/tools/${t.id}`} className="list-item">
                    <span className="ico"><Icon name="Calculator" size={19} /></span>
                    <span className="grow"><span className="title">{t.title}</span><span className="small muted" style={{ display: 'block' }}>{t.short} · {t.kind}</span></span>
                    <button className="icon-btn" aria-label={fav.includes(t.id) ? 'Remove favourite' : 'Add favourite'} onClick={(e) => { e.preventDefault(); setFav(fav.includes(t.id) ? fav.filter((x) => x !== t.id) : [...fav, t.id]); }}>
                      <Icon name={fav.includes(t.id) ? 'Star' : 'StarOff'} size={18} fill={fav.includes(t.id) ? 'currentColor' : 'none'} />
                    </button>
                  </Link>
                ))}
              </div>
            ) : <p className="small muted" style={{ margin: '0 2px' }}>Planned for phase 7 — each tool will be verified against its primary publication before release.</p>}
          </div>
        );
      })}
    </div>
  );
}

export function ToolPage() {
  const { id = '' } = useParams();
  const tool = TOOL_MAP[id];
  useEffect(() => { if (tool) pushRecent(KEYS.recentTools, id, 8); }, [id, tool]);
  if (!tool) return <NotFound />;
  return (
    <div className="stack">
      <div className="crumbs"><Link to="/tools">Toolkit</Link> › {tool.category}</div>
      <h1>{tool.title}</h1>
      <span className="badge phase" style={{ alignSelf: 'flex-start' }}>{tool.kind} tool</span>
      {id === 'gcs' && <GcsTool />}
      {id === 'shock-index' && <ShockTool />}
      <div className="card pad small">
        <b>References</b>
        <ol>{tool.refs.map((r) => REF_MAP[r] && <li key={r}>{REF_MAP[r].citation}{REF_MAP[r].url && <> · <a href={REF_MAP[r].url} target="_blank" rel="noreferrer">source</a></>}</li>)}</ol>
        <div className="muted">Formula verified against the cited source; unit-tested with boundary cases. Draft · awaiting consultant review.</div>
      </div>
    </div>
  );
}

function Opt({ label, value, options, onChange, allowNT }: { label: string; value: GcsValue; options: { v: number; label: string }[]; onChange: (v: GcsValue) => void; allowNT?: boolean }) {
  return (
    <fieldset className="card pad" style={{ margin: 0 }}>
      <legend className="sr-only">{label}</legend>
      <b>{label}</b>
      {options.map((o) => (
        <label key={o.v} className={`check${value === o.v ? ' on' : ''}`}>
          <input type="radio" name={label} checked={value === o.v} onChange={() => onChange(o.v)} />
          <span><b>{o.v}</b> — {o.label}</span>
        </label>
      ))}
      {allowNT && (
        <label className="check"><input type="radio" name={label} checked={value === 'NT'} onChange={() => onChange('NT')} /><span><b>NT</b> — Not testable (e.g. eyes swollen shut, intubated)</span></label>
      )}
    </fieldset>
  );
}

function GcsTool() {
  const [e, setE] = useState<GcsValue>(null);
  const [v, setV] = useState<GcsValue>(null);
  const [m, setM] = useState<GcsValue>(null);
  const r = gcs(e, v, m);
  useEffect(() => { if (r.complete) award('tool:gcs', XP_RULES.tool); }, [r.complete]);
  return (
    <>
      <p className="muted" style={{ margin: 0 }}>Assess the best response in each component. Report the components, not just the total.</p>
      <Opt label="Eye opening (E)" value={e} options={GCS_EYE} onChange={setE} allowNT />
      <Opt label="Verbal response (V)" value={v} options={GCS_VERBAL} onChange={setV} allowNT />
      <Opt label="Motor response (M)" value={m} options={GCS_MOTOR} onChange={setM} allowNT />
      <div className={`result${r.complete ? '' : ' neutral'}`} aria-live="polite">
        {r.complete ? <><div className="big">GCS {r.total}/15</div><div><b>{r.notation}</b> · {r.severity}</div></> : <div><b>{r.notation}</b> — {r.message}</div>}
        <div className="row" style={{ marginTop: 10, flexWrap: 'wrap' }}>
          <button className="btn" disabled={!r.complete && !r.notation.includes('NT')} onClick={() => copyText(r.complete ? r.message : `GCS ${r.notation} (total not calculated: component not testable)`)}><Icon name="Copy" size={16} /> Copy result</button>
          <button className="btn ghost" onClick={() => { setE(null); setV(null); setM(null); }}><Icon name="RotateCcw" size={16} /> Reset</button>
        </div>
      </div>
      <div className="card pad small">
        <b>Interpretation &amp; limitations</b>
        <ul>
          <li>Severity bands commonly used for head injury: 13–15 mild, 9–12 moderate, 3–8 severe.</li>
          <li>A GCS of 8 or less usually indicates the need for a definitive airway (ATLS).</li>
          <li>Confounded by intoxication, sedation, hypoxia, hypotension, seizures and pre-existing deficits. Use the best motor response from either side.</li>
          <li>If any component is not testable, report components only (e.g. E1 VNT M5) — this tool will not give a total.</li>
        </ul>
      </div>
    </>
  );
}

function ShockTool() {
  const [hr, setHr] = useState('');
  const [sbp, setSbp] = useState('');
  const num = (s: string) => (s.trim() === '' ? null : Number(s));
  const r = shockIndex(num(hr), num(sbp));
  useEffect(() => { if (r.ok) award('tool:si', XP_RULES.tool); }, [r.ok]);
  return (
    <>
      <div className="card pad stack">
        <label className="field"><b>Heart rate (beats/min)</b><input type="number" inputMode="numeric" min={HR_RANGE[0]} max={HR_RANGE[1]} value={hr} onChange={(e) => setHr(e.target.value)} /></label>
        <label className="field"><b>Systolic blood pressure (mmHg)</b><input type="number" inputMode="numeric" min={SBP_RANGE[0]} max={SBP_RANGE[1]} value={sbp} onChange={(e) => setSbp(e.target.value)} /></label>
        <div className="small muted">Formula: Shock Index = heart rate ÷ systolic blood pressure.</div>
      </div>
      <div className={`result${r.ok ? '' : ' neutral'}`} aria-live="polite">
        {r.ok ? <><div className="big">{r.value!.toFixed(2)}</div><div>Group {r.group}: <b>{r.label}</b></div></> : <div>{r.message}</div>}
        {r.ok && <button className="btn" style={{ marginTop: 10 }} onClick={() => copyText(r.message)}><Icon name="Copy" size={16} /> Copy result</button>}
      </div>
      <div className="card pad small">
        <b>Interpretation &amp; limitations</b>
        <ul>
          <li>Groups from Mutschler et al. (2013), TraumaRegister DGU, 21,853 adult trauma patients: I &lt; 0.6 no shock; II 0.6–&lt;1.0 mild; III 1.0–&lt;1.4 moderate; IV ≥ 1.4 severe. Higher groups had higher transfusion and massive-transfusion rates.</li>
          <li>Decision-support only: it does not decide transfusion. Unreliable with beta-blockers, pacemakers, pain/anxiety tachycardia, elderly patients and children (adult thresholds only).</li>
        </ul>
      </div>
    </>
  );
}
