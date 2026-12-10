import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { GUIDELINES, TOPIC_MAP } from '../content';
import type { Guideline } from '../content';
import { Icon } from '../components/Icon';
import { PageHead } from '../components/ui';

type Key = 'org' | 'subspecialty' | 'country' | 'type' | 'status' | 'year';
const FILTERS: { key: Key; label: string }[] = [
  { key: 'org', label: 'Society' }, { key: 'subspecialty', label: 'Subspecialty' }, { key: 'country', label: 'Country' },
  { key: 'year', label: 'Year' }, { key: 'type', label: 'Document type' }, { key: 'status', label: 'Status' }
];
const values = (k: Key) => [...new Set(GUIDELINES.map((g) => String(g[k])))].sort((a, b) => (k === 'year' ? Number(b) - Number(a) : a.localeCompare(b)));

export function GuidelinesPage() {
  const [p, setP] = useSearchParams();
  const q = (p.get('q') ?? '').toLowerCase();
  const list = useMemo(() => GUIDELINES.filter((g: Guideline) =>
    FILTERS.every(({ key }) => !p.get(key) || String(g[key]) === p.get(key)) &&
    (!q || `${g.title} ${g.org}`.toLowerCase().includes(q))
  ).sort((a, b) => b.year - a.year), [p, q]);
  const set = (k: string, v: string) => { const n = new URLSearchParams(p); if (v) n.set(k, v); else n.delete(k); setP(n, { replace: true }); };
  const active = FILTERS.some(({ key }) => p.get(key)) || q;

  return (
    <div className="page">
      <PageHead title="Guidelines Library" sub="Society guidelines, audit standards and consensus statements. Each links to the original document." />
      <div className="search-bar small">
        <Icon name="Search" size={16} />
        <input value={p.get('q') ?? ''} onChange={(e) => set('q', e.target.value)} placeholder="Filter by title or society" aria-label="Filter guidelines" />
      </div>
      <div className="filters">
        {FILTERS.map(({ key, label }) => (
          <label key={key} className={`select ${p.get(key) ? 'on' : ''}`}>
            <span className="sr-only">{label}</span>
            <select value={p.get(key) ?? ''} onChange={(e) => set(key, e.target.value)}>
              <option value="">{label}</option>
              {values(key).map((v) => <option key={v} value={v}>{v}</option>)}
            </select>
          </label>
        ))}
        {active && <button className="chip" onClick={() => setP({}, { replace: true })}>Clear</button>}
      </div>
      <p className="tiny muted">{list.length} of {GUIDELINES.length} documents · status as listed on the publisher site on 10 Dec 2026 · Indian society guidelines will be added as they are reviewed.</p>
      <div className="cards">
        {list.map((g) => (
          <div key={g.id} className="gcard">
            <div className="row between"><span className="org">{g.org}</span><span className={`pill ${g.status === 'Current' ? 'teal' : ''}`}>{g.status}</span></div>
            <b>{g.title}</b>
            <small className="muted">{g.type} · {g.year} · {g.country} · {g.subspecialty}</small>
            <div className="row gap wrap">
              <a className="btn small" href={g.url} target="_blank" rel="noopener noreferrer">Open source <Icon name="ExternalLink" size={13} /></a>
              {g.topics?.filter((t) => TOPIC_MAP[t]?.status === 'full').map((t) => <Link key={t} to={`/topic/${t}`} className="btn small ghost">{TOPIC_MAP[t].title}</Link>)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
