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
  }
];
