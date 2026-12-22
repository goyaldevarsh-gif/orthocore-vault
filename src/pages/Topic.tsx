import { useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { GUIDELINES, REF_MAP, sectionTitle, sectionAnchor, TOPIC_MAP, CATEGORY_MAP } from '../content';
import type { Topic } from '../content';
import { BlockView } from '../components/Blocks';
import { Icon } from '../components/Icon';
import { PageHead } from '../components/ui';
import { detailedSize, hasDetailedContent, quickPage, sectionHasMore, visibleBlocks } from '../content/mode';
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
import { Mistakes, TopicNav } from '../components/TopicExtras';
import { GLANCE } from '../content/visuals';


const SEC_ICON: Record<string, string> = {
  fundamentals: 'Bone', evaluation: 'Stethoscope', imaging: 'ScanLine', classification: 'ListTree', decision: 'Route',
  surgical: 'Scale', postop: 'ClipboardCheck', rehab: 'Dumbbell', complications: 'TriangleAlert', guidelines: 'ShieldCheck', references: 'Library', guide: 'Layers'
};
const num = (i: number) => String(i + 1).padStart(2, '0');

/** Jump to a section, and hold it there while the figures above it load and push it down. Stops as soon as the reader touches the page. */
function scrollToSection(kind: string) {
  const el = document.getElementById(`s-${kind}`);
  if (!el) return;
  const go = () => el.scrollIntoView({ behavior: 'instant', block: 'start' });
  go();
  const ro = new ResizeObserver(go);
  ro.observe(document.body);
  const stop = () => { ro.disconnect(); ['touchstart', 'wheel', 'keydown', 'pointerdown'].forEach((e) => window.removeEventListener(e, stop)); };
  ['touchstart', 'wheel', 'keydown', 'pointerdown'].forEach((e) => window.addEventListener(e, stop, { passive: true }));
  setTimeout(stop, 2500);
}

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

export function TopicPage() {
  const { id = '' } = useParams();
  const topic = TOPIC_MAP[id];
  const stored = useStore((s) => s.mode);
  const saved = useStore((s) => s.saved.includes(id));
  const [params, setParams] = useSearchParams();
  const jump = params.get('s');
  // The one-page Quick view has no sections, so a link to a section opens in Detailed.
  const mode = jump && topic?.quickCard ? 'detailed' : stored;
  const pick = (m: 'quick' | 'detailed') => { setMode(m); if (jump) setParams({}, { replace: true }); };
  const [closed, setClosed] = useState<string[]>([]);
  const [seen, setSeen] = useState<string[]>([]);
  useEffect(() => { setSeen([]); }, [id]);
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { const a = e.target.id.replace(/^s-/, ''); setSeen((x) => (x.includes(a) ? x : [...x, a])); }
    }), { threshold: 0.25 });
    document.querySelectorAll('.tsection').forEach((el) => io.observe(el));
    return () => io.disconnect();
  });
  useEffect(() => { if (topic) markViewed(topic.id); }, [topic]);
  // Everything starts open in both modes: a closed Detailed page looked shorter than Quick.
  useEffect(() => { setClosed([]); }, [topic, mode]);
  useEffect(() => {
    if (!jump) return;
    setClosed((c) => c.filter((a) => a !== jump));
    setTimeout(() => scrollToSection(jump), 80);
  }, [jump]);
  if (!topic) return <NotFound />;
  const openAndGo = (a: string) => { setClosed((c) => c.filter((x) => x !== a)); setTimeout(() => scrollToSection(a), 60); };
  const toggle = (a: string) => setClosed((c) => (c.includes(a) ? c.filter((x) => x !== a) : [...c, a]));
  if (topic.status === 'stub') return <StubTopic topic={topic} />;
  const sections = topic.sections ?? [];
  const related = relatedLinks(topic.id);
  const hasDetailed = hasDetailedContent(topic);
  const card = !!topic.quickCard;
  const onePage = mode === 'quick' && card;
  const size = detailedSize(topic);
  const shown = sections.filter((s) => s.kind === 'references' || mode === 'detailed' || visibleBlocks(s, 'quick', card).length > 0);

  return (
    <div className="page topic">
      <ScrollProgress />
      <div className="topic-layout">
        <article className="topic-main">
          <PageHead back eyebrow={topic.crumb} title={topic.title}
            right={<button className={`icon-btn save ${saved ? 'on' : ''}`} aria-pressed={saved} aria-label={saved ? 'Remove bookmark' : 'Bookmark'} onClick={() => toggleSaved(topic.id)}><Icon name={saved ? 'BookmarkCheck' : 'Bookmark'} size={22} /></button>} />
          <div className="badges">
            <StatusBadge topic={topic} />
            {topic.badges?.map((b) => <span key={b} className="pill teal">{b}</span>)}
            <Link to={`/c/${topic.category}`} className="pill">{CATEGORY_MAP[topic.category].title}</Link>
            {topic.updated && <span className="pill">Updated {topic.updated}</span>}
          </div>

          {hasDetailed && <div className="mode">
            <div className="mode-label">Choose your reading mode</div>
            <div className="segmented" role="tablist">
              <button role="tab" aria-selected={mode === 'quick'} className={mode === 'quick' ? 'on' : ''} onClick={() => pick('quick')}>
                <Icon name="Zap" size={16} /><span><b>Quick</b><small>{card ? 'Short, act now' : 'Rapid clinical reference'}</small></span>
              </button>
              <button role="tab" aria-selected={mode === 'detailed'} className={mode === 'detailed' ? 'on' : ''} onClick={() => pick('detailed')}>
                <Icon name="BookOpen" size={16} /><span><b>Detailed</b><small>{size.sections} sections{size.figures > 0 ? `, ${size.figures} figures` : ''}</small></span>
              </button>
            </div>
          </div>}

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

          {onePage && <QuickView topic={topic} />}

          {!card && GLANCE[topic.id] && <GlanceView g={GLANCE[topic.id]} />}
          {!card && <Stories topic={topic} />}

          {topic.keyPoints && !onePage && (
            <div className="keypoints">
              <div className="kp-title"><Icon name="CircleCheck" size={16} /> Key points</div>
              <ul>{topic.keyPoints.map((k) => <li key={k}><Fact text={k} /></li>)}</ul>
              {topic.quickCard && topic.quickCard.numbers.length > 0 && (
                <>
                  <div className="kp-title kp-2"><Icon name="Gauge" size={16} /> Key numbers</div>
                  <ul>{topic.quickCard.numbers.map((k) => <li key={k}><Fact text={k} /></li>)}</ul>
                </>
              )}
            </div>
          )}

          <ReadBar title={topic.title} />

          {!onePage && <nav className="toc toc-inline" aria-label="Topic navigation">
            <div className="toc-title"><span>Topic navigation · {Math.min(seen.length, shown.length)}/{shown.length} read</span>
              <button type="button" className="toc-all" onClick={() => setClosed(closed.length ? [] : shown.map(sectionAnchor))}>{closed.length ? 'Open all' : 'Close all'}</button>
            </div>
            {shown.map((s, i) => (
              <button key={sectionAnchor(s)} onClick={() => openAndGo(sectionAnchor(s))}><span className={`toc-num${seen.includes(sectionAnchor(s)) ? ' seen' : ''}`}>{seen.includes(sectionAnchor(s)) ? <Icon name="Check" size={13} strokeWidth={3} /> : num(i)}</span>{sectionTitle(s)}<Icon name="ChevronRight" size={16} className="chev" /></button>
            ))}
          </nav>}

          {!onePage && shown.map((s, i) => (
            <section key={sectionAnchor(s)} id={`s-${sectionAnchor(s)}`} className={`tsection${closed.includes(sectionAnchor(s)) ? ' shut' : ''}`}>
              <h2>
                <button type="button" className="tsec-toggle" aria-expanded={!closed.includes(sectionAnchor(s))} aria-controls={`b-${sectionAnchor(s)}`} onClick={() => toggle(sectionAnchor(s))}>
                  <span className="toc-num">{num(i)}</span><Icon name={SEC_ICON[s.kind] ?? 'FileText'} size={18} className="tsec-ico" /><span className="grow">{sectionTitle(s)}</span>
                  <Icon name="ChevronDown" size={18} className="tsec-chev" />
                </button>
              </h2>
              {!closed.includes(sectionAnchor(s)) && (
                <div className="tsec-body" id={`b-${sectionAnchor(s)}`}>
                  {s.kind === 'references'
                    ? <References topic={topic} />
                    : visibleBlocks(s, mode, card).map((b, j) => <BlockView key={j} b={b} />)}
                  {mode === 'quick' && !card && sectionHasMore(s) && (
                    <button className="more-link" onClick={() => setMode('detailed')}>More in Detailed mode <Icon name="ArrowRight" size={14} /></button>
                  )}
                </div>
              )}
            </section>
          ))}

          {mode === 'quick' && hasDetailed && (
            <button className="more-link block" onClick={() => { pick('detailed'); window.scrollTo(0, 0); }}>Read the full topic: {size.sections} sections{size.figures > 0 ? `, ${size.figures} figures` : ''} <Icon name="ArrowRight" size={14} /></button>
          )}

          <TopicNav id={topic.id} />

          <DailyFinish topicId={topic.id} />

          <VerifyCard topic={topic} />

          <p className="disclaimer">
            Educational reference for clinicians. Recommendations are summarised in our own words from the cited sources; read the source before acting and follow local protocols and senior advice. <Link to="/sources">Sources &amp; methodology</Link>.
          </p>
        </article>

        {!onePage && <aside className="toc toc-rail" aria-label="On this page">
          <div className="toc-title">On this page</div>
          {shown.map((s, i) => (
            <button key={sectionAnchor(s)} onClick={() => openAndGo(sectionAnchor(s))}><span className="toc-num">{num(i)}</span>{sectionTitle(s)}</button>
          ))}
        </aside>}
      </div>
    </div>
  );
}
