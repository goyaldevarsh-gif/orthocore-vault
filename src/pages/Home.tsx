import { Link } from 'react-router-dom';
import { HOME_TILES, DEPT_MAP, TOPIC_MAP, TOPICS } from '../content';
import { TOOLS } from '../content/tools';
import { Icon } from '../components/Icon';
import { SearchBox } from '../components/SearchBox';
import { SectionTitle, TopicRow } from '../components/ui';
import { useStored, KEYS, type Recent } from '../lib/storage';
import { useXp } from '../lib/xp';
import type { Level } from '../content/types';

const LEVELS: Level[] = ['JR1', 'JR2', 'JR3', 'SR'];

function greeting() {
  const h = new Date().getHours();
  return h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
}

export function HomePage() {
  const [level, setLevel] = useStored<Level>(KEYS.level, 'JR1');
  const [recent] = useStored<Recent[]>(KEYS.recentTopics, []);
  const [bookmarks] = useStored<string[]>(KEYS.bookmarks, []);
  const [positions] = useStored<Record<string, { section: string; pct: number }>>(KEYS.position, {});
  const [readSet] = useStored<string[]>(KEYS.read, []);
  const xp = useXp();
  const last = recent.map((r) => TOPIC_MAP[r.id]).find(Boolean);
  const lastPos = last ? positions[last.id] : undefined;
  const startHere = TOPICS.find((t) => t.startHere);

  return (
    <div className="stack">
      <section className="hero">
        <h1>{greeting()}, Doctor</h1>
        <p>The Orthopaedic Resident&apos;s Handbook</p>
        <div className="level" role="radiogroup" aria-label="Your level">
          {LEVELS.map((l) => <button key={l} className={l === level ? 'on' : ''} onClick={() => setLevel(l)} role="radio" aria-checked={l === level}>{l}</button>)}
        </div>
        <SearchBox />
      </section>

      {last ? (
        <Link to={`/topic/${last.id}${lastPos ? `?s=${lastPos.section}` : ''}`} className="card pad" style={{ color: 'inherit' }}>
          <div className="row" style={{ justifyContent: 'space-between' }}>
            <span className="row small" style={{ fontWeight: 700, color: 'var(--teal-d)' }}><Icon name="BookOpen" size={16} /> Continue reading</span>
            <span className="small" style={{ color: 'var(--teal-d)', fontWeight: 700 }}>Resume →</span>
          </div>
          <div style={{ fontWeight: 800, margin: '6px 0' }}>{last.title}</div>
          <div className="progress"><i style={{ width: `${lastPos?.pct ?? 0}%` }} /></div>
        </Link>
      ) : startHere && (
        <Link to={`/topic/${startHere.id}`} className="card pad" style={{ color: 'inherit', borderLeft: '4px solid var(--red)' }}>
          <span className="badge red">Start here</span>
          <div style={{ fontWeight: 800, margin: '6px 0 2px' }}>{startHere.title}</div>
          <div className="small muted">{startHere.summary}</div>
        </Link>
      )}

      <div>
        <SectionTitle icon="LayoutGrid" title="Quick access" />
        <div className="tiles">
          {HOME_TILES.map((t) => {
            const d = t.dept ? DEPT_MAP[t.dept] : undefined;
            const ready = !d || d.phase === 1;
            return (
              <Link key={t.label} to={t.to} className={`card tile${t.dept === 'casualty' ? ' emergency' : ''}`}>
                <span className="ico"><Icon name={t.icon} /></span>
                <span>
                  <span className="label">{t.label}</span>
                  <span className="sub" style={{ display: 'block' }}>{ready ? (d ? `${TOPICS.filter((x) => x.dept === d.id).length} topics` : `${TOOLS.length} tools`) : `Coming · phase ${d!.phase}`}</span>
                </span>
              </Link>
            );
          })}
          <Link to="/workflow/casualty" className="card tile">
            <span className="ico"><Icon name="Route" /></span>
            <span><span className="label">Casualty pathway</span><span className="sub" style={{ display: 'block' }}>Step-by-step workflow</span></span>
          </Link>
        </div>
      </div>

      <div>
        <SectionTitle icon="Calculator" title="Resident toolkit" action={<Link to="/tools" className="small" style={{ fontWeight: 700 }}>View all →</Link>} />
        <div className="tiles">
          {TOOLS.map((t) => (
            <Link key={t.id} to={`/tools/${t.id}`} className="card tile">
              <span className="ico"><Icon name="Calculator" /></span>
              <span><span className="label">{t.title}</span><span className="sub" style={{ display: 'block' }}>{t.short}</span></span>
            </Link>
          ))}
        </div>
      </div>

      <Link to="/progress" className="card pad row" style={{ color: 'inherit' }}>
        <span className="ico"><Icon name="Star" /></span>
        <span className="grow" style={{ flex: 1 }}>
          <b>Level {xp.level} · {xp.xp} XP</b>
          <span className="small muted" style={{ display: 'block' }}>{xp.streak > 0 ? `🔥 ${xp.streak}-day streak` : 'Read a topic today to start a streak'} · {readSet.length}/{TOPICS.length} topics read · {xp.medals.filter((m) => m.earned).length} medals</span>
        </span>
        <Icon name="ChevronRight" className="muted" />
      </Link>

      {recent.length > 0 && (
        <div>
          <SectionTitle icon="Clock" title="Recently viewed" action={<Link to="/bookmarks?tab=recent" className="small" style={{ fontWeight: 700 }}>View all →</Link>} />
          <div className="card list">{recent.slice(0, 3).map((r) => TOPIC_MAP[r.id] && <TopicRow key={r.id} topic={TOPIC_MAP[r.id]} />)}</div>
        </div>
      )}
      {bookmarks.length > 0 && (
        <div>
          <SectionTitle icon="Bookmark" title="Bookmarks" action={<Link to="/bookmarks" className="small" style={{ fontWeight: 700 }}>View all →</Link>} />
          <div className="card list">{bookmarks.slice(0, 3).map((id) => TOPIC_MAP[id] && <TopicRow key={id} topic={TOPIC_MAP[id]} />)}</div>
        </div>
      )}
      <p className="disclaimer">Educational reference for orthopaedic residents. Not a substitute for consultant judgement or institutional protocols. Content marked “Draft” has not yet been reviewed by a consultant. <Link to="/about">Read more</Link></p>
    </div>
  );
}
