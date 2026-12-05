import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { DEPT_MAP, TOPIC_MAP } from '../content';
import { Icon } from '../components/Icon';
import { MenuButton } from '../components/Menu';
import { KEYS, useStored, type Recent } from '../lib/storage';
import { displayName, useProfile } from '../lib/profile';

/** Shown under "Start here" before anything has been read. */
const STARTERS = ['primary-survey', 'open-fractures', 'compartment-syndrome', 'pelvic-trauma'];


/** Voice search where the browser supports it (Chrome/Android/Safari). Hidden otherwise. */
function VoiceButton({ onText }: { onText: (t: string) => void }) {
  const SR = (window as unknown as { SpeechRecognition?: new () => any; webkitSpeechRecognition?: new () => any });
  const Ctor = SR.SpeechRecognition ?? SR.webkitSpeechRecognition;
  const [on, setOn] = useState(false);
  if (!Ctor) return null;
  const start = () => {
    const r = new Ctor(); r.lang = 'en-IN'; r.interimResults = false;
    r.onresult = (e: any) => onText(e.results[0][0].transcript);
    r.onend = () => setOn(false); r.onerror = () => setOn(false);
    setOn(true); r.start();
  };
  return <button type="button" className={`mic${on ? ' on' : ''}`} onClick={start} aria-label="Search by voice"><Icon name="Mic" size={20} /></button>;
}

function Row({ id }: { id: string }) {
  const t = TOPIC_MAP[id];
  const [bookmarks, setBookmarks] = useStored<string[]>(KEYS.bookmarks, []);
  if (!t) return null;
  const saved = bookmarks.includes(id);
  return (
    <li className="read-row">
      <Link to={`/topic/${id}`} className="grow">
        <span className="title">{t.title}</span>
        <span className="tiny muted" style={{ display: 'block' }}>{DEPT_MAP[t.dept].title}</span>
      </Link>
      <button className="icon-btn" aria-label={saved ? `Remove ${t.title} from saved` : `Save ${t.title}`} aria-pressed={saved}
        onClick={() => setBookmarks(saved ? bookmarks.filter((b) => b !== id) : [id, ...bookmarks])}>
        <Icon name={saved ? 'BookmarkCheck' : 'Bookmark'} size={19} style={{ color: saved ? 'var(--teal)' : 'var(--muted)' }} />
      </button>
      <Link to={`/topic/${id}`} tabIndex={-1} aria-hidden className="muted"><Icon name="ChevronRight" size={18} /></Link>
    </li>
  );
}

/**
 * Home, UpToDate-style (pattern from ObGynVault): brand, one search, one Expert AI, and your reading.
 * Everything else lives in the ☰ menu.
 */
export function HomePage() {
  const nav = useNavigate();
  const [profile] = useProfile();
  const [recent] = useStored<Recent[]>(KEYS.recentTopics, []);
  const [bookmarks] = useStored<string[]>(KEYS.bookmarks, []);
  const [tab, setTab] = useState<'recent' | 'saved'>('recent');
  const recentIds = recent.map((r) => r.id).filter((id) => TOPIC_MAP[id]).slice(0, 5);
  const rows = tab === 'recent' ? (recentIds.length ? recentIds : STARTERS) : bookmarks.slice(0, 5);

  if (!profile.done) return <Navigate to="/welcome" replace />;
  const who = displayName(profile);
  return (
    <div className="home">
      <div className="home-menu"><MenuButton /></div>
      <section className="home-brand">
        <img src="./icons/icon-192.png" alt="" width={64} height={64} />
        <h1>OrthoCore <span>Vault</span></h1>
        <p>{who ? `Hi, ${who}` : 'The Orthopaedic Resident\u2019s Handbook'}</p>
      </section>

      <div className="home-search">
        <button type="button" className="hs-main" onClick={() => nav('/search')} aria-label="Search">
          <Icon name="Search" size={22} style={{ color: 'var(--teal)' }} />
          <span>Search topics, procedures, tools</span>
        </button>
        <VoiceButton onText={(t) => nav(`/search?q=${encodeURIComponent(t)}`)} />
      </div>

      <Link to="/ai" className="ai-btn">
        <span className="ai-ico"><Icon name="Sparkles" size={18} /></span>
        <span className="grow">
          <b>Ask OrthoCore Expert AI</b>
          <span className="small muted" style={{ display: 'block' }}>Answers from the app&apos;s cited topics</span>
        </span>
        <Icon name="ChevronRight" style={{ color: 'var(--teal)' }} />
      </Link>

      <section aria-label="Bedside" className="bedside">
        <Link to="/dept/casualty" className="bs red">
          <span className="bs-ico"><Icon name="Siren" size={20} /></span>
          <b>Emergency</b>
          <span>ATLS, open fractures, compartment syndrome</span>
        </Link>
        <Link to="/workflow/casualty" className="bs teal">
          <span className="bs-ico"><Icon name="Route" size={20} /></span>
          <b>Casualty pathway</b>
          <span>Step by step, first look to referral</span>
        </Link>
      </section>

      <section className="home-reading">
        <div className="row" style={{ justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div className="tabs" role="tablist" aria-label="Your reading">
            <button role="tab" aria-selected={tab === 'recent'} className={tab === 'recent' ? 'on' : ''} onClick={() => setTab('recent')}>{recentIds.length ? 'Recent' : 'Start here'}</button>
            <button role="tab" aria-selected={tab === 'saved'} className={tab === 'saved' ? 'on' : ''} onClick={() => setTab('saved')}>Saved{bookmarks.length ? ` (${bookmarks.length})` : ''}</button>
          </div>
          <Link to={tab === 'recent' ? '/bookmarks?tab=recent' : '/bookmarks'} className="small" style={{ fontWeight: 700, paddingBottom: 4 }}>See all</Link>
        </div>
        {rows.length ? (
          <ul className="read-list">{rows.map((id) => <Row key={id} id={id} />)}</ul>
        ) : (
          <p className="card pad small muted">Tap the bookmark on any topic to keep it here. <Link to="/library" style={{ fontWeight: 700 }}>Open Library</Link></p>
        )}
      </section>
      <p className="tiny muted" style={{ textAlign: 'center', marginTop: 8 }}>Educational reference · not a substitute for consultant judgement or local protocols · <Link to="/about">About</Link></p>
    </div>
  );
}
