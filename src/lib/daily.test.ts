import { describe, expect, it } from 'vitest';
import { FULL_TOPICS } from '../content';
import { finishDay, streakOf, topicForDay, MEDALS, type Daily } from './daily';

const empty: Daily = { days: [], points: 0, best: 0, hidden: false };

describe('topic of today', () => {
  it('is the same topic for the same date and changes day to day', () => {
    expect(topicForDay('2026-12-11')?.id).toBe(topicForDay('2026-12-11')?.id);
    expect(topicForDay('2026-12-11')?.id).not.toBe(topicForDay('2026-12-12')?.id);
  });
  it('cycles through every finished topic before repeating', () => {
    const n = FULL_TOPICS.length;
    const seen = new Set<string>();
    for (let i = 0; i < n; i++) seen.add(topicForDay(new Date(Date.UTC(2027, 0, 1 + i)).toISOString().slice(0, 10))!.id);
    expect(seen.size).toBe(n);
  });
  it('never picks a planned (stub) topic', () => {
    expect(FULL_TOPICS.every((t) => t.status === 'full')).toBe(true);
  });
});

describe('points, streak and medals', () => {
  it('gives 10 points once a day', () => {
    const a = finishDay(empty, '2026-12-11');
    expect(a.gained).toBe(10);
    expect(finishDay(a.state, '2026-12-11').gained).toBe(0);
  });
  it('counts a streak across days, including month ends', () => {
    expect(streakOf(['2026-12-30', '2026-12-31', '2027-01-01'], '2027-01-01')).toBe(3);
    expect(streakOf(['2026-12-30', '2026-12-31'], '2027-01-01')).toBe(2); // today not done yet: streak still alive
    expect(streakOf(['2026-12-28'], '2027-01-01')).toBe(0);
  });
  it('awards the bronze medal and bonus on day 3, once', () => {
    let s = empty; let last;
    for (const d of ['2026-12-01', '2026-12-02', '2026-12-03']) { last = finishDay(s, d); s = last.state; }
    expect(last!.medal).toBe('Bronze');
    expect(last!.gained).toBe(10 + MEDALS[0].bonus);
    expect(s.points).toBe(30 + MEDALS[0].bonus);
  });
  it('a broken streak restarts without losing points or earned medals', () => {
    let s = empty;
    for (const d of ['2026-12-01', '2026-12-02', '2026-12-03']) s = finishDay(s, d).state;
    const r = finishDay(s, '2026-12-10');
    expect(r.state.points).toBe(s.points + 10);
    expect(r.state.best).toBe(3);
    expect(streakOf(r.state.days, '2026-12-10')).toBe(1);
  });
});
