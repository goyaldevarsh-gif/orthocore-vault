import { CATEGORIES, topicsIn } from '../content';
import type { Area } from '../content';
import { PageHead, RowLink, SearchLink, SectionTitle } from '../components/ui';
import { Link } from 'react-router-dom';
import { Icon } from '../components/Icon';

export function AreaPage({ area }: { area: Area }) {
  const cats = CATEGORIES.filter((c) => c.area === area);
  const primary = cats.filter((c) => !c.secondary);
  const secondary = cats.filter((c) => c.secondary);
  const trauma = area === 'trauma';
  return (
    <div className="page">
      <PageHead eyebrow={trauma ? 'Department' : 'Subspecialties'} title={trauma ? 'Trauma Orthopaedics' : 'Cold Orthopaedics'} />
      <SearchLink placeholder={trauma ? 'Search fracture or injury…' : 'Search condition or procedure…'} />
      {trauma ? (
        <>
          <div className="grid2">
            {primary.map((c) => (
              <Link key={c.id} to={`/c/${c.id}`} className="tile compact">
                <span className="tile-icon"><Icon name={c.icon} size={20} /></span><b>{c.title}</b><small>{c.subtitle}</small>
              </Link>
            ))}
          </div>
          <SectionTitle>Other trauma categories</SectionTitle>
          <div className="list-card">{secondary.map((c) => <RowLink key={c.id} to={`/c/${c.id}`} icon={c.icon} title={c.title} sub={c.subtitle} />)}</div>
        </>
      ) : (
        <div className="list-card">{primary.map((c) => <RowLink key={c.id} to={`/c/${c.id}`} icon={c.icon} title={c.title} sub={c.subtitle} badge={String(topicsIn(c.id).length)} />)}</div>
      )}
    </div>
  );
}
