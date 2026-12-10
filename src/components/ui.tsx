import { Link, useNavigate } from 'react-router-dom';
import type { ReactNode } from 'react';
import { Icon } from './Icon';

export function PageHead({ eyebrow, title, sub, back, right }: { eyebrow?: string; title: string; sub?: string; back?: boolean; right?: ReactNode }) {
  const nav = useNavigate();
  return (
    <div className="page-head">
      {back && <button className="back" onClick={() => (history.length > 1 ? nav(-1) : nav('/'))}><Icon name="ChevronLeft" size={18} /> Back</button>}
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

export function RowLink({ to, icon, title, sub, badge, muted }: { to: string; icon?: string; title: string; sub?: string; badge?: string; muted?: boolean }) {
  return (
    <Link to={to} className={`rowlink ${muted ? 'is-muted' : ''}`}>
      {icon && <span className="rowlink-icon"><Icon name={icon} size={20} /></span>}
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
