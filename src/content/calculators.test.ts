import { describe, expect, it } from 'vitest';
import { CALCULATORS, asiaAis, ccr, cts6, sins, tlics, deltaP, gustilo, kocher, lrinec, mess, mirels, ottawa, tad, ottawaKnee, wellsDvt, beighton, nhfs } from './calculators';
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

describe('spine tools', () => {
  it('TLICS bands at 3, 4 and 5', () => {
    expect(tlics({ morph: 1, neuro: 0, plc: 2 })?.headline).toBe('Non-operative');
    expect(tlics({ morph: 2, neuro: 2, plc: 0 })?.value).toBe('TLICS 4');
    expect(tlics({ morph: 2, neuro: 0, plc: 3 })?.headline).toBe('Operative');
    expect(tlics({ morph: 2, neuro: 0 })).toBeNull();
  });
  it('ASIA impairment scale A to E', () => {
    expect(asiaAis({ normal: 1 })?.value).toBe('AIS E');
    expect(asiaAis({ normal: 0, sens: 0, vac: 0 })?.value).toBe('AIS A');
    expect(asiaAis({ normal: 0, sens: 1, vac: 0, below3: 0 })?.value).toBe('AIS B');
    expect(asiaAis({ normal: 0, sens: 1, vac: 1, half: 0 })?.value).toBe('AIS C');
    expect(asiaAis({ normal: 0, sens: 1, vac: 0, below3: 1, half: 1 })?.value).toBe('AIS D');
    expect(asiaAis({ normal: 0, sens: 1, vac: 0 })).toBeNull();
  });
  it('SINS bands 0–6, 7–12, 13–18', () => {
    const base = { loc: 1, pain: 0, bone: 2, align: 0, collapse: 2, post: 1 };
    expect(sins(base)?.headline).toBe('Stable');
    expect(sins({ ...base, pain: 1 })?.headline).toMatch(/Indeterminate/);
    expect(sins({ loc: 3, pain: 3, bone: 2, align: 2, collapse: 3, post: 0 })?.headline).toBe('Unstable');
  });
  it('Canadian C-spine rule', () => {
    expect(ccr({ high: 1 })?.headline).toBe('Imaging indicated');
    expect(ccr({ high: 0, low: 0 })?.headline).toBe('Imaging indicated');
    expect(ccr({ high: 0, low: 1, rot: 1 })?.headline).toBe('No imaging needed');
    expect(ccr({ high: 0, low: 1 })).toBeNull();
  });
  it('Ottawa knee rule', () => {
    const none = { age55: 0, fibula: 0, patella: 0, flex: 0, weight: 0 };
    expect(ottawaKnee(none)?.headline).toBe('No knee X-ray needed');
    expect(ottawaKnee({ ...none, flex: 1 })?.headline).toBe('Knee X-ray indicated');
    expect(ottawaKnee({ age55: 0 })).toBeNull();
  });
  it('Wells DVT', () => {
    const z = { cancer: 0, paresis: 0, bed: 0, tender: 0, swollen: 0, calf: 0, pitting: 0, collateral: 0, prior: 0, alt: 0 };
    expect(wellsDvt({ ...z, alt: 1 })?.value).toBe('Wells -2');
    expect(wellsDvt({ ...z, cancer: 1, tender: 1 })?.headline).toBe('Moderate probability');
    expect(wellsDvt({ ...z, cancer: 1, tender: 1, swollen: 1 })?.headline).toBe('DVT likely');
  });
  it('Beighton cut-offs by age', () => {
    const b = { lpinky: 1, rpinky: 1, lthumb: 1, rthumb: 1, lelbow: 1, relbow: 0, lknee: 0, rknee: 0, palms: 0 };
    expect(beighton({ ...b, age: 1 })?.headline).toMatch(/Generalised/);
    expect(beighton({ ...b, age: 0 })?.headline).toMatch(/Below/);
    expect(beighton(b)).toBeNull();
  });
  it('NHFS sums to a maximum of 10', () => {
    expect(nhfs({ age: 4, male: 1, hb: 1, amts: 1, inst: 1, comorb: 1, malig: 1 })?.value).toBe('NHFS 10 of 10');
    expect(nhfs({ age: 3, male: 0, hb: 0, amts: 0, inst: 0, comorb: 0, malig: 0 })?.value).toBe('NHFS 3 of 10');
  });
});
