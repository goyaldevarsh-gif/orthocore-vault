import { useEffect, useMemo, useRef } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { GROUP_ORDER, search } from '../lib/search';
import { FULL_TOPICS, TOPIC_MAP } from '../content';
import { useStore } from '../lib/store';

const SUGGEST = ['NOF', 'Open fracture', 'Compartment', 'Splint', 'DVT', 'Fever', 'Ottawa', 'Pelvic binder'];

export function SearchPage() {
  const [params, setParams] = useSearchParams();
  const q = params.get('q') ?? '';
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => { ref.current?.focus(); }, []);
  const recent = useStore((s) => s.recent).filter((r) => TOPIC_MAP[r.id]).slice(0, 5);
  const saved = useStore((s) => s.saved).filter((id) => TOPIC_MAP[id]).slice(0, 5);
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
          {[['Recent', recent.map((r) => r.id)], ['Bookmarked', saved]].map(([label, ids]) => (ids as string[]).length > 0 && (
            <div key={label as string}>
              <h2 className="h2">{label as string}</h2>
              <div className="list-card">
                {(ids as string[]).map((id) => (
                  <Link key={id} to={`/topic/${id}`} className="rowlink"><span className="rowlink-body"><b>{TOPIC_MAP[id].title}</b><small>{TOPIC_MAP[id].crumb}</small></span><Icon name="ChevronRight" size={18} className="chev" /></Link>
                ))}
              </div>
            </div>
          ))}
          <h2 className="h2">Complete topics</h2>
          <div className="list-card">
            {FULL_TOPICS.map((t) => (
              <Link key={t.id} to={`/topic/${t.id}`} className="rowlink"><span className="rowlink-body"><b>{t.title}</b><small>{t.crumb}</small></span><Icon name="ChevronRight" size={18} className="chev" /></Link>
            ))}
          </div>
        </>
      )}

      {q && !hits.length && <p className="muted center">No results for “{q}”. Check the spelling or try an abbreviation such as NOF, DVT or TKA.</p>}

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
