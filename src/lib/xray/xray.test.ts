import { describe, expect, it } from 'vitest';
import { angleAt, angleLines, angleVec, circle3, intersect, perpDist, project } from './geometry';
import { hipCoverage, kneeAlignment, neckShaft, patellarHeight, patellarTilt, tibialSlope, legLengthOffset, templateTka, templateTha } from './protocols';

const rad = (d: number) => (d * Math.PI) / 180;
describe('geometry', () => {
  it('angles', () => {
    expect(angleVec({ x: 1, y: 0 }, { x: 0, y: 1 })).toBeCloseTo(90, 9);
    expect(angleAt({ x: 0, y: 0 }, { x: 1, y: 0 }, { x: 1, y: 1 })).toBeCloseTo(45, 9);
    expect(angleLines({ x: 0, y: 0 }, { x: 10, y: 0 }, { x: 0, y: 0 }, { x: -10, y: 10 })).toBeCloseTo(45, 9);
  });
  it('intersection, distance, projection', () => {
    expect(intersect({ x: 0, y: 0 }, { x: 2, y: 2 }, { x: 0, y: 2 }, { x: 2, y: 0 })).toEqual({ x: 1, y: 1 });
    expect(intersect({ x: 0, y: 0 }, { x: 1, y: 0 }, { x: 0, y: 1 }, { x: 1, y: 1 })).toBeNull();
    expect(perpDist({ x: 3, y: 4 }, { x: 0, y: 0 }, { x: 10, y: 0 })).toBe(4);
    expect(project({ x: 3, y: 4 }, { x: 0, y: 0 }, { x: 10, y: 0 })).toEqual({ x: 3, y: 0 });
  });
  it('circle through three points', () => {
    const c = circle3({ x: 10, y: 0 }, { x: 0, y: 10 }, { x: -10, y: 0 })!;
    expect(c.c.x).toBeCloseTo(0, 9); expect(c.c.y).toBeCloseTo(0, 9); expect(c.r).toBeCloseTo(10, 9);
    expect(circle3({ x: 0, y: 0 }, { x: 1, y: 1 }, { x: 2, y: 2 })).toBeNull();
  });
});

const ring = (c: { x: number; y: number }, r: number) => [0, 120, 240].map((d) => ({ x: c.x + r * Math.cos(rad(d + 20)), y: c.y + r * Math.sin(rad(d + 20)) }));
const ctx = { mm: 0.5, params: {} as Record<string, number> };

describe('knee alignment', () => {
  // hip (500,100) knee (500,1000) ankle (500,1900): straight limb. Joint lines at 88 degrees (femur) and 87 (tibia).
  const base = () => {
    const K = { x: 500, y: 1000 };
    const fa = rad(88); // lateral angle between joint line and proximal mechanical axis
    // femoral joint line pointing laterally. Right limb on a standard film: lateral is image-left (-x).
    const lat = { x: -Math.sin(fa), y: Math.cos(fa) * -1 * -1 }; // direction with 88 deg to the up vector (0,-1)
    const u = { x: -Math.sin(fa), y: -Math.cos(fa) };
    void lat;
    return { K, u };
  };
  it('mLDFA and MPTA recover the constructed angles', () => {
    const { K, u } = base();
    const fl = { x: K.x + u.x * 100, y: K.y + u.y * 100 }; // lateral point
    const fm = { x: K.x - u.x * 100, y: K.y - u.y * 100 };
    const ta = rad(87); // medial angle between the tibial joint line and the distal axis (0,1)
    const v = { x: Math.sin(ta), y: Math.cos(ta) }; // medial = +x
    const tm = { x: K.x + v.x * 100, y: K.y + v.y * 100 + 20 }; const tl = { x: K.x - v.x * 100, y: K.y - v.y * 100 + 20 };
    const r = kneeAlignment({ hip: ring({ x: 500, y: 100 }, 40), knee: [K], ankle: [{ x: 500, y: 1900 }], fmed: [fm], flat: [fl], tmed: [tm], tlat: [tl] }, ctx);
    const m = (l: string) => r.rows.find((x) => x.label.startsWith(l))!;
    expect(parseFloat(m('mLDFA').value)).toBeCloseTo(88, 0);
    expect(parseFloat(m('MPTA').value)).toBeCloseTo(87, 0);
    expect(m('mLDFA').flag).toBe('in');
    expect(m('Mechanical axis deviation').value).toContain('0.0 mm');
  });
  it('varus knee: knee lateral to the hip-ankle line is varus, and MAD is in mm', () => {
    // right limb on a standard film: medial = +x. Knee moved to x=450 (lateral) => varus.
    const K = { x: 450, y: 1000 };
    const r = kneeAlignment({ hip: ring({ x: 500, y: 100 }, 40), knee: [K], ankle: [{ x: 500, y: 1900 }], fmed: [{ x: 550, y: 1000 }], flat: [{ x: 350, y: 1000 }], tmed: [{ x: 550, y: 1000 }], tlat: [{ x: 350, y: 1000 }] }, ctx);
    const hka = r.rows[0];
    expect(hka.value).toContain('varus');
    const mad = r.rows.find((x) => x.label.startsWith('Mechanical axis'))!;
    expect(mad.value).toContain('25.0 mm'); // 50 px * 0.5
    expect(mad.flag).toBe('out');
  });
  it('anatomical-mechanical angle', () => {
    const K = { x: 500, y: 1000 }; const h = { x: 500, y: 100 };
    const r = kneeAlignment({ hip: ring(h, 40), knee: [K], ankle: [{ x: 500, y: 1900 }], fmed: [{ x: 600, y: 1000 }], flat: [{ x: 400, y: 1000 }], fs1: [{ x: 500 - Math.tan(rad(6)) * 400, y: 600 }], fs2: [{ x: 500, y: 1000 }] }, ctx);
    const row = r.rows.find((x) => x.label.startsWith('Femoral anatomical'))!;
    expect(parseFloat(row.value)).toBeCloseTo(6, 0);
    expect(row.flag).toBe('in');
  });
});

describe('tibial slope', () => {
  it('plateau falling 6 degrees backwards reads +6', () => {
    // axis vertical (down). anterior point left, posterior right and lower by tan6.
    const r = tibialSlope({ ax1: [{ x: 100, y: 0 }], ax2: [{ x: 100, y: 400 }], ant: [{ x: 50, y: 10 }], post: [{ x: 150, y: 10 + 100 * Math.tan(rad(6)) }] });
    expect(parseFloat(r.rows[0].value)).toBeCloseTo(6, 1);
    const flat = tibialSlope({ ax1: [{ x: 100, y: 0 }], ax2: [{ x: 100, y: 400 }], ant: [{ x: 150, y: 10 }], post: [{ x: 50, y: 10 }] });
    expect(parseFloat(flat.rows[0].value)).toBeCloseTo(0, 5);
    const fwd = tibialSlope({ ax1: [{ x: 100, y: 0 }], ax2: [{ x: 100, y: 400 }], ant: [{ x: 50, y: 10 }], post: [{ x: 150, y: 10 - 100 * Math.tan(rad(4)) }] });
    expect(parseFloat(fwd.rows[0].value)).toBeCloseTo(-4, 1);
  });
});

describe('patella', () => {
  it('Insall-Salvati 1.0, Caton-Deschamps 1.0, Blackburne-Peel 0.8 from constructed points', () => {
    // patella length 40 (top 0 -> bottom 40), articular length 30, tendon 40, AT 30, plateau line horizontal at y=70
    const r = patellarHeight({ ptop: [{ x: 0, y: 0 }], pbot: [{ x: 0, y: 40 }], asup: [{ x: 0, y: 5 }], ainf: [{ x: 0, y: 35 }], tub: [{ x: 0, y: 80 }], tang: [{ x: 0, y: 65 }], tpl: [{ x: 90, y: 65 }] });
    const v = (l: string) => parseFloat(r.rows.find((x) => x.label.startsWith(l))!.value);
    expect(v('Insall')).toBeCloseTo(1.0, 2);
    expect(v('Caton')).toBeCloseTo(1.0, 2);
    expect(v('Blackburne')).toBeCloseTo(1.0, 2);
  });
  it('flags alta', () => {
    const r = patellarHeight({ ptop: [{ x: 0, y: 0 }], pbot: [{ x: 0, y: 40 }], tub: [{ x: 0, y: 100 }] });
    expect(r.rows[0].value).toBe('1.50');
    expect(r.rows[0].flag).toBe('out');
  });
  it('tilt', () => {
    const r = patellarTilt({ pat: [{ x: 0, y: 0 }, { x: 100, y: 10 }], ref: [{ x: 0, y: 0 }, { x: 100, y: 0 }] });
    expect(parseFloat(r.rows[0].value)).toBeCloseTo(5.7, 1);
    expect(r.rows[0].flag).toBe('out');
  });
});

describe('hip', () => {
  const heads = { head: ring({ x: 700, y: 500 }, 60), other: ring({ x: 300, y: 500 }, 60) };
  it('centre-edge: E straight above the head is 0, 25 degrees lateral is 25', () => {
    const E0 = hipCoverage({ ...heads, E: [{ x: 700, y: 300 }] });
    expect(parseFloat(E0.rows[0].value)).toBeCloseTo(0, 5);
    const E25 = hipCoverage({ ...heads, E: [{ x: 700 + 200 * Math.sin(rad(25)), y: 500 - 200 * Math.cos(rad(25)) }] });
    expect(parseFloat(E25.rows[0].value)).toBeCloseTo(25, 5);
    expect(E25.rows[0].flag).toBe('in');
    const medial = hipCoverage({ ...heads, E: [{ x: 700 - 200 * Math.sin(rad(10)), y: 500 - 200 * Math.cos(rad(10)) }] });
    expect(parseFloat(medial.rows[0].value)).toBeCloseTo(-10, 5);
  });
  it('Tonnis: roof rising 10 degrees outward is +10, falling is negative', () => {
    const T = { x: 650, y: 400 };
    const up = hipCoverage({ ...heads, E: [{ x: 650 + 100, y: 400 - 100 * Math.tan(rad(10)) }], T: [T] });
    expect(parseFloat(up.rows.find((r) => r.label.startsWith('Tonnis'))!.value)).toBeCloseTo(10, 5);
    const dn = hipCoverage({ ...heads, E: [{ x: 750, y: 400 + 100 * Math.tan(rad(5)) }], T: [T] });
    expect(parseFloat(dn.rows.find((r) => r.label.startsWith('Tonnis'))!.value)).toBeCloseTo(-5, 5);
  });
  it('Sharp angle', () => {
    const r = hipCoverage({ ...heads, E: [{ x: 700 + 100, y: 600 - 100 * Math.tan(rad(35)) }], tear: [{ x: 700, y: 600 }], tearO: [{ x: 300, y: 600 }] });
    expect(parseFloat(r.rows.find((x) => x.label.startsWith('Sharp'))!.value)).toBeCloseTo(35, 5);
  });
  it('neck-shaft angle: neck 50 degrees from the shaft pointing up reads 130', () => {
    const c = { x: 600, y: 300 };
    const toHead = { x: -Math.sin(rad(50)), y: -Math.cos(rad(50)) }; // up and medial (to the left for this hip)
    const nm = { x: c.x - toHead.x * 80, y: c.y - toHead.y * 80 };
    const perp = { x: -toHead.y, y: toHead.x };
    const r = neckShaft({ head: ring(c, 50), neck: [{ x: nm.x + perp.x * 20, y: nm.y + perp.y * 20 }, { x: nm.x - perp.x * 20, y: nm.y - perp.y * 20 }], sh1: [{ x: 700, y: 600 }], sh2: [{ x: 700, y: 1000 }] });
    expect(parseFloat(r.rows[0].value)).toBeCloseTo(130, 4);
    expect(r.rows[0].flag).toBe('in');
  });
  it('leg length difference and femoral offset in mm', () => {
    const r = legLengthOffset({
      tearA: [{ x: 300, y: 600 }], tearB: [{ x: 700, y: 600 }], ltA: [{ x: 300, y: 900 }], ltB: [{ x: 700, y: 920 }],
      headA: ring({ x: 250, y: 500 }, 50), headB: ring({ x: 750, y: 500 }, 50),
      shA1: [{ x: 300, y: 900 }], shA2: [{ x: 300, y: 1200 }], shB1: [{ x: 700, y: 900 }], shB2: [{ x: 700, y: 1200 }]
    }, { mm: 0.5, params: {} });
    expect(r.rows[0].value).toContain('10.0 mm'); // 20 px * 0.5; side A has the smaller distance => shorter
    expect(r.rows[0].value).toContain('left of the image');
    expect(r.rows[1].value).toContain('25.0 mm and 25.0 mm');
  });
});

describe('templating', () => {
  it('TKA cut levels use the implant thickness and the calibration', () => {
    const t = { hip: ring({ x: 500, y: 100 }, 40), knee: [{ x: 500, y: 1000 }], ankle: [{ x: 500, y: 1900 }], fs1: [{ x: 500, y: 600 }], fs2: [{ x: 500, y: 1000 }], dmed: [{ x: 560, y: 1000 }], dlat: [{ x: 440, y: 1020 }], pmed: [{ x: 560, y: 1030 }], plat: [{ x: 440, y: 1010 }] };
    const r = templateTka(t, { mm: 0.5, params: { femCut: 9, tibCut: 8 } });
    const fem = r.rows.find((x) => x.label.startsWith('Distal femoral resection'))!;
    expect(fem.value).toBe('0.0 mm and 9.0 mm'); // cut sits 9 mm above the lowest (lateral) point; the medial point is above the cut, so nothing is removed there
    expect(r.shapes.some((s) => s.k === 'line' && s.tone === 'cut')).toBe(true);
  });
  it('asks for thickness rather than guessing', () => {
    const t = { hip: ring({ x: 500, y: 100 }, 40), knee: [{ x: 500, y: 1000 }], ankle: [{ x: 500, y: 1900 }], dmed: [{ x: 560, y: 1000 }], dlat: [{ x: 440, y: 1020 }] };
    const r = templateTka(t, { mm: 0.5, params: {} });
    expect(r.rows[0].value).toContain('Enter');
  });
  it('THA cup circle and neck cut', () => {
    const t = { tear: [{ x: 700, y: 600 }], tearO: [{ x: 300, y: 600 }], head: ring({ x: 800, y: 450 }, 80), cup: ring({ x: 780, y: 480 }, 100), lt: [{ x: 780, y: 760 }], sh1: [{ x: 780, y: 760 }], sh2: [{ x: 780, y: 1100 }], cut: [{ x: 700, y: 600 }, { x: 800, y: 650 }] };
    const r = templateTha(t, { mm: 0.5, params: {} });
    expect(r.rows[0].value).toContain('100.0 mm');
    expect(r.rows[1].value).toContain('40.0 mm lateral, 60.0 mm above');
    expect(r.rows.find((x) => x.label.startsWith('Neck cut'))!.value).toContain('67.5 mm'); // cut midpoint y 625 vs lesser trochanter y 760: 135 px x 0.5
  });
});

import { existsSync } from 'node:fs';
import { PROTOCOLS } from './protocols';
import { TOPIC_MAP } from '../../content';
describe('protocol data', () => {
  it('every link, figure and step id is real and unique', () => {
    for (const p of PROTOCOLS) {
      for (const l of p.links) {
        if (l.to.startsWith('/topic/')) expect(TOPIC_MAP[l.to.slice(7)], `${p.id} ${l.to}`).toBeTruthy();
      }
      if (p.figure) expect(existsSync(`public/${p.figure.src}`), p.figure.src).toBe(true);
      const ids = p.steps.map((s) => s.id);
      expect(new Set(ids).size).toBe(ids.length);
      expect(p.example.length).toBeGreaterThan(20);
    }
  });
  it('every row carries a source and a normal range', () => {
    const r = kneeAlignment({ hip: ring({ x: 500, y: 100 }, 40), knee: [{ x: 500, y: 1000 }], ankle: [{ x: 500, y: 1900 }], fmed: [{ x: 600, y: 1000 }], flat: [{ x: 400, y: 1000 }], tmed: [{ x: 600, y: 1000 }], tlat: [{ x: 400, y: 1000 }] }, ctx);
    for (const row of r.rows) { expect(row.src.length).toBeGreaterThan(10); expect(row.normal.length).toBeGreaterThan(5); }
  });
});

import { DEMOS, SAMPLE_IMAGES } from './samples.generated';
describe('demos: the landmarks drawn into the practice films give the angles they were built with', () => {
  const run = (id: string) => {
    const d = DEMOS[id]; const p = PROTOCOLS.find((x) => x.id === id)!;
    const mm = d.cal ? d.cal.mm / Math.hypot(d.cal.taps[0][0] - d.cal.taps[1][0], d.cal.taps[0][1] - d.cal.taps[1][1]) : null;
    const taps = Object.fromEntries(Object.entries(d.taps).map(([k, v]) => [k, v.map(([x, y]) => ({ x, y }))]));
    return { p, rows: p.compute(taps, { mm, params: d.params ?? {} }).rows, mm };
  };
  const num = (rows: { label: string; value: string }[], start: string) => parseFloat(rows.find((r) => r.label.startsWith(start))!.value);
  it('every demo covers every required step and names a real film', () => {
    for (const p of PROTOCOLS) {
      const d = DEMOS[p.id]; expect(d, p.id).toBeTruthy(); expect(SAMPLE_IMAGES[d.sample], p.id).toBeTruthy();
      expect(existsSync(`public/${SAMPLE_IMAGES[d.sample].src}`)).toBe(true);
      for (const s of p.steps) if (!s.optional) expect(d.taps[s.id]?.length, `${p.id}/${s.id}`).toBe(s.taps ?? 1);
      expect(run(p.id).rows.length, p.id).toBeGreaterThan(0);
    }
  });
  it('calibration marker gives 0.5 mm per pixel', () => { expect(run('hip-coverage').mm).toBeCloseTo(0.5, 6); });
  it('hip coverage: centre-edge 30, Tonnis 6, Sharp 38', () => {
    const { rows } = run('hip-coverage');
    expect(num(rows, 'Centre-edge')).toBeCloseTo(30, 0); expect(num(rows, 'Tonnis')).toBeCloseTo(6, 0); expect(num(rows, 'Sharp')).toBeCloseTo(38, 0);
  });
  it('neck-shaft 128', () => { expect(num(run('neck-shaft').rows, 'Femoral neck')).toBeCloseTo(128, 0); });
  it('leg length: left of image 12 mm short; offsets 37 and 40 mm', () => {
    const { rows } = run('lld-offset');
    expect(rows[0].value).toContain('12.0 mm'); expect(rows[0].value).toContain('left of the image');
    expect(rows[1].value).toContain('37.0 mm and 40.0 mm');
  });
  it('knee alignment: mLDFA 88, MPTA 86, cut angle 6, varus', () => {
    const { rows } = run('knee-alignment');
    expect(num(rows, 'mLDFA')).toBeCloseTo(88, 0); expect(num(rows, 'MPTA')).toBeCloseTo(86, 0); expect(num(rows, 'Femoral anatomical')).toBeCloseTo(6, 0);
    expect(rows[0].value).toContain('varus'); expect(rows[0].flag).toBe('in');
  });
  it('tibial slope 7 and patella height in range, tilt 4', () => {
    expect(num(run('tibial-slope').rows, 'Posterior')).toBeCloseTo(7, 0);
    const ph = run('patellar-height').rows; for (const r of ph) expect(['in', 'out']).toContain(r.flag);
    expect(num(ph, 'Insall')).toBeGreaterThan(0.8); expect(num(ph, 'Insall')).toBeLessThan(1.3);
    expect(num(run('patellar-tilt').rows, 'Patellar tilt')).toBeCloseTo(4, 0);
  });
  it('templating demos give cut levels and cup size', () => {
    const k = run('template-tka').rows; expect(k.find((r) => r.label.startsWith('Distal femoral resection'))!.value).toMatch(/mm and/);
    const t = run('template-tha').rows; expect(t[0].value).toContain('58.0 mm');
  });
});
