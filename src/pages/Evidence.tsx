import { Link } from 'react-router-dom';
import { EVIDENCE, TOPIC_MAP } from '../content';
import { RefLink } from '../components/Blocks';
import { PageHead } from '../components/ui';

export function EvidencePage() {
  return (
    <div className="page">
      <PageHead title="Evidence Updates" sub="New publications, changed recommendations and landmark trials behind each topic." />
      <div className="timeline">
        {EVIDENCE.map((e) => (
          <div key={e.id} className="tl-item">
            <div className="tl-dot" />
            <div className="tl-body">
              <div className="row gap"><span className={`pill ${e.kind === 'Guideline' ? 'teal' : ''}`}>{e.kind}</span><span className="tiny muted">{e.date}</span></div>
              <b>{e.title}</b>
              <p>{e.takeaway}</p>
              <div className="row gap wrap">
                <RefLink id={e.ref} />
                {e.topics.map((t) => <Link key={t} to={`/topic/${t}`} className="pill">{TOPIC_MAP[t].title}</Link>)}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
