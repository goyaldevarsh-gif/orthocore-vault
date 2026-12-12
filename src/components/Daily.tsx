import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from './Icon';
import { TOPIC_MAP } from '../content';
import { dateKey, medalsFor, completeToday, streakOf, topicForDay, useDaily, POINTS_PER_TOPIC } from '../lib/daily';
import { toast } from './ui';

/** Slim card on Home: today's topic, and a tick once it is finished. Hidden from Settings. */
export function DailyCard() {
  const [d] = useDaily();
  const today = dateKey();
  const topic = topicForDay(today);
  if (!topic || d.hidden) return null;
  const done = d.days.includes(today);
  const streak = streakOf(d.days, today);
  return (
    <Link to={`/topic/${topic.id}`} className={`daily-card${done ? ' done' : ''}`} data-tour="today" aria-label={`Topic of Today: ${topic.title}${done ? ', finished' : ''}`}>
      <span className="daily-ico"><Icon name={done ? 'Check' : 'Flame'} size={20} strokeWidth={2} /></span>
      <span className="grow">
        <small>{done ? 'Topic of Today · done' : 'Topic of Today'}</small>
        <b>{topic.title}</b>
      </span>
      {done
        ? <span className="daily-pill">{streak > 1 ? `${streak}-day streak` : `${d.points} pts`}</span>
        : <span className="daily-pill">+{POINTS_PER_TOPIC} pts</span>}
    </Link>
  );
}

const MIN_SECONDS = 30;

/**
 * At the end of today's topic. The button unlocks after the page has been open for 30 seconds
 * and the reader has scrolled to this card, so a tap-through earns nothing.
 */
export function DailyFinish({ topicId }: { topicId: string }) {
  const [d] = useDaily();
  const today = dateKey();
  const isToday = topicForDay(today)?.id === topicId;
  const [secs, setSecs] = useState(0);
  const [seen, setSeen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const done = d.days.includes(today);
  useEffect(() => {
    if (!isToday || done) return;
    const t = setInterval(() => { if (!document.hidden) setSecs((s) => s + 1); }, 1000);
    return () => clearInterval(t);
  }, [isToday, done]);
  useEffect(() => {
    if (!isToday || done || !ref.current || typeof IntersectionObserver === 'undefined') { setSeen(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) setSeen(true); }, { threshold: 0.6 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [isToday, done]);
  if (!isToday || !TOPIC_MAP[topicId]) return null;

  if (done) {
    return (
      <div className="daily-finish done" ref={ref}>
        <Icon name="Trophy" size={20} />
        <span><b>Topic of Today finished</b><small>{d.points} points · {streakOf(d.days, today)}-day streak{medalsFor(d.best).length ? ` · ${medalsFor(d.best).map((m) => m.name).join(', ')} medal` : ''}</small></span>
      </div>
    );
  }
  const ready = seen && secs >= MIN_SECONDS;
  const finish = () => {
    const r = completeToday(today);
    toast(r.medal ? `+${r.gained} points. ${r.medal} medal earned!` : `+${r.gained} points. Topic of Today done.`);
  };
  return (
    <div className="daily-finish" ref={ref}>
      <Icon name="Flame" size={20} />
      <span className="grow"><b>This is today's topic</b><small>{ready ? 'Finished reading? Collect your points.' : seen ? `Keep reading… unlocks in ${Math.max(0, MIN_SECONDS - secs)}s` : 'Read to the end to unlock your points.'}</small></span>
      <button className="btn primary" disabled={!ready} onClick={finish}>+{POINTS_PER_TOPIC} pts</button>
    </div>
  );
}
