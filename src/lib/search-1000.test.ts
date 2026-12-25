import { describe, expect, it } from 'vitest';
import { searchWithMeta } from './search';
import { runCorpus } from './search-corpus';

describe('1000+ queries', () => {
  it('keeps the pass rate high', () => {
    const { n, ok, byStyle } = runCorpus((q) => searchWithMeta(q));
    const lines = [...byStyle.entries()].map(([s, r]) => `${s.padEnd(34)} ${String(r.ok).padStart(4)}/${String(r.n).padEnd(4)} ${((100 * r.ok) / r.n).toFixed(0)}%  ${r.fails.slice(0, 40).join(' | ')}`);
    console.log(`PASS ${ok}/${n} = ${((100 * ok) / n).toFixed(1)}%\n${lines.join('\n')}`);
    expect(n).toBeGreaterThanOrEqual(1000);
    expect(ok / n).toBeGreaterThanOrEqual(Number(process.env.MIN_PASS ?? 0.95));
  }, 3_600_000);
});
