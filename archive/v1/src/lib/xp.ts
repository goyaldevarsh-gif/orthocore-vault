import { read, write, useStored } from './storage';
import { TOPICS } from '../content';

/**
 * Light, on-device motivation: XP, a daily streak and medals.
 * Each action earns XP once (keyed), so re-reading or re-ticking cannot farm points.
 * Nothing is sent anywhere.
 */
export interface XpState { events: Record<string, number>; days: string[] }
const KEY = 'xp';
const EMPTY: XpState = { events: {}, days: [] };

export const XP_RULES = {
  read: 10,       // opened and scrolled through a topic
  checklist: 15,  // completed every item of a checklist
  quizRight: 5,   // answered a knowledge-check question correctly (first try)
  flow: 10,       // walked a decision pathway to an END node
  tool: 3         // used a calculator
} as const;

const today = () => new Date().toLocaleDateString('en-CA');

export function award(key: string, points: number) {
  const s = read<XpState>(KEY, EMPTY);
  if (s.events[key] !== undefined) return false;
  const d = today();
  write<XpState>(KEY, { events: { ...s.events, [key]: points }, days: s.days.includes(d) ? s.days : [...s.days, d].slice(-400) });
  return true;
}

export function totalXp(s: XpState) { return Object.values(s.events).reduce((a, b) => a + b, 0); }

/** Consecutive days with activity, ending today or yesterday. */
export function streak(days: string[], now = new Date()): number {
  const set = new Set(days);
  const d = new Date(now);
  if (!set.has(d.toLocaleDateString('en-CA'))) d.setDate(d.getDate() - 1);
  let n = 0;
  while (set.has(d.toLocaleDateString('en-CA'))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}

export const levelFor = (xp: number) => ({ level: Math.floor(xp / 100) + 1, into: xp % 100 });

export interface Medal { id: string; title: string; desc: string; earned: boolean }

export function medals(s: XpState): Medal[] {
  const keys = Object.keys(s.events);
  const readIds = keys.filter((k) => k.startsWith('read:')).map((k) => k.slice(5));
  const casualty = TOPICS.filter((t) => t.dept === 'casualty');
  const st = Math.max(streak(s.days), 0);
  const count = (p: string) => keys.filter((k) => k.startsWith(p)).length;
  return [
    { id: 'first', title: 'First Steps', desc: 'Read your first topic', earned: readIds.length >= 1 },
    { id: 'atls', title: 'Trauma Ready', desc: 'Read the primary survey topic', earned: readIds.includes('primary-survey') },
    { id: 'casualty', title: 'Casualty Complete', desc: `Read all ${casualty.length} Casualty topics`, earned: casualty.every((t) => readIds.includes(t.id)) },
    { id: 'check5', title: 'Checklist Habit', desc: 'Complete 5 checklists', earned: count('checklist:') >= 5 },
    { id: 'quiz10', title: 'Sharp Mind', desc: 'Answer 10 knowledge checks correctly', earned: count('quiz:') >= 10 },
    { id: 'flow5', title: 'Decision Maker', desc: 'Walk 5 decision pathways to the end', earned: count('flow:') >= 5 },
    { id: 'streak3', title: '3-Day Streak', desc: 'Use the app 3 days in a row', earned: st >= 3 },
    { id: 'streak7', title: '7-Day Streak', desc: 'Use the app 7 days in a row', earned: st >= 7 }
  ];
}

export function useXp() {
  const [s] = useStored<XpState>(KEY, EMPTY);
  const xp = totalXp(s);
  return { state: s, xp, streak: streak(s.days), ...levelFor(xp), medals: medals(s) };
}
