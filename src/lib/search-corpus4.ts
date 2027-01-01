import { TOPICS } from '../content';
import { LIVE_CALCULATORS } from '../content/calculators';
import { CLASSIFICATIONS } from '../content/classifications';
import { CHECKLISTS } from '../content/checklists';
import { sectionAnchor, sectionTitle } from '../content/types';
import type { Hit } from './search';
import { buildCorpus, HAND, pathOf, plain, sig, head, type Case } from './search-corpus';
import { buildCorpus2 } from './search-corpus2';
import { buildCorpus3 } from './search-corpus3';
import { HAND2 } from './search-hand2';
import { HAND3 } from './search-hand3';
import { HAND4 } from './search-hand4';

/**
 * Fourth set (about 9,000 queries), built from the live content in styles the first three sets do not use:
 * note-taking words, vowel-less SMS spelling, real keyboard-neighbour typos, rare single words and word pairs from the text,
 * row names with the topic, headings with the topic, Hinglish verbs, question openers, tool name variants.
 * No query appears in sets 1 to 3. Built in code, never committed as a file, so it follows the content.
 */
let seed = 777001;
const rnd = () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };
const pick = <T,>(a: T[], n: number): T[] => a.map((x) => [rnd(), x] as const).sort((x, y) => x[0] - y[0]).slice(0, n).map((x) => x[1]);
const one = <T,>(a: T[]): T => a[Math.floor(rnd() * a.length)];

const NEAR: Record<string, string> = { q: 'w', w: 'e', e: 'r', r: 't', t: 'y', y: 'u', u: 'i', i: 'o', o: 'p', a: 's', s: 'd', d: 'f', f: 'g', g: 'h', h: 'j', j: 'k', k: 'l', z: 'x', x: 'c', c: 'v', v: 'b', b: 'n', n: 'm', m: 'n', l: 'k', p: 'o' };
const nearKey = (w: string) => { const i = 1 + Math.floor(rnd() * (w.length - 2)); return w.slice(0, i) + (NEAR[w[i]] ?? w[i]) + w.slice(i + 1); };
const noVowels = (w: string) => w[0] + w.slice(1).replace(/[aeiou]/g, '');
const longest = (w: string[]) => w.reduce((a, b) => (b.length > a.length ? b : a), '');
const GENERIC = new Set(['what', 'this', 'that', 'with', 'from', 'than', 'then', 'when', 'does', 'have', 'into', 'will', 'which', 'should', 'about', 'there', 'their', 'other', 'check', 'after', 'before', 'more', 'only', 'each', 'where', 'while', 'these', 'those', 'being', 'because']);

export function buildCorpus4(): Case[] {
  seed = 777001;
  const taken = new Set<string>([...buildCorpus().map((c) => plain(c.q)), ...buildCorpus2().map((c) => plain(c.q)), ...buildCorpus3().map((c) => plain(c.q)), ...[...HAND, ...HAND2, ...HAND3, ...HAND4].map((h) => plain(h[0]))]);
  const out: Case[] = [];
  const add = (c: Case) => { const k = plain(c.q); if (k.length < 3 || taken.has(k)) return; taken.add(k); out.push(c); };
  const full = TOPICS.filter((t) => t.status === 'full');
  type T = (typeof full)[number];
  const count = (m: Map<string, number>, k: string) => m.set(k, (m.get(k) ?? 0) + 1);
  const blocks = (t: T) => (t.sections ?? []).flatMap((s) => [...s.quick, ...(s.detailed ?? [])].map((b) => ({ s, b })));
  const rowsOf = (t: T) => blocks(t).flatMap(({ b }) => (b.t === 'steps' ? b.items.map((i) => i.title) : b.t === 'table' ? b.rows.map((x) => x[0]) : []));
  const textOf = (t: T) => blocks(t).flatMap(({ b }) => (b.t === 'p' || b.t === 'pearl' || b.t === 'warn' || b.t === 'why' ? [b.text] : b.t === 'list' ? b.items : []));
  const captionsOf = (t: T) => blocks(t).flatMap(({ b }) => (b.t === 'figure' ? [b.caption] : []));
  const heads = new Map<string, number>(), rows = new Map<string, number>(), secs = new Map<string, number>(), aliases = new Map<string, number>();
  const wordTopics = new Map<string, Set<string>>(), pairTopics = new Map<string, Set<string>>();
  const toolText = new Set<string>();
  const tools: { title: string; sub: string; to: string; items: string[] }[] = [
    ...LIVE_CALCULATORS.map((c) => ({ title: c.title, sub: c.sub, to: `/tools/${c.id}`, items: [] as string[] })),
    ...CLASSIFICATIONS.map((c) => ({ title: c.title, sub: c.sub, to: `/classifications/${c.id}`, items: [] as string[] })),
    ...CHECKLISTS.map((c) => ({ title: c.title, sub: c.sub, to: `/checklists/${c.id}`, items: c.sections.flatMap((s) => s.items) })),
  ];
  for (const t of tools) for (const w of plain(`${t.title} ${t.sub} ${t.items.join(' ')}`).split(' ')) toolText.add(w);
  for (const t of full) {
    count(heads, plain(head(t.title)));
    for (const r of new Set(rowsOf(t).map(plain))) count(rows, r);
    for (const r of new Set((t.sections ?? []).map((x) => plain(sectionTitle(x))))) count(secs, r);
    for (const a of new Set((t.aliases ?? []).map(plain))) count(aliases, a);
    const all = plain([t.title, ...(t.aliases ?? []), ...textOf(t), ...rowsOf(t), ...captionsOf(t)].join(' . ')).split(' ');
    for (let i = 0; i < all.length; i++) { (wordTopics.get(all[i]) ?? wordTopics.set(all[i], new Set()).get(all[i])!).add(t.id); if (i + 1 < all.length) { const p = `${all[i]} ${all[i + 1]}`; (pairTopics.get(p) ?? pairTopics.set(p, new Set()).get(p)!).add(t.id); } }
  }
  const rareWord = (w: string) => w.length >= 8 && !GENERIC.has(w) && /^[a-z]+$/.test(w) && wordTopics.get(w)?.size === 1 && !toolText.has(w);

  for (const t of full) {
    const h = plain(head(t.title)), words = sig(head(t.title)), to = `/topic/${t.id}`;
    const T = (q: string, style: string, top = 8, s?: string) => add({ q, style, to, top, s });
    const unique = heads.get(h) === 1 && words.length >= 1 && h.length >= 6;
    if (unique) {
      if (rnd() < 0.8) T(`${h} ${one(['notes', 'mcq', 'viva questions', 'pdf', 'in short', 'ppt', 'for neet pg', 'for ms ortho exam', 'guidelines', 'recap'])}`, 'note-taking suffix', 6);
      if (rnd() < 0.8) T(`${one(['tell me about', 'explain', 'what is the', 'best way to learn', 'how do i approach', 'quick revision of', 'i want to read'])} ${h}`, 'question opener', 8);
      if (rnd() < 0.7) { const l = longest(words); if (l.length >= 7) T(words.map((w) => (w === l ? noVowels(w) : w)).join(' '), 'SMS spelling (no vowels)', 10); }
      if (rnd() < 0.8) { const l = longest(words); if (l.length >= 6) T(words.map((w) => (w === l ? nearKey(w) : w)).join(' '), 'neighbour-key typo', 8); }
      if (rnd() < 0.7 && words.some((w) => w.length >= 7)) T(words.map((w) => (w.length >= 7 ? w.slice(0, 4) : w)).join(' '), 'word beginnings (4 letters)', 12);
      if (rnd() < 0.8) T(`${h} ${one(['kaise karte hain', 'me kya dekhna hai', 'ke steps', 'ka overview', 'ke points', 'kab karna chahiye', 'ki complications'])}`, 'Hinglish verbs', 8);
      if (rnd() < 0.5) T(`${t.region.toLowerCase()} ${words.slice(0, 2).join(' ')} ${one(['page', 'topic', 'chapter', 'section'])}`, 'region plus words plus page', 10);
      if (rnd() < 0.5) T(h.toUpperCase(), 'ALL CAPITALS', 3);
      if (rnd() < 0.4) T(h.replace(/ /g, '-'), 'hyphens for spaces', 5);
    }
    // aliases
    for (const a of pick((t.aliases ?? []).filter((x) => aliases.get(plain(x)) === 1 && plain(x).length >= 6), 2)) {
      const p = plain(a), w = p.split(' ');
      T(one([`what is ${p}`, `${p} notes`, `${p} ?`, `about ${p}`, `${p} ke baare me`]), 'alias with a question or note word', 8);
      if (w.length === 1 && w[0].length >= 8) T(nearKey(w[0]), 'alias neighbour-key typo', 8);
      if (w.length >= 2 && rnd() < 0.5) T(w.map((x) => (x.length >= 7 ? noVowels(x) : x)).join(' '), 'alias SMS spelling', 10);
    }
    // rows and headings with the topic name
    const rs = rowsOf(t).filter((x) => { const p = plain(x); return p.length >= 8 && p.split(' ').length <= 5 && rows.get(p) === 1; });
    const soloPair = (p: string) => pairTopics.get(p)?.size === 1;
    for (const r of pick(rs, 3)) { const p = plain(r); if (unique && words.length >= 2) T(`${words.slice(0, 2).join(' ')} ${p}`, 'topic words plus a row name', 6); else if (rnd() < 0.5 && soloPair(p.split(' ').slice(-2).join(' '))) T(p.split(' ').slice(-2).join(' '), 'last two words of a row', 12); }
    for (const r of pick(rs.filter((x) => plain(x).split(' ').length >= 3 && soloPair(plain(x).split(' ').slice(0, 2).join(' '))), 1)) T(plain(r).split(' ').slice(0, 2).join(' '), 'first two words of a row', 15);
    for (const s of pick((t.sections ?? []).filter((x) => x.kind !== 'references' && plain(sectionTitle(x)).length >= 10 && secs.get(plain(sectionTitle(x))) === 1), 2)) { if (unique && words.length >= 1) T(`${words.slice(0, 2).join(' ')} ${plain(sectionTitle(s))}`, 'topic words plus a heading', 8, sectionAnchor(s)); }
    // rare words and word pairs: the best search key a doctor can type
    const rw = [...new Set(plain([...textOf(t), ...rowsOf(t)].join(' ')).split(' '))].filter(rareWord);
    for (const w of pick(rw, 3)) T(w, 'one rare word from the text', 10);
    for (const w of pick(rw, 1)) T(nearKey(w), 'rare word with a typo', 10);
    const pairs: string[] = [];
    for (const s of textOf(t)) { const w = plain(s).split(' '); for (let i = 0; i + 1 < w.length; i++) { const p = `${w[i]} ${w[i + 1]}`; if (w[i].length > 3 && w[i + 1].length > 4 && !GENERIC.has(w[i]) && !GENERIC.has(w[i + 1]) && pairTopics.get(p)?.size === 1 && !pairs.includes(p) && !toolText.has(w[i + 1])) pairs.push(p); } }
    for (const p of pick(pairs, 3)) T(p, 'two rare words in a row', 8);
    for (const c of pick(captionsOf(t).filter((x) => x.length >= 25), 1)) { const w = sig(c).filter((x) => x.length >= 5); if (w.length >= 2) T(`${one(['image of', 'figure', 'picture of', 'xray'])} ${w.slice(0, 3).join(' ')}`, 'picture request', 10); }
  }
  // tools
  for (const t of tools) {
    const h = plain(head(t.title)), w = sig(head(t.title));
    const isCl = t.to.startsWith('/classifications'), isCalc = t.to.startsWith('/tools'), isCk = t.to.startsWith('/checklists');
    if (h.length < 4) continue;
    const T = (q: string, style: string, top = 8) => add({ q, style, to: t.to, top });
    if (rnd() < 0.8) T(isCl ? `${h} ${/classification|grade|stage|score|system/.test(h) ? 'chart' : 'classification'}` : isCalc ? `${h} ${/calculator|score/.test(h) ? 'online' : 'calculator'}` : `${h} ${/checklist/.test(h) ? 'pdf' : 'checklist'}`, 'tool: kind word', 8);
    if (rnd() < 0.7 && !heads.has(h)) T(`how to use ${h}`, 'tool: how to use', 8);
    if (rnd() < 0.6) T(`${h} ${one(['app', 'pdf', 'notes', 'table', 'cutoff', 'interpretation', 'ka use'])}`, 'tool: note word', 8);
    if (rnd() < 0.6) { const l = longest(w); if (l.length >= 6) T(w.map((x) => (x === l ? nearKey(x) : x)).join(' '), 'tool: neighbour-key typo', 8); }
    if (rnd() < 0.5) { const l = longest(w); if (l.length >= 7) T(w.map((x) => (x === l ? noVowels(x) : x)).join(' '), 'tool: SMS spelling', 10); }
    if (rnd() < 0.5) T(h.toUpperCase(), 'tool: ALL CAPITALS', 5);
    if (isCk) for (const i of pick(t.items.filter((x) => plain(x).split(' ').length >= 6), 2)) T(plain(i).split(' ').slice(-4).join(' '), 'checklist item: last four words', 12);
  }
  // keep the set near 9,000 with a fair share of each style
  const CAP = 900, seen = new Map<string, number>(), kept: Case[] = [];
  for (const c of pick(out, out.length)) { const n = seen.get(c.style) ?? 0; if (n >= CAP) continue; seen.set(c.style, n + 1); kept.push(c); }
  return kept;
}

/** Position of the first right result among the results a reader sees (Browse excluded), or -1. */
export const rankOf = (hits: Hit[], c: Case) => hits.filter((h) => h.group !== 'Browse').findIndex((h) => pathOf(h) === c.to && (!c.s || h.to.includes(`s=${c.s}`)));

export interface Measure { n: number; top1: number; top3: number; ok: number; section: { n: number; ok: number }; byStyle: Map<string, { n: number; top1: number; top3: number; ok: number; fails: string[] }> }
export function runCorpus4(search: (q: string) => { hits: Hit[] }): Measure {
  const m: Measure = { n: 0, top1: 0, top3: 0, ok: 0, section: { n: 0, ok: 0 }, byStyle: new Map() };
  // CI runs every third query (about 3,000); FULL=1 runs all of them.
  const all = buildCorpus4(), cases = process.env.FULL ? all : all.filter((_, i) => i % 3 === 0);
  for (const c of cases) {
    const r = rankOf(search(c.q).hits, c), s = m.byStyle.get(c.style) ?? { n: 0, top1: 0, top3: 0, ok: 0, fails: [] };
    s.n++; m.n++;
    if (r === 0) { s.top1++; m.top1++; }
    if (r >= 0 && r < 3) { s.top3++; m.top3++; }
    if (r >= 0 && r < c.top) { s.ok++; m.ok++; } else if (s.fails.length < 60) s.fails.push(c.q);
    if (c.s) { m.section.n++; if (r >= 0 && r < c.top) m.section.ok++; }
    m.byStyle.set(c.style, s);
  }
  return m;
}

/** The hand set: a result counts when its title or sub matches; top 1 is the first result that is not Browse. */
export function runHand4(search: (q: string) => { hits: Hit[] }) {
  const fails1: string[] = [], fails3: string[] = [];
  let top1 = 0, top3 = 0;
  for (const [q, , re] of HAND4) {
    const hits = search(q).hits.filter((h) => h.group !== 'Browse'), R = new RegExp(re, 'i');
    const i = hits.findIndex((h) => R.test(`${h.title} ${h.sub}`));
    if (i === 0) top1++; else fails1.push(`${q} -> ${hits[0]?.title}`);
    if (i >= 0 && i < 3) top3++; else fails3.push(q);
  }
  return { n: HAND4.length, top1, top3, fails1, fails3 };
}
