import { Fragment, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import { Link, useLocation } from 'react-router-dom';
import { Icon } from './Icon';
import { DEPT_MAP, GROUPS, TOPIC_MAP, topicsIn } from '../content';
import { CLASSIFICATIONS } from '../content/classifications';
import { useUnreadCount } from '../lib/whatsnew';

/* ---------- open/close store ---------- */
let isOpen = false;
const subs = new Set<() => void>();
const set = (v: boolean) => { isOpen = v; subs.forEach((s) => s()); };
export const menu = { open: () => set(true), close: () => set(false) };
const useMenuOpen = () => useSyncExternalStore((cb) => { subs.add(cb); return () => subs.delete(cb); }, () => isOpen);

interface Item { to: string; label: string; icon: string; hint?: string; tone?: 'alert' | 'ai' }

/** The ☰ menu: every screen in one place, grouped the way a resident looks for it (pattern from ObGynVault). */
const GROUPS_MENU: { label?: string; items: Item[] }[] = [
  { items: [
    { to: '/', label: 'Home', icon: 'Home' },
    { to: '/ai', label: 'Expert AI', icon: 'Sparkles', tone: 'ai' },
    { to: '/classifications', label: 'Classifications', icon: 'ListTree', hint: `${CLASSIFICATIONS.length} named classifications` }
  ] },
  { label: 'Bedside', items: [
    { to: '/dept/casualty', label: 'Casualty & Emergency', icon: 'Siren', tone: 'alert', hint: 'ATLS · open fractures · compartment syndrome' },
    { to: '/workflow/casualty', label: 'Casualty pathway', icon: 'Route', hint: 'Assessment → … → referral' },
    { to: '/tools', label: 'Calculators & scores', icon: 'Calculator', hint: 'GCS · Shock Index' }
  ] },
  { label: 'My library', items: [
    { to: '/bookmarks', label: 'Saved', icon: 'Bookmark' },
    { to: '/bookmarks?tab=notes', label: 'Notes', icon: 'StickyNote' },
    { to: '/bookmarks?tab=recent', label: 'History', icon: 'Clock' },
    { to: '/progress', label: 'Progress & medals', icon: 'Star' },
    { to: '/whats-new', label: 'What\'s new', icon: 'Sparkles' },
    { to: '/sources', label: 'Sources & image register', icon: 'BookOpen' }
  ] },
  { label: 'Account', items: [
    { to: '/profile', label: 'Doctor profile & sign-in', icon: 'UserRound' },
    { to: '/settings', label: 'Settings', icon: 'Settings', hint: 'Reading, display, theme' },
    { to: '/about', label: 'About & help', icon: 'Info' },
    { to: '/team', label: 'Team verification', icon: 'ShieldCheck' }
  ] }
];

function isActive(pathname: string, search: string, to: string) {
  const [p, q = ''] = to.split('?');
  if (q) return pathname === p && new URLSearchParams(search).toString() === q;
  if (p === '/' || p === '/bookmarks') return pathname === p && !new URLSearchParams(search).get('tab');
  return pathname === p || pathname.startsWith(p + '/');
}

/** Contents in the menu: four groups with topic counts; each opens to its departments that have content. */
function ContentsTree({ pathname }: { pathname: string }) {
  const current = pathname.match(/^\/topic\/(.+)/)?.[1];
  const currentDept = current ? TOPIC_MAP[current]?.dept : pathname.match(/^\/dept\/(.+)/)?.[1];
  const groupOfCurrent = GROUPS.find((g) => g.depts.includes(currentDept as never))?.id;
  const [open, setOpen] = useState<string | undefined>(groupOfCurrent);
  return (
    <ul className="tree">
      {GROUPS.map((g) => {
        const ds = g.depts.map((id) => ({ d: DEPT_MAP[id], n: topicsIn(id).length })).filter((x) => x.n > 0);
        const total = ds.reduce((a, x) => a + x.n, 0);
        if (!total) return null;
        const o = open === g.id;
        return (
          <li key={g.id}>
            <button className={`tree-row${o ? ' on' : ''}`} aria-expanded={o} onClick={() => setOpen(o ? undefined : g.id)}>
              <span className={`ico sm${g.id === 'emergency' ? ' red' : ''}`}><Icon name={g.icon} size={16} /></span>
              <span className="grow" style={{ fontWeight: 700 }}>{g.title}</span>
              <span className="tiny muted">{total}</span>
              <Icon name="ChevronRight" size={16} className={`muted chev${o ? ' rot' : ''}`} />
            </button>
            {o && (
              <ul className="tree-sub">
                {ds.map(({ d, n }) => (
                  <li key={d.id}>
                    <Link to={`/dept/${d.id}`} className={`tree-leaf${currentDept === d.id ? ' on' : ''}`} onClick={menu.close}>
                      <span className="row" style={{ justifyContent: 'space-between' }}><span>{d.title}</span><span className="tiny muted">{n}</span></span>
                    </Link>
                  </li>
                ))}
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
  const unread = useUnreadCount();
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
                  <p className="drawer-label row" style={{ justifyContent: 'space-between' }}>
                    <span>Contents</span>
                    <Link to="/library" onClick={menu.close} className="small" style={{ fontWeight: 700, textTransform: 'none', letterSpacing: 0 }}>Open Library ›</Link>
                  </p>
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
                          <Icon name={i.icon} size={20} style={{ color: i.tone === 'alert' ? 'var(--red)' : i.tone === 'ai' ? 'var(--teal)' : 'var(--muted)', flex: 'none' }} />
                          <span className="grow">
                            <span style={{ display: 'block', fontWeight: 600, color: i.tone === 'alert' ? 'var(--red)' : undefined }}>{i.label}</span>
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
        <p className="drawer-foot"><Icon name="Check" size={14} /> Works offline: every topic and tool is saved on this device</p>
      </div>
    </div>,
    document.body
  );
}

export function MenuButton({ label }: { label?: boolean } = {}) {
  const open = useMenuOpen();
  const unread = useUnreadCount();
  return (
    <button className={label ? 'menu-pill' : 'icon-btn'} onClick={menu.open} aria-label="Open menu" aria-expanded={open}>
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden><path d="M4 7h16M4 12h16M4 17h16" /></svg>
      {label && <span>Menu</span>}
      {unread > 0 && <span className="news-dot" aria-label="New updates" />}
    </button>
  );
}
