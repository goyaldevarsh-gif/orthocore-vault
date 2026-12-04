import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { DEPARTMENTS, DEPT_MAP, TOPICS, topicsIn } from '../content';
import { WORKFLOWS } from '../content/workflows';
import { Icon } from '../components/Icon';
import { SectionTitle, TopicRow } from '../components/ui';
import { SearchBox } from '../components/SearchBox';
import { search } from '../lib/search';
import type { DeptId, Level } from '../content/types';
import { NotFound } from './More';

export function LibraryPage() {
  const ready = DEPARTMENTS.filter((d) => topicsIn(d.id).length > 0);
  const planned = DEPARTMENTS.filter((d) => topicsIn(d.id).length === 0).sort((a, b) => a.phase - b.phase);
  return (
    <div className="stack">
      <h1>Library</h1>
      <SearchBox />
      <SectionTitle icon="BookOpen" title="Available now" />
      <div className="card list">
        {ready.map((d) => (
          <Link key={d.id} to={`/dept/${d.id}`} className="list-item">
            <span className={`ico${d.id === 'casualty' ? ' red' : ''}`}><Icon name={d.icon} /></span>
            <span className="grow"><span className="title">{d.title}</span><span className="small muted" style={{ display: 'block' }}>{d.tagline} · {topicsIn(d.id).length} topics</span></span>
            <Icon name="ChevronRight" className="muted" />
          </Link>
        ))}
        <Link to="/tools" className="list-item">
          <span className="ico"><Icon name="Calculator" /></span>
          <span className="grow"><span className="title">Resident Clinical Toolkit</span><span className="small muted" style={{ display: 'block' }}>Working calculators (more in phase 7)</span></span>
          <Icon name="ChevronRight" className="muted" />
        </Link>
      </div>
      <SectionTitle icon="Clock" title="In development" />
      <p className="small muted" style={{ marginTop: -6 }}>These departments are planned in the order set by the product brief. They contain no content yet, so they are listed honestly rather than filled with placeholders.</p>
      <div className="card list">
        {planned.map((d) => (
          <Link key={d.id} to={`/dept/${d.id}`} className="list-item">
            <span className="ico" style={{ opacity: 0.6 }}><Icon name={d.icon} /></span>
            <span className="grow"><span className="title">{d.title}</span><span className="small muted" style={{ display: 'block' }}>{d.tagline}</span></span>
            <span className="badge phase">Phase {d.phase}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

const LEVELS: Level[] = ['JR1', 'JR2', 'JR3', 'SR'];

export function DepartmentPage() {
  const { id } = useParams();
  const d = DEPT_MAP[id as DeptId];
  const [q, setQ] = useState('');
  const [level, setLevel] = useState<Level | null>(null);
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
  const list = base.filter((t) => (!level || t.levels.includes(level)) && (!region || t.region === region) && (!emerg || t.emergency));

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
        {LEVELS.map((l) => <button key={l} className={`chip${level === l ? ' on' : ''}`} onClick={() => setLevel(level === l ? null : l)}>{l}</button>)}
        {regions.map((r) => <button key={r} className={`chip${region === r ? ' on' : ''}`} onClick={() => setRegion(region === r ? null : r)}>{r}</button>)}
      </div>
      <div className="card list">
        {list.length ? list.map((t) => <TopicRow key={t.id} topic={t} />) : <div className="empty">No topics match these filters.</div>}
      </div>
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
