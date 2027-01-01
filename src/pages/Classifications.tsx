import { useState } from 'react';
import { Link, Navigate, useParams, useSearchParams } from 'react-router-dom';
import { RefLink } from '../components/Blocks';
import { TermsBox } from '../components/TermsBox';
import { PageHead, RowLink } from '../components/ui';
import { CLASSIFICATIONS, CLASSIFICATION_GROUPS, CLASSIFICATION_MAP, type ClsFigure } from '../content/classifications';
import { TRAUMA_GROUPS } from '../content/classifications-trauma';
import { SCOPY_GROUPS } from '../content/classifications-scopy';
import { METABOLIC_GROUPS } from '../content/classifications-metabolic';
import { INFECTION_GROUPS } from '../content/classifications-infection';
import { ONCOLOGY_GROUPS } from '../content/classifications-oncology';
import { ZoomFigure } from '../components/Interactive';
import { Icon } from '../components/Icon';
import { TOPIC_MAP, isVisibleTopic } from '../content';

const JOINT_LABEL = { knee: 'Knee', hip: 'Hip', both: 'Knee and hip', trauma: 'Trauma', scopy: 'Arthroscopy', metabolic: 'Bone and joint disease' } as const;
type Filter = 'all' | 'knee' | 'hip' | 'trauma' | 'scopy';
type J = 'knee' | 'hip' | 'both' | 'trauma' | 'scopy' | 'metabolic';

/** ☰ → Tools → Classifications: every grade on one screen, with what it changes for surgery. */
export function ClassificationsPage() {
  const [q] = useSearchParams();
  const [f, setF] = useState<Filter>(q.get('j') === 'trauma' ? 'trauma' : q.get('j') === 'scopy' ? 'scopy' : 'all');
  const show = (j: J) => f === 'all' || (j !== 'metabolic' && (f === 'trauma' || f === 'scopy' ? j === f : j === 'both' || j === f));
  return (
    <div className="page">
      <PageHead back eyebrow="Clinical tools" title="Classifications" sub="Knee and hip arthroplasty, trauma and arthroscopy. Tap one to see every grade and what it changes." />
      <div className="segmented small" role="group" aria-label="Joint">
        {(['all', 'knee', 'hip', 'trauma', 'scopy'] as Filter[]).map((k) => (
          <button key={k} className={f === k ? 'on' : ''} aria-pressed={f === k} onClick={() => setF(k)}>{k === 'all' ? 'All' : k === 'knee' ? 'Knee' : k === 'hip' ? 'Hip' : k === 'scopy' ? 'Scopy' : 'Trauma'}</button>
        ))}
      </div>
      {[...CLASSIFICATION_GROUPS, ...TRAUMA_GROUPS, ...SCOPY_GROUPS, ...METABOLIC_GROUPS, ...INFECTION_GROUPS, ...ONCOLOGY_GROUPS].map((g) => {
        const list = CLASSIFICATIONS.filter((c) => c.group === g && show(c.joint));
        if (!list.length) return null;
        return (
          <div key={g} className="calc-group">
            <p className="drawer-label">{g}</p>
            <div className="list-card">{list.map((c) => <RowLink key={c.id} to={`/classifications/${c.id}`} title={c.title} sub={`${JOINT_LABEL[c.joint]} · ${c.sub}`} />)}</div>
          </div>
        );
      })}
    </div>
  );
}

const badgeColour = (i: number, n: number) => `hsl(${Math.round(170 - (n <= 1 ? 0 : i / (n - 1)) * 160)} 62% 36%)`;

/** A drawn figure with evenly spaced panels: tap a panel to pick that grade, or pick a grade to light up its panel. */
function PanelFigure({ fig, panelOf, sel, onPick }: { fig: ClsFigure; panelOf: (g: number) => number; sel: number | null; onPick: (grade: number) => void }) {
  const n = fig.panels ?? 1;
  const w = 580 / n;
  const selPanel = sel === null ? -1 : panelOf(sel);
  return (
    <figure className="figure">
      <div className="figure-art cls-panels">
        <img src={fig.src} alt={fig.caption} loading="lazy" />
        {Array.from({ length: n }, (_, p) => (
          <button key={p} type="button" className={`cls-panel${selPanel === p ? ' on' : ''}`} aria-label={`Show grade ${p + 1}`}
            style={{ left: `${(10 + p * w) / 6}%`, width: `${w / 6}%` }}
            onClick={() => { const g = Array.from({ length: 99 }, (_, i) => i).find((i) => i < 99 && panelOf(i) === p); if (g !== undefined) onPick(g); }} />
        ))}
      </div>
      <figcaption>{fig.caption}<small className="credit">{fig.credit}</small></figcaption>
    </figure>
  );
}

export function ClassificationPage() {
  const { id = '' } = useParams();
  const c = CLASSIFICATION_MAP[id];
  const [sel, setSel] = useState<number | null>(null);
  if (!c) return <Navigate to="/classifications" replace />;
  const topic = c.topic && TOPIC_MAP[c.topic] && isVisibleTopic(c.topic) ? TOPIC_MAP[c.topic] : null;
  const panelOf = (g: number) => (c.panelMap ? c.panelMap[g] ?? -1 : g);
  const n = c.grades.length;
  return (
    <div className="page">
      <PageHead back eyebrow={`Classification · ${JOINT_LABEL[c.joint]}`} title={c.title} sub={c.sub} />
      <TermsBox content={c} />
      {c.hook && <p className="cls-hook"><Icon name="Lightbulb" size={18} /><span><b>Remember</b> {c.hook}</span></p>}
      {c.figures?.map((f) => f.panels
        ? <PanelFigure key={f.src} fig={f} panelOf={(g) => panelOf(Math.min(g, n - 1))} sel={sel} onPick={(g) => setSel(Math.min(g, n - 1))} />
        : <ZoomFigure key={f.src} src={f.src} caption={f.caption} credit={f.credit} />)}
      <p className="cls-use">{c.use}</p>
      <ol className="cls-grades">
        {c.grades.map((g, i) => (
          <li key={g.grade}>
            <button type="button" className={`cls-grade${sel === i ? ' on' : ''}`} aria-pressed={sel === i} onClick={() => setSel(sel === i ? null : i)}>
              <span className={`cls-badge${g.grade.length > 6 ? ' word' : ''}`} style={{ background: badgeColour(i, n) }}>{g.grade}</span>
              <span className="cls-text">
                <span>{g.features}</span>
                {g.plan && <span className="cls-plan"><b>Surgery:</b> {g.plan}</span>}
              </span>
            </button>
          </li>
        ))}
      </ol>
      <div className="row" style={{ gap: 8, flexWrap: 'wrap' }}>{c.refs.map((r) => <RefLink key={r} id={r} />)}</div>
      {topic && <p><Link className="btn ghost" to={`/topic/${topic.id}`}>Read {topic.title}</Link></p>}
      <p className="tiny muted">A teaching summary of the published classification. Check the original paper for research use.</p>
    </div>
  );
}
