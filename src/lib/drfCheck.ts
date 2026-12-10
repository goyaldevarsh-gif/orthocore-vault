/** Applies the AAOS/ASSH 2020 thresholds and BOAST 2017 standards to post-reduction measurements. */
export type DrfInput = { age65: boolean; shortening: number; dorsalTilt: number; stepOff: number; volar: boolean };
export type DrfResult = { verdict: 'operative' | 'nonoperative' | 'discuss'; reasons: string[]; ref: string };

export function drfCheck(i: DrfInput): DrfResult {
  if (i.volar) return { verdict: 'operative', reasons: ['Volar-displaced fractures are unstable: consider open reduction and plate fixation.'], ref: 'boast-drf-2017' };
  const over: string[] = [];
  if (i.shortening > 3) over.push(`Radial shortening ${i.shortening} mm (> 3 mm)`);
  if (i.dorsalTilt > 10) over.push(`Dorsal tilt ${i.dorsalTilt}° (> 10°)`);
  if (i.stepOff > 2) over.push(`Articular step-off ${i.stepOff} mm (> 2 mm)`);
  if (i.age65) {
    return over.length
      ? { verdict: 'discuss', reasons: [...over, 'Age 65 and over: surgery does not improve long-term patient-reported outcome; consider fixation only for significant deformity, neurological compromise or high demand.'], ref: 'aaos-drf-2020' }
      : { verdict: 'nonoperative', reasons: ['Within thresholds. Non-operative care.'], ref: 'aaos-drf-2020' };
  }
  return over.length
    ? { verdict: 'operative', reasons: [...over, 'Under 65: operative treatment improves radiographic and patient-reported outcomes beyond these thresholds.'], ref: 'aaos-drf-2020' }
    : { verdict: 'nonoperative', reasons: ['Within thresholds. Cast and repeat X-ray at 1–2 weeks if the pattern is unstable.'], ref: 'boast-drf-2017' };
}
