import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { TOPIC_MAP, PATHWAY_MAP } from '../content';
import { CHECKLIST_MAP } from '../content/checklists';
import { CALCULATORS } from '../content/calculators';
import { VIDEOS } from '../content/videos';
import { FLOW_MAP, type FlowRow, type FlowStage, type FlowStep } from '../content/opflow';
import { BlockView } from '../components/Blocks';
import { Icon } from '../components/Icon';
import { PageHead, RowLink } from '../components/ui';
import { NotFound } from './Misc';

const KEY = 'ocv.flow.done';
const load = (): string[] => { try { return JSON.parse(localStorage.getItem(KEY) ?? '[]'); } catch { return []; } };

export function rowTarget(r: FlowRow): { to: string; title: string } | null {
  switch (r.k ?? 'page') {
    case 'page': { const t = TOPIC_MAP[r.id]; return t ? { to: `/topic/${r.id}${r.s ? `?s=${r.s}` : ''}`, title: t.title } : null; }
    case 'chk': { const c = CHECKLIST_MAP[r.id]; return c ? { to: `/checklists/${r.id}`, title: c.title } : null; }
    case 'calc': { const c = CALCULATORS.find((x) => x.id === r.id); return c ? { to: `/tools/${r.id}`, title: c.title } : null; }
    case 'path': { const p = PATHWAY_MAP[r.id]; return p ? { to: `/pathways/${r.id}`, title: p.title } : null; }
  }
}

/** The figure block of a page, by figure id. Nothing is copied: the page stays the one home of the picture. */
export function findFigure(page: string, fig: string) {
  for (const s of TOPIC_MAP[page]?.sections ?? []) for (const b of [...s.quick, ...(s.detailed ?? [])]) if (b.t === 'figure' && b.src.endsWith(`/${fig}.webp`)) return b;
  return undefined;
}

function Rows({ rows }: { rows: FlowRow[] }) {
  return <div className="list-card">{rows.map((r, i) => { const t = rowTarget(r); return t ? <RowLink key={i} to={t.to} title={r.note} sub={t.title} /> : null; })}</div>;
}

function Gap({ text }: { text: string }) { return <p className="of-gap"><Icon name="AlertTriangle" size={16} /><span><b>Gap.</b> {text}</span></p>; }

/** The swipe-through walkthrough: one big picture per step, a progress bar, the reason, the step's own video. */
function Stepper({ steps }: { steps: FlowStep[] }) {
  const [i, setI] = useState(0);
  const x0 = useRef<number | null>(null);
  const s = steps[i];
  const fig = s.fig && s.figPage ? findFigure(s.figPage, s.fig) : undefined;
  const v = s.video ? VIDEOS.find((q) => q.id === s.video) : undefined;
  const go = (n: number) => setI(Math.max(0, Math.min(steps.length - 1, n)));
  const goRow = s.go ? rowTarget(s.go) : null;
  return (
    <div className="of-step" onTouchStart={(e) => { x0.current = e.touches[0].clientX; }} onTouchEnd={(e) => { if (x0.current === null) return; const d = e.changedTouches[0].clientX - x0.current; x0.current = null; if (Math.abs(d) > 60) go(i + (d < 0 ? 1 : -1)); }}>
      <div className="of-bar" role="progressbar" aria-valuemin={1} aria-valuemax={steps.length} aria-valuenow={i + 1} aria-label="Step">
        {steps.map((_, k) => <button key={k} type="button" className={k < i ? 'done' : k === i ? 'now' : ''} aria-label={`Step ${k + 1}`} onClick={() => go(k)} />)}
      </div>
      <p className="of-count">Step {i + 1} of {steps.length}</p>
      <h3 className="of-title">{s.title}</h3>
      {fig ? <BlockView b={fig} /> : <Gap text={s.noFig ?? 'No sourced picture for this step yet.'} />}
      <p className="of-text">{s.text}</p>
      {s.pitfall && <details className="of-pit"><summary><Icon name="AlertTriangle" size={16} />Pitfall and fix<Icon name="ChevronDown" size={16} className="tsec-chev" /></summary><p>{s.pitfall}</p></details>}
      {v ? <a className="of-video" href={v.url} target="_blank" rel="noreferrer"><Icon name="Video" size={18} /><span><b>{v.title}</b><small>{v.by} · {v.access === 'free' ? 'free' : 'login needed'} · whole video, no timestamp checked</small></span><Icon name="ExternalLink" size={16} /></a> : s.noVideo ? <Gap text={s.noVideo} /> : null}
      {goRow && <Link to={goRow.to} className="of-more">More: {s.go!.note}<Icon name="ChevronRight" size={16} /></Link>}
      <div className="of-nav">
        <button type="button" className="btn" disabled={i === 0} onClick={() => go(i - 1)}><Icon name="ChevronLeft" size={18} />Back</button>
        <button type="button" className="btn primary" disabled={i === steps.length - 1} onClick={() => go(i + 1)}>Next step<Icon name="ChevronRight" size={18} /></button>
      </div>
    </div>
  );
}

function Stage({ flow, st, n, done, toggle }: { flow: string; st: FlowStage; n: number; done: boolean; toggle: () => void }) {
  return (
    <section id={`st-${st.id}`} className="of-stage">
      <header>
        <span className="of-num">{n}</span>
        <div><h2>{st.title}</h2><small>{st.sub}</small></div>
        <button type="button" className={`of-check ${done ? 'on' : ''}`} aria-pressed={done} aria-label={`Mark ${st.title} done`} onClick={toggle}><Icon name="Check" size={18} /></button>
      </header>
      {st.steps && <Stepper key={flow} steps={st.steps} />}
      {st.risks && <div className="of-risks">{st.risks.map((r) => { const t = rowTarget(r.go); return (
        <details key={r.name}><summary>{r.name}<Icon name="ChevronDown" size={16} className="tsec-chev" /></summary>
          <dl><dt>Recognise</dt><dd>{r.spot}</dd><dt>Prevent</dt><dd>{r.prevent}</dd><dt>Manage</dt><dd>{r.fix}</dd></dl>
          {t && <Link to={t.to} className="of-more">{r.go.note}<Icon name="ChevronRight" size={16} /></Link>}
        </details>); })}<p className="of-src">From Atlas of Knee Arthroscopy ch. 3 (pitfalls) and DeLee &amp; Drez ch. 98 and 107, as on the linked page.</p></div>}
      <Rows rows={st.rows} />
      {st.gaps?.map((g) => <Gap key={g} text={g} />)}
    </section>
  );
}

export default function OpFlowPage() {
  const { id = '' } = useParams();
  const flow = FLOW_MAP[id];
  const [done, setDone] = useState<string[]>(load);
  useEffect(() => { document.title = flow ? `${flow.title}: operation flow` : 'Operation flow'; }, [flow]);
  const key = (s: string) => `${id}/${s}`;
  const toggle = (s: string) => setDone((d) => { const n = d.includes(key(s)) ? d.filter((x) => x !== key(s)) : [...d, key(s)]; try { localStorage.setItem(KEY, JSON.stringify(n)); } catch { /* private mode */ } return n; });
  const count = useMemo(() => flow?.stages.filter((s) => done.includes(key(s.id))).length ?? 0, [done, flow]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!flow) return <NotFound />;
  return (
    <div className="page of">
      <PageHead back eyebrow="Operation flow" title={flow.title} sub={flow.sub} />
      <nav className="of-track" aria-label="Stages">
        {flow.stages.map((s, i) => <a key={s.id} href={`#/flow/${id}`} onClick={(e) => { e.preventDefault(); document.getElementById(`st-${s.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }} className={done.includes(key(s.id)) ? 'on' : ''}><b>{i + 1}</b><span>{s.title}</span></a>)}
      </nav>
      <p className="of-prog">{count} of {flow.stages.length} stages done (your own tick, kept on this phone)</p>
      {flow.stages.map((s, i) => <Stage key={s.id} flow={id} st={s} n={i + 1} done={done.includes(key(s.id))} toggle={() => toggle(s.id)} />)}
    </div>
  );
}
