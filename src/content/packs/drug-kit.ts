import type { Tone, VBlock } from '../visuals';
import { cards, dodont, link, pack, quickFig, sequence, table, warn } from './kit';
import type { Fact, Pack, PBlock } from './kit';

/**
 * One drug, one card. A card holds only what an opened book says. A row with nothing from the books is left out,
 * never filled from memory. The dose row always appears: either a dose with its source, or the plain words
 * "not printed in the opened books".
 */
export interface Drug {
  name: string;
  /** Extra words for search (brand-free: generic names, short names). */
  alias?: string[];
  what: string;
  use?: string;
  avoid?: string;
  watch?: string;
  interacts?: string;
  dose?: string;
  tell?: string;
  mistake?: string;
  /** Where the facts on this card come from. */
  src: string;
  extra?: PBlock[];
}

const NO_DOSE = 'Not printed in the opened books. Check your hospital formulary or the current drug reference.';

export const drugCard = (d: Drug): PBlock => table(d.name, ['Question', 'Answer'], [
  ['What it is', d.what],
  ...(d.use ? [['Use it for', d.use]] : []),
  ...(d.avoid ? [['Do not use, or take care', d.avoid]] : []),
  ...(d.watch ? [['Watch for', d.watch]] : []),
  ...(d.interacts ? [['Interactions that matter', d.interacts]] : []),
  ['Dose', d.dose ?? NO_DOSE],
  ...(d.tell ? [['Tell the patient', d.tell]] : []),
  ...(d.mistake ? [['Common mistake', d.mistake]] : [])
], `Source: ${d.src}`);

export interface DrugPageSpec {
  id: string; title: string; place: Parameters<typeof pack>[0]['place'];
  summary: string; aliases: string[]; badges: string[]; basis: string; tagline: string;
  stats: [value: string, label: string, tone: Tone, why?: string][];
  look: Fact[]; act: Fact[]; flags: Fact[]; numbers: Fact[];
  key: [text: string, why: string][];
  glance: VBlock[];
  mistakes: [wrong: string, leads: string, instead: string][];
  from: string; refs: string[]; verify: string[];
  /** Which one, and when: the first lesson. */
  which: { head: string[]; rows: string[][]; credit: string; fig?: { quick: PBlock } ; note?: PBlock[] };
  drugs: Drug[];
  links: [to: string, label: string, sub?: string][];
}

export function drugPage(s: DrugPageSpec): Pack {
  return pack({
    id: s.id, title: s.title, place: s.place, updated: '2026-12-31', summary: s.summary, aliases: s.aliases, badges: s.badges, basis: s.basis, tagline: s.tagline,
    stats: s.stats, look: s.look, act: s.act, flags: s.flags, numbers: s.numbers, key: s.key, glance: s.glance, mistakes: s.mistakes, from: s.from, refs: s.refs,
    verify: [...s.verify, 'A card holds only what the named book prints. A row is left out when no opened book covers it; it is not filled from memory.', 'Drug names, doses and licences differ between countries and change. Check the hospital formulary before prescribing.'],
    parts: [
      { id: 'which', title: 'Which one, and when', blocks: [
        ...(s.which.fig ? [s.which.fig.quick] : []),
        table('Which one, and when', s.which.head, s.which.rows, s.which.credit)
      ], more: s.which.note ?? [] },
      ...s.drugs.map((d) => ({
        id: d.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
        title: d.name,
        blocks: [drugCard(d)],
        ...(d.extra ? { more: d.extra } : {})
      })),
      { id: 'next', title: 'Related pages', blocks: [...s.links.map(([to, l, sub]) => link(to, l, sub))] }
    ]
  });
}

export { cards, dodont, sequence, warn, quickFig };
