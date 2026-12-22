import { useMemo } from 'react';
import { isLive, type CurriculumTopic } from '../content/curriculum';
import { read, useStored, write } from './storage';
import { useStore } from './store';

/**
 * Reading progress, on this device only. A page is "in progress" once it is opened.
 * It is "completed" only when the reader says so; opening a page never completes it.
 */
const KEY = 'progress.done';
export type Status = 'none' | 'started' | 'done';

/** Pages opened before, kept separately so that clearing "Recently viewed" does not lose progress. */
const STARTED = 'progress.started';
export const markStarted = (page: string) => { const s = read<string[]>(STARTED, []); if (!s.includes(page)) write(STARTED, [...s, page]); };
export const toggleDone = (page: string) => { const d = read<string[]>(KEY, []); write(KEY, d.includes(page) ? d.filter((x) => x !== page) : [...d, page]); };
export const usePageDone = (page: string) => useStored<string[]>(KEY, [])[0].includes(page);

/** Pure. A topic with several pages is completed when every page is. */
export function statusOf(t: CurriculumTopic, done: ReadonlySet<string>, started: ReadonlySet<string>): Status {
  const pages = t.pages ?? [];
  if (pages.length && pages.every((p) => done.has(p))) return 'done';
  return pages.some((p) => done.has(p) || started.has(p)) ? 'started' : 'none';
}

export interface Tally { live: number; total: number; done: number; started: number }

export function useProgress() {
  const [done] = useStored<string[]>(KEY, []);
  const [started] = useStored<string[]>(STARTED, []);
  const recent = useStore((s) => s.recent);
  return useMemo(() => {
    const d = new Set(done);
    const s = new Set([...started, ...recent.map((r) => r.id)]);
    const status = (t: CurriculumTopic) => statusOf(t, d, s);
    const tally = (ts: CurriculumTopic[]): Tally => ({
      live: ts.filter(isLive).length, total: ts.length,
      done: ts.filter((t) => status(t) === 'done').length, started: ts.filter((t) => status(t) === 'started').length
    });
    return { status, tally };
  }, [done, started, recent]);
}

/** "2 of 6 done" once something is completed, else how much of the section is written. */
export const tallyText = (t: Tally) => (t.done ? `${t.done}/${t.live} done` : `${t.live}/${t.total}`);

/** The part of each page that was last on screen in Detailed, by section anchor. The first part and the last part are not kept: there is nothing to continue. */
const PARTS = 'progress.parts';
export const lastPart = (page: string): string | undefined => read<Record<string, string>>(PARTS, {})[page];
export function savePart(page: string, anchor: string | null) {
  const all = read<Record<string, string>>(PARTS, {});
  if ((all[page] ?? null) === anchor) return;
  const { [page]: _old, ...rest } = all;
  write(PARTS, anchor ? { ...rest, [page]: anchor } : rest);
}
export const useParts = () => useStored<Record<string, string>>(PARTS, {})[0];
