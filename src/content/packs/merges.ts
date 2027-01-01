import type { Block, Section } from '../types';
import type { Pack } from './kit';

/**
 * Pages that were two and are now one. The absorbed page keeps its content as extra parts of the surviving page,
 * its old id keeps working (PAGE_REDIRECTS, used by the router), and its title and search words stay findable
 * as aliases. Never delete the old pack file: the surviving page reads its parts from it.
 *
 * To merge two more pages: add a line to MERGES, drop the absorbed id from the curriculum, and add its old id here.
 */
export interface Merge {
  keep: string;
  absorb: string;
  /** Parts of the absorbed page whose id or heading must change because the surviving page already uses it. */
  rename?: Record<string, { id?: string; title?: string }>;
  /** Heading put above the absorbed key points, in the first absorbed part. */
  keyPointsTitle?: string;
}

export const MERGES: Merge[] = [
  { keep: 'trauma-hand-soft-tissue-guide', absorb: 'opd-hand-infection-guide', rename: { choose: { id: 'deep-space-choose', title: 'Deep space, bite or whitlow: which one, and when' } } },
  { keep: 'rad-choose-test-guide', absorb: 'sports-scan-when-guide', rename: { pick: { id: 'sport-pick', title: 'In a sports injury: pick the test' }, xray: { id: 'sport-xray', title: 'Sports injury: what the X-ray shows and misses' }, ultrasound: { id: 'sport-ultrasound', title: 'Sports injury: ultrasound for tendon and moving views' }, 'ct-mri': { id: 'sport-ct-mri', title: 'Sports injury: CT and MRI' }, region: { id: 'sport-region', title: 'Sports injury by region: which one, and when' } } },
  { keep: 'scopy-instrument-set-guide', absorb: 'scopy-instruments-guide', rename: { shaver: { id: 'safe-shaver', title: 'Safe use: shavers and burrs' }, punches: { id: 'safe-punches', title: 'Safe use: punches, graspers, scissors and knives' }, probe: { id: 'safe-probe', title: 'Safe use: the probe, the spinal needle and cannulas' }, energy: { id: 'safe-energy', title: 'Safe use: cautery and radiofrequency' }, which: { id: 'safe-which', title: 'Shaver, punch or probe: which one, and when' } } }
];

/** Old page id to the page that now holds it. */
export const PAGE_REDIRECTS: Record<string, string> = Object.fromEntries(MERGES.map((m) => [m.absorb, m.keep]));

const uniq = <T,>(a: T[]) => [...new Set(a)];
const noSelfLink = (keepId: string, oldId: string) => (b: Block): boolean => !(b.t === 'link' && (b.to === `/topic/${keepId}` || b.to === `/topic/${oldId}`));

export function applyMerges(packs: Pack[]): void {
  for (const m of MERGES) {
    const ki = packs.findIndex((p) => p.topic.id === m.keep);
    const ai = packs.findIndex((p) => p.topic.id === m.absorb);
    if (ki < 0 || ai < 0) throw new Error(`merge ${m.keep} <- ${m.absorb}: page missing`);
    const keep = packs[ki], extra = packs[ai];
    const drop = noSelfLink(m.keep, m.absorb);
    const mine = new Set((keep.topic.sections ?? []).map((s) => s.id).filter(Boolean));
    const moved: Section[] = (extra.topic.sections ?? []).filter((s) => s.kind === 'guide').map((s, i) => {
      const r = (s.id && m.rename?.[s.id]) || {};
      const id = r.id ?? s.id;
      if (id && mine.has(id)) throw new Error(`merge ${m.keep}: part id "${id}" clashes, rename it`);
      const lead: Block[] = i === 0 ? [
        ...(extra.topic.keyPoints?.length ? [{ t: 'p', text: `From the page “${extra.topic.title}”: ${extra.topic.keyPoints.join(' ')}` } as Block] : []),
        { t: 'list', items: extra.mistakes.items.map((x) => `Mistake: ${x.wrong}. Why it matters: ${x.leads} Instead: ${x.instead}`) } as Block
      ] : [];
      return { ...s, id, title: r.title ?? s.title, quick: s.quick.filter(drop), detailed: [...lead, ...(s.detailed ?? [])].filter(drop) };
    });
    const refs = (keep.topic.sections ?? []).findIndex((s) => s.kind === 'references');
    const sections = [...(keep.topic.sections ?? [])];
    sections.splice(refs < 0 ? sections.length : refs, 0, ...moved);
    const t = keep.topic;
    packs[ki] = {
      ...keep,
      why: { ...extra.why, ...keep.why },
      topic: {
        ...t,
        sections,
        refs: uniq([...(t.refs ?? []), ...(extra.topic.refs ?? [])]),
        badges: uniq([...(t.badges ?? []), ...(extra.topic.badges ?? [])]),
        aliases: uniq([...(t.aliases ?? []), ...(extra.topic.aliases ?? []), extra.topic.title, extra.topic.id]),
        verify: uniq([...(t.verify ?? []), ...(extra.topic.verify ?? [])]),
        summary: `${t.summary}. Also: ${extra.topic.summary.charAt(0).toLowerCase()}${extra.topic.summary.slice(1)}`
      }
    };
    packs.splice(ai, 1);
  }
}
