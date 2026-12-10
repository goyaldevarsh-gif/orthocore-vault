/**
 * Glasgow Coma Scale (Teasdale & Jennett 1974; structured approach per
 * Teasdale et al. 2014 / glasgowcomascale.org).
 * A component that cannot be tested is recorded as NT, and then no total is given.
 */
export type GcsValue = number | 'NT' | null;

export const GCS_EYE = [
  { v: 4, label: 'Spontaneous' },
  { v: 3, label: 'To sound' },
  { v: 2, label: 'To pressure' },
  { v: 1, label: 'None' }
];
export const GCS_VERBAL = [
  { v: 5, label: 'Orientated' },
  { v: 4, label: 'Confused' },
  { v: 3, label: 'Words' },
  { v: 2, label: 'Sounds' },
  { v: 1, label: 'None' }
];
export const GCS_MOTOR = [
  { v: 6, label: 'Obeys commands' },
  { v: 5, label: 'Localising' },
  { v: 4, label: 'Normal flexion' },
  { v: 3, label: 'Abnormal flexion' },
  { v: 2, label: 'Extension' },
  { v: 1, label: 'None' }
];

export interface GcsResult {
  complete: boolean;
  total?: number;
  notation: string;
  severity?: 'Mild (13–15)' | 'Moderate (9–12)' | 'Severe (3–8)';
  message: string;
}

const inRange = (v: GcsValue, max: number) => typeof v === 'number' && Number.isInteger(v) && v >= 1 && v <= max;

export function gcs(e: GcsValue, v: GcsValue, m: GcsValue): GcsResult {
  const part = (k: string, x: GcsValue) => `${k}${x === null ? '?' : x}`;
  const notation = [part('E', e), part('V', v), part('M', m)].join(' ');
  if (e === null || v === null || m === null) {
    return { complete: false, notation, message: 'Select all three components.' };
  }
  if (e === 'NT' || v === 'NT' || m === 'NT') {
    return { complete: false, notation, message: 'A component is not testable (NT). Report the components; do not give a total score.' };
  }
  if (!inRange(e, 4) || !inRange(v, 5) || !inRange(m, 6)) {
    return { complete: false, notation, message: 'Invalid value.' };
  }
  const total = (e as number) + (v as number) + (m as number);
  const severity = total >= 13 ? 'Mild (13–15)' : total >= 9 ? 'Moderate (9–12)' : 'Severe (3–8)';
  return { complete: true, total, notation, severity, message: `GCS ${total}/15 (${notation}).` };
}
