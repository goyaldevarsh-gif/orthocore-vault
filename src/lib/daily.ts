import { FULL_TOPICS } from '../content';
import type { Topic } from '../content';
import { read, useStored, write } from './storage';

/**
 * Topic of Today: one topic a day, the same for everyone on the same date, rotating through every finished topic.
 * Points, streak and medals live on this device only and never touch search or topic loading.
 */
export interface Daily {
  /** Dates (YYYY-MM-DD, local) on which the day's topic was finished. */
  days: string[];
  points: number;
  best: number;
  /** User turned the Home card off in Settings. */
  hidden: boolean;
}
const KEY = 'daily';
const EMPTY: Daily = { days: [], points: 0, best: 0, hidden: false };

export const POINTS_PER_TOPIC = 10;
/** Streak lengths that earn a medal, with the bonus points awarded when first reached. */
export const MEDALS = [
  { days: 3, name: 'Bronze', bonus: 10 },
  { days: 7, name: 'Silver', bonus: 20 },
  { days: 14, name: 'Gold', bonus: 30 },
  { days: 30, name: 'Platinum', bonus: 50 }
] as const;

export const dateKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const dayNumber = (key: string) => { const [y, m, d] = key.split('-').map(Number); return Math.round(Date.UTC(y, m - 1, d) / 86400000); };
const addDays = (key: string, n: number) => { const [y, m, d] = key.split('-').map(Number); return dateKey(new Date(y, m - 1, d + n)); };

/** Small stable hash so the rotation looks mixed, not alphabetical, but never changes between devices. */
function hash(s: string) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }

export function topicForDay(key: string, pool: Topic[] = FULL_TOPICS): Topic | undefined {
  if (!pool.length) return undefined;
  const order = [...pool].sort((a, b) => hash(a.id) - hash(b.id) || a.id.localeCompare(b.id));
  return order[((dayNumber(key) % order.length) + order.length) % order.length];
}

/** Days in a row ending today (or yesterday, if today is not finished yet). */
export function streakOf(days: string[], today: string): number {
  const set = new Set(days);
  let cur = set.has(today) ? today : addDays(today, -1);
  let n = 0;
  while (set.has(cur)) { n++; cur = addDays(cur, -1); }
  return n;
}

export const medalsFor = (best: number) => MEDALS.filter((m) => best >= m.days);

/** Pure: state after finishing today's topic. Finishing twice in a day changes nothing. */
export function finishDay(s: Daily, today: string): { state: Daily; gained: number; medal?: string } {
  if (s.days.includes(today)) return { state: s, gained: 0 };
  const days = [...s.days, today].sort().slice(-400);
  const streak = streakOf(days, today);
  const medal = MEDALS.find((m) => m.days === streak && s.best < streak);
  const gained = POINTS_PER_TOPIC + (medal?.bonus ?? 0);
  return { state: { ...s, days, points: s.points + gained, best: Math.max(s.best, streak) }, gained, medal: medal?.name };
}

export const useDaily = () => useStored<Daily>(KEY, EMPTY);
export const readDaily = () => read<Daily>(KEY, EMPTY);
export function completeToday(today = dateKey()) {
  const r = finishDay(readDaily(), today);
  if (r.gained) write(KEY, r.state);
  return r;
}
export const setDailyHidden = (hidden: boolean) => write(KEY, { ...readDaily(), hidden });

/* ---------- App tour flag ---------- */
export const useTourDone = () => useStored<boolean>('tour.done', false);
export const setTourDone = (v: boolean) => write('tour.done', v);
