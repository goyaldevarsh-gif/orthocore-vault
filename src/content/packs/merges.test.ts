import { describe, expect, it } from 'vitest';
import { MERGES, PAGE_REDIRECTS } from './merges';
import { TOPIC_MAP, isVisibleTopic } from '../index';
import { sectionAnchor } from '../types';

describe('merged pages', () => {
  it('old ids are gone and point at a live page', () => {
    for (const m of MERGES) {
      expect(TOPIC_MAP[m.absorb], m.absorb).toBeUndefined();
      expect(PAGE_REDIRECTS[m.absorb]).toBe(m.keep);
      expect(isVisibleTopic(m.keep), m.keep).toBe(true);
    }
  });
  it('the surviving page keeps the old words and every old part', () => {
    for (const m of MERGES) {
      const t = TOPIC_MAP[m.keep];
      expect(t.aliases, m.keep).toContain(m.absorb);
      const anchors = (t.sections ?? []).map((s) => sectionAnchor(s));
      expect(new Set(anchors).size, `${m.keep} has repeated part ids`).toBe(anchors.length);
      for (const r of Object.values(m.rename ?? {})) if (r.id) expect(anchors, r.id).toContain(r.id);
    }
  });
});
