import { read, write } from './storage';

/** Written Expert AI answers per doctor per day. A client-side courtesy cap; budget alerts and App Check are the real limits. */
export const AI_DAILY_LIMIT = Number(import.meta.env.VITE_AI_DAILY_LIMIT) || 250;
const KEY = 'ai.quota';
const today = () => new Date().toISOString().slice(0, 10);

export function aiUsedToday() {
  const q = read<{ day: string; n: number }>(KEY, { day: '', n: 0 });
  return q.day === today() ? q.n : 0;
}
export const aiLeftToday = () => Math.max(0, AI_DAILY_LIMIT - aiUsedToday());
export const aiCountOne = () => write(KEY, { day: today(), n: aiUsedToday() + 1 });
