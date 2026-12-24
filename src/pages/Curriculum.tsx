import { Link, useParams } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { StatusDot } from '../components/CurriculumNav';
import { OverallBar, Ring } from '../components/ProgressRing';
import { Empty, PageHead, RowLink, SectionTitle } from '../components/ui';
import { TOPIC_MAP } from '../content';
import { CURRICULUM, GROUPS, isLive, PLACE_BY_ID, PLACES, SECTION_BY_ID, topicLink, topicsOf, type CurriculumSection } from '../content/curriculum';
import { useProgress, type Tally } from '../lib/progress';
import { useStore } from '../lib/store';
import { NotFound } from './Misc';

function Bar({ t }: { t: Tally }) {
  return <span className="cu-bar" role="img" aria-label={`${t.done} of ${t.live} written topics completed`}><i style={{ width: `${t.live ? (100 * t.done) / t.live : 0}%` }} /></span>;
}

/** The sections as rows, under their menu category (Arthroplasty, Arthroscopy). Used on Home and on Overview. */
export function SectionRows({ bars }: { bars?: boolean }) {
  const { tally } = useProgress();
  return (
    <>
      <OverallBar t={tally(PLACES.map((p) => p.topic))} />
      {GROUPS.filter((g) => CURRICULUM.some((s) => s.group === g.id)).map((g) => (
        <section key={g.id} aria-label={g.title}>
          <h3 className="cu-group"><Icon name={g.icon} size={15} />{g.title}<span className="cu-gn">{(() => { const gt = tally(CURRICULUM.filter((x) => x.group === g.id).flatMap(topicsOf)); return `${gt.done}/${gt.live}`; })()}</span></h3>
          <div className="list-card">
            {CURRICULUM.filter((s) => s.group === g.id).map((s) => {
              const t = tally(topicsOf(s));
              return (
                <Link key={s.id} to={`/section/${s.id}`} className="rowlink">
                  <span className="rowlink-icon"><Icon name={s.icon} size={20} /></span>
                  <span className="rowlink-body"><b>{s.title}</b><small>{t.done}/{t.live} topics completed{t.live < t.total ? ` · ${t.total - t.live} coming` : ''}</small>{bars && t.live > 0 && <Bar t={t} />}</span>
                  <Ring t={t} />
                  <Icon name="ChevronRight" size={18} className="chev" />
                </Link>
              );
            })}
          </div>
        </section>
      ))}
    </>
  );
}

export function OverviewPage() {
  const live = PLACES.filter((p) => isLive(p.topic)).length;
  return (
    <div className="page">
      <PageHead title="Master Curriculum" sub={`${GROUPS.filter((g) => CURRICULUM.some((s) => s.group === g.id)).map((g) => g.title).join(', ').replace(/, ([^,]*)$/, ' and $1')}, with ${PLACES.length} topics. ${live} are ready to read, and more are added in batches.`} />
      <SectionRows bars />
    </div>
  );
}

/** One section: its categories, and every topic. Topics that are not written yet are plain grey text. */
export function SectionPage() {
  const { id = '' } = useParams();
  const s: CurriculumSection | undefined = SECTION_BY_ID[id];
  const { status } = useProgress();
  if (!s) return <NotFound />;
  return (
    <div className="page">
      <PageHead eyebrow={`${GROUPS.find((g) => g.id === s.group)!.title} · section ${s.no}`} title={s.title} />
      {s.rules && (
        <div className="list-card cu-rules">
          <Link to={`/topic/${s.rules.page}`} className="rowlink"><span className="rowlink-icon"><Icon name="Star" size={20} /></span><span className="rowlink-body"><b>{s.rules.title}</b><small>{TOPIC_MAP[s.rules.page].summary}</small></span><Icon name="ChevronRight" size={18} className="chev" /></Link>
        </div>
      )}
      {s.categories.map((c, i) => (
        <section key={c.id}>
          <SectionTitle>{`${String.fromCharCode(65 + i)}. ${c.title}`}</SectionTitle>
          <div className="list-card">
            {c.topics.map((t) => {
              const body = <><span className="cu-n">{PLACE_BY_ID[t.id].n}</span><span className="rowlink-body"><b>{t.title}</b>{t.note && <small>{t.note}</small>}</span></>;
              return isLive(t)
                ? <Link key={t.id} to={topicLink(t)} className="rowlink">{body}<StatusDot status={status(t)} /><Icon name="ChevronRight" size={18} className="chev" /></Link>
                : <div key={t.id} className="rowlink static cu-off" aria-disabled="true">{body}<span className="sr-only">(not written yet)</span></div>;
            })}
          </div>
        </section>
      ))}
    </div>
  );
}

export function ProgressPage() {
  const { status, tally } = useProgress();
  const saved = useStore((s) => s.saved).filter((id) => TOPIC_MAP[id]);
  const all = tally(PLACES.map((p) => p.topic));
  const list = (k: 'started' | 'done') => PLACES.filter((p) => isLive(p.topic) && status(p.topic) === k);
  const rows = (k: 'started' | 'done') => <div className="list-card">{list(k).map((p) => <RowLink key={p.topic.id} to={topicLink(p.topic)} title={p.topic.title} sub={p.section.title} />)}</div>;
  return (
    <div className="page">
      <PageHead title="My Learning Progress" sub="Kept on this device. A topic is completed only when you mark it." />
      <div className="grid3 stats">
        <div><b>{all.done}</b><small>Completed</small></div>
        <div><b>{all.started}</b><small>In progress</small></div>
        <Link to="/saved"><b>{saved.length}</b><small>Bookmarks</small></Link>
      </div>
      <SectionTitle>In progress</SectionTitle>
      {list('started').length ? rows('started') : <Empty icon="BookOpen" title="Nothing in progress" text="A topic appears here once you open it." />}
      {list('done').length > 0 && <><SectionTitle>Completed</SectionTitle>{rows('done')}</>}
      <SectionTitle>By section</SectionTitle>
      <SectionRows bars />
    </div>
  );
}

/** A curriculum topic that has no page yet, reached by a direct link. */
export function NotWritten({ title, section }: { title: string; section: CurriculumSection }) {
  return (
    <div className="page">
      <PageHead eyebrow={section.title} title={title} sub="This topic is not written yet." />
      <Link className="btn" to={`/section/${section.id}`}>See {section.title}</Link>
    </div>
  );
}
