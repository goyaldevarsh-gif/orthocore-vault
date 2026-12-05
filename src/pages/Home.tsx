import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { TOPIC_MAP } from '../content';
import { Icon } from '../components/Icon';
import { MenuButton } from '../components/Menu';
import { KEYS, useStored, type Recent } from '../lib/storage';
import { displayName, useProfile } from '../lib/profile';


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
  if (!t) return null;
  return (
    <li>
      <Link to={`/topic/${id}`} className="recent-row">
        <span className="grow">{t.title}</span>
        <Icon name="ChevronRight" size={16} className="muted" />
      </Link>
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
  const recentIds = recent.map((r) => r.id).filter((id) => TOPIC_MAP[id]).slice(0, 3);

  if (!profile.done) return <Navigate to="/welcome" replace />;
  const who = displayName(profile);
  return (
    <div className="home">
      <div className="home-menu"><MenuButton label /></div>
      <section className="home-brand">
        <img src="./icons/icon-192.png" alt="" width={56} height={56} />
        <h1>OrthoCore <span>Vault</span></h1>
        {who && <p>Hi, {who}</p>}
      </section>

      <div className="home-search">
        <button type="button" className="hs-main" onClick={() => nav('/search')} aria-label="Search">
          <Icon name="Search" size={22} style={{ color: 'var(--teal)' }} />
          <span>Search topics, procedures, tools</span>
        </button>
        <VoiceButton onText={(t) => nav(`/search?q=${encodeURIComponent(t)}`)} />
      </div>

      <Link to="/ai" className="ai-btn ai-slim">
        <Icon name="Sparkles" size={18} style={{ color: 'var(--teal)' }} />
        <b className="grow">Ask OrthoCore Expert AI</b>
        <Icon name="ChevronRight" style={{ color: 'var(--teal)' }} />
      </Link>

      <nav aria-label="Bedside" className="bedside slim">
        <Link to="/dept/casualty" className="bs red">
          <span className="bs-ico"><Icon name="Siren" size={18} /></span>
          <b>Emergency</b>
        </Link>
        <Link to="/workflow/casualty" className="bs teal">
          <span className="bs-ico"><Icon name="Route" size={18} /></span>
          <b>Pathway</b>
        </Link>
        <Link to="/classifications" className="bs plain" style={{ gridColumn: '1 / -1' }}>
          <span className="bs-ico"><Icon name="ListTree" size={18} /></span>
          <b>Classifications</b>
        </Link>
      </nav>

      {recentIds.length > 0 && (
        <section className="home-reading" aria-label="Recent">
          <div className="row" style={{ justifyContent: 'space-between' }}>
            <h2 className="eyebrow">Recent</h2>
            <Link to="/bookmarks?tab=recent" className="small" style={{ fontWeight: 700 }}>See all</Link>
          </div>
          <ul className="recent-list">{recentIds.map((id) => <Row key={id} id={id} />)}</ul>
        </section>
      )}
      <p className="tiny muted" style={{ textAlign: 'center', marginTop: 28 }}>Educational reference, not a substitute for consultant judgement or local protocols. <Link to="/about">About</Link></p>
    </div>
  );
}
