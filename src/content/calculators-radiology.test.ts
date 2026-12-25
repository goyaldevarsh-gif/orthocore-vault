import { describe, it, expect } from 'vitest';
import { RADIOLOGY_CALCULATORS, meyerding } from './calculators-radiology';

const cerv = RADIOLOGY_CALCULATORS.find((c) => c.id === 'rad-cervical-check')!;
describe('radiology calculators', () => {
  it('cervical check flags values outside the printed limits', () => {
    const r = cerv.compute({ male: 1, rana: 14, rj: 36, bdi: 13, adi: 1.5 });
    expect(r?.value).toBe('2 of 4 outside');
    expect(r?.tone).toBe('op');
    expect(cerv.compute({ male: 0, rana: 14 })?.value).toBe('0 of 1 outside');
    expect(cerv.compute({})).toBeNull();
  });
  it('sex is needed only when it changes the verdict', () => {
    expect(cerv.compute({ bdi: 8 })?.value).toBe('0 of 1 outside');
    expect(cerv.compute({ rj: 31 })).toBeNull();
  });
  it('Meyerding bands', () => {
    expect(meyerding({ slip: 5, width: 40 })?.value).toBe('Grade 1');
    expect(meyerding({ slip: 10, width: 40 })?.value).toBe('Grade 1');
    expect(meyerding({ slip: 12, width: 40 })?.value).toBe('Grade 2');
    expect(meyerding({ slip: 30, width: 40 })?.value).toBe('Grade 3');
    expect(meyerding({ slip: 40, width: 40 })?.value).toBe('Grade 4');
    expect(meyerding({ slip: 50, width: 40 })).toBeNull();
  });
});
