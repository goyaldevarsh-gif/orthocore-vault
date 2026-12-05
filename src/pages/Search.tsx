import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { SearchBox } from '../components/SearchBox';
import { Icon } from '../components/Icon';
import { Highlight, SectionTitle } from '../components/ui';
import { COMMON_SEARCHES, search } from '../lib/search';
import { DEPARTMENTS, DEPT_MAP, topicsIn } from '../content';
import { KEYS, useStored } from '../lib/storage';

export function SearchPage() {
  const [params] = useSearchParams();
  const q0 = params.get('q') ?? '';
  const [q, setQ] = useState(q0);
  const [dept, setDept] = useState<string | null>(null);
  const [history, setHistory] = useStored<string[]>(KEYS.recentSearches, []);
  useEffect(() => setQ(q0), [q0]);

  // Save a search to history once the user pauses typing.
  useEffect(() => {
    const t = q.trim();
    if (t.length < 3) return;
    const h = setTimeout(() => {
      setHistory((prev) => [t, ...prev.filter((x) => x.toLowerCase() !== t.toLowerCase())].slice(0, 12));
    }, 900);
    return () => clearTimeout(h);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q]);

  const hits = search(q).filter((h) => !dept || (h.kind === 'topic' ? h.topic.dept === dept : h.kind === 'classification' ? dept === 'classifications' : dept === 'toolkit'));
  const depts = DEPARTMENTS.filter((d) => topicsIn(d.id).length > 0);

  return (
    <div className="stack">
      <h1>Search</h1>
      <SearchBox key={q0} initial={q0} autoFocus={!q0} onChange={setQ} placeholder="Diagnosis, fracture, procedure, score, abbreviation…" />
      {q.trim() ? (
        <>
          <div className="chips" role="group" aria-label="Filter by department">
            <button className={`chip${!dept ? ' on' : ''}`} onClick={() => setDept(null)}>All ({search(q).length})</button>
            {depts.map((d) => <button key={d.id} className={`chip${dept === d.id ? ' on' : ''}`} onClick={() => setDept(d.id)}>{d.title}</button>)}
            <button className={`chip${dept === 'classifications' ? ' on' : ''}`} onClick={() => setDept('classifications')}>Classifications</button>
            <button className={`chip${dept === 'toolkit' ? ' on' : ''}`} onClick={() => setDept('toolkit')}>Tools</button>
          </div>
          <div className="card list" aria-live="polite">
            {hits.length === 0 && <div className="empty">No results for “{q}”. Try an abbreviation (e.g. ACS, DCO) or a broader term.</div>}
            {hits.map((h) => h.kind === 'topic' ? (
              <Link key={h.topic.id} to={`/topic/${h.topic.id}${h.snippet ? `?s=${h.snippet.anchor}` : ''}`} className="list-item">
                <span className={`ico${h.topic.emergency ? ' red' : ''}`}><Icon name={DEPT_MAP[h.topic.dept].icon} size={19} /></span>
                <span className="grow">
                  <span className="title"><Highlight text={h.topic.title} q={q} /></span>
                  <span className="small muted" style={{ display: 'block' }}>
                    {h.snippet ? <><b>{h.snippet.section}:</b> <Highlight text={h.snippet.text} q={q} /></> : <Highlight text={h.topic.summary} q={q} />}
                  </span>
                </span>
                <Icon name="ChevronRight" size={18} className="muted" />
              </Link>
            ) : h.kind === 'classification' ? (
              <Link key={h.c.id} to={`/classifications?c=${h.c.id}`} className="list-item">
                <span className="ico"><Icon name="ListTree" size={19} /></span>
                <span className="grow"><span className="title"><Highlight text={h.c.name} q={q} /></span><span className="small muted" style={{ display: 'block' }}>Classification · {h.c.site} · {h.c.grades.length} grades</span></span>
                <Icon name="ChevronRight" size={18} className="muted" />
              </Link>
            ) : (
              <Link key={h.tool.id} to={`/tools/${h.tool.id}`} className="list-item">
                <span className="ico"><Icon name="Calculator" size={19} /></span>
                <span className="grow"><span className="title"><Highlight text={h.tool.title} q={q} /></span><span className="small muted" style={{ display: 'block' }}>Calculator · {h.tool.short}</span></span>
                <Icon name="ChevronRight" size={18} className="muted" />
              </Link>
            ))}
          </div>
        </>
      ) : (
        <>
          {history.length > 0 && (
            <div>
              <SectionTitle icon="Clock" title="Recent searches" action={<button className="btn ghost small" onClick={() => setHistory([])}>Clear</button>} />
              <div className="chips" style={{ flexWrap: 'wrap' }}>{history.map((h) => <Link key={h} className="chip" to={`/search?q=${encodeURIComponent(h)}`}>{h}</Link>)}</div>
            </div>
          )}
          <div>
            <SectionTitle icon="Star" title="Common searches" />
            <div className="chips" style={{ flexWrap: 'wrap' }}>{COMMON_SEARCHES.map((h) => <Link key={h} className="chip" to={`/search?q=${encodeURIComponent(h)}`}>{h}</Link>)}</div>
          </div>
          <p className="small muted">Search covers every topic, section, table, flowchart and calculator. Abbreviations work (ATLS, ACS, DCO, SBAR, TXA, GCS).</p>
        </>
      )}
    </div>
  );
}
