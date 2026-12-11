import { Link } from 'react-router-dom';
import type { Block } from '../content';
import { REF_MAP, PATHWAY_MAP } from '../content';
import { Icon } from './Icon';

export function RefLink({ id }: { id: string }) {
  const r = REF_MAP[id];
  if (!r) return null;
  return r.url
    ? <a className="ref-link" href={r.url} target="_blank" rel="noopener noreferrer" title={r.citation}>{r.short} <Icon name="ExternalLink" size={12} /></a>
    : <span className="ref-link" title={r.citation}>{r.short}</span>;
}

export function BlockView({ b }: { b: Block }) {
  switch (b.t) {
    case 'p': return <p>{b.text}</p>;
    case 'list': {
      const L = b.ordered ? 'ol' : 'ul';
      return <L className="blist">{b.items.map((x, i) => <li key={i}>{x}</li>)}</L>;
    }
    case 'table':
      return (
        <figure className="tbl">
          {b.caption && <figcaption className="tbl-cap">{b.caption}</figcaption>}
          <div className="tbl-scroll">
            <table>
              <thead><tr>{b.head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
              <tbody>{b.rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j} data-label={b.head[j]}>{c}</td>)}</tr>)}</tbody>
            </table>
          </div>
          {b.credit && <small className="credit">{b.credit}</small>}
        </figure>
      );
    case 'rec':
      return (
        <div className="rec">
          <div className="rec-head">
            <span className="rec-org"><Icon name="Quote" size={14} /> {b.org}</span>
            {b.strength && <span className={`strength s-${b.strength.toLowerCase().replace(/\s+/g, '-')}`}>{b.strength}</span>}
          </div>
          <p>{b.text}</p>
          <RefLink id={b.ref} />
        </div>
      );
    case 'warn': return <div className="callout warn"><Icon name="TriangleAlert" size={18} /><p>{b.text}</p></div>;
    case 'pearl': return <div className="callout pearl"><Icon name="Lightbulb" size={18} /><p>{b.text}</p></div>;
    case 'why': return <div className="callout why"><span className="why-label">Why it matters</span><p>{b.text}</p></div>;
    case 'figure':
      return (
        <figure className="figure">
          <div className="figure-art"><img src={b.src} alt={b.caption} loading="lazy" /></div>
          <figcaption>{b.caption}<small className="credit">{b.credit}</small></figcaption>
        </figure>
      );
    case 'figneed':
      return (
        <div className="figneed">
          <Icon name="FileText" size={18} />
          <span><b>Figure needed: {b.what}</b><small>Suggested source: {b.suggest}</small></span>
        </div>
      );
    case 'steps':
      return <ol className="steps">{b.items.map((s, i) => <li key={i}><b>{s.title}</b>{s.text && <span>{s.text}</span>}</li>)}</ol>;
    case 'link':
      return (
        <Link to={b.to} className="pathway-cta">
          <Icon name="Route" size={20} /><span><b>{b.label}</b>{b.sub && <small>{b.sub}</small>}</span><Icon name="ChevronRight" size={18} />
        </Link>
      );
    case 'pathway': {
      const p = PATHWAY_MAP[b.id];
      return (
        <Link to={`/pathways/${b.id}`} className="pathway-cta">
          <Icon name="Route" size={20} /><span><b>{b.label}</b><small>{p?.summary}</small></span><Icon name="ChevronRight" size={18} />
        </Link>
      );
    }
  }
}
