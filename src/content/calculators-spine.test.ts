import { describe, it, expect } from 'vitest';
import { slic, isncsciTotals, joa17 } from './calculators-spine';

describe('spine tools (SLIC, ISNCSCI totals, JOA)', () => {
  it('SLIC bands', () => {
    expect(slic({ morph: 2, dlc: 0, neuro: 0 })?.value).toBe('SLIC 2');
    expect(slic({ morph: 2, dlc: 0, neuro: 0 })?.tone).toBe('ok');
    expect(slic({ morph: 3, dlc: 1, neuro: 0 })?.value).toBe('SLIC 4');
    expect(slic({ morph: 4, dlc: 2, neuro: 3, cord: 1 })?.value).toBe('SLIC 10');
    expect(slic({ morph: 3, dlc: 2, neuro: 0 })?.headline).toMatch(/senior/);
    expect(slic({ morph: 4, dlc: 2, neuro: 0 })?.headline).toBe('Usually treated with surgery');
    expect(slic({ morph: 1, dlc: 0, neuro: 1 })).toBeNull();
    expect(slic({ morph: 1, dlc: 0, neuro: 0, cord: 1 })?.value).toBe('SLIC 1');
  });
  it('ISNCSCI totals add both sides', () => {
    const r = isncsciTotals({ rue: 25, lue: 20, rle: 10, lle: 5, rlt: 56, llt: 50, rpp: 40, lpp: 30 });
    expect(r?.value).toBe('Motor 60 / 100');
    expect(r?.headline).toBe('Light touch 106 / 112, pin prick 70 / 112');
    expect(isncsciTotals({ rue: 26, lue: 0, rle: 0, lle: 0, rlt: 0, llt: 0, rpp: 0, lpp: 0 })?.headline).toMatch(/out of range/);
    expect(isncsciTotals({ rue: 25 })).toBeNull();
  });
  it('JOA 17 totals', () => {
    expect(joa17({ arm: 4, leg: 4, sensArm: 2, sensLeg: 2, sensTrunk: 2, bladder: 3 })?.value).toBe('JOA 17 / 17');
    expect(joa17({ arm: 2, leg: 3, sensArm: 1, sensLeg: 2, sensTrunk: 2, bladder: 2 })?.value).toBe('JOA 12 / 17');
    expect(joa17({ arm: 2 })).toBeNull();
  });
});
