import { facts, fig, quickFig, type Fact, type Part, type PBlock } from './kit';

/** One instrument = one part: a figure, then what it is, how it works, what it is for, which to choose and what to watch. */
export const tool = (id: string, title: string, f: { file: string; cap: string; credit: string; quick?: boolean }, rows: [label: string, text: string, why: string][], refs: string[], extra?: PBlock[]): Part => ({
  id, title, refs,
  blocks: [f.quick ? quickFig(f.file, f.cap, f.credit) : fig(f.file, f.cap, f.credit)],
  more: [facts(...rows.map(([l, t, w]): Fact => [`${l}: ${t}`, w])), ...(extra ?? [])]
});
