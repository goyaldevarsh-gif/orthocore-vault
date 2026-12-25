import { describe, expect, it } from 'vitest';
import { search } from './search';

/** Specific questions (short or long) must open the right topic or the right part of it. */
const CASES: [string, RegExp][] = [
  ['tibial tray', /Point the tray|Femoral Rotation and Tibial Position/],
  ['tibial tray placement in TKR', /Point the tray/],
  ['baseplate', /Tibial Position|Implant/],
  ['femoral rotation', /Femoral Rotation and Tibial Position/],
  ['acetabular reaming depth', /Ream: direction, depth/],
  ['cup anteversion', /The Cup: Reaming and Position/],
  ['ACL graft tunnel position', /ACL Reconstruction: Tunnels/],
  ['frozen shoulder exercises', /Stiff Shoulder: Capsular Release/],
  ['distal radius cast duration', /Distal Radius: Cast, Wires, Plate, Fixator/],
  ['ankle fracture syndesmosis fixation', /Fixation and technique/],
  ['gout uric acid target', /Gout: Recognise/],
  ['bisphosphonate drug holiday', /Osteoporosis: Drugs, Duration/],
  ['ASAS criteria', /ASAS criteria/],
  ['rotator cuff repair rehab', /Rotator Cuff Repair: What to Advise/],
  ['slipped capital femoral epiphysis', /Slipped Epiphysis/],
  ['periprosthetic joint infection diagnosis criteria', /PJI: Prove It/]
];

describe('specific search', () => {
  for (const [q, want] of CASES) {
    it(q, () => {
      const top = search(q).filter((h) => h.group !== 'Related').slice(0, 8).map((h) => h.title);
      expect(top.some((t) => want.test(t)), `${q} -> ${top.join(' | ')}`).toBe(true);
    });
  }
  it('adds related topics and tools for a specific query', () => {
    const hits = search('tibial tray');
    expect(hits.some((h) => h.group === 'Related')).toBe(true);
    expect(hits.filter((h) => h.group === 'Related').every((h) => !hits.some((o) => o !== h && o.group !== 'Related' && o.id === h.id))).toBe(true);
  });
});
