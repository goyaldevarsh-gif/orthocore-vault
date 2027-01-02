import { useEffect } from 'react';
import { Link, Navigate, useSearchParams } from 'react-router-dom';
import { sectionAnchor, sectionTitle, TOPIC_MAP } from '../content';
import { Icon } from '../components/Icon';
import { MenuButton, useUnread } from '../components/Menu';
import { useStore } from '../lib/store';
import { useProfile } from '../lib/profile';
import { useParts } from '../lib/progress';
import { SectionRows } from './Curriculum';
import { SearchPanel } from './Search';
import { isInstalled } from '../lib/install';
import { Tour } from '../components/Tour';

/**
 * Home, ObGynVault-simple: bell and ☰ on top, logo, one search that opens anything in the app, an Ask AI line, the curriculum sections, your last reads.
 * Guidelines, Pathways, Evidence, Tools, Settings and the rest live in the ☰ menu so nothing competes with search.
 */
export function HomePage() {
  const [params] = useSearchParams();
  const typing = !!params.get('q');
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
        <MenuButton label />
        <span className="spacer" />
        <Link to="/whats-new" className="icon-btn h3-bell" aria-label={unread ? `What's new, ${unread} unread` : "What's new"}>
          <Icon name="Bell" size={22} />{unread > 0 && <span className="news-dot" />}
        </Link>
      </header>

      {!typing && <h1 className="h4-brand">
        <img src="./brand/mark.webp" alt="" width={56} height={56} />
        <span>OrthoCore <b>Vault</b></span>
      </h1>}

      <div className="h4-find"><SearchPanel home /></div>

      {!typing && (<>
      {!isInstalled() && <Link to="/install" className="h4-ai h4-install"><Icon name="Download" size={18} /><b>Install the app on your phone</b><small>Android · iPhone</small><Icon name="ChevronRight" size={20} /></Link>}
      <Link to="/ai" data-tour="ai" className="h4-ai"><Icon name="Sparkles" size={18} /><b>Ask OrthoCore AI</b><Icon name="ChevronRight" size={20} /></Link>
      <Link to="/duty" className="h4-ai"><Icon name="Route" size={18} /><b>Duty mode: casualty, OPD, elective surgery</b><Icon name="ChevronRight" size={20} /></Link>
      <Link to="/learn" className="h4-ai"><Icon name="GraduationCap" size={18} /><b>Learning paths: arthroplasty and arthroscopy, in order</b><Icon name="ChevronRight" size={20} /></Link>
      <Link to="/decisions" className="h4-ai"><Icon name="Scale" size={18} /><b>Decision centre: implant, operate or not, approach</b><Icon name="ChevronRight" size={20} /></Link>
      <Link to="/tools/xray" className="h4-ai"><Icon name="Ruler" size={18} /><b>X-ray measure and templating</b><Icon name="ChevronRight" size={20} /></Link>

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

      <Link to="/videos" className="h4-ai"><Icon name="Video" size={18} /><b>Video library</b><Icon name="ChevronRight" size={20} /></Link>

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
      </>)}
      <Tour />
    </div>
  );
}
