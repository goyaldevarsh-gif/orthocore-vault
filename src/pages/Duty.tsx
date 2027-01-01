import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { TOPIC_MAP, PATHWAY_MAP } from '../content';
import { CHECKLIST_MAP } from '../content/checklists';
import { CLASSIFICATION_MAP } from '../content/classifications';
import { CALCULATORS } from '../content/calculators';
import { DUTIES, DUTY_MAP, REGION_LABEL, type Region, type WRow } from '../content/workflow';
import { Icon } from '../components/Icon';
import { PageHead, RowLink } from '../components/ui';
import { NotFound } from './Misc';

const LAST = 'ocv.duty.last';
const ICON: Record<WRow['k'], string> = { page: 'BookOpen', chk: 'CircleCheck', cls: 'ListTree', calc: 'Calculator', path: 'Route' };

function resolve(r: WRow): { to: string; title: string; sub?: string } | null {
  switch (r.k) {
    case 'page': { const t = TOPIC_MAP[r.id]; return t ? { to: `/topic/${r.id}`, title: t.title, sub: r.note } : null; }
    case 'chk': { const c = CHECKLIST_MAP[r.id]; return c ? { to: `/checklists/${r.id}`, title: c.title, sub: r.note ? `Checklist · ${r.note}` : 'Checklist' } : null; }
    case 'cls': { const c = CLASSIFICATION_MAP[r.id]; return c ? { to: `/classifications/${r.id}`, title: c.title, sub: r.note ? `Classification · ${r.note}` : 'Classification' } : null; }
    case 'calc': { const c = CALCULATORS.find((x) => x.id === r.id); return c ? { to: `/tools/${r.id}`, title: c.title, sub: r.note ? `Calculator · ${r.note}` : 'Calculator' } : null; }
    case 'path': { const p = PATHWAY_MAP[r.id]; return p ? { to: `/pathways/${r.id}`, title: p.title, sub: r.note ? `Pathway · ${r.note}` : 'Pathway' } : null; }
  }
}

/** Pick a duty. */
export function DutyHome() {
  const last = (() => { try { return localStorage.getItem(LAST) ?? ''; } catch { return ''; } })();
  const [d, s] = last.split('/');
  const lastStep = DUTY_MAP[d]?.steps.find((x) => x.id === s);
  return (
    <div className="page">
      <PageHead title="Duty mode" sub="Start from what you are doing now. Each step opens the pages, checklists and tools you need for it." />
      {lastStep && <Link to={`/duty/${d}/${s}`} className="h4-ai"><Icon name="History" size={18} /><b>Back to: {DUTY_MAP[d].title} · {lastStep.title}</b><Icon name="ChevronRight" size={20} /></Link>}
      <div className="list-card" style={{ marginTop: 12 }}>
        {DUTIES.map((x) => <RowLink key={x.id} to={`/duty/${x.id}`} icon={x.icon} title={x.title} sub={x.steps.map((st) => st.title).join('  ›  ')} />)}
      </div>
    </div>
  );
}

/** The steps of one duty. */
export function DutyPage() {
  const { duty = '' } = useParams();
  const d = DUTY_MAP[duty];
  if (!d) return <NotFound />;
  return (
    <div className="page">
      <PageHead eyebrow="Duty mode" title={d.title} sub={d.sub} />
      <div className="list-card">
        {d.steps.map((s, i) => <RowLink key={s.id} to={`/duty/${d.id}/${s.id}`} num={i + 1} title={s.title} sub={s.sub} />)}
      </div>
    </div>
  );
}

/** One step: what to do now, what to look up, which tools. */
export function DutyStepPage() {
  const { duty = '', step = '' } = useParams();
  const d = DUTY_MAP[duty];
  const i = d ? d.steps.findIndex((s) => s.id === step) : -1;
  const [reg, setReg] = useState<Region | null>(null);
  useEffect(() => { if (d && i >= 0) { try { localStorage.setItem(LAST, `${d.id}/${step}`); } catch { /* private mode */ } } setReg(null); }, [d, i, step]);
  if (!d || i < 0) return <NotFound />;
  const s = d.steps[i];
  const regions = [...new Set(s.groups.flatMap((g) => g.rows.map((r) => r.r)).filter((x): x is Region => !!x))];
  const prev = d.steps[i - 1], next = d.steps[i + 1];
  return (
    <div className="page">
      <PageHead eyebrow={`${d.title} · step ${i + 1} of ${d.steps.length}`} title={s.title} sub={s.sub} />
      {regions.length > 0 && (
        <div className="chips" role="group" aria-label="Body region" style={{ marginBottom: 12 }}>
          {regions.map((r) => <button key={r} type="button" className={`chip ${reg === r ? 'on' : ''}`} aria-pressed={reg === r} onClick={() => setReg(reg === r ? null : r)}>{REGION_LABEL[r]}</button>)}
        </div>
      )}
      {s.groups.map((g) => {
        if (g.label === 'The injury' && !reg) return <p key={g.label} className="tiny muted" style={{ margin: '4px 0 14px' }}>Choose a region above to see the injury pages.</p>;
        const rows = g.rows.filter((r) => !r.r || r.r === reg).map((r) => ({ r, v: resolve(r) })).filter((x) => x.v);
        if (!rows.length) return null;
        return (
          <section key={g.label} aria-label={g.label} style={{ marginBottom: 14 }}>
            <h2 className="h-sm">{g.label === 'The injury' && reg ? REGION_LABEL[reg] : g.label}</h2>
            <div className="list-card">
              {rows.map(({ r, v }) => <RowLink key={r.k + r.id} to={v!.to} icon={ICON[r.k]} title={v!.title} sub={v!.sub} />)}
            </div>
          </section>
        );
      })}
      <div className="row between" style={{ marginTop: 8 }}>
        {prev ? <Link className="btn" to={`/duty/${d.id}/${prev.id}`}>‹ {prev.title}</Link> : <span />}
        {next ? <Link className="btn primary" to={`/duty/${d.id}/${next.id}`}>{next.title} ›</Link> : <Link className="btn" to={`/duty/${d.id}`}>All steps</Link>}
      </div>
    </div>
  );
}
