/**
 * Metabolic bone and rheumatology calculators. Filed under General in the Tools page (see docs/TOOLS.md).
 * Every cut-off here is a number printed in an opened source; licensed tools are not rebuilt.
 */
import type { Calculator, CalcResult, Values } from './calculators';

const rd2 = (n: number) => Math.round(n * 100) / 100;
const has = (v: Values, id: string) => v[id] !== undefined && !Number.isNaN(v[id]);

const band = (t: number) => (t < -2.5 ? 'osteoporosis range (below −2.5)' : t < -1 ? 'osteopenia range (−1.0 to −2.5)' : 'normal bone mass (above −1.0)');

/** SD score = (measured BMD − reference mean) / reference SD. */
export function tScore(v: Values): CalcResult | null {
  if (!has(v, 'bmd') || !has(v, 'youngMean') || !has(v, 'sd')) return null;
  const sd = v.sd as number;
  if (sd <= 0) return null;
  const t = rd2(((v.bmd as number) - (v.youngMean as number)) / sd);
  const lines = [`T-score ${t}: ${band(t)}.`, 'WHO bands as printed in Apley & Solomon ch. 7: osteoporosis below −2.5, osteopenia −1.0 to −2.5, normal above −1.0.'];
  let z: number | undefined;
  if (has(v, 'ageMean')) {
    z = rd2(((v.bmd as number) - (v.ageMean as number)) / sd);
    lines.push(`Z-score ${z}: standard deviations from the mean of people the same age. A low Z-score asks for a search for a secondary cause (hyperparathyroidism, cancer, steroid excess).`);
  }
  lines.push('The DXA report prints the T-score already. Use this only to check a number or a reference range. Bone density is only one risk factor: decide treatment with a fracture-risk tool as well.');
  return { value: `T ${t}`, headline: t < -2.5 ? 'Osteoporosis range' : t < -1 ? 'Osteopenia range' : 'Normal bone mass', tone: t < -2.5 ? 'op' : t < -1 ? 'warn' : 'ok', lines };
}

export const METABOLIC_CALCULATORS: Calculator[] = [
  {
    id: 'mbd-tscore', title: 'T-score and Z-score from bone density', sub: 'Density, reference mean and SD to the WHO band', group: 'scores', area: 'general', tag: 'Metabolic bone and rheumatology',
    fields: [
      { id: 'bmd', kind: 'number', label: 'Measured bone mineral density', unit: 'g/cm²', step: 0.01, help: 'From the DXA report, at the same site.' },
      { id: 'youngMean', kind: 'number', label: 'Young adult reference mean', unit: 'g/cm²', step: 0.01, help: 'Printed on the DXA report next to the T-score.' },
      { id: 'sd', kind: 'number', label: 'Reference standard deviation', unit: 'g/cm²', step: 0.01 },
      { id: 'ageMean', kind: 'number', label: 'Age-matched reference mean (optional, for the Z-score)', unit: 'g/cm²', step: 0.01 }
    ],
    compute: tScore, refs: ['apley10-ch7'], topic: 'mbd-dxa-guide',
    caveat: 'Use the same machine, site and reference database as the report. Not a substitute for the printed report.',
    check: ['T-score and Z-score definitions and the WHO bands are as written in Apley & Solomon 10e ch. 7, p. 135. The formula (measured minus mean, divided by SD) is the standard SD score.']
  }
];
