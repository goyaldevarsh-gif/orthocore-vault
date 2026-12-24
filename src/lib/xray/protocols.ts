import { MEASURE_FIG, SCOTT_FIG, HKB_FIG } from '../../content/courtesy';
import { angleAt, angleLines, angleVec, circle3, dist, dot, mid, perpDist, project, sub, unit, type Pt } from './geometry';

/**
 * Measurement sets for the X-ray tool. Each set lists the taps in order, then turns them into rows (value, normal range,
 * source) and shapes (lines to draw). Every definition and normal range here was read in the book named in `src`.
 * A value with no printed range is shown as 'info': we do not invent a range.
 */
export type Flag = 'in' | 'out' | 'info';
export interface Row { label: string; value: string; normal: string; flag: Flag; reading: string; src: string; link?: { to: string; text: string } }
export type Shape =
  | { k: 'line'; a: Pt; b: Pt; tone: 'axis' | 'joint' | 'ref' | 'cut'; dash?: boolean; label?: string }
  | { k: 'circle'; c: Pt; r: number; tone: 'axis' | 'joint' | 'ref' | 'cut' }
  | { k: 'dot'; p: Pt; label?: string };
export interface Step { id: string; label: string; hint: string; taps?: 1 | 2 | 3; optional?: boolean }
export interface Param { id: string; label: string; unit: string; hint: string }
export interface Ctx { mm: number | null; params: Record<string, number> }
export interface Result { rows: Row[]; shapes: Shape[] }
export type Taps = Record<string, Pt[]>;
export interface Protocol {
  id: string; area: 'knee' | 'hip'; title: string; sub: string; view: string; steps: Step[]; params?: Param[];
  compute: (t: Taps, c: Ctx) => Result;
  figure?: { src: string; caption: string; credit: string };
  example: string;
  links: { to: string; text: string }[];
}

const MEAS = 'Measurements in Musculoskeletal Radiology (Cassar-Pullicino and Davies, Springer)';
const S = {
  align: `${MEAS}, ch. 17.8 Lower Limb Alignment, and ch. 13.7`,
  slope: `${MEAS}, ch. 13.12 Posterior Tibial Slope`,
  patella: `${MEAS}, ch. 14, patellar height`,
  tilt: `${MEAS}, ch. 14, patellar tilt angle`,
  ce: `${MEAS}, ch. 12.7 Centre-Edge (Wiberg) Angle`,
  hte: `${MEAS}, ch. 12.8 Horizontal Toit Externe (Tonnis) Angle`,
  sharp: `${MEAS}, ch. 11.5 Acetabular (Sharp) Angle`,
  nsa: `${MEAS}, ch. 12.23 Femoral Neck Shaft Angle`,
  ll: `${MEAS}, ch. 13.2 Leg Length Measurement`,
  tmpl: 'Campbell ch. 3 and ch. 7; Apley; the Templating page in this app'
};
const f1 = (n: number) => (Math.round(n * 10) / 10).toFixed(1);
const f2 = (n: number) => (Math.round(n * 100) / 100).toFixed(2);
const inRange = (v: number, lo: number, hi: number): Flag => (v >= lo && v <= hi ? 'in' : 'out');
const need = 'Calibrate the film first (Step 3)';
const mmOf = (px: number, c: Ctx) => (c.mm ? px * c.mm : null);
const c3 = (t: Taps, id: string) => (t[id]?.length === 3 ? circle3(t[id][0], t[id][1], t[id][2]) : null);
const one = (t: Taps, id: string) => t[id]?.[0] ?? null;
const ext = (a: Pt, b: Pt, f = 0.35): [Pt, Pt] => { const d = sub(b, a); return [{ x: a.x - d.x * f, y: a.y - d.y * f }, { x: b.x + d.x * f, y: b.y + d.y * f }]; };
const empty: Result = { rows: [], shapes: [] };

/* ------------------------------------------------ KNEE: long-leg standing alignment */
export function kneeAlignment(t: Taps, c: Ctx): Result {
  const h = c3(t, 'hip'), K = one(t, 'knee'), A = one(t, 'ankle');
  const fm = one(t, 'fmed'), fl = one(t, 'flat'), tm = one(t, 'tmed'), tl = one(t, 'tlat');
  const rows: Row[] = []; const shapes: Shape[] = [];
  if (!h || !K || !A) return empty;
  shapes.push({ k: 'circle', c: h.c, r: h.r, tone: 'ref' });
  shapes.push({ k: 'line', a: h.c, b: K, tone: 'axis', label: 'femoral mechanical axis' });
  shapes.push({ k: 'line', a: K, b: A, tone: 'axis', label: 'tibial mechanical axis' });
  shapes.push({ k: 'line', a: h.c, b: A, tone: 'ref', dash: true });
  const sev = fm && fl ? unit(sub(fm, fl)) : tm && tl ? unit(sub(tm, tl)) : null; // lateral -> medial
  if (sev) {
    const dev = 180 - angleAt(K, h.c, A);
    const d = sub(K, project(K, h.c, A));
    const varus = dot(d, sev) <= 0; // knee lies lateral to the hip-ankle line
    const signed = varus ? dev : -dev; // + varus
    const word = dev < 0.05 ? 'straight' : varus ? 'varus' : 'valgus';
    rows.push({
      label: 'Hip-knee-ankle (mechanical femorotibial) angle', value: `${f1(180 - signed)}° · ${f1(dev)}° ${word}`,
      normal: 'Normal volunteers: 1.2 to 1.3° varus, SD about 2° (Moreland 1987; Hsu)', flag: inRange(signed, -2.9, 5.4),
      reading: varus ? 'Knee lies outside the hip-ankle line: varus.' : 'Knee lies inside the hip-ankle line: valgus.', src: S.align
    });
    const mad = perpDist(K, h.c, A); const madMm = mmOf(mad, c);
    rows.push({
      label: 'Mechanical axis deviation (MAD)', value: madMm === null ? need : `${f1(madMm)} mm ${varus ? 'medial' : 'lateral'} to the knee centre`,
      normal: 'The axis passes immediately medial to, or through, the knee centre. More than 1 cm suggests a deformity in the femur or tibia.',
      flag: madMm === null ? 'info' : madMm <= 10 ? 'in' : 'out', reading: madMm === null ? 'Needs a calibrated film.' : madMm <= 10 ? 'Within 1 cm.' : 'More than 1 cm: look for the segment that is bent.', src: S.align
    });
  }
  if (fm && fl) {
    const lat = unit(sub(fl, fm));
    const v = angleVec(lat, sub(h.c, K));
    shapes.push({ k: 'line', a: ext(fm, fl)[0], b: ext(fm, fl)[1], tone: 'joint', label: 'femoral joint line' });
    rows.push({ label: 'mLDFA (lateral distal femoral angle, mechanical)', value: `${f1(v)}°`, normal: '85 to 90° (mean about 87 to 88°)', flag: inRange(v, 85, 90), reading: v < 85 ? 'Below 85°: distal femoral valgus.' : v > 90 ? 'Above 90°: distal femoral varus.' : 'Within normal.', src: S.align,
      link: { to: '/tools/cpak', text: 'Use mLDFA and MPTA in CPAK' } });
  }
  if (tm && tl) {
    const med = unit(sub(tm, tl));
    const v = angleVec(med, sub(A, K));
    shapes.push({ k: 'line', a: ext(tm, tl)[0], b: ext(tm, tl)[1], tone: 'joint', label: 'tibial joint line' });
    rows.push({ label: 'MPTA (medial proximal tibial angle)', value: `${f1(v)}°`, normal: '85 to 90° (mean about 87°)', flag: inRange(v, 85, 90), reading: v < 85 ? 'Below 85°: proximal tibial varus.' : v > 90 ? 'Above 90°: proximal tibial valgus.' : 'Within normal.', src: S.align });
  }
  if (fm && fl && tm && tl) {
    const j = angleLines(fm, fl, tm, tl);
    const wideMed = dist(fm, tm) > dist(fl, tl);
    rows.push({ label: 'JLCA (joint line convergence angle)', value: `${f1(j)}° · lines open ${wideMed ? 'medially' : 'laterally'}`, normal: 'No range is printed in our source. It is the angle between the two joint lines.', flag: 'info',
      reading: 'Large values point to soft-tissue laxity or cartilage loss rather than bone deformity.', src: S.align });
  }
  const s1 = one(t, 'fs1'), s2 = one(t, 'fs2');
  if (s1 && s2) {
    const a = angleLines(h.c, K, s1, s2);
    const [e1, e2] = ext(s1, s2, 0.6);
    shapes.push({ k: 'line', a: e1, b: e2, tone: 'axis', dash: true, label: 'femoral anatomical axis' });
    rows.push({ label: 'Femoral anatomical-mechanical angle (valgus cut angle)', value: `${f1(a)}°`, normal: 'About 6° (Measurements ch. 17); 5 to 7° in Scott and Campbell, as on our Templating page', flag: inRange(a, 5, 7),
      reading: 'This is the angle to set on the distal femoral cutting guide. Measure each patient; a bowed femur changes it.', src: S.align, link: { to: '/topic/templating-guide', text: 'Templating page' } });
  }
  return { rows, shapes };
}

/* ------------------------------------------------ KNEE: tibial slope, lateral view */
export function tibialSlope(t: Taps): Result {
  const p1 = one(t, 'ax1'), p2 = one(t, 'ax2'), ant = one(t, 'ant'), post = one(t, 'post');
  if (!p1 || !p2 || !ant || !post) return empty;
  const ax = unit(sub(p2, p1)); // proximal -> distal
  const v = unit(sub(post, ant));
  const up = dot(v, ax); // + when the posterior end sits lower (more distal)
  const along = Math.sqrt(Math.max(0, 1 - up * up));
  const slope = Math.atan2(up, along) * 180 / Math.PI;
  const [e1, e2] = ext(p1, p2, 0.5);
  return {
    shapes: [{ k: 'line', a: e1, b: e2, tone: 'axis', label: 'tibial anatomical axis' }, { k: 'line', a: ext(ant, post, 0.3)[0], b: ext(ant, post, 0.3)[1], tone: 'joint', label: 'plateau' }],
    rows: [{ label: 'Posterior tibial slope', value: `${f1(slope)}°`, normal: '5 to 6° (range 0 to 18°); about 6° in women, 5° in men', flag: inRange(slope, 0, 18),
      reading: slope < 0 ? 'Negative: the plateau slopes forward.' : slope >= 5 && slope <= 6 ? 'At the usual 5 to 6°.' : 'Inside the printed 0 to 18° range; compare with your implant and technique.', src: S.slope,
      link: { to: '/topic/tka-bone-cuts-alignment', text: 'Why each cut' } }]
  };
}

/* ------------------------------------------------ KNEE: patellar height, lateral view */
export function patellarHeight(t: Taps): Result {
  const top = one(t, 'ptop'), bot = one(t, 'pbot'), as = one(t, 'asup'), ai = one(t, 'ainf'), tub = one(t, 'tub'), tang = one(t, 'tang'), tpl = one(t, 'tpl');
  const rows: Row[] = []; const shapes: Shape[] = [];
  if (top && bot) shapes.push({ k: 'line', a: top, b: bot, tone: 'axis', label: 'patella length' });
  if (as && ai) shapes.push({ k: 'line', a: as, b: ai, tone: 'joint', label: 'joint surface' });
  if (bot && tub && top) {
    shapes.push({ k: 'line', a: bot, b: tub, tone: 'ref', label: 'tendon' });
    const r = dist(bot, tub) / dist(top, bot);
    rows.push({ label: 'Insall-Salvati ratio (tendon ÷ patella)', value: f2(r), normal: '1.02 ± 0.13. High (alta) above 1.2, low (baja) below 0.8', flag: inRange(r, 0.8, 1.2), reading: r > 1.2 ? 'Patella alta.' : r < 0.8 ? 'Patella baja.' : 'Normal height.', src: S.patella, link: { to: '/tools/insall-salvati', text: 'Patellar height calculator' } });
  }
  if (as && ai && tang) {
    const L = dist(as, ai);
    shapes.push({ k: 'line', a: ai, b: tang, tone: 'ref', label: 'AT' });
    const r = dist(ai, tang) / L;
    rows.push({ label: 'Caton-Deschamps index', value: f2(r), normal: 'High above 1.2, low below 0.6 (the book prints normal as 0.6 to 1.3)', flag: inRange(r, 0.6, 1.2), reading: r > 1.2 ? 'Patella alta.' : r < 0.6 ? 'Patella baja.' : 'Normal height.', src: S.patella });
  }
  if (as && ai && tang && tpl) {
    const [e1, e2] = ext(tpl, tang, 0.4);
    shapes.push({ k: 'line', a: e1, b: e2, tone: 'joint', dash: true, label: 'plateau line' });
    const r = perpDist(ai, tang, tpl) / dist(as, ai);
    rows.push({ label: 'Blackburne-Peel index', value: f2(r), normal: '0.8 to 1.0. High above 1.0, low below 0.8', flag: inRange(r, 0.8, 1.0), reading: r > 1.0 ? 'Patella alta.' : r < 0.8 ? 'Patella baja.' : 'Normal height.', src: S.patella });
  }
  return { rows, shapes };
}

/* ------------------------------------------------ KNEE: patellar tilt, axial (skyline) view */
export function patellarTilt(t: Taps): Result {
  const p = t.pat, r = t.ref;
  if (p?.length !== 2 || r?.length !== 2) return empty;
  const a = angleLines(p[0], p[1], r[0], r[1]);
  return {
    shapes: [{ k: 'line', a: p[0], b: p[1], tone: 'axis', label: 'patella' }, { k: 'line', a: r[0], b: r[1], tone: 'joint', label: 'condyle line' }],
    rows: [{ label: 'Patellar tilt angle', value: `${f1(a)}°`, normal: '2 ± 2°. Abnormal above 5°', flag: a <= 5 ? 'in' : 'out', reading: a > 5 ? 'Tilted. Read with the lateral patellofemoral angle and the clinical picture.' : 'Normal.', src: S.tilt }]
  };
}

/* ------------------------------------------------ HIP: dysplasia indices, AP pelvis (one hip) */
export function hipCoverage(t: Taps): Result {
  const h = c3(t, 'head'), o = c3(t, 'other'), E = one(t, 'E'), T = one(t, 'T'), ti = one(t, 'tear'), to = one(t, 'tearO');
  if (!h || !o) return empty;
  const lat = unit(sub(h.c, o.c)); // other head -> this head = the lateral direction for this hip
  let up = { x: -lat.y, y: lat.x }; if (up.y > 0) up = { x: -up.x, y: -up.y };
  const rows: Row[] = []; const shapes: Shape[] = [];
  shapes.push({ k: 'circle', c: h.c, r: h.r, tone: 'ref' }, { k: 'circle', c: o.c, r: o.r, tone: 'ref' });
  const [cc1, cc2] = ext(o.c, h.c, 0.25);
  shapes.push({ k: 'line', a: cc1, b: cc2, tone: 'ref', dash: true, label: 'C-C line' });
  const vert1 = { x: h.c.x + up.x * h.r * 2.2, y: h.c.y + up.y * h.r * 2.2 };
  shapes.push({ k: 'line', a: h.c, b: vert1, tone: 'ref', dash: true });
  if (E) {
    const e = sub(E, h.c);
    const lateral = dot(e, lat) >= 0;
    const ce = (lateral ? 1 : -1) * angleVec(up, e);
    shapes.push({ k: 'line', a: h.c, b: E, tone: 'axis', label: 'CE' });
    rows.push({ label: 'Centre-edge (Wiberg) angle', value: `${f1(ce)}°`, normal: 'Above 25° normal. 20 to 25° borderline. Below 20° dysplasia. 39 to 44° coxa profunda, above 44° protrusio', flag: ce >= 25 && ce < 39 ? 'in' : ce >= 20 && ce < 25 ? 'info' : 'out',
      reading: ce < 20 ? 'Dysplasia range.' : ce < 25 ? 'Borderline.' : ce < 39 ? 'Normal cover.' : ce <= 44 ? 'Deep socket (coxa profunda range).' : 'Protrusio range.', src: S.ce });
  }
  if (E && T) {
    const v = sub(E, T);
    const hte = Math.atan2(dot(v, up), dot(v, lat)) * 180 / Math.PI;
    shapes.push({ k: 'line', a: T, b: E, tone: 'joint', label: 'roof' });
    rows.push({ label: 'Tonnis (horizontal toit externe) angle', value: `${f1(hte)}°`, normal: '0 to below 10° normal. Above 10° dysplasia. Below 0° pincer type, about -5° coxa profunda', flag: hte >= 0 && hte < 10 ? 'in' : 'out',
      reading: hte > 10 ? 'Roof tilts up laterally: dysplasia range.' : hte < 0 ? 'Roof tilts down laterally: pincer or deep socket range.' : 'Normal.', src: S.hte });
  }
  if (E && ti && to) {
    const tl = unit(sub(ti, to));
    const base = dot(tl, lat) >= 0 ? tl : { x: -tl.x, y: -tl.y };
    const v = sub(E, ti);
    const sharp = angleVec(base, v);
    const sh = Math.abs(sharp);
    shapes.push({ k: 'line', a: to, b: ti, tone: 'ref', dash: true, label: 'teardrop line' }, { k: 'line', a: ti, b: E, tone: 'joint', label: 'Sharp' });
    rows.push({ label: 'Sharp (acetabular) angle', value: `${f1(sh)}°`, normal: 'Over 10 years: below 40° normal, above 40° abnormal. At puberty 33 to 38°', flag: sh <= 40 ? 'in' : 'out', reading: sh > 40 ? 'Above 40°: a shallow, sloping socket.' : 'Within normal.', src: S.sharp });
  }
  return { rows, shapes };
}

/* ------------------------------------------------ HIP: neck-shaft angle, AP with legs 20° internally rotated */
export function neckShaft(t: Taps): Result {
  const h = c3(t, 'head'), n = t.neck, s1 = one(t, 'sh1'), s2 = one(t, 'sh2');
  if (!h || n?.length !== 2 || !s1 || !s2) return empty;
  const nm = mid(n[0], n[1]);
  const shaftUp = unit(sub(s1, s2)); // s1 proximal, s2 distal
  // The neck runs up and inward to the head, about 50° from the shaft pointing up. The neck-shaft angle is the obtuse angle on the inner side: 180° minus that.
  const nsa = 180 - angleVec(shaftUp, sub(h.c, nm));
  const [e1, e2] = ext(s1, s2, 0.8);
  return {
    shapes: [{ k: 'circle', c: h.c, r: h.r, tone: 'ref' }, { k: 'line', a: n[0], b: n[1], tone: 'ref', dash: true }, { k: 'line', a: ext(nm, h.c, 0.3)[0], b: ext(nm, h.c, 0.3)[1], tone: 'axis', label: 'neck axis' }, { k: 'line', a: e1, b: e2, tone: 'axis', label: 'shaft axis' }],
    rows: [{ label: 'Femoral neck-shaft (CCD) angle', value: `${f1(nsa)}°`, normal: '125 to 135°. Coxa vara below 125°, coxa valga above 140°', flag: inRange(nsa, 125, 135),
      reading: nsa < 125 ? 'Coxa vara range.' : nsa > 140 ? 'Coxa valga range.' : nsa > 135 ? 'Between 135 and 140°: above normal, below the valga cut-off.' : 'Normal.', src: S.nsa, link: { to: '/topic/templating-guide', text: 'Templating page' } }]
  };
}

/* ------------------------------------------------ HIP: leg length and femoral offset, AP pelvis */
export function legLengthOffset(t: Taps, c: Ctx): Result {
  const a = c3(t, 'headA'), b = c3(t, 'headB'), ta = one(t, 'tearA'), tb = one(t, 'tearB'), la = one(t, 'ltA'), lb = one(t, 'ltB');
  const a1 = one(t, 'shA1'), a2 = one(t, 'shA2'), b1 = one(t, 'shB1'), b2 = one(t, 'shB2');
  const rows: Row[] = []; const shapes: Shape[] = [];
  if (ta && tb) shapes.push({ k: 'line', a: ext(ta, tb, 0.3)[0], b: ext(ta, tb, 0.3)[1], tone: 'ref', label: 'interteardrop line' });
  if (ta && tb && la && lb) {
    const da = perpDist(la, ta, tb), db = perpDist(lb, ta, tb);
    shapes.push({ k: 'line', a: la, b: project(la, ta, tb), tone: 'axis' }, { k: 'line', a: lb, b: project(lb, ta, tb), tone: 'axis' });
    const diff = Math.abs(da - db); const mm = mmOf(diff, c);
    const shorter = da < db ? 'left of the image' : 'right of the image';
    rows.push({ label: 'Leg length difference (interteardrop line to lesser trochanter)', value: mm === null ? need : `${f1(mm)} mm, shorter on the ${shorter}`,
      normal: 'More than 1 cm is significant (Measurements ch. 13.2). Campbell: under 1 cm is usually tolerated after THA', flag: mm === null ? 'info' : mm > 10 ? 'out' : 'in',
      reading: mm === null ? 'Needs a calibrated film.' : mm > 10 ? 'More than 1 cm.' : 'Under 1 cm.', src: `${S.ll}; Campbell 2021, ch. 3`, link: { to: '/tools/hip-offset-lld', text: 'Offset and leg length calculator' } });
  }
  const off = (hd: { c: Pt } | null, p1: Pt | null, p2: Pt | null) => (hd && p1 && p2 ? perpDist(hd.c, p1, p2) : null);
  const fa = off(a, a1, a2), fb = off(b, b1, b2);
  if (a1 && a2) { const e = ext(a1, a2, 1.2); shapes.push({ k: 'line', a: e[0], b: e[1], tone: 'axis', dash: true }); }
  if (b1 && b2) { const e = ext(b1, b2, 1.2); shapes.push({ k: 'line', a: e[0], b: e[1], tone: 'axis', dash: true }); }
  if (a) shapes.push({ k: 'circle', c: a.c, r: a.r, tone: 'ref' });
  if (b) shapes.push({ k: 'circle', c: b.c, r: b.r, tone: 'ref' });
  if (fa !== null && fb !== null) {
    const ma = mmOf(fa, c), mb = mmOf(fb, c);
    rows.push({ label: 'Femoral offset, left and right of the image', value: ma === null || mb === null ? need : `${f1(ma)} mm and ${f1(mb)} mm (difference ${f1(Math.abs(ma - mb))} mm)`,
      normal: 'Compare with the other hip. Our working target is within 5 mm; this is our rule, not a printed limit', flag: ma === null || mb === null ? 'info' : Math.abs(ma - mb) <= 5 ? 'in' : 'out',
      reading: 'Femoral offset is the distance from the head centre to the femoral shaft axis. The femur must be turned in about 15 to 20° or the offset reads short.', src: 'Campbell 2021, ch. 3 (offset restoration); Hip & Knee Book', link: { to: '/tools/hip-offset-lld', text: 'Offset and leg length calculator' } });
  }
  return { rows, shapes };
}

/* ------------------------------------------------ TEMPLATING: TKA on a long film */
export function templateTka(t: Taps, c: Ctx): Result {
  const h = c3(t, 'hip'), K = one(t, 'knee'), A = one(t, 'ankle'), s1 = one(t, 'fs1'), s2 = one(t, 'fs2');
  const dm = one(t, 'dmed'), dl = one(t, 'dlat'), pm = one(t, 'pmed'), pl = one(t, 'plat');
  const rows: Row[] = []; const shapes: Shape[] = [];
  if (!h || !K || !A) return empty;
  shapes.push({ k: 'circle', c: h.c, r: h.r, tone: 'ref' }, { k: 'line', a: h.c, b: K, tone: 'axis', label: 'femoral mechanical axis' }, { k: 'line', a: K, b: A, tone: 'axis', label: 'tibial mechanical axis' });
  if (s1 && s2) {
    const a = angleLines(h.c, K, s1, s2);
    const [e1, e2] = ext(s1, s2, 0.6);
    shapes.push({ k: 'line', a: e1, b: e2, tone: 'axis', dash: true, label: 'shaft axis' });
    rows.push({ label: 'Distal femoral cut angle', value: `${f1(a)}°`, normal: '5 to 7° (Scott, Campbell); one other source shows 3 to 6°. Measure your patient', flag: inRange(a, 5, 7), reading: 'Set this on the distal femoral cutting guide. The cut is square to the mechanical axis.', src: S.tmpl });
  }
  const cutThrough = (q: Pt, axA: Pt, axB: Pt) => { const d = unit(sub(axB, axA)); const n = { x: -d.y, y: d.x }; return [{ x: q.x - n.x * 400, y: q.y - n.y * 400 }, { x: q.x + n.x * 400, y: q.y + n.y * 400 }] as [Pt, Pt]; };
  const femT = c.params.femCut, tibT = c.params.tibCut;
  if (dm && dl) {
    const axd = unit(sub(K, h.c));
    const far = dot(sub(dm, dl), axd) > 0 ? dm : dl; // the more distal condyle point
    const cutPt = c.mm && femT ? { x: far.x - axd.x * (femT / c.mm), y: far.y - axd.y * (femT / c.mm) } : null;
    if (cutPt) {
      const [p, q] = cutThrough(cutPt, h.c, K);
      shapes.push({ k: 'line', a: p, b: q, tone: 'cut', label: 'distal femoral cut' });
      const rm = Math.max(0, dot(sub(dm, cutPt), axd)) * c.mm!, rl = Math.max(0, dot(sub(dl, cutPt), axd)) * c.mm!;
      rows.push({ label: 'Distal femoral resection, medial and lateral', value: `${f1(rm)} mm and ${f1(rl)} mm`, normal: 'Equal to the implant thickness on the side with least wear', flag: 'info', reading: `Cut drawn ${femT} mm above the lowest condyle point, square to the mechanical axis. A varus knee shows less bone laterally, as on the Templating page.`, src: S.tmpl, link: { to: '/topic/templating-guide', text: 'Templating page' } });
    } else rows.push({ label: 'Distal femoral resection', value: c.mm ? 'Enter the distal femoral resection (mm)' : need, normal: 'Needs a calibrated film and your implant thickness', flag: 'info', reading: 'The tool does not guess your implant thickness: types in the box below.', src: S.tmpl });
    shapes.push({ k: 'dot', p: dm }, { k: 'dot', p: dl });
  }
  if (pm && pl) {
    const axd = unit(sub(A, K));
    const high = dot(sub(pm, pl), axd) < 0 ? pm : pl; // the higher (less worn) plateau point
    const cutPt = c.mm && tibT ? { x: high.x + axd.x * (tibT / c.mm), y: high.y + axd.y * (tibT / c.mm) } : null;
    if (cutPt) {
      const [p, q] = cutThrough(cutPt, K, A);
      shapes.push({ k: 'line', a: p, b: q, tone: 'cut', label: 'tibial cut' });
      const rm = Math.max(0, dot(sub(cutPt, pm), axd)) * c.mm!, rl = Math.max(0, dot(sub(cutPt, pl), axd)) * c.mm!;
      rows.push({ label: 'Tibial resection, medial and lateral', value: `${f1(rm)} mm and ${f1(rl)} mm`, normal: 'Set by your implant and technique', flag: 'info', reading: `Cut drawn ${tibT} mm below the higher plateau point, square to the tibial axis.`, src: S.tmpl });
    } else rows.push({ label: 'Tibial resection', value: c.mm ? 'Enter the tibial resection (mm)' : need, normal: 'Needs a calibrated film and your cut depth', flag: 'info', reading: 'Type the depth in the box below.', src: S.tmpl });
    shapes.push({ k: 'dot', p: pm }, { k: 'dot', p: pl });
  }
  const fw = t.fwidth, tw = t.twidth;
  if (fw?.length === 2) { const m = mmOf(dist(fw[0], fw[1]), c); shapes.push({ k: 'line', a: fw[0], b: fw[1], tone: 'ref', label: 'femur width' }); rows.push({ label: 'Distal femoral width (medial-lateral)', value: m === null ? need : `${f1(m)} mm`, normal: 'Compare with your implant’s size chart', flag: 'info', reading: 'A guide only. Implant size is confirmed in theatre.', src: S.tmpl }); }
  if (tw?.length === 2) { const m = mmOf(dist(tw[0], tw[1]), c); shapes.push({ k: 'line', a: tw[0], b: tw[1], tone: 'ref', label: 'tibia width' }); rows.push({ label: 'Tibial plateau width (medial-lateral)', value: m === null ? need : `${f1(m)} mm`, normal: 'Compare with your implant’s size chart', flag: 'info', reading: 'A guide only. Implant size is confirmed in theatre.', src: S.tmpl }); }
  return { rows, shapes };
}

/* ------------------------------------------------ TEMPLATING: THA on AP pelvis */
export function templateTha(t: Taps, c: Ctx): Result {
  const hd = c3(t, 'head'), cup = c3(t, 'cup'), ta = one(t, 'tear'), tb = one(t, 'tearO'), lt = one(t, 'lt');
  const cut = t.cut, s1 = one(t, 'sh1'), s2 = one(t, 'sh2');
  const rows: Row[] = []; const shapes: Shape[] = [];
  if (!ta || !tb) return empty;
  const lat0 = unit(sub(ta, tb));
  let up = { x: -lat0.y, y: lat0.x }; if (up.y > 0) up = { x: -up.x, y: -up.y };
  shapes.push({ k: 'line', a: ext(ta, tb, 0.3)[0], b: ext(ta, tb, 0.3)[1], tone: 'ref', label: 'interteardrop line' });
  const rel = (p: Pt) => ({ lat: dot(sub(p, ta), lat0), up: dot(sub(p, ta), up) });
  if (hd) shapes.push({ k: 'circle', c: hd.c, r: hd.r, tone: 'ref' });
  if (cup) {
    const d = mmOf(cup.r * 2, c); shapes.push({ k: 'circle', c: cup.c, r: cup.r, tone: 'cut' }, { k: 'dot', p: cup.c });
    rows.push({ label: 'Acetabular size (circle fit)', value: d === null ? need : `${f1(d)} mm outer diameter`, normal: 'Choose the nearest cup in your system that fits without losing the hard plate', flag: 'info', reading: 'The circle follows the three points you tapped. Brand sizes differ, so the tool does not name one.', src: S.tmpl, link: { to: '/topic/templating-guide', text: 'Templating page' } });
    const r = rel(cup.c); const lm = mmOf(r.lat, c), um = mmOf(r.up, c);
    rows.push({ label: 'Planned centre of rotation from the teardrop', value: lm === null || um === null ? need : `${f1(lm)} mm lateral, ${f1(um)} mm above the inferior teardrop`, normal: 'Compare with the other hip. Our working target is within 5 mm', flag: 'info', reading: 'Read the same two numbers for the healthy side to plan the centre.', src: S.tmpl });
    if (hd) {
      const h0 = rel(hd.c);
      const vm = mmOf(r.up - h0.up, c), hm = mmOf(r.lat - h0.lat, c);
      rows.push({ label: 'Cup centre against the present head centre', value: vm === null || hm === null ? need : `${f1(Math.abs(vm))} mm ${vm >= 0 ? 'higher' : 'lower'}, ${f1(Math.abs(hm))} mm ${hm >= 0 ? 'more lateral' : 'more medial'}`, normal: 'This is the length and offset the cup alone will change', flag: 'info', reading: 'A cup centre that moves lower lengthens the leg; one that moves medially reduces offset. The stem and neck make up the rest.', src: S.tmpl });
    }
  }
  if (cut?.length === 2 && lt && s1 && s2) {
    const ax = unit(sub(s1, s2)); // proximal
    const cm = mid(cut[0], cut[1]);
    const dd = dot(sub(cm, lt), ax); const mm = mmOf(dd, c);
    shapes.push({ k: 'line', a: cut[0], b: cut[1], tone: 'cut', label: 'neck cut' }, { k: 'dot', p: lt, label: 'LT' });
    rows.push({ label: 'Neck cut above the lesser trochanter', value: mm === null ? need : `${f1(mm)} mm along the shaft axis`, normal: 'Write the number down. In theatre measure the same distance from the top of the lesser trochanter', flag: 'info', reading: 'Measured along the shaft axis, from the lesser trochanter to the middle of the cut.', src: S.tmpl });
  }
  return { rows, shapes };
}

/* ------------------------------------------------ the list */
const circle = (id: string, label: string, hint: string): Step => ({ id, label, hint, taps: 3 });
export const PROTOCOLS: Protocol[] = [
  {
    id: 'knee-alignment', area: 'knee', title: 'Knee alignment (long-leg standing)', sub: 'HKA, MAD, mLDFA, MPTA, JLCA and the valgus cut angle',
    view: 'Standing AP of the whole limb, kneecap forward, feet about 15° apart.', figure: { src: 'figures/measure-17-16-ldfa-mpta.webp', caption: 'Where to measure on a long leg film. LDFA: outer side of the femur. MPTA: inner side of the tibia. JLCA: between the two joint lines.', credit: MEASURE_FIG('17.16', '698') }, example: 'Example numbers: mLDFA 88° and MPTA 87° are both inside 85 to 90°. If the knee centre lies 15 mm outside the hip-ankle line the limb is varus and the MAD is 15 mm, over the 1 cm line.', compute: kneeAlignment,
    links: [{ to: '/tools/cpak', text: 'CPAK calculator' }, { to: '/topic/tka-bone-cuts-alignment', text: 'Why each cut' }],
    steps: [
      circle('hip', 'Femoral head', 'Tap three points on the outline of the head. The tool fits the circle and finds the centre.'),
      { id: 'knee', label: 'Knee centre', hint: 'Centre of the tibial spines (or the femoral notch).' },
      { id: 'ankle', label: 'Ankle centre', hint: 'Middle of the tibial plafond, level with the talus.' },
      { id: 'fmed', label: 'Medial femoral condyle', hint: 'Lowest point of the MEDIAL femoral condyle.' },
      { id: 'flat', label: 'Lateral femoral condyle', hint: 'Lowest point of the LATERAL femoral condyle.' },
      { id: 'tmed', label: 'Medial tibial plateau', hint: 'A point on the MEDIAL tibial plateau surface.' },
      { id: 'tlat', label: 'Lateral tibial plateau', hint: 'A point on the LATERAL tibial plateau surface.' },
      { id: 'fs1', label: 'Femoral shaft, upper (optional)', hint: 'Middle of the femoral shaft, high on the shaft.', optional: true },
      { id: 'fs2', label: 'Femoral shaft, lower (optional)', hint: 'Middle of the femoral shaft, about 10 cm above the knee.', optional: true }
    ]
  },
  {
    id: 'tibial-slope', area: 'knee', title: 'Posterior tibial slope (lateral)', sub: 'Slope from the shaft axis and the plateau line',
    view: 'True lateral of the knee with a long enough tibial shaft.', figure: { src: 'figures/measure-13-9-tibial-slope.webp', caption: 'Posterior tibial slope: shaft axis (a) and plateau line (b).', credit: MEASURE_FIG('13.9', '534') }, example: 'Example numbers: the plateau line runs 6° down towards the back, measured from the line square to the shaft axis. Read 6°, which is the usual 5 to 6°.', compute: (t) => tibialSlope(t),
    links: [{ to: '/topic/tka-bone-cuts-alignment', text: 'Why each cut' }],
    steps: [
      { id: 'ax1', label: 'Tibial shaft, upper', hint: 'Middle of the tibial shaft about 5 to 10 cm below the plateau.' },
      { id: 'ax2', label: 'Tibial shaft, lower', hint: 'Middle of the tibial shaft further down, about 10 cm above the ankle.' },
      { id: 'ant', label: 'Plateau, front', hint: 'Front edge of the medial tibial plateau.' },
      { id: 'post', label: 'Plateau, back', hint: 'Back edge of the same plateau.' }
    ]
  },
  {
    id: 'patellar-height', area: 'knee', title: 'Patellar height (lateral)', sub: 'Insall-Salvati, Caton-Deschamps, Blackburne-Peel',
    view: 'Lateral with the knee in about 30° of flexion.', figure: { src: 'figures/measure-14-patellar-height.webp', caption: 'Insall-Salvati: tendon (B) ÷ patella (A). Caton-Deschamps: joint surface to front corner of tibia (B) ÷ joint surface (A). Blackburne-Peel: height above the plateau line (A) ÷ joint surface (B).', credit: MEASURE_FIG('14.23', '579') }, example: 'Example numbers: tendon 48 mm, patella 40 mm: Insall-Salvati 1.2, the top of normal. Tendon 60 mm and patella 40 mm: 1.5, patella alta.', compute: (t) => patellarHeight(t),
    links: [{ to: '/tools/insall-salvati', text: 'Patellar height calculator' }],
    steps: [
      { id: 'ptop', label: 'Patella, upper end', hint: 'Upper pole, the top tip of the patella.' },
      { id: 'pbot', label: 'Patella, lower end', hint: 'Lower pole, at the start of the patellar tendon.' },
      { id: 'asup', label: 'Joint surface, upper end', hint: 'Top of the articular surface of the patella.' },
      { id: 'ainf', label: 'Joint surface, lower end', hint: 'Bottom of the articular surface of the patella.' },
      { id: 'tub', label: 'Tibial tubercle', hint: 'Where the patellar tendon inserts, at the tubercle notch.' },
      { id: 'tang', label: 'Front corner of the tibia', hint: 'The anterosuperior corner of the tibial plateau.' },
      { id: 'tpl', label: 'Back of the plateau', hint: 'Back edge of the medial tibial plateau (gives the plateau line).' }
    ]
  },
  {
    id: 'patellar-tilt', area: 'knee', title: 'Patellar tilt (skyline)', sub: 'Angle to the line across the front of the condyles',
    view: 'Axial (skyline) view of the knee.', example: 'Example numbers: the patella line leaves the condyle line by 3°: within 2 ± 2° (up to 5°). At 8° it is abnormal.', compute: (t) => patellarTilt(t),
    links: [{ to: '/topic/knee-xray-guide', text: 'Knee X-ray guide' }],
    steps: [
      { id: 'pat', label: 'Patella, widest line', hint: 'Tap the outer edge of the patella on each side.', taps: 2 },
      { id: 'ref', label: 'Front of the condyles', hint: 'Tap the front summit of each femoral condyle.', taps: 2 }
    ]
  },
  {
    id: 'hip-coverage', area: 'hip', title: 'Hip coverage (AP pelvis, one hip)', sub: 'Centre-edge, Tonnis and Sharp angles',
    view: 'AP pelvis, legs turned in 15 to 20°, pelvis symmetric.', figure: { src: 'figures/measure-12-7-ce-angle.webp', caption: 'The centre-edge angle. One line goes straight up from the centre of the head, the other to the edge of the roof. If the dense roof ends before the bone does, use the end of the dense roof (right).', credit: MEASURE_FIG('12.7', '471') }, example: 'Example numbers: centre-edge 32° (normal cover), Tonnis 5° (normal), Sharp 36° (normal). Centre-edge 17° with Tonnis 14° points to dysplasia.', compute: (t) => hipCoverage(t),
    links: [{ to: '/topic/hip-xray-guide', text: 'Hip X-ray guide' }],
    steps: [
      circle('head', 'Head of the hip to measure', 'Tap three points on the outline of the femoral head.'),
      circle('other', 'Head of the other hip', 'Same, for the other side. This gives the horizontal C-C line.'),
      { id: 'E', label: 'Lateral edge of the roof (E)', hint: 'Outer end of the dense roof (sourcil) of the acetabulum.' },
      { id: 'T', label: 'Inner end of the roof (T)', hint: 'Inner end of the weight-bearing roof, where the sourcil ends medially.' },
      { id: 'tear', label: 'Teardrop, this side', hint: 'Lowest point of the teardrop on this side.' },
      { id: 'tearO', label: 'Teardrop, other side', hint: 'Lowest point of the teardrop on the other side.' }
    ]
  },
  {
    id: 'neck-shaft', area: 'hip', title: 'Neck-shaft angle (AP)', sub: 'Femoral head, neck and shaft axes',
    view: 'AP with the leg turned in 20° so the neck is seen full length.', figure: { src: 'figures/measure-12-35-neck-shaft.webp', caption: 'The neck-shaft angle.', credit: MEASURE_FIG('12.35', '503') }, example: 'Example numbers: 128° is normal (125 to 135°). 118° is coxa vara; 145° is coxa valga. Read it with the leg turned in 20°, or the neck looks shorter and the angle changes.', compute: (t) => neckShaft(t),
    links: [{ to: '/topic/hip-xray-guide', text: 'Hip X-ray guide' }],
    steps: [
      circle('head', 'Femoral head', 'Tap three points on the outline of the head.'),
      { id: 'neck', label: 'Neck, upper and lower edge', hint: 'Tap where the head circle meets the upper and lower edge of the neck.', taps: 2 },
      { id: 'sh1', label: 'Shaft, upper', hint: 'Middle of the shaft just below the lesser trochanter.' },
      { id: 'sh2', label: 'Shaft, lower', hint: 'Middle of the shaft further down, as far as the film shows.' }
    ]
  },
  {
    id: 'lld-offset', area: 'hip', title: 'Leg length and offset (AP pelvis)', sub: 'Interteardrop line to lesser trochanter, femoral offset',
    view: 'AP pelvis with both upper femurs, legs turned in 15 to 20°.', example: 'Example numbers: lesser trochanter 48 mm below the teardrop line on one side and 36 mm on the other: that leg is 12 mm short. Femoral offset 44 mm on the good side and 38 mm on the operated side: 6 mm lost.', compute: legLengthOffset,
    links: [{ to: '/tools/hip-offset-lld', text: 'Offset and leg length calculator' }],
    steps: [
      { id: 'tearA', label: 'Teardrop, left of the image', hint: 'Lowest point of the teardrop.' },
      { id: 'tearB', label: 'Teardrop, right of the image', hint: 'Lowest point of the teardrop.' },
      { id: 'ltA', label: 'Lesser trochanter, left of the image', hint: 'Tip of the lesser trochanter.' },
      { id: 'ltB', label: 'Lesser trochanter, right of the image', hint: 'Tip of the lesser trochanter.' },
      circle('headA', 'Head, left of the image', 'Three points on the head outline.'),
      circle('headB', 'Head, right of the image', 'Three points on the head outline.'),
      { id: 'shA1', label: 'Shaft, left, upper', hint: 'Middle of the shaft just below the lesser trochanter.', optional: true },
      { id: 'shA2', label: 'Shaft, left, lower', hint: 'Middle of the shaft lower down.', optional: true },
      { id: 'shB1', label: 'Shaft, right, upper', hint: 'Middle of the shaft just below the lesser trochanter.', optional: true },
      { id: 'shB2', label: 'Shaft, right, lower', hint: 'Middle of the shaft lower down.', optional: true }
    ]
  },
  {
    id: 'template-tka', area: 'knee', title: 'Templating: TKA cuts', sub: 'Cut angle, cut levels and bone width on a long film',
    view: 'Standing long film, kneecap forward, with a marker at the level of the bone.', figure: { src: 'figures/scott-2-13-mechanical-anatomic-axis.webp', caption: 'The angle between the shaft and the mechanical axis. Usually 5 to 7 degrees.', credit: SCOTT_FIG('2.13') }, example: 'Example numbers: cut angle 6°. Implant thickness 9 mm, lowest condyle point lateral: the cut lies 9 mm above it, and the medial side loses a few millimetres less in a varus knee.', compute: templateTka,
    params: [{ id: 'femCut', label: 'Distal femoral resection', unit: 'mm', hint: 'Your implant thickness on the less worn side.' }, { id: 'tibCut', label: 'Tibial resection', unit: 'mm', hint: 'Depth below the less worn plateau.' }],
    links: [{ to: '/topic/templating-guide', text: 'Templating page' }, { to: '/topic/tka-bone-cuts-alignment', text: 'Why each cut' }],
    steps: [
      circle('hip', 'Femoral head', 'Three points on the outline of the head.'),
      { id: 'knee', label: 'Knee centre', hint: 'Centre of the tibial spines.' },
      { id: 'ankle', label: 'Ankle centre', hint: 'Middle of the tibial plafond.' },
      { id: 'fs1', label: 'Femoral shaft, upper', hint: 'Middle of the shaft, high on the shaft.' },
      { id: 'fs2', label: 'Femoral shaft, lower', hint: 'Middle of the shaft, about 10 cm above the knee.' },
      { id: 'dmed', label: 'Lowest medial condyle point', hint: 'Lowest point of the MEDIAL femoral condyle.' },
      { id: 'dlat', label: 'Lowest lateral condyle point', hint: 'Lowest point of the LATERAL femoral condyle.' },
      { id: 'pmed', label: 'Medial tibial plateau', hint: 'A point on the MEDIAL plateau surface.' },
      { id: 'plat', label: 'Lateral tibial plateau', hint: 'A point on the LATERAL plateau surface.' },
      { id: 'fwidth', label: 'Femur width (optional)', hint: 'Widest points of the distal femur, medial then lateral.', taps: 2, optional: true },
      { id: 'twidth', label: 'Tibia width (optional)', hint: 'Widest points of the tibial plateau, medial then lateral.', taps: 2, optional: true }
    ]
  },
  {
    id: 'template-tha', area: 'hip', title: 'Templating: THA cup and neck cut', sub: 'Cup circle, centre of rotation, neck cut level',
    view: 'AP pelvis, legs turned in 15 to 20°, with a marker at the level of the bone.', figure: { src: 'figures/hkb-tha-template-centres.webp', caption: 'Line up the two centres on the plan. Where they do not meet shows how much length and offset the operation will change.', credit: HKB_FIG('https://hipandkneebook.com/hip-xrays/2017/3/13/templating-tha', 'Hip X-rays, Templating THA') }, example: 'Example numbers: cup centre 40 mm lateral and 20 mm above the teardrop. The present head centre is 12 mm higher than the new cup centre: the cup alone shortens the leg by 12 mm, and the stem and neck make that up.', compute: templateTha,
    links: [{ to: '/topic/templating-guide', text: 'Templating page' }, { to: '/tools/hip-offset-lld', text: 'Offset and leg length calculator' }],
    steps: [
      { id: 'tear', label: 'Teardrop, operated side', hint: 'Lowest point of the teardrop.' },
      { id: 'tearO', label: 'Teardrop, other side', hint: 'Lowest point of the teardrop.' },
      circle('head', 'Present femoral head', 'Three points on the head outline.'),
      circle('cup', 'Planned cup outline', 'Three points where the outer edge of the cup will lie: roof, inner wall at the teardrop, lower rim.'),
      { id: 'lt', label: 'Lesser trochanter', hint: 'Tip of the lesser trochanter.' },
      { id: 'sh1', label: 'Shaft, upper', hint: 'Middle of the shaft just below the lesser trochanter.' },
      { id: 'sh2', label: 'Shaft, lower', hint: 'Middle of the shaft lower down.' },
      { id: 'cut', label: 'Neck cut line', hint: 'Tap both ends of the planned neck cut.', taps: 2 }
    ]
  }
];
export const PROTOCOL_MAP: Record<string, Protocol> = Object.fromEntries(PROTOCOLS.map((p) => [p.id, p]));
export const totalTaps = (p: Protocol) => p.steps.reduce((n, s) => n + (s.taps ?? 1), 0);
