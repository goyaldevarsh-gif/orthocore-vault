import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { DEPT_MAP, GROUPS, TOPICS, topicsIn } from '../content';
import { CLASSIFICATIONS } from '../content/classifications';
import { TOOLS } from '../content/tools';
import { WORKFLOWS } from '../content/workflows';
import { Icon } from '../components/Icon';
import { SectionTitle, TopicRow } from '../components/ui';
import { SearchBox } from '../components/SearchBox';
import { search } from '../lib/search';
import type { DeptId } from '../content/types';
import { NotFound } from './More';

export function LibraryPage() {
  return (
    <div className="stack">
      <h1>Library</h1>
      <SearchBox />
      {GROUPS.map((g) => {
        const ds = g.depts.map((id) => DEPT_MAP[id]);
        const total = ds.reduce((a, d) => a + (d.id === 'toolkit' ? TOOLS.length : topicsIn(d.id).length), 0);
        return (
          <div key={g.id} className="stack">
            <SectionTitle icon={g.icon} title={`${g.num} · ${g.title}`} />
            <div className="card list">
              {ds.map((d) => {
                const n = d.id === 'toolkit' ? TOOLS.length : topicsIn(d.id).length;
                const to = d.id === 'toolkit' ? '/tools' : `/dept/${d.id}`;
                return (
                  <Link key={d.id} to={to} className="list-item">
                    <span className={`ico${d.id === 'casualty' ? ' red' : ''}`} style={n ? undefined : { opacity: 0.55 }}><Icon name={d.icon} /></span>
                    <span className="grow"><span className="title">{d.title}</span><span className="small muted" style={{ display: 'block' }}>{d.tagline}</span></span>
                    {n > 0 ? <span className="tiny muted">{n}</span> : <span className="badge phase">Coming soon</span>}
                    <Icon name="ChevronRight" className="muted" />
                  </Link>
                );
              })}
              {g.id === 'toolkit' && (
                <Link to="/classifications" className="list-item">
                  <span className="ico"><Icon name="ListTree" /></span>
                  <span className="grow"><span className="title">Classifications</span><span className="small muted" style={{ display: 'block' }}>{CLASSIFICATIONS.length} named classifications, searchable</span></span>
                  <Icon name="ChevronRight" className="muted" />
                </Link>
              )}
            </div>
            {total === 0 && g.id !== 'toolkit' && <p className="small muted" style={{ marginTop: -6 }}>Not written yet. Departments are listed honestly instead of being filled with placeholders.</p>}
          </div>
        );
      })}
    </div>
  );
}

const ORDER = ['Shoulder & arm', 'Elbow & forearm', 'Wrist & hand', 'Pelvis & hip', 'Thigh & knee', 'Leg & ankle', 'Foot', 'Dislocations', 'Children', 'Spine', 'General principles'];

export function DepartmentPage() {
  const { id } = useParams();
  const d = DEPT_MAP[id as DeptId];
  const [q, setQ] = useState('');
  const [region, setRegion] = useState<string | null>(null);
  const [emerg, setEmerg] = useState(false);
  if (!d) return <NotFound />;
  const all = topicsIn(d.id);
  const workflow = WORKFLOWS.find((w) => w.dept === d.id);

  if (!all.length) {
    return (
      <div className="stack">
        <div className="crumbs"><Link to="/library">Library</Link> › {d.title}</div>
        <h1 className="row"><Icon name={d.icon} size={26} /> {d.title}</h1>
        <div className="card pad">
          <span className="badge phase">Planned · phase {d.phase}</span>
          <p style={{ marginTop: 10 }}>This department is not written yet. Content is being built phase by phase so that each topic is sourced and reviewable. Planned topics:</p>
          <ul>{d.planned.map((p) => <li key={p}>{p}</li>)}</ul>
          {workflow && <p className="small muted">Workflow: {workflow.steps.map((s) => s.label).join(' → ')}</p>}
        </div>
        <Link to="/dept/casualty" className="btn primary">Go to Casualty & Emergency</Link>
      </div>
    );
  }

  const regions = Array.from(new Set(all.map((t) => t.region).filter(Boolean))) as string[];
  const base = q.trim() ? search(q, d.id).flatMap((h) => (h.kind === 'topic' ? [h.topic] : [])) : all;
  const list = base.filter((t) => (!region || t.region === region) && (!emerg || t.emergency));

  const grouped = !q.trim() && !region && !emerg && regions.length > 1 && list.length > 8;
  return (
    <div className="stack">
      <div className="crumbs"><Link to="/library">Library</Link> › {d.title}</div>
      <div className="card pad dept-hero">
        <h1 className="row" style={{ color: '#fff' }}><Icon name={d.icon} size={26} /> {d.title}</h1>
        <p style={{ color: '#c7d7e4', margin: '4px 0 0' }}>{d.tagline}</p>
      </div>
      {workflow && (
        <Link to={`/workflow/${workflow.id}`} className="card pad row" style={{ color: 'inherit' }}>
          <span className="ico"><Icon name="Route" /></span>
          <span style={{ flex: 1 }}><b>{workflow.title}</b><span className="small muted" style={{ display: 'block' }}>{workflow.steps.map((s) => s.label).join(' → ')}</span></span>
          <Icon name="ChevronRight" className="muted" />
        </Link>
      )}
      <SearchBox onChange={setQ} placeholder={`Search in ${d.title}…`} />
      <div className="chips" role="group" aria-label="Filters">
        <button className={`chip${emerg ? ' on' : ''}`} onClick={() => setEmerg(!emerg)}><Icon name="Siren" size={14} /> Emergencies</button>
        {regions.map((r) => <button key={r} className={`chip${region === r ? ' on' : ''}`} onClick={() => setRegion(region === r ? null : r)}>{r}</button>)}
      </div>
      {grouped ? (
        ORDER.filter((r) => regions.includes(r)).concat(regions.filter((r) => !ORDER.includes(r))).map((r) => {
          const items = list.filter((t) => t.region === r);
          return items.length ? (
            <div key={r} className="stack" style={{ gap: 8 }}>
              <h2 className="region-h"><span>{r}</span><span className="tiny muted">{items.length}</span></h2>
              <div className="card list">{items.map((t) => <TopicRow key={t.id} topic={t} />)}</div>
            </div>
          ) : null;
        })
      ) : (
        <div className="card list">
          {list.length ? list.map((t) => <TopicRow key={t.id} topic={t} />) : <div className="empty">No topics match these filters.</div>}
        </div>
      )}
      {d.planned.length > 0 && (
        <details className="card pad">
          <summary style={{ cursor: 'pointer', fontWeight: 700 }}>Coming next in this department</summary>
          <ul style={{ marginTop: 8 }}>{d.planned.map((p) => <li key={p}>{p}</li>)}</ul>
        </details>
      )}
      <p className="small muted">{TOPICS.length} topics in the app · every topic shows its sources and review status.</p>
    </div>
  );
}
