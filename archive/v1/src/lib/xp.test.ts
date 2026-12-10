import { describe, expect, it } from 'vitest';
import { streak, levelFor } from './xp';

describe('xp helpers', () => {
  const now = new Date('2026-12-10T10:00:00');
  it('streak counts consecutive days ending today', () => {
    expect(streak(['2026-12-08', '2026-12-09', '2026-12-10'], now)).toBe(3);
  });
  it('streak still counts if last activity was yesterday', () => {
    expect(streak(['2026-12-08', '2026-12-09'], now)).toBe(2);
  });
  it('gap breaks streak', () => {
    expect(streak(['2026-12-07', '2026-12-10'], now)).toBe(1);
    expect(streak(['2026-12-01'], now)).toBe(0);
  });
  it('levels every 100 XP', () => {
    expect(levelFor(0)).toEqual({ level: 1, into: 0 });
    expect(levelFor(250)).toEqual({ level: 3, into: 50 });
  });
});
