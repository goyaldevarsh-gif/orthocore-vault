import { describe, expect, it } from 'vitest';
import { drfCheck } from './drfCheck';

const base = { age65: false, shortening: 0, dorsalTilt: 0, stepOff: 0, volar: false };
describe('drfCheck', () => {
  it('under 65 within thresholds: non-operative', () => expect(drfCheck(base).verdict).toBe('nonoperative'));
  it('under 65 thresholds are strict (> not >=)', () => {
    expect(drfCheck({ ...base, shortening: 3, dorsalTilt: 10, stepOff: 2 }).verdict).toBe('nonoperative');
    expect(drfCheck({ ...base, dorsalTilt: 11 }).verdict).toBe('operative');
  });
  it('65+ beyond thresholds: discuss, not automatic surgery', () => expect(drfCheck({ ...base, age65: true, shortening: 5 }).verdict).toBe('discuss'));
  it('volar displacement: operative at any age', () => expect(drfCheck({ ...base, age65: true, volar: true }).verdict).toBe('operative'));
});
