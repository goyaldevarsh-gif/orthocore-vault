import { FLOWS_OF_PAGE } from '../content/opflow';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, Navigate, useLocation, useParams, useSearchParams } from 'react-router-dom';
import { GUIDELINES, REF_MAP, sectionTitle, sectionAnchor, TOPIC_MAP } from '../content';
import type { Section, Topic } from '../content';
import { BlockView, PartView } from '../components/Blocks';
import { Icon } from '../components/Icon';
import { PageHead } from '../components/ui';
import { detailedSize, quickPicture, visibleBlocks } from '../content/mode';
import { markViewed, setMode, toggleSaved, useStore } from '../lib/store';
import { NotFound } from './Misc';
import { ReadBar } from '../components/ReadBar';
import { StatusBadge, VerifyCard } from '../components/Verify';
import { relatedLinks } from '../content/related';
import { DailyFinish } from '../components/Daily';
import { ScrollProgress } from '../components/Interactive';
import { GlanceView } from '../components/Glance';
import { GapGrid } from '../components/Learn';
import { Fact, PageId, StepText } from '../components/Why';
import { MarkDone, Mistakes, PageSwitch, TopicNav, Videos } from '../components/TopicExtras';
import { GLANCE } from '../content/visuals';
import { PLACE_BY_ID, PLACE_OF_PAGE, RULES_OF_PAGE, topicLink } from '../content/curriculum';
import { trackNav } from '../components/CurriculumNav';
import { lastPart, markStarted, savePart } from '../lib/progress';
import { reveal } from '../lib/reveal';
import { NotWritten } from './Curriculum';
import { StarPage, StarPart } from '../components/Stars';
import { TermsBox } from '../components/TermsBox';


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

/** Quick: about two phone screens. Key numbers, what to do, red flags and one picture. Everything else is in Detailed. */
function QuickView({ topic }: { topic: Topic }) {
  const pic = quickPicture(topic);
  const card = topic.quickCard!;
  const glance = GLANCE[topic.id];
  const stats = glance?.blocks.find((b) => b.k === 'stats');
  const row = (k: 'act' | 'flags' | 'numbers', label: string, icon: string) => card[k].length > 0 && (
    <div className={`qrow q-${k}`}>
      <div className="qlabel"><Icon name={icon} size={15} /> {label}</div>
      <ul>{card[k].map((x) => <li key={x}><Fact text={x} /></li>)}</ul>
    </div>
  );
  return (
    <div className="qpage">
      {glance && stats ? <GlanceView g={{ ...glance, blocks: [stats], from: '' }} /> : <div className="qcard">{row('numbers', 'Key numbers', 'Gauge')}</div>}
      <div className="qcard" aria-label="Quick summary">
        {row('act', 'Do', 'Zap')}
        {row('flags', 'Red flags', 'TriangleAlert')}
      </div>
      <TermsBox content={[topic.quickCard, pic]} />
      {pic && (pic.t === 'gapgrid' ? <GapGrid closed /> : <BlockView b={pic} />)}
      {card.basis && <p className="qsource"><b>Source:</b> {card.basis}</p>}
    </div>
  );
}

/** Golden rules: one numbered list on one page, without Quick and Detailed. Each rule has its reason and source behind the "i". */
function RulesView({ topic }: { topic: Topic }) {
  const parts = (topic.sections ?? []).filter((s) => s.kind !== 'references');
  let n = 0;
  return (
    <div className="part">
      {GLANCE[topic.id] && <p className="rules-tag">{GLANCE[topic.id].tagline}</p>}
      {parts.map((s) => (
        <section key={sectionAnchor(s)} className="part-body">
          <h2>{sectionTitle(s)}</h2>
          {s.quick.map((b, i) => (b.t !== 'steps' ? null : (
            <ol key={i} className="rules">
              {b.items.map((r) => <li key={r.title}><span className="rules-n" aria-hidden>{++n}</span><div><b>{r.title}</b>{r.text && <p><StepText title={r.title} text={r.text} /></p>}</div></li>)}
            </ol>
          )))}
          <PartView blocks={s.quick.filter((b) => b.t !== 'steps')} />
        </section>
      ))}
      <Mistakes topic={topic} />
      <Videos id={topic.id} />
      <details className="kp-fold"><summary><Icon name="Library" size={18} />References<Icon name="ChevronDown" size={18} className="tsec-chev" /></summary><References topic={topic} /></details>
      <VerifyCard topic={topic} />
    </div>
  );
}

/** Which part is on screen, and the list of parts behind it. */
function PartBar({ parts, at, go }: { parts: Section[]; at: number; go: (i: number) => void }) {
  const [open, setOpen] = useState(false);
  const bar = useRef<HTMLElement>(null);
  // The list goes away after a choice, a tap anywhere else, or Escape.
  useEffect(() => {
    if (!open) return;
    const away = (e: Event) => { if (!bar.current?.contains(e.target as Node)) setOpen(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('pointerdown', away);
    document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('pointerdown', away); document.removeEventListener('keydown', esc); };
  }, [open]);
  return (
    <nav className="pbar" aria-label="Parts of this topic" ref={bar}>
      <div className="pbar-row">
        <button type="button" className="pbar-step" disabled={at === 0} onClick={() => go(at - 1)} aria-label="Previous part"><Icon name="ChevronLeft" size={20} /></button>
        <button type="button" className="pbar-now" aria-expanded={open} title="Jump to a heading" onClick={() => setOpen(!open)}><small><Icon name="ListTree" size={13} />Part {at + 1} of {parts.length}</small><b>{sectionTitle(parts[at])}<Icon name="ChevronDown" size={16} /></b></button>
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
  const quick = (jump ? 'detailed' : stored) === 'quick' && !!topic?.quickCard;
  const find = (useLocation().state as { find?: string } | null)?.find;
  // Where the reader stopped last time. Read once per visit, so that Back still goes back.
  const resume = useMemo(() => lastPart(id), [id]);
  const pick = (m: 'quick' | 'detailed') => {
    if (m === 'quick' ? quick : !quick) return;
    setMode(m);
    const s = m === 'detailed' ? lastPart(id) : undefined;
    if (jump || s) setParams(s ? { s } : {}, { replace: true });
  };
  const parts = topic?.sections ?? [];
  const at = Math.max(0, parts.findIndex((s) => sectionAnchor(s) === (jump ?? resume)));
  const part = parts[at];
  const last = at === parts.length - 1;
  const top = useRef<HTMLDivElement>(null);
  const moved = useRef(false);
  useEffect(() => { if (topic) { markViewed(topic.id); if (PLACE_OF_PAGE[topic.id]) { markStarted(topic.id); trackNav(topic.id); } } }, [topic]);
  // After Next or Previous, start the new part at its top.
  useEffect(() => { if (moved.current) { moved.current = false; top.current?.scrollIntoView({ behavior: 'instant', block: 'start' }); } }, [jump]);
  // Remember the part on screen. The first and the last part mean there is nothing to continue.
  const here = !quick && part ? sectionAnchor(part) : null;
  useEffect(() => { if (here && PLACE_OF_PAGE[id]) savePart(id, at > 0 && !last ? here : null); }, [id, here, at, last]);
  // Opened from a search result: go to that line. Once more after the pictures have taken their space.
  useEffect(() => {
    if (!find || !here) return;
    const show = () => { if (top.current) void reveal(top.current, find); };
    const f = requestAnimationFrame(show);
    const t = setTimeout(show, 450);
    return () => { cancelAnimationFrame(f); clearTimeout(t); };
  }, [find, here]);
  // A curriculum id opens its first page, or says that the topic is not written yet.
  const slot = PLACE_BY_ID[id];
  if (slot) return slot.topic.pages ? <Navigate to={topicLink(slot.topic)} replace /> : <NotWritten title={slot.topic.title} section={slot.section} />;
  if (!topic) return <NotFound />;
  if (topic.status === 'stub') return <StubTopic topic={topic} />;
  const go = (i: number) => {
    if (i === at) { top.current?.scrollIntoView({ behavior: 'instant', block: 'start' }); return; }
    moved.current = true;
    setMode('detailed');
    setParams({ s: sectionAnchor(parts[i]) });
  };
  const related = relatedLinks(topic.id);
  const { figures } = detailedSize(topic);
  const glance = GLANCE[topic.id];
  const rules = !!RULES_OF_PAGE[topic.id];

  return (
    <PageId.Provider value={topic.id}>
    <div className="page topic">
      <ScrollProgress />
      <div className="topic-layout">
        <StarPage.Provider value={topic.id}>
        <article className="topic-main">
          <PageHead back eyebrow={topic.crumb} title={topic.title}
            right={<button className={`icon-btn save ${saved ? 'on' : ''}`} aria-pressed={saved} aria-label={saved ? 'Remove bookmark' : 'Bookmark'} onClick={() => toggleSaved(topic.id)}><Icon name={saved ? 'BookmarkCheck' : 'Bookmark'} size={22} /></button>} />
          {(FLOWS_OF_PAGE[topic.id] ?? []).map((f) => <Link key={f.id} to={`/flow/${f.id}`} className="h4-ai"><Icon name="Scissors" size={18} /><b>Operation flow: {f.title}</b><Icon name="ChevronRight" size={20} /></Link>)}
          {rules ? <RulesView topic={topic} /> : <>
          <PageSwitch id={topic.id} />
          <div className="segmented tmode" role="tablist" aria-label="Reading mode">
            <button role="tab" aria-selected={quick} className={quick ? 'on' : ''} onClick={() => pick('quick')}><Icon name="Zap" size={16} /><span><b>Quick</b><small>One short page</small></span></button>
            <button role="tab" aria-selected={!quick} className={!quick ? 'on' : ''} onClick={() => pick('detailed')}><Icon name="BookOpen" size={16} /><span><b>Detailed</b><small>{parts.length} parts{figures > 0 ? `, ${figures} figures` : ''}</small></span></button>
          </div>

          {quick ? <QuickView topic={topic} /> : (
            <div className="part" ref={top}>
              <PartBar key={topic.id} parts={parts} at={at} go={go} />
              {!find && at > 0 && resume === here && <p className="resume-note"><span>You stopped here last time.</span><button type="button" className="linkbtn" onClick={() => go(0)}>Start from part 1</button></p>}
              <section key={sectionAnchor(part)} id={`s-${sectionAnchor(part)}`} className="part-body">
                <h2><Icon name={SEC_ICON[part.kind] ?? 'FileText'} size={20} /> {sectionTitle(part)}<StarPart page={topic.id} anchor={sectionAnchor(part)} title={sectionTitle(part)} /></h2>
                {part.kind === 'references' ? <References topic={topic} /> : <><TermsBox content={visibleBlocks(part, 'detailed', true)} /><PartView blocks={visibleBlocks(part, 'detailed', true)} /></>}
                {(part.kind === 'complications' || (part.kind === 'guide' && at === parts.length - 2)) && <Mistakes topic={topic} />}
              </section>
              {at === 0 && topic.keyPoints && (
                <details className="kp-fold" open>
                  <summary><Icon name="CircleCheck" size={18} />Key points and numbers<Icon name="ChevronDown" size={18} className="tsec-chev" /></summary>
                  <ul>{[...topic.keyPoints, ...(topic.quickCard?.numbers ?? [])].map((k) => <li key={k}><Fact text={k} /></li>)}</ul>
                </details>
              )}
              {at === 0 && glance && (
                <details className="kp-fold">
                  <summary><Icon name="Layers" size={18} />The whole topic at a glance<Icon name="ChevronDown" size={18} className="tsec-chev" /></summary>
                  <GlanceView g={{ ...glance, blocks: glance.blocks.filter((b) => b.k !== 'stats') }} />
                </details>
              )}
              {at === 0 && <Videos id={topic.id} open />}
              {!last && <button type="button" className="part-next" onClick={() => go(at + 1)}><span><small>Next part</small><b>{sectionTitle(parts[at + 1])}</b></span><Icon name="ArrowRight" size={20} /></button>}
            </div>
          )}

          {quick && <button className="more-link block" onClick={() => { pick('detailed'); window.scrollTo(0, 0); }}>Read the full topic: {parts.length} parts{figures > 0 ? `, ${figures} figures` : ''} <Icon name="ArrowRight" size={14} /></button>}

          {quick && <Videos id={topic.id} />}
          {quick && <MarkDone id={topic.id} />}
          {/* Everything that is not the reading itself waits for the end of the topic. */}
          {!quick && last && (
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
          </>}

          {(rules || quick || last) && <p className="disclaimer">
            Educational reference for clinicians. Recommendations are summarised in our own words from the cited sources; read the source before acting and follow local protocols. <Link to="/sources">Sources &amp; methodology</Link>.
          </p>}
        </article>
        </StarPage.Provider>
      </div>
    </div>
    </PageId.Provider>
  );
}
