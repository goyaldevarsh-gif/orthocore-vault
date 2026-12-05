import { useEffect, useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { DEPT_MAP, TOPIC_MAP } from '../content';
import { Icon } from '../components/Icon';
import { MenuButton } from '../components/Menu';
import { KEYS, useStored, type Recent } from '../lib/storage';
import { displayName, useProfile, useViews } from '../lib/profile';
import { useXp } from '../lib/xp';

/** Shown before anything has been read. */
const STARTERS = ['primary-survey', 'open-fractures', 'compartment-syndrome', 'pelvic-trauma', 'polytrauma'];

function Row({ id }: { id: string }) {
  const t = TOPIC_MAP[id];
  if (!t) return null;
  return (
    <li className="read-row">
      <Link to={`/topic/${id}`} className="grow">
        <span className="title">{t.title}</span>
        <span className="tiny muted" style={{ display: 'block' }}>{DEPT_MAP[t.dept].title}</span>
      </Link>
      <Link to={`/topic/${id}`} tabIndex={-1} aria-hidden className="muted"><Icon name="ChevronRight" size={18} /></Link>
    </li>
  );
}

type Tab = 'history' | 'viewed' | 'saved';

/**
 * Home, UpToDate-style: greeting + ☰, brand, one search; History | Most viewed | Bookmarks;
 * Expert AI. Everything else lives in the ☰ menu.
 */
export function HomePage() {
  const nav = useNavigate();
  const [profile] = useProfile();
  const [recent] = useStored<Recent[]>(KEYS.recentTopics, []);
  const [bookmarks] = useStored<string[]>(KEYS.bookmarks, []);
  const [views] = useViews();
  const xp = useXp();
  const [tab, setTab] = useState<Tab>('history');
  const [q, setQ] = useState('');
  useEffect(() => { document.title = 'OrthoCore Vault'; }, []);
  if (!profile.done) return <Navigate to="/welcome" replace />;

  const history = recent.map((r) => r.id).filter((id) => TOPIC_MAP[id]).slice(0, 6);
  const viewed = Object.entries(views).filter(([id]) => TOPIC_MAP[id]).sort((a, b) => b[1] - a[1]).map(([id]) => id).slice(0, 6);
  const saved = bookmarks.filter((id) => TOPIC_MAP[id]).slice(0, 6);
  const rows = tab === 'history' ? history : tab === 'viewed' ? viewed : saved;
  const name = displayName(profile);
  const empty = {
    history: 'Topics you open appear here.',
    viewed: 'Your most-read topics appear here.',
    saved: 'Tap the bookmark on any topic to keep it here.'
  }[tab];

  return (
    <div className="home2">
      <header className="hero">
        <div className="hero-top">
          <div className="hero-who">
            <b>{name || 'Welcome, Doctor'}</b>
            <span>{[profile.grade, `${xp.xp} XP`].filter(Boolean).join(' · ')}</span>
          </div>
          <MenuButton />
        </div>
        <div className="hero-brand">
          <img src="./icons/icon-192.png" alt="" width={44} height={44} />
          <span>OrthoCore <b>Vault</b></span>
        </div>
        <form className="hero-search" role="search" onSubmit={(e) => { e.preventDefault(); nav(q.trim() ? `/search?q=${encodeURIComponent(q.trim())}` : '/search'); }}>
          <Icon name="Search" size={22} />
          <input value={q} onChange={(e) => setQ(e.target.value)} onFocus={() => { if (!q) nav('/search'); }} placeholder="Search fractures, procedures, scores" aria-label="Search" />
        </form>
      </header>

      <div className="home2-body">
        <nav className="utd-tabs" role="tablist" aria-label="Your reading">
          {(['history', 'viewed', 'saved'] as Tab[]).map((t, i) => (
            <span key={t} className="row" style={{ gap: 0 }}>
              {i > 0 && <i aria-hidden className="utd-sep" />}
              <button role="tab" aria-selected={tab === t} className={tab === t ? 'on' : ''} onClick={() => setTab(t)}>
                {t === 'history' ? 'History' : t === 'viewed' ? 'Most viewed' : 'Bookmarks'}
              </button>
            </span>
          ))}
        </nav>

        {rows.length ? (
          <ul className="read-list">{rows.map((id) => <Row key={id} id={id} />)}</ul>
        ) : (
          <div className="home2-empty">
            <p className="small muted">{empty} Start here:</p>
            <ul className="read-list">{STARTERS.slice(0, 3).map((id) => <Row key={id} id={id} />)}</ul>
          </div>
        )}

        <section className="ai-block">
          <Icon name="Sparkles" size={30} className="ai-spark" />
          <h2>OrthoCore <span>Expert AI</span></h2>
          <p className="muted">Quick, cited answers for evaluation and management, only from OrthoCore&apos;s sources.</p>
          <Link to="/ai" className="ai-ask">
            <Icon name="Sparkles" size={20} className="ai-spark" />
            <span>Ask any orthopaedic question…</span>
          </Link>
        </section>

        <p className="home2-foot tiny muted">Educational reference for doctors · not a substitute for consultant judgement or local protocols · <Link to="/about">About</Link></p>
      </div>
    </div>
  );
}
