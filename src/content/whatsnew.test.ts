import { describe, it, expect } from 'vitest';
import { WHATS_NEW } from './whatsnew';

describe("What's new feed", () => {
  it('has unique ids', () => {
    const ids = WHATS_NEW.map((n) => n.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
  it('is newest first', () => {
    for (let i = 1; i < WHATS_NEW.length; i++) expect(WHATS_NEW[i - 1].date >= WHATS_NEW[i].date).toBe(true);
  });
});
