import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { REFERENCES, TOPIC_MAP, TOPICS } from '../content';
import { Icon } from '../components/Icon';
import { Empty, PageHead, RowLink, SectionTitle } from '../components/ui';
import { clearRecent, FS_LABELS, setFs, setMode, setTheme, useStore } from '../lib/store';
import { dateKey, medalsFor, setDailyHidden, setTourDone, streakOf, useDaily } from '../lib/daily';
import { APP_VERSION, checkForUpdate, updateNow, useUpdateReady } from '../lib/update';

const ago = (t: number) => {
  const m = Math.round((Date.now() - t) / 60000);
  return m < 1 ? 'just now' : m < 60 ? `${m} min ago` : m < 1440 ? `${Math.round(m / 60)} h ago` : `${Math.round(m / 1440)} d ago`;
};

export function SavedPage() {
  const saved = useStore((s) => s.saved).filter((id) => TOPIC_MAP[id]);
  const [p] = useSearchParams();
  const full = TOPICS.filter((t) => t.status === 'full');
  return (
    <div className="page">
      <PageHead title="Saved" sub="Bookmarks and offline content" />
      <SectionTitle>Bookmarks</SectionTitle>
      {saved.length
        ? <div className="list-card">{saved.map((id) => <RowLink key={id} to={`/topic/${id}`} icon="Bookmark" title={TOPIC_MAP[id].title} sub={TOPIC_MAP[id].crumb} />)}</div>
        : <Empty icon="Bookmark" title="No bookmarks yet" text="Tap the bookmark icon on any topic to keep it here." />}
      <div id="offline" className={p.get('s') === 'offline' ? 'highlight' : ''}>
        <SectionTitle>Offline library</SectionTitle>
        <div className="placeholder-card"><Icon name="Download" size={20} /><span><b>Everything is available offline</b><small>Install the app (Add to Home Screen). All {full.length} complete topics, pathways and the guideline index are stored on this device after the first visit.</small></span></div>
      </div>
    </div>
  );
}

export function WorkspacePage() {
  const recent = useStore((s) => s.recent).filter((r) => TOPIC_MAP[r.id]);
  const saved = useStore((s) => s.saved).length;
  return (
    <div className="page">
      <PageHead title="My Clinical Workspace" sub="Recently viewed, bookmarks, reading history and preferences." />
      <div className="grid3 stats">
        <div><b>{recent.length}</b><small>Viewed</small></div>
        <Link to="/saved"><b>{saved}</b><small>Bookmarks</small></Link>
        <Link to="/settings"><b><Icon name="Settings" size={18} /></b><small>Preferences</small></Link>
      </div>
      <div className="section-title"><h2>Recently viewed</h2>{recent.length > 0 && <button className="link-btn" onClick={clearRecent}>Clear</button>}</div>
      {recent.length
        ? <div className="list-card">{recent.map((r) => <RowLink key={r.id} to={`/topic/${r.id}`} icon="Clock" title={TOPIC_MAP[r.id].title} sub={`${TOPIC_MAP[r.id].crumb} · ${ago(r.at)}`} />)}</div>
        : <Empty icon="History" title="Nothing yet" text="Topics you open appear here so you can resume quickly." />}
    </div>
  );
}

export function SettingsPage() {
  const s = useStore((x) => x);
  const [daily] = useDaily();
  const nav = useNavigate();
  const ready = useUpdateReady();
  const [msg, setMsg] = useState('');
  const check = async () => {
    setMsg('Checking…');
    const r = await checkForUpdate();
    setMsg(r === 'update' ? 'New version ready' : r === 'latest' ? 'You have the latest version' : r === 'offline' ? 'Offline: try again later' : 'Updates work in the installed app');
  };
  return (
    <div className="page">
      <PageHead title="Settings" sub="Preferences are stored on this device only." />
      <SectionTitle>Reading</SectionTitle>
      <div className="form-card">
        <div className="field"><span>Default reading mode</span>
          <div className="segmented small">
            <button className={s.mode === 'quick' ? 'on' : ''} onClick={() => setMode('quick')}>Quick</button>
            <button className={s.mode === 'detailed' ? 'on' : ''} onClick={() => setMode('detailed')}>Detailed</button>
          </div>
        </div>
        <div className="field"><span>Appearance</span>
          <div className="segmented small">
            {(['system', 'light', 'sepia', 'dark'] as const).map((t) => <button key={t} className={s.theme === t ? 'on' : ''} onClick={() => setTheme(t)}>{{ system: 'Auto', light: 'Day', sepia: 'Comfort', dark: 'Night' }[t]}</button>)}
          </div>
        </div>
        <div className="field"><span>Text size: {FS_LABELS[s.fs]}</span>
          <div className="segmented small">
            <button aria-label="Smaller text" disabled={s.fs <= 0} onClick={() => setFs(s.fs - 1)}>A−</button>
            <button disabled={s.fs === 1} onClick={() => setFs(1)}>Reset</button>
            <button aria-label="Larger text" disabled={s.fs >= 4} onClick={() => setFs(s.fs + 1)}>A+</button>
          </div>
        </div>
      </div>
      <SectionTitle>Daily reading & tour</SectionTitle>
      <div className="form-card">
        <div className="field"><span>Topic of Today on Home</span>
          <div className="segmented small">
            <button className={!daily.hidden ? 'on' : ''} onClick={() => setDailyHidden(false)}>On</button>
            <button className={daily.hidden ? 'on' : ''} onClick={() => setDailyHidden(true)}>Off</button>
          </div>
        </div>
        <div className="field"><span>{daily.points} points · {streakOf(daily.days, dateKey())}-day streak{medalsFor(daily.best).length ? ` · ${medalsFor(daily.best).map((m) => m.name).join(', ')} medal` : ''}<small className="muted block">Finish a topic of the day for 10 points. Medals at 3, 7, 14 and 30 days in a row. Stored on this device only.</small></span></div>
        <div className="field"><span>App tour<small className="muted block">A 5-step walk through Home</small></span>
          <button className="btn" onClick={() => { setTourDone(false); nav('/'); }}><Icon name="Compass" size={15} /> Replay</button>
        </div>
      </div>
      <SectionTitle>Offline & saved</SectionTitle>
      <div className="list-card">
        <RowLink to="/saved" icon="Bookmark" title="Bookmarks & offline" sub="Everything works offline once opened" />
        <RowLink to="/workspace" icon="History" title="Recently viewed" />
      </div>
      <SectionTitle>Account</SectionTitle>
      <div className="list-card">
        <RowLink to="/profile" icon="UserRound" title="Doctor profile & sign-in" />
      </div>
      <SectionTitle>About</SectionTitle>
      <div className="list-card">
        <RowLink to="/whats-new" icon="Newspaper" title="What's new" />
        <RowLink to="/sources" icon="FileText" title="Sources & methodology" />
        <RowLink to="/about" icon="Info" title="About OrthoCore Vault" />
      </div>
      <SectionTitle>For reviewers</SectionTitle>
      <div className="list-card">
        <RowLink to="/team" icon="ShieldCheck" title="Team verification" />
        <RowLink to="/review" icon="CircleCheck" title="Review checklist" />
      </div>
      <div className="form-card row between">
        <span><b>App version</b><small className="muted block">{APP_VERSION}</small>{msg && <small className="block">{msg}</small>}</span>
        {ready ? <button className="btn primary" onClick={() => updateNow()}>Update now</button> : <button className="btn" onClick={check}><Icon name="RefreshCw" size={15} /> Check</button>}
      </div>
    </div>
  );
}

export function SourcesPage() {
  return (
    <div className="page">
      <PageHead back title="Sources & Methodology" />
      <div className="prose">
        <p><b>How content is written.</b> Every treatment recommendation comes from a named, current guideline, consensus statement or trial, and is summarised in our own words with a link to the original. Guideline text is never copied. Strength labels (Strong, Moderate, Limited, Consensus) are those given by the issuing body.</p>
        <p><b>Fundamentals</b> (anatomy, biomechanics, classification) draw on standard textbooks and the AO Surgery Reference, cited by chapter.</p>
        <p><b>Figures and tables</b> come from named textbooks or open-access papers and carry a Courtesy line naming the source, figure and page. We do not draw our own clinical diagrams.</p>
        <p><b>Review.</b> Content is checked against the sources on the date shown on each topic. It is an educational reference and does not replace clinical judgement, senior advice or local protocols.</p>
      </div>
      <SectionTitle>Reference registry ({REFERENCES.length})</SectionTitle>
      <ol className="refs">
        {REFERENCES.map((r) => (
          <li key={r.id}><span className={`kind k-${r.kind}`}>{r.kind}</span><span>{r.citation}</span>{r.url && <a href={r.url} target="_blank" rel="noopener noreferrer">Open source <Icon name="ExternalLink" size={12} /></a>}</li>
        ))}
      </ol>
    </div>
  );
}

export function AboutPage() {
  return (
    <div className="page">
      <PageHead back title="About OrthoCore Vault" />
      <div className="prose">
        <p>OrthoCore Vault is a clinical knowledge platform for orthopaedic surgeons and residents: guideline- and evidence-linked condition pathways for Trauma and Cold orthopaedics, with Quick and Detailed reading modes.</p>
        <p>It is an installable app (PWA) that works offline once opened. No account is needed; bookmarks and history stay on your device.</p>
        <p className="muted">{APP_VERSION}</p>
      </div>
    </div>
  );
}

export function NotFound() {
  return (
    <div className="page"><Empty icon="Compass" title="Page not found" text="That page does not exist." /><Link className="btn" to="/">Go home</Link></div>
  );
}
