import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { WHATS_NEW } from '../content/whatsnew';
import { Icon } from '../components/Icon';
import { PageHead } from '../components/ui';
import { markNewsSeen } from '../lib/store';

const fmt = (d: string) => new Date(d + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

export function WhatsNewPage() {
  useEffect(() => { if (WHATS_NEW[0]) markNewsSeen(WHATS_NEW[0].id); }, []);
  return (
    <div className="page">
      <PageHead title="What's new" sub="Newest first. Tap Open page to go straight to it. Guidelines are checked on the 1st and 16th of every month; each entry links to its source." />
      <div className="timeline">
        {WHATS_NEW.map((n, i) => (
          <div key={n.id}>
            {(i === 0 || WHATS_NEW[i - 1].date !== n.date) && <div className="tiny muted wn-day"><b>{fmt(n.date)}</b></div>}
          <div className="tl-item">
            <div className="tl-dot" />
            <div className="tl-body">
              <div className="row gap"><span className={`pill ${n.kind === 'Guideline' ? 'teal' : ''}`}>{n.kind}</span><span className="tiny muted">{n.date}</span></div>
              <b>{n.title}</b>
              <p>{n.text}</p>
              <div className="row gap wrap">
                {n.url && <a className="ref-link" href={n.url} target="_blank" rel="noopener noreferrer">Source <Icon name="ExternalLink" size={12} /></a>}
                {n.topic && <Link className="pill teal" to={`/topic/${n.topic}`}>Open page</Link>}
                {n.links?.map((l) => <Link key={l.to} className="pill teal" to={l.to}>{l.label}</Link>)}
              </div>
            </div>
          </div>
          </div>
        ))}
      </div>
    </div>
  );
}
