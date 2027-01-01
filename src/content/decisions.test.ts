import { describe, expect, it } from 'vitest';
import { QUESTIONS } from './decisions';
import { TOPIC_MAP } from './index';
import { VISIBLE_TOPIC_IDS } from './scope';
import { CLASSIFICATIONS } from './classifications';
import { CALCULATORS } from './calculators';
import { sectionAnchor } from './types';

describe('decision centre', () => {
  it('has the five questions', () => expect(QUESTIONS.map((q) => q.id)).toEqual(['implant', 'operate', 'approach', 'classification', 'complication']));
  for (const q of QUESTIONS) {
    it(`${q.id}: every row and section anchor exists`, () => {
      expect(q.rows.length).toBeLessThanOrEqual(18);
      const bad: string[] = [];
      for (const r of q.rows) {
        if (r.k === 'page') {
          const t: any = TOPIC_MAP[r.id];
          if (!t || !VISIBLE_TOPIC_IDS.has(r.id)) bad.push(`page ${r.id}`);
          else if (r.s && !(t.sections ?? []).some((s: any) => sectionAnchor(s) === r.s)) bad.push(`anchor ${r.id}#${r.s}`);
        } else if (r.k === 'cls') { if (!CLASSIFICATIONS.some((c) => c.id === r.id)) bad.push(`cls ${r.id}`); }
        else if (!CALCULATORS.some((c) => c.id === r.id)) bad.push(`calc ${r.id}`);
      }
      expect(bad).toEqual([]);
    });
  }
});
