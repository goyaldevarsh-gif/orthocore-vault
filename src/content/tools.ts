export interface ToolDef {
  id: string;
  title: string;
  short: string;
  category: 'Trauma Scores' | 'Medical Calculators' | 'Fracture Classifications' | 'Functional Scores' | 'Radiological Measurements' | 'Rehabilitation Charts' | 'Quick Reference Tables' | 'Arthroplasty Scores';
  kind: 'Decision-support' | 'Descriptive' | 'Prognostic';
  terms: string[];
  refs: string[];
}

/** Working tools available now. More toolkit categories arrive in phase 7. */
export const TOOLS: ToolDef[] = [
  { id: 'gcs', title: 'Glasgow Coma Scale (GCS)', short: 'Eye, verbal, motor — with NT handling', category: 'Trauma Scores', kind: 'Descriptive', terms: ['gcs', 'glasgow', 'coma', 'consciousness', 'head injury'], refs: ['teasdale1974', 'teasdale2014'] },
  { id: 'shock-index', title: 'Shock Index', short: 'Heart rate ÷ systolic BP', category: 'Trauma Scores', kind: 'Decision-support', terms: ['shock index', 'si', 'hr sbp', 'haemorrhage', 'hemorrhage', 'transfusion', 'shock'], refs: ['mutschler2013'] }
];

export const TOOL_MAP: Record<string, ToolDef> = Object.fromEntries(TOOLS.map((t) => [t.id, t]));
