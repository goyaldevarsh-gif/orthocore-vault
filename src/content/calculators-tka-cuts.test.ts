import { describe, it, expect } from 'vitest';
import { tkaCutCheck } from './calculators-tka-cuts';

describe('TKR cut check', () => {
  it('patella: bone left and overstuffing', () => {
    expect(tkaCutCheck({ part: 1, pOrig: 24, pCut: 10, pButton: 9 })?.tone).toBe('ok');
    expect(tkaCutCheck({ part: 1, pOrig: 24, pCut: 10, pButton: 9 })?.value).toBe('Bone left 14 mm');
    expect(tkaCutCheck({ part: 1, pOrig: 24, pCut: 14, pButton: 9 })?.tone).toBe('warn');
    expect(tkaCutCheck({ part: 1, pOrig: 24, pCut: 6, pButton: 9 })?.headline).toMatch(/overstuffed/);
    expect(tkaCutCheck({ part: 1, pOrig: 24 })).toBeNull();
  });
  it('distal femur: joint line shift', () => {
    expect(tkaCutCheck({ part: 2, fImp: 9, fCut: 9 })?.headline).toBe('Joint line unchanged');
    expect(tkaCutCheck({ part: 2, fImp: 9, fCut: 11 })?.value).toBe('+2 mm');
    expect(tkaCutCheck({ part: 2, fImp: 9, fCut: 12 })?.tone).toBe('warn');
    expect(tkaCutCheck({ part: 2, fImp: 9, fCut: 7 })?.tone).toBe('ok');
  });
});
