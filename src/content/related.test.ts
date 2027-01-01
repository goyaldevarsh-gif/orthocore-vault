import { describe, expect, it } from 'vitest';
import { RELATED, topicsUsingCalc } from './related';
import { CALC_MAP } from './calculators';
import { INJURY_MAP } from './immobilisation';
import { PATHWAY_MAP } from './pathways';
import { TOPIC_MAP, isVisibleTopic } from './index';
import { OVERLAPS } from './overlaps';

describe('related links', () => {
  it('only point at things that exist', () => {
    for (const [id, r] of Object.entries(RELATED)) {
      expect(TOPIC_MAP[id]?.status, id).toBe('full');
      r.calc?.forEach((c) => expect(CALC_MAP[c], c).toBeTruthy());
      r.finder?.forEach((f) => expect(INJURY_MAP[f], f).toBeTruthy());
      r.pathway?.forEach((p) => expect(PATHWAY_MAP[p], p).toBeTruthy());
      r.topic?.forEach((t) => { expect(TOPIC_MAP[t]?.status, t).toBe('full'); expect(t).not.toBe(id); });
    }
  });
  it('reverse lookup works', () => {
    expect(topicsUsingCalc('gustilo')).toContain('open-fracture-management');
  });
  it('overlap groups use real, visible pages and stay small', () => {
    for (const g of OVERLAPS) {
      expect(new Set(g.ids).size, g.name).toBe(g.ids.length);
      expect(g.ids.length, g.name).toBeGreaterThanOrEqual(2);
      expect(g.ids.length, g.name).toBeLessThanOrEqual(6);
      g.ids.forEach((i) => { expect(TOPIC_MAP[i]?.status, i).toBe('full'); expect(isVisibleTopic(i), i).toBe(true); });
    }
  });
  it('every page in a group links to the others in it', () => {
    for (const g of OVERLAPS) for (const a of g.ids) for (const b of g.ids) {
      if (a !== b) expect(RELATED[a]?.topic, `${a} -> ${b}`).toContain(b);
    }
  });
});
