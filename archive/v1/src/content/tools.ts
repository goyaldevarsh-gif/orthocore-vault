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
  { id: 'shock-index', title: 'Shock Index', short: 'Heart rate ÷ systolic BP', category: 'Trauma Scores', kind: 'Decision-support', terms: ['shock index', 'si', 'hr sbp', 'haemorrhage', 'hemorrhage', 'transfusion', 'shock'], refs: ['mutschler2013'] },
  { id: 'mess', title: 'MESS: Mangled Extremity Severity Score', short: 'Limb salvage vs amputation after severe lower-limb trauma', category: 'Trauma Scores', kind: 'Prognostic', terms: ['mess', 'mangled extremity', 'amputation', 'limb salvage', 'open fracture', 'vascular injury', 'gustilo'], refs: ['johansen1990'] },
  { id: 'ottawa-ankle', title: 'Ottawa Ankle and Foot Rules', short: 'When to X-ray an acute ankle or midfoot injury', category: 'Quick Reference Tables', kind: 'Decision-support', terms: ['ottawa', 'ankle rules', 'foot rules', 'ankle x-ray', 'ankle sprain', 'malleolus'], refs: ['stiell1993'] },
  { id: 'ottawa-knee', title: 'Ottawa Knee Rule', short: 'When to X-ray an acute knee injury', category: 'Quick Reference Tables', kind: 'Decision-support', terms: ['ottawa', 'knee rule', 'knee x-ray', 'patella', 'fibular head'], refs: ['stiell1996'] }
];

export const TOOL_MAP: Record<string, ToolDef> = Object.fromEntries(TOOLS.map((t) => [t.id, t]));
