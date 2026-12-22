import { Link } from 'react-router-dom';
import { LIVE_EVIDENCE as EVIDENCE, TOPIC_MAP, isVisibleTopic } from '../content';
import { RefLink } from '../components/Blocks';
import { PageHead } from '../components/ui';

export function EvidencePage() {
  return (
    <div className="page">
      <PageHead title="Evidence Updates" sub="New publications, changed recommendations and landmark trials behind each topic." />
      {!EVIDENCE.length && <p className="muted">Knee and hip arthroplasty evidence updates will appear here as topics are built.</p>}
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
                {e.topics.filter((t) => isVisibleTopic(t)).map((t) => <Link key={t} to={`/topic/${t}`} className="pill">{TOPIC_MAP[t].title}</Link>)}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
