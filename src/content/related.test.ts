import { describe, expect, it } from 'vitest';
import { RELATED, relatedLinks, topicsUsingCalc } from './related';
import { CALC_MAP } from './calculators';
import { INJURY_MAP } from './immobilisation';
import { PATHWAY_MAP } from './pathways';
import { FULL_TOPICS, TOPIC_MAP } from './index';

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
  it('every complete topic has at least one link', () => {
    for (const t of FULL_TOPICS) expect(relatedLinks(t.id).length, t.id).toBeGreaterThan(0);
  });
  it('reverse lookup works', () => {
    expect(topicsUsingCalc('gustilo')).toContain('open-fracture-management');
  });
});
