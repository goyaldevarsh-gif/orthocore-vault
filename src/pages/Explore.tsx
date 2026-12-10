import { Link } from 'react-router-dom';
import { CATEGORIES, topicsIn } from '../content';
import { Icon } from '../components/Icon';
import { PageHead, RowLink, SearchLink, SectionTitle } from '../components/ui';
const EXPLORE_CARDS = [
  { to: '/trauma', title: 'Trauma', sub: 'Fractures, fixation, polytrauma', icon: 'Bone' },
  { to: '/cold', title: 'Cold Orthopaedics', sub: 'Arthroscopy, arthroplasty, spine', icon: 'Activity' },
  { to: '/guidelines', title: 'Guidelines', sub: 'AAOS, AO, BOA, NICE, ESSKA', icon: 'Library' },
  { to: '/evidence', title: 'Evidence Hub', sub: 'Trials, reviews, consensus', icon: 'FlaskConical' }
];

export function ExplorePage() {
  return (
    <div className="page">
      <PageHead title="Explore" sub="All orthopaedic departments" />
      <SearchLink placeholder="Search anything…" />
      <div className="grid2">
        {EXPLORE_CARDS.map((c) => (
          <Link key={c.to} to={c.to} className="tile compact">
            <span className="tile-icon"><Icon name={c.icon} size={20} /></span><b>{c.title}</b><small>{c.sub}</small>
          </Link>
        ))}
      </div>
      <SectionTitle to="/trauma" action="Open">Trauma</SectionTitle>
      <div className="list-card">{CATEGORIES.filter((c) => c.area === 'trauma').map((c) => <RowLink key={c.id} to={`/c/${c.id}`} icon={c.icon} title={c.title} sub={c.subtitle} badge={String(topicsIn(c.id).length)} />)}</div>
      <SectionTitle to="/cold" action="Open">Cold Orthopaedics</SectionTitle>
      <div className="list-card">{CATEGORIES.filter((c) => c.area === 'cold').map((c) => <RowLink key={c.id} to={`/c/${c.id}`} icon={c.icon} title={c.title} sub={c.subtitle} badge={String(topicsIn(c.id).length)} />)}</div>
      <SectionTitle>Clinical tools</SectionTitle>
      <div className="list-card">
        <RowLink to="/pathways" icon="Route" title="Clinical Pathways" sub="Interactive decision algorithms" />
        <RowLink to="/tools" icon="Calculator" title="Clinical Tools" sub="Scores, classifications, calculators" />
      </div>
    </div>
  );
}
