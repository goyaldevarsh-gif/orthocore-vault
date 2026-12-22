import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import { Link, useLocation } from 'react-router-dom';
import { Icon } from './Icon';
import { CATEGORY_MAP, TOPIC_MAP } from '../content';
import { JOINTS, JOINTS_TITLE } from '../content/tree';
import { WHATS_NEW } from '../content/whatsnew';
import { useStore } from '../lib/store';

/* ---------- open/close store ---------- */
let isOpen = false;
const subs = new Set<() => void>();
const set = (v: boolean) => { isOpen = v; subs.forEach((s) => s()); };
export const menu = { open: () => set(true), close: () => set(false) };
const useMenuOpen = () => useSyncExternalStore((cb) => { subs.add(cb); return () => { subs.delete(cb); }; }, () => isOpen);

export function useUnread() {
  const seen = useStore((s) => s.newsSeen);
  const i = WHATS_NEW.findIndex((n) => n.id === seen);
  return i === -1 ? WHATS_NEW.length : i;
}

interface Item { to: string; label: string; icon: string }

/** ☰ menu, below the joints: plain links in a few groups. */
const LINK_SECTIONS: { id: string; title: string; icon: string; items: Item[] }[] = [
  { id: 'guidelines', title: 'Guidelines', icon: 'Library', items: [
    { to: '/guidelines', label: 'Guidelines', icon: 'Library' },
    { to: '/pathways', label: 'Pathways', icon: 'Route' },
    { to: '/evidence', label: 'Evidence', icon: 'FlaskConical' },
    { to: '/sources', label: 'Sources & methodology', icon: 'BookOpen' }
  ] },
  { id: 'tools', title: 'Tools', icon: 'Calculator', items: [
    { to: '/tools?s=calculators', label: 'Calculators & scores', icon: 'Calculator' },
    { to: '/classifications', label: 'Classifications', icon: 'ListTree' },
    { to: '/checklists', label: 'Checklists', icon: 'CircleCheck' }
  ] },
  { id: 'me', title: 'My Library', icon: 'Bookmark', items: [
    { to: '/saved', label: 'Bookmarks & offline', icon: 'Bookmark' },
    { to: '/workspace', label: 'Recently viewed', icon: 'History' }
  ] },
  { id: 'more', title: 'Settings & More', icon: 'Settings', items: [
    { to: '/settings', label: 'Settings', icon: 'Settings' },
    { to: '/profile', label: 'Profile & sign-in', icon: 'UserRound' },
    { to: '/whats-new', label: "What's new", icon: 'Newspaper' },
    { to: '/about', label: 'About', icon: 'Info' },
    { to: '/team', label: 'Team verification', icon: 'ShieldCheck' },
    { to: '/review', label: 'Review checklist', icon: 'CircleCheck' }
  ] }
];

function isActive(pathname: string, search: string, to: string) {
  const [p, q = ''] = to.split('?');
  if (q) return pathname === p && new URLSearchParams(search).toString() === q;
  if (p === '/') return pathname === '/';
  return pathname === p || pathname.startsWith(p + '/');
}

/** Joints & Joint Diseases > joint > topic > sub-topics. One joint and one topic are open at a time; the page being read is already open. */
function JointTree({ current, currentCat, open }: { current?: string; currentCat?: string; open: boolean }) {
  const groupNow = JOINTS.flatMap((j) => j.groups).find((g) => current && g.ids.includes(current))?.title;
  const [joint, setJoint] = useState(currentCat);
  const [group, setGroup] = useState(groupNow);
  useEffect(() => { if (open) { setJoint(currentCat); setGroup(groupNow); } }, [open, currentCat, groupNow]);
  const leaf = (id: string, label: string, n?: number) => (
    <Link to={`/topic/${id}`} className={`tree-leaf${id === current ? ' on' : ''}`} aria-current={id === current ? 'page' : undefined} onClick={menu.close}>{n && <span className="tree-n">{n}</span>}{label}</Link>
  );
  return (
    <ul className="tree">
      {JOINTS.map((j) => {
        const o = joint === j.category;
        return (
          <li key={j.category}>
            <button className={`tree-row sec${o ? ' on' : ''}`} aria-expanded={o} onClick={() => setJoint(o ? undefined : j.category)}>
              <span className="ico sm"><Icon name={CATEGORY_MAP[j.category].icon} size={16} /></span>
              <span className="grow" style={{ fontWeight: 700 }}>{j.name}</span>
              <Icon name="ChevronRight" size={16} className={`muted chev${o ? ' rot' : ''}`} />
            </button>
            {o && (
              <ul className="tree-sub">
                {j.groups.map((g) => {
                  if (g.ids.length === 1) return <li key={g.title}>{leaf(g.ids[0], g.title)}</li>;
                  const go = group === g.title;
                  return (
                    <li key={g.title}>
                      <button className="tree-leaf tree-grp" aria-expanded={go} onClick={() => setGroup(go ? undefined : g.title)}>
                        <span className="grow">{g.title}</span><Icon name="ChevronRight" size={16} className={`muted chev${go ? ' rot' : ''}`} />
                      </button>
                      {go && <ul className="tree-sub deep">{g.ids.map((id, i) => <li key={id}>{leaf(id, TOPIC_MAP[id].title, i + 1)}</li>)}</ul>}
                    </li>
                  );
                })}
              </ul>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export function MenuDrawer() {
  const open = useMenuOpen();
  const unread = useUnread();
  const { pathname, search, key } = useLocation();
  const panel = useRef<HTMLDivElement>(null);
  const current = pathname.match(/^\/topic\/(.+)/)?.[1];
  const currentCat = current ? TOPIC_MAP[current]?.category : pathname.match(/^\/c\/(.+)/)?.[1];

  useEffect(() => menu.close(), [key]);
  useEffect(() => { panel.current?.toggleAttribute('inert', !open); }, [open]);
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === 'Escape' && menu.close();
    document.addEventListener('keydown', k);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    panel.current?.querySelector<HTMLElement>('[data-autofocus]')?.focus({ preventScroll: true });
    return () => { document.removeEventListener('keydown', k); document.body.style.overflow = prev; };
  }, [open]);

  return createPortal(
    <div className={`drawer-wrap${open ? ' open' : ''}`} aria-hidden={!open}>
      <div className="drawer-bg" onClick={menu.close} />
      <div className="drawer" ref={panel} role="dialog" aria-modal="true" aria-label="Menu">
        <div className="drawer-head">
          <span className="row" style={{ gap: 8 }}>
            <img src="./brand/mark.webp" alt="" width={30} height={30} />
            <span style={{ fontWeight: 800 }}>OrthoCore <span style={{ color: 'var(--teal)' }}>Vault</span></span>
          </span>
          <button className="icon-btn" data-autofocus onClick={menu.close} aria-label="Close menu"><Icon name="X" /></button>
        </div>
        <nav className="drawer-body" aria-label="All screens">
          <ul className="tree top">
            <li><Link to="/" className={`tree-row${pathname === '/' ? ' on' : ''}`} onClick={menu.close}><Icon name="House" size={20} className="muted" /><span className="grow" style={{ fontWeight: 600 }}>Home</span></Link></li>
            <li><Link to="/ai" className={`tree-row${pathname === '/ai' ? ' on' : ''}`} onClick={menu.close}><Icon name="Sparkles" size={20} style={{ color: 'var(--teal)' }} /><span className="grow" style={{ fontWeight: 600 }}>Expert AI</span></Link></li>
          </ul>
          <div className="drawer-group flat">
            <Link to="/joints" className="drawer-label" onClick={menu.close}>{JOINTS_TITLE}</Link>
            <JointTree current={current} currentCat={currentCat} open={open} />
          </div>
          {LINK_SECTIONS.map((g) => (
            <div className="drawer-group flat" key={g.id}>
              <p className="drawer-label">{g.title}{g.id === 'more' && unread > 0 ? <span className="news-count">{unread}</span> : null}</p>
              <ul className="tree">
                {g.items.map((i) => (
                  <li key={i.to}>
                    <Link to={i.to} className={`tree-row${isActive(pathname, search, i.to) ? ' on' : ''}`} onClick={menu.close}>
                      <Icon name={i.icon} size={20} className="muted" /><span className="grow" style={{ fontWeight: 600 }}>{i.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <p className="drawer-foot"><Icon name="Check" size={14} /> Works offline: every topic is saved on this device</p>
      </div>
    </div>,
    document.body
  );
}

export function MenuButton({ label }: { label?: boolean } = {}) {
  const open = useMenuOpen();
  const unread = useUnread();
  return (
    <button data-tour="menu" className={label ? 'menu-pill' : 'icon-btn'} onClick={menu.open} aria-label="Open menu" aria-expanded={open}>
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden><path d="M4 7h16M4 12h16M4 17h16" /></svg>
      {label && <span>Menu</span>}
      {unread > 0 && <span className="news-dot" aria-label="New updates" />}
    </button>
  );
}
