import { DEPT_MAP, TOPICS } from '../content';
import type { Topic } from '../content/types';
import { TOOLS, type ToolDef } from '../content/tools';
import { blockText, sectionBlocks, topicText } from './text';

/**
 * Weighted client-side search with an orthopaedic abbreviation / spelling table.
 * Pattern adapted from the user's ObGynVault: every query word must match somewhere;
 * title > aliases > tags > section titles > body. Results carry the best-matching
 * line and the section to jump to.
 */
export const norm = (s: string) => s.toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/[^\p{L}\p{N}\s]/gu, ' ');

export const SYNONYMS: Record<string, string[]> = {
  atls: ['primary survey', 'trauma'], abcde: ['primary survey'], xabcde: ['primary survey'],
  dco: ['damage control'], etc: ['early total care'], eac: ['early appropriate care'],
  acs: ['compartment syndrome'], fasciotomy: ['compartment syndrome'], compartment: ['compartment syndrome'],
  gustilo: ['open fracture'], compound: ['open fracture'], open: ['open fracture'],
  nv: ['neurovascular'], nvi: ['neurovascular'], abi: ['ankle brachial'], mrc: ['muscle power'],
  sbar: ['handover', 'referral'], atmist: ['handover'], ample: ['secondary survey'],
  txa: ['tranexamic acid'], tranexamic: ['tranexamic acid'], mtp: ['major haemorrhage'],
  rhabdo: ['rhabdomyolysis'], ck: ['creatine kinase', 'rhabdomyolysis'], crush: ['crush'],
  binder: ['pelvic binder'], pelvis: ['pelvic'], apc: ['anteroposterior compression'], lc: ['lateral compression'],
  cspine: ['cervical spine'], c: ['cervical'], nexus: ['nexus'], sci: ['spinal cord'], asia: ['isncsci'],
  gcs: ['glasgow'], si: ['shock index'], shock: ['shock'],
  pop: ['plaster'], slab: ['slab', 'splint'], backslab: ['splint'], thomas: ['traction splint'],
  dislocation: ['dislocation', 'reduction'], reduce: ['reduction'], relocation: ['reduction'],
  tibia: ['tibial', 'tibia'], femur: ['femoral', 'femur'], humerus: ['humeral', 'humerus'],
  haemorrhage: ['haemorrhage', 'hemorrhage', 'bleeding'], hemorrhage: ['haemorrhage'], bleeding: ['haemorrhage'],
  anemia: ['anaemia'], edema: ['oedema'], orthopedic: ['orthopaedic'], ischemia: ['ischaemia'], ischemic: ['ischaemic'],
  xray: ['x ray', 'radiograph'], radiograph: ['x ray'], ct: ['ct'], mri: ['mri']
};

const words = (raw: string) => norm(raw).split(/\s+/).filter(Boolean);
const alts = (term: string) => [term, ...(SYNONYMS[term] ?? []).map(norm)];

function matchWeight(text: string, a: string, weight: number): number {
  const t = norm(text);
  const multi = a.includes(' ');
  if (t === a) return weight * 3;
  const tw = t.split(/\s+/);
  if (!multi && a.length > 2 && tw.some((w) => w.startsWith(a))) return weight * 2;
  if (!multi && a.length <= 2 && tw.includes(a)) return weight * 2;
  if ((multi || a.length > 2) && t.includes(a)) return weight;
  return 0;
}

function score(terms: string[], fields: Array<[string, number]>): number {
  let total = 0;
  for (const term of terms) {
    let best = 0;
    for (const [text, w] of fields) for (const a of alts(term)) best = Math.max(best, matchWeight(text, a, w));
    if (!best) return 0;
    total += best;
  }
  return total;
}

const BODY = new Map(TOPICS.map((t) => [t.id, topicText(t)]));

export interface TopicHit { kind: 'topic'; topic: Topic; score: number; snippet?: { text: string; section: string; anchor: string } }
export interface ToolHit { kind: 'tool'; tool: ToolDef; score: number }
export type Hit = TopicHit | ToolHit;

export function snippetFor(t: Topic, raw: string): TopicHit['snippet'] {
  const terms = words(raw);
  if (!terms.length) return undefined;
  const hits = (s: string) => {
    const n = norm(s);
    return terms.every((term) => alts(term).some((a) => (a.length <= 2 ? n.split(/\s+/).includes(a) : n.includes(a))));
  };
  if (hits(t.title) || (t.aliases ?? []).some(hits)) return undefined;
  for (const s of t.sections) {
    if (hits(s.title)) return { text: s.title, section: s.title, anchor: s.id };
    for (const b of sectionBlocks(s)) {
      const txt = blockText(b);
      if (!hits(txt)) continue;
      // Prefer the specific sentence / row that matches.
      const pieces = txt.split(/(?<=[.;])\s+/);
      const piece = pieces.find(hits) ?? txt;
      return { text: piece.length > 180 ? piece.slice(0, 177) + '…' : piece, section: s.title, anchor: s.id };
    }
  }
  return undefined;
}

export function search(raw: string, dept?: string): Hit[] {
  const terms = words(raw);
  if (!terms.length) return [];
  const out: Hit[] = [];
  for (const t of TOPICS) {
    if (dept && t.dept !== dept) continue;
    const s = score(terms, [
      [t.title, 10],
      ...(t.aliases ?? []).map((a) => [a, 9] as [string, number]),
      ...(t.tags ?? []).map((a) => [a, 6] as [string, number]),
      [t.summary, 4],
      [t.region ?? '', 4],
      [DEPT_MAP[t.dept].title, 2],
      ...t.sections.map((x) => [x.title, 3] as [string, number]),
      [BODY.get(t.id) ?? '', 1]
    ]);
    if (s) out.push({ kind: 'topic', topic: t, score: s + (t.emergency ? 0.5 : 0), snippet: snippetFor(t, raw) });
  }
  if (!dept) {
    for (const tool of TOOLS) {
      const s = score(terms, [[tool.title, 10], [tool.short, 4], ...tool.terms.map((x) => [x, 9] as [string, number])]);
      if (s) out.push({ kind: 'tool', tool, score: s + 1 });
    }
  }
  return out.sort((a, b) => b.score - a.score);
}

/** Predictive suggestions while typing: topic titles and aliases that start with / contain the query. */
export function suggest(raw: string, max = 6): { label: string; to: string }[] {
  const q = norm(raw).trim();
  if (q.length < 2) return [];
  const seen = new Set<string>();
  const out: { label: string; to: string; rank: number }[] = [];
  for (const t of TOPICS) {
    for (const label of [t.title, ...(t.aliases ?? [])]) {
      const n = norm(label);
      const rank = n.startsWith(q) ? 0 : n.split(/\s+/).some((w) => w.startsWith(q)) ? 1 : n.includes(q) ? 2 : -1;
      if (rank < 0 || seen.has(t.id)) continue;
      seen.add(t.id);
      out.push({ label: label === t.title ? t.title : `${label} → ${t.title}`, to: `/topic/${t.id}`, rank });
    }
  }
  for (const tool of TOOLS) {
    if ([tool.title, ...tool.terms].some((x) => norm(x).includes(q))) out.push({ label: tool.title, to: `/tools/${tool.id}`, rank: 1 });
  }
  return out.sort((a, b) => a.rank - b.rank).slice(0, max).map(({ label, to }) => ({ label, to }));
}

export const COMMON_SEARCHES = ['ATLS', 'Open fracture', 'Compartment syndrome', 'Pelvic binder', 'GCS', 'Knee dislocation'];
