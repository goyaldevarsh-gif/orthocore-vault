import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { FEED } from '../content/whatsnew';
import { markNewsSeen } from '../lib/whatsnew';

const KIND = {
  topic: { icon: 'FileText', label: 'New in the library' },
  app: { icon: 'RefreshCw', label: 'App update' }
} as const;

const fmt = (d: string) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

export function WhatsNewPage() {
  useEffect(() => markNewsSeen(), []);
  return (
    <div className="stack">
      <h1>What&apos;s new</h1>
      <div className="card pad row" style={{ gap: 12, alignItems: 'flex-start' }}>
        <span className="ico"><Icon name="ShieldCheck" size={20} /></span>
        <div className="small">
          <b>Content status</b>
          <p className="muted" style={{ margin: '2px 0 0' }}>Every topic stays marked Draft until a doctor on the team verifies it against its cited sources. New and changed topics are listed below, newest first.</p>
        </div>
      </div>
      <div className="stack" style={{ gap: 8 }}>
        {FEED.map((f) => {
          const k = KIND[f.kind];
          const body = (
            <>
              <span className="ico"><Icon name={k.icon} size={19} /></span>
              <span className="grow">
                <span className="tiny muted" style={{ display: 'block', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '.04em' }}>{k.label} · {fmt(f.date)}</span>
                <span className="title" style={{ display: 'block' }}>{f.title}</span>
                <span className="small muted" style={{ display: 'block' }}>{f.body}</span>
              </span>
            </>
          );
          return f.to
            ? <Link key={f.id} to={f.to} className="card pad row" style={{ gap: 12, alignItems: 'flex-start' }}>{body}</Link>
            : <div key={f.id} className="card pad row" style={{ gap: 12, alignItems: 'flex-start' }}>{body}</div>;
        })}
      </div>
    </div>
  );
}
