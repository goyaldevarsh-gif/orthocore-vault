import { describe, expect, it } from 'vitest';
import { searchWithMeta } from './search';

/** A named test, sign, angle or score opens the one place where it is explained, not a page that only mentions it. */
const GO: [string, RegExp][] = [
  ['lachman', /Knee Examination · Stress the ligaments/],
  ['lakman', /Knee Examination/],
  ['ghutne ka lachman', /Knee Examination/],
  ['lachmen', /Knee Examination/],
  ['anterior drawer', /Knee Examination/],
  ['pivot shift', /Pivot shift, jerk and Losee/],
  ['mcmurray', /Meniscus and Kneecap Examination/],
  ['thompson test', /Achilles Tendon Rupture/],
  ['thomson test', /Achilles Tendon Rupture/],
  ['simmonds', /Achilles Tendon Rupture/],
  ['trendelenburg', /Hip and Groin Pain|Hip Biomechanics|Hip Examination/],
  ['empty can', /Cuff and Impingement Examination/],
  ['yergason', /Biceps, SLAP and AC Examination/],
  ['belly press', /Cuff and Impingement Examination/],
  ['sulcus sign', /Instability Examination/],
  ['shenton', /Hip X-ray/],
  ['hilgenreiner', /Child’s Hip/],
  ['cobb angle', /Cobb/]
];

describe('named items have one direct target', () => {
  for (const [q, want] of GO) {
    it(q, () => {
      const { hits } = searchWithMeta(q);
      expect(hits[0].go, `${q} -> ${hits[0].title}`).toBe(true);
      expect(`${hits[0].sub} ${hits[0].title}`).toMatch(want);
    });
  }
  it('does not treat a common word as a name', () => {
    expect(searchWithMeta('position').hits[0].go).toBeFalsy();
    expect(searchWithMeta('cement').hits[0].go).toBeFalsy();
    expect(searchWithMeta('femoral anteversion').hits[0].go).toBeFalsy();
  });
  it('explains a short form in plain words', () => {
    expect(searchWithMeta('four Cs').meaning?.text).toMatch(/Colour/);
    expect(searchWithMeta('ABCDE').meaning?.text).toMatch(/Airway/);
  });
  it('a tool called by a sound-alike name still comes first', () => {
    expect(searchWithMeta('bohler').hits.find((h) => h.group !== 'Related')?.group).toBe('Tools');
  });
});
