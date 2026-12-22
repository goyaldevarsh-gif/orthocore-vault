import { describe, expect, it } from 'vitest';
import { existsSync } from 'node:fs';
import { TOPICS, ALL_FULL_TOPICS as FULL_TOPICS, REF_MAP, CATEGORY_MAP, GUIDELINES, EVIDENCE, PATHWAYS, TOPIC_MAP, PATHWAY_MAP, SECTION_ORDER } from '.';
import type { Block } from './types';

const blocksOf = (t: (typeof TOPICS)[number]): Block[] => (t.sections ?? []).flatMap((s) => [...s.quick, ...(s.detailed ?? [])]);

describe('content integrity', () => {
  it('topic ids are unique', () => {
    expect(new Set(TOPICS.map((t) => t.id)).size).toBe(TOPICS.length);
  });
  it('every topic sits in a known category and region', () => {
    for (const t of TOPICS) {
      const c = CATEGORY_MAP[t.category];
      expect(c, t.id).toBeTruthy();
      expect(c.area, t.id).toBe(t.area);
      expect(c.regions ?? [], `${t.id} region`).toContain(t.region);
    }
  });
  it('full topics use the standard numbered sections, in order', () => {
    for (const t of FULL_TOPICS.filter((x) => x.format !== 'guide')) {
      expect((t.sections ?? []).map((s) => s.kind), t.id).toEqual(SECTION_ORDER);
    }
  });
  it('guides have titled sections with unique anchors and end with references', () => {
    for (const t of FULL_TOPICS.filter((x) => x.format === 'guide')) {
      const secs = t.sections ?? [];
      expect(secs.length, t.id).toBeGreaterThan(2);
      expect(secs[secs.length - 1].kind, t.id).toBe('references');
      for (const s of secs.slice(0, -1)) { expect(s.kind).toBe('guide'); expect(s.title, t.id).toBeTruthy(); expect(s.id, t.id).toMatch(/^[a-z0-9-]+$/); }
      const ids = secs.map((s) => s.id ?? s.kind);
      expect(new Set(ids).size, t.id).toBe(ids.length);
    }
  });
  it('every recommendation carries a real reference', () => {
    for (const t of FULL_TOPICS) {
      for (const b of blocksOf(t)) {
        if (b.t === 'rec') expect(REF_MAP[b.ref], `${t.id}: ${b.text}`).toBeTruthy();
      }
      for (const r of [...(t.refs ?? []), ...(t.sections ?? []).flatMap((s) => s.refs ?? [])]) expect(REF_MAP[r], `${t.id} ref ${r}`).toBeTruthy();
    }
  });
  it('every figure and table from elsewhere shows a credit line', () => {
    for (const t of FULL_TOPICS) for (const b of blocksOf(t)) if (b.t === 'figure') {
      expect(b.credit, b.src).toMatch(/^Courtesy: /);
      expect(existsSync(`public/${b.src}`), b.src).toBe(true);
    }
  });
  it('pathways are well formed and cite their recommendations', () => {
    for (const p of PATHWAYS) {
      const ids = new Set(p.nodes.map((n) => n.id));
      expect(ids.has(p.start), p.id).toBe(true);
      expect(TOPIC_MAP[p.topic], p.id).toBeTruthy();
      for (const n of p.nodes) {
        for (const o of n.options ?? []) expect(ids.has(o.to), `${p.id}:${n.id}→${o.to}`).toBe(true);
        if (n.result) expect(REF_MAP[n.ref ?? ''], `${p.id}:${n.id} needs ref`).toBeTruthy();
        expect(!!n.result !== !!n.options?.length, `${p.id}:${n.id} is question xor result`).toBe(true);
      }
    }
    for (const t of FULL_TOPICS) for (const b of blocksOf(t)) if (b.t === 'pathway') expect(PATHWAY_MAP[b.id]).toBeTruthy();
  });
  it('guidelines and evidence link to existing topics and refs', () => {
    for (const g of GUIDELINES) {
      for (const id of g.topics ?? []) expect(TOPIC_MAP[id], `${g.id}→${id}`).toBeTruthy();
      if (g.ref) expect(REF_MAP[g.ref]).toBeTruthy();
      expect(g.url).toMatch(/^https:\/\//);
    }
    for (const e of EVIDENCE) {
      expect(REF_MAP[e.ref], e.id).toBeTruthy();
      for (const id of e.topics) expect(TOPIC_MAP[id]).toBeTruthy();
    }
  });
});

describe('visual summaries', () => {
  it('belong to full topics and have a source note', async () => {
    const { GLANCE } = await import('./visuals');
    for (const [id, g] of Object.entries(GLANCE)) {
      expect(TOPIC_MAP[id]?.status, id).toBe('full');
      expect(g.from.length, id).toBeGreaterThan(5);
      expect(g.blocks.length, id).toBeGreaterThan(2);
    }
  });
});

describe('figure hotspots', () => {
  it('point at real figures, stay inside the picture and carry text', async () => {
    const { HOTSPOTS } = await import('./hotspots');
    for (const [src, hs] of Object.entries(HOTSPOTS)) {
      expect(existsSync(`public/${src}`), src).toBe(true);
      expect(hs.length, src).toBeGreaterThanOrEqual(2);
      for (const h of hs) {
        expect(h.x >= 0 && h.y >= 0 && h.x + h.w <= 100.01 && h.y + h.h <= 100.01, `${src} ${h.tag}`).toBe(true);
        expect(h.title && h.text, src).toBeTruthy();
      }
    }
  });
});

describe('live scope', () => {
  it('shows only knee and hip arthroplasty topics and keeps everything else built', async () => {
    const { FULL_TOPICS: visible, HIDDEN_TOPIC_IDS, VISIBLE_TOPIC_IDS } = await import('.');
    expect(visible.map((t) => t.id).sort()).toEqual([...VISIBLE_TOPIC_IDS].sort());
    expect(visible.length).toBe(8);
    expect(HIDDEN_TOPIC_IDS.size).toBe(66);
    for (const id of HIDDEN_TOPIC_IDS) expect(TOPIC_MAP[id]?.status).toBe('full');
    expect(visible.some((t) => HIDDEN_TOPIC_IDS.has(t.id))).toBe(false);
  });
  it('shows only the two arthroplasty categories', async () => {
    const { CATEGORIES } = await import('.');
    expect(CATEGORIES.map((c) => c.id).sort()).toEqual(['hip-arthroplasty', 'knee-arthroplasty']);
  });
  it('live pathways, guidelines and tools exist', async () => {
    const { LIVE_PATHWAYS, LIVE_GUIDELINES } = await import('.');
    const { LIVE_CALCULATORS } = await import('./calculators');
    expect(LIVE_PATHWAYS.length).toBe(4);
    expect(LIVE_GUIDELINES.length).toBe(3);
    expect(LIVE_CALCULATORS.length).toBe(1);
  });
});

describe('gap grid', () => {
  it('covers all nine combinations and every fix closes both gaps', async () => {
    const { GAP_GRID, gapAfter } = await import('./gaps');
    expect(new Set(GAP_GRID.map((c) => `${c.ext},${c.flex}`)).size).toBe(9);
    for (const c of GAP_GRID) expect(gapAfter(c), c.act).toEqual({ ext: 0, flex: 0 });
  });
});
