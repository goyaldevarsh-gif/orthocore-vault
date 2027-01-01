import type { Block } from '../types';
import type { Pack } from './kit';
import { RG_CH, RG_FIGS } from './trauma-rg-data';

/**
 * Adds Rockwood and Green 10e figures (user rule: Rockwood first, Koval second) to the matching part of each
 * trauma page. Data is in trauma-rg-data.ts; figure files are public/figures/rg-<chapter>-<number>.webp.
 * A figure already on the page (same file) is never added twice.
 */
const credit = (ch: number, n: number) => {
  const [title, authors] = RG_CH[ch];
  return `Courtesy: Tornetta P III, Ricci WM, Ostrum RF, McKee MD, Ollivere BJ, de Ridder VA (eds). Rockwood and Green’s Fractures in Adults, 10th ed. (Wolters Kluwer, 2025), chapter ${ch} (${title}${authors ? `; ${authors}` : ''}), Figure ${ch}-${n}.`;
};

export function applyRgFigs(packs: Pack[]): Pack[] {
  for (const pk of packs) {
    const list = RG_FIGS[pk.topic.id];
    if (!list) continue;
    const secs = pk.topic.sections ?? [];
    const have = new Set<string>();
    for (const s of secs) for (const b of [...(s.quick ?? []), ...(s.detailed ?? [])]) if (b.t === 'figure') have.add(b.src);
    for (const [sec, ch, n, caption] of list) {
      const src = `figures/rg-${ch}-${n}.webp`;
      if (have.has(src)) continue;
      const target = secs.find((s) => s.id === sec);
      if (!target) throw new Error(`${pk.topic.id}: no section "${sec}" for Rockwood figure ${ch}-${n}`);
      const block = { t: 'figure', src, caption, credit: credit(ch, n) } as Block;
      const quick = target.quick ?? (target.quick = []);
      let at = -1;
      quick.forEach((b, i) => { if (b.t === 'figure') at = i; });
      quick.splice(at >= 0 ? at + 1 : quick.length, 0, block);
      have.add(src);
    }
  }
  return packs;
}
