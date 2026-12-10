/**
 * Shock Index = heart rate / systolic blood pressure (Allgöwer & Burri, 1967).
 * Strata from Mutschler et al., Crit Care 2013;17:R172 (TraumaRegister DGU):
 * < 0.6 no shock; 0.6–<1.0 mild; 1.0–<1.4 moderate; ≥ 1.4 severe.
 */
export interface ShockIndexResult {
  ok: boolean;
  value?: number;
  group?: 'I' | 'II' | 'III' | 'IV';
  label?: string;
  message: string;
}

export const HR_RANGE = [20, 250] as const;
export const SBP_RANGE = [30, 300] as const;

export function shockIndex(hr: number | null, sbp: number | null): ShockIndexResult {
  if (hr === null || sbp === null || Number.isNaN(hr) || Number.isNaN(sbp)) {
    return { ok: false, message: 'Enter heart rate and systolic blood pressure.' };
  }
  if (hr < HR_RANGE[0] || hr > HR_RANGE[1]) return { ok: false, message: `Heart rate must be ${HR_RANGE[0]}–${HR_RANGE[1]} /min.` };
  if (sbp < SBP_RANGE[0] || sbp > SBP_RANGE[1]) return { ok: false, message: `Systolic BP must be ${SBP_RANGE[0]}–${SBP_RANGE[1]} mmHg.` };
  const value = Math.round((hr / sbp) * 100) / 100;
  const raw = hr / sbp;
  const [group, label] =
    raw < 0.6 ? (['I', 'No shock (< 0.6)'] as const)
    : raw < 1.0 ? (['II', 'Mild shock (0.6 – < 1.0)'] as const)
    : raw < 1.4 ? (['III', 'Moderate shock (1.0 – < 1.4)'] as const)
    : (['IV', 'Severe shock (≥ 1.4)'] as const);
  return { ok: true, value, group, label, message: `Shock Index ${value.toFixed(2)} — group ${group}: ${label}.` };
}
