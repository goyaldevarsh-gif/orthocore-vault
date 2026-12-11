import { describe, expect, it } from 'vitest';
import { existsSync } from 'node:fs';
import { DEVICES, DEVICE_MAP, INJURIES, REGIONS } from './immobilisation';
import { REF_MAP, TOPIC_MAP } from '.';
import type { Block } from './types';

describe('splint / cast finder content', () => {
  it('ids are unique', () => {
    expect(new Set(INJURIES.map((i) => i.id)).size).toBe(INJURIES.length);
    expect(new Set(DEVICES.map((d) => d.id)).size).toBe(DEVICES.length);
  });
  it('every injury uses real devices, topics and references', () => {
    for (const i of INJURIES) {
      for (const d of [...i.use, ...(i.alt ?? []).map((a) => a.device)]) expect(DEVICE_MAP[d], `${i.id} → ${d}`).toBeTruthy();
      if (i.topic) expect(TOPIC_MAP[i.topic], `${i.id} topic`).toBeTruthy();
      expect(i.refs.length, i.id).toBeGreaterThan(0);
      for (const r of i.refs) expect(REF_MAP[r], `${i.id} ref ${r}`).toBeTruthy();
      expect(i.position && i.duration && i.watch.length && i.review.length, i.id).toBeTruthy();
      expect(REGIONS[i.age].some((r) => r.id === i.region), `${i.id} region`).toBe(true);
    }
  });
  it('covers at least 15 injuries', () => { expect(INJURIES.length).toBeGreaterThanOrEqual(15); });
  it('every device has steps, sources and credited figures that exist', () => {
    for (const d of DEVICES) {
      expect(d.how.length, d.id).toBeGreaterThan(0);
      for (const r of d.refs) expect(REF_MAP[r], `${d.id} ref ${r}`).toBeTruthy();
      for (const b of d.how as Block[]) if (b.t === 'figure') {
        expect(b.credit, b.src).toMatch(/^Courtesy: /);
        expect(existsSync(`public/${b.src}`), b.src).toBe(true);
      }
    }
  });
  it('every device used is reachable from some injury', () => {
    const used = new Set(INJURIES.flatMap((i) => [...i.use, ...(i.alt ?? []).map((a) => a.device)]));
    for (const d of DEVICES) expect(used.has(d.id), d.id).toBe(true);
  });
});
