import { Link } from 'react-router-dom';
import { EVIDENCE, FULL_TOPICS, TOPIC_MAP } from '../content';
import { Icon } from '../components/Icon';
import { SearchLink, SectionTitle } from '../components/ui';
import { useStore } from '../lib/store';

export const EXPLORE_CARDS = [
  { to: '/trauma', title: 'Trauma', sub: 'Fractures, fixation, polytrauma', icon: 'Bone', cta: 'Explore' },
  { to: '/cold', title: 'Cold Orthopaedics', sub: 'Arthroscopy, arthroplasty, spine', icon: 'Activity', cta: 'Explore' },
  { to: '/guidelines', title: 'Guidelines', sub: 'AAOS, AO, BOA, NICE, ESSKA', icon: 'Library', cta: 'Browse' },
  { to: '/evidence', title: 'Evidence Hub', sub: 'Trials, reviews, consensus', icon: 'FlaskConical', cta: 'Explore' }
];

export function HomePage() {
  const recent = useStore((s) => s.recent).filter((r) => TOPIC_MAP[r.id]).slice(0, 3);
  const latest = EVIDENCE[0];
  return (
    <div className="page home">
      <div className="home-head">
        <div className="brand-lockup"><b>OrthoCore Vault</b><span>Clinical Knowledge Platform</span></div>
      </div>
      <SearchLink placeholder="Search condition, fracture, guideline…" />

      <section className="hero">
        <div className="eyebrow light">Your orthopaedic knowledge vault</div>
        <h1>Evidence. Knowledge. Practice.</h1>
        <p>Everything you need to make informed orthopaedic decisions.</p>
        <div className="hero-actions">
          <Link to="/trauma" className="chip-btn"><Icon name="Bone" size={16} /> Trauma</Link>
          <Link to="/cold" className="chip-btn"><Icon name="Activity" size={16} /> Cold</Link>
        </div>
      </section>

      <SectionTitle>Explore Orthopaedics</SectionTitle>
      <div className="grid2">
        {EXPLORE_CARDS.map((c) => (
          <Link key={c.to} to={c.to} className="tile">
            <span className="tile-icon"><Icon name={c.icon} size={22} /></span>
            <b>{c.title}</b>
            <small>{c.sub}</small>
            <span className="tile-cta">{c.cta} <Icon name="ArrowRight" size={14} /></span>
          </Link>
        ))}
      </div>

      <SectionTitle to="/workspace" action="View all">Continue learning</SectionTitle>
      {recent.length ? (
        <div className="list-card">
          {recent.map((r) => {
            const t = TOPIC_MAP[r.id];
            return (
              <Link key={r.id} to={`/topic/${t.id}`} className="update-row">
                <span className="rowlink-icon"><Icon name="Clock" size={18} /></span>
                <span className="rowlink-body"><b>{t.title}</b><small>{t.crumb}</small></span>
                <Icon name="ChevronRight" size={18} className="chev" />
              </Link>
            );
          })}
        </div>
      ) : (
        <div className="placeholder-card"><Icon name="History" size={20} /><span><b>Your recently viewed topics appear here</b><small>Resume from where you left off.</small></span></div>
      )}

      <SectionTitle to="/explore" action="View all">Recently updated</SectionTitle>
      <div className="list-card">
        {FULL_TOPICS.map((t) => (
          <Link key={t.id} to={`/topic/${t.id}`} className="update-row">
            <span className="rowlink-body">
              <b>{t.title} <span className="pill teal">Updated</span></b>
              <small>{t.summary}</small>
            </span>
            <Icon name="ChevronRight" size={18} className="chev" />
          </Link>
        ))}
      </div>

      <SectionTitle to="/evidence" action="All updates">What's changed in the evidence</SectionTitle>
      <Link to="/evidence" className="evidence-teaser">
        <span className="pill">{latest.kind} · {latest.date}</span>
        <b>{latest.title}</b>
        <small>{latest.takeaway}</small>
      </Link>
    </div>
  );
}
