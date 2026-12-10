import { CLASSIFICATIONS } from '../content/classifications';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { DEPT_MAP, REF_MAP, TOPIC_MAP, getTopic, neighbours } from '../content';
import type { Block, Section, Topic } from '../content/types';
import { Blocks } from '../components/Blocks';
import { Icon } from '../components/Icon';
import { Sheet, TopicRow, copyText, toast } from '../components/ui';
import { StatusBadge, VerifyCard } from '../components/Verify';
import { usePrefs, type Mode } from '../state/prefs';
import { KEYS, pushRecent, read, useStored, write } from '../lib/storage';
import { award, XP_RULES } from '../lib/xp';
import { countView } from '../lib/profile';
import { NotFound } from './More';

/** Sections visible in a mode. Quick: sections with quick or safety content. Detailed: everything with content. */
export function visibleSections(t: Topic, mode: Mode): Section[] {
  return t.sections.filter((s) => (mode === 'quick' ? (s.quick?.length || s.safety?.length) : (s.detailed?.length || s.quick?.length || s.safety?.length)));
}

export interface Note { text: string; at: number }

export function TopicPage() {
  const { id = '' } = useParams();
  const topic = getTopic(id);
  if (!topic) return <NotFound />;
  return <TopicView key={topic.id} topic={topic} />;
}

function TopicView({ topic }: { topic: Topic }) {
  const [params] = useSearchParams();
  const [prefs, setPrefs] = usePrefs();
  const mode = prefs.mode;
  const [bookmarks, setBookmarks] = useStored<string[]>(KEYS.bookmarks, []);
  const [notes, setNotes] = useStored<Record<string, Note>>(KEYS.notes, {});
  const [contentsOpen, setContentsOpen] = useStored<boolean>(KEYS.contentsOpen, false);
  const [sheet, setSheet] = useState<null | 'contents' | 'note'>(null);
  const [current, setCurrent] = useState<string>('');
  const [showTop, setShowTop] = useState(false);
  const [draft, setDraft] = useState(notes[topic.id]?.text ?? '');
  const modebar = useRef<HTMLDivElement>(null);
  const sections = useMemo(() => visibleSections(topic, mode), [topic, mode]);
  const dept = DEPT_MAP[topic.dept];
  const { prev, next } = neighbours(topic.id);
  const saved = bookmarks.includes(topic.id);
  const hidden = topic.sections.length - sections.length;

  // Recently viewed + jump to requested / last section.
  useEffect(() => {
    pushRecent(KEYS.recentTopics, topic.id);
    countView(topic.id);
    const target = params.get('s') ?? read<Record<string, { section: string }>>(KEYS.position, {})[topic.id]?.section;
    if (target) setTimeout(() => scrollToSection(target, 'auto'), 50);
    else window.scrollTo(0, 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [topic.id]);

  // Track current section, reading progress, and mark as read near the end.
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const line = (modebar.current?.getBoundingClientRect().bottom ?? 120) + 40;
        let cur = sections[0]?.id ?? '';
        for (const s of sections) {
          const el = document.getElementById(`sec-${s.id}`);
          if (el && el.getBoundingClientRect().top <= line) cur = s.id;
        }
        setCurrent(cur);
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const pct = max > 0 ? Math.min(100, Math.round((window.scrollY / max) * 100)) : 100;
        setShowTop(window.scrollY > 900);
        const pos = read<Record<string, { section: string; pct: number }>>(KEYS.position, {});
        if (cur && (pos[topic.id]?.section !== cur || Math.abs((pos[topic.id]?.pct ?? 0) - pct) > 4)) {
          write(KEYS.position, { ...pos, [topic.id]: { section: cur, pct } });
        }
        if (pct >= 85) {
          const readList = read<string[]>(KEYS.read, []);
          if (!readList.includes(topic.id)) write(KEYS.read, [...readList, topic.id]);
          if (award(`read:${topic.id}`, XP_RULES.read)) toast(`+${XP_RULES.read} XP · topic read`);
        }
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf); };
  }, [sections, topic.id]);

  const scrollToSection = (sid: string, behavior: ScrollBehavior = 'smooth') => {
    const el = document.getElementById(`sec-${sid}`);
    if (!el) return;
    if (el instanceof HTMLDetailsElement) el.open = true;
    el.scrollIntoView({ behavior, block: 'start' });
  };

  /** Switch mode without losing the reading position: keep the current section in view. */
  const switchMode = (m: Mode) => {
    if (m === mode) return;
    const anchor = current;
    setPrefs({ mode: m });
    requestAnimationFrame(() => requestAnimationFrame(() => {
      const ok = visibleSections(topic, m).some((s) => s.id === anchor);
      if (anchor && ok) scrollToSection(anchor, 'auto');
    }));
  };

  const toggleBookmark = () => {
    setBookmarks(saved ? bookmarks.filter((b) => b !== topic.id) : [topic.id, ...bookmarks]);
    toast(saved ? 'Bookmark removed' : 'Bookmarked — available offline');
  };

  const saveNote = () => {
    const n = { ...notes };
    if (draft.trim()) n[topic.id] = { text: draft.trim(), at: Date.now() };
    else delete n[topic.id];
    setNotes(n);
    setSheet(null);
    toast(draft.trim() ? 'Note saved on this device' : 'Note deleted');
  };

  const share = async () => {
    const url = window.location.href.split('?')[0];
    if (navigator.share) { try { await navigator.share({ title: topic.title, url }); } catch { /* cancelled */ } }
    else copyText(url);
  };

  const contents = (
    <nav className="toc" aria-label="Contents">
      {sections.map((s, i) => (
        <a key={s.id} href={`#sec-${s.id}`} className={current === s.id ? 'on' : ''} onClick={(e) => { e.preventDefault(); setSheet(null); scrollToSection(s.id); }}>
          <span className="toc-n">{i + 1}</span>{s.title}
        </a>
      ))}
    </nav>
  );

  return (
    <div className="topic-layout">
      <aside className="toc-side"><div className="card pad"><div className="tiny muted" style={{ fontWeight: 800, letterSpacing: '0.06em', padding: '0 12px 6px' }}>CONTENTS</div>{contents}</div></aside>
      <article className="stack" style={{ minWidth: 0 }}>
        <div className="card topic-head">
          <div className="crumbs"><Link to="/library">Library</Link> › <Link to={`/dept/${dept.id}`}>{dept.title}</Link></div>
          <h1>{topic.title}</h1>
          <p className="muted" style={{ margin: '6px 0 0' }}>{topic.summary}</p>
          <div className="meta">
            {topic.emergency && <span className="badge red"><Icon name="Siren" size={13} /> Emergency</span>}
            <StatusBadge topic={topic} />
            <span className="badge phase">Updated {topic.review.updated}</span>
          </div>
          <div className="row no-print" style={{ marginTop: 12, flexWrap: 'wrap', gap: 8 }}>
            <button className="btn" onClick={toggleBookmark} aria-pressed={saved}><Icon name={saved ? 'BookmarkCheck' : 'Bookmark'} size={17} /> {saved ? 'Saved' : 'Bookmark'}</button>
            <button className="btn" onClick={() => { setDraft(notes[topic.id]?.text ?? ''); setSheet('note'); }}><Icon name="StickyNote" size={17} /> {notes[topic.id] ? 'Edit note' : 'Note'}</button>
            <button className="btn" onClick={share}><Icon name="Share2" size={17} /> Share</button>
            <button className="btn" onClick={() => window.print()}><Icon name="Printer" size={17} /> Print</button>
          </div>
          {notes[topic.id] && <div className="callout pearl" style={{ marginTop: 10 }}><Icon name="StickyNote" /><div><b>Your note. </b>{notes[topic.id].text}</div></div>}
        </div>

        <div className="modebar no-print" ref={modebar}>
          <div className="seg" role="tablist" aria-label="Reading mode">
            <button role="tab" aria-selected={mode === 'quick'} className={mode === 'quick' ? 'on' : ''} onClick={() => switchMode('quick')}>⚡ Quick</button>
            <button role="tab" aria-selected={mode === 'detailed'} className={mode === 'detailed' ? 'on' : ''} onClick={() => switchMode('detailed')}>📖 Detailed</button>
          </div>
          <span style={{ flex: 1 }} />
          <button className="btn" style={{ minHeight: 40 }} onClick={() => setSheet('contents')} aria-label="Contents"><Icon name="ListTree" size={17} /> <span className="small">{sections.find((s) => s.id === current)?.title ?? 'Contents'}</span></button>
        </div>

        <details className="card toc-inline" open={contentsOpen} onToggle={(e) => setContentsOpen((e.target as HTMLDetailsElement).open)}>
          <summary className="pad" style={{ cursor: 'pointer', fontWeight: 800 }}>Contents · {sections.length} sections</summary>
          <div style={{ padding: '0 8px 10px' }}>{contents}</div>
        </details>

        <p className="tiny muted" style={{ margin: '-4px 2px 0' }}>
          {mode === 'quick' ? 'Quick Mode: what to do — on-duty essentials. Safety warnings always stay visible.' : 'Detailed Mode: why and how — concepts, reasoning and evidence.'}
          {hidden > 0 && ` ${hidden} section${hidden > 1 ? 's' : ''} available in ${mode === 'quick' ? 'Detailed' : 'Quick'} Mode.`}
        </p>

        <KeyPoints topic={topic} />

        {sections.map((s, i) => <SectionView key={`${s.id}-${mode}`} s={s} n={i + 1} mode={mode} topicId={topic.id} skip={i === 0 ? keyBlock(topic) : undefined} />)}

        <VerifyCard topic={topic} />

        <section className="card pad">
          <h2 style={{ marginBottom: 8 }}>References</h2>
          <ol className="small">
            {topic.references.map((r) => {
              const ref = REF_MAP[r];
              return ref ? <li key={r}>{ref.citation} <span className="muted">({ref.version})</span>{ref.url && <> · <a href={ref.url} target="_blank" rel="noreferrer">source <Icon name="ExternalLink" size={12} /></a></>}</li> : null;
            })}
          </ol>
          <div className="callout warn" style={{ marginTop: 8 }}>
            <Icon name="Info" />
            <div className="small">
              <b>Review status: {topic.review.status === 'draft' ? 'Draft — awaiting consultant review' : `Reviewed by ${topic.review.reviewer} on ${topic.review.reviewedOn}`}.</b> Last updated {topic.review.updated}.
              {topic.review.checkpoints?.length ? <><br />Reviewer to check:<ul>{topic.review.checkpoints.map((c) => <li key={c}>{c}</li>)}</ul></> : null}
              Educational content, not a patient-specific order. Follow consultant judgement and institutional protocols.
            </div>
          </div>
        </section>

        {CLASSIFICATIONS.some((c) => c.topic === topic.id) && (
          <section>
            <h2 style={{ margin: '8px 2px 10px' }}>Classifications</h2>
            <div className="chips" style={{ flexWrap: 'wrap' }}>
              {CLASSIFICATIONS.filter((c) => c.topic === topic.id).map((c) => <Link key={c.id} className="chip" to={`/classifications?c=${c.id}`}>{c.name}</Link>)}
            </div>
          </section>
        )}

        {topic.related?.length ? (
          <section>
            <h2 style={{ margin: '8px 2px 10px' }}>Related topics</h2>
            <div className="card list">{topic.related.map((r) => TOPIC_MAP[r] && <TopicRow key={r} topic={TOPIC_MAP[r]} />)}</div>
          </section>
        ) : null}

        <div className="row no-print" style={{ justifyContent: 'space-between' }}>
          {prev ? <Link className="btn" to={`/topic/${prev.id}`}><Icon name="ChevronLeft" size={16} /> {prev.title}</Link> : <span />}
          {next ? <Link className="btn" to={`/topic/${next.id}`}>{next.title} <Icon name="ChevronRight" size={16} /></Link> : <span />}
        </div>
      </article>

      {showTop && <button className="fab-top no-print" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top"><Icon name="ArrowUp" /></button>}

      {sheet === 'contents' && <Sheet title="Contents" onClose={() => setSheet(null)}>{contents}</Sheet>}
      {sheet === 'note' && (
        <Sheet title={`Note · ${topic.title}`} onClose={() => setSheet(null)}>
          <p className="small muted">Stored only on this device. Do not record patient-identifiable information.</p>
          <textarea className="note" value={draft} onChange={(e) => setDraft(e.target.value)} autoFocus placeholder="Your personal note…" />
          <div className="row" style={{ marginTop: 10, justifyContent: 'flex-end' }}>
            {notes[topic.id] && <button className="btn ghost" onClick={() => setDraft('')}><Icon name="Trash2" size={16} /> Clear</button>}
            <button className="btn primary" onClick={saveNote}>Save note</button>
          </div>
        </Sheet>
      )}
    </div>
  );
}

/** Quick mode shows the practical blocks (steps, tables, checklists, flows, pearls, warnings) and trims long prose and long
 *  bullet lists. Nothing is lost: Detailed mode shows every block. Returns the trimmed blocks and whether anything was hidden. */
export function compactQuick(blocks: Block[]): { blocks: Block[]; hidden: number } {
  let hidden = 0;
  const out: Block[] = [];
  for (const b of blocks) {
    if (b.t === 'p' && (b.text.length > 170 || /^Source/i.test(b.text))) { if (!/^Source/i.test(b.text)) hidden++; continue; }
    if (b.t === 'list' && b.items.length > 5) { out.push({ ...b, items: b.items.slice(0, 5) }); hidden += b.items.length - 5; continue; }
    if (b.t === 'list' && b.items.some((i) => i.length > 260)) { out.push({ ...b, items: b.items.filter((i) => i.length <= 260) }); hidden += b.items.filter((i) => i.length > 260).length; continue; }
    out.push(b);
  }
  const any = out.some((b) => !(b.t === 'list' && b.items.length === 0));
  if (!any && blocks.length) return { blocks: [blocks[0]], hidden: Math.max(0, hidden - 1) };
  return { blocks: out.filter((b) => !(b.t === 'list' && b.items.length === 0)), hidden };
}

/** Tint of a section by what it is: assess, classify, manage, after, trouble. */
const TONE: Partial<Record<Section['kind'], string>> = {
  overview: 'sky', assessment: 'sky', investigations: 'sky', anatomy: 'sky', concepts: 'sky',
  classification: 'violet', management: 'teal', surgical: 'teal', pathway: 'teal', checklist: 'teal',
  rehab: 'violet', complications: 'amber', mistakes: 'amber', takeaways: 'navy', detail: 'navy'
};

/** Numbered "Key points" box at the top: first list or steps of the opening section. */
/** The list that feeds the Key points box (shown there instead of in the first section). */
function keyBlock(topic: Topic): Block | undefined {
  const first = topic.sections[0];
  if (!first || ((first.quick?.length ?? 0) < 2 && !first.detailed?.length && !first.safety?.length)) return undefined;
  const b = (first.quick ?? []).find((x) => (x.t === 'list' && x.items.length >= 2 && x.items.length <= 6) || (x.t === 'steps' && x.items.length >= 2 && x.items.length <= 6));
  return b;
}

function KeyPoints({ topic }: { topic: Topic }) {
  const b = keyBlock(topic);
  if (!b) return null;
  const items = b.t === 'list' ? b.items : b.t === 'steps' ? b.items.map((x) => x.title + (x.text ? ': ' + x.text : '')) : [];
  return (
    <section className="keybox" aria-label="Key points">
      <h2><Icon name="CheckCircle2" size={19} /> Key points</h2>
      <ol>{items.map((x, i) => <li key={i}><span className="kn">{i + 1}</span><span>{x}</span></li>)}</ol>
    </section>
  );
}

function SectionView({ s, n, mode, topicId, skip }: { s: Section; n: number; mode: Mode; topicId: string; skip?: Block }) {
  const [prefs] = usePrefs();
  const quick = (s.quick ?? []).filter((b) => b !== skip);
  const detailed = s.detailed ?? [];
  const safety = s.safety ?? [];
  return (
    <details className={`card sec tone-${TONE[s.kind] ?? 'navy'}`} id={`sec-${s.id}`} open>
      <summary><span className="sec-n">{n}</span><h2>{s.title}</h2><Icon name="ChevronRight" className="chev" /></summary>
      <div className="sec-body">
        {safety.length > 0 && <Blocks blocks={safety} topicId={`${topicId}:${s.id}:s`} />}
        {mode === 'quick' && (() => {
          const c = compactQuick(quick);
          return (
            <>
              <Blocks blocks={c.blocks} topicId={`${topicId}:${s.id}:q`} />
              {c.hidden > 0 && <p className="muted" style={{ fontSize: 13, margin: '6px 0 0' }}>More in Detailed mode.</p>}
            </>
          );
        })()}
        {mode === 'detailed' && (
          detailed.length ? (
            <>
              {quick.length > 0 && (
                <details className="card pad" style={{ background: 'var(--surface-2)' }}>
                  <summary style={{ cursor: 'pointer', fontWeight: 700 }}>⚡ Quick summary of this section</summary>
                  <div className="stack" style={{ marginTop: 10 }}><Blocks blocks={quick} topicId={`${topicId}:${s.id}:q`} /></div>
                </details>
              )}
              <Blocks blocks={detailed} topicId={`${topicId}:${s.id}:d`} />
            </>
          ) : <Blocks blocks={quick} topicId={`${topicId}:${s.id}:q`} />
        )}
        {s.refs?.length && prefs.refs === 'show' ? <div className="sec-refs">Sources: {s.refs.map((r) => REF_MAP[r]?.citation.split('.')[0] + (REF_MAP[r] ? ` (${REF_MAP[r].version})` : '')).join('; ')}</div> : null}
      </div>
    </details>
  );
}
