import { TOPICS } from '../content';
import { LIVE_CALCULATORS } from '../content/calculators';
import { CLASSIFICATIONS } from '../content/classifications';
import { CHECKLISTS } from '../content/checklists';
import { sectionTitle } from '../content/types';
import type { Hit } from './search';
import { buildCorpus, head, HAND, okCase, okHand, plain, sig, type Case } from './search-corpus';
import { HAND2 } from './search-hand2';

/**
 * A second set of queries, different from search-corpus.ts: no query here appears there.
 * Made from the content in new typing styles (every row and heading, body phrases, acronyms, keyboard typos, viva wording, Hinglish) plus a hand-written set (HAND2) of what a resident types
 * (symptoms, exam findings, viva questions, short forms, drugs and implants, scores, misspellings).
 */
let seed = 987654;
const rnd = () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };
const pick = <T,>(a: T[], n: number): T[] => a.map((x) => [rnd(), x] as const).sort((x, y) => x[0] - y[0]).slice(0, n).map((x) => x[1]);
const NEIGHBOUR: Record<string, string> = { a: 's', s: 'd', d: 'f', e: 'r', r: 't', t: 'y', i: 'o', o: 'p', n: 'm', m: 'n', l: 'k', k: 'j', c: 'v', v: 'b', b: 'v', u: 'i', h: 'j', g: 'h', p: 'o', w: 'e', y: 't', f: 'g' };
const wrongKey = (w: string) => { const i = 1 + Math.floor(rnd() * (w.length - 2)); return w.slice(0, i) + (NEIGHBOUR[w[i]] ?? w[i]) + w.slice(i + 1); };
const doubled = (w: string) => { const i = 1 + Math.floor(rnd() * (w.length - 2)); return w.slice(0, i) + w[i] + w.slice(i); };
const longestTwo = (w: string[]) => [...w].sort((a, b) => b.length - a.length).slice(0, 2);
const STOP2 = new Set(['that', 'this', 'with', 'from', 'than', 'then', 'when', 'what', 'does', 'have', 'into', 'will', 'not', 'are', 'the', 'and', 'for']);
const inOrder = (words: string[], keep: string[]) => words.filter((w) => keep.includes(w));

export function buildCorpus2(): Case[] {
  seed = 987654;
  const taken = new Set<string>([...buildCorpus().map((c) => plain(c.q)), ...HAND.map((h) => plain(h[0])), ...HAND2.map((h) => plain(h[0]))]);
  const out: Case[] = [];
  const add = (c: Case) => { const k = plain(c.q); if (k.length < 3 || taken.has(k)) return; taken.add(k); out.push(c); };
  const full = TOPICS.filter((t) => t.status === 'full');

  // How many topics use each head, row name, section title, alias, acronym, phrase: a query two topics both answer has no single right page.
  const count = (m: Map<string, number>, k: string) => m.set(k, (m.get(k) ?? 0) + 1);
  const heads = new Map<string, number>(), rows = new Map<string, number>(), secs = new Map<string, number>(), aliases = new Map<string, number>(), grams = new Map<string, Set<string>>();
  const rowsOf = (t: (typeof full)[number]) => { const r: string[] = []; for (const s of t.sections ?? []) for (const b of [...s.quick, ...(s.detailed ?? [])]) { if (b.t === 'steps') r.push(...b.items.map((i) => i.title)); if (b.t === 'table') r.push(...b.rows.map((x) => x[0])); } return r; };
  const sentencesOf = (t: (typeof full)[number]) => { const r: string[] = []; for (const s of t.sections ?? []) for (const b of [...s.quick, ...(s.detailed ?? [])]) { if (b.t === 'p' || b.t === 'pearl' || b.t === 'warn' || b.t === 'why') r.push(...b.text.split(/(?<=[.;:])\s+/)); if (b.t === 'list') r.push(...b.items); } return r; };
  for (const t of full) {
    count(heads, plain(head(t.title)));
    for (const r of new Set(rowsOf(t).map(plain))) count(rows, r);
    for (const s of new Set((t.sections ?? []).map((x) => plain(sectionTitle(x))))) count(secs, s);
    for (const a of new Set((t.aliases ?? []).map(plain))) count(aliases, a);
    for (const s of sentencesOf(t)) { const w = plain(s).split(' '); for (let i = 0; i + 4 <= w.length; i++) { const g = w.slice(i, i + 4).join(' '); (grams.get(g) ?? grams.set(g, new Set()).get(g)!).add(t.id); } }
  }

  for (const t of full) {
    const h = plain(head(t.title)), words = sig(head(t.title)), to = `/topic/${t.id}`;
    const unique = heads.get(h) === 1 && words.length >= 2;
    if (unique) {
      const T = (q: string, style: string, top = 8) => add({ q, style, to, top });
      if (rnd() < 0.5) T(pick([`what is ${h}`, `define ${h}`, `explain ${h}`, `${h} viva`, `short note on ${h}`, `${h} in short`, `tell me about ${h}`, `${h} notes`], 1)[0], 'viva wording');
      if (rnd() < 0.5) T(pick([`${h} ke bare mein`, `${h} kab karte hain`, `${h} ke steps`, `${h} ki complications`, `${h} kaise hota hai`, `${h} samjhao`, `${h} ka management`, `${h} kya hota hai`], 1)[0], 'Hinglish phrasing 2');
      if (rnd() < 0.4) T(pick([`show me ${h}`, `open ${h}`, `i want to read about ${h}`, `need ${h}`, `${h} please`, `${h} topic`, `${h} page`], 1)[0], 'spoken request');
      if (words.length >= 2 && rnd() < 0.4) T(longestTwo(words).join(' '), 'two longest words', 10);
      if (words.length >= 2 && rnd() < 0.3) T(words.slice(-2).join(' '), 'last two words', 10);
      if (words.length >= 3 && rnd() < 0.25) T(words.slice(1).join(' '), 'without the first word', 10);
      if (rnd() < 0.3) { const l = words.reduce((a, b) => (b.length > a.length ? b : a), ''); if (l.length >= 6) T(words.map((w) => (w === l ? wrongKey(w) : w)).join(' '), 'typo: wrong key', 8); }
      if (rnd() < 0.2) { const l = words.reduce((a, b) => (b.length > a.length ? b : a), ''); if (l.length >= 6) T(words.map((w) => (w === l ? doubled(w) : w)).join(' '), 'typo: doubled letter', 8); }
      if (words.length === 2 && rnd() < 0.3) T(words.join(''), 'joined words', 8);
      if (rnd() < 0.2) T(`  ${head(t.title).toUpperCase()}!! `, 'capitals and punctuation', 3);
      if (rnd() < 0.2) T(h.replace(/\b(\w)/g, (m) => m.toUpperCase()).replace(/ /g, '-'), 'hyphenated', 8);
      if (rnd() < 0.2) T(`${h} ${t.region.toLowerCase()}`, 'topic plus region', 8);
      if (rnd() < 0.15) T(`${h} guideline`, 'topic plus guideline', 8);
      if (rnd() < 0.15) T(`${h} management`, 'topic plus management', 8);
      if (rnd() < 0.12) T(`${h} exam answer`, 'topic plus exam answer', 8);
      // acronym written in the title: "(PJI)" or a leading short form
      const m = t.title.match(/\(([A-Z][A-Za-z0-9-]{1,7})\)/);
      if (m && [...heads.keys()].filter((k) => k.split(' ').includes(plain(m[1]))).length <= 1) { T(m[1], 'short form alone', 6); T(m[1].toLowerCase() + ' ortho', 'short form plus ortho', 8); }
    }
    // every step or table row name, with and without the topic
    for (const r of rowsOf(t)) {
      const p = plain(r);
      if (p.length < 10 || p.split(' ').length > 6 || rows.get(p) !== 1 || p.split(' ').filter((w) => w.length > 3).length < 2) continue;
      if (rnd() < 0.2) add({ q: p, style: 'row name (all rows)', to, top: 8 });
      else if (rnd() < 0.12 && unique) add({ q: `${p} ${h}`, style: 'row name plus topic', to, top: 6 });
      else if (rnd() < 0.1) { const w = p.split(' '); const l = w.reduce((a, b) => (b.length > a.length ? b : a), ''); if (l.length >= 7) add({ q: w.map((x) => (x === l ? wrongKey(x) : x)).join(' '), style: 'row name with typo', to, top: 8 }); }
    }
    // headings of parts
    for (const s of t.sections ?? []) {
      const p = plain(sectionTitle(s));
      if (s.kind === 'references' || p.length < 12 || secs.get(p) !== 1) continue;
      if (rnd() < 0.25) add({ q: p, style: 'section heading (all)', to, top: 8 });
      else if (rnd() < 0.15 && unique) add({ q: `${p} ${h}`, style: 'section heading plus topic', to, top: 6 });
    }
    // aliases not already used
    for (const a of t.aliases ?? []) {
      const p = plain(a);
      if (aliases.get(p) !== 1 || p.length < 5) continue;
      if (rnd() < 0.5) add({ q: a.toUpperCase(), style: 'alias in capitals', to, top: 8 });
      else if (rnd() < 0.3) { const w = p.split(' '); const l = w.reduce((x, y) => (y.length > x.length ? y : x), ''); if (l.length >= 7) add({ q: w.map((x) => (x === l ? wrongKey(x) : x)).join(' '), style: 'alias with typo', to, top: 8 }); }
      else if (rnd() < 0.3) add({ q: `${p} kya hai`, style: 'alias, Hinglish', to, top: 8 });
    }
    // a phrase from the body: four words in a row that appear in this topic only
    const cand: string[] = [];
    for (const s of sentencesOf(t)) { const w = plain(s).split(' '); if (w.length < 8) continue; const i = Math.floor(rnd() * (w.length - 4)); const g = w.slice(i, i + 4); if (g.every((x) => x.length > 2) && g.filter((x) => x.length > 3 && !STOP2.has(x)).length >= 3 && grams.get(g.join(' '))?.size === 1) cand.push(g.join(' ')); }
    for (const g of pick(cand, 3)) add({ q: g, style: 'phrase from the body text', to, top: 10 });
  }

  // tools
  const tools: { title: string; to: string }[] = [
    ...LIVE_CALCULATORS.map((c) => ({ title: c.title, to: `/tools/${c.id}` })),
    ...CLASSIFICATIONS.map((c) => ({ title: c.title, to: `/classifications/${c.id}` })),
    ...CHECKLISTS.map((c) => ({ title: c.title, to: `/checklists/${c.id}` })),
  ];
  const toolHeads = new Map<string, number>(); for (const t of tools) count(toolHeads, plain(head(t.title)));
  for (const t of tools) {
    const h = plain(head(t.title)), w = sig(head(t.title));
    if (toolHeads.get(h) !== 1 || w.length < 2) continue;
    if (rnd() < 0.5) add({ q: pick([`${h} calculator`, `${h} score`, `${h} online`, `calculate ${h}`, `${h} chart`, `${h} tool`, `${h} viva`], 1)[0], style: 'tool plus a word', to: t.to, top: 5 });
    if (w.length >= 2 && rnd() < 0.5) add({ q: longestTwo(w).join(' '), style: 'tool: two longest words', to: t.to, top: 8 });
    if (rnd() < 0.4) { const l = w.reduce((a, b) => (b.length > a.length ? b : a), ''); if (l.length >= 6) add({ q: w.map((x) => (x === l ? wrongKey(x) : x)).join(' '), style: 'tool: typo', to: t.to, top: 8 }); }
    if (rnd() < 0.3) add({ q: `${h} kya hai`, style: 'tool: Hinglish', to: t.to, top: 8 });
    if (rnd() < 0.3) add({ q: head(t.title).toUpperCase(), style: 'tool: capitals', to: t.to, top: 5 });
    if (w.length >= 3 && rnd() < 0.3) add({ q: inOrder(w, [w[0], w[w.length - 1]]).join(' '), style: 'tool: first and last word', to: t.to, top: 8 });
  }
  // keep the styles in proportion: a style with thousands of candidates (aliases, body phrases) is trimmed
  const CAP: Record<string, number> = { 'alias in capitals': 200, 'alias with typo': 280, 'alias, Hinglish': 150, 'phrase from the body text': 420, 'row name (all rows)': 420, 'row name plus topic': 220, 'row name with typo': 120 };
  const kept: Case[] = [], seen = new Map<string, number>();
  for (const c of pick(out, out.length)) { const n = seen.get(c.style) ?? 0; if (CAP[c.style] !== undefined && n >= CAP[c.style]) continue; seen.set(c.style, n + 1); kept.push(c); }
  return kept.slice(0, 2250);
}

export function runCorpus2(search: (q: string) => { hits: Hit[] }) {
  const cases = buildCorpus2();
  const byStyle = new Map<string, { n: number; ok: number; fails: string[] }>();
  const bump = (style: string, ok: boolean, q: string) => { const r = byStyle.get(style) ?? { n: 0, ok: 0, fails: [] }; r.n++; if (ok) r.ok++; else if (r.fails.length < 60) r.fails.push(q); byStyle.set(style, r); };
  for (const c of cases) bump(c.style, okCase(search(c.q).hits, c), c.q);
  for (const [q, style, re] of HAND2) bump(`hand: ${style}`, okHand(search(q).hits, new RegExp(re, 'i')), q);
  let n = 0, ok = 0; for (const r of byStyle.values()) { n += r.n; ok += r.ok; }
  return { n, ok, byStyle, generated: cases.length };
}
