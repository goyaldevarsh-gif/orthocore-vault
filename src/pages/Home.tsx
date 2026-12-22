import { useEffect, useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { sectionAnchor, sectionTitle, TOPIC_MAP } from '../content';
import { Icon } from '../components/Icon';
import { MenuButton, useUnread } from '../components/Menu';
import { useStore } from '../lib/store';
import { useProfile } from '../lib/profile';
import { useParts } from '../lib/progress';
import { SectionRows } from './Curriculum';
import { Tour } from '../components/Tour';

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
 * Home, ObGynVault-simple: bell and ☰ on top, logo, one search, an Ask AI line, the curriculum sections, your last reads.
 * Guidelines, Pathways, Evidence, Tools, Settings and the rest live in the ☰ menu so nothing competes with search.
 */
export function HomePage() {
  const nav = useNavigate();
  const [profile] = useProfile();
  const unread = useUnread();
  const seen = useStore((s) => s.recent).map((r) => r.id).filter((id) => TOPIC_MAP[id]);
  const stopped = useParts();
  // The last topic left unfinished in Detailed, with the part to go back to.
  const cont = seen.map((id) => { const parts = TOPIC_MAP[id].sections ?? []; return { id, parts, at: parts.findIndex((s) => sectionAnchor(s) === stopped[id]) }; }).find((x) => x.at > 0);
  const recent = seen.filter((id) => id !== cont?.id).slice(0, 3);
  useEffect(() => { document.title = 'OrthoCore Vault'; }, []);
  if (!profile.done) return <Navigate to="/welcome" replace />;
  return (
    <div className="home home4">
      <header className="h4-bar">
        <MenuButton />
        <span className="spacer" />
        <Link to="/whats-new" className="icon-btn h3-bell" aria-label={unread ? `What's new, ${unread} unread` : "What's new"}>
          <Icon name="Bell" size={22} />{unread > 0 && <span className="news-dot" />}
        </Link>
      </header>

      <h1 className="h4-brand">
        <img src="./brand/mark-96.webp" alt="" width={56} height={56} />
        <span>OrthoCore <b>Vault</b></span>
      </h1>

      <div className="home-search h3-search h4-search" data-tour="search">
        <button type="button" className="hs-main" onClick={() => nav('/search')} aria-label="Search">
          <Icon name="Search" size={22} style={{ color: 'var(--teal)' }} />
          <span className="h3-ph">Search knee, hip, TKA, THA…</span>
        </button>
        <VoiceButton onText={(t) => nav(`/search?q=${encodeURIComponent(t)}`)} />
      </div>

      <Link to="/ai" data-tour="ai" className="h4-ai"><Icon name="Sparkles" size={18} /><b>Ask OrthoCore AI</b><Icon name="ChevronRight" size={20} /></Link>

      {cont && (
        <Link to={`/topic/${cont.id}?s=${sectionAnchor(cont.parts[cont.at])}`} className="h4-cont">
          <span className="grow"><small>Continue · part {cont.at + 1} of {cont.parts.length}</small><b>{TOPIC_MAP[cont.id].title}</b><span>{sectionTitle(cont.parts[cont.at])}</span></span>
          <Icon name="ArrowRight" size={22} />
          <i aria-hidden style={{ width: `${(100 * (cont.at + 1)) / cont.parts.length}%` }} />
        </Link>
      )}

      <nav aria-label="Master curriculum" className="h4-joints" data-tour="areas">
        <Link to="/curriculum" className="h4-jt"><h2>Master Curriculum</h2><Icon name="ChevronRight" size={18} /></Link>
        <SectionRows />
      </nav>

      {recent.length > 0 && (
        <section className="home-reading h4-recent" aria-label="Recent">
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
      <Tour />
    </div>
  );
}
