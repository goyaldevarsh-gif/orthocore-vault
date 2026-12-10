import { Fragment, useEffect, useRef, useState, useSyncExternalStore } from 'react';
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

interface Item { to: string; label: string; icon: string; hint?: string; tone?: 'alert' | 'teal' }

/** The ☰ menu: every screen in one place (pattern from ObGynVault). */
const GROUPS_MENU: { label?: string; items: Item[] }[] = [
  { items: [
    { to: '/', label: 'Home', icon: 'House' },
    { to: '/ai', label: 'Expert AI', icon: 'Sparkles', tone: 'teal' },
    { to: '/whats-new', label: "What's new", icon: 'Newspaper', hint: 'Guideline changes, checked twice a month' },
    { to: '/pathways', label: 'Clinical Pathways', icon: 'Route', hint: 'Decision-making algorithms' }
  ] },
  { label: 'Knowledge', items: [
    { to: '/guidelines', label: 'Guidelines Library', icon: 'Library', hint: 'AAOS · BOA · NICE · ESSKA · AO' },
    { to: '/evidence', label: 'Evidence & Research', icon: 'FlaskConical', hint: 'Trials and consensus' }
  ] },
  { label: 'Clinical tools', items: [
    { to: '/tools?s=calculators', label: 'Orthopaedic Calculators', icon: 'Calculator' },
    { to: '/tools?s=classifications', label: 'Classifications & Scores', icon: 'ListTree' },
    { to: '/tools?s=rehab', label: 'Rehabilitation Protocols', icon: 'Dumbbell' },
    { to: '/tools?s=imaging', label: 'Imaging & Investigation Guide', icon: 'ScanLine' }
  ] },
  { label: 'My library', items: [
    { to: '/saved', label: 'Bookmarks', icon: 'Bookmark' },
    { to: '/workspace', label: 'Recently viewed', icon: 'History' },
  ] },
  { label: 'Account', items: [
    { to: '/profile', label: 'Doctor profile & sign-in', icon: 'UserRound' },
    { to: '/settings', label: 'Settings', icon: 'Settings', hint: 'Reading mode, theme' },
    { to: '/team', label: 'Team verification', icon: 'ShieldCheck' },
    { to: '/review', label: 'Review checklist', icon: 'CircleCheck', hint: 'What to check in each topic and tool' },
    { to: '/sources', label: 'Sources & Methodology', icon: 'BookOpen' },
    { to: '/about', label: 'About', icon: 'Info' }
  ] }
];

function isActive(pathname: string, search: string, to: string) {
  const [p, q = ''] = to.split('?');
  if (q) return pathname === p && new URLSearchParams(search).toString() === q;
  if (p === '/') return pathname === '/';
  return pathname === p || pathname.startsWith(p + '/');
}

/** Contents: Trauma and Cold, each opening to its categories with topic counts. */
function ContentsTree({ pathname }: { pathname: string }) {
  const current = pathname.match(/^\/topic\/(.+)/)?.[1];
  const currentCat = current ? TOPIC_MAP[current]?.category : pathname.match(/^\/c\/(.+)/)?.[1];
  const areaOfCurrent = CATEGORIES.find((c) => c.id === currentCat)?.area;
  const [open, setOpen] = useState<string | undefined>(areaOfCurrent);
  const groups = [
    { id: 'trauma', title: 'Trauma Orthopaedics', icon: 'Bone', red: true },
    { id: 'cold', title: 'Cold Orthopaedics', icon: 'Activity', red: false }
  ];
  return (
    <ul className="tree">
      {groups.map((g) => {
        const cats = CATEGORIES.filter((c) => c.area === g.id);
        const total = cats.reduce((a, c) => a + topicsIn(c.id).filter((t) => t.status === 'full').length, 0);
        const o = open === g.id;
        return (
          <li key={g.id}>
            <button className={`tree-row${o ? ' on' : ''}`} aria-expanded={o} onClick={() => setOpen(o ? undefined : g.id)}>
              <span className={`ico sm${g.red ? ' red' : ''}`}><Icon name={g.icon} size={16} /></span>
              <span className="grow" style={{ fontWeight: 700 }}>{g.title}</span>
              <span className="tiny muted">{total}</span>
              <Icon name="ChevronRight" size={16} className={`muted chev${o ? ' rot' : ''}`} />
            </button>
            {o && (
              <ul className="tree-sub">
                <li><Link to={`/${g.id}`} className="tree-leaf" onClick={menu.close}><b>All {g.id === 'trauma' ? 'trauma' : 'subspecialties'}</b></Link></li>
                {cats.map((c) => {
                  const n = topicsIn(c.id).filter((t) => t.status === 'full').length;
                  return (
                    <li key={c.id}>
                      <Link to={`/c/${c.id}`} className={`tree-leaf${currentCat === c.id ? ' on' : ''}`} onClick={menu.close}>
                        <span className="row" style={{ justifyContent: 'space-between' }}><span>{c.title}</span><span className="tiny muted">{n || ''}</span></span>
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
  );
}

export function MenuDrawer() {
  const open = useMenuOpen();
  const unread = useUnread();
  const { pathname, search, key } = useLocation();
  const panel = useRef<HTMLDivElement>(null);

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
            <img src="./icons/icon-192.png" alt="" width={30} height={30} style={{ borderRadius: 8 }} />
            <span style={{ fontWeight: 800 }}>OrthoCore <span style={{ color: 'var(--teal)' }}>Vault</span></span>
          </span>
          <button className="icon-btn" data-autofocus onClick={menu.close} aria-label="Close menu"><Icon name="X" /></button>
        </div>
        <nav className="drawer-body" aria-label="All screens">
          {GROUPS_MENU.map((g, gi) => (
            <Fragment key={gi}>
              {gi === 1 && (
                <div className="drawer-group">
                  <p className="drawer-label">Contents</p>
                  <ContentsTree pathname={pathname} />
                </div>
              )}
              <div className={gi ? 'drawer-group' : ''}>
                {g.label && <p className="drawer-label">{g.label}</p>}
                <ul className="tree">
                  {g.items.map((i) => {
                    const a = isActive(pathname, search, i.to);
                    return (
                      <li key={i.to}>
                        <Link to={i.to} className={`tree-row${a ? ' on' : ''}`} aria-current={a ? 'page' : undefined} onClick={menu.close}>
                          <Icon name={i.icon} size={20} style={{ color: i.tone === 'alert' ? 'var(--red)' : i.tone === 'teal' ? 'var(--teal)' : 'var(--muted)', flex: 'none' }} />
                          <span className="grow">
                            <span style={{ display: 'block', fontWeight: 600 }}>{i.label}</span>
                            {i.hint && <span className="tiny muted">{i.hint}</span>}
                          </span>
                          {i.to === '/whats-new' && unread > 0 && <span className="news-count">{unread}</span>}
                          <Icon name="ChevronRight" size={16} className="muted" />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </Fragment>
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
    <button className={label ? 'menu-pill' : 'icon-btn'} onClick={menu.open} aria-label="Open menu" aria-expanded={open}>
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden><path d="M4 7h16M4 12h16M4 17h16" /></svg>
      {label && <span>Menu</span>}
      {unread > 0 && <span className="news-dot" aria-label="New updates" />}
    </button>
  );
}
