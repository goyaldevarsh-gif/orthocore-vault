import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import { Link, useLocation } from 'react-router-dom';
import { Icon } from './Icon';
import { CATEGORIES, TOPIC_MAP, topicsIn } from '../content';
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

/** ☰ menu: a few broad sections; tap one to open it, then the topic groups inside (max 3 taps to a topic). */
const WARD_CATS = ['ward', 'essentials'];
const LINK_SECTIONS: { id: string; title: string; icon: string; items: Item[] }[] = [
  { id: 'guidelines', title: 'Guidelines', icon: 'Library', items: [
    { to: '/guidelines', label: 'Guidelines', icon: 'Library' },
    { to: '/pathways', label: 'Pathways', icon: 'Route' },
    { to: '/evidence', label: 'Evidence', icon: 'FlaskConical' },
    { to: '/sources', label: 'Sources & methodology', icon: 'BookOpen' }
  ] },
  { id: 'tools', title: 'Tools', icon: 'Calculator', items: [
    { to: '/finder', label: 'Splint, cast or brace finder', icon: 'Layers' },
    { to: '/tools?s=calculators', label: 'Calculators & scores', icon: 'Calculator' },
    { to: '/tools?s=classifications', label: 'Classifications, rehab & imaging', icon: 'ListTree' }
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

const fullCount = (catId: string) => topicsIn(catId).filter((t) => t.status === 'full').length;

interface Section { id: string; title: string; icon: string; count?: number; items: (Item & { n?: number })[] }

function buildSections(): Section[] {
  const cats = (area: string, wardOnly = false) => CATEGORIES.filter((c) => c.area === area && (wardOnly ? WARD_CATS.includes(c.id) : !WARD_CATS.includes(c.id)));
  const toItems = (list: typeof CATEGORIES) => list.map((c) => ({ to: `/c/${c.id}`, label: c.title, icon: c.icon, n: fullCount(c.id) }));
  const trauma = cats('trauma'), cold = cats('cold'), ward = cats('trauma', true);
  return [
    { id: 'trauma', title: 'Trauma Orthopaedics', icon: 'Bone', count: trauma.reduce((a, c) => a + fullCount(c.id), 0), items: [{ to: '/trauma', label: 'All trauma', icon: 'Bone' }, ...toItems(trauma)] },
    { id: 'cold', title: 'Cold Orthopaedics', icon: 'Activity', count: cold.reduce((a, c) => a + fullCount(c.id), 0), items: [{ to: '/cold', label: 'All subspecialties', icon: 'Activity' }, ...toItems(cold)] },
    { id: 'ward', title: 'Ward & Perioperative', icon: 'Stethoscope', count: ward.reduce((a, c) => a + fullCount(c.id), 0), items: [{ to: '/finder', label: 'Which splint, cast or brace?', icon: 'Layers' }, ...toItems(ward)] },
  ];
}

export function MenuDrawer() {
  const open = useMenuOpen();
  const unread = useUnread();
  const { pathname, search, key } = useLocation();
  const panel = useRef<HTMLDivElement>(null);
  const sections = useMemo(buildSections, []);
  const current = pathname.match(/^\/topic\/(.+)/)?.[1];
  const currentCat = current ? TOPIC_MAP[current]?.category : pathname.match(/^\/c\/(.+)/)?.[1];
  const home = sections.find((sec) => sec.items.some((i) => isActive(pathname, search, i.to) || (currentCat && i.to === `/c/${currentCat}`)))?.id;
  const [openId, setOpenId] = useState<string | undefined>(home);
  useEffect(() => { if (open) setOpenId(home); }, [open, home]);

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
          <div className="drawer-group">
            <ul className="tree">
              {sections.map((sec) => {
                const o = openId === sec.id;
                return (
                  <li key={sec.id}>
                    <button className={`tree-row sec${o ? ' on' : ''}`} aria-expanded={o} onClick={() => setOpenId(o ? undefined : sec.id)}>
                      <span className="ico sm"><Icon name={sec.icon} size={16} /></span>
                      <span className="grow" style={{ fontWeight: 700 }}>{sec.title}</span>
                      {sec.id === 'more' && unread > 0 && <span className="news-count">{unread}</span>}
                      {sec.count ? <span className="tiny muted">{sec.count}</span> : null}
                      <Icon name="ChevronRight" size={16} className={`muted chev${o ? ' rot' : ''}`} />
                    </button>
                    {o && (
                      <ul className="tree-sub">
                        {sec.items.map((i) => {
                          const a = isActive(pathname, search, i.to) || (i.to.startsWith('/c/') && currentCat === i.to.slice(3));
                          return (
                            <li key={i.to}>
                              <Link to={i.to} className={`tree-leaf${a ? ' on' : ''}`} aria-current={a ? 'page' : undefined} onClick={menu.close}>
                                <span className="row" style={{ justifyContent: 'space-between' }}><span>{i.label}</span><span className="tiny muted">{i.n || ''}</span></span>
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>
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
