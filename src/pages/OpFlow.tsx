import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { TOPIC_MAP, PATHWAY_MAP } from '../content';
import { CHECKLIST_MAP } from '../content/checklists';
import { CALCULATORS } from '../content/calculators';
import { VIDEOS } from '../content/videos';
import { FLOWS, FLOW_MAP, type FlowRow, type FlowStage, type FlowStep, type OpFlow } from '../content/opflow';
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
function Stepper({ steps, did, flip }: { steps: FlowStep[]; did: boolean[]; flip: (i: number) => void }) {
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
      {s.tray && <div className="of-tray"><b><Icon name="Wrench" size={15} />In your hand</b><ul>{s.tray.map((t) => <li key={t}>{t}</li>)}</ul><Link to="/topic/scopy-acl-instruments-guide" className="of-more">The tray, tool by tool<Icon name="ChevronRight" size={16} /></Link></div>}
      {s.pearl && <p className="of-chip pearl"><Icon name="Sparkles" size={16} /><span><b>Pearl.</b> {s.pearl}</span></p>}
      {s.bail && <details className="of-pit"><summary><Icon name="ShieldAlert" size={16} />If it goes wrong<Icon name="ChevronDown" size={16} className="tsec-chev" /></summary><p>{s.bail}</p></details>}
      {v ? <a className="of-video" href={v.url} target="_blank" rel="noreferrer"><Icon name="Video" size={18} /><span><b>{v.title}</b><small>{v.by} · {v.access === 'free' ? 'free' : 'login needed'} · whole video, no timestamp checked</small></span><Icon name="ExternalLink" size={16} /></a> : s.noVideo ? <Gap text={s.noVideo} /> : null}
      {goRow && <Link to={goRow.to} className="of-more">More: {s.go!.note}<Icon name="ChevronRight" size={16} /></Link>}
      <button type="button" className={`of-did ${did[i] ? 'on' : ''}`} aria-pressed={did[i]} onClick={() => flip(i)}><Icon name={did[i] ? 'CircleCheck' : 'Circle'} size={18} />{did[i] ? 'Done in my operation' : 'Tick if you did this step (for the note)'}</button>
      <div className="of-nav">
        <button type="button" className="btn" disabled={i === 0} onClick={() => go(i - 1)}><Icon name="ChevronLeft" size={18} />Back</button>
        <button type="button" className="btn primary" disabled={i === steps.length - 1} onClick={() => go(i + 1)}>{i === steps.length - 1 ? 'Last step' : `Next: ${steps[i + 1].title}`}<Icon name="ChevronRight" size={18} /></button>
      </div>
    </div>
  );
}

function Contra({ items }: { items: { t: string; src: string }[] }) {
  return (
    <div className="of-contra"><b><Icon name="AlertTriangle" size={15} />When not to operate</b>
      <ul>{items.map((c) => <li key={c.t}><span>{c.t}<small>{c.src}</small></span></li>)}</ul>
    </div>
  );
}

function Checks({ items }: { items: { t: string; src: string }[] }) {
  const [on, setOn] = useState<string[]>([]);
  return (
    <div className="of-checks"><b><Icon name="CircleCheck" size={15} />Confirm before you close</b>
      <ul>{items.map((c) => <li key={c.t}><button type="button" className={on.includes(c.t) ? 'on' : ''} aria-pressed={on.includes(c.t)} onClick={() => setOn((o) => (o.includes(c.t) ? o.filter((y) => y !== c.t) : [...o, c.t]))}><Icon name={on.includes(c.t) ? 'CircleCheck' : 'Circle'} size={18} /><span>{c.t}<small>{c.src}</small></span></button></li>)}</ul>
    </div>
  );
}

/** Draft operative note from the steps ticked. Nothing is saved or sent: it lives on this screen only. */
function OpNote({ flow, steps, did }: { flow: OpFlow; steps: FlowStep[]; did: boolean[] }) {
  const joint = flow.joint ?? (flow.group === 'Shoulder arthroscopy' ? 'shoulder' : 'knee');
  const [f, setF] = useState({ side: 'right', graft: flow.implant ?? '', fix: flow.fixation ?? '', find: '', close: 'Wounds closed in layers, dressing applied.', comp: 'None.' });
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => setF((x) => ({ ...x, [k]: e.target.value }));
  const body = steps.filter((_, i) => did[i]).map((x) => x.op.replace('{graft}', f.graft || 'implant').replace('{fix}', f.fix || 'details as per the implant record').replace('{side}', f.side));
  const text = [`Procedure: ${flow.title}, ${f.side} ${joint}.`, `Findings: ${f.find || '(write your findings)'}`, `Steps: ${body.length ? body.join(' ') : '(tick the steps you did above)'}`, `Closure: ${f.close}`, `Complications: ${f.comp}`].join('\n');
  const [ok, setOk] = useState(false);
  return (
    <details className="of-note">
      <summary><Icon name="FileText" size={18} />Draft operative note<small>{did.filter(Boolean).length} of {steps.length} steps ticked</small><Icon name="ChevronDown" size={16} className="tsec-chev" /></summary>
      <div className="of-fields">
        <label>Side<select value={f.side} onChange={set('side')}><option>right</option><option>left</option></select></label>
        <label>Graft or implant<input value={f.graft} onChange={set('graft')} /></label>
        <label className="wide">Fixation, sizes, implant details<input value={f.fix} onChange={set('fix')} /></label>
        <label className="wide">Findings<textarea rows={2} value={f.find} onChange={set('find')} /></label>
        <label className="wide">Closure<input value={f.close} onChange={set('close')} /></label>
        <label className="wide">Complications<input value={f.comp} onChange={set('comp')} /></label>
      </div>
      <pre className="of-out">{text}</pre>
      <button type="button" className="btn primary" onClick={() => { void navigator.clipboard?.writeText(text); setOk(true); setTimeout(() => setOk(false), 1800); }}><Icon name={ok ? 'Check' : 'FileText'} size={18} />{ok ? 'Copied' : 'Copy note'}</button>
      <p className="of-src">A starting draft in plain words, written by us, not a hospital template. Check it and add what you did. Nothing you type here is saved or sent.</p>
    </details>
  );
}

/** Sixty seconds before you scrub: the patient and after-draping items of the existing set-up checklist, plus a link to all of it. */
function Scrub() {
  const c = CHECKLIST_MAP['scopy-setup'];
  const [on, setOn] = useState<string[]>([]);
  if (!c) return null;
  const items = c.sections.filter((x) => x.title === 'Patient' || x.title === 'After draping').flatMap((x) => x.items);
  return (
    <details className="of-scrub">
      <summary><Icon name="Clock" size={18} />Before you scrub: 60 seconds<small>{on.length} of {items.length}</small><Icon name="ChevronDown" size={16} className="tsec-chev" /></summary>
      <ul>{items.map((t) => <li key={t}><button type="button" className={on.includes(t) ? 'on' : ''} aria-pressed={on.includes(t)} onClick={() => setOn((o) => (o.includes(t) ? o.filter((y) => y !== t) : [...o, t]))}><Icon name={on.includes(t) ? 'CircleCheck' : 'Circle'} size={18} /><span>{t}</span></button></li>)}</ul>
      <Link to="/checklists/scopy-setup" className="of-more">The full set-up checklist<Icon name="ChevronRight" size={16} /></Link>
    </details>
  );
}

function Stage({ flow, st, n, done, toggle, fl }: { flow: string; st: FlowStage; n: number; done: boolean; toggle: () => void; fl: OpFlow }) {
  const [did, setDid] = useState<boolean[]>(() => (st.steps ?? []).map(() => false));
  return (
    <section id={`st-${st.id}`} className="of-stage">
      <header>
        <span className="of-num">{n}</span>
        <div><h2>{st.title}</h2><small>{st.sub}</small></div>
        <button type="button" className={`of-check ${done ? 'on' : ''}`} aria-pressed={done} aria-label={`Mark ${st.title} done`} onClick={toggle}><Icon name="Check" size={18} /></button>
      </header>
      {st.steps && <><Stepper key={flow} steps={st.steps} did={did} flip={(i) => setDid((d) => d.map((v, k) => (k === i ? !v : v)))} /><OpNote flow={fl} steps={st.steps} did={did} /></>}
      {st.risks && <div className="of-risks">{st.risks.map((r) => { const t = rowTarget(r.go); return (
        <details key={r.name}><summary>{r.name}<Icon name="ChevronDown" size={16} className="tsec-chev" /></summary>
          <dl><dt>Recognise</dt><dd>{r.spot}</dd><dt>Prevent</dt><dd>{r.prevent}</dd><dt>Manage</dt><dd>{r.fix}</dd></dl>
          {t && <Link to={t.to} className="of-more">{r.go.note}<Icon name="ChevronRight" size={16} /></Link>}
        </details>); })}<p className="of-src">From Atlas of Knee Arthroscopy ch. 3 (pitfalls) and DeLee &amp; Drez ch. 98 and 107, as on the linked page.</p></div>}
      {st.contra && <Contra items={st.contra} />}
      {st.checks && <Checks items={st.checks} />}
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
      {id === 'acl' && <Scrub />}
      <p className="of-prog">{count} of {flow.stages.length} stages done (your own tick, kept on this phone)</p>
      {flow.stages.map((s, i) => <Stage key={s.id} flow={id} st={s} n={i + 1} done={done.includes(key(s.id))} toggle={() => toggle(s.id)} fl={flow} />)}
    </div>
  );
}

/** All operation flows, by region. */
export function OpFlowHome() {
  const groups = ['Knee arthroscopy', 'Shoulder arthroscopy', 'Arthroplasty'] as const;
  return (
    <div className="page">
      <PageHead title="Operation flow" sub="One operation from choosing the patient to follow-up: steps with a picture each, the tray, what to do if it goes wrong, and a draft operative note." />
      {groups.map((g) => { const fl = FLOWS.filter((f) => f.group === g); return fl.length ? (
        <section key={g}><h2 className="of-grp">{g}</h2><div className="list-card">{fl.map((f) => <RowLink key={f.id} to={`/flow/${f.id}`} icon="Scissors" title={f.title} sub={f.sub} />)}</div></section>
      ) : null; })}
    </div>
  );
}
