import { Link } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { ASSETS, REFERENCES, TOPICS } from '../content';
import { useXp } from '../lib/xp';
import { KEYS, useStored } from '../lib/storage';
import { APP_VERSION } from '../lib/update';
import { UpdateCheck } from '../components/UpdateCheck';

const ITEMS = [
  { to: '/library', icon: 'Library', label: 'Full library', sub: 'All departments and what is coming' },
  { to: '/workflow/casualty', icon: 'Route', label: 'Casualty pathway', sub: 'Assessment → stabilisation → … → referral' },
  { to: '/tools', icon: 'Calculator', label: 'Resident Clinical Toolkit', sub: 'Scores and calculators' },
  { to: '/search', icon: 'Search', label: 'Search', sub: 'Everything, including abbreviations' },
  { to: '/progress', icon: 'Star', label: 'Progress, streak & medals', sub: 'XP stays on this device' },
  { to: '/settings', icon: 'Settings', label: 'Reading & display', sub: 'Font, spacing, theme, default mode' },
  { to: '/sources', icon: 'BookOpen', label: 'Sources & asset register', sub: 'Every reference and image status' },
  { to: '/about', icon: 'Info', label: 'About & disclaimer', sub: 'How content is written and reviewed' }
];

export function MorePage() {
  return (
    <div className="stack">
      <h1>More</h1>
      <div className="card list">
        {ITEMS.map((i) => (
          <Link key={i.to} to={i.to} className="list-item">
            <span className="ico"><Icon name={i.icon} size={19} /></span>
            <span className="grow"><span className="title">{i.label}</span><span className="small muted" style={{ display: 'block' }}>{i.sub}</span></span>
            <Icon name="ChevronRight" className="muted" />
          </Link>
        ))}
      </div>
      <UpdateCheck />
      <p className="tiny muted">OrthoCore Vault {APP_VERSION}</p>
    </div>
  );
}

export function ProgressPage() {
  const x = useXp();
  const [readList] = useStored<string[]>(KEYS.read, []);
  return (
    <div className="stack">
      <h1>Progress</h1>
      <div className="card pad">
        <div className="row" style={{ justifyContent: 'space-between' }}>
          <div><div className="small muted">Level</div><div style={{ fontSize: '2em', fontWeight: 800, color: 'var(--teal-d)' }}>{x.level}</div></div>
          <div><div className="small muted">Total XP</div><div style={{ fontSize: '2em', fontWeight: 800 }}>{x.xp}</div></div>
          <div><div className="small muted">Streak</div><div style={{ fontSize: '2em', fontWeight: 800 }}>{x.streak > 0 ? `🔥${x.streak}` : '0'}</div></div>
        </div>
        <div className="small muted" style={{ marginTop: 8 }}>{100 - x.into} XP to level {x.level + 1}</div>
        <div className="progress" style={{ marginTop: 6 }}><i style={{ width: `${x.into}%` }} /></div>
      </div>
      <div className="card pad small">
        <b>How to earn XP</b> (each action counts once)
        <ul><li>Read a topic to the end: +10</li><li>Complete a checklist: +15</li><li>Walk a decision pathway to the end: +10</li><li>Correct knowledge-check answer: +5</li><li>Use a calculator: +3</li></ul>
        Topics read: {readList.length}/{TOPICS.length}
      </div>
      <h2>Medals</h2>
      <div className="tiles">
        {x.medals.map((m) => (
          <div key={m.id} className="card tile" style={{ opacity: m.earned ? 1 : 0.5 }}>
            <span className="ico">{m.earned ? '🏅' : '🔒'}</span>
            <span><span className="label">{m.title}</span><span className="sub" style={{ display: 'block' }}>{m.desc}</span></span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function SourcesPage() {
  return (
    <div className="stack">
      <h1>Sources &amp; Asset Register</h1>
      <p className="muted" style={{ margin: 0 }}>Every reference was checked against the publisher, PubMed or the issuing body before it was added. No citation is generated from memory.</p>
      <div className="card pad">
        <h2>References ({REFERENCES.length})</h2>
        <ol className="small">{REFERENCES.map((r) => <li key={r.id}>{r.citation} <span className="muted">[{r.kind}; {r.version}]</span>{r.url && <> · <a href={r.url} target="_blank" rel="noreferrer">link</a></>}</li>)}</ol>
      </div>
      <div className="card pad">
        <h2>Illustration register ({ASSETS.length})</h2>
        <div className="tbl-wrap" style={{ marginTop: 8 }}>
          <table>
            <thead><tr><th>Asset</th><th>Topic</th><th>Source / licence</th><th>Size</th><th>Status</th></tr></thead>
            <tbody>{ASSETS.map((a) => <tr key={a.id}><td>{a.title}</td><td><Link to={`/topic/${a.topic}`}>{a.topic}</Link></td><td>{a.source ?? '—'} / {a.licence ?? '—'}</td><td>{a.dimensions}</td><td>{a.status}</td></tr>)}</tbody>
          </table>
        </div>
        <p className="small muted" style={{ marginTop: 8 }}>Placeholders carry an image-generation brief (shown in the topic). Generated images stay marked “generated-unreviewed” until a clinician checks them.</p>
      </div>
    </div>
  );
}

export function AboutPage() {
  return (
    <div className="stack">
      <img src="./brand/lockup.webp" alt="OrthoCore Vault — The Orthopaedic Resident's Handbook" style={{ maxWidth: 420, width: '100%', borderRadius: 16 }} />
      <div className="card pad">
        <h2>Important: educational use</h2>
        <p>OrthoCore Vault is an educational handbook for orthopaedic residents. It does not replace consultant judgement, institutional protocols or the operating surgeon&apos;s instructions, and nothing in it is a patient-specific order.</p>
        <p><b>Drug doses, antibiotic choices, VTE prophylaxis and emergency protocols</b> must follow your hospital&apos;s current protocol. Where a regimen is not given, that is deliberate.</p>
        <h3 style={{ marginTop: 12 }}>How content is written</h3>
        <ul>
          <li>Every topic lists its sources with edition or version.</li>
          <li>Every topic shows its review status. “Draft” means written from cited sources but not yet reviewed by a consultant.</li>
          <li>Evolving evidence is labelled as such.</li>
          <li>No image is invented: missing illustrations are shown as labelled placeholders.</li>
        </ul>
        <h3 style={{ marginTop: 12 }}>Your data</h3>
        <p>Bookmarks, notes, history, settings and XP are stored only on this device. There is no account and nothing is uploaded. Do not store patient-identifiable information in notes.</p>
      </div>
    </div>
  );
}

export function NotFound() {
  return (
    <div className="empty">
      <h1>Not found</h1>
      <p>This page does not exist (yet).</p>
      <Link className="btn primary" to="/">Go home</Link>
    </div>
  );
}
