import { NavLink, Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { Icon } from './Icon';
import { ToastHost } from './ui';
import { useApplyPrefs } from '../state/prefs';

const NAV = [
  { to: '/', label: 'Home', icon: 'Home', end: true },
  { to: '/library', label: 'Library', icon: 'Library' },
  { to: '/bookmarks', label: 'Bookmarks', icon: 'Bookmark' },
  { to: '/more', label: 'More', icon: 'LayoutGrid' }
];

export function Shell() {
  useApplyPrefs();
  const nav = useNavigate();
  const { pathname } = useLocation();
  // New page → start at the top (topic pages restore their own position).
  useEffect(() => { if (!pathname.startsWith('/topic/')) window.scrollTo(0, 0); }, [pathname]);
  return (
    <div className="shell">
      <header className="topbar">
        {pathname !== '/' && (
          <button className="icon-btn" onClick={() => (window.history.length > 1 ? nav(-1) : nav('/'))} aria-label="Back"><Icon name="ChevronLeft" /></button>
        )}
        <Link to="/" className="brand" aria-label="OrthoCore Vault home">
          <img src="./icons/icon-192.png" alt="" width={30} height={30} />
          <span>OrthoCore <b>Vault</b></span>
        </Link>
        <span className="spacer" />
        <Link to="/search" className="icon-btn" aria-label="Search"><Icon name="Search" /></Link>
        <Link to="/settings" className="icon-btn" aria-label="Reading & display settings"><Icon name="Settings" /></Link>
      </header>
      <main className="main" id="main"><Outlet /></main>
      <nav className="bottomnav" aria-label="Main">
        {NAV.map((n) => (
          <NavLink key={n.to} to={n.to} end={n.end} className={({ isActive }) => (isActive ? 'active' : '')}>
            <Icon name={n.icon} size={22} />
            {n.label}
          </NavLink>
        ))}
      </nav>
      <ToastHost />
    </div>
  );
}
