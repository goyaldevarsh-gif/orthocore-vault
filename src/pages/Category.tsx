import { useParams } from 'react-router-dom';
import { CATEGORY_MAP, topicsIn } from '../content';
import { PageHead, RowLink, SectionTitle } from '../components/ui';
import { NotFound } from './Misc';

export function CategoryPage() {
  const { id = '' } = useParams();
  const c = CATEGORY_MAP[id];
  if (!c) return <NotFound />;
  const topics = topicsIn(c.id);
  return (
    <div className="page">
      <PageHead back eyebrow={c.area === 'trauma' ? 'Trauma Orthopaedics' : 'Cold Orthopaedics'} title={c.title} sub={c.subtitle} />
      {(c.regions ?? []).map((r) => {
        const list = topics.filter((t) => t.region === r);
        if (!list.length) return null;
        return (
          <div key={r}>
            {(c.regions?.length ?? 0) > 1 && <SectionTitle>{r}</SectionTitle>}
            <div className="list-card">
              {list.sort((a, b) => (a.status === b.status ? 0 : a.status === 'full' ? -1 : 1)).map((t) => (
                <RowLink key={t.id} to={`/topic/${t.id}`} title={t.title} sub={t.status === 'full' ? t.summary : 'Coming soon'} badge={t.status === 'full' ? (t.format === 'guide' ? 'Guide' : 'Pathway') : undefined} muted={t.status === 'stub'} />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
