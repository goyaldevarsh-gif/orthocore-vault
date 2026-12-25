import { describe, expect, it } from 'vitest';
import { searchWithMeta } from './search';
import { buildCorpus, HAND, plain } from './search-corpus';
import { buildCorpus2 } from './search-corpus2';
import { HAND2 } from './search-hand2';
import { buildCorpus3, runCorpus3 } from './search-corpus3';
import { HAND3 } from './search-hand3';

describe('third set: 5,000+ queries, A to Z', () => {
  it('shares no query with sets 1 and 2', () => {
    const before = new Set([...buildCorpus().map((c) => plain(c.q)), ...buildCorpus2().map((c) => plain(c.q)), ...HAND.map((h) => plain(h[0])), ...HAND2.map((h) => plain(h[0]))]);
    const clash = [...buildCorpus3().map((c) => c.q), ...HAND3.map((h) => h[0])].filter((q) => before.has(plain(q)));
    expect(clash).toEqual([]);
  });
  it('keeps the pass rate high', () => {
    const { n, ok, byStyle, byLetter } = runCorpus3((q) => searchWithMeta(q));
    const lines = [...byStyle.entries()].map(([s, r]) => `${s.padEnd(40)} ${String(r.ok).padStart(4)}/${String(r.n).padEnd(4)} ${((100 * r.ok) / r.n).toFixed(0)}%  ${r.fails.join(' | ')}`);
    console.log(`PASS3 ${ok}/${n} = ${((100 * ok) / n).toFixed(1)}%\nLETTERS ${[...byLetter.entries()].sort().map(([l, c]) => `${l}:${c}`).join(' ')}\n${lines.join('\n')}`);
    expect(n).toBeGreaterThanOrEqual(5000);
    expect(ok / n).toBeGreaterThanOrEqual(Number(process.env.MIN_PASS3 ?? 0.95));
  }, 3_600_000);
});
