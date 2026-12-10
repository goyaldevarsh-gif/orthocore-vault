import { useEffect, useMemo, useRef } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { GROUP_ORDER, search } from '../lib/search';
import { FULL_TOPICS } from '../content';

const SUGGEST = ['Distal radius', 'ACL', 'Colles', 'Volar plate', 'Lachman', 'BOAST', 'Open fracture', 'Hip fracture'];

export function SearchPage() {
  const [params, setParams] = useSearchParams();
  const q = params.get('q') ?? '';
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => { ref.current?.focus(); }, []);
  const hits = useMemo(() => search(q), [q]);
  const groups = GROUP_ORDER.map((g) => [g, hits.filter((h) => h.group === g)] as const).filter(([, l]) => l.length);

  return (
    <div className="page">
      <div className="search-bar">
        <Icon name="Search" size={18} />
        <input ref={ref} value={q} onChange={(e) => setParams(e.target.value ? { q: e.target.value } : {}, { replace: true })}
          placeholder="Fracture, classification, approach, guideline, implant…" aria-label="Search" enterKeyHint="search" />
        {q && <button className="icon-btn" aria-label="Clear" onClick={() => setParams({}, { replace: true })}><Icon name="X" size={18} /></button>}
      </div>

      {!q && (
        <>
          <div className="chips">{SUGGEST.map((s) => <button key={s} className="chip" onClick={() => setParams({ q: s })}>{s}</button>)}</div>
          <h2 className="h2">Complete topics</h2>
          <div className="list-card">
            {FULL_TOPICS.map((t) => (
              <Link key={t.id} to={`/topic/${t.id}`} className="rowlink"><span className="rowlink-body"><b>{t.title}</b><small>{t.crumb}</small></span><Icon name="ChevronRight" size={18} className="chev" /></Link>
            ))}
          </div>
        </>
      )}

      {q && !hits.length && <p className="muted center">No results for “{q}”. Try a broader term or an abbreviation.</p>}

      {groups.map(([g, list]) => (
        <div key={g}>
          <h2 className="h2">{g} <span className="count">{list.length}</span></h2>
          <div className="list-card">
            {list.map((h) => (
              <Link key={h.group + h.id} to={h.to} className={`rowlink ${h.stub ? 'is-muted' : ''}`}>
                <span className="rowlink-body"><b>{h.title}</b><small className="clamp">{h.sub}</small></span>
                <Icon name="ChevronRight" size={18} className="chev" />
              </Link>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
