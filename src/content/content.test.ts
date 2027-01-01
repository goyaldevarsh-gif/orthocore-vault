import { describe, expect, it } from 'vitest';
import { existsSync } from 'node:fs';
import { TOPICS, ALL_FULL_TOPICS as FULL_TOPICS, REF_MAP, CATEGORY_MAP, GUIDELINES, EVIDENCE, PATHWAYS, TOPIC_MAP, PATHWAY_MAP, SECTION_ORDER } from '.';
import { SHARED_WHY, whyOf } from './why';
import { GLANCE } from './visuals';
import { MISTAKES } from './mistakes';
import { PLACE_OF_PAGE, RULES_OF_PAGE } from './curriculum';
import { VISIBLE_TOPIC_IDS } from './scope';
import { PACKS } from './packs';
import { VIDEO_GROUPS, VIDEOS } from './videos';
import type { Block } from './types';

const blocksOf = (t: (typeof TOPICS)[number]): Block[] => (t.sections ?? []).flatMap((s) => [...s.quick, ...(s.detailed ?? [])]);

describe('content integrity', () => {
  it('videos are plain https links with a maker, each used once', () => {
    for (const k of ['id', 'url'] as const) expect(new Set(VIDEOS.map((v) => v[k])).size).toBe(VIDEOS.length);
    for (const v of VIDEOS) { expect(v.url, v.id).toMatch(/^https:\/\//); expect(v.by && v.source, v.id).toBeTruthy(); expect(v.topics.length, v.id).toBeGreaterThan(0); }
  });
  it('the video library holds every video once, and each one opens a visible topic', () => {
    expect(VIDEO_GROUPS.flatMap((g) => g.ids).sort()).toEqual(VIDEOS.map((v) => v.id).sort());
    for (const v of VIDEOS) expect(VISIBLE_TOPIC_IDS.has(v.topics[0]), v.id).toBe(true);
  });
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
    expect(visible.length).toBe(6 + PACKS.length);
    expect(HIDDEN_TOPIC_IDS.size).toBe(66);
    for (const id of HIDDEN_TOPIC_IDS) expect(TOPIC_MAP[id]?.status).toBe('full');
    expect(visible.some((t) => HIDDEN_TOPIC_IDS.has(t.id))).toBe(false);
  });
  it('shows only hip, knee, arthroscopy, sports medicine and trauma', async () => {
    const { CATEGORIES } = await import('.');
    expect(CATEGORIES.map((c) => c.id).sort()).toEqual(['arthroscopy', 'drug-library', 'hip-arthroplasty', 'infection-track', 'knee-arthroplasty', 'metabolic-track', 'oncology-track', 'opd-track', 'paeds-track', 'radiology-track', 'rehab-track', 'sports-medicine-track', 'trauma-track']);
  });
  it('live pathways, guidelines and tools exist', async () => {
    const { LIVE_PATHWAYS, LIVE_GUIDELINES } = await import('.');
    const { LIVE_CALCULATORS } = await import('./calculators');
    expect(LIVE_PATHWAYS.length).toBe(4);
    expect(LIVE_GUIDELINES.length).toBe(3);
    expect(LIVE_CALCULATORS.length).toBe(78);
  });
});

describe('gap grid', () => {
  it('covers all nine combinations and every fix closes both gaps', async () => {
    const { GAP_GRID, gapAfter } = await import('./gaps');
    expect(new Set(GAP_GRID.map((c) => `${c.ext},${c.flex}`)).size).toBe(9);
    for (const c of GAP_GRID) expect(gapAfter(c), c.act).toEqual({ ext: 0, flex: 0 });
  });
  it('every reason behind an info button is in use, and every key point of a visible topic has one', () => {
    const shown = TOPICS.filter((t) => t.status === 'full');
    const inUse = new Set<string>();
    for (const t of shown) {
      for (const k of t.keyPoints ?? []) { inUse.add(k); expect(whyOf(t.id, k), `${t.id}: no reason for "${k}"`).toBeTruthy(); }
      if (t.quickCard) for (const k of ['look', 'act', 'flags', 'numbers'] as const) t.quickCard[k].forEach((x) => inUse.add(x));
      for (const b of (t.sections ?? []).flatMap((s) => [...s.quick, ...(s.detailed ?? [])])) {
        if (b.t === 'list') b.items.forEach((x) => inUse.add(x));
        if (b.t === 'steps') b.items.forEach((x) => inUse.add(x.title));
        if (b.t === 'ifthen') b.items.filter((x) => !x.why).forEach((x) => inUse.add(`${x.if} > ${x.then}`));
      }
      for (const g of GLANCE[t.id]?.blocks ?? []) {
        if (g.k === 'dodont') [...g.do, ...g.dont].forEach((x) => inUse.add(x));
        if (g.k === 'stats') g.items.forEach((x) => inUse.add(x.l));
      }
    }
    for (const k of Object.keys(SHARED_WHY)) expect(inUse.has(k), `not shown anywhere: "${k}"`).toBe(true);
  });
  it('an "i" button never shows the reason of another page', () => {
    const own = new Map(PACKS.map((x) => [x.topic.id, x.why]));
    for (const p of PACKS) for (const k of Object.keys(p.why)) for (const q of PACKS) {
      if (q !== p && !(k in own.get(q.topic.id)!) && !(k in SHARED_WHY)) expect(whyOf(q.topic.id, k)).toBeUndefined();
    }
  });
  it('every visible topic has three common mistakes, a figure from its own page, and a place in the curriculum', () => {
    expect([...Object.keys(PLACE_OF_PAGE), ...Object.keys(RULES_OF_PAGE)].sort()).toEqual([...VISIBLE_TOPIC_IDS].sort());
    for (const id of VISIBLE_TOPIC_IDS) {
      const m = MISTAKES[id];
      expect(m?.items.length, id).toBe(3);
      if (m.src) expect(blocksOf(TOPICS.find((t) => t.id === id)!).some((b) => b.t === 'figure' && b.src === m.src), `${id}: ${m.src}`).toBe(true);
    }
  });
});
