import { useEffect, useId, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { CURRICULUM, GROUPS, isLive, PLACE_BY_ID, PLACE_OF_PAGE, PLACES, searchCurriculum, topicLink, topicsOf, type CurriculumSection, type CurriculumTopic, type NavHit } from '../content/curriculum';
import { tallyText, useProgress, type Status } from '../lib/progress';
import { read, useStored, write } from '../lib/storage';
import { useStore } from '../lib/store';
import { Icon } from './Icon';
import { Ring } from './ProgressRing';

const OPEN = 'nav.open';
const LAST = 'nav.last';
const GRP = 'nav.group';
const WORD: Record<Status, string> = { none: 'not started', started: 'in progress', done: 'completed' };

/** Remember the topic being read, and open its section and category in the menu. */
export function trackNav(page: string) {
  const p = PLACE_OF_PAGE[page];
  if (!p || read<string>(LAST, '') === p.topic.id) return;
  write(LAST, p.topic.id);
  write(OPEN, [p.section.id, p.category.id]);
}

export function StatusDot({ status }: { status: Status }) {
  return <span className={`cn-dot ${status}`} aria-hidden>{status === 'done' && <Icon name="Check" size={11} strokeWidth={3.5} />}</span>;
}

/** The master curriculum as a three-level accordion. The same component fills the phone drawer and the desktop sidebar. */
export function CurriculumNav({ here, onPick, lead }: { here?: string; onPick: () => void; lead?: ReactNode }) {
  const uid = useId();
  const [q, setQ] = useState('');
  const [open, setOpen] = useStored<string[]>(OPEN, []);
  const [last] = useStored<string>(LAST, '');
  // Only the main headings show at first; one heading opens at a time.
  const [grp, setGrp] = useStored<string>(GRP, '');
  const saved = useStore((s) => s.saved);
  const { status, tally } = useProgress();
  const active = (here && PLACE_OF_PAGE[here]?.topic.id) || last;
  useEffect(() => { if (here) setQ(''); }, [here]);
  // One section open at a time, and one category open inside it: keeps the menu short.
  const flip = (id: string) => setOpen((o) => {
    if (o.includes(id)) return o.filter((x) => x !== id);
    const sec = CURRICULUM.find((x) => x.id === id);
    if (sec) return [id, ...o.filter((x) => sec.categories.some((k) => k.id === x))];
    const parent = CURRICULUM.find((c) => c.categories.some((k) => k.id === id))!;
    return [...o.filter((x) => !parent.categories.some((k) => k.id === x)), id];
  });
  const reveal = (sec: string, cat?: string) => { setOpen(cat ? [sec, cat] : [sec]); setGrp(CURRICULUM.find((x) => x.id === sec)?.group ?? ''); setQ(''); };

  const topicRow = (t: CurriculumTopic, sub?: string) => {
    const body = <><span className="cn-num">{PLACE_BY_ID[t.id].n}</span><span className="cn-t">{t.title}{sub && <small>{sub}</small>}</span></>;
    // Not written yet: shown so that the whole plan is visible, but not a link.
    if (!isLive(t)) return <span className="cn-topic off" aria-disabled="true">{body}<span className="sr-only"> (not written yet)</span></span>;
    const s = status(t);
    const on = t.id === active;
    return (
      <Link to={topicLink(t)} className={`cn-topic${on ? ' on' : ''}`} aria-current={on && here ? 'page' : undefined} onClick={onPick}>
        {body}<span className="sr-only"> ({WORD[s]})</span>
        {t.pages!.some((p) => saved.includes(p)) && <Icon name="Bookmark" size={14} className="cn-bm" />}
        <StatusDot status={s} />
      </Link>
    );
  };

  const rulesRow = (s: CurriculumSection) => s.rules && (
    <Link to={`/topic/${s.rules.page}`} className={`cn-topic cn-rules${here === s.rules.page ? ' on' : ''}`} aria-current={here === s.rules.page ? 'page' : undefined} onClick={onPick}>
      <Icon name="Star" size={15} /><span className="cn-t">{s.rules.title}</span>
    </Link>
  );

  const hitRow = (h: NavHit) => {
    if (h.kind === 'topic') return topicRow(h.place.topic, `${h.place.section.title} · ${h.place.category.title}`);
    if (h.kind === 'lesson') return <Link to={h.to} className="cn-topic" onClick={onPick}><Icon name="FileText" size={15} className="muted" /><span className="cn-t">{h.title}<small>{h.place.topic.title}</small></span></Link>;
    if (h.kind === 'rules') return rulesRow(h.section);
    return (
      <button type="button" className="cn-topic" onClick={() => reveal(h.section.id, h.kind === 'category' ? h.category.id : undefined)}>
        <Icon name="ListTree" size={15} className="muted" /><span className="cn-t">{h.kind === 'section' ? h.section.title : h.category.title}<small>{h.kind === 'section' ? 'Section' : h.section.title}</small></span>
      </button>
    );
  };

  const hits = q.trim() ? searchCurriculum(q) : [];
  return (
    <div className="cn">
      <div className="cn-search">
        <Icon name="Search" size={17} className="muted" />
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search any topic…" aria-label="Search the curriculum" autoComplete="off" enterKeyHint="search" />
        {q && <button type="button" onClick={() => setQ('')} aria-label="Clear search"><Icon name="X" size={16} /></button>}
      </div>
      {q.trim() ? (
        <div aria-live="polite">
          {hits.length ? <ul className="cn-hits">{hits.map((h, i) => <li key={i}>{hitRow(h)}</li>)}</ul> : <p className="cn-none">No topic or lesson matches “{q.trim()}”.</p>}
        </div>
      ) : (
        <>
          {lead}
          <div className="cn-head">
            <span>{tallyText(tally(PLACES.map((p) => p.topic)))} done</span>
            <button type="button" onClick={() => { setOpen([]); setGrp(''); }}>Collapse all</button>
          </div>
          <ul className="cn-l1 cn-groups">
            {GROUPS.map((g) => {
              const secs = CURRICULUM.filter((x) => x.group === g.id);
              if (!secs.length) return null;
              const go = grp === g.id;
              const gt = tally(secs.flatMap(topicsOf));
              const here2 = PLACE_BY_ID[active]?.section.group === g.id;
              return (
                <li key={g.id}>
                  <button type="button" className={`cn-grp${here2 ? ' now' : ''}`} aria-expanded={go} aria-controls={`${uid}-g-${g.id}`} onClick={() => setGrp(go ? '' : g.id)}>
                    <Icon name={g.icon} size={18} /><span className="cn-t">{g.title}</span><span className="cn-n">{tallyText(gt)}</span><Ring t={gt} size={22} />
                    <Icon name="ChevronRight" size={16} className="cn-chev" />
                  </button>
                  <ul className="cn-l1 cn-secs" id={`${uid}-g-${g.id}`} hidden={!go}>
                    {go && secs.map((s) => {
                      const so = open.includes(s.id);
                      const now = PLACE_BY_ID[active]?.section.id === s.id;
                      return (
                <li key={s.id}>
                  <button type="button" className={`cn-sec${now ? ' now' : ''}`} aria-expanded={so} aria-controls={`${uid}-${s.id}`} onClick={() => flip(s.id)}>
                    <span className="cn-no">{s.no}</span><span className="cn-t">{s.title}</span><span className="cn-n">{tallyText(tally(topicsOf(s)))}</span><Ring t={tally(topicsOf(s))} size={22} />
                    <Icon name="ChevronRight" size={16} className="cn-chev" />
                  </button>
                  <ul className="cn-l2" id={`${uid}-${s.id}`} hidden={!so}>
                    {so && s.rules && <li>{rulesRow(s)}</li>}
                    {so && s.categories.map((c, i) => {
                      const co = open.includes(c.id);
                      return (
                        <li key={c.id}>
                          <button type="button" className="cn-cat" aria-expanded={co} aria-controls={`${uid}-${c.id}`} onClick={() => flip(c.id)}>
                            <span className="cn-t">{String.fromCharCode(65 + i)}. {c.title}</span><span className="cn-n">{tallyText(tally(c.topics))}</span><Ring t={tally(c.topics)} size={20} />
                            <Icon name="ChevronRight" size={15} className="cn-chev" />
                          </button>
                          <ul className="cn-l3" id={`${uid}-${c.id}`} hidden={!co}>{co && c.topics.map((t) => <li key={t.id}>{topicRow(t)}</li>)}</ul>
                        </li>
                      );
                    })}
                  </ul>
                </li>
                      );
                    })}
                  </ul>
                </li>
              );
            })}
          </ul>
        </>
      )}
    </div>
  );
}
