import { describe, expect, it } from 'vitest';
import { CALCULATORS, cts6, deltaP, gustilo, kocher, lrinec, mess, mirels, ottawa, tad } from './calculators';
import { REF_MAP } from './references';

describe('calculator registry', () => {
  it('ids are unique and every ref exists', () => {
    const ids = CALCULATORS.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const c of CALCULATORS) {
      expect(c.refs.length).toBeGreaterThan(0);
      for (const r of c.refs) expect(REF_MAP[r], `${c.id} → ${r}`).toBeTruthy();
    }
  });
  it('returns null until answered', () => {
    for (const c of CALCULATORS) expect(c.compute({})).toBeNull();
  });
});

describe('MESS', () => {
  it('sums and doubles ischaemia over 6 h', () => {
    expect(mess({ injury: 2, ischaemia: 1, shock: 1, age: 1 })?.value).toBe('MESS 5');
    expect(mess({ injury: 2, ischaemia: 2, ischaemia6h: 1, shock: 1, age: 1 })?.value).toBe('MESS 8');
  });
  it('threshold is 7', () => {
    expect(mess({ injury: 3, ischaemia: 2, shock: 1, age: 0 })?.tone).toBe('ok');
    expect(mess({ injury: 3, ischaemia: 2, shock: 1, age: 1 })?.tone).toBe('warn');
  });
});

describe('Gustilo–Anderson', () => {
  it('grades', () => {
    expect(gustilo({ highEnergy: 0, wound: 1 })?.value).toBe('Type I');
    expect(gustilo({ highEnergy: 0, wound: 2 })?.value).toBe('Type II');
    expect(gustilo({ highEnergy: 1, vascular: 1 })?.value).toBe('Type IIIC');
    expect(gustilo({ highEnergy: 1, vascular: 0, cover: 1 })?.value).toBe('Type IIIB');
    expect(gustilo({ highEnergy: 1, vascular: 0, cover: 0 })?.value).toBe('Type IIIA');
  });
});

describe('Mirels', () => {
  it('bands', () => {
    expect(mirels({ site: 3, pain: 3, lesion: 3, size: 1 })?.headline).toMatch(/indicated/);
    expect(mirels({ site: 2, pain: 2, lesion: 2, size: 2 })?.headline).toMatch(/Borderline/);
    expect(mirels({ site: 1, pain: 2, lesion: 2, size: 2 })?.headline).toMatch(/Non-operative/);
  });
});

describe('LRINEC', () => {
  const low = { crp: 20, wbc: 10, hb: 14, na: 138, creat: 80, glu: 6 };
  it('scores 0 for normal labs', () => expect(lrinec(low)?.value).toBe('LRINEC 0'));
  it('uses published cut-offs', () => {
    expect(lrinec({ ...low, crp: 150 })?.value).toBe('LRINEC 4');
    expect(lrinec({ ...low, wbc: 15 })?.value).toBe('LRINEC 1');
    expect(lrinec({ ...low, wbc: 26 })?.value).toBe('LRINEC 2');
    expect(lrinec({ ...low, hb: 13.5 })?.value).toBe('LRINEC 1');
    expect(lrinec({ ...low, hb: 10.9 })?.value).toBe('LRINEC 2');
    expect(lrinec({ ...low, na: 134 })?.value).toBe('LRINEC 2');
    expect(lrinec({ ...low, creat: 142 })?.value).toBe('LRINEC 2');
    expect(lrinec({ ...low, glu: 10.1 })?.value).toBe('LRINEC 1');
  });
  it('bands at 6 and 8', () => {
    expect(lrinec({ ...low, crp: 200, na: 130 })?.headline).toMatch(/^Intermediate/);
    expect(lrinec({ ...low, crp: 200, na: 130, creat: 200 })?.headline).toMatch(/^High/);
  });
});

describe('Kocher', () => {
  it('maps count to published probability', () => {
    expect(kocher({ nwb: 0, fever: 0, esr: 0, wbc: 0 })?.headline).toMatch(/under 0.2%/);
    expect(kocher({ nwb: 1, fever: 1, esr: 1, wbc: 0 })?.headline).toMatch(/93.1%/);
    expect(kocher({ nwb: 1, fever: 1, esr: 1, wbc: 1 })?.headline).toMatch(/99.6%/);
  });
});

describe('ΔP and TAD', () => {
  it('ΔP under 30 is a warning', () => {
    expect(deltaP({ dia: 70, icp: 45 })?.tone).toBe('warn');
    expect(deltaP({ dia: 70, icp: 40 })?.tone).toBe('ok');
  });
  it('TAD corrects for magnification', () => {
    expect(tad({ xap: 12, dap: 12, xlat: 10, dlat: 12, dtrue: 10 })?.value).toBe('TAD 18.3 mm');
    expect(tad({ xap: 16, dap: 10, xlat: 14, dlat: 10, dtrue: 10 })?.tone).toBe('warn');
  });
});

describe('Ottawa', () => {
  const none = { malleolar: 0, midfoot: 0, wb: 0 };
  it('no zone pain: no X-ray', () => expect(ottawa(none)?.tone).toBe('ok'));
  it('lateral malleolus tenderness: ankle series', () => expect(ottawa({ ...none, malleolar: 1, latMall: 1 })?.headline).toMatch(/Ankle/));
  it('5th MT base: foot series', () => expect(ottawa({ ...none, midfoot: 1, mt5: 1 })?.headline).toMatch(/Foot/));
  it('pain but no tenderness and walking: no X-ray', () => expect(ottawa({ ...none, malleolar: 1, latMall: 0, medMall: 0 })?.headline).toMatch(/No X-ray/));
});

describe('CTS-6', () => {
  it('sums the Graham weights with a cut-off of 12', () => {
    const none = { sens: 0, noct: 0, thenar: 0, phalen: 0, tpd: 0, tinel: 0 };
    expect(cts6({ ...none, sens: 1 })).toBeTruthy();
    expect(cts6({ ...none, sens: 1, noct: 1 })?.value).toBe('CTS-6 7.5 of 26');
    expect(cts6({ ...none, sens: 1, noct: 1, tinel: 1 })?.headline).toMatch(/less likely/);
    expect(cts6({ ...none, sens: 1, noct: 1, phalen: 1 })?.headline).toMatch(/likely \(12/);
    expect(cts6({ sens: 1, noct: 1, thenar: 1, phalen: 1, tpd: 1, tinel: 1 })?.value).toBe('CTS-6 26 of 26');
    expect(cts6({ sens: 1 })).toBeNull();
  });
});
