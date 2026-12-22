import { useParams } from 'react-router-dom';
import { CATEGORY_MAP, TOPIC_MAP, topicsIn } from '../content';
import { JOINTS, JOINTS_TITLE, type Joint } from '../content/tree';
import { PageHead, RowLink, SectionTitle } from '../components/ui';
import { NotFound } from './Misc';

/** A joint: its topics. A topic with several pages lists them as numbered sub-topics, in reading order. */
function JointPage({ joint }: { joint: Joint }) {
  return (
    <div className="page">
      <PageHead back eyebrow={JOINTS_TITLE} title={joint.name} />
      {joint.groups.map((g) => (
        <section key={g.title}>
          <SectionTitle>{g.title}</SectionTitle>
          <div className="list-card">
            {g.ids.map((id, i) => (
              <RowLink key={id} to={`/topic/${id}`} num={g.ids.length > 1 ? i + 1 : undefined} title={TOPIC_MAP[id].title} sub={TOPIC_MAP[id].summary} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

export function CategoryPage() {
  const { id = '' } = useParams();
  const c = CATEGORY_MAP[id];
  if (!c) return <NotFound />;
  const joint = JOINTS.find((j) => j.category === id);
  if (joint) return <JointPage joint={joint} />;
  return (
    <div className="page">
      <PageHead back title={c.title} sub={c.subtitle} />
      <div className="list-card">
        {topicsIn(c.id).map((t) => <RowLink key={t.id} to={`/topic/${t.id}`} title={t.title} sub={t.summary} />)}
      </div>
    </div>
  );
}
