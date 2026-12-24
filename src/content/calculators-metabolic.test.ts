import { describe, it, expect } from 'vitest';
import { ra2010, cdaiSdai, gout2015, tScore, axspa, caspar } from './calculators-metabolic';

describe('metabolic calculators', () => {
  it('T-score', () => {
    expect(tScore({ bmd: 0.7, youngMean: 1.0, sd: 0.12 })?.value).toBe('T -2.5');
  });
  it('RA 2010: 6 or more classifies', () => {
    expect(ra2010({ joints: 3, sero: 2, acute: 1, dur: 0 })?.headline).toMatch(/Classified/);
    expect(ra2010({ joints: 1, sero: 2, acute: 1, dur: 1 })?.headline).toMatch(/Below 6/);
    expect(ra2010({ joints: 1 })).toBeNull();
  });
  it('CDAI and SDAI bands', () => {
    const r = cdaiSdai({ tjc: 4, sjc: 3, pga: 3, ega: 2, crp: 0.5 });
    expect(r?.value).toBe('CDAI 12 · SDAI 12.5');
    expect(r?.headline).toMatch(/moderate/);
    expect(cdaiSdai({ tjc: 0, sjc: 0, pga: 1, ega: 1 })?.headline).toMatch(/remission/);
    expect(cdaiSdai({ tjc: 29, sjc: 0, pga: 1, ega: 1 })).toBeNull();
  });
  it('Gout 2015: crystals suffice; else 8 needed', () => {
    expect(gout2015({ entry: 1, msu: 1 })?.headline).toMatch(/crystals/);
    expect(gout2015({ entry: 0 })?.headline).toMatch(/Entry/);
    const full = { entry: 1, msu: 0, pattern: 2, chars: 3, course: 2, tophus: 0, urate: 3, fluid: 0, dcs: 0, erosion: 0 };
    expect(gout2015(full)?.value).toBe('10');
    expect(gout2015({ ...full, pattern: 0, chars: 1, course: 1, urate: -4 })?.headline).toMatch(/Below 8/);
  });
});

import { craniocervical } from './calculators-metabolic';
describe('craniocervical', () => {
  it('uses sex-specific cut-offs', () => {
    expect(craniocervical({ male: 1, ranawat: 14 })?.headline).toMatch(/Suggests/);
    expect(craniocervical({ male: 0, ranawat: 14, rj: 30 })?.headline).toMatch(/Not suggestive/);
    expect(craniocervical({ male: 0, rj: 28 })?.headline).toMatch(/Suggests/);
    expect(craniocervical({ male: 1 })).toBeNull();
  });
});

import { caPhosphate } from './calculators-metabolic';
describe('Ca x P', () => {
  it('splits at 2.4', () => {
    expect(caPhosphate({ ca: 2.0, p: 1.0 })?.headline).toMatch(/Below 2.4/);
    expect(caPhosphate({ ca: 2.4, p: 1.2 })?.headline).toMatch(/Above 2.4/);
  });
  it('ASAS axSpA: imaging arm or HLA-B27 arm', () => {
    expect(axspa({ pain: 1, age: 1, sij: 1, b27: 0, feat: 1 })?.headline).toMatch(/imaging arm/);
    expect(axspa({ pain: 1, age: 1, sij: 0, b27: 1, feat: 2 })?.headline).toMatch(/HLA-B27 arm/);
    expect(axspa({ pain: 1, age: 1, sij: 0, b27: 1, feat: 1 })?.value).toBe('Not met');
    expect(axspa({ pain: 1, age: 0 })?.value).toBe('Not applicable');
  });
  it('CASPAR: 3 or more', () => {
    expect(caspar({ psor: 2, nail: 1, rf: 0, dact: 0, bone: 0 })?.headline).toMatch(/Meets/);
    expect(caspar({ psor: 1, nail: 0, rf: 1, dact: 0, bone: 0 })?.headline).toMatch(/Below 3/);
  });
});
