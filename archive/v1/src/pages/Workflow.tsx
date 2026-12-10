import { Link, useParams } from 'react-router-dom';
import { WORKFLOWS } from '../content/workflows';
import { DEPT_MAP, TOPIC_MAP } from '../content';
import { Icon } from '../components/Icon';
import { NotFound } from './More';

export function WorkflowPage() {
  const { id } = useParams();
  const w = WORKFLOWS.find((x) => x.id === id);
  if (!w) return <NotFound />;
  const dept = DEPT_MAP[w.dept];
  return (
    <div className="stack">
      <div className="crumbs"><Link to="/library">Library</Link> › <Link to={`/dept/${dept.id}`}>{dept.title}</Link></div>
      <h1 className="row"><Icon name="Route" size={26} /> {w.title}</h1>
      <p className="muted" style={{ margin: 0 }}>{w.steps.map((s) => s.label).join(' → ')}</p>
      <ol className="steps">
        {w.steps.map((s) => (
          <li key={s.label}>
            <div className="card pad">
              <b>{s.label}</b>
              {s.topics.length ? (
                <div className="chips" style={{ flexWrap: 'wrap', marginTop: 8 }}>
                  {s.topics.map((t) => TOPIC_MAP[t] && <Link key={t} className="chip" to={`/topic/${t}`}>{TOPIC_MAP[t].title}</Link>)}
                </div>
              ) : <div className="small muted">Planned · phase {w.phase}</div>}
              {s.note && <div className="tiny muted" style={{ marginTop: 6 }}>{s.note}</div>}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
