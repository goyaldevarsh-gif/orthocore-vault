import { CATEGORY_MAP } from '../content';
import { JOINTS, JOINTS_TITLE, jointLine } from '../content/tree';
import { PageHead, RowLink, SearchLink } from '../components/ui';

/** Top level: pick a joint. */
export function AreaPage() {
  return (
    <div className="page">
      <PageHead title={JOINTS_TITLE} sub="Pick a joint, then a topic." />
      <SearchLink placeholder="Search knee, hip, TKA, THA…" />
      <div className="list-card">
        {JOINTS.map((j) => <RowLink key={j.category} to={`/c/${j.category}`} icon={CATEGORY_MAP[j.category].icon} title={j.name} sub={jointLine(j)} />)}
      </div>
    </div>
  );
}
