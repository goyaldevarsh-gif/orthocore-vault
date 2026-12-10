import { describe, expect, it } from 'vitest';
import { ASSET_MAP, REF_MAP, REFERENCES, TOPICS, TOPIC_MAP, DEPT_MAP } from './index';
import { TOOL_MAP, TOOLS } from './tools';
import { WORKFLOWS } from './workflows';
import { CLASSIFICATIONS, CLASS_REGIONS } from './classifications';
import type { Block, Flowchart } from './types';
import { sectionBlocks } from '../lib/text';
import { visibleSections } from '../pages/Topic';

/** Safety net: nothing in the app may point to a missing source, topic, tool or image. */
const allBlocks = (id: string): Block[] => TOPIC_MAP[id].sections.flatMap(sectionBlocks);

describe('reference library', () => {
  it('ids are unique and complete', () => {
    expect(new Set(REFERENCES.map((r) => r.id)).size).toBe(REFERENCES.length);
    for (const r of REFERENCES) {
      expect(r.citation.length, r.id).toBeGreaterThan(20);
      expect(r.version, r.id).toBeTruthy();
    }
  });
});

describe('topics', () => {
  it('ids are unique', () => expect(new Set(TOPICS.map((t) => t.id)).size).toBe(TOPICS.length));

  for (const t of TOPICS) {
    describe(t.id, () => {
      it('has department, summary, references and review metadata', () => {
        expect(DEPT_MAP[t.dept]).toBeDefined();
        expect(t.summary.length).toBeGreaterThan(20);
        expect(t.references.length).toBeGreaterThan(0);
        expect(t.review.updated).toMatch(/^\d{4}-\d{2}-\d{2}$/);
        expect(['draft', 'consultant-reviewed']).toContain(t.review.status);
        if (t.review.status === 'consultant-reviewed') expect(t.review.reviewer && t.review.reviewedOn).toBeTruthy();
      });
      it('every reference resolves (topic, section, flowchart)', () => {
        for (const r of t.references) expect(REF_MAP[r], r).toBeDefined();
        for (const s of t.sections) for (const r of s.refs ?? []) expect(REF_MAP[r], `${s.id}:${r}`).toBeDefined();
        for (const b of allBlocks(t.id)) if (b.t === 'flow') for (const r of b.flow.refs ?? []) expect(REF_MAP[r], r).toBeDefined();
      });
      it('section-level sources are also listed in the topic references', () => {
        for (const s of t.sections) for (const r of s.refs ?? []) expect(t.references, `${s.id}:${r}`).toContain(r);
      });
      it('related topics, tools, figures and links exist', () => {
        for (const r of t.related ?? []) expect(TOPIC_MAP[r], r).toBeDefined();
        for (const b of allBlocks(t.id)) {
          if (b.t === 'tool') expect(TOOL_MAP[b.tool], b.tool).toBeDefined();
          if (b.t === 'figure') expect(ASSET_MAP[b.asset], b.asset).toBeDefined();
          if (b.t === 'link') expect(TOPIC_MAP[b.topic], b.topic).toBeDefined();
        }
      });
      it('sections: unique ids, no empty sections, usable in both modes', () => {
        const ids = t.sections.map((s) => s.id);
        expect(new Set(ids).size).toBe(ids.length);
        for (const s of t.sections) expect(sectionBlocks(s).length, s.id).toBeGreaterThan(0);
        expect(visibleSections(t, 'quick').length).toBeGreaterThan(0);
        expect(visibleSections(t, 'detailed').length).toBeGreaterThanOrEqual(visibleSections(t, 'quick').length);
      });
      it('tables are rectangular, checklists have unique ids, quizzes have a valid answer', () => {
        for (const b of allBlocks(t.id)) {
          if (b.t === 'table') for (const row of b.rows) expect(row.length, b.caption ?? b.head.join()).toBe(b.head.length);
          if (b.t === 'quiz') for (const q of b.items) expect(q.answer).toBeLessThan(q.options.length);
        }
      });
    });
  }

  it('checklist ids are unique across the app', () => {
    const ids = TOPICS.flatMap((t) => allBlocks(t.id)).flatMap((b) => (b.t === 'checklist' ? [b.id] : []));
    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe('flowcharts', () => {
  const flows: Flowchart[] = TOPICS.flatMap((t) => allBlocks(t.id)).flatMap((b) => (b.t === 'flow' ? [b.flow] : []));
  it('flow ids unique', () => expect(new Set(flows.map((f) => f.id)).size).toBe(flows.length));
  for (const f of flows) {
    it(`${f.id}: valid graph with START, END and reachable nodes`, () => {
      const map = new Map(f.nodes.map((n) => [n.id, n]));
      expect(map.size).toBe(f.nodes.length);
      expect(map.get(f.start)?.kind).toBe('start');
      expect(f.nodes.some((n) => n.kind === 'end')).toBe(true);
      for (const n of f.nodes) {
        if (n.kind === 'decision') { expect(map.has(n.yes!), `${n.id}.yes`).toBe(true); expect(map.has(n.no!), `${n.id}.no`).toBe(true); }
        else if (n.kind === 'end') expect(n.next).toBeUndefined();
        else expect(map.has(n.next!), `${n.id}.next`).toBe(true);
      }
      // every node reachable, every path terminates at an END
      const seen = new Set<string>();
      const stack = [f.start];
      while (stack.length) {
        const id = stack.pop()!;
        if (seen.has(id)) continue;
        seen.add(id);
        const n = map.get(id)!;
        for (const nx of [n.next, n.yes, n.no]) if (nx) stack.push(nx);
      }
      expect([...map.keys()].filter((k) => !seen.has(k))).toEqual([]);
    });
  }
});

describe('workflows and tools', () => {
  it('workflow topics exist', () => {
    for (const w of WORKFLOWS) for (const s of w.steps) for (const t of s.topics) expect(TOPIC_MAP[t], `${w.id}:${t}`).toBeDefined();
  });
  it('tool references exist', () => {
    for (const tool of TOOLS) for (const r of tool.refs) expect(REF_MAP[r], r).toBeDefined();
  });
});

describe('classifications hub', () => {
  it('ids are unique and every entry is complete', () => {
    const ids = CLASSIFICATIONS.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
    const regions = new Set(CLASS_REGIONS.map((r) => r.id));
    for (const c of CLASSIFICATIONS) {
      expect(regions.has(c.region), c.id).toBe(true);
      expect(c.grades.length, c.id).toBeGreaterThan(0);
      for (const g of c.grades) { expect(g.g.trim(), c.id).not.toBe(''); expect(g.d.trim(), c.id).not.toBe(''); }
      expect(REF_MAP[c.src.ref], `${c.id} ref`).toBeDefined();
      if (c.topic) expect(TOPIC_MAP[c.topic], `${c.id} topic`).toBeDefined();
    }
  });
});
