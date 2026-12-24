import { useState } from 'react';
import { PageHead } from '../components/ui';

/** Rehab visit tracker. Everything stays on this phone (localStorage). No names or identifiers: a case label only. */
const KEY = 'ocv.rehabTracker';
interface Visit { id: string; date: string; label: string; motInj?: number; motOth?: number; girInj?: number; girOth?: number; grade?: number; pain?: number; note: string }
const load = (): Visit[] => { try { return JSON.parse(localStorage.getItem(KEY) ?? '[]'); } catch { return []; } };
const today = () => new Date().toISOString().slice(0, 10);
const n = (s: string) => (s === '' ? undefined : Number(s));
const fmt = (x?: number) => (x === undefined || Number.isNaN(x) ? '–' : String(x));

export function RehabTracker() {
  const [visits, setVisits] = useState<Visit[]>(load);
  const [d, setD] = useState({ date: today(), label: '', motInj: '', motOth: '', girInj: '', girOth: '', grade: '', pain: '', note: '' });
  const [filter, setFilter] = useState('');
  const save = (v: Visit[]) => { setVisits(v); localStorage.setItem(KEY, JSON.stringify(v)); };
  const add = () => {
    if (!d.label.trim()) return;
    save([...visits, { id: String(Date.now()), date: d.date, label: d.label.trim(), motInj: n(d.motInj), motOth: n(d.motOth), girInj: n(d.girInj), girOth: n(d.girOth), grade: n(d.grade), pain: n(d.pain), note: d.note.trim() }]);
    setD({ ...d, motInj: '', motOth: '', girInj: '', girOth: '', grade: '', pain: '', note: '' });
  };
  const labels = [...new Set(visits.map((v) => v.label))];
  const shown = visits.filter((v) => !filter || v.label === filter).sort((a, b) => a.date.localeCompare(b.date));
  const first = shown[0], last = shown[shown.length - 1];
  const delta = (a?: number, b?: number) => (a === undefined || b === undefined ? '' : `${b - a > 0 ? '+' : ''}${Math.round((b - a) * 10) / 10}`);
  const set = (k: keyof typeof d) => (e: { target: { value: string } }) => setD({ ...d, [k]: e.target.value });
  const num = (label: string, k: keyof typeof d, unit: string, step = 1) => (
    <label className="num calc-num"><span>{label}</span><span className="num-input"><input type="number" inputMode="decimal" step={step} value={d[k]} onChange={set(k)} /><em>{unit}</em></span></label>
  );
  return (
    <div className="page">
      <PageHead back eyebrow="Rehabilitation" title="Rehab visit tracker" sub="Log motion, girth, muscle grade and pain at each visit. Stays on this phone only. Do not type names or hospital numbers." />
      <div className="tool">
        <label className="num calc-num"><span>Case label (no names), for example &ldquo;Case A knee ACL&rdquo;</span><span className="num-input"><input type="text" value={d.label} onChange={set('label')} maxLength={40} /></span></label>
        <label className="num calc-num"><span>Date</span><span className="num-input"><input type="date" value={d.date} onChange={set('date')} /></span></label>
        {num('Motion, injured side', 'motInj', '°')}
        {num('Motion, other side', 'motOth', '°')}
        {num('Girth, injured side', 'girInj', 'cm', 0.5)}
        {num('Girth, other side', 'girOth', 'cm', 0.5)}
        {num('Muscle grade (0 to 5)', 'grade', '/5')}
        {num('Pain (0 to 10)', 'pain', '/10')}
        <label className="num calc-num"><span>Note (short)</span><span className="num-input"><input type="text" value={d.note} onChange={set('note')} maxLength={80} /></span></label>
        <button className="btn" onClick={add} disabled={!d.label.trim()}>Save visit</button>
      </div>
      {labels.length > 0 && (
        <div className="row" style={{ gap: 8, flexWrap: 'wrap', margin: '12px 0' }}>
          <button className={`btn ${filter === '' ? '' : 'ghost'}`} onClick={() => setFilter('')}>All</button>
          {labels.map((l) => <button key={l} className={`btn ${filter === l ? '' : 'ghost'}`} onClick={() => setFilter(l)}>{l}</button>)}
        </div>
      )}
      {shown.length > 1 && first && last && (
        <div className="result ok" role="status">
          <b>First to last visit:</b> motion {delta(first.motInj, last.motInj) || '–'}°, girth {delta(first.girInj, last.girInj) || '–'} cm, muscle grade {delta(first.grade, last.grade) || '–'}, pain {delta(first.pain, last.pain) || '–'}.
        </div>
      )}
      <div className="list-card">
        {shown.length === 0 && <p className="muted" style={{ padding: 12 }}>No visits saved yet.</p>}
        {shown.map((v) => (
          <div key={v.id} className="row between" style={{ padding: '10px 12px', gap: 8, alignItems: 'flex-start' }}>
            <div>
              <b>{v.label}</b> <span className="muted">{v.date}</span><br />
              <span className="muted">Motion {fmt(v.motInj)}/{fmt(v.motOth)}° · Girth {fmt(v.girInj)}/{fmt(v.girOth)} cm · Grade {fmt(v.grade)} · Pain {fmt(v.pain)}</span>
              {v.note && <div>{v.note}</div>}
            </div>
            <button className="btn ghost" aria-label={`Delete visit ${v.date}`} onClick={() => save(visits.filter((x) => x.id !== v.id))}>Delete</button>
          </div>
        ))}
      </div>
      <p className="muted">Injured side first, other side second. Same method each visit. Nothing is uploaded.</p>
    </div>
  );
}
