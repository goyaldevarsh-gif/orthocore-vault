import { useEffect, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from './Icon';
import type { Review, Topic } from '../content/types';
import { DEPT_MAP } from '../content';

export function ReviewBadge({ review }: { review: Review }) {
  return review.status === 'consultant-reviewed'
    ? <span className="badge ok"><Icon name="Check" size={13} /> Consultant reviewed {review.reviewedOn}</span>
    : <span className="badge draft" title="Written from cited sources; awaiting consultant review"><Icon name="AlertTriangle" size={13} /> Draft · awaiting consultant review</span>;
}

export function TopicRow({ topic, right, sub }: { topic: Topic; right?: ReactNode; sub?: ReactNode }) {
  return (
    <Link to={`/topic/${topic.id}`} className="list-item">
      <span className={`ico${topic.emergency ? ' red' : ''}`}><Icon name={DEPT_MAP[topic.dept].icon} size={19} /></span>
      <span className="grow">
        <span className="title">{topic.title}</span>
        {topic.startHere && <span className="badge red" style={{ marginLeft: 6 }}>Start here</span>}
        <span className="small muted" style={{ display: 'block' }}>{sub ?? topic.summary}</span>
      </span>
      {right ?? <Icon name="ChevronRight" size={18} className="muted" />}
    </Link>
  );
}

export function SectionTitle({ icon, title, action }: { icon?: string; title: string; action?: ReactNode }) {
  return (
    <div className="section-title">
      <h2>{icon && <Icon name={icon} size={18} />} {title}</h2>
      {action}
    </div>
  );
}

export function Sheet({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [onClose]);
  return (
    <div className="sheet-bg" onClick={onClose} role="dialog" aria-modal="true" aria-label={title}>
      <div className="sheet" onClick={(e) => e.stopPropagation()}>
        <div className="row" style={{ justifyContent: 'space-between', marginBottom: 6 }}>
          <h3>{title}</h3>
          <button className="icon-btn" onClick={onClose} aria-label="Close"><Icon name="X" /></button>
        </div>
        {children}
      </div>
    </div>
  );
}

let toastSet: ((s: string | null) => void) | null = null;
export function toast(msg: string) { toastSet?.(msg); }
export function ToastHost() {
  const [msg, setMsg] = useState<string | null>(null);
  useEffect(() => { toastSet = setMsg; return () => { toastSet = null; }; }, []);
  useEffect(() => { if (!msg) return; const t = setTimeout(() => setMsg(null), 1800); return () => clearTimeout(t); }, [msg]);
  return msg ? <div className="toast" role="status">{msg}</div> : null;
}

export async function copyText(text: string) {
  try { await navigator.clipboard.writeText(text); toast('Copied'); }
  catch { toast('Copy not available on this device'); }
}

export function Highlight({ text, q }: { text: string; q: string }) {
  const terms = q.toLowerCase().split(/\s+/).filter((t) => t.length > 1);
  if (!terms.length) return <>{text}</>;
  const re = new RegExp(`(${terms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'gi');
  return <>{text.split(re).map((p, i) => (i % 2 === 1 ? <mark key={i}>{p}</mark> : <span key={i}>{p}</span>))}</>;
}
