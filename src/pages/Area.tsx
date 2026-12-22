import { CATEGORIES, topicsIn } from '../content';
import { PageHead, RowLink, SearchLink } from '../components/ui';

/** The single live track: Knee and Hip Arthroplasty. Planned topics show as "Coming soon". */
export function AreaPage() {
  return (
    <div className="page">
      <PageHead eyebrow="Track" title="Knee & Hip Arthroplasty" sub="Mastery of knee and hip replacement, from the clinic to complications. More topics are added step by step." />
      <SearchLink placeholder="Search knee, hip, TKA, THA…" />
      <div className="list-card">
        {CATEGORIES.map((c) => <RowLink key={c.id} to={`/c/${c.id}`} icon={c.icon} title={c.title} sub={c.subtitle} badge={String(topicsIn(c.id).length)} />)}
      </div>
    </div>
  );
}
