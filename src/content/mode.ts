import type { Block, Section, Topic } from './types';

/** Block kinds that carry the bedside essentials: rules, numbers, steps, red flags, pearls, pathways. */
const ESSENTIAL: Block['t'][] = ['warn', 'pearl', 'steps', 'pathway'];
/** Sections where the table or figure is the content (classification, decision) stay in Quick. */
const KEEP_VISUALS: Section['kind'][] = ['classification', 'decision'];
/** Graded recommendations stay in Quick only in the Guidelines section, where they are the content. */
const KEEP_RECS: Section['kind'][] = ['guidelines'];

/**
 * Quick view of a section written as one list of blocks (no separate `detailed` blocks).
 * Keeps the essentials only: red flags, pearls, steps and pathways (plus the tables and figures in
 * classification and decision sections, and the graded recommendations in Guidelines). Prose, long lists and the "why" notes go to Detailed.
 * A one-block section shows in full; a section never ends up empty (it falls back to its first block).
 */
export function quickSummary(s: Section): Block[] {
  const all = s.quick;
  if (all.length <= 1 || s.kind === 'guide') return all; // practical guides are already step-by-step
  const keep = all.filter((b) => ESSENTIAL.includes(b.t) || (b.t === 'rec' && KEEP_RECS.includes(s.kind)) || ((b.t === 'figure' || b.t === 'table') && KEEP_VISUALS.includes(s.kind)));
  return keep.length ? keep : all.slice(0, 1);
}

const hasOwnDetailed = (s: Section) => (s.detailed ?? []).length > 0;

/** Blocks of a section shown in a reading mode. */
export const visibleBlocks = (s: Section, mode: 'quick' | 'detailed'): Block[] => {
  if (hasOwnDetailed(s)) return mode === 'detailed' ? [...s.quick, ...(s.detailed ?? [])] : [...s.quick, ...(s.detailed ?? []).filter((b) => b.always)];
  return mode === 'detailed' ? s.quick : quickSummary(s);
};

/** Section has something extra to show in Detailed. */
export const sectionHasMore = (s: Section): boolean =>
  hasOwnDetailed(s) ? (s.detailed ?? []).some((b) => !b.always) : quickSummary(s).length < s.quick.length;

/** True when switching to Detailed would show something more somewhere in the topic. */
export const hasDetailedContent = (t: Pick<Topic, 'sections'>): boolean => (t.sections ?? []).some(sectionHasMore);
