/**
 * Sports medicine calculators. Filed under the Sports medicine area of the Tools page.
 * Every cut-off here is a number printed in an opened book; where books give different
 * numbers all are shown and none is called the standard.
 */
import type { Calculator, CalcResult, Values, Field } from './calculators';

const rd1 = (n: number) => Math.round(n * 10) / 10;
const num = (id: string, label: string, unit: string, help?: string): Field => ({ id, kind: 'number', label, unit, step: 0.5, help });

const TESTS: { key: string; name: string }[] = [
  { key: 'str', name: 'Quadriceps strength' },
  { key: 'hop', name: 'Single-leg hop' },
  { key: 'xhop', name: 'Crossover hop' },
  { key: 'oth', name: 'Other test' }
];

export function limbSymmetry(v: Values): CalcResult | null {
  const rows: { name: string; lsi: number }[] = [];
  let partial = false;
  for (const t of TESTS) {
    const inj = v[`${t.key}I`], good = v[`${t.key}U`];
    const hasI = inj !== undefined && !Number.isNaN(inj), hasU = good !== undefined && !Number.isNaN(good);
    if (hasI && hasU) {
      if ((good as number) <= 0) return null;
      rows.push({ name: t.name, lsi: rd1(((inj as number) / (good as number)) * 100) });
    } else if (hasI || hasU) partial = true;
  }
  if (!rows.length) return null;
  const low = rows.reduce((a, b) => (b.lsi < a.lsi ? b : a));
  const all85 = rows.every((r) => r.lsi >= 85);
  const lines = rows.map((r) => `${r.name}: ${r.lsi}% of the other side (deficit ${rd1(100 - r.lsi)}%)${r.lsi >= 85 ? '' : ' is below 85%'}.`);
  lines.push('Printed targets, none a standard: 85% of the other side for strength and for the single-leg hop (DeLee ch. 100 and 101); more than 80% strength and a hop deficit under 15% (DeLee ch. 96, meniscus); 70% to 100% for strength and motion in general (DeLee ch. 13, expert opinion).');
  lines.push('DeLee ch. 98 states that no standard or objective return-to-sport criteria exist after ACL reconstruction, and that hops tested when rested can look normal: 68% were abnormal when fatigued.');
  if (partial) lines.push('One test has only one side filled in and was left out.');
  return {
    value: `Lowest ${low.lsi}%`, headline: all85 ? 'Every test entered is at 85% or more' : `${low.name} is below 85%`, tone: all85 ? 'ok' : 'warn',
    lines
  };
}


/* ------------------------------------------------------------------ Lysholm scale */
const LYS: { id: string; label: string; options: [string, number][] }[] = [
  { id: 'lyLimp', label: 'Limp', options: [['None', 5], ['Slight or periodic', 3], ['Severe and constant', 0]] },
  { id: 'lySupport', label: 'Support', options: [['None', 5], ['Stick or crutch needed', 2], ['Weight bearing impossible', 0]] },
  { id: 'lyLock', label: 'Locking', options: [['None', 15], ['None, but catching sensation present', 10], ['Occasional', 6], ['Frequent', 2], ['At examination', 0]] },
  { id: 'lyStairs', label: 'Stairs', options: [['No problem', 10], ['Slight problem', 6], ['One step at a time', 3], ['Impossible', 0]] },
  { id: 'lyInst', label: 'Instability', options: [['Never', 25], ['Rarely during athletic activities', 20], ['Frequently during athletic activities', 15], ['Occasionally during daily activities', 10], ['Often during daily activities', 5], ['Every step', 0]] },
  { id: 'lyPain', label: 'Pain', options: [['None', 25], ['Inconstant and slight during strenuous activities', 20], ['Marked during or after walking more than 2 km', 10], ['Marked during or after walking less than 2 km', 5], ['Constant', 0]] },
  { id: 'lySwell', label: 'Swelling', options: [['None', 10], ['After strenuous activities', 6], ['After ordinary activities', 3], ['Constant', 0]] },
  { id: 'lySquat', label: 'Squatting', options: [['No problem', 5], ['Slight problem', 4], ['Not beyond 90 degrees of knee flexion', 2], ['Impossible', 0]] }
];

export function lysholmScore(v: Values): CalcResult | null {
  let total = 0;
  const lost: string[] = [];
  for (const d of LYS) {
    const x = v[d.id];
    if (x === undefined || Number.isNaN(x)) return null;
    total += x;
    const best = Math.max(...d.options.map((o) => o[1]));
    if (x < best) lost.push(`${d.label}: ${x} of ${best}`);
  }
  const lines = [
    lost.length ? `Points lost: ${lost.join('; ')}.` : 'Full marks in every item.',
    'Insall & Scott (ch. 43) list the Lysholm scale as 0 to 100 with a minimal clinically important difference of 10.1 points and a minimal detectable change of 8.9 to 15.8 points. Use the score-change tool to compare two scores.',
    'The book prints no bands (excellent, good, fair, poor) for the Lysholm score, so none are given here.'
  ];
  return { value: `Lysholm ${total} / 100`, headline: `${total} of 100 (higher is better)`, tone: 'ok', lines };
}

/* ------------------------------------------------------------------ change in a score */
interface ScaleInfo { name: string; unit: string; lowerBetter?: boolean; mcid?: [number, number]; mdc?: [number, number]; note?: string }
const SCALES: ScaleInfo[] = [
  { name: 'Lysholm scale', unit: 'points', mcid: [10.1, 10.1], mdc: [8.9, 15.8] },
  { name: 'IKDC subjective knee form', unit: 'points', mcid: [3.19, 16.7], mdc: [6.7, 20.5], note: 'Insall & Scott text also quotes an MCID of 11.5 points that is not validated in every population.' },
  { name: 'Cincinnati knee scale', unit: 'points', mcid: [14.0, 26.0], mdc: [27.5, 27.5] },
  { name: 'WOMAC, overall', unit: 'points', mcid: [11.5, 11.5], mdc: [10.7, 15.3], note: 'Insall & Scott text also quotes 9.1 points in a knee osteoarthritis population.' },
  { name: 'Pain VAS (0 to 100 mm)', unit: 'mm', lowerBetter: true, mcid: [19.9, 20.0] },
  { name: 'SF-36', unit: 'points', mcid: [7.8, 7.8] },
  { name: 'Tegner activity level', unit: 'levels', mdc: [1.0, 1.0], note: 'Insall & Scott text: a change of at least 1 point is clinically important after ACL injury.' },
  { name: 'Marx activity scale', unit: 'points', mdc: [9.9, 9.9], note: 'The Marx scale is 0 to 16, so a change of 9.9 is a very large part of the range; the book does not comment.' }
];

const rng = (a: number, b: number) => (a === b ? `${a}` : `${a} to ${b}`);

export function scoreChange(v: Values): CalcResult | null {
  const si = v.scaleIx, a = v.scBase, b = v.scNow;
  if (si === undefined || a === undefined || b === undefined || Number.isNaN(a) || Number.isNaN(b)) return null;
  const sc = SCALES[si];
  if (!sc) return null;
  const change = rd1(b - a);
  const mag = Math.abs(change);
  const better = sc.lowerBetter ? change < 0 : change > 0;
  const dir = change === 0 ? 'no change' : better ? 'improvement' : 'worsening';
  const lines: string[] = [`Change ${change > 0 ? '+' : ''}${change} ${sc.unit} (${dir}).`];
  const judge = (label: string, r: [number, number]) => {
    const [lo, hi] = r;
    if (mag < lo) lines.push(`${label} printed range ${rng(lo, hi)}: this change is below the lowest value.`);
    else if (mag > hi) lines.push(`${label} printed range ${rng(lo, hi)}: this change is above the highest value.`);
    else lines.push(`${label} printed range ${rng(lo, hi)}: this change lies inside it${lo === hi ? ' (equal to the single printed value)' : ', so the answer depends on the population'}.`);
  };
  if (sc.mcid) judge('MCID (change patients feel is important)', sc.mcid); else lines.push('No MCID is printed for this scale in Insall & Scott Table 43.1.');
  if (sc.mdc) judge('MDC (smallest change the instrument can reliably detect)', sc.mdc); else lines.push('No MDC is printed for this scale in Insall & Scott Table 43.1.');
  if (sc.note) lines.push(sc.note);
  lines.push('Ranges come from different studies and populations. Treat them as a guide, not a pass mark.');
  const headline = change === 0 ? 'No change' : sc.mcid ? (mag >= sc.mcid[0] ? `${dir === 'improvement' ? 'Improvement' : 'Worsening'} reaches the lowest printed MCID` : `Below the lowest printed MCID of ${sc.mcid[0]}`) : `${dir === 'improvement' ? 'Improvement' : 'Worsening'} of ${mag} ${sc.unit}`;
  return { value: `${change > 0 ? '+' : ''}${change}`, headline, tone: change === 0 || better ? 'ok' : 'warn', lines };
}

export const SPORTS_CALCULATORS: Calculator[] = [
  {
    id: 'limb-symmetry', title: 'Limb symmetry index (strength and hop tests)', sub: 'Injured limb as a percentage of the other limb', group: 'sports',
    fields: [
      ...TESTS.flatMap((t): Field[] => [
        num(`${t.key}I`, `${t.name}: injured side`, t.key === 'hop' || t.key === 'xhop' ? 'cm' : 'same unit', t.key === 'oth' ? 'Any test where a larger number is better, same unit on both sides.' : undefined),
        num(`${t.key}U`, `${t.name}: other side`, t.key === 'hop' || t.key === 'xhop' ? 'cm' : 'same unit')
      ])
    ],
    compute: limbSymmetry, refs: ['delee-4e-ch13', 'delee-4e-ch96', 'delee-4e-ch98', 'delee-4e-ch100', 'delee-4e-ch101'], topic: 'sports-rtp-model-guide',
    caveat: 'A larger number must mean better, so do not use it for timed tests where a lower time is better. Tests should be done after warm-up and, where possible, also when tired.',
    check: ['Index = injured side divided by other side times 100 (the way DeLee ch. 96, 100 and 101 state their limits as percent of the contralateral limb). Targets read on 2026-12-24: 85% strength and 85% single-leg hop (ch. 101, phase IV), 85% strength (ch. 100, Box 100-1), over 80% strength and under 15% hop deficit on single-leg and crossover hops (ch. 96), 70% to 100% (ch. 13). Ch. 98: no standard criteria; 68% abnormal hops when fatigued. Hop distances for single-leg and crossover hops are named in DeLee but the test set-up is not described in an opened book, so no set-up is given here.']
  },
  {
    id: 'lysholm-score', title: 'Lysholm knee score', sub: 'Eight items, 0 to 100, higher is better', group: 'sports',
    fields: LYS.map((d): Field => ({ id: d.id, kind: 'choice', label: d.label, options: d.options.map(([label, value]) => ({ label, value })) })),
    compute: lysholmScore, refs: ['insall-6e-ch42-43'], topic: 'sports-knee-scores-guide',
    caveat: 'Subjective scale for knee ligament injury and surgery. Often paired with the Tegner activity level.',
    check: ['Items and points read from Insall & Scott 6e, ch. 42, Table 42.1 (adapted from Lysholm and Gillquist 1982), p. 570: limp 5, support 5, locking 15, stairs 10, instability 25, pain 25, swelling 10, squatting 5 = 100. MCID and MDC from Table 43.1, p. 576. No bands are printed in the book, so none are shown.']
  },
  {
    id: 'score-change', title: 'Change in a knee score: is it more than noise?', sub: 'Compare two scores with the MCID and MDC printed in Insall & Scott', group: 'sports',
    fields: [
      { id: 'scaleIx', kind: 'choice', label: 'Scale', options: SCALES.map((s, i) => ({ label: s.name, value: i })) },
      { id: 'scBase', kind: 'number', label: 'Score before (baseline)', unit: 'score' },
      { id: 'scNow', kind: 'number', label: 'Score now (follow-up)', unit: 'score' }
    ],
    compute: scoreChange, refs: ['insall-6e-ch42-43'], topic: 'sports-knee-scores-guide',
    caveat: 'Higher is better for every scale except the pain VAS, where a fall is an improvement. Tolerances come from different populations.',
    check: ['MCID and MDC values read from Insall & Scott 6e, ch. 43, Table 43.1, p. 576 (Kuenze and Hart): Lysholm MCID 10.1, MDC 8.9 to 15.8; IKDC MCID 3.19 to 16.7, MDC 6.7 to 20.5; Cincinnati MCID 14.0 to 26.0, MDC 27.5; WOMAC overall MCID 11.5, MDC 10.7 to 15.3; VAS MCID 19.9 to 20.0 mm; SF-36 MCID 7.8; Tegner MDC 1.0; Marx MDC 9.9. KOOS has no MCID in that table and is left out.']
  }
];
