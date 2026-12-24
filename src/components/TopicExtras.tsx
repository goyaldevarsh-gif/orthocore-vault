import { Link } from 'react-router-dom';
import { TOPIC_MAP, type Topic } from '../content';
import { MISTAKES } from '../content/mistakes';
import { videosOf, type Video } from '../content/videos';
import { pagesOf, PLACE_OF_PAGE } from '../content/curriculum';
import { toggleDone, usePageDone } from '../lib/progress';
import { StarTopic } from './Stars';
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

/** One video: title, what it shows, and who made it. */
export const VideoText = ({ v }: { v: Video }) => (
  <>
    <a href={v.url} target="_blank" rel="noopener noreferrer"><b>{v.title} <Icon name="ExternalLink" size={13} /></b></a>
    <span>{v.note}. {v.access === 'free' ? 'Free to watch.' : 'May need an account or a membership.'}</span>
    <small className="credit">Courtesy: {v.by}. {v.source}.</small>
  </>
);

/** Videos by others: plain links with their maker. They open on the publisher's page. */
export function Videos({ id, open }: { id: string; open?: boolean }) {
  const list = videosOf(id);
  if (!list.length) return null;
  return (
    <details className="kp-fold videos" open={open}>
      <summary><Icon name="Video" size={18} />Videos ({list.length})<Icon name="ChevronDown" size={18} className="tsec-chev" /></summary>
      <ul>
        {list.map((v) => <li key={v.id}><VideoText v={v} /></li>)}
      </ul>
      <Link className="videos-all" to="/videos">Open the video library<Icon name="ChevronRight" size={16} /></Link>
      <p className="credit">We opened every page and checked its title and maker. The videos stay with their publishers and open there.</p>
    </details>
  );
}

/** Previous and next written topic in the same section. */
export function TopicNav({ id }: { id: string }) {
  const place = PLACE_OF_PAGE[id];
  if (!place) return null;
  const ids = pagesOf(place.section);
  const i = ids.indexOf(id);
  const prev = TOPIC_MAP[ids[i - 1]], next = TOPIC_MAP[ids[i + 1]];
  return (
    <nav className="tnav" aria-label="Previous and next topic">
      <div className="mode-label">{place.section.title} · {i + 1} of {ids.length}</div>
      <div className="tnav-row">
        {prev && <Link to={`/topic/${prev.id}`}><Icon name="ChevronLeft" size={18} /><span><small>Previous</small><b>{prev.title}</b></span></Link>}
        {next && <Link className="next" to={`/topic/${next.id}`}><span><small>Next</small><b>{next.title}</b></span><Icon name="ChevronRight" size={18} /></Link>}
      </div>
    </nav>
  );
}

/** The reader's own tick. Opening a topic never completes it. */
export function MarkDone({ id }: { id: string }) {
  const done = usePageDone(id);
  if (!PLACE_OF_PAGE[id]) return null;
  return (
    <div className="done-row">
      <button type="button" className={`btn mark-done${done ? ' on' : ''}`} aria-pressed={done} onClick={() => toggleDone(id)}>
        <Icon name={done ? 'CircleCheck' : 'Check'} size={18} /> {done ? 'Completed' : 'Mark as completed'}
      </button>
      <StarTopic id={id} title={TOPIC_MAP[id]?.title ?? 'this topic'} />
    </div>
  );
}

/** A curriculum topic made of more than one page, such as Hip OA and AVN. */
export function PageSwitch({ id }: { id: string }) {
  const pages = PLACE_OF_PAGE[id]?.topic.pages ?? [];
  if (pages.length < 2) return null;
  return (
    <nav className="pswitch" aria-label="Pages in this topic">
      {pages.map((p) => <Link key={p} to={`/topic/${p}`} className={p === id ? 'on' : ''} aria-current={p === id ? 'page' : undefined}>{TOPIC_MAP[p].title}</Link>)}
    </nav>
  );
}
