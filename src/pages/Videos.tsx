import { useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { VideoText } from '../components/TopicExtras';
import { PageHead } from '../components/ui';
import { TOPIC_MAP } from '../content';
import { VIDEO_GROUPS, VIDEO_MAP, VIDEOS } from '../content/videos';

const JOINTS = [['all', 'All'], ['knee', 'Knee'], ['hip', 'Hip'], ['both', 'Both joints'], ['scopy', 'Arthroscopy']] as const;

/** Every operation and examination video in one place. Filters live in the address, so Back keeps them. */
export function VideosPage() {
  const [params, setParams] = useSearchParams();
  const joint = params.get('j') ?? 'all';
  const free = params.get('free') === '1';
  const at = params.get('v');
  // After the frame: opening a page first scrolls it to the top.
  useEffect(() => {
    if (!at) return;
    const f = requestAnimationFrame(() => document.getElementById(`v-${at}`)?.scrollIntoView({ block: 'center' }));
    return () => cancelAnimationFrame(f);
  }, [at]);
  const set = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    next.delete('v');
    if (value) next.set(key, value); else next.delete(key);
    setParams(next, { replace: true });
  };
  const groups = VIDEO_GROUPS
    .filter((g) => joint === 'all' || g.joint === joint)
    .map((g) => ({ ...g, videos: g.ids.map((id) => VIDEO_MAP[id]).filter((v) => !free || v.access === 'free') }))
    .filter((g) => g.videos.length);
  const count = groups.reduce((n, g) => n + g.videos.length, 0);
  return (
    <div className="page vlib">
      <PageHead title="Video library" sub={`${VIDEOS.length} videos of knee and hip replacement and of arthroscopy, from journals, academies and hospitals.`} />
      <div className="chips" role="group" aria-label="Filter videos">
        {JOINTS.map(([id, label]) => <button key={id} type="button" className={`chip${joint === id ? ' on' : ''}`} aria-pressed={joint === id} onClick={() => set('j', id === 'all' ? '' : id)}>{label}</button>)}
        <button type="button" className={`chip${free ? ' on' : ''}`} aria-pressed={free} onClick={() => set('free', free ? '' : '1')}>Free only</button>
      </div>
      <p className="credit" aria-live="polite">{count} {count === 1 ? 'video' : 'videos'}</p>
      {JOINTS.slice(1).map(([id, label]) => {
        const list = groups.filter((g) => g.joint === id);
        return list.length > 0 && (
          <section key={id} aria-label={label}>
            <h2 className="h2">{label}</h2>
            {list.map((g) => (
              <div key={g.title} className="calc-group">
                <h3 className="drawer-label">{g.title}</h3>
                <ul className="vlist">
                  {g.videos.map((v) => (
                    <li key={v.id} id={`v-${v.id}`} className={at === v.id ? 'on' : ''}>
                      <span className="vplay"><Icon name="Video" size={20} /></span>
                      <div>
                        <VideoText v={v} />
                        <Link className="vread" to={`/topic/${v.topics[0]}`}><Icon name="BookOpen" size={14} />Read: {TOPIC_MAP[v.topics[0]].title}</Link>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>
        );
      })}
      <p className="credit">We opened every page and checked its title and maker. The videos stay with their publishers and open there, so you need the internet.</p>
    </div>
  );
}
