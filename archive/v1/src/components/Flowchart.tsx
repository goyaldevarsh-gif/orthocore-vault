import { Fragment, useState } from 'react';
import type { FlowNode, Flowchart as FlowT } from '../content/types';
import { Icon } from './Icon';
import { award, XP_RULES } from '../lib/xp';
import { toast } from './ui';

const KIND_LABEL: Record<FlowNode['kind'], string> = { start: 'Start', action: 'Action', decision: 'Decision', end: 'End' };

function Node({ n }: { n: FlowNode }) {
  return (
    <div className={`fnode ${n.kind}${n.warn ? ' warn' : ''}`}>
      <span className="kind">{n.warn && n.kind !== 'start' ? '⚠ ' : ''}{KIND_LABEL[n.kind]}</span>
      {n.text}
      {n.detail && (
        <details>
          <summary>Why / details</summary>
          {n.detail}
        </details>
      )}
    </div>
  );
}

const Arrow = () => (
  <div className="farrow" aria-hidden>
    <svg width="14" height="22" viewBox="0 0 14 22"><path d="M7 0v17" stroke="currentColor" strokeWidth="2" /><path d="M2 13l5 6 5-6" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
  </div>
);

/** Depth-first order (YES before NO): gives a readable top-to-bottom spine for the chart. */
export function flowOrder(flow: FlowT): FlowNode[] {
  const map = new Map(flow.nodes.map((n) => [n.id, n]));
  const out: FlowNode[] = [];
  const seen = new Set<string>();
  const visit = (id?: string) => {
    if (!id || seen.has(id) || !map.has(id)) return;
    seen.add(id);
    const n = map.get(id)!;
    out.push(n);
    if (n.kind === 'decision') { visit(n.yes); visit(n.no); } else visit(n.next);
  };
  visit(flow.start);
  return out;
}

/**
 * Full chart: numbered steps in a single column (readable on a phone). Each
 * decision shows its YES / NO routes; a route to the step directly below is drawn
 * as an arrow, any other route as a "go to step N" button that jumps there.
 */
function Diagram({ flow }: { flow: FlowT }) {
  const order = flowOrder(flow);
  const idx = new Map(order.map((n, i) => [n.id, i]));
  const [hi, setHi] = useState<string | null>(null);
  const jump = (id: string) => {
    setHi(id);
    document.getElementById(`fn-${flow.id}-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };
  const Route = ({ label, to, from }: { label?: 'YES' | 'NO'; to?: string; from: number }) => {
    if (!to) return null;
    const i = idx.get(to)!;
    const below = i === from + 1;
    return (
      <span className="froute">
        {label && <span className={`lbl ${label === 'YES' ? 'yes' : 'no'}`}>{label}</span>}
        {below ? <span className="muted">↓ next step</span> : <button className="fgo" onClick={() => jump(to)}>go to step {i + 1}: {shorten(order[i].text)}</button>}
      </span>
    );
  };
  return (
    <div>
      {order.map((n, i) => {
        const prev = order[i - 1];
        const flowsIn = prev && (prev.next === n.id || prev.yes === n.id || prev.no === n.id);
        return (
          <Fragment key={n.id}>
            {i > 0 && (flowsIn ? <Arrow /> : <div className="fsep" aria-hidden />)}
            <div id={`fn-${flow.id}-${n.id}`} className={hi === n.id ? 'fhi' : ''}>
              <div className="fstep-no">Step {i + 1}</div>
              <Node n={n} />
              {n.kind === 'decision' && <div className="froutes"><Route label="YES" to={n.yes} from={i} /><Route label="NO" to={n.no} from={i} /></div>}
              {(n.kind === 'action' || n.kind === 'start') && n.next && idx.get(n.next) !== i + 1 && <div className="froutes"><Route to={n.next} from={i} /></div>}
            </div>
          </Fragment>
        );
      })}
    </div>
  );
}

/** A flowchart with two views: step-through (one decision at a time) and the full chart. */
export function Flowchart({ flow }: { flow: FlowT }) {
  const [view, setView] = useState<'diagram' | 'walk'>('walk');
  const map = new Map(flow.nodes.map((n) => [n.id, n]));
  return (
    <div className="flow">
      <div className="flow-head">
        <h3 className="row" style={{ gap: 6 }}><Icon name="GitBranch" size={18} /> {flow.title}</h3>
        <div className="seg" role="tablist" aria-label="Flowchart view">
          <button className={view === 'walk' ? 'on' : ''} onClick={() => setView('walk')} role="tab" aria-selected={view === 'walk'}>Step through</button>
          <button className={view === 'diagram' ? 'on' : ''} onClick={() => setView('diagram')} role="tab" aria-selected={view === 'diagram'}>Full chart</button>
        </div>
      </div>
      {view === 'diagram' ? (
        <Diagram flow={flow} />
      ) : (
        <Walk flow={flow} map={map} />
      )}
    </div>
  );
}

function Walk({ flow, map }: { flow: FlowT; map: Map<string, FlowNode> }) {
  const [path, setPath] = useState<{ id: string; answer?: 'YES' | 'NO' }[]>([{ id: flow.start }]);
  const cur = map.get(path[path.length - 1].id)!;
  const go = (id: string | undefined, answer?: 'YES' | 'NO') => {
    if (!id) return;
    const next = [...path];
    next[next.length - 1] = { ...next[next.length - 1], answer };
    next.push({ id });
    setPath(next);
    if (map.get(id)?.kind === 'end' && award(`flow:${flow.id}`, XP_RULES.flow)) toast(`+${XP_RULES.flow} XP · pathway completed`);
  };
  return (
    <div>
      <Node n={cur} />
      <div className="walk-btns">
        {cur.kind === 'decision' && (
          <>
            <button className="btn primary" onClick={() => go(cur.yes, 'YES')}>Yes</button>
            <button className="btn" onClick={() => go(cur.no, 'NO')}>No</button>
          </>
        )}
        {(cur.kind === 'start' || cur.kind === 'action') && <button className="btn primary" onClick={() => go(cur.next)}>Next <Icon name="ChevronRight" size={16} /></button>}
        {path.length > 1 && <button className="btn ghost" onClick={() => setPath(path.slice(0, -1))}><Icon name="ChevronLeft" size={16} /> Back</button>}
        {path.length > 1 && <button className="btn ghost" onClick={() => setPath([{ id: flow.start }])}><Icon name="RotateCcw" size={16} /> Restart</button>}
      </div>
      {path.length > 1 && (
        <div className="walk-path" aria-label="Your path">
          {path.slice(0, -1).map((p, i) => (
            <Fragment key={i}>
              <span>{shorten(map.get(p.id)!.text)}{p.answer ? ` → ${p.answer}` : ''}</span>
              <span>›</span>
            </Fragment>
          ))}
        </div>
      )}
    </div>
  );
}

const shorten = (s: string) => (s.length > 34 ? s.slice(0, 32) + '…' : s);
