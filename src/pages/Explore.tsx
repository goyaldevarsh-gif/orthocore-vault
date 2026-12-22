import { Link } from 'react-router-dom';
import { SectionRows } from './Curriculum';
import { Icon } from '../components/Icon';
import { PageHead, RowLink, SearchLink, SectionTitle } from '../components/ui';
const EXPLORE_CARDS = [
  { to: '/curriculum', title: 'Master Curriculum', sub: '73 topics on hip and knee', icon: 'Bone' },
  { to: '/guidelines', title: 'Guidelines', sub: 'NICE, AAOS and more', icon: 'Library' },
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
      <SectionTitle to="/curriculum" action="Open">Master Curriculum</SectionTitle>
      <SectionRows />
      <SectionTitle>Clinical tools</SectionTitle>
      <div className="list-card">
        <RowLink to="/pathways" icon="Route" title="Clinical Pathways" sub="Interactive decision algorithms" />
        <RowLink to="/tools" icon="Calculator" title="Clinical Tools" sub="Scores, classifications, calculators" />
      </div>
    </div>
  );
}
