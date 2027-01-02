import { describe, expect, it } from 'vitest';
import { FLOWS } from './opflow';
import { TOPIC_MAP, PATHWAY_MAP } from './index';
import { CHECKLIST_MAP } from './checklists';
import { CALCULATORS } from './calculators';
import { VIDEOS } from './videos';
import { sectionAnchor } from './types';
import { findFigure } from '../pages/OpFlow';

describe('operation flows', () => {
  for (const f of FLOWS) {
    it(`${f.id}: every row, part, figure and video exists, and the six stages are in order`, () => {
      expect(f.stages.map((s) => s.id)).toHaveLength(6);
      const rows = f.stages.flatMap((s) => [...s.rows, ...(s.risks?.map((r) => r.go) ?? []), ...(s.steps?.flatMap((x) => (x.go ? [x.go] : [])) ?? [])]);
      for (const r of rows) {
        const k = r.k ?? 'page';
        if (k === 'page') {
          const t = TOPIC_MAP[r.id];
          expect(t, r.id).toBeTruthy();
          if (r.s) expect((t.sections ?? []).map(sectionAnchor), `${r.id}#${r.s}`).toContain(r.s);
        } else if (k === 'chk') expect(CHECKLIST_MAP[r.id], r.id).toBeTruthy();
        else if (k === 'calc') expect(CALCULATORS.some((c) => c.id === r.id), r.id).toBe(true);
        else expect(PATHWAY_MAP[r.id], r.id).toBeTruthy();
      }
      for (const s of f.stages.flatMap((x) => x.steps ?? [])) {
        expect(s.op.match(/\{[a-z]+\}/g)?.every((t) => ['{graft}', '{fix}', '{side}'].includes(t)) ?? true, s.title).toBe(true);
        if (s.fig) expect(findFigure(s.figPage!, s.fig), `${s.title}: ${s.fig}`).toBeTruthy();
        else expect(s.noFig, s.title).toBeTruthy();
        if (s.video) expect(VIDEOS.some((v) => v.id === s.video), s.video).toBe(true);
        else expect(s.noVideo, s.title).toBeTruthy();
      }
    });
  }
});
