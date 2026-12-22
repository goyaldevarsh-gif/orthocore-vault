import { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { RefLink } from '../components/Blocks';
import { PageHead, RowLink } from '../components/ui';
import { CLASSIFICATIONS, CLASSIFICATION_GROUPS, CLASSIFICATION_MAP } from '../content/classifications';
import { TOPIC_MAP, isVisibleTopic } from '../content';

const JOINT_LABEL = { knee: 'Knee', hip: 'Hip', both: 'Knee and hip' } as const;
type Filter = 'all' | 'knee' | 'hip';

/** ☰ → Tools → Classifications: every grade on one screen, with what it changes for surgery. */
export function ClassificationsPage() {
  const [f, setF] = useState<Filter>('all');
  const show = (j: 'knee' | 'hip' | 'both') => f === 'all' || j === 'both' || j === f;
  return (
    <div className="page">
      <PageHead back eyebrow="Clinical tools" title="Classifications" sub="Knee and hip arthroplasty. Tap one to see every grade and what it changes." />
      <div className="segmented small" role="group" aria-label="Joint">
        {(['all', 'knee', 'hip'] as Filter[]).map((k) => (
          <button key={k} className={f === k ? 'on' : ''} aria-pressed={f === k} onClick={() => setF(k)}>{k === 'all' ? 'All' : k === 'knee' ? 'Knee' : 'Hip'}</button>
        ))}
      </div>
      {CLASSIFICATION_GROUPS.map((g) => {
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

export function ClassificationPage() {
  const { id = '' } = useParams();
  const c = CLASSIFICATION_MAP[id];
  if (!c) return <Navigate to="/classifications" replace />;
  const topic = c.topic && TOPIC_MAP[c.topic] && isVisibleTopic(c.topic) ? TOPIC_MAP[c.topic] : null;
  return (
    <div className="page">
      <PageHead back eyebrow={`Classification · ${JOINT_LABEL[c.joint]}`} title={c.title} sub={c.sub} />
      <p className="cls-use">{c.use}</p>
      <ol className="cls-grades">
        {c.grades.map((g) => (
          <li key={g.grade} className="cls-grade">
            <span className="cls-badge">{g.grade}</span>
            <div>
              <p>{g.features}</p>
              {g.plan && <p className="cls-plan"><b>Surgery:</b> {g.plan}</p>}
            </div>
          </li>
        ))}
      </ol>
      <div className="row" style={{ gap: 8, flexWrap: 'wrap' }}>{c.refs.map((r) => <RefLink key={r} id={r} />)}</div>
      {topic && <p><Link className="btn ghost" to={`/topic/${topic.id}`}>Read {topic.title}</Link></p>}
      <p className="tiny muted">A teaching summary of the published classification. Check the original paper for research use.</p>
    </div>
  );
}
