import { useEffect, useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { TOPIC_MAP } from '../content';
import { WHATS_NEW } from '../content/whatsnew';
import { Icon } from '../components/Icon';
import { MenuButton, useUnread } from '../components/Menu';
import { useStore } from '../lib/store';
import { useProfile } from '../lib/profile';

type SR = new () => { lang: string; interimResults: boolean; onresult: (e: { results: { 0: { 0: { transcript: string } } } }) => void; onend: () => void; onerror: () => void; start: () => void };

/** Voice search where the browser supports it (Chrome/Android/Safari). Hidden otherwise. */
function VoiceButton({ onText }: { onText: (t: string) => void }) {
  const w = window as unknown as { SpeechRecognition?: SR; webkitSpeechRecognition?: SR };
  const Ctor = w.SpeechRecognition ?? w.webkitSpeechRecognition;
  const [on, setOn] = useState(false);
  if (!Ctor) return null;
  const start = () => {
    const r = new Ctor(); r.lang = 'en-IN'; r.interimResults = false;
    r.onresult = (e) => onText(e.results[0][0].transcript);
    r.onend = () => setOn(false); r.onerror = () => setOn(false);
    setOn(true); r.start();
  };
  return <button type="button" className={`mic${on ? ' on' : ''}`} onClick={start} aria-label="Search by voice"><Icon name="Mic" size={20} /></button>;
}

/**
 * Home, UpToDate-style (pattern from ObGynVault): brand, one search, Expert AI, a few big
 * doors, what's new and your reading. Everything else lives in the ☰ menu.
 */
export function HomePage() {
  const nav = useNavigate();
  const [profile] = useProfile();
  const unread = useUnread();
  const recent = useStore((s) => s.recent).map((r) => r.id).filter((id) => TOPIC_MAP[id]).slice(0, 3);
  useEffect(() => { document.title = 'OrthoCore Vault'; }, []);
  if (!profile.done) return <Navigate to="/welcome" replace />;
  const news = WHATS_NEW.slice(0, 2);
  return (
    <div className="home home3">
      <header className="h3-bar">
        <MenuButton />
        <Link to="/" className="h3-logo" aria-label="OrthoCore Vault home">
          <img src="./icons/icon-192.png" alt="" width={40} height={40} />
          <span className="h3-sep" />
          <span>OrthoCore <b>Vault</b></span>
        </Link>
        <span className="spacer" />
        <Link to="/whats-new" className="icon-btn h3-bell" aria-label={unread ? `What's new, ${unread} unread` : "What's new"}>
          <Icon name="Bell" size={22} />{unread > 0 && <span className="news-dot" />}
        </Link>
        <Link to="/profile" className="h3-avatar" aria-label="Doctor profile">{(profile.name.trim()[0] ?? '').toUpperCase() || <Icon name="User" size={18} />}</Link>
      </header>

      <section className="h3-hero">
        <div className="h3-eyebrow">The orthopaedic knowledge vault</div>
        <h1>Evidence. Knowledge. Practice.</h1>
        <p>Trauma | Arthroscopy | Arthroplasty | Subspecialties</p>
      </section>

      <div className="home-search h3-search">
        <button type="button" className="hs-main" onClick={() => nav('/search')} aria-label="Search">
          <Icon name="Search" size={22} style={{ color: 'var(--muted)' }} />
          <span className="h3-ph">Search condition, fracture, guideline, procedure…</span>
        </button>
        <VoiceButton onText={(t) => nav(`/search?q=${encodeURIComponent(t)}`)} />
      </div>

      <nav aria-label="Departments" className="h3-big">
        <Link to="/trauma" className="h3-card trauma">
          <span className="h3-ico"><Icon name="Bone" size={30} strokeWidth={1.6} /></span>
          <span className="grow"><b>Trauma Orthopaedics</b><small>Fractures · Polytrauma · Complications</small></span>
          <Icon name="ChevronRight" size={20} />
        </Link>
        <Link to="/cold" className="h3-card cold">
          <span className="h3-ico"><Icon name="Activity" size={30} strokeWidth={1.6} /></span>
          <span className="grow"><b>Cold Orthopaedics</b><small>Arthroscopy · Arthroplasty · Spine</small></span>
          <Icon name="ChevronRight" size={20} />
        </Link>
      </nav>

      <nav aria-label="Knowledge and tools" className="h3-small">
        <Link to="/guidelines"><Icon name="BookOpen" size={26} strokeWidth={1.6} /><b>Guidelines</b><small>International &amp; Indian</small></Link>
        <Link to="/pathways"><Icon name="Layers" size={26} strokeWidth={1.6} /><b>Clinical Pathways</b><small>Algorithms &amp; decision aids</small></Link>
        <Link to="/evidence"><Icon name="Microscope" size={26} strokeWidth={1.6} /><b>Evidence Hub</b><small>Trials · Reviews · Consensus</small></Link>
        <Link to="/tools"><Icon name="Calculator" size={26} strokeWidth={1.6} /><b>Clinical Tools</b><small>Scores · Calculators · Classifications</small></Link>
      </nav>

      <Link to="/ai" className="ai-btn ai-slim">
        <Icon name="Sparkles" size={18} style={{ color: 'var(--teal)' }} />
        <b className="grow">Ask OrthoCore Expert AI</b>
        <Icon name="ChevronRight" style={{ color: 'var(--teal)' }} />
      </Link>

      <section className="home-reading" aria-label="What's new">
        <div className="row" style={{ justifyContent: 'space-between' }}>
          <h2 className="eyebrow">What's new{unread > 0 && <span className="news-count" style={{ marginLeft: 6 }}>{unread}</span>}</h2>
          <Link to="/whats-new" className="small" style={{ fontWeight: 700 }}>See all</Link>
        </div>
        <ul className="recent-list">
          {news.map((n) => (
            <li key={n.id}>
              <Link to={n.topic ? `/topic/${n.topic}` : '/whats-new'} className="recent-row">
                <span className="grow"><span className="tiny muted" style={{ display: 'block' }}>{n.kind} · {n.date}</span>{n.title}</span>
                <Icon name="ChevronRight" size={16} className="muted" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {recent.length > 0 && (
        <section className="home-reading" aria-label="Recent">
          <div className="row" style={{ justifyContent: 'space-between' }}>
            <h2 className="eyebrow">Recent</h2>
            <Link to="/workspace" className="small" style={{ fontWeight: 700 }}>See all</Link>
          </div>
          <ul className="recent-list">
            {recent.map((id) => (
              <li key={id}>
                <Link to={`/topic/${id}`} className="recent-row"><span className="grow">{TOPIC_MAP[id].title}</span><Icon name="ChevronRight" size={16} className="muted" /></Link>
              </li>
            ))}
          </ul>
        </section>
      )}
      <p className="tiny muted" style={{ textAlign: 'center', marginTop: 28 }}>Educational reference, not a substitute for clinical judgement or local protocols. <Link to="/about">About</Link></p>
    </div>
  );
}
