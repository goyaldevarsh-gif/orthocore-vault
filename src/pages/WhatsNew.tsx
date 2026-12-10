import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { WHATS_NEW } from '../content/whatsnew';
import { Icon } from '../components/Icon';
import { PageHead } from '../components/ui';
import { markNewsSeen } from '../lib/store';

export function WhatsNewPage() {
  useEffect(() => { if (WHATS_NEW[0]) markNewsSeen(WHATS_NEW[0].id); }, []);
  return (
    <div className="page">
      <PageHead title="What's new" sub="New topics and changed guidelines. Guidelines are checked on the 1st and 16th of every month; each entry links to its source." />
      <div className="timeline">
        {WHATS_NEW.map((n) => (
          <div key={n.id} className="tl-item">
            <div className="tl-dot" />
            <div className="tl-body">
              <div className="row gap"><span className={`pill ${n.kind === 'Guideline' ? 'teal' : ''}`}>{n.kind}</span><span className="tiny muted">{n.date}</span></div>
              <b>{n.title}</b>
              <p>{n.text}</p>
              <div className="row gap wrap">
                {n.url && <a className="ref-link" href={n.url} target="_blank" rel="noopener noreferrer">Source <Icon name="ExternalLink" size={12} /></a>}
                {n.topic && <Link className="pill" to={`/topic/${n.topic}`}>Open topic</Link>}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
