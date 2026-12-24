/**
 * Rehabilitation calculators. Filed under General > Rehabilitation on the Tools page.
 * They do arithmetic only. They never choose an order, a limit or a "normal" value:
 * the order is the surgeon's, and no normal range here comes from an unopened source.
 */
import type { Calculator, CalcResult, Values } from './calculators';

const rd1 = (n: number) => Math.round(n * 10) / 10;
const has = (n: number | undefined): n is number => n !== undefined && !Number.isNaN(n);

function weightBearing(v: Values): CalcResult | null {
  const bw = v.bw, mode = v.mode;
  if (!has(bw) || bw <= 0 || !has(mode)) return null;
  if (mode === 1) return { headline: 'Non-weight-bearing: none of the weight through the limb', tone: 'warn', value: '0 kg', lines: ['The limb does not touch the floor in walking. It may rest on the floor when sitting or lying, with no force through it (McRae ch. 5, p. 102).', `Body weight entered: ${rd1(bw)} kg.`] };
  if (mode === 2) return { headline: 'Toe-touch: toes and ball of the foot rest on the floor', tone: 'op', value: 'Touch only', lines: ['Used for fractures around the acetabulum, because holding the leg up needs hip muscle work that loads the joint (McRae ch. 5, p. 102).', 'Toe-touch is a position, not a percentage. No kilogram figure is given in the book.'] };
  if (mode === 4) return { headline: 'Full weight-bearing', tone: 'ok', value: `${rd1(bw)} kg`, lines: ['McRae: full weight-bearing is usually allowed at once after nails and circular frames, and is permitted whenever possible.', 'Use the fracture topic or the surgeon\u2019s order for the timing.'] };
  const pct = v.pct;
  if (!has(pct) || pct < 0 || pct > 100) return null;
  const kg = rd1((bw * pct) / 100);
  return {
    headline: `${pct}% of ${rd1(bw)} kg is ${kg} kg through the limb`, tone: 'op', value: `${kg} kg`,
    lines: [
      'This turns the percentage written in the order into kilograms. It does not suggest the percentage: the surgeon sets it.',
      'McRae calls partial weight-bearing inexact: patients tend to put as much weight as is comfortable. Teach it with scales or a clear aim, and check it at each visit.',
      'The kilograms are an approximation of the load on the limb in standing, not a measure of the load in walking.'
    ]
  };
}

function sideDifference(v: Values): CalcResult | null {
  const rows: { name: string; unit: string; i: number; u: number }[] = [];
  const defs: [string, string, string][] = [['m', 'Motion', '\u00b0'], ['g', 'Girth', 'cm'], ['s', 'Strength', 'same unit']];
  for (const [k, name, unit] of defs) {
    const i = v[`${k}I`], u = v[`${k}U`];
    if (has(i) && has(u)) rows.push({ name, unit, i, u });
  }
  if (!rows.length) return null;
  const lines = rows.map((r) => {
    const d = rd1(r.i - r.u);
    const base = `${r.name}: injured ${rd1(r.i)}, other side ${rd1(r.u)}, difference ${d > 0 ? '+' : ''}${d} ${r.unit}`;
    return r.u > 0 ? `${base} (injured side is ${rd1((r.i / r.u) * 100)}% of the other side).` : `${base}.`;
  });
  lines.push('No normal or target value is given. Compare the same measurement, taken the same way, at each visit. Girth: measure at the same level each time, from a bony landmark.');
  return { headline: `${rows.length} measure${rows.length > 1 ? 's' : ''} compared`, tone: 'ok', value: `${rows.length}`, lines };
}

export const REHAB_CALCULATORS: Calculator[] = [
  {
    id: 'rehab-weight-bearing', title: 'Weight-bearing helper', sub: 'Terms explained, and kilograms from a percentage you choose', group: 'sports', area: 'general', tag: 'Rehabilitation',
    fields: [
      { id: 'bw', kind: 'number', label: 'Body weight', unit: 'kg', step: 1 },
      { id: 'mode', kind: 'choice', label: 'Weight-bearing in the order', options: [
        { label: 'Non-weight-bearing', value: 1 }, { label: 'Toe-touch', value: 2 }, { label: 'Partial (a percentage is written)', value: 3 }, { label: 'Full weight-bearing', value: 4 }
      ] },
      { id: 'pct', kind: 'number', label: 'Percentage of body weight in the order', unit: '%', step: 5, showIf: (v) => v.mode === 3 }
    ],
    compute: weightBearing, refs: ['mcrae4-c5'], topic: 'rehab-orders-guide',
    caveat: 'This does not choose the order. The surgeon decides the restriction and its duration.',
    check: ['Definitions of non, partial and toe-touch weight-bearing read in McRae 4e ch. 5, p. 102 on 2026-12-24. The book gives no percentages for partial weight-bearing, so none is suggested. The only arithmetic is body weight times the percentage.']
  },
  {
    id: 'rehab-side-difference', title: 'Side-to-side difference', sub: 'Injured side against the other side: motion, girth, strength', group: 'sports', area: 'general', tag: 'Rehabilitation',
    fields: [
      { id: 'mI', kind: 'number', label: 'Motion: injured side', unit: '\u00b0', step: 1 },
      { id: 'mU', kind: 'number', label: 'Motion: other side', unit: '\u00b0', step: 1 },
      { id: 'gI', kind: 'number', label: 'Girth: injured side', unit: 'cm', step: 0.5 },
      { id: 'gU', kind: 'number', label: 'Girth: other side', unit: 'cm', step: 0.5 },
      { id: 'sI', kind: 'number', label: 'Strength: injured side', unit: 'same unit', step: 0.5 },
      { id: 'sU', kind: 'number', label: 'Strength: other side', unit: 'same unit', step: 0.5 }
    ],
    compute: sideDifference, refs: ['hoppenfeld-gait'], topic: 'rehab-assess-guide',
    caveat: 'Fill in only the pairs you measured. A larger strength number must mean stronger. Girth: same level and landmark each visit.',
    check: ['Arithmetic only: difference and injured side as a percentage of the other side. Comparison with the opposite limb is the method in Hoppenfeld (examination chapters). No normal values or targets are claimed.']
  }
];
