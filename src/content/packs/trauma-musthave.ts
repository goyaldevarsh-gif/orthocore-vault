import type { Block } from '../types';
import type { Pack } from './kit';
import { KOVAL_CH } from '../courtesy';

/**
 * "Must-have checklist" part added to every adult fracture page (user rule, Dec 31):
 * what an orthopaedic doctor must know and do for that fracture, with complications and aftercare
 * taken from the Handbook of Fractures 6e chapter, and a link to the matching rehab page (no repeat).
 */
export interface Must {
  ch: number; chTitle: string;
  /** [complication, what to watch for and do] */
  comp: [string, string][];
  /** Aftercare lines (timing, weight-bearing, motion). */
  after?: string[];
  /** Rehab pages to link: [topic id, label]. */
  rehab?: [string, string][];
  /** Extra must-have items missing from the page (views, exam, pitfalls). */
  extra?: { title: string; items: string[] }[];
  /** Where Rockwood and Green 10e (first source) gives a different number: [point, Handbook, Rockwood]. */
  diff?: [string, string, string][];
}

export const MUST: Record<string, Must> = {};

export function applyMustHave(packs: Pack[]): Pack[] {
  for (const pk of packs) {
    const m = MUST[pk.topic.id];
    if (!m) continue;
    const blocks: Block[] = [
      { t: 'p', text: 'The points a doctor must know for this injury, kept short. Detail is in the sections above; rehabilitation is on its own page. The numbers below are from the Handbook of Fractures; where we also checked Rockwood and Green, any difference is shown in the second table.' },
      { t: 'table', caption: 'Complications to watch for', head: ['Complication', 'What to watch for and do'], rows: m.comp.map((c) => [c[0], c[1]]), credit: KOVAL_CH(m.ch, m.chTitle) }
    ];
    if (m.diff?.length) blocks.push({ t: 'table', caption: 'Where Rockwood and the Handbook differ (both shown)', head: ['Point', 'Handbook 6e', 'Rockwood and Green 10e'], rows: m.diff.map((d) => [d[0], d[1], d[2]]) });
    for (const e of m.extra ?? []) blocks.push({ t: 'p', text: e.title }, { t: 'list', items: e.items });
    if (m.after?.length) blocks.push({ t: 'p', text: 'Aftercare' }, { t: 'list', items: m.after });
    for (const [to, label] of m.rehab ?? []) blocks.push({ t: 'link', to: `/topic/${to}`, label, sub: 'Phases, what is allowed, when to call the surgeon' });
    const secs = pk.topic.sections ?? [];
    if (!pk.topic.sections) pk.topic.sections = secs;
    const sec = { kind: 'guide' as const, id: 'musthave', title: 'Must-have checklist', quick: blocks, refs: ['koval-hof6'] };
    secs.splice(Math.max(0, secs.length - 1), 0, sec as never);
  }
  return packs;
}
