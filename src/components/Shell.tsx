import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { Icon } from './Icon';
import { DRAWER, TABS } from './nav';
import { useUpdateReady, updateNow, APP_VERSION } from '../lib/update';

function Logo({ compact }: { compact?: boolean }) {
  return (
    <Link to="/" className="logo" aria-label="OrthoCore Vault home">
      <span className="logo-mark"><Icon name="Bone" size={18} strokeWidth={2.2} /></span>
      {!compact && <span className="logo-text"><b>OrthoCore Vault</b><small>Clinical Knowledge Platform</small></span>}
    </Link>
  );
}

function NavGroups({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <>
      {DRAWER.map((g) => (
        <div key={g.title} className="nav-group">
          <div className="nav-title">{g.title}</div>
          {g.items.map((i) => (
            <NavLink key={i.label} to={i.to} end className="nav-item" onClick={onNavigate}>
              <Icon name={i.icon} size={18} />
              <span><span className="nav-label">{i.label}</span>{i.sub && <small>{i.sub}</small>}</span>
            </NavLink>
          ))}
        </div>
      ))}
      <div className="nav-foot">
        <Link to="/about" onClick={onNavigate}>About</Link> · <Link to="/sources" onClick={onNavigate}>Sources &amp; Methodology</Link> · <span>{APP_VERSION.split(' ')[0]}</span>
      </div>
    </>
  );
}

export function Shell() {
  const [open, setOpen] = useState(false);
  const loc = useLocation();
  const nav = useNavigate();
  const ready = useUpdateReady();
  useEffect(() => { setOpen(false); window.scrollTo(0, 0); }, [loc.pathname]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
      if ((e.key === '/' || (e.key === 'k' && (e.metaKey || e.ctrlKey))) && !(e.target instanceof HTMLInputElement)) { e.preventDefault(); nav('/search'); }
    };
    addEventListener('keydown', k);
    return () => removeEventListener('keydown', k);
  }, [nav]);

  return (
    <div className="app">
      {/* Desktop: persistent left sidebar */}
      <aside className="sidebar" aria-label="Main navigation">
        <Logo />
        <button className="side-search" onClick={() => nav('/search')}><Icon name="Search" size={16} /> Search <kbd>/</kbd></button>
        <div className="nav-group">
          {TABS.map((t) => (
            <NavLink key={t.to} to={t.to} end={t.to === '/'} className="nav-item"><Icon name={t.icon} size={18} /><span className="nav-label">{t.label}</span></NavLink>
          ))}
        </div>
        <NavGroups />
      </aside>

      {/* Mobile: top bar + drawer */}
      <header className="topbar">
        <button className="icon-btn" aria-label="Open menu" onClick={() => setOpen(true)}><Icon name="Menu" size={22} /></button>
        <Logo compact />
        <span className="topbar-title">OrthoCore Vault</span>
        <button className="icon-btn" aria-label="Search" onClick={() => nav('/search')}><Icon name="Search" size={21} /></button>
      </header>
      <div className={`scrim ${open ? 'show' : ''}`} onClick={() => setOpen(false)} />
      <nav className={`drawer ${open ? 'open' : ''}`} aria-label="Menu" aria-hidden={!open}>
        <div className="drawer-head"><Logo /><button className="icon-btn" aria-label="Close menu" onClick={() => setOpen(false)}><Icon name="X" size={22} /></button></div>
        <NavGroups onNavigate={() => setOpen(false)} />
      </nav>

      <main className="main">
        {ready && (
          <div className="update-bar"><span>New version ready</span><button onClick={() => updateNow()}>Update</button></div>
        )}
        <Outlet />
      </main>

      <nav className="tabbar" aria-label="Tabs">
        {TABS.map((t) => (
          <NavLink key={t.to} to={t.to} end={t.to === '/'} className="tab"><Icon name={t.icon} size={22} /><span>{t.label}</span></NavLink>
        ))}
      </nav>
    </div>
  );
}
