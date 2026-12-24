import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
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
  const { pathname } = useLocation();
  const home = pathname === '/' || pathname === '/preview-home' || pathname === '/welcome';
  const ready = useUpdateReady();
  const side = useSidebarOpen() && pathname !== '/welcome';
  useEffect(() => { startTeam(); }, []);
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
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
          <MenuButton />
          <button className="icon-btn" onClick={() => (window.history.length > 1 ? nav(-1) : nav('/'))} aria-label="Back"><Icon name="ChevronLeft" /></button>
          <Link to="/" className="brand" aria-label="OrthoCore Vault home">
            <img src="./brand/mark.webp" alt="" width={28} height={28} />
            <span>OrthoCore <b>Vault</b></span>
          </Link>
          <span className="spacer" />
          {pathname !== '/search' && <Link to="/search" className="icon-btn" aria-label="Search"><Icon name="Search" /></Link>}
        </header>
      )}
      <main className={`main${home && pathname !== '/preview-home' ? ' main-home' : ''}`} id="main"><Outlet />{pathname !== '/welcome' && <CopyrightFooter />}</main>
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
