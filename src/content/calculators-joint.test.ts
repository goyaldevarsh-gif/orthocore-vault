import { describe, expect, it } from 'vitest';
import { avnDecision, crime80, ebjis, klic, tanRisk, wearRate, JOINT_CALCULATORS } from './calculators-joint';

const zero = (id: string) => Object.fromEntries(JOINT_CALCULATORS.find((c) => c.id === id)!.fields.filter((f) => f.kind !== 'number').map((f) => [f.id, 0]));

describe('joint calculators', () => {
  it('KLIC: all items give 9.5, and the bands follow the published bars', () => {
    expect(klic({ kK: 1, kL: 1, kI: 1, kC: 1, kCrp: 1 })?.value).toBe('KLIC 9.5');
    expect(klic({ ...zero('klic'), kK: 1 })?.headline).toMatch(/4\.5%/);
    expect(klic({ ...zero('klic'), kK: 1, kL: 1 })?.headline).toMatch(/19%/);
    expect(klic({ ...zero('klic'), kK: 1, kC: 1 })?.headline).toMatch(/55%/);
    expect(klic({ ...zero('klic'), kK: 1, kC: 1, kCrp: 1 })?.headline).toMatch(/71%/);
  });
  it('CRIME80: exchange takes a point off', () => {
    expect(crime80({ ...zero('crime80'), crE: 1 })?.headline).toMatch(/22%/);
    expect(crime80({ ...zero('crime80') })?.headline).toMatch(/28%/);
    expect(crime80({ ...zero('crime80'), crR: 1, crI: 1 })?.headline).toMatch(/79%/);
  });
  it('EBJIS: proof, likely, not settled, unlikely', () => {
    const z = zero('ebjis-2021');
    expect(ebjis({ ...z, eSinus: 1 })?.value).toBe('Confirmed');
    expect(ebjis({ ...z, eWbc: 3200, ePmn: 50 })?.value).toBe('Confirmed');
    expect(ebjis({ ...z, eCrp: 1, eWbc: 2000, ePmn: 50 })?.value).toBe('Likely');
    expect(ebjis({ ...z, eCrp: 1, eWbc: 500, ePmn: 20 })?.value).toBe('Not settled');
    expect(ebjis({ ...z, eWbc: 500, ePmn: 20 })?.headline).toBe('Infection unlikely');
    expect(ebjis(z)?.headline).toBe('Nothing positive so far');
  });
  it('Tan 2018: BMI 30, primary knee', () => {
    const z = { ...zero('pji-risk'), tBmi: 30, tOp: 28, tPrior: 0 };
    expect(tanRisk(z)?.value).toBe('28 points');
    expect(tanRisk(z)?.headline).toMatch(/0\.79%/);
    expect(tanRisk({ ...z, tOp: 81, tPrior: 100 })?.headline).toMatch(/over 18\.9%/);
  });
  it('wear is corrected for film size', () => {
    expect(wearRate({ wHead: 28, wHeadFilm: 33.6, wMove: 1.2, wYears: 10 })?.value).toBe('0.10 mm per year');
    expect(wearRate({ wHead: 28, wHeadFilm: 28, wMove: 1, wYears: 0 })?.headline).toMatch(/Check/);
  });
  it('AVN decision: stage, size and option', () => {
    expect(avnDecision({ aStage: 5, aPain: 1, aJic: 1 })?.headline).toMatch(/total hip/);
    expect(avnDecision({ aStage: 3, aPain: 1, aJic: 2 })?.headline).toMatch(/replacement is favoured/);
    const r = avnDecision({ aStage: 2, aPain: 1, aJic: 3, aAp: 130, aLat: 120 });
    expect(r?.headline).toMatch(/core decompression/);
    expect(r?.lines.join(' ')).toMatch(/250°. High risk/);
    expect(avnDecision({ aStage: 1, aPain: 0, aJic: 1, aAp: 80, aLat: 70 })?.headline).toMatch(/watch/);
    expect(avnDecision({ aStage: 1, aPain: 0 })).toBeNull();
  });
});
