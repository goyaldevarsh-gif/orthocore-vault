import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { CLASSIFICATIONS, CLASS_REGIONS, type Classification, type ClassRegion } from '../content/classifications';
import { REF_MAP, TOPIC_MAP } from '../content';
import { searchClassifications } from '../lib/search';

function Card({ c, open, onToggle }: { c: Classification; open: boolean; onToggle: () => void }) {
  const ref = REF_MAP[c.src.ref];
  const topic = c.topic ? TOPIC_MAP[c.topic] : undefined;
  return (
    <article id={`c-${c.id}`} className="card pad stack class-card" style={{ gap: 8 }}>
      <button type="button" className="class-head" onClick={onToggle} aria-expanded={open}>
        <span className="grow">
          <span className="title" style={{ display: 'block' }}>{c.name}</span>
          <span className="tiny muted">{c.site} · {c.grades.length} grade{c.grades.length === 1 ? '' : 's'}</span>
        </span>
        <Icon name="ChevronRight" size={18} className={`muted chev${open ? ' rot' : ''}`} />
      </button>
      {open && (
        <div className="stack" style={{ gap: 10 }}>
          <p className="small" style={{ margin: 0 }}>{c.use}</p>
          <table className="class-table">
            <tbody>{c.grades.map((g) => <tr key={g.g}><th scope="row">{g.g}</th><td>{g.d}</td></tr>)}</tbody>
          </table>
          {c.notes?.map((n, i) => <p key={i} className="small muted" style={{ margin: 0 }}>{n}</p>)}
          {c.flag && <p className="callout warn small"><Icon name="AlertTriangle" /> <span>{c.flag}</span></p>}
          <p className="tiny muted" style={{ margin: 0 }}>
            Source: {ref ? ref.citation.split('.').slice(0, 2).join('.') : c.src.ref}, {c.src.ch}. Draft until verified.
          </p>
          {topic && <Link to={`/topic/${topic.id}`} className="small" style={{ fontWeight: 700 }}>Management: {topic.title} ›</Link>}
        </div>
      )}
    </article>
  );
}

export function ClassificationsPage() {
  const [params, setParams] = useSearchParams();
  const [q, setQ] = useState('');
  const [region, setRegion] = useState<ClassRegion | null>(null);
  const [openId, setOpenId] = useState<string | null>(params.get('c'));
  const list = useMemo(() => {
    const found = q.trim() ? searchClassifications(q) : CLASSIFICATIONS;
    return found.filter((c) => !region || c.region === region);
  }, [q, region]);
  const toggle = (id: string) => { const next = openId === id ? null : id; setOpenId(next); setParams(next ? { c: next } : {}, { replace: true }); };
  return (
    <div className="stack">
      <h1 className="row"><Icon name="ListTree" size={24} style={{ color: 'var(--teal)' }} /> Classifications</h1>
      <p className="muted small" style={{ margin: 0 }}>Every classification in one place. Search by name, eponym, bone or grade. Definitions are paraphrased from the cited book and stay Draft until the team verifies them.</p>
      <input className="input" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Garden, Neer, Salter-Harris, femoral neck…" aria-label="Search classifications" />
      <div className="chips" role="group" aria-label="Region">
        <button className={`chip${!region ? ' on' : ''}`} onClick={() => setRegion(null)}>All ({CLASSIFICATIONS.length})</button>
        {CLASS_REGIONS.map((r) => {
          const n = CLASSIFICATIONS.filter((c) => c.region === r.id).length;
          return n ? <button key={r.id} className={`chip${region === r.id ? ' on' : ''}`} onClick={() => setRegion(r.id)}>{r.title} ({n})</button> : null;
        })}
      </div>
      {list.length === 0 && <p className="card pad small muted">No classification matches “{q}”.</p>}
      {(region || q.trim() ? [{ id: 'x' as const, title: '', items: list }] : CLASS_REGIONS.map((r) => ({ id: r.id, title: r.title, items: list.filter((c) => c.region === r.id) }))).map((grp) => grp.items.length > 0 && (
        <section key={grp.id} className="stack" style={{ gap: 8 }}>
          {grp.title && <h2 className="eyebrow">{grp.title}</h2>}
          {grp.items.map((c) => <Card key={c.id} c={c} open={openId === c.id} onToggle={() => toggle(c.id)} />)}
        </section>
      ))}
    </div>
  );
}
