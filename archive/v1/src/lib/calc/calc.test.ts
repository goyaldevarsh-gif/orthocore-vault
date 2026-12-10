import { describe, expect, it } from 'vitest';
import { gcs } from './gcs';
import { shockIndex } from './shockIndex';

describe('GCS', () => {
  it('normal = 15', () => {
    const r = gcs(4, 5, 6);
    expect(r.total).toBe(15);
    expect(r.notation).toBe('E4 V5 M6');
    expect(r.severity).toBe('Mild (13–15)');
  });
  it('minimum = 3, severe', () => {
    expect(gcs(1, 1, 1)).toMatchObject({ total: 3, severity: 'Severe (3–8)' });
  });
  it('band boundaries', () => {
    expect(gcs(2, 2, 4).severity).toBe('Severe (3–8)'); // 8
    expect(gcs(2, 2, 5).severity).toBe('Moderate (9–12)'); // 9
    expect(gcs(3, 4, 5).severity).toBe('Moderate (9–12)'); // 12
    expect(gcs(3, 4, 6).severity).toBe('Mild (13–15)'); // 13
  });
  it('NT gives no total', () => {
    const r = gcs(3, 'NT', 5);
    expect(r.complete).toBe(false);
    expect(r.total).toBeUndefined();
    expect(r.notation).toBe('E3 VNT M5');
  });
  it('missing component gives no total', () => {
    expect(gcs(4, null, 6).total).toBeUndefined();
  });
  it('rejects out-of-range values', () => {
    expect(gcs(5, 5, 6).complete).toBe(false);
    expect(gcs(4, 5, 7).complete).toBe(false);
    expect(gcs(0, 5, 6).complete).toBe(false);
  });
});

describe('Shock Index', () => {
  it('computes HR/SBP', () => {
    expect(shockIndex(70, 120).value).toBe(0.58);
  });
  it('group boundaries per Mutschler 2013', () => {
    expect(shockIndex(59, 100).group).toBe('I');
    expect(shockIndex(60, 100).group).toBe('II');
    expect(shockIndex(99, 100).group).toBe('II');
    expect(shockIndex(100, 100).group).toBe('III');
    expect(shockIndex(139, 100).group).toBe('III');
    expect(shockIndex(140, 100).group).toBe('IV');
  });
  it('rejects missing and implausible inputs', () => {
    expect(shockIndex(null, 120).ok).toBe(false);
    expect(shockIndex(NaN, 120).ok).toBe(false);
    expect(shockIndex(80, 0).ok).toBe(false);
    expect(shockIndex(400, 120).ok).toBe(false);
    expect(shockIndex(80, 20).ok).toBe(false);
  });
});


import { MESS, scoreTotal, OTTAWA_ANKLE, OTTAWA_KNEE, ruleResult } from './formTools';
describe('MESS', () => {
  it('sums the four groups', () => expect(scoreTotal(MESS, { skel: 3, isch: 2, shock: 1, age: 1 }).total).toBe(7));
  it('doubles ischaemia over 6 hours', () => expect(scoreTotal(MESS, { skel: 1, isch: 2, shock: 0, age: 0 }, true).total).toBe(5));
  it('incomplete until all groups are picked', () => expect(scoreTotal(MESS, { skel: 1, isch: null, shock: 0, age: 0 }).complete).toBe(false));
  it('threshold is 7', () => expect(MESS.threshold.at).toBe(7));
});
describe('Ottawa rules', () => {
  it('ankle: any item positive', () => expect(ruleResult(OTTAWA_ANKLE.sections[0], ['a2']).positive).toBe(true));
  it('ankle: none positive', () => expect(ruleResult(OTTAWA_ANKLE.sections[0], []).positive).toBe(false));
  it('knee: age item counts', () => expect(ruleResult(OTTAWA_KNEE.sections[0], ['k1']).positive).toBe(true));
  it('foot section is separate', () => expect(ruleResult(OTTAWA_ANKLE.sections[1], ['a1']).positive).toBe(false));
});
