import { describe, expect, it } from 'vitest';
import { TOPICS } from './index';
import { VISIBLE_TOPIC_IDS } from './scope';
import { hasDetailedContent, quickPicture, quickSummary, sectionHasMore, visibleBlocks } from './mode';

const full = TOPICS.filter((t) => t.status === 'full');

describe('reading modes', () => {
  it('every section has something to show in Quick and in Detailed', () => {
    for (const t of full) for (const s of t.sections ?? []) {
      if (s.kind === 'references') continue;
      const card = !!t.quickCard;
      if (!card) expect(visibleBlocks(s, 'quick').length, `${t.id}/${s.kind}`).toBeGreaterThan(0);
      expect(visibleBlocks(s, 'detailed').length, `${t.id}/${s.kind}`).toBeGreaterThan(0);
      expect(visibleBlocks(s, 'detailed').length, `${t.id}/${s.kind}`).toBeGreaterThanOrEqual(visibleBlocks(s, 'quick', card).length);
    }
  });
  it('Detailed shows more than Quick wherever the toggle is offered', () => {
    for (const t of full) {
      if (!hasDetailedContent(t)) continue;
      const q = (t.sections ?? []).reduce((n, s) => n + visibleBlocks(s, 'quick', !!t.quickCard).length, 0);
      const d = (t.sections ?? []).reduce((n, s) => n + visibleBlocks(s, 'detailed').length, 0);
      expect(d, t.id).toBeGreaterThan(q);
    }
  });
  it('the short Quick page has one picture, and it is also in Detailed', () => {
    for (const t of full.filter((x) => x.quickCard && VISIBLE_TOPIC_IDS.has(x.id))) {
      const pic = quickPicture(t);
      expect(pic, t.id).toBeTruthy();
      expect((t.sections ?? []).flatMap((s) => visibleBlocks(s, 'detailed', true)), t.id).toContain(pic);
      const card = t.quickCard!;
      expect(card.flags.length, t.id).toBeGreaterThan(0);
      expect([...card.act, ...card.flags].join(' ').length, `${t.id}: Quick must stay about two phone screens`).toBeLessThan(900);
    }
  });
  it('with a Quick card, sections keep only warnings, pearls and classification or decision tables', () => {
    const s = { kind: 'surgical', quick: [{ t: 'p', text: 'a' }, { t: 'warn', text: 'w' }, { t: 'table', head: ['h'], rows: [['r']] }] } as never;
    expect(visibleBlocks(s, 'quick', true).map((b) => b.t)).toEqual(['warn']);
    expect(visibleBlocks({ ...(s as object), kind: 'classification' } as never, 'quick', true).map((b) => b.t)).toEqual(['warn', 'table']);
  });
  it('Quick summary keeps recommendations, warnings and steps, drops prose and plain tables', () => {
    const s = { kind: 'fundamentals', quick: [{ t: 'p', text: 'a' }, { t: 'list', items: ['x'] }, { t: 'warn', text: 'w' }, { t: 'table', head: ['h'], rows: [['r']] }, { t: 'p', text: 'b' }] } as never;
    expect(quickSummary(s).map((b) => b.t)).toEqual(['warn']);
    const c = { ...(s as object), kind: 'classification' } as never;
    expect(quickSummary(c).map((b) => b.t)).toEqual(['warn', 'table']);
    expect(sectionHasMore(s)).toBe(true);
  });
  it('topics with a real quick/detailed split keep their own detailed blocks', () => {
    const s = { kind: 'fundamentals', quick: [{ t: 'p', text: 'q' }], detailed: [{ t: 'p', text: 'd' }] } as never;
    expect(visibleBlocks(s, 'quick')).toHaveLength(1);
    expect(visibleBlocks(s, 'detailed')).toHaveLength(2);
  });
  it('quick cards are short and complete', () => {
    for (const t of full.filter((x) => x.quickCard)) {
      const c = t.quickCard!;
      const lines = [...c.look, ...c.act, ...c.flags, ...c.numbers];
      expect(c.look.length, t.id).toBeGreaterThan(0);
      expect(c.act.length, t.id).toBeGreaterThan(0);
      expect(c.flags.length, t.id).toBeGreaterThan(0);
      expect(lines.length, t.id).toBeLessThanOrEqual(11);
      for (const l of lines) expect(l.length, `${t.id}: ${l.slice(0, 30)}`).toBeLessThanOrEqual(300);
    }
  });
  it('every complete topic has a Quick card', () => {
    expect(full.filter((t) => !t.quickCard).map((t) => t.id)).toEqual([]);
  });
});
