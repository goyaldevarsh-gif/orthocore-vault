import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { Block, QuizItem } from '../content/types';
import { ASSET_MAP, TOPIC_MAP } from '../content';
import { TOOL_MAP } from '../content/tools';
import { Icon } from './Icon';
import { Flowchart } from './Flowchart';
import { copyText, toast } from './ui';
import { useStored, KEYS } from '../lib/storage';
import { award, XP_RULES } from '../lib/xp';
import { usePrefs } from '../state/prefs';

export function Blocks({ blocks, topicId }: { blocks: Block[]; topicId: string }) {
  return <>{blocks.map((b, i) => <BlockView key={i} b={b} topicId={topicId} idx={i} />)}</>;
}

function BlockView({ b, topicId, idx }: { b: Block; topicId: string; idx: number }) {
  switch (b.t) {
    case 'p': return <p>{b.text}</p>;
    case 'list': return b.ordered ? <ol>{b.items.map((x, i) => <li key={i}>{x}</li>)}</ol> : <ul>{b.items.map((x, i) => <li key={i}>{x}</li>)}</ul>;
    case 'steps': return (
      <div>
        {b.title && <h3 style={{ marginBottom: 8 }}>{b.title}</h3>}
        <ol className="steps">{b.items.map((s, i) => <li key={i}><div><b>{s.title}</b>{s.text && <span className="muted">{s.text}</span>}</div></li>)}</ol>
      </div>
    );
    case 'checklist': return <Checklist id={b.id} title={b.title} items={b.items} />;
    case 'redflag': return (
      <div className="callout red" role="note">
        <Icon name="ShieldAlert" />
        <div><h4>{b.title ?? 'Red flags'}</h4><ul>{b.items.map((x, i) => <li key={i}>{x}</li>)}</ul></div>
      </div>
    );
    case 'warning': return <div className="callout warn" role="note"><Icon name="AlertTriangle" /><div>{b.text}</div></div>;
    case 'pearl': return <div className="callout pearl"><Icon name="Lightbulb" /><div><b>Clinical pearl. </b>{b.text}</div></div>;
    case 'evidence': return <div className="callout evidence"><Icon name="BookOpen" /><div><b>Evidence note. </b>{b.text}</div></div>;
    case 'mistakes': return (
      <div className="callout warn"><Icon name="AlertTriangle" /><div><b>Common mistakes</b><ul>{b.items.map((x, i) => <li key={i}>{x}</li>)}</ul></div></div>
    );
    case 'table': return (
      <div className="tbl-wrap">
        <table>
          {b.caption && <caption>{b.caption}</caption>}
          <thead><tr>{b.head.map((h, i) => <th key={i} scope="col">{h}</th>)}</tr></thead>
          <tbody>{b.rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>)}</tbody>
        </table>
      </div>
    );
    case 'flow': return <Flowchart flow={b.flow} />;
    case 'concept': return (
      <div className="concept">
        {b.c.understand && <div><div className="k">Understand the concept</div>{b.c.understand}</div>}
        {b.c.why && <div><div className="k">Why does it matter?</div>{b.c.why}</div>}
        {b.c.principles && <div><div className="k">Underlying principles</div><ul>{b.c.principles.map((x, i) => <li key={i}>{x}</li>)}</ul></div>}
        {b.c.application && <div><div className="k">Practical application</div>{b.c.application}</div>}
        {b.c.correlation && <div><div className="k">Clinical correlation</div>{b.c.correlation}</div>}
      </div>
    );
    case 'quiz': return <Quiz items={b.items} keyBase={`${topicId}:${idx}`} />;
    case 'figure': return <Figure id={b.asset} />;
    case 'template': return (
      <div className="card pad template">
        <div className="row" style={{ justifyContent: 'space-between' }}>
          <b>{b.title}</b>
          <button className="btn" onClick={() => copyText(b.text)}><Icon name="Copy" size={16} /> Copy</button>
        </div>
        <pre>{b.text}</pre>
      </div>
    );
    case 'tool': {
      const tool = TOOL_MAP[b.tool];
      return tool ? <Link className="btn" to={`/tools/${tool.id}`}><Icon name="Calculator" size={16} /> {b.label}</Link> : null;
    }
    case 'link': {
      const t = TOPIC_MAP[b.topic];
      return t ? <Link to={`/topic/${t.id}`} className="btn ghost"><Icon name="ChevronRight" size={16} /> {b.label ?? t.title}</Link> : null;
    }
  }
}

export function Checklist({ id, title, items }: { id: string; title: string; items: string[] }) {
  const [done, setDone] = useStored<number[]>(KEYS.checklist(id), []);
  const toggle = (i: number) => {
    const next = done.includes(i) ? done.filter((x) => x !== i) : [...done, i];
    setDone(next);
    if (next.length === items.length && award(`checklist:${id}`, XP_RULES.checklist)) toast(`+${XP_RULES.checklist} XP · checklist complete`);
  };
  const pct = Math.round((done.length / items.length) * 100);
  return (
    <div className="card pad">
      <div className="row" style={{ justifyContent: 'space-between', marginBottom: 6 }}>
        <b>{title}</b>
        <span className="small muted">{done.length}/{items.length}</span>
      </div>
      <div className="progress" style={{ marginBottom: 6 }}><i style={{ width: `${pct}%` }} /></div>
      {items.map((it, i) => (
        <label key={i} className={`check${done.includes(i) ? ' done' : ''}`}>
          <input type="checkbox" checked={done.includes(i)} onChange={() => toggle(i)} />
          <span>{it}</span>
        </label>
      ))}
      {done.length > 0 && <button className="btn ghost" style={{ marginTop: 6 }} onClick={() => setDone([])}><Icon name="RotateCcw" size={16} /> Reset for next patient</button>}
    </div>
  );
}

function shuffled(n: number): number[] {
  const a = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

function Quiz({ items, keyBase }: { items: QuizItem[]; keyBase: string }) {
  const [round, setRound] = useState(0);
  const [results, setResults] = useState<Record<number, boolean>>({});
  const answered = Object.keys(results).length;
  const right = Object.values(results).filter(Boolean).length;
  const finished = answered === items.length && items.length > 1;
  return (
    <div className="stack">
      {items.length > 1 && <div className="muted" style={{ fontSize: 13 }}>{answered} of {items.length} answered · {right} correct</div>}
      {items.map((q, i) => (
        <QuizQ key={`${round}:${i}`} q={q} k={`quiz:${keyBase}:${i}`} n={i + 1} onResult={(ok) => setResults((r) => ({ ...r, [i]: ok }))} />
      ))}
      {finished && (
        <div className="callout pearl">
          <Icon name={right === items.length ? 'Check' : 'Info'} />
          <div><b>{right} of {items.length} correct. </b>{right === items.length ? 'Solid. Options reshuffle if you go again.' : 'Reread the explanations on the ones you missed, then retry: the options reshuffle.'}
            <div><button className="btn ghost" style={{ marginTop: 6 }} onClick={() => { setResults({}); setRound((r) => r + 1); }}><Icon name="RotateCcw" size={16} /> Retry all</button></div>
          </div>
        </div>
      )}
    </div>
  );
}

function QuizQ({ q, k, n, onResult }: { q: QuizItem; k: string; n: number; onResult: (ok: boolean) => void }) {
  const [order] = useState(() => shuffled(q.options.length));
  const [pick, setPick] = useState<number | null>(null); // original option index
  const choose = (i: number) => {
    if (pick !== null) return;
    setPick(i);
    onResult(i === q.answer);
    if (i === q.answer && award(k, XP_RULES.quizRight)) toast(`+${XP_RULES.quizRight} XP · correct`);
  };
  return (
    <div className="card pad">
      <div className="quiz-q">{n}. {q.q}</div>
      {order.map((i) => (
        <button key={i} className={`quiz-opt${pick !== null && i === q.answer ? ' right' : ''}${pick === i && i !== q.answer ? ' wrong' : ''}`} onClick={() => choose(i)} aria-pressed={pick === i}>
          {q.options[i]}
        </button>
      ))}
      {pick !== null && (
        <div className="callout pearl" style={{ marginTop: 8 }}>
          <Icon name={pick === q.answer ? 'Check' : 'Info'} />
          <div><b>{pick === q.answer ? 'Correct. ' : `Not quite. The answer is: ${q.options[q.answer]}. `}</b>{q.explain}</div>
        </div>
      )}
    </div>
  );
}

function Figure({ id }: { id: string }) {
  const a = ASSET_MAP[id];
  const [prefs] = usePrefs();
  const [show, setShow] = useState(prefs.images === 'show');
  const [brief, setBrief] = useState(false);
  if (!a) return null;
  if (a.file && (a.status === 'licensed' || a.status === 'reviewed' || a.status === 'generated-unreviewed')) {
    return show ? (
      <figure style={{ margin: 0 }} className="fig">
        {a.status === 'generated-unreviewed' && <p className="fig-warn small"><Icon name="AlertTriangle" size={14} /> AI-generated illustration, not yet checked by a consultant. Use as a guide only.</p>}
        <a href={a.file} target="_blank" rel="noreferrer" title="Open full size to zoom"><img src={a.file} alt={a.alt} loading="lazy" style={{ borderRadius: 12, width: '100%', height: 'auto', background: '#fff' }} /></a>
        <figcaption className="small muted">{a.title}. Tap to zoom. Source: {a.source}. Licence: {a.licence}.</figcaption>
      </figure>
    ) : <button className="btn" onClick={() => setShow(true)}><Icon name="ImageIcon" size={16} /> Show image: {a.title}</button>;
  }
  return (
    <div className="figure-ph">
      <h4><Icon name="ImageIcon" size={18} /> Illustration pending: {a.title}</h4>
      <p className="small muted" style={{ margin: '6px 0' }}>No licensed or reviewed image yet. This placeholder is intentional — no image has been invented. Status: {a.status.replace('-', ' ')}.</p>
      <button className="btn ghost" onClick={() => setBrief(!brief)}>{brief ? 'Hide' : 'Show'} image-generation brief</button>
      {brief && (
        <>
          <p className="small" style={{ margin: '8px 0 4px' }}><b>Size:</b> {a.dimensions}. <b>Alt text:</b> {a.alt}</p>
          <pre>{a.brief}</pre>
          <button className="btn" onClick={() => copyText(a.brief)}><Icon name="Copy" size={16} /> Copy brief for ChatGPT</button>
        </>
      )}
    </div>
  );
}
