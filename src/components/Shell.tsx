import { Link, Outlet, useLocation, useNavigate, useNavigationType } from 'react-router-dom';
import { useEffect, useLayoutEffect } from 'react';
import { Icon } from './Icon';
import { MenuButton, MenuDrawer, Sidebar, useSidebarOpen } from './Menu';
import { updateNow, useUpdateReady } from '../lib/update';
import { CopyrightFooter, ToastHost } from './ui';
import { startTeam } from '../lib/team';

/**
 * One header on every screen (back · brand · search · ☰) and one ☰ menu for the whole app,
 * UpToDate / ObGynVault style. On a desktop the menu is a sidebar that can be hidden. No bottom tab bar: reading gets the full screen.
 * Home has no bar at all, just the ☰ in the top-right corner.
 */
export function Shell() {
  const nav = useNavigate();
  const { pathname, key } = useLocation();
  const navType = useNavigationType();
  const home = pathname === '/' || pathname === '/old-home' || pathname === '/welcome';
  const ready = useUpdateReady();
  const side = useSidebarOpen() && pathname !== '/welcome';
  useEffect(() => { startTeam(); }, []);
  // Back/forward returns to the same spot on the page; a new page starts at the top.
  useLayoutEffect(() => {
    let last = window.scrollY;
    const track = () => { last = window.scrollY; };
    const save = () => { try { sessionStorage.setItem(`ocv-scroll:${key}`, String(last)); } catch { /* private mode */ } };
    addEventListener('scroll', track, { passive: true });
    const back = navType === 'POP' ? Number(sessionStorage.getItem(`ocv-scroll:${key}`) || 0) : 0;
    window.scrollTo(0, back);
    // Content (images, parts) can still be laying out: retry briefly until the page is tall enough.
    let tries = 0;
    const t = back > 0 ? setInterval(() => {
      if (Math.abs(window.scrollY - back) < 4 || ++tries > 12) { clearInterval(t); return; }
      window.scrollTo(0, back);
    }, 100) : undefined;
    return () => { removeEventListener('scroll', track); save(); if (t) clearInterval(t); };
  }, [key, navType]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if ((e.key === '/' || (e.key === 'k' && (e.metaKey || e.ctrlKey))) && !(e.target instanceof HTMLInputElement)) { e.preventDefault(); nav('/search'); }
    };
    addEventListener('keydown', k);
    return () => removeEventListener('keydown', k);
  }, [nav]);
  return (
    <div className={`shell${side ? ' has-side' : ''}`}>
      {side && <Sidebar />}
      {home ? null : (
        <header className="topbar">
          <MenuButton label />
          <button className="icon-btn" onClick={() => (window.history.length > 1 ? nav(-1) : nav('/'))} aria-label="Back"><Icon name="ChevronLeft" /></button>
          <Link to="/" className="brand" aria-label="OrthoCore Vault home">
            <img src="./brand/mark.webp" alt="" width={28} height={28} />
            <span>OrthoCore <b>Vault</b></span>
          </Link>
          <span className="spacer" />
          {pathname !== '/search' && <Link to="/search" className="icon-btn" aria-label="Search"><Icon name="Search" /></Link>}
        </header>
      )}
      <main className={`main${home && pathname !== '/' ? ' main-home' : ''}`} id="main"><Outlet />{pathname !== '/welcome' && <CopyrightFooter />}</main>
      <MenuDrawer />
      {ready && (
        <div className="update-bar" role="status">
          <span>New version ready</span>
          <button className="btn primary" onClick={() => updateNow()}>Update now</button>
        </div>
      )}
      <ToastHost />
    </div>
  );
}
