import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { PATHWAYS, PATHWAY_MAP, TOPIC_MAP } from '../content';
import { Icon } from '../components/Icon';
import { RefLink } from '../components/Blocks';
import { PageHead, RowLink } from '../components/ui';
import { NotFound } from './Misc';

export function PathwaysPage() {
  return (
    <div className="page">
      <PageHead title="Clinical Pathways" sub="Interactive decision algorithms. Each end point cites the guideline or trial behind it." />
      <div className="list-card">
        {PATHWAYS.map((p) => <RowLink key={p.id} to={`/pathways/${p.id}`} icon="Route" title={p.title} sub={p.summary} />)}
      </div>
      <p className="tiny muted">More pathways (hip fracture, open fracture, ankle fracture) are planned.</p>
    </div>
  );
}

export function PathwayPage() {
  const { id = '' } = useParams();
  const p = PATHWAY_MAP[id];
  const [trail, setTrail] = useState<{ node: string; answer?: string }[]>(p ? [{ node: p.start }] : []);
  const endRef = useRef<HTMLDivElement>(null);
  useEffect(() => { if (trail.length > 1) endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }, [trail.length]);
  if (!p) return <NotFound />;
  const nodes = Object.fromEntries(p.nodes.map((n) => [n.id, n]));
  const choose = (i: number, label: string, to: string) => setTrail([...trail.slice(0, i), { node: trail[i].node, answer: label }, { node: to }]);

  return (
    <div className="page">
      <PageHead back eyebrow="Clinical pathway" title={p.title} sub={p.summary} />
      <div className="flow">
        {trail.map((step, i) => {
          const n = nodes[step.node];
          if (n.result) {
            return (
              <div key={i} className={`flow-result tone-${n.tone ?? 'ok'}`}>
                <div className="flow-step">Recommendation</div>
                <p>{n.result}</p>
                {n.ref && <RefLink id={n.ref} />}
              </div>
            );
          }
          return (
            <div key={i} className="flow-q">
              <div className="flow-step">Step {i + 1}</div>
              <p>{n.q}</p>
              <div className="flow-opts">
                {n.options!.map((o) => (
                  <button key={o.label} className={step.answer === o.label ? 'on' : ''} onClick={() => choose(i, o.label, o.to)}>{o.label}</button>
                ))}
              </div>
            </div>
          );
        })}
        <div ref={endRef} />
      </div>
      <div className="row gap wrap">
        {trail.length > 1 && <button className="btn" onClick={() => setTrail([{ node: p.start }])}><Icon name="RefreshCw" size={15} /> Start again</button>}
        <Link className="btn ghost" to={`/topic/${p.topic}`}>Read {TOPIC_MAP[p.topic].title}</Link>
      </div>
      <p className="disclaimer">A learning aid that summarises published recommendations. It does not replace clinical judgement or senior review.</p>
    </div>
  );
}
