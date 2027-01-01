import { describe, expect, it } from 'vitest';
import { CURRICULUM, isLive } from './curriculum';
import { PATH_TRACKS, pathFor } from './learnpaths';

describe('learning paths', () => {
  it('every live page of each flagship track is in its path exactly once, and each level has steps', () => {
    for (const tr of PATH_TRACKS) {
      const p = pathFor(tr);
      const steps = [...p.beginner, ...p.intermediate, ...p.advanced];
      const live = CURRICULUM.filter((s) => s.group === tr.group).flatMap((s) => s.categories.flatMap((c) => c.topics.filter(isLive)));
      expect(steps.filter((s) => s.category !== 'Golden rules').length).toBe(live.length);
      expect(new Set(steps.map((s) => s.id)).size).toBe(steps.length);
      for (const l of [p.beginner, p.intermediate, p.advanced]) expect(l.length).toBeGreaterThan(3);
    }
  });
});
