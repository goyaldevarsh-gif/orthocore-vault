import { describe, it, expect } from 'vitest';
import { caprini, stopBang, fourAt, cockcroft, canalFlare, spinopelvic, fjs12, womacNorm, oxfordScore, EXTRA_CALCULATORS } from './calculators-extra';

describe('extra calculators', () => {
  it('Caprini: elective arthroplasty alone is 5', () => {
    const v: Record<string, number> = { c_age: 0 };
    for (const f of EXTRA_CALCULATORS[0].fields) if (f.id !== 'c_age') v[f.id] = f.id === 'c_tja' ? 1 : 0;
    expect(caprini(v)?.value).toBe('Caprini 5');
  });
  it('STOP-Bang bands', () => {
    const v = { snore: 1, tired: 1, observed: 1, pressure: 0, bmi35: 0, age50: 0, neck: 0, male: 0 };
    expect(stopBang(v)?.headline).toMatch(/Intermediate/);
  });
  it('4AT: refusing the months test scores 1, untestable scores 2', () => {
    const months = EXTRA_CALCULATORS.find((c) => c.id === '4at')?.fields.find((f) => f.id === 'a3');
    const score = (re: RegExp) => months?.kind === 'choice' ? months.options.find((o) => re.test(o.label))?.value : undefined;
    expect(score(/refuses/)).toBe(1); expect(score(/Untestable/)).toBe(2);
  });
  it('4AT', () => { expect(fourAt({ a1: 0, a2: 1, a3: 0, a4: 0 })?.value).toBe('4AT 1'); expect(fourAt({ a1: 4, a2: 0, a3: 0, a4: 0 })?.headline).toMatch(/delirium/); });
  it('Cockcroft–Gault', () => {
    expect(cockcroft({ cgAge: 70, cgWt: 70, cgSex: 0, cgUnit: 0, cgCr: 100 })?.value).toBe('60 mL/min');
    expect(cockcroft({ cgAge: 70, cgWt: 70, cgSex: 1, cgUnit: 1, cgCr: 1 })?.value).toBe('58 mL/min');
  });
  it('canal flare index', () => { expect(canalFlare({ cfi20: 60, cfiIs: 10 })?.headline).toMatch(/Champagne/); expect(canalFlare({ cfi20: 24, cfiIs: 10 })?.headline).toMatch(/Stovepipe/); });
  it('spinopelvic', () => { expect(spinopelvic({ pt: 15, ss: 40 })?.value).toBe('PI 55°'); });
  it('score entry', () => {
    expect(fjs12({ fjs: 12 })?.value).toBe('FJS 100');
    expect(womacNorm({ wp: 10, ws: 4, wf: 34 })?.value).toMatch(/50/);
    expect(oxfordScore({ oxs: 42 })?.headline).toMatch(/Best band/);
    expect(oxfordScore({ oxs: 26 })?.headline).toMatch(/Lowest band/);
  });
});
