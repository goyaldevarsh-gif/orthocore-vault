import { DEPT_MAP, TOPICS } from '../content';
import type { Block, Topic } from '../content/types';
import { TOOLS, type ToolDef } from '../content/tools';
import { CLASSIFICATIONS, CLASS_REGIONS, type Classification } from '../content/classifications';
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
export interface ClassHit { kind: 'classification'; c: Classification; score: number }
export type Hit = TopicHit | ToolHit | ClassHit;

const REGION_TITLE = Object.fromEntries(CLASS_REGIONS.map((r) => [r.id, r.title]));

/** Classifications by name, eponym, site, region and grade text. */
export function searchClassifications(raw: string): Classification[] {
  const terms = words(raw);
  if (!terms.length) return [];
  return CLASSIFICATIONS
    .map((c) => ({ c, s: score(terms, [[c.name, 10], ...(c.also ?? []).map((a) => [a, 9] as [string, number]), [c.site, 6], [REGION_TITLE[c.region] ?? '', 3], [c.use, 2], ...c.grades.map((g) => [`${g.g} ${g.d}`, 1] as [string, number])]) }))
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s)
    .map((x) => x.c);
}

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
  if (!dept) {
    for (const c of searchClassifications(raw)) {
      const s = score(terms, [[c.name, 10], ...(c.also ?? []).map((a) => [a, 9] as [string, number]), [c.site, 6]]);
      if (s) out.push({ kind: 'classification', c, score: s + 2 });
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
      const base = n.startsWith(q) ? 0 : n.split(/\s+/).some((w) => w.startsWith(q)) ? 1 : n.includes(q) ? 2 : -1;
      if (base < 0 || seen.has(t.id)) continue;
      const rank = base + (label === t.title ? 0 : 0.5); // a title match outranks an alias match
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

/* ---------- Expert AI (local preview): best cited passages for a question ---------- */

const STOP = new Set(['given', 'give', 'used', 'use', 'get', 'need', 'needed', 'done', 'what', 'which', 'when', 'where', 'how', 'why', 'who', 'is', 'are', 'the', 'a', 'an', 'of', 'in', 'on', 'for', 'to', 'and', 'or', 'do', 'does', 'i', 'should', 'can', 'with', 'my', 'me', 'be', 'it', 'at', 'after', 'before', 'patient', 'patients', 'manage', 'management', 'treat', 'treatment']);

export interface Passage { topic: Topic; section: string; anchor: string; text: string; score: number; refs: string[] }

/** Individual statements of a block: list items, steps, table rows, or sentences. */
function pieces(b: Block): string[] {
  switch (b.t) {
    case 'list': case 'mistakes': case 'checklist': return b.items;
    case 'redflag': return b.items;
    case 'steps': return b.items.map((i) => `${i.title}: ${i.text ?? ''}`);
    case 'table': return b.rows.map((r) => r.join(' — '));
    case 'flow': return b.flow.nodes.map((n) => `${n.text}${n.detail ? ' ' + n.detail : ''}`);
    case 'concept': return [b.c.understand, b.c.why, ...(b.c.principles ?? []), b.c.application, b.c.correlation].filter(Boolean) as string[];
    case 'quiz': case 'tool': case 'link': case 'figure': case 'template': return [];
    default: return blockText(b).split(/(?<=[.;])\s+/);
  }
}

const has = (n: string, term: string) => alts(term).some((a) => (a.length <= 2 ? n.split(/\s+/).includes(a) : n.includes(a)));

/** Splits a question into keywords, scores every statement of every topic, returns the best passages. */
export function findPassages(question: string, max = 5): Passage[] {
  const terms = words(question).filter((w) => !STOP.has(w) && w.length > 1);
  if (!terms.length) return [];
  // Question intent: favour statements that actually answer "when" / "where" / "how many".
  const q = norm(question);
  const intent = /^when\b|\btiming\b|\bhow soon\b/.test(q) ? /\b(hours?|within|immediately|as soon as|minutes?|days?|early|urgent)\b/
    : /^where\b/.test(q) ? /\b(over|centre|center|level|site|at the)\b/
    : /\bthreshold|how much|how many|value|pressure\b/.test(q) ? /\d/ : null;
  const out: Passage[] = [];
  for (const t of TOPICS) {
    const ctx = norm([t.title, ...(t.aliases ?? [])].join(' '));
    for (const s of t.sections) {
      for (const b of sectionBlocks(s)) {
        for (const piece of pieces(b)) {
          const n = norm(piece);
          let inText = 0;
          let inTitle = 0;
          for (const term of terms) { if (has(n, term)) inText++; else if (has(ctx, term)) inTitle++; }
          const sc = inText + 0.6 * inTitle;
          if (!inText || sc < Math.min(2, terms.length)) continue;
          out.push({ topic: t, section: s.title, anchor: s.id, text: piece, score: sc + (intent && intent.test(n) ? 0.8 : 0) + (b.t === 'redflag' || b.t === 'warning' ? 0.2 : 0), refs: s.refs ?? t.references });
        }
      }
    }
  }
  const seen = new Set<string>();
  return out.sort((a, b) => b.score - a.score).filter((p) => (seen.has(p.text) ? false : (seen.add(p.text), true))).slice(0, max);
}
