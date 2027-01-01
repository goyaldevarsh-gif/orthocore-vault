import { Link, useParams } from 'react-router-dom';
import { LEVELS, PATH_TRACKS, pathFor } from '../content/learnpaths';
import { PageHead, RowLink } from '../components/ui';
import { NotFound } from './Misc';

export function LearnHome() {
  return (
    <div className="page">
      <PageHead title="Learning paths" sub="One subject, taught in order: start here, do the operation, then the hard cases. Every step is a page you can open." />
      <div className="list-card">
        {PATH_TRACKS.map((t) => { const p = pathFor(t); const n = p.beginner.length + p.intermediate.length + p.advanced.length; return <RowLink key={t.id} to={`/learn/${t.id}`} icon={t.icon} title={t.title} sub={`${t.sub} · ${n} pages`} />; })}
      </div>
    </div>
  );
}

export function LearnTrack() {
  const { track = '' } = useParams();
  const t = PATH_TRACKS.find((x) => x.id === track);
  if (!t) return <NotFound />;
  const p = pathFor(t);
  return (
    <div className="page">
      <PageHead eyebrow="Learning path" title={t.title} sub="Go level by level. Each step opens the full page." />
      {LEVELS.map((l) => (
        <section key={l.id} style={{ marginTop: 18 }}>
          <h2>{l.title}</h2>
          <p className="muted tiny">{l.sub} · {p[l.id].length} pages</p>
          <div className="list-card">
            {p[l.id].map((s, i) => (
              <div key={s.id}>
                {(i === 0 || p[l.id][i - 1].category !== s.category) && <div className="tiny muted" style={{ padding: '8px 14px 2px' }}>{s.section}: {s.category}</div>}
                <RowLink to={`/topic/${s.page}`} num={s.no} title={s.title} sub={s.note} />
              </div>
            ))}
          </div>
        </section>
      ))}
      <p className="tiny muted" style={{ marginTop: 12 }}>Need a decision rather than a lesson? Try the <Link to="/decisions">Decision centre</Link>.</p>
    </div>
  );
}
