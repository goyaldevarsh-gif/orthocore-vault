import { Navigate, useParams } from 'react-router-dom';
import { CATEGORY_MAP, topicsIn } from '../content';
import { PageHead, RowLink } from '../components/ui';
import { NotFound } from './Misc';

/** Older category links. Knee and Hip now open their curriculum section. */
const MOVED: Record<string, string> = { 'knee-arthroplasty': 'knee', 'hip-arthroplasty': 'hip', arthroscopy: 'scopy-common' };

export function CategoryPage() {
  const { id = '' } = useParams();
  const c = CATEGORY_MAP[id];
  if (!c) return <NotFound />;
  if (MOVED[id]) return <Navigate to={`/section/${MOVED[id]}`} replace />;
  return (
    <div className="page">
      <PageHead back title={c.title} sub={c.subtitle} />
      <div className="list-card">
        {topicsIn(c.id).map((t) => <RowLink key={t.id} to={`/topic/${t.id}`} title={t.title} sub={t.summary} />)}
      </div>
    </div>
  );
}
