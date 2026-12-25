import { describe, expect, it } from 'vitest';
import { searchWithMeta } from './search';
import { buildCorpus, plain } from './search-corpus';
import { buildCorpus2, runCorpus2 } from './search-corpus2';
import { HAND2 } from './search-hand2';
import { HAND } from './search-corpus';


describe('second set of 2,500+ queries', () => {
  it('shares no query with the first set', () => {
    const first = new Set([...buildCorpus().map((c) => plain(c.q)), ...HAND.map((h) => plain(h[0]))]);
    const clash = [...buildCorpus2().map((c) => c.q), ...HAND2.map((h) => h[0])].filter((q) => first.has(plain(q)));
    expect(clash).toEqual([]);
  });
  it('keeps the pass rate high', () => {
    const { n, ok, byStyle } = runCorpus2((q) => searchWithMeta(q));
    const lines = [...byStyle.entries()].map(([s, r]) => `${s.padEnd(34)} ${String(r.ok).padStart(4)}/${String(r.n).padEnd(4)} ${((100 * r.ok) / r.n).toFixed(0)}%  ${r.fails.join(' | ')}`);
    console.log(`PASS2 ${ok}/${n} = ${((100 * ok) / n).toFixed(1)}%\n${lines.join('\n')}`);
    expect(n).toBeGreaterThanOrEqual(2500);
    expect(ok / n).toBeGreaterThanOrEqual(Number(process.env.MIN_PASS2 ?? 0.95));
  }, 3_600_000);
});
