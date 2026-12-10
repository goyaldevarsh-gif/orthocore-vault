/**
 * Data-driven tools: a points score (MESS) and "any yes" decision rules (Ottawa ankle/foot, Ottawa knee).
 * Each is verified against its primary publication (see references.ts) and unit-tested.
 */
export interface Option { label: string; pts: number }
export interface Group { id: string; title: string; options: Option[]; note?: string }
export interface ScoreDef { kind: 'score'; groups: Group[]; threshold: { at: number; text: string; below: string }; extra?: (picked: Record<string, number | null>) => number }
export interface RuleItem { id: string; label: string }
export interface RuleSection { id: string; title: string; when: string; items: RuleItem[]; positive: string; negative: string }
export interface RuleDef { kind: 'rule'; sections: RuleSection[] }

/** MESS: Mangled Extremity Severity Score (Johansen 1990). Ischaemia points double when ischaemia lasts over 6 hours. */
export const MESS: ScoreDef = {
  kind: 'score',
  groups: [
    { id: 'skel', title: 'Skeletal / soft-tissue injury', options: [
      { label: 'Low energy (stab, simple closed fracture, small-calibre gunshot)', pts: 1 },
      { label: 'Medium energy (open or multiple fractures, dislocation)', pts: 2 },
      { label: 'High energy (high-speed trauma or rifle/close-range shotgun)', pts: 3 },
      { label: 'Very high energy (as above plus gross contamination, soft-tissue avulsion)', pts: 4 }
    ] },
    { id: 'isch', title: 'Limb ischaemia (double the points if over 6 hours)', options: [
      { label: 'Pulse reduced or absent, perfusion normal', pts: 1 },
      { label: 'Pulseless; paraesthesias, diminished capillary refill', pts: 2 },
      { label: 'Cool, paralysed, insensate, numb', pts: 3 }
    ], note: 'Scored once; doubled if over 6 hours.' },
    { id: 'shock', title: 'Shock', options: [
      { label: 'Systolic BP always above 90 mmHg', pts: 0 },
      { label: 'Transient hypotension', pts: 1 },
      { label: 'Persistent hypotension', pts: 2 }
    ] },
    { id: 'age', title: 'Age', options: [
      { label: 'Under 30 years', pts: 0 },
      { label: '30 to 50 years', pts: 1 },
      { label: 'Over 50 years', pts: 2 }
    ] }
  ],
  threshold: { at: 7, text: 'Score 7 or more: amputation was predicted in the original series.', below: 'Score under 7: limb salvage was likely in the original series.' }
};

export function scoreTotal(def: ScoreDef, picks: Record<string, number | null>, over6h = false): { total: number; complete: boolean } {
  let total = 0;
  let complete = true;
  for (const g of def.groups) {
    const v = picks[g.id];
    if (v === null || v === undefined) { complete = false; continue; }
    total += g.id === 'isch' && over6h ? v * 2 : v;
  }
  return { total, complete };
}

/** Ottawa ankle and foot rules (Stiell 1992, 1994): X-ray only if any item is positive. */
export const OTTAWA_ANKLE: RuleDef = {
  kind: 'rule',
  sections: [
    { id: 'ankle', title: 'Ankle series', when: 'Pain in the malleolar zone AND any of:', items: [
      { id: 'a1', label: 'Bone tenderness at the posterior edge or tip of the lateral malleolus (distal 6 cm)' },
      { id: 'a2', label: 'Bone tenderness at the posterior edge or tip of the medial malleolus (distal 6 cm)' },
      { id: 'a3', label: 'Unable to bear weight (4 steps) both immediately after injury and in the department' }
    ], positive: 'Ankle X-ray series is indicated.', negative: 'No ankle X-ray needed by the rule (sensitivity near 100% in the derivation, not a substitute for clinical judgement).' },
    { id: 'foot', title: 'Foot series', when: 'Pain in the midfoot zone AND any of:', items: [
      { id: 'f1', label: 'Bone tenderness at the base of the fifth metatarsal' },
      { id: 'f2', label: 'Bone tenderness at the navicular' },
      { id: 'f3', label: 'Unable to bear weight (4 steps) both immediately after injury and in the department' }
    ], positive: 'Foot X-ray series is indicated.', negative: 'No foot X-ray needed by the rule.' }
  ]
};

/** Ottawa knee rule (Stiell 1996): X-ray if any item is positive. */
export const OTTAWA_KNEE: RuleDef = {
  kind: 'rule',
  sections: [
    { id: 'knee', title: 'Knee series (acute injury, adult)', when: 'Any of:', items: [
      { id: 'k1', label: 'Age 55 or over' },
      { id: 'k2', label: 'Isolated tenderness of the patella (no other bone tenderness in the knee)' },
      { id: 'k3', label: 'Tenderness at the head of the fibula' },
      { id: 'k4', label: 'Unable to flex the knee to 90 degrees' },
      { id: 'k5', label: 'Unable to bear weight (4 steps) both immediately and in the department' }
    ], positive: 'Knee X-ray series is indicated.', negative: 'No knee X-ray needed by the rule.' }
  ]
};

export function ruleResult(section: RuleSection, ticked: string[]): { positive: boolean; text: string } {
  const positive = section.items.some((i) => ticked.includes(i.id));
  return { positive, text: positive ? section.positive : section.negative };
}
