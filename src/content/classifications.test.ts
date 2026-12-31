import { describe, expect, it } from 'vitest';
import { CLASSIFICATIONS, CLASSIFICATION_GROUPS } from './classifications';
import { TRAUMA_GROUPS } from './classifications-trauma';
import { SCOPY_GROUPS } from './classifications-scopy';
import { METABOLIC_GROUPS } from './classifications-metabolic';
import { INFECTION_GROUPS } from './classifications-infection';
import { ONCOLOGY_GROUPS } from './classifications-oncology';
import { REF_MAP, TOPIC_MAP } from '.';

describe('classifications', () => {
  it('ids are unique, groups exist and every ref and topic exists', () => {
    const ids = CLASSIFICATIONS.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const c of CLASSIFICATIONS) {
      expect([...CLASSIFICATION_GROUPS, ...TRAUMA_GROUPS, ...SCOPY_GROUPS, ...METABOLIC_GROUPS, ...INFECTION_GROUPS, ...ONCOLOGY_GROUPS], c.id).toContain(c.group);
      expect(c.refs.length, c.id).toBeGreaterThan(0);
      for (const r of c.refs) expect(REF_MAP[r], `${c.id} → ${r}`).toBeTruthy();
      if (c.topic) expect(TOPIC_MAP[c.topic], `${c.id} topic`).toBeTruthy();
      expect(c.grades.length, c.id).toBeGreaterThanOrEqual(2);
      expect(new Set(c.grades.map((g) => g.grade)).size, `${c.id} grades unique`).toBe(c.grades.length);
      for (const g of c.grades) expect(g.features.length, `${c.id} ${g.grade}`).toBeGreaterThan(5);
    }
  });
});

import { CHECKLISTS } from './checklists';
describe('checklists', () => {
  it('ids unique, refs exist, no empty sections', () => {
    expect(new Set(CHECKLISTS.map((c) => c.id)).size).toBe(CHECKLISTS.length);
    for (const c of CHECKLISTS) {
      for (const r of c.refs) expect(REF_MAP[r], `${c.id} → ${r}`).toBeTruthy();
      for (const s of c.sections) expect(s.items.length, `${c.id} ${s.title}`).toBeGreaterThan(0);
    }
  });
});
