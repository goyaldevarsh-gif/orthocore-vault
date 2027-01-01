import { describe, expect, it } from 'vitest';
import { searchWithMeta } from './search';
import { buildCorpus4, runCorpus4, runHand4 } from './search-corpus4';
import { buildCorpus } from './search-corpus';
import { buildCorpus2 } from './search-corpus2';
import { buildCorpus3 } from './search-corpus3';
import { HAND4 } from './search-hand4';
import { plain } from './search-corpus';

describe('fourth set: 9,000 generated queries plus 300 hand queries (total over all sets: 20,000+)', () => {
  it('shares no query with sets 1 to 3 and has no repeats', () => {
    const before = new Set([...buildCorpus(), ...buildCorpus2(), ...buildCorpus3()].map((c) => plain(c.q)));
    const mine = buildCorpus4().map((c) => plain(c.q));
    expect(mine.filter((q) => before.has(q))).toEqual([]);
    expect(new Set(mine).size).toBe(mine.length);
    expect(HAND4.length).toBeGreaterThanOrEqual(300);
  });
  it('finds the right page', () => {
    const m = runCorpus4((q) => searchWithMeta(q));
    const lines = [...m.byStyle.entries()].map(([s, r]) => `${s.padEnd(38)} ${String(r.ok).padStart(4)}/${String(r.n).padEnd(4)} top1 ${((100 * r.top1) / r.n).toFixed(0)}% top3 ${((100 * r.top3) / r.n).toFixed(0)}%  ${r.fails.join(' | ')}`);
    console.log(`PASS4 n=${m.n} ok=${(100 * m.ok / m.n).toFixed(2)}% top1=${(100 * m.top1 / m.n).toFixed(2)}% top3=${(100 * m.top3 / m.n).toFixed(2)}% section=${m.section.ok}/${m.section.n}\n${lines.join('\n')}`);
    expect(m.n).toBeGreaterThanOrEqual(process.env.FULL ? 8000 : 2500);
    expect(m.ok / m.n).toBeGreaterThanOrEqual(Number(process.env.MIN_OK4 ?? 0.955));
    expect(m.top3 / m.n).toBeGreaterThanOrEqual(Number(process.env.MIN_TOP3 ?? 0.9));
  }, 3_600_000);
  it('answers what residents type', () => {
    const h = runHand4((q) => searchWithMeta(q));
    console.log(`HAND4 n=${h.n} top1=${h.top1} (${(100 * h.top1 / h.n).toFixed(1)}%) top3=${h.top3} (${(100 * h.top3 / h.n).toFixed(1)}%)\nNOT TOP1:\n${h.fails1.join('\n')}\nNOT TOP3: ${h.fails3.join(' | ')}`);
    expect(h.top3 / h.n).toBeGreaterThanOrEqual(Number(process.env.MIN_HAND_TOP3 ?? 0.97));
    expect(h.top1 / h.n).toBeGreaterThanOrEqual(Number(process.env.MIN_HAND_TOP1 ?? 0.92));
  }, 600_000);
});
