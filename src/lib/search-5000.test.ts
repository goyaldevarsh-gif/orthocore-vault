import { describe, expect, it } from 'vitest';
import { searchWithMeta } from './search';
import { buildCorpus, HAND, plain } from './search-corpus';
import { buildCorpus2 } from './search-corpus2';
import { HAND2 } from './search-hand2';
import { buildCorpus3, runCorpus3 } from './search-corpus3';
import { HAND3 } from './search-hand3';

describe('third set: 5,000+ queries, A to Z', () => {
  it('shares no query with sets 1 and 2', () => {
    // The generated parts are built to avoid each other and the hand lists. A hand list can meet a generated query only when content changes, so hand lists are only checked against each other.
    const before = new Set([...buildCorpus().map((c) => plain(c.q)), ...buildCorpus2().map((c) => plain(c.q))]);
    expect(buildCorpus3().map((c) => c.q).filter((q) => before.has(plain(q)))).toEqual([]);
    const hand = [...HAND, ...HAND2].map((h) => plain(h[0])), mine = HAND3.map((h) => plain(h[0]));
    expect(mine.filter((q) => hand.includes(q))).toEqual([]);
    expect(new Set(mine).size).toBe(mine.length);
  });
  it('keeps the pass rate high', () => {
    const { n, ok, byStyle, byLetter } = runCorpus3((q) => searchWithMeta(q));
    const lines = [...byStyle.entries()].map(([s, r]) => `${s.padEnd(40)} ${String(r.ok).padStart(4)}/${String(r.n).padEnd(4)} ${((100 * r.ok) / r.n).toFixed(0)}%  ${r.fails.join(' | ')}`);
    console.log(`PASS3 ${ok}/${n} = ${((100 * ok) / n).toFixed(1)}%\nLETTERS ${[...byLetter.entries()].sort().map(([l, c]) => `${l}:${c}`).join(' ')}\n${lines.join('\n')}`);
    expect(n).toBeGreaterThanOrEqual(5000);
    expect(ok / n).toBeGreaterThanOrEqual(Number(process.env.MIN_PASS3 ?? 0.95));
  }, 3_600_000);
});
