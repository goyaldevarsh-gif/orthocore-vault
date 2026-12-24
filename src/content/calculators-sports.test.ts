import { describe, it, expect } from 'vitest';
import { lysholmScore, scoreChange } from './calculators-sports';

describe('sports score tools', () => {
  it('Lysholm: best answers give 100, worst give 0, and all items are needed', () => {
    const best = { lyLimp: 5, lySupport: 5, lyLock: 15, lyStairs: 10, lyInst: 25, lyPain: 25, lySwell: 10, lySquat: 5 };
    expect(lysholmScore(best)?.value).toBe('Lysholm 100 / 100');
    const worst = Object.fromEntries(Object.keys(best).map((k) => [k, 0]));
    expect(lysholmScore(worst)?.value).toBe('Lysholm 0 / 100');
    expect(lysholmScore({ ...best, lySquat: undefined })).toBeNull();
  });
  it('score change: Lysholm +12 clears the MCID of 10.1; pain VAS fall counts as improvement', () => {
    const r = scoreChange({ scaleIx: 0, scBase: 60, scNow: 72 });
    expect(r?.headline).toMatch(/reaches the lowest printed MCID/);
    expect(r?.lines.join(' ')).toMatch(/improvement/);
    const v = scoreChange({ scaleIx: 4, scBase: 70, scNow: 40 });
    expect(v?.lines[0]).toMatch(/improvement/);
    expect(scoreChange({ scaleIx: 0, scBase: 60, scNow: 63 })?.headline).toMatch(/Below the lowest printed MCID/);
    expect(scoreChange({ scaleIx: 0, scBase: 60 })).toBeNull();
  });
});
