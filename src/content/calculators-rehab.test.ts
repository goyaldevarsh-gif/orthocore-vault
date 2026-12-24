import { describe, expect, it } from 'vitest';
import { CALCULATORS } from './calculators';
import { CHECKLISTS } from './checklists';

const calc = (id: string) => CALCULATORS.find((c) => c.id === id)!;

describe('rehabilitation tools', () => {
  it('turns a percentage into kilograms and does not suggest a percentage', () => {
    const r = calc('rehab-weight-bearing').compute({ bw: 80, mode: 3, pct: 25 })!;
    expect(r.value).toBe('20 kg');
    expect(calc('rehab-weight-bearing').compute({ bw: 80, mode: 3 })).toBeNull();
    expect(calc('rehab-weight-bearing').compute({ bw: 80, mode: 1 })!.value).toBe('0 kg');
    expect(calc('rehab-weight-bearing').compute({ bw: 80, mode: 2 })!.lines.join(' ')).toContain('acetabulum');
  });
  it('compares sides using only the pairs that are filled in', () => {
    const r = calc('rehab-side-difference').compute({ mI: 90, mU: 140, gI: 42, gU: 40 })!;
    expect(r.lines[0]).toContain('difference -50');
    expect(r.lines[1]).toContain('+2');
    expect(r.lines.length).toBe(3);
    expect(calc('rehab-side-difference').compute({ mI: 90 })).toBeNull();
  });
  it('has an order checklist filed under rehabilitation', () => {
    expect(CHECKLISTS.find((c) => c.id === 'rehab-order-checklist')?.joint).toBe('rehab');
  });
});

describe('rehab-aid-height', () => {
  it('follows the AAFP rules', () => {
    expect(calc('rehab-aid-height').compute({ dev: 1, wrist: 80 })!.value).toBe('80 cm');
    expect(calc('rehab-aid-height').compute({ dev: 2, wrist: 80, armpit: 140 })!.value).toBe('135\u2013136 cm');
    expect(calc('rehab-aid-height').compute({ dev: 3, wrist: 80, olecranon: 100 })!.value).toBe('96\u201397.5 cm');
    expect(calc('rehab-aid-height').compute({ dev: 2, wrist: 80 })).toBeNull();
  });
});
