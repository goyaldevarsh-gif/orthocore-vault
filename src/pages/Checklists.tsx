import { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { RefLink } from '../components/Blocks';
import { TermsBox } from '../components/TermsBox';
import { PageHead, RowLink } from '../components/ui';
import { CHECKLISTS, CHECKLIST_MAP } from '../content/checklists';

const JOINT_LABEL = { knee: 'Knee', hip: 'Hip', both: 'Knee and hip', scopy: 'Arthroscopy', sports: 'Sports medicine', rehab: 'Rehabilitation', metabolic: 'Metabolic bone and rheumatology', infection: 'Infection' } as const;
const KEY = 'ocv.checklists';
type Ticks = Record<string, boolean>;
const load = (): Ticks => { try { return JSON.parse(localStorage.getItem(KEY) ?? '{}'); } catch { return {}; } };

export function ChecklistsPage() {
  const groups: ('knee' | 'hip' | 'both' | 'scopy' | 'sports' | 'rehab' | 'metabolic' | 'infection')[] = ['knee', 'hip', 'both', 'scopy', 'sports', 'rehab', 'metabolic', 'infection'];
  return (
    <div className="page">
      <PageHead back eyebrow="Clinical tools" title="Checklists" sub="Examination, planning, theatre and follow-up. Tick as you go." />
      {groups.map((g) => (
        <div key={g} className="calc-group">
          <p className="drawer-label">{JOINT_LABEL[g]}</p>
          <div className="list-card">{CHECKLISTS.filter((c) => c.joint === g).map((c) => <RowLink key={c.id} to={`/checklists/${c.id}`} title={c.title} sub={c.sub} />)}</div>
        </div>
      ))}
    </div>
  );
}

export function ChecklistPage() {
  const { id = '' } = useParams();
  const c = CHECKLIST_MAP[id];
  const [ticks, setTicks] = useState<Ticks>(load);
  if (!c) return <Navigate to="/checklists" replace />;
  const keyOf = (s: number, i: number) => `${c.id}:${s}:${i}`;
  const total = c.sections.reduce((n, s) => n + s.items.length, 0);
  const done = c.sections.reduce((n, s, si) => n + s.items.filter((_, i) => ticks[keyOf(si, i)]).length, 0);
  const save = (next: Ticks) => { setTicks(next); localStorage.setItem(KEY, JSON.stringify(next)); };
  const toggle = (k: string) => save({ ...ticks, [k]: !ticks[k] });
  const reset = () => { const next = { ...ticks }; for (const k of Object.keys(next)) if (k.startsWith(`${c.id}:`)) delete next[k]; save(next); };
  return (
    <div className="page">
      <PageHead back eyebrow={`Checklist · ${JOINT_LABEL[c.joint]}`} title={c.title} sub={c.sub} />
      <TermsBox content={c} />
      <div className="cl-progress" role="status"><b>{done}</b> of {total} done<span style={{ width: `${(done / total) * 100}%` }} /></div>
      {c.sections.map((s, si) => (
        <section key={s.title} className="cl-section">
          <h2 className="drawer-label">{s.title}</h2>
          <ul className="cl-items">
            {s.items.map((t, i) => (
              <li key={t}>
                <label className={ticks[keyOf(si, i)] ? 'on' : ''}>
                  <input type="checkbox" checked={!!ticks[keyOf(si, i)]} onChange={() => toggle(keyOf(si, i))} />
                  <span>{t}</span>
                </label>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <div className="row" style={{ gap: 8, flexWrap: 'wrap' }}>
        <button className="btn ghost" onClick={reset}>Clear ticks</button>
        {c.refs.map((r) => <RefLink key={r} id={r} />)}
      </div>
      <p className="tiny muted">A prompt to check, not a protocol. Ticks stay on this device. Follow local policy for drugs and thresholds.</p>
      <p><Link className="btn ghost" to="/checklists">All checklists</Link></p>
    </div>
  );
}
