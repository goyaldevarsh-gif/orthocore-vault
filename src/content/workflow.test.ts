import { describe, expect, it } from 'vitest';
import { DUTIES, REGION_LABEL, STEP_LIMIT, type WRow } from './workflow';
import { TOPIC_MAP } from './index';
import { VISIBLE_TOPIC_IDS } from './scope';
import { CHECKLISTS } from './checklists';
import { CLASSIFICATIONS } from './classifications';
import { CALCULATORS } from './calculators';
import { LIVE_PATHWAYS } from './index';

const exists = (r: WRow) => r.k === 'page' ? VISIBLE_TOPIC_IDS.has(r.id) && !!TOPIC_MAP[r.id]
  : r.k === 'chk' ? CHECKLISTS.some((x) => x.id === r.id) : r.k === 'cls' ? CLASSIFICATIONS.some((x) => x.id === r.id)
  : r.k === 'calc' ? CALCULATORS.some((x) => x.id === r.id) : LIVE_PATHWAYS.some((x) => x.id === r.id);

describe('duty mode', () => {
  it('has three duties with unique ids', () => {
    expect(DUTIES.map((d) => d.id)).toEqual(['casualty', 'opd', 'elective']);
    const ids = DUTIES.flatMap((d) => d.steps.map((s) => s.id));
    expect(new Set(ids).size).toBe(ids.length);
  });
  for (const d of DUTIES) for (const s of d.steps) {
    it(`${d.id}/${s.id}: every row exists and the step is short`, () => {
      const rows = s.groups.flatMap((g) => g.rows);
      const missing = rows.filter((r) => !exists(r)).map((r) => `${r.k}:${r.id}`);
      expect(missing).toEqual([]);
      // Each group shows at most STEP_LIMIT rows, for every region chip.
      for (const g of s.groups) for (const reg of [undefined, ...Object.keys(REGION_LABEL)] as (string | undefined)[]) {
        expect(g.rows.filter((r) => !r.r || r.r === reg).length, `${g.label} ${reg ?? 'all'}`).toBeLessThanOrEqual(STEP_LIMIT);
      }
    });
  }
});
