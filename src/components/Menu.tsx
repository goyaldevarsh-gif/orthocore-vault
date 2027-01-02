import { useEffect, useRef, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import { Link, useLocation } from 'react-router-dom';
import { Icon } from './Icon';
import { WHATS_NEW } from '../content/whatsnew';
import { useStored } from '../lib/storage';
import { useStore } from '../lib/store';
import { CurriculumNav } from './CurriculumNav';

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

/** Quick shortcuts: a two-column grid right under the search box. */
const TOP: Item[] = [
  { to: '/', label: 'Home', icon: 'House' },
  { to: '/duty', label: 'Duty mode', icon: 'Route' },
  { to: '/flow', label: 'Operation flow', icon: 'Scissors' },
  { to: '/learn', label: 'Learning paths', icon: 'GraduationCap' },
  { to: '/decisions', label: 'Decision centre', icon: 'Scale' },
  { to: '/curriculum', label: 'Overview', icon: 'BookOpen' },
  { to: '/starred', label: 'Starred', icon: 'Star' },
  { to: '/workspace', label: 'Recent', icon: 'History' },
  { to: '/progress', label: 'My progress', icon: 'Gauge' },
  { to: '/videos', label: 'Videos', icon: 'Video' },
  { to: '/ai', label: 'Expert AI', icon: 'Sparkles' },
  { to: '/saved', label: 'Offline', icon: 'Bookmark' }
];

/** ☰ menu, below the curriculum: plain links in a few groups. */
const LINK_SECTIONS: { id: string; title: string; icon: string; items: Item[] }[] = [
  { id: 'guidelines', title: 'Guidelines', icon: 'Library', items: [
    { to: '/guidelines', label: 'Guidelines', icon: 'Library' },
    { to: '/pathways', label: 'Pathways', icon: 'Route' },
    { to: '/evidence', label: 'Evidence', icon: 'FlaskConical' },
    { to: '/sources', label: 'Sources & methodology', icon: 'BookOpen' }
  ] },
  { id: 'tools', title: 'Tools', icon: 'Calculator', items: [
    { to: '/tools/xray', label: 'X-ray measure and templating', icon: 'Ruler' },
    { to: '/tools', label: 'All tools (search)', icon: 'Search' },
    { to: '/tools?a=arthroplasty', label: 'Arthroplasty tools', icon: 'Bone' },
    { to: '/tools?a=arthroscopy', label: 'Arthroscopy tools', icon: 'ScanLine' },
    { to: '/tools?a=trauma', label: 'Trauma tools', icon: 'Siren' },
    { to: '/tools?a=sports', label: 'Sports medicine tools', icon: 'Medal' },
    { to: '/tools?a=general', label: 'General risk scores', icon: 'Calculator' },
    { to: '/tools?t=calc', label: 'Calculators & scores', icon: 'Calculator' },
    { to: '/tools?t=cls', label: 'Classifications', icon: 'ListTree' },
    { to: '/tools?t=chk', label: 'Checklists', icon: 'CircleCheck' }
  ] },
  { id: 'me', title: 'My Library', icon: 'Bookmark', items: [
    { to: '/starred', label: 'Starred', icon: 'Star' },
    { to: '/saved', label: 'Bookmarks & offline', icon: 'Bookmark' },
    { to: '/workspace', label: 'Recently viewed', icon: 'History' }
  ] },
  { id: 'more', title: 'Settings & More', icon: 'Settings', items: [
    { to: '/install', label: 'Install the app (Android, iPhone)', icon: 'Download' },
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

const QUERY = '(min-width: 1100px)';
const isWide = () => typeof matchMedia !== 'undefined' && matchMedia(QUERY).matches;
/** Desktop: closed by default; the ☰ button opens it and it stays pinned until hidden. */
const useSide = () => useStored<boolean>('nav.side.v2', false);
export const useSidebarOpen = () => useSide()[0];

/** Everything in the menu: search, shortcuts and the curriculum first; the other screens sit in collapsed rows. */
function MenuBody({ onPick }: { onPick: () => void }) {
  const unread = useUnread();
  const { pathname, search } = useLocation();
  const here = pathname.match(/^\/topic\/([^/]+)/)?.[1];
  const [openMore, setOpenMore] = useStored<string>('nav.more', '');
  const inGroup = (g: (typeof LINK_SECTIONS)[number]) => g.items.some((i) => isActive(pathname, search, i.to));
  const shown = LINK_SECTIONS.find(inGroup)?.id ?? openMore;
  const lead = (
    <ul className="mn-quick">
      {TOP.map((i) => (
        <li key={i.to}>
          <Link to={i.to} className={`mn-chip${isActive(pathname, search, i.to) ? ' on' : ''}`} onClick={onPick}>
            <Icon name={i.icon} size={16} /><span>{i.label}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
  return (
    <nav className="drawer-body" aria-label="All screens">
      <CurriculumNav here={here} onPick={onPick} lead={lead} />
      <ul className="mn-more">
        {LINK_SECTIONS.map((g) => {
          const o = shown === g.id;
          return (
            <li key={g.id}>
              <button type="button" className="mn-grp" aria-expanded={o} aria-controls={`mn-${g.id}`} onClick={() => setOpenMore(o ? '' : g.id)}>
                <Icon name={g.icon} size={17} className="muted" /><span className="grow">{g.title}</span>
                {g.id === 'more' && unread > 0 ? <span className="news-count">{unread}</span> : null}
                <Icon name="ChevronRight" size={15} className="cn-chev" />
              </button>
              <ul className="mn-sub" id={`mn-${g.id}`} hidden={!o}>
                {o && g.items.map((i) => (
                  <li key={i.to}>
                    <Link to={i.to} className={`mn-link${isActive(pathname, search, i.to) ? ' on' : ''}`} onClick={onPick}>
                      <Icon name={i.icon} size={15} className="muted" /><span>{i.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

const Brand = () => (
  <Link to="/" className="row menu-brand" onClick={menu.close}>
    <img src="./brand/mark.webp" alt="" width={30} height={30} />
    <span style={{ fontWeight: 800 }}>OrthoCore <span style={{ color: 'var(--teal)' }}>Vault</span></span>
  </Link>
);

/** Desktop (1100 px and wider): a fixed, scrollable sidebar that can be hidden completely. */
export function Sidebar() {
  const [, setSide] = useSide();
  return (
    <aside className="side" aria-label="Menu">
      <div className="drawer-head"><Brand /><button className="icon-btn" onClick={() => setSide(false)} aria-label="Hide sidebar"><Icon name="ChevronLeft" /></button></div>
      <MenuBody onPick={() => undefined} />
    </aside>
  );
}

/** Phone and tablet: a full-height drawer. */
export function MenuDrawer() {
  const open = useMenuOpen();
  const { key } = useLocation();
  const panel = useRef<HTMLDivElement>(null);
  useEffect(() => menu.close(), [key]);
  useEffect(() => { panel.current?.toggleAttribute('inert', !open); }, [open]);
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === 'Escape' && menu.close();
    document.addEventListener('keydown', k);
    const mq = matchMedia(QUERY);
    mq.addEventListener('change', menu.close);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    panel.current?.querySelector<HTMLElement>('[data-autofocus]')?.focus({ preventScroll: true });
    panel.current?.querySelector('.cn-topic.on')?.scrollIntoView({ block: 'center' });
    return () => { document.removeEventListener('keydown', k); mq.removeEventListener('change', menu.close); document.body.style.overflow = prev; };
  }, [open]);

  return createPortal(
    <div className={`drawer-wrap${open ? ' open' : ''}`} aria-hidden={!open}>
      <div className="drawer-bg" onClick={menu.close} />
      <div className="drawer" ref={panel} role="dialog" aria-modal="true" aria-label="Menu">
        <div className="drawer-head"><Brand /><button className="icon-btn" data-autofocus onClick={menu.close} aria-label="Close menu"><Icon name="X" /></button></div>
        <MenuBody onPick={menu.close} />
        <p className="drawer-foot"><Icon name="Check" size={14} /> Works offline: every topic is saved on this device</p>
      </div>
    </div>,
    document.body
  );
}

export function MenuButton({ label }: { label?: boolean } = {}) {
  const open = useMenuOpen();
  const unread = useUnread();
  const [side, setSide] = useSide();
  const press = () => (isWide() ? setSide(!side) : menu.open());
  return (
    <button data-tour="menu" className={label ? 'menu-pill' : 'icon-btn'} onClick={press} aria-label="Menu" aria-expanded={open}>
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden><path d="M4 7h16M4 12h16M4 17h16" /></svg>
      {label && <span>Menu</span>}
      {unread > 0 && <span className="news-dot" aria-label="New updates" />}
    </button>
  );
}
