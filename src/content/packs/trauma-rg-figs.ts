import type { Block } from '../types';
import type { Pack } from './kit';
import { RG_CH, RG_FIGS } from './trauma-rg-data';
import { KV_CH, KV_FIGS } from './trauma-kv-data';
import { RW_CH, RW_FIGS } from './trauma-rw-data';

/**
 * Adds Rockwood and Green 10e figures (first source) and Handbook of Fractures 6e figures (second source)
 * to the matching part of each trauma page (user rule, Jan 1). Data is in trauma-rg-data.ts and
 * trauma-kv-data.ts; files are public/figures/rg-<chapter>-<number>.webp and kv-<chapter>-<number>.webp.
 * A figure already on the page (same file) is never added twice.
 */
const rgCredit = (ch: number, n: number) => {
  const [title, authors] = RG_CH[ch];
  return `Courtesy: Tornetta P III, Ricci WM, Ostrum RF, McKee MD, Ollivere BJ, de Ridder VA (eds). Rockwood and Green’s Fractures in Adults, 10th ed. (Wolters Kluwer, 2025), chapter ${ch} (${title}${authors ? `; ${authors}` : ''}), Figure ${ch}-${n}.`;
};
const kvCredit = (ch: number, n: number) =>
  `Courtesy: Egol KA, Koval KJ, Zuckerman JD. Handbook of Fractures, 6th ed. (Wolters Kluwer, 2020), chapter ${ch} (${KV_CH[ch]}), Figure ${ch}.${n}.`;

const rwCredit = (ch: number, n: number) => {
  const [title, authors] = RW_CH[ch];
  return `Courtesy: Flynn JM, Skaggs DL, Waters PM (eds). Rockwood and Wilkins’ Fractures in Children, 9th ed. (Wolters Kluwer), chapter ${ch} (${title}; ${authors}), Figure ${ch}-${n}.`;
};

type Item = { file: string; sec: string; caption: string; credit: string };

export function applyRgFigs(packs: Pack[]): Pack[] {
  for (const pk of packs) {
    const list: Item[] = [
      ...(RG_FIGS[pk.topic.id] ?? []).map(([sec, ch, n, caption]) => ({ file: `rg-${ch}-${n}`, sec, caption, credit: rgCredit(ch, n) })),
      ...(RW_FIGS[pk.topic.id] ?? []).map(([sec, ch, n, caption]) => ({ file: `rw-${ch}-${n}`, sec, caption, credit: rwCredit(ch, n) })),
      ...(KV_FIGS[pk.topic.id] ?? []).map(([sec, ch, n, caption]) => ({ file: `kv-${ch}-${n}`, sec, caption, credit: kvCredit(ch, n) }))
    ];
    if (!list.length) continue;
    const secs = pk.topic.sections ?? [];
    const have = new Set<string>();
    for (const s of secs) for (const b of [...(s.quick ?? []), ...(s.detailed ?? [])]) if (b.t === 'figure') have.add(b.src);
    for (const it of list) {
      const src = `figures/${it.file}.webp`;
      if (have.has(src)) continue;
      const target = secs.find((s) => s.id === it.sec);
      if (!target) throw new Error(`${pk.topic.id}: no section "${it.sec}" for figure ${it.file}`);
      const block = { t: 'figure', src, caption: it.caption, credit: it.credit } as Block;
      const quick = target.quick ?? (target.quick = []);
      let at = -1;
      quick.forEach((b, i) => { if (b.t === 'figure') at = i; });
      quick.splice(at >= 0 ? at + 1 : quick.length, 0, block);
      have.add(src);
    }
  }
  return packs;
}
