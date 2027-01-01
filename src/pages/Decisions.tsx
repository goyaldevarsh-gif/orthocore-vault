import { Link, useParams } from 'react-router-dom';
import { TOPIC_MAP } from '../content';
import { CLASSIFICATION_MAP } from '../content/classifications';
import { CALCULATORS } from '../content/calculators';
import { QUESTIONS, QUESTION_MAP, type Decision } from '../content/decisions';
import { PageHead, RowLink } from '../components/ui';
import { NotFound } from './Misc';

function resolve(r: Decision): { to: string; title: string; icon: string } | null {
  if (r.k === 'page') { const t = TOPIC_MAP[r.id]; return t ? { to: `/topic/${r.id}${r.s ? `?s=${encodeURIComponent(r.s)}` : ''}`, title: t.title, icon: 'BookOpen' } : null; }
  if (r.k === 'cls') { const c = CLASSIFICATION_MAP[r.id]; return c ? { to: `/classifications/${r.id}`, title: c.title, icon: 'ListTree' } : null; }
  const c = CALCULATORS.find((x) => x.id === r.id); return c ? { to: `/tools/${r.id}`, title: c.title, icon: 'Calculator' } : null;
}

export function DecisionHome() {
  return (
    <div className="page">
      <PageHead title="Decision centre" sub="Not only information: the decision behind it. Each question opens the pages that answer it, at the part that decides." />
      <div className="list-card">
        {QUESTIONS.map((q) => <RowLink key={q.id} to={`/decisions/${q.id}`} icon={q.icon} title={q.title} sub={q.sub} />)}
      </div>
      <p className="tiny muted" style={{ marginTop: 12 }}>Looking for a step in your day instead? Try <Link to="/duty">Duty mode</Link>.</p>
    </div>
  );
}

export function DecisionPage() {
  const { q = '' } = useParams();
  const d = QUESTION_MAP[q];
  if (!d) return <NotFound />;
  return (
    <div className="page">
      <PageHead eyebrow="Decision centre" title={d.title} sub={d.sub} />
      <div className="list-card">
        {d.rows.map((r) => { const v = resolve(r); return v ? <RowLink key={r.k + r.id + (r.s ?? '')} to={v.to} icon={v.icon} title={r.decides} sub={v.title} /> : null; })}
      </div>
    </div>
  );
}
