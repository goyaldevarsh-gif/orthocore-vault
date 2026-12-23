/** Pure 2D geometry for the X-ray measuring tool. Points are in image pixels (x right, y DOWN). */
export interface Pt { x: number; y: number }

const RAD = 180 / Math.PI;
export const sub = (a: Pt, b: Pt): Pt => ({ x: a.x - b.x, y: a.y - b.y });
export const dot = (a: Pt, b: Pt) => a.x * b.x + a.y * b.y;
export const cross = (a: Pt, b: Pt) => a.x * b.y - a.y * b.x;
export const len = (a: Pt) => Math.hypot(a.x, a.y);
export const dist = (a: Pt, b: Pt) => len(sub(a, b));
export const mid = (a: Pt, b: Pt): Pt => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });
export const unit = (a: Pt): Pt => { const l = len(a); return l === 0 ? { x: 0, y: 0 } : { x: a.x / l, y: a.y / l }; };

/** Angle between two vectors, 0 to 180 degrees. */
export function angleVec(a: Pt, b: Pt): number {
  const la = len(a), lb = len(b);
  if (la === 0 || lb === 0) return NaN;
  const c = Math.max(-1, Math.min(1, dot(a, b) / (la * lb)));
  return Math.acos(c) * RAD;
}
/** Angle at vertex v between rays v->a and v->b, 0 to 180 degrees. */
export const angleAt = (v: Pt, a: Pt, b: Pt) => angleVec(sub(a, v), sub(b, v));
/** Angle between two LINES (direction ignored), 0 to 90 degrees. */
export function angleLines(a1: Pt, a2: Pt, b1: Pt, b2: Pt): number {
  const x = angleVec(sub(a2, a1), sub(b2, b1));
  return x > 90 ? 180 - x : x;
}
/** Intersection of line a1-a2 with line b1-b2, or null when parallel. */
export function intersect(a1: Pt, a2: Pt, b1: Pt, b2: Pt): Pt | null {
  const r = sub(a2, a1), s = sub(b2, b1);
  const d = cross(r, s);
  if (Math.abs(d) < 1e-12) return null;
  const t = cross(sub(b1, a1), s) / d;
  return { x: a1.x + t * r.x, y: a1.y + t * r.y };
}
/** Perpendicular distance from p to the infinite line a-b (always >= 0). */
export function perpDist(p: Pt, a: Pt, b: Pt): number {
  const l = dist(a, b);
  return l === 0 ? dist(p, a) : Math.abs(cross(sub(b, a), sub(p, a))) / l;
}
/** Foot of the perpendicular from p onto line a-b. */
export function project(p: Pt, a: Pt, b: Pt): Pt {
  const d = sub(b, a); const l2 = dot(d, d);
  if (l2 === 0) return { ...a };
  const t = dot(sub(p, a), d) / l2;
  return { x: a.x + t * d.x, y: a.y + t * d.y };
}
/** Circle through 3 points (the femoral head outline). Null when the points are in a line. */
export function circle3(a: Pt, b: Pt, c: Pt): { c: Pt; r: number } | null {
  const d = 2 * (a.x * (b.y - c.y) + b.x * (c.y - a.y) + c.x * (a.y - b.y));
  if (Math.abs(d) < 1e-9) return null;
  const a2 = a.x * a.x + a.y * a.y, b2 = b.x * b.x + b.y * b.y, c2 = c.x * c.x + c.y * c.y;
  const ux = (a2 * (b.y - c.y) + b2 * (c.y - a.y) + c2 * (a.y - b.y)) / d;
  const uy = (a2 * (c.x - b.x) + b2 * (a.x - c.x) + c2 * (b.x - a.x)) / d;
  const o = { x: ux, y: uy };
  return { c: o, r: dist(o, a) };
}
/** Angle of the line a->b above the horizontal in degrees (-90..90), y is down so up is positive. */
export function lineTilt(a: Pt, b: Pt): number {
  let d = sub(b, a);
  if (d.x < 0) d = { x: -d.x, y: -d.y };
  return Math.atan2(-d.y, d.x) * RAD;
}
/** Signed side of p relative to the directed line a->b: >0 left of travel in image (y down) terms. */
export const side = (p: Pt, a: Pt, b: Pt) => cross(sub(b, a), sub(p, a));
