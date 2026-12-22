import { Link } from 'react-router-dom';
import { TOPIC_MAP, type Topic } from '../content';
import { MISTAKES } from '../content/mistakes';
import { joinedIds, jointOf } from '../content/tree';
import { BlockView } from './Blocks';
import { Icon } from './Icon';

/** Three common mistakes: what is done wrong, what it leads to, what to do instead. */
export function Mistakes({ topic }: { topic: Topic }) {
  const m = MISTAKES[topic.id];
  if (!m) return null;
  const fig = m.src && (topic.sections ?? []).flatMap((s) => [...s.quick, ...(s.detailed ?? [])]).find((b) => b.t === 'figure' && b.src === m.src);
  return (
    <section className="mistakes" aria-label="Common mistakes">
      <h2><Icon name="TriangleAlert" size={18} /> Common mistakes</h2>
      <ul>
        {m.items.map((x) => (
          <li key={x.wrong}>
            <b>{x.wrong}</b>
            <span>{x.leads}</span>
            <span className="mk-do"><Icon name="Check" size={16} strokeWidth={3} />{x.instead}</span>
          </li>
        ))}
      </ul>
      {fig && <details><summary>See it in a picture<Icon name="ChevronDown" size={18} className="tsec-chev" /></summary><BlockView b={fig} /></details>}
      <small className="credit">{m.from}</small>
    </section>
  );
}

/** Previous and next topic in the reading order. */
export function TopicNav({ id }: { id: string }) {
  const joint = jointOf(id);
  if (!joint) return null;
  const ids = joinedIds(joint);
  const i = ids.indexOf(id);
  const prev = TOPIC_MAP[ids[i - 1]], next = TOPIC_MAP[ids[i + 1]];
  return (
    <nav className="tnav" aria-label="Previous and next topic">
      <div className="mode-label">{joint.name} · {i + 1} of {ids.length}</div>
      <div className="tnav-row">
        {prev && <Link to={`/topic/${prev.id}`}><Icon name="ChevronLeft" size={18} /><span><small>Previous</small><b>{prev.title}</b></span></Link>}
        {next && <Link className="next" to={`/topic/${next.id}`}><span><small>Next</small><b>{next.title}</b></span><Icon name="ChevronRight" size={18} /></Link>}
      </div>
    </nav>
  );
}
