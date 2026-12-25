import { TOPICS } from '../content';
import { LIVE_CALCULATORS } from '../content/calculators';
import { CLASSIFICATIONS } from '../content/classifications';
import { CHECKLISTS } from '../content/checklists';
import { sectionTitle } from '../content/types';
import type { Hit } from './search';
import { buildCorpus, head, HAND, okCase, okHand, plain, sig, type Case } from './search-corpus';
import { buildCorpus2 } from './search-corpus2';
import { HAND2 } from './search-hand2';
import { HAND3 } from './search-hand3';

/**
 * A third set, for the whole app A to Z: every topic of every track, every tool, in styles the first two sets do not use
 * (word beginnings, cut-off words, two typos, question words, Hinglish, checklist items, figure captions, list items, rare three-word phrases).
 * No query here appears in set 1 or set 2. HAND3 is hand-written, one block per track.
 */
let seed = 424242;
const rnd = () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };
const pick = <T,>(a: T[], n: number): T[] => a.map((x) => [rnd(), x] as const).sort((x, y) => x[0] - y[0]).slice(0, n).map((x) => x[1]);

const dropLetter = (w: string) => { const i = 1 + Math.floor(rnd() * (w.length - 2)); return w.slice(0, i) + w.slice(i + 1); };
const swapLetters = (w: string) => { const i = 1 + Math.floor(rnd() * (w.length - 3)); return w.slice(0, i) + w[i + 1] + w[i] + w.slice(i + 2); };
const GENERIC = new Set(['what', 'this', 'that', 'with', 'from', 'than', 'then', 'when', 'does', 'have', 'into', 'will', 'the', 'and', 'for', 'which', 'should', 'about', 'there', 'their', 'other', 'check', 'after', 'before', 'more', 'only', 'each']);

export function buildCorpus3(): Case[] {
  seed = 424242;
  const taken = new Set<string>([...buildCorpus().map((c) => plain(c.q)), ...buildCorpus2().map((c) => plain(c.q)), ...HAND.map((h) => plain(h[0])), ...HAND2.map((h) => plain(h[0])), ...HAND3.map((h) => plain(h[0]))]);
  const out: Case[] = [];
  const add = (c: Case) => { const k = plain(c.q); if (k.length < 3 || taken.has(k)) return; taken.add(k); out.push(c); };
  const full = TOPICS.filter((t) => t.status === 'full');
  const count = (m: Map<string, number>, k: string) => m.set(k, (m.get(k) ?? 0) + 1);
  const heads = new Map<string, number>(), rows = new Map<string, number>(), secs = new Map<string, number>(), aliases = new Map<string, number>(), caps = new Map<string, number>(), items = new Map<string, number>();
  const grams = new Map<string, Set<string>>();
  type T = (typeof full)[number];
  const blocks = (t: T) => (t.sections ?? []).flatMap((s) => [...s.quick, ...(s.detailed ?? [])].map((b) => ({ s, b })));
  const rowsOf = (t: T) => blocks(t).flatMap(({ b }) => (b.t === 'steps' ? b.items.map((i) => i.title) : b.t === 'table' ? b.rows.map((x) => x[0]) : []));
  const listItems = (t: T) => blocks(t).flatMap(({ b }) => (b.t === 'list' ? b.items : []));
  const captionsOf = (t: T) => blocks(t).flatMap(({ b }) => (b.t === 'figure' ? [b.caption] : []));
  const textOf = (t: T) => blocks(t).flatMap(({ b }) => (b.t === 'p' || b.t === 'pearl' || b.t === 'warn' || b.t === 'why' ? [b.text] : b.t === 'list' ? b.items : []));
  for (const t of full) {
    count(heads, plain(head(t.title)));
    for (const r of new Set(rowsOf(t).map(plain))) count(rows, r);
    for (const r of new Set((t.sections ?? []).map((x) => plain(sectionTitle(x))))) count(secs, r);
    for (const a of new Set((t.aliases ?? []).map(plain))) count(aliases, a);
    for (const c of new Set(captionsOf(t).map(plain))) count(caps, c);
    for (const c of new Set(listItems(t).map(plain))) count(items, c);
    for (const s of textOf(t)) { const w = plain(s).split(' '); for (let i = 0; i + 3 <= w.length; i++) { const g = w.slice(i, i + 3).join(' '); (grams.get(g) ?? grams.set(g, new Set()).get(g)!).add(t.id); } }
  }

  for (const t of full) {
    const h = plain(head(t.title)), words = sig(head(t.title)), to = `/topic/${t.id}`;
    const unique = heads.get(h) === 1 && words.length >= 2;
    const T = (q: string, style: string, top = 8) => add({ q, style, to, top });
    if (unique) {
      const long = words.filter((w) => w.length >= 6);
      if (long.length >= 2 && rnd() < 0.9) T(words.map((w) => (w.length >= 6 ? w.slice(0, 5) : w)).join(' '), 'word beginnings (5 letters)', 10);
      if (rnd() < 0.9) { const l = words[words.length - 1]; if (l.length >= 7) T([...words.slice(0, -1), l.slice(0, l.length - 2)].join(' '), 'last word cut short', 10); }
      if (words.length >= 2 && rnd() < 0.9) T(`${words[0]} ${words[words.length - 1]}`, 'first and last word', 10);
      if (words.length >= 3 && rnd() < 0.9) T(`${words[0]} ${words[1]}`, 'first two words', 10);
      if (rnd() < 0.9) T(pick([`${h} summary`, `${h} overview`, `${h} quick revision`, `${h} for exam`, `${h} key points`, `latest ${h}`, `quick ${h}`, `detail of ${h}`, `${h} basics`], 1)[0], 'extra word before or after', 8);
      if (rnd() < 0.9) T(pick([`${h} ke baare mein batao`, `${h} ki jaankari`, `${h} padhna hai`, `${h} dikhao`, `${h} ka summary`, `${h} samjhao jaldi`, `${h} ke important points`, `mujhe ${h} chahiye`], 1)[0], 'Hinglish phrasing 3');
      if (rnd() < 0.9) T(pick([`why ${h}`, `how long ${h}`, `what causes ${h}`, `${h} explained`, `${h} made easy`, `${h} step by step`, `${h} simple`], 1)[0], 'question and teaching words', 8);
      if (words.length >= 2 && rnd() < 0.9) { const a = words[0], b = words[words.length - 1]; if (a.length >= 6 && b.length >= 6) T([...words].map((w) => (w === a ? dropLetter(w) : w === b ? swapLetters(w) : w)).join(' '), 'two typos in one query', 8); }
      if (rnd() < 0.9 && words[0].length >= 6) T(`${t.region.toLowerCase()} ${words[0]}`, 'region plus first word', 10);
      if (rnd() < 0.9) T(`${h}.`, 'trailing full stop', 3);
      if (rnd() < 0.9) T(h.split(' ').join('   '), 'extra spaces', 3);
      if (rnd() < 0.9) T(h.split(' ').map((w) => w[0].toUpperCase() + w.slice(1)).join(' ') + ',', 'capitals and a comma', 3);
      if (rnd() < 0.9) T(`${h} ortho`, 'plus ortho word', 8);
    }
    // body: list items, captions, rare three-word phrases
    for (const it of pick(listItems(t).filter((x) => { const p = plain(x); return p.split(' ').length >= 5 && p.length <= 70 && items.get(p) === 1; }), 1)) T(plain(it).split(' ').slice(0, 5).join(' '), 'start of a list item', 10);
    for (const c of pick(captionsOf(t).filter((x) => caps.get(plain(x)) === 1 && x.length >= 30), 1)) { const w = plain(c).split(' '); T(w.slice(0, 6).join(' '), 'start of a figure caption', 10); }
    for (const c of pick(captionsOf(t).filter((x) => caps.get(plain(x)) === 1 && x.length >= 30), 1)) { const w = sig(c).filter((x) => x.length >= 5).sort((a, b) => b.length - a.length).slice(0, 3); if (w.length === 3) T(w.join(' '), 'three longest words of a caption', 12); }
    const cand: string[] = [];
    for (const s of textOf(t)) { const w = plain(s).split(' '); if (w.length < 6) continue; const i = Math.floor(rnd() * (w.length - 3)); const g = w.slice(i, i + 3); if (g.every((x) => x.length > 4 && !GENERIC.has(x)) && grams.get(g.join(' '))?.size === 1) cand.push(g.join(' ')); }
    for (const g of pick(cand, 2)) T(g, 'three rare words from the text', 10);
    // rows, headings, aliases not used by the first two sets
    for (const r of rowsOf(t)) { const p = plain(r); if (p.length >= 10 && p.split(' ').length <= 6 && rows.get(p) === 1 && p.split(' ').filter((w) => w.length > 3 && !GENERIC.has(w)).length >= 2 && rnd() < 0.3) { const w = p.split(' '); T(w.length >= 3 ? w.slice(0, 3).join(' ') : w.join(' ').toUpperCase(), 'row name, three words or capitals', 8); } }
    for (const s of t.sections ?? []) { const p = plain(sectionTitle(s)); if (s.kind !== 'references' && p.length >= 14 && secs.get(p) === 1 && rnd() < 0.3) T(`${p.split(' ').slice(0, 4).join(' ')}`, 'section heading, first four words', 10); }
    for (const a of t.aliases ?? []) { const p = plain(a); if (aliases.get(p) === 1 && p.length >= 5 && rnd() < 0.35) { const w = p.split(' '); if (rnd() < 0.5) T(w.length >= 2 ? w.slice().reverse().join(' ') : `${p} topic`, 'alias reversed', 10); else { const l = w.reduce((x, y) => (y.length > x.length ? y : x), ''); if (l.length >= 6) T(w.map((x) => (x === l ? swapLetters(x) : x)).join(' '), 'alias with swapped letters', 10); } } }
  }

  // tools
  const tools: { title: string; sub: string; to: string; items?: string[] }[] = [
    ...LIVE_CALCULATORS.map((c) => ({ title: c.title, sub: c.sub, to: `/tools/${c.id}` })),
    ...CLASSIFICATIONS.map((c) => ({ title: c.title, sub: c.sub, to: `/classifications/${c.id}` })),
    ...CHECKLISTS.map((c) => ({ title: c.title, sub: c.sub, to: `/checklists/${c.id}`, items: c.sections.flatMap((s) => s.items) })),
  ];
  const toolHeads = new Map<string, number>(); for (const t of tools) count(toolHeads, plain(head(t.title)));
  const itemCount = new Map<string, number>(); for (const t of tools) for (const i of new Set((t.items ?? []).map(plain))) count(itemCount, i);
  for (const t of tools) {
    const h = plain(head(t.title)), w = sig(head(t.title));
    if (toolHeads.get(h) === 1 && w.length >= 1) {
      if (rnd() < 0.6) add({ q: pick([`${h} kya hai`, `${h} ka matlab`, `${h} samjhao`, `${h} jaldi`], 1)[0], style: 'tool: Hinglish 3', to: t.to, top: 8 });
      if (w.length >= 2 && rnd() < 0.6) add({ q: w.map((x) => (x.length >= 6 ? x.slice(0, 5) : x)).join(' '), style: 'tool: word beginnings', to: t.to, top: 10 });
      if (rnd() < 0.4) { const l = w.reduce((a, b) => (b.length > a.length ? b : a), ''); if (l.length >= 6) add({ q: w.map((x) => (x === l ? swapLetters(x) : x)).join(' '), style: 'tool: swapped letters', to: t.to, top: 8 }); }
      if (rnd() < 0.4) add({ q: `${h} ${pick(['meaning', 'cutoff', 'interpretation', 'how to use'], 1)[0]}`, style: 'tool: plus a use word', to: t.to, top: 8 });
    }
    // checklist items: the first words of a line that only this checklist has
    for (const i of pick((t.items ?? []).filter((x) => itemCount.get(plain(x)) === 1 && plain(x).split(' ').length >= 5), 3)) add({ q: plain(i).split(' ').slice(0, 5).join(' '), style: 'checklist item', to: t.to, top: 10 });
    const sw = sig(t.sub).filter((x) => x.length >= 6);
    if (sw.length >= 3 && rnd() < 0.3) add({ q: `${h} ${sw[0]}`, style: 'tool: name plus a word of its description', to: t.to, top: 6 });
  }
  const CAP: Record<string, number> = { 'alias reversed': 450, 'alias with swapped letters': 450, 'start of a figure caption': 330, 'three longest words of a caption': 300 };
  const seen = new Map<string, number>(), kept: Case[] = [];
  for (const c of pick(out, out.length)) { const n = seen.get(c.style) ?? 0; if (CAP[c.style] !== undefined && n >= CAP[c.style]) continue; seen.set(c.style, n + 1); kept.push(c); }
  return kept.slice(0, 4700);
}

export function runCorpus3(search: (q: string) => { hits: Hit[] }) {
  const cases = buildCorpus3();
  const byStyle = new Map<string, { n: number; ok: number; fails: string[] }>();
  const byLetter = new Map<string, number>();
  const bump = (style: string, ok: boolean, q: string) => { const r = byStyle.get(style) ?? { n: 0, ok: 0, fails: [] }; r.n++; if (ok) r.ok++; else if (r.fails.length < 80) r.fails.push(q); byStyle.set(style, r); const l = plain(q)[0] ?? '#'; byLetter.set(l, (byLetter.get(l) ?? 0) + 1); };
  for (const c of cases) bump(c.style, okCase(search(c.q).hits, c), c.q);
  for (const [q, style, re] of HAND3) bump(`hand: ${style}`, okHand(search(q).hits, new RegExp(re, 'i')), q);
  let n = 0, ok = 0; for (const r of byStyle.values()) { n += r.n; ok += r.ok; }
  return { n, ok, byStyle, byLetter, generated: cases.length };
}
