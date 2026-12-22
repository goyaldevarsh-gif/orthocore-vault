import type { Block, Section, Topic } from './types';

/** Block kinds that carry the bedside essentials: rules, numbers, steps, red flags, pearls, pathways. */
/** Study aids stay in Quick everywhere: they are what a reader comes back for. */
const AIDS: Block['t'][] = ['gapgrid', 'ladder', 'remember', 'ifthen'];
const ESSENTIAL: Block['t'][] = ['warn', 'pearl', 'steps', 'pathway', ...AIDS];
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
  if (all.length <= 1) return all;
  const keep = all.filter((b) => ESSENTIAL.includes(b.t) || (b.t === 'rec' && KEEP_RECS.includes(s.kind)) || ((b.t === 'figure' || b.t === 'table') && KEEP_VISUALS.includes(s.kind)));
  return keep.length ? keep : all.slice(0, 1);
}

const hasOwnDetailed = (s: Section) => (s.detailed ?? []).length > 0;

/**
 * Quick view when the topic opens with a Quick card: the card is the summary, so each section keeps
 * only red-flag boxes (warnings, pearls) and the tables and figures of classification and decision
 * sections. A figure marked `quick` stays in any section. Sections with nothing left are hidden.
 */
function underCard(s: Section): Block[] {
  const all = [...s.quick, ...(hasOwnDetailed(s) ? (s.detailed ?? []).filter((b) => b.always) : [])];
  return all.filter((b) => (b.t === 'figure' && b.quick) || b.t === 'warn' || b.t === 'pearl' || AIDS.includes(b.t) || ((b.t === 'figure' || b.t === 'table') && KEEP_VISUALS.includes(s.kind)));
}

/** Blocks of a section shown in a reading mode. */
export const visibleBlocks = (s: Section, mode: 'quick' | 'detailed', hasCard = false): Block[] => {
  if (mode === 'quick' && hasCard && s.kind !== 'references') return underCard(s);
  if (hasOwnDetailed(s)) return mode === 'detailed' ? [...s.quick, ...(s.detailed ?? [])] : [...s.quick, ...(s.detailed ?? []).filter((b) => b.always)];
  return mode === 'detailed' ? s.quick : quickSummary(s);
};

/** Section has something extra to show in Detailed. */
export const sectionHasMore = (s: Section, hasCard = false): boolean =>
  hasCard ? underCard(s).length < s.quick.length + (s.detailed ?? []).length
  : hasOwnDetailed(s) ? (s.detailed ?? []).some((b) => !b.always) : quickSummary(s).length < s.quick.length;

/** True when switching to Detailed would show something more somewhere in the topic. */
export const hasDetailedContent = (t: Pick<Topic, 'sections' | 'quickCard'>): boolean => (t.sections ?? []).some((s) => sectionHasMore(s, !!t.quickCard));

export interface QuickPage {
  /** The one tool to use now: gap grid, else a step ladder, else a pathway. */
  hero?: Block;
  /** The one figure that explains the topic. */
  figure?: Block;
  /** Memory lines. */
  remember?: Block;
  /** Everything else worth a tap, shown closed. */
  more: { title: string; block: Block }[];
}

/**
 * Quick view of a topic with a Quick card: one short page instead of a shorter copy of every section.
 * Prose, step-by-step technique, most figures, recommendations and references are Detailed only.
 */
export function quickPage(t: Pick<Topic, 'sections'>): QuickPage {
  const all = (t.sections ?? []).flatMap((s) => [...s.quick, ...(s.detailed ?? [])].map((b) => ({ b, kind: s.kind })));
  const first = (...kinds: Block['t'][]) => all.find((x) => kinds.includes(x.b.t))?.b;
  const hero = first('gapgrid') ?? first('ladder') ?? first('pathway');
  const remember = first('remember');
  const figure = (all.find((x) => x.b.t === 'figure' && x.b.quick) ?? all.find((x) => x.b.t === 'figure' && KEEP_VISUALS.includes(x.kind)))?.b;
  const hasAids = all.some((x) => AIDS.includes(x.b.t));
  const more: QuickPage['more'] = [];
  for (const { b, kind } of all) {
    if (b === hero || b === remember) continue;
    if (b.t === 'ladder' || b.t === 'ifthen') more.push({ title: b.title, block: b });
    else if (b.t === 'remember' && b.title) more.push({ title: b.title, block: b });
    else if (b.t === 'table' && b.caption && KEEP_VISUALS.includes(kind) && !hasAids) more.push({ title: b.caption, block: b });
  }
  return { hero, figure, remember, more };
}

/** What Detailed holds, for the label on the switch. */
export const detailedSize = (t: Pick<Topic, 'sections'>) => ({
  sections: (t.sections ?? []).filter((s) => s.kind !== 'references').length,
  figures: (t.sections ?? []).flatMap((s) => [...s.quick, ...(s.detailed ?? [])]).filter((b) => b.t === 'figure').length
});
