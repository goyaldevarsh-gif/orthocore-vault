/**
 * Oncology calculators. The FNCLCC grade is read from Apley and Solomon 10e ch. 9, Table 9.3.
 */
import type { Calculator, CalcResult, Values } from './calculators';

const has = (v: Values, id: string) => v[id] !== undefined && !Number.isNaN(v[id]);

export function fnclcc(v: Values): CalcResult | null {
  const ids = ['diff', 'mitoses', 'necrosis'];
  if (!ids.every((id) => has(v, id))) return null;
  const t = ids.reduce((s, id) => s + (v[id] as number), 0);
  const value = `FNCLCC total ${t}`;
  if (t <= 3) return { value, headline: 'Grade 1 (low grade)', tone: 'ok', lines: ['Total score 2 or 3. Grading is done on the biopsy or specimen by the pathologist: check the report against these parts.'] };
  if (t <= 5) return { value, headline: 'Grade 2 (intermediate grade)', tone: 'warn', lines: ['Total score 4 or 5.'] };
  return { value, headline: 'Grade 3 (high grade)', tone: 'warn', lines: ['Total score 6, 7 or 8. Plan staging and referral to a sarcoma centre.'] };
}

export const ONCOLOGY_CALCULATORS: Calculator[] = [
  {
    id: 'fnclcc-grade', title: 'FNCLCC grade for soft-tissue sarcoma', sub: 'Differentiation + mitoses + necrosis = grade 1, 2 or 3', group: 'oncology',
    fields: [
      { id: 'diff', kind: 'choice', label: 'Tumour differentiation', options: [
        { label: 'Score 1', sub: 'Closely resembles normal adult mesenchymal tissue', value: 1 },
        { label: 'Score 2', sub: 'Histological typing is certain', value: 2 },
        { label: 'Score 3', sub: 'Embryonal, undifferentiated, synovial sarcoma, or doubtful type', value: 3 }] },
      { id: 'mitoses', kind: 'choice', label: 'Mitoses per 10 high-power fields', options: [
        { label: 'Score 1', sub: '0 to 9', value: 1 }, { label: 'Score 2', sub: '10 to 19', value: 2 }, { label: 'Score 3', sub: 'Over 19', value: 3 }] },
      { id: 'necrosis', kind: 'choice', label: 'Tumour necrosis', options: [
        { label: 'Score 0', sub: 'None', value: 0 }, { label: 'Score 1', sub: 'Under 50%', value: 1 }, { label: 'Score 2', sub: 'Over 50%', value: 2 }] }
    ],
    compute: fnclcc, refs: ['apley10-ch9-tumours'], topic: 'onc-staging-guide',
    caveat: 'The pathologist grades the tumour. This tool only adds the three parts so that the report can be checked.',
    check: ['Parts and grade cut-offs read in Apley 10e ch. 9, Table 9.3: total 2 or 3 is grade 1, 4 or 5 is grade 2, 6 to 8 is grade 3.']
  }
];
