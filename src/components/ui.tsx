import { Link } from 'react-router-dom';
import { useEffect, useState, type ReactNode } from 'react';
import { Icon } from './Icon';

export function PageHead({ eyebrow, title, sub, back, right }: { eyebrow?: string; title: string; sub?: string; back?: boolean; right?: ReactNode }) {
  void back; // the top bar carries the back button
  return (
    <div className="page-head">
      {eyebrow && <div className="eyebrow">{eyebrow}</div>}
      <div className="row between"><h1>{title}</h1>{right}</div>
      {sub && <p className="muted">{sub}</p>}
    </div>
  );
}

export function SearchLink({ placeholder }: { placeholder: string }) {
  return (
    <Link to="/search" className="search-field" role="search">
      <Icon name="Search" size={18} /><span>{placeholder}</span>
    </Link>
  );
}

export function RowLink({ to, icon, num, title, sub, badge, muted }: { to: string; icon?: string; num?: number; title: string; sub?: string; badge?: string; muted?: boolean }) {
  return (
    <Link to={to} className={`rowlink ${muted ? 'is-muted' : ''}`}>
      {icon && <span className="rowlink-icon"><Icon name={icon} size={20} /></span>}
      {num && <span className="rowlink-icon num">{num}</span>}
      <span className="rowlink-body"><b>{title}</b>{sub && <small>{sub}</small>}</span>
      {badge && <span className="badge">{badge}</span>}
      <Icon name="ChevronRight" size={18} className="chev" />
    </Link>
  );
}

export function SectionTitle({ children, to, action }: { children: ReactNode; to?: string; action?: string }) {
  return (
    <div className="section-title">
      <h2>{children}</h2>
      {to && <Link to={to}>{action ?? 'View all'} <Icon name="ArrowRight" size={14} /></Link>}
    </div>
  );
}

export function Empty({ icon, title, text }: { icon: string; title: string; text: string }) {
  return (
    <div className="empty"><Icon name={icon} size={28} /><b>{title}</b><span>{text}</span></div>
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

export function Highlight({ text, q }: { text: string; q: string }) {
  const terms = q.toLowerCase().split(/\s+/).filter((t) => t.length > 1);
  if (!terms.length) return <>{text}</>;
  const re = new RegExp(`(${terms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'gi');
  return <>{text.split(re).map((p, i) => (i % 2 === 1 ? <mark key={i}>{p}</mark> : <span key={i}>{p}</span>))}</>;
}

/** Copyright and educational-use line shown at the bottom of every page and the welcome screens. */
export function CopyrightFooter({ className = '' }: { className?: string }) {
  return (
    <footer className={`copyright ${className}`.trim()}>
      <p>© OrthoCore Vault. Dr. Devarsh Goyal. All rights reserved.</p>
      <p>Educational reference. Not a substitute for clinical judgement, senior advice or local protocols.</p>
    </footer>
  );
}
