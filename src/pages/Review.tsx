import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FULL_TOPICS, REF_MAP } from '../content';
import { EXAMS } from '../content/exams';
import { CALCULATORS } from '../content/calculators';
import { INJURIES } from '../content/immobilisation';
import { Icon } from '../components/Icon';
import { PageHead, SectionTitle } from '../components/ui';

const KEY = 'ocv.reviewChecks';
type Checks = Record<string, boolean>;
const load = (): Checks => { try { return JSON.parse(localStorage.getItem(KEY) ?? '{}'); } catch { return {}; } };

interface Item { id: string; title: string; to: string; kind: string; sources: string[]; flags: string[] }

const TOPIC_ITEMS: Item[] = FULL_TOPICS.map((t) => ({
  id: `t:${t.id}`, title: t.title, to: `/topic/${t.id}`, kind: t.format === 'guide' ? 'Guide' : 'Topic',
  sources: (t.refs ?? []).map((r) => REF_MAP[r]?.short ?? r), flags: t.verify ?? []
}));
const EXAM_ITEMS: Item[] = EXAMS.map((e) => ({
  id: `x:${e.id}`, title: e.title, to: `/exam/${e.id}`, kind: 'Exam guide',
  sources: e.refs.map((r) => REF_MAP[r]?.short ?? r), flags: [...e.verify, ...e.gaps.map((g) => `Not yet sourced: ${g}`)]
}));
const FINDER_ITEMS: Item[] = [
  { id: 'f:general', title: 'Splint, cast or brace finder (all entries)', to: '/finder', kind: 'Tool', sources: ['McRae 4e', 'Apley 10e', 'BOAST', 'NICE NG38', 'AAOS'], flags: [
    'Slab sizes, plaster layers, positions and times follow McRae 4e ch. 4, 9, 10, 12, 13, 19 and 20; confirm against local plaster room practice.',
    'Functional brace, hinged knee brace, extension splint and Bennett’s cast: McRae names them but gives no fitting steps, so the finder says to follow the product instructions.',
    'Foot injuries have one line from McRae Table 4.1 only; a fuller foot module is still to come.'
  ] },
  ...INJURIES.filter((i) => i.flags?.length).map((i) => ({ id: `f:${i.id}`, title: `Finder: ${i.name}`, to: `/finder/${i.id}`, kind: 'Tool', sources: i.refs.map((r) => REF_MAP[r]?.short ?? r), flags: i.flags ?? [] }))
];
const TOOL_ITEMS: Item[] = CALCULATORS.map((c) => ({
  id: `c:${c.id}`, title: c.title, to: `/tools/${c.id}`, kind: 'Tool',
  sources: c.refs.map((r) => REF_MAP[r]?.short ?? r), flags: c.check ?? []
}));

/**
 * ☰ → Review checklist: for every full topic and tool, the sources it rests on and the
 * points a consultant should check first. Ticks are stored on this device only.
 */
export function ReviewPage() {
  const [checks, setChecks] = useState<Checks>(load);
  const [open, setOpen] = useState<string | null>(null);
  const toggle = (k: string) => {
    const next = { ...checks, [k]: !checks[k] };
    setChecks(next);
    localStorage.setItem(KEY, JSON.stringify(next));
  };
  const all = [...TOPIC_ITEMS, ...EXAM_ITEMS, ...FINDER_ITEMS, ...TOOL_ITEMS];
  const done = all.filter((i) => checks[i.id]).length;

  const render = (i: Item) => {
    const flagsDone = i.flags.filter((_, n) => checks[`${i.id}:${n}`]).length;
    return (
      <div key={i.id} className="card pad stack review-item" style={{ gap: 8 }}>
        <div className="row" style={{ gap: 10, alignItems: 'flex-start' }}>
          <input type="checkbox" className="review-box" checked={!!checks[i.id]} onChange={() => toggle(i.id)} aria-label={`Mark ${i.title} as checked`} />
          <span className="grow">
            <Link to={i.to}><b>{i.title}</b></Link>
            <span className="small muted" style={{ display: 'block' }}>
              {i.kind} · {i.flags.length ? `${flagsDone}/${i.flags.length} points checked` : 'Check against the cited sources'}
            </span>
          </span>
          <button className="icon-btn" onClick={() => setOpen(open === i.id ? null : i.id)} aria-expanded={open === i.id} aria-label="Show details">
            <Icon name={open === i.id ? 'X' : 'ChevronRight'} size={18} />
          </button>
        </div>
        {open === i.id && (
          <div className="stack" style={{ gap: 6 }}>
            <p className="small" style={{ margin: 0 }}><b>Sourced from:</b> {i.sources.join(' · ')}</p>
            {i.flags.length > 0 && <p className="small" style={{ margin: 0 }}><b>Check these first:</b></p>}
            {i.flags.map((f, n) => (
              <label key={n} className="row small" style={{ gap: 8, alignItems: 'flex-start' }}>
                <input type="checkbox" checked={!!checks[`${i.id}:${n}`]} onChange={() => toggle(`${i.id}:${n}`)} />
                <span>{f}</span>
              </label>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="page stack">
      <PageHead back title="Review checklist" />
      <p className="muted" style={{ margin: 0 }}>
        Everything in the app rests on the sources listed here. The flagged points are standard teaching or textbook detail rather than a guideline statement, so check them first. Ticks stay on this phone.
      </p>
      <span className="badge ok" style={{ alignSelf: 'flex-start' }}>{done}/{all.length} checked</span>
      <SectionTitle>Topics and guides ({TOPIC_ITEMS.length})</SectionTitle>
      {TOPIC_ITEMS.map(render)}
      <SectionTitle>Splint and cast finder ({FINDER_ITEMS.length})</SectionTitle>
      {FINDER_ITEMS.map(render)}
      <SectionTitle>Calculators and scores ({TOOL_ITEMS.length})</SectionTitle>
      {TOOL_ITEMS.map(render)}
    </div>
  );
}
