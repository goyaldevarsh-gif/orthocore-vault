import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FULL_TOPICS, REF_MAP } from '../content';
import { LIVE_CALCULATORS as CALCULATORS } from '../content/calculators';
import { CLASSIFICATIONS } from '../content/classifications';
import { CHECKLISTS } from '../content/checklists';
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
const TOOL_ITEMS: Item[] = [
  ...CALCULATORS.map((c) => ({
    id: `c:${c.id}`, title: c.title, to: `/tools/${c.id}`, kind: 'Tool',
    sources: c.refs.map((r) => REF_MAP[r]?.short ?? r), flags: c.check ?? []
  })),
  ...CHECKLISTS.map((c) => ({
    id: `l:${c.id}`, title: c.title, to: `/checklists/${c.id}`, kind: 'Checklist',
    sources: c.refs.map((r) => REF_MAP[r]?.short ?? r), flags: c.check ?? []
  })),
  ...CLASSIFICATIONS.map((c) => ({
    id: `k:${c.id}`, title: c.title, to: `/classifications/${c.id}`, kind: 'Classification',
    sources: c.refs.map((r) => REF_MAP[r]?.short ?? r), flags: c.check ?? []
  }))
];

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
  const all = [...TOPIC_ITEMS, ...TOOL_ITEMS];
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
      <SectionTitle>Calculators and scores ({TOOL_ITEMS.length})</SectionTitle>
      {TOOL_ITEMS.map(render)}
    </div>
  );
}
