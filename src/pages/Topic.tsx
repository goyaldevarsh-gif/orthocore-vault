import { useEffect, useRef, useState } from 'react';
import { Link, Navigate, useParams, useSearchParams } from 'react-router-dom';
import { GUIDELINES, REF_MAP, sectionTitle, sectionAnchor, TOPIC_MAP } from '../content';
import type { Section, Topic } from '../content';
import { BlockView, PartView } from '../components/Blocks';
import { Icon } from '../components/Icon';
import { PageHead } from '../components/ui';
import { detailedSize, quickPage, visibleBlocks } from '../content/mode';
import { markViewed, setMode, toggleSaved, useStore } from '../lib/store';
import { NotFound } from './Misc';
import { ReadBar } from '../components/ReadBar';
import { StatusBadge, VerifyCard } from '../components/Verify';
import { relatedLinks } from '../content/related';
import { DailyFinish } from '../components/Daily';
import { ScrollProgress } from '../components/Interactive';
import { GlanceView } from '../components/Glance';
import { Stories } from '../components/Stories';
import { Fact } from '../components/Why';
import { MarkDone, Mistakes, PageSwitch, TopicNav } from '../components/TopicExtras';
import { GLANCE } from '../content/visuals';
import { PLACE_BY_ID, PLACE_OF_PAGE, topicLink } from '../content/curriculum';
import { trackNav } from '../components/CurriculumNav';
import { markStarted } from '../lib/progress';
import { NotWritten } from './Curriculum';


const SEC_ICON: Record<string, string> = {
  fundamentals: 'Bone', evaluation: 'Stethoscope', imaging: 'ScanLine', classification: 'ListTree', decision: 'Route',
  surgical: 'Scale', postop: 'ClipboardCheck', rehab: 'Dumbbell', complications: 'TriangleAlert', guidelines: 'ShieldCheck', references: 'Library', guide: 'Layers'
};
const num = (i: number) => String(i + 1).padStart(2, '0');

function References({ topic }: { topic: Topic }) {
  const ids = [...new Set([...(topic.refs ?? []), ...(topic.sections ?? []).flatMap((s) => s.refs ?? [])])];
  return (
    <ol className="refs">
      {ids.map((id) => {
        const r = REF_MAP[id];
        return (
          <li key={id}>
            <span className={`kind k-${r.kind}`}>{r.kind}</span>
            <span>{r.citation}</span>
            {r.url && <a href={r.url} target="_blank" rel="noopener noreferrer">Open source <Icon name="ExternalLink" size={12} /></a>}
          </li>
        );
      })}
    </ol>
  );
}

function StubTopic({ topic }: { topic: Topic }) {
  const gl = GUIDELINES.filter((g) => g.topics?.includes(topic.id));
  return (
    <div className="page">
      <PageHead back eyebrow={topic.crumb} title={topic.title} />
      <div className="placeholder-card big">
        <Icon name="Clock" size={22} />
        <span><b>This topic is planned</b><small>It will follow the same evidence-linked format: fundamentals, decision pathway, guideline recommendations and references. See Distal Radius Fracture or ACL Injury for the finished format.</small></span>
      </div>
      <div className="row gap">
        <Link className="btn" to="/topic/distal-radius-fracture">Distal Radius Fracture</Link>
        <Link className="btn" to="/topic/acl-injury">ACL Injury</Link>
      </div>
      {gl.length > 0 && (
        <>
          <h2 className="h2">Relevant guidelines</h2>
          <div className="list-card">
            {gl.map((g) => (
              <a key={g.id} className="rowlink" href={g.url} target="_blank" rel="noopener noreferrer">
                <span className="rowlink-body"><b>{g.title}</b><small>{g.org} · {g.year}</small></span>
                <Icon name="ExternalLink" size={16} className="chev" />
              </a>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

/** Quick mode on one page: numbers, one tool, red flags, one figure, memory lines. The rest opens on tap. */
function QuickView({ topic }: { topic: Topic }) {
  const q = quickPage(topic);
  const glance = GLANCE[topic.id];
  const card = topic.quickCard!;
  const text = (
    <div className="qcard" aria-label="Quick summary">
      {([['look', 'Look for', 'Search'], ['act', 'Do', 'Zap'], ['flags', 'Red flags', 'TriangleAlert'], ['numbers', 'Key numbers', 'Gauge']] as const).map(([k, label, icon]) => (
        card[k].length > 0 && (
          <div key={k} className={`qrow q-${k}`}>
            <div className="qlabel"><Icon name={icon} size={15} /> {label}</div>
            <ul>{card[k].map((x) => <li key={x}><Fact text={x} /></li>)}</ul>
          </div>
        )
      ))}
    </div>
  );
  return (
    <div className="qpage">
      {glance ? <GlanceView g={glance} /> : text}
      {q.hero && <BlockView b={q.hero} />}
      <Stories topic={topic} />
      {q.figure && <BlockView b={q.figure} />}
      {q.remember && <BlockView b={q.remember} />}
      <Mistakes key={topic.id} topic={topic} />
      {(q.more.length > 0 || glance) && (
        <div className="qmore">
          <div className="mode-label">Tap to open</div>
          {q.more.map((m) => (
            <details key={m.title}><summary>{m.title}<Icon name="ChevronDown" size={18} className="tsec-chev" /></summary><BlockView b={m.block} /></details>
          ))}
          {glance && <details><summary>Text summary<Icon name="ChevronDown" size={18} className="tsec-chev" /></summary>{text}</details>}
        </div>
      )}
      {card.basis && <p className="qsource"><b>Source:</b> {card.basis}</p>}
    </div>
  );
}

/** Which part is on screen, and the list of parts behind it. */
function PartBar({ parts, at, go }: { parts: Section[]; at: number; go: (i: number) => void }) {
  const [open, setOpen] = useState(false);
  return (
    <nav className="pbar" aria-label="Parts of this topic">
      <div className="pbar-row">
        <button type="button" className="pbar-step" disabled={at === 0} onClick={() => go(at - 1)} aria-label="Previous part"><Icon name="ChevronLeft" size={20} /></button>
        <button type="button" className="pbar-now" aria-expanded={open} onClick={() => setOpen(!open)}><small>Part {at + 1} of {parts.length}</small><b>{sectionTitle(parts[at])}<Icon name="ChevronDown" size={16} /></b></button>
        <button type="button" className="pbar-step" disabled={at === parts.length - 1} onClick={() => go(at + 1)} aria-label="Next part"><Icon name="ChevronRight" size={20} /></button>
      </div>
      <span className="pbar-line" aria-hidden><i style={{ width: `${(100 * (at + 1)) / parts.length}%` }} /></span>
      {open && (
        <ol className="pbar-list">
          {parts.map((s, i) => <li key={sectionAnchor(s)}><button type="button" className={i === at ? 'on' : ''} aria-current={i === at ? 'step' : undefined} onClick={() => { setOpen(false); go(i); }}><span className="toc-num">{num(i)}</span>{sectionTitle(s)}</button></li>)}
        </ol>
      )}
    </nav>
  );
}

/**
 * Quick is one short page. Detailed shows one part at a time, so that only what is being read is on screen.
 * The part is in the address (`?s=`), so links, Back and Forward work.
 */
export function TopicPage() {
  const { id = '' } = useParams();
  const topic = TOPIC_MAP[id];
  const stored = useStore((s) => s.mode);
  const saved = useStore((s) => s.saved.includes(id));
  const [params, setParams] = useSearchParams();
  const jump = params.get('s');
  const mode = jump ? 'detailed' : stored;
  const pick = (m: 'quick' | 'detailed') => { setMode(m); if (jump) setParams({}, { replace: true }); };
  const top = useRef<HTMLDivElement>(null);
  const moved = useRef(false);
  useEffect(() => { if (topic) { markViewed(topic.id); if (PLACE_OF_PAGE[topic.id]) { markStarted(topic.id); trackNav(topic.id); } } }, [topic]);
  // After Next or Previous, start the new part at its top.
  useEffect(() => { if (moved.current) { moved.current = false; top.current?.scrollIntoView({ behavior: 'instant', block: 'start' }); } }, [jump]);
  // A curriculum id opens its first page, or says that the topic is not written yet.
  const slot = PLACE_BY_ID[id];
  if (slot) return slot.topic.pages ? <Navigate to={topicLink(slot.topic)} replace /> : <NotWritten title={slot.topic.title} section={slot.section} />;
  if (!topic) return <NotFound />;
  if (topic.status === 'stub') return <StubTopic topic={topic} />;
  const parts = topic.sections ?? [];
  const at = Math.max(0, parts.findIndex((s) => sectionAnchor(s) === jump));
  const part = parts[at];
  const go = (i: number) => { moved.current = true; setMode('detailed'); setParams({ s: sectionAnchor(parts[i]) }); };
  const related = relatedLinks(topic.id);
  const quick = mode === 'quick' && !!topic.quickCard;
  const { figures } = detailedSize(topic);
  const last = at === parts.length - 1;

  return (
    <div className="page topic">
      <ScrollProgress />
      <div className="topic-layout">
        <article className="topic-main">
          <PageHead back eyebrow={topic.crumb} title={topic.title}
            right={<button className={`icon-btn save ${saved ? 'on' : ''}`} aria-pressed={saved} aria-label={saved ? 'Remove bookmark' : 'Bookmark'} onClick={() => toggleSaved(topic.id)}><Icon name={saved ? 'BookmarkCheck' : 'Bookmark'} size={22} /></button>} />
          <PageSwitch id={topic.id} />
          <div className="segmented tmode" role="tablist" aria-label="Reading mode">
            <button role="tab" aria-selected={quick} className={quick ? 'on' : ''} onClick={() => pick('quick')}><Icon name="Zap" size={16} /><span><b>Quick</b><small>One short page</small></span></button>
            <button role="tab" aria-selected={!quick} className={!quick ? 'on' : ''} onClick={() => pick('detailed')}><Icon name="BookOpen" size={16} /><span><b>Detailed</b><small>{parts.length} parts{figures > 0 ? `, ${figures} figures` : ''}</small></span></button>
          </div>

          {quick ? <QuickView topic={topic} /> : (
            <div className="part" ref={top}>
              <PartBar key={topic.id} parts={parts} at={at} go={go} />
              <section key={sectionAnchor(part)} id={`s-${sectionAnchor(part)}`} className="part-body">
                <h2><Icon name={SEC_ICON[part.kind] ?? 'FileText'} size={20} /> {sectionTitle(part)}</h2>
                {part.kind === 'references' ? <References topic={topic} /> : <PartView blocks={visibleBlocks(part, 'detailed', true)} />}
              </section>
              {at === 0 && topic.keyPoints && (
                <details className="kp-fold" open>
                  <summary><Icon name="CircleCheck" size={18} />Key points and numbers<Icon name="ChevronDown" size={18} className="tsec-chev" /></summary>
                  <ul>{[...topic.keyPoints, ...(topic.quickCard?.numbers ?? [])].map((k) => <li key={k}><Fact text={k} /></li>)}</ul>
                </details>
              )}
              {!last && <button type="button" className="part-next" onClick={() => go(at + 1)}><span><small>Next part</small><b>{sectionTitle(parts[at + 1])}</b></span><Icon name="ArrowRight" size={20} /></button>}
            </div>
          )}

          {quick && <button className="more-link block" onClick={() => { pick('detailed'); window.scrollTo(0, 0); }}>Read the full topic: {parts.length} parts{figures > 0 ? `, ${figures} figures` : ''} <Icon name="ArrowRight" size={14} /></button>}

          {/* Everything that is not the reading itself waits for the end of the topic. */}
          {(quick || last) && (
            <>
              <MarkDone id={topic.id} />
              <TopicNav id={topic.id} />
              {related.length > 0 && (
                <nav className="related" aria-label="Related tools and topics">
                  <div className="related-title">Use now</div>
                  <div className="related-row">
                    {related.map((l) => (
                      <Link key={l.to} to={l.to} className={`related-chip k-${l.kind}`}>
                        <Icon name={l.kind === 'tool' ? 'Calculator' : l.kind === 'splint' ? 'Layers' : l.kind === 'pathway' ? 'Route' : 'BookOpen'} size={15} />{l.label}
                      </Link>
                    ))}
                  </div>
                </nav>
              )}
              <DailyFinish topicId={topic.id} />
              <ReadBar title={topic.title} />
              <div className="badges">
                <StatusBadge topic={topic} />
                {topic.badges?.map((b) => <span key={b} className="pill teal">{b}</span>)}
                {topic.updated && <span className="pill">Updated {topic.updated}</span>}
              </div>
              <VerifyCard topic={topic} />
            </>
          )}

          {(quick || last) && <p className="disclaimer">
            Educational reference for clinicians. Recommendations are summarised in our own words from the cited sources; read the source before acting and follow local protocols and senior advice. <Link to="/sources">Sources &amp; methodology</Link>.
          </p>}
        </article>
      </div>
    </div>
  );
}
