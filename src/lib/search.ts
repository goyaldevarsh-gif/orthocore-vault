import { CALCULATORS } from '../content/calculators';
import { DEVICE_MAP, INJURIES } from '../content/immobilisation';
import { EXAMS } from '../content/exams';
import { TOPICS, GUIDELINES, PATHWAYS, REFERENCES, EVIDENCE, CATEGORY_MAP } from '../content';

export type Hit = { group: Group; id: string; title: string; sub: string; to: string; score: number; stub?: boolean };
export type Group = 'Conditions' | 'Examination' | 'Tools' | 'Pathways' | 'Guidelines' | 'Evidence' | 'References';
export const GROUP_ORDER: Group[] = ['Conditions', 'Examination', 'Tools', 'Pathways', 'Guidelines', 'Evidence', 'References'];

const norm = (s: string) => s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();

type Doc = Omit<Hit, 'score'> & { primary: string; secondary: string };
let docs: Doc[] | undefined;
function build(): Doc[] {
  return [
    ...TOPICS.map((t) => ({
      group: 'Conditions' as const, id: t.id, title: t.title, stub: t.status === 'stub',
      sub: `${CATEGORY_MAP[t.category].title} · ${t.region}${t.status === 'stub' ? ' · coming soon' : ''}`,
      to: `/topic/${t.id}`,
      primary: norm([t.title, ...(t.aliases ?? [])].join(' ')),
      secondary: norm([t.region, CATEGORY_MAP[t.category].title, t.summary, ...(t.keyPoints ?? [])].join(' '))
    })),
    ...EXAMS.map((e) => ({
      group: 'Examination' as const, id: e.id, title: e.title, sub: e.summary, to: `/exam/${e.id}`,
      primary: norm([e.title, 'examination how to examine opd clinical test', ...e.aliases, ...e.tests.flatMap((t) => [t.name, ...(t.alias ?? [])])].join(' ')),
      secondary: norm(e.tests.map((t) => t.quick.meaning).join(' '))
    })),
    ...CALCULATORS.map((c) => ({ group: 'Tools' as const, id: c.id, title: c.title, sub: c.sub, to: `/tools/${c.id}`, primary: norm(c.title), secondary: norm(`${c.sub} calculator score`) })),
    ...INJURIES.map((i) => ({ group: 'Tools' as const, id: `finder-${i.id}`, title: `Splint: ${i.name}`, sub: i.sub, to: `/finder/${i.id}`, primary: norm(`splint cast ${i.name}`), secondary: norm(`${i.sub} ${i.area} ${i.use.map((d) => DEVICE_MAP[d]?.name ?? '').join(' ')} backslab slab brace immobilisation`) })),
    ...PATHWAYS.map((p) => ({ group: 'Pathways' as const, id: p.id, title: p.title, sub: p.summary, to: `/pathways/${p.id}`, primary: norm(p.title), secondary: norm(p.summary) })),
    ...GUIDELINES.map((g) => ({ group: 'Guidelines' as const, id: g.id, title: g.title, sub: `${g.org} · ${g.year} · ${g.country}`, to: `/guidelines?q=${encodeURIComponent(g.org)}`, primary: norm(`${g.title} ${g.org}`), secondary: norm(`${g.subspecialty} ${g.type} ${g.country}`) })),
    ...EVIDENCE.map((e) => ({ group: 'Evidence' as const, id: e.id, title: e.title, sub: `${e.kind} · ${e.date}`, to: '/evidence', primary: norm(e.title), secondary: norm(e.takeaway) })),
    ...REFERENCES.map((r) => ({ group: 'References' as const, id: r.id, title: r.short, sub: r.citation, to: '/sources', primary: norm(r.short), secondary: norm(r.citation) }))
  ];
}

/**
 * Abbreviations and everyday names residents type, mapped to words that appear in titles and
 * aliases. A term matches a document if the term itself or any listed phrase matches.
 */
export const SYNONYMS: Record<string, string[]> = {
  nof: ['neck of femur', 'hip fracture'], dhs: ['hip fracture', 'intertrochanteric'], pfn: ['hip fracture', 'intertrochanteric'],
  hemi: ['hemiarthroplasty'], bipolar: ['hemiarthroplasty'],
  tka: ['total knee arthroplasty'], tkr: ['total knee arthroplasty'], tha: ['total hip arthroplasty'], thr: ['total hip arthroplasty'], uka: ['unicompartmental'],
  orif: ['fracture'], crif: ['fracture'], exfix: ['pin site'], ilizarov: ['pin site'],
  ctev: ['clubfoot'], tev: ['clubfoot'], cdh: ['developmental dysplasia'], scfe: ['slipped'],
  pop: ['plaster', 'backslab'], slab: ['backslab'], bk: ['below knee'], ak: ['above knee'], cast: ['backslab'], splint: ['backslab', 'thomas'],
  dvt: ['vte', 'wells'], pe: ['vte'], lmwh: ['vte'], clexane: ['vte'], enoxaparin: ['vte'], heparin: ['vte'],
  cs: ['compartment syndrome'], fasciotomy: ['compartment'], cts: ['carpal tunnel'],
  pivd: ['lumbar disc'], sciatica: ['lumbar disc'], cauda: ['lumbar disc'], oa: ['osteoarthritis'], gct: ['giant cell'],
  pyrexia: ['fever'], temp: ['fever'], temperature: ['fever'], sepsis: ['fever'],
  bedsore: ['pressure ulcer'], sore: ['pressure ulcer'], vac: ['negative pressure'],
  dressing: ['wound dressings'], dressings: ['wound dressings'], round: ['ward round'], handover: ['ward round'],
  poly: ['primary survey'], atls: ['primary survey'], abcde: ['primary survey'], rta: ['primary survey'], polytrauma: ['primary survey'],
  gsw: ['open fracture'], compound: ['open fracture'], amputation: ['mangled'],
  paeds: ['paediatric'], pediatric: ['paediatric'], peds: ['paediatric'], kid: ['child'], children: ['child'],
  snuffbox: ['scaphoid'], boxers: ['metacarpal'], colles: ['distal radius'],
  tennis: ['lateral epicondylitis'], rcr: ['rotator cuff'], cuff: ['rotator cuff'], pott: ['spinal tuberculosis'], tb: ['spinal tuberculosis'],
  bunion: ['hallux valgus'], hto: ['osteotomy'], xray: ['ottawa'], cspine: ['c spine'], hypermobility: ['beighton'], mortality: ['nottingham']
};

/** Levenshtein distance with an early exit once it exceeds `max`. */
function within(a: string, b: string, max: number): boolean {
  if (Math.abs(a.length - b.length) > max) return false;
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    let best = i;
    for (let j = 1; j <= b.length; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (cur[j] < best) best = cur[j];
    }
    if (best > max) return false;
    prev = cur;
  }
  return prev[b.length] <= max;
}
const typoBudget = (len: number) => (len >= 8 ? 2 : len >= 5 ? 1 : 0);

function scoreTerm(d: Doc, term: string): number {
  const words = d.primary.split(' ');
  if (d.primary === term) return 20;
  if (words.some((w) => w === term)) return 10;
  if (words.some((w) => w.startsWith(term))) return 7;
  if (d.primary.includes(term)) return 4;
  if (d.secondary.split(' ').some((w) => w.startsWith(term))) return 2;
  return 0;
}

function scoreTermWithAliases(d: Doc, term: string): number {
  let best = scoreTerm(d, term);
  for (const phrase of SYNONYMS[term] ?? []) {
    const p = norm(phrase);
    const hit = d.primary.includes(p) ? 8 : d.secondary.includes(p) ? 3 : 0;
    if (hit > best) best = hit;
  }
  if (best > 0) return best;
  const budget = typoBudget(term.length);
  if (budget) {
    if (d.primary.split(' ').some((w) => within(w, term, budget))) return 3;
    if (d.secondary.split(' ').some((w) => within(w, term, budget))) return 1;
  }
  return 0;
}

export function search(q: string, limit = 40): Hit[] {
  const terms = norm(q).split(' ').filter(Boolean);
  if (!terms.length) return [];
  docs ??= build();
  const hits: Hit[] = [];
  for (const d of docs) {
    let score = 0;
    let all = true;
    for (const term of terms) {
      const sc = scoreTermWithAliases(d, term);
      if (!sc) { all = false; break; }
      score += sc;
    }
    if (!all) continue;
    if (d.group === 'Conditions' && !d.stub) score += 3;
    const { primary: _p, secondary: _s, ...rest } = d;
    hits.push({ ...rest, score });
  }
  return hits.sort((a, b) => b.score - a.score).slice(0, limit);
}
