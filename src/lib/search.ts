import { GAP_GRID, GAP_WORD } from '../content/gaps';
import { LIVE_CALCULATORS } from '../content/calculators';
import { CLASSIFICATIONS } from '../content/classifications';
import { CHECKLISTS } from '../content/checklists';
import { TOPICS, LIVE_GUIDELINES as GUIDELINES, LIVE_PATHWAYS as PATHWAYS, REFERENCES, LIVE_EVIDENCE as EVIDENCE, CATEGORY_MAP, CATEGORIES } from '../content';
import { sectionAnchor, sectionTitle, type Block, type Topic } from '../content/types';

export type Group = 'Conditions' | 'Tools' | 'Inside topics' | 'Pathways' | 'Guidelines' | 'Evidence' | 'Browse' | 'References';
export type Hit = { group: Group; id: string; title: string; sub: string; to: string; score: number; stub?: boolean };
export const GROUP_ORDER: Group[] = ['Conditions', 'Tools', 'Inside topics', 'Pathways', 'Guidelines', 'Evidence', 'Browse', 'References'];

const norm = (s: string) => s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();

type Doc = Omit<Hit, 'score'> & { tn: string; primary: string; secondary: string; pw: string[]; sw: string[]; section?: { topicNorm: string } };

function blockText(b: Block): string {
  switch (b.t) {
    case 'p': case 'warn': case 'pearl': case 'why': case 'rec': return b.text;
    case 'list': return b.items.join(' ');
    case 'table': return [b.caption ?? '', ...b.head, ...b.rows.flat()].join(' ');
    case 'steps': return b.items.map((i) => `${i.title} ${i.text ?? ''}`).join(' ');
    case 'figure': return b.caption;
    case 'link': return b.label;
    case 'gapgrid': return GAP_GRID.map((c) => `Extension ${GAP_WORD[c.ext]}, flexion ${GAP_WORD[c.flex]}: ${c.act}. ${c.steps.join(' ')}`).join(' ');
    case 'ladder': return [b.title, ...b.tabs.map((x) => `${x.label}: ${x.tight} ${x.steps.map((s, i) => `${i + 1}. ${s.name}. ${s.text}`).join(' ')} ${x.note ?? ''}`)].join(' ');
    case 'remember': return b.items.map((x) => `${x.hook}: ${x.text}`).join(' ');
    case 'ifthen': return [b.title, ...b.items.map((x) => `If ${x.if}: ${x.then}`)].join(' ');
    default: return '';
  }
}
const quickCardText = (t: Topic) => t.quickCard ? [...t.quickCard.look, ...t.quickCard.act, ...t.quickCard.flags, ...t.quickCard.numbers].join(' ') : '';

const mk = (d: Omit<Doc, 'pw' | 'sw' | 'tn'>): Doc => ({ ...d, tn: norm(d.title), pw: d.primary.split(' '), sw: d.secondary.split(' ') });

const BROWSE: [string, string, string, string, string][] = [
  ['joints', 'Joints & Joint Diseases', 'Hip · Knee', '/joints', 'joints diseases knee hip arthroplasty replacement tka tha tkr thr joint'],
  ['tools', 'Tools & calculators', 'Scores and calculators', '/tools', 'tools calculators scores classification calculator'],
  ['guidelines', 'Guidelines library', 'AAOS, NICE, BOAST, AO', '/guidelines', 'guidelines library aaos nice boast ao esska'],
  ['pathways', 'Pathways', 'Step-by-step decisions', '/pathways', 'pathways flowchart algorithm decision'],
  ['evidence', 'Evidence feed', 'Trials and consensus', '/evidence', 'evidence trials research papers'],
  ['saved', 'Bookmarks & offline', 'Saved topics', '/saved', 'bookmarks saved library offline'],
  ['settings', 'Settings', 'Theme, text size, tour', '/settings', 'settings theme dark night text size font tour'],
  ['ai', 'Ask Expert AI', 'Written answers with sources', '/ai', 'ai expert ask chatbot question']
];

let docs: Doc[] | undefined;
let vocab: string[] | undefined;
function build(): Doc[] {
  const out: Doc[] = [];
  for (const t of TOPICS) {
    out.push(mk({
      group: 'Conditions', id: t.id, title: t.title, stub: t.status === 'stub',
      sub: `${CATEGORY_MAP[t.category].title} · ${t.region}${t.status === 'stub' ? ' · coming soon' : ''}`,
      to: `/topic/${t.id}`,
      primary: norm([t.title, ...(t.aliases ?? [])].join(' ')),
      secondary: norm([t.region, CATEGORY_MAP[t.category].title, t.summary, ...(t.keyPoints ?? []), quickCardText(t)].join(' '))
    }));
    if (t.status === 'full') {
      const topicNorm = norm(`${t.title} ${(t.aliases ?? []).join(' ')}`);
      for (const s of t.sections ?? []) {
        if (s.kind === 'references') continue;
        const body = [...s.quick, ...(s.detailed ?? [])].map(blockText).join(' ');
        out.push(mk({
          group: 'Inside topics', id: `${t.id}#${sectionAnchor(s)}`, title: sectionTitle(s), sub: t.title,
          to: `/topic/${t.id}?s=${sectionAnchor(s)}`, primary: norm(sectionTitle(s)), secondary: norm(`${t.title} ${body}`), section: { topicNorm }
        }));
      }
    }
  }
  for (const c of LIVE_CALCULATORS) out.push(mk({ group: 'Tools', id: c.id, title: c.title, sub: c.sub, to: `/tools/${c.id}`, primary: norm(c.title), secondary: norm(`${c.sub} calculator score`) }));
  for (const c of CLASSIFICATIONS) out.push(mk({ group: 'Tools', id: `cls-${c.id}`, title: c.title, sub: `Classification · ${c.sub}`, to: `/classifications/${c.id}`, primary: norm(c.title), secondary: norm(`${c.sub} classification grade stage type ${c.grades.map((g) => g.grade).join(' ')}`) }));
  for (const c of CHECKLISTS) out.push(mk({ group: 'Tools', id: `chk-${c.id}`, title: c.title, sub: `Checklist · ${c.sub}`, to: `/checklists/${c.id}`, primary: norm(c.title), secondary: norm(`${c.sub} checklist ${c.sections.flatMap((s) => s.items).join(' ')}`) }));
  for (const p of PATHWAYS) out.push(mk({ group: 'Pathways', id: p.id, title: p.title, sub: p.summary, to: `/pathways/${p.id}`, primary: norm(p.title), secondary: norm(p.summary) }));
  for (const g of GUIDELINES) out.push(mk({ group: 'Guidelines', id: g.id, title: g.title, sub: `${g.org} · ${g.year} · ${g.country}`, to: `/guidelines?q=${encodeURIComponent(g.org)}`, primary: norm(`${g.title} ${g.org}`), secondary: norm(`${g.subspecialty} ${g.type} ${g.country}`) }));
  for (const e of EVIDENCE) out.push(mk({ group: 'Evidence', id: e.id, title: e.title, sub: `${e.kind} · ${e.date}`, to: '/evidence', primary: norm(e.title), secondary: norm(e.takeaway) }));
  for (const [id, title, sub, to, kw] of BROWSE) out.push(mk({ group: 'Browse', id, title, sub, to, primary: norm(title), secondary: norm(kw) }));
  for (const c of CATEGORIES) out.push(mk({ group: 'Browse', id: `cat-${c.id}`, title: c.title, sub: c.subtitle, to: `/c/${c.id}`, primary: norm(c.title), secondary: norm(`${c.subtitle} ${(c.regions ?? []).join(' ')} arthroplasty`) }));
  for (const r of REFERENCES) out.push(mk({ group: 'References', id: r.id, title: r.short, sub: r.citation, to: '/sources', primary: norm(r.short), secondary: norm(r.citation) }));
  return out;
}

/** Call once when the search screen opens so the first keystroke is instant. */
export function warmSearch() { docs ??= build(); }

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


/*
 * Everyday words residents type, including Hinglish body-part words and symptom phrases.
 * Keys can be two or three words ("back pain"). Each phrase is looked for in titles and aliases first, then in the text.
 */
Object.assign(SYNONYMS, {
  plaster: ['plaster', 'backslab', 'casts and slabs'], bandage: ['dressing', 'sling'], sling: ['sling'], traction: ['traction'],
  kamar: ['lumbar', 'low back pain'], peeth: ['lumbar', 'thoracolumbar'], reedh: ['spine'], gardan: ['cervical', 'neck'],
  ghutna: ['knee'], ghutne: ['knee'], ghutnon: ['knee'], kandha: ['shoulder'], kandhe: ['shoulder'], kulha: ['hip'], kuhla: ['hip'], kulhe: ['hip'],
  kohni: ['elbow'], kuhni: ['elbow'], kalai: ['wrist'], takhna: ['ankle'], takhne: ['ankle'], pair: ['foot', 'ankle'], paon: ['foot', 'ankle'], pav: ['foot', 'ankle'],
  ediya: ['heel', 'plantar'], edi: ['heel', 'plantar'], hath: ['hand'], haath: ['hand'], ungli: ['finger', 'hand fractures'], angutha: ['thumb'], jangh: ['femur', 'femoral shaft'], pindli: ['tibia', 'tibial shaft'],
  haddi: ['fracture'], hadi: ['fracture'], toot: ['fracture'], tootna: ['fracture'], tuta: ['fracture'], toota: ['fracture'], tutna: ['fracture'], fracher: ['fracture'],
  bukhar: ['fever'], ghav: ['wound dressings', 'open fracture'], zakhm: ['wound dressings', 'open fracture'], patti: ['dressing', 'casts and slabs'], pus: ['infection', 'septic'], peep: ['infection'], sujan: ['compartment', 'infection'],
  bachcha: ['child', 'paediatric'], bachche: ['child', 'paediatric'], bacha: ['child', 'paediatric'], bachon: ['child', 'paediatric'],
  chalna: ['limping', 'weight bearing'], langda: ['limping'], langdana: ['limping'], akdan: ['frozen shoulder'], jakdan: ['frozen shoulder'],
  sunn: ['carpal tunnel', 'myelopathy'], jhunjhuni: ['carpal tunnel', 'myelopathy'], numbness: ['carpal tunnel', 'myelopathy'], tingling: ['carpal tunnel'],
  limp: ['limping'], clubfoot: ['clubfoot'],
  'back pain': ['low back pain', 'lumbar', 'thoracolumbar'], 'low back': ['lumbar'], 'kamar dard': ['lumbar', 'low back pain'], 'kamar me dard': ['lumbar'], 'kamar mein dard': ['lumbar'],
  'neck pain': ['cervical', 'myelopathy'], 'knee pain': ['knee osteoarthritis', 'meniscal', 'acl'], 'ghutne me dard': ['knee'], 'ghutne mein dard': ['knee'], 'ghutna dard': ['knee'],
  'shoulder pain': ['rotator cuff', 'frozen shoulder', 'shoulder'], 'kandhe me dard': ['shoulder'], 'kandhe mein dard': ['shoulder'],
  'wrist pain': ['wrist pain', 'distal radius', 'scaphoid', 'carpal tunnel'], 'elbow pain': ['tennis elbow', 'elbow'], 'heel pain': ['plantar', 'calcaneus'], 'hip pain': ['hip osteoarthritis', 'limping', 'hip fracture'],
  'foot pain': ['plantar', 'hallux valgus', 'lisfranc'], 'ankle pain': ['ankle fracture'], 'hand pain': ['hand fractures', 'carpal tunnel'],
  'cant walk': ['weight bearing', 'hip fracture', 'limping'], 'cannot walk': ['weight bearing', 'hip fracture', 'limping'], 'not weight bearing': ['weight bearing', 'limping'],
  'swollen leg': ['vte', 'compartment'], 'leg swelling': ['vte', 'compartment'], 'hot swollen joint': ['septic arthritis'], 'swollen joint': ['septic arthritis'],
  'broken bone': ['fracture'], 'bone break': ['fracture'], 'tight cast': ['tight cast', 'compartment'], 'pain after surgery': ['compartment', 'infection'],
  'high fever': ['fever', 'septic'], 'wound infection': ['surgical site infection', 'fracture related infection'], 'bone infection': ['fracture related infection', 'septic'],
  'urine retention': ['cauda equina'], 'saddle numbness': ['cauda equina'], 'foot drop': ['lumbar disc'],
  'haddi toot': ['fracture'], 'haddi tootna': ['fracture']
});

/** Filler words: dropped when other words are present, so "wrist pain" or "kamar dard" are not blocked by them. */
const FILLER = new Set(['pain', 'dard', 'problem', 'ka', 'ki', 'ke', 'me', 'mein', 'main', 'ko', 'se', 'hai', 'ho', 'how', 'to', 'for', 'of', 'the', 'in', 'a', 'an', 'and', 'on', 'with', 'treatment', 'ilaj', 'what', 'is', 'my', 'patient', 'management']);

/** Edit distance (insert, delete, replace, swap of neighbours) with an early exit once it exceeds `max`. */
function within(a: string, b: string, max: number): boolean {
  if (Math.abs(a.length - b.length) > max) return false;
  let prev2: number[] = [];
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    let best = i;
    for (let j = 1; j <= b.length; j++) {
      let v = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v = Math.min(v, prev2[j - 2] + 1);
      cur[j] = v;
      if (v < best) best = v;
    }
    if (best > max) return false;
    prev2 = prev;
    prev = cur;
  }
  return prev[b.length] <= max;
}
const typoBudget = (len: number) => (len >= 8 ? 2 : len >= 5 ? 1 : 0);

const hasWord = (str: string, term: string) => (` ${str} `).includes(` ${term} `);
const hasPrefix = (str: string, term: string) => (` ${str}`).includes(` ${term}`);

function scoreTerm(d: Doc, term: string): number {
  if (d.primary === term) return 20;
  if (hasWord(d.primary, term)) return 10;
  if (hasPrefix(d.primary, term)) return 7;
  if (d.primary.includes(term)) return 4;
  if (hasPrefix(d.secondary, term)) return 2;
  return 0;
}

function scoreUnit(d: Doc, unit: string, phrase: boolean): number {
  let best = phrase ? 0 : scoreTerm(d, unit);
  for (const p0 of SYNONYMS[unit] ?? []) {
    const p = norm(p0);
    const hit = d.primary.includes(p) ? (d.tn.includes(p) ? 12 : 8) : d.secondary.includes(p) ? 3 : 0;
    if (hit > best) best = hit;
  }
  if (!phrase && best >= 2 && d.tn.includes(unit)) best += 3;
  if (best > 0 || phrase) return best;
  const budget = typoBudget(unit.length);
  if (budget) {
    if (d.pw.some((w) => within(w, unit, budget))) return 3;
    if (d.sw.some((w) => within(w, unit, budget))) return 1;
  }
  return 0;
}

type Unit = { text: string; phrase: boolean };

/** Split a query into units: known two/three-word phrases first, then single words; filler words dropped. */
export function queryUnits(q: string): Unit[] {
  const words = norm(q).split(' ').filter(Boolean);
  const units: Unit[] = [];
  for (let i = 0; i < words.length;) {
    let took = 0;
    for (const n of [3, 2]) {
      const key = words.slice(i, i + n).join(' ');
      if (i + n <= words.length && SYNONYMS[key]) { units.push({ text: key, phrase: true }); took = n; break; }
    }
    if (!took) { units.push({ text: words[i], phrase: false }); took = 1; }
    i += took;
  }
  const kept = units.filter((u) => u.phrase || !FILLER.has(u.text));
  return kept.length ? kept : units;
}

/** Words to highlight in results: what the person typed, 2+ letters. */
export const highlightTerms = (q: string) => norm(q).split(' ').filter((w) => w.length >= 2);

function scoreDoc(d: Doc, units: Unit[]): number {
  let score = 0;
  let discriminating = !d.section;
  for (const u of units) {
    const sc = scoreUnit(d, u.text, u.phrase);
    if (!sc) return 0;
    score += sc;
    if (d.section && (u.phrase || hasPrefix(d.primary, u.text) || !hasPrefix(d.section.topicNorm, u.text))) discriminating = true;
  }
  if (!discriminating) return 0;
  if (d.group === 'Conditions' && !d.stub) score += 6;
  if (d.section) score -= 3;
  return score;
}

function toHit(d: Doc, score: number): Hit {
  const { primary: _p, secondary: _s, pw: _pw, sw: _sw, section: _sec, tn: _tn, ...rest } = d;
  return { ...rest, score };
}

/** Results for a query. `partial` is true when nothing matched every word, so these match only some of them. */
export function searchWithMeta(q: string, limit = 40): { hits: Hit[]; partial: boolean } {
  const units = queryUnits(q);
  if (!units.length) return { hits: [], partial: false };
  docs ??= build();
  let hits: Hit[] = [];
  for (const d of docs) {
    const score = scoreDoc(d, units);
    if (score > 0) hits.push(toHit(d, score));
  }
  let partial = false;
  if (!hits.length && units.length > 1) {
    // Nothing matches every word: show what matches most of them.
    const ranked: { d: Doc; n: number; score: number }[] = [];
    for (const d of docs) {
      if (d.section || d.group === 'References') continue;
      let n = 0, score = 0;
      for (const u of units) { const sc = scoreUnit(d, u.text, u.phrase); if (sc) { n++; score += sc; } }
      if (n >= Math.ceil(units.length / 2) && n < units.length) ranked.push({ d, n, score });
    }
    ranked.sort((a, b) => b.n - a.n || b.score - a.score);
    hits = ranked.map((r) => toHit(r.d, r.score));
    partial = hits.length > 0;
  }
  if (!partial) hits.sort((a, b) => b.score - a.score);
  // Keep "inside topics" to a handful so they do not bury whole topics.
  let inside = 0;
  return { hits: hits.filter((h) => h.group !== 'Inside topics' || ++inside <= 6).slice(0, limit), partial };
}

export const search = (q: string, limit = 40): Hit[] => searchWithMeta(q, limit).hits;

/** "Did you mean": corrects words that match nothing, using topic names, aliases and everyday words. */
export function didYouMean(q: string): string | null {
  docs ??= build();
  vocab ??= [...new Set([...docs.filter((d) => d.group !== 'Inside topics' && d.group !== 'References').flatMap((d) => d.pw), ...Object.keys(SYNONYMS).filter((k) => !k.includes(' '))])].filter((w) => w.length >= 4);
  const words = norm(q).split(' ').filter(Boolean);
  let changed = false;
  const fixed = words.map((w) => {
    if (w.length < 4 || FILLER.has(w) || vocab!.includes(w) || SYNONYMS[w]) return w;
    const max = w.length >= 6 ? 2 : 1;
    let best: string | null = null;
    let bestGap = 99;
    for (const v of vocab!) {
      if (within(w, v, max) && Math.abs(v.length - w.length) < bestGap) { best = v; bestGap = Math.abs(v.length - w.length); }
    }
    if (best && best !== w) { changed = true; return best; }
    return w;
  });
  return changed ? fixed.join(' ') : null;
}
