import { describe, expect, it } from 'vitest';
import { CLASSIFICATIONS, CLASSIFICATION_GROUPS } from './classifications';
import { REF_MAP, TOPIC_MAP } from '.';

describe('classifications', () => {
  it('ids are unique, groups exist and every ref and topic exists', () => {
    const ids = CLASSIFICATIONS.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const c of CLASSIFICATIONS) {
      expect(CLASSIFICATION_GROUPS, c.id).toContain(c.group);
      expect(c.refs.length, c.id).toBeGreaterThan(0);
      for (const r of c.refs) expect(REF_MAP[r], `${c.id} → ${r}`).toBeTruthy();
      if (c.topic) expect(TOPIC_MAP[c.topic], `${c.id} topic`).toBeTruthy();
      expect(c.grades.length, c.id).toBeGreaterThanOrEqual(2);
      expect(new Set(c.grades.map((g) => g.grade)).size, `${c.id} grades unique`).toBe(c.grades.length);
      for (const g of c.grades) expect(g.features.length, `${c.id} ${g.grade}`).toBeGreaterThan(5);
    }
  });
});
