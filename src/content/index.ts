import type { DeptId, Topic } from './types';
import { primarySurvey } from './casualty/primary-survey';
import { openFractures } from './casualty/open-fractures';
import { compartmentSyndrome } from './casualty/compartment-syndrome';
import { polytrauma } from './casualty/polytrauma';
import { pelvicTrauma } from './casualty/pelvic-trauma';
import { neurovascular } from './casualty/neurovascular';
import { dislocations } from './casualty/dislocations';
import { reduction } from './casualty/reduction';
import { dressingTrolley } from './ward/dressing-trolley';
import { footwearOrthoses } from './casting/footwear-orthoses';
import { slabsCasts } from './casting/slabs-casts';
import { traction } from './casting/traction';
import { braces } from './casting/braces';
import { externalFixation } from './fixation/external-fixation';
import { examApproach } from './opd/exam-approach';
import { kneeExam } from './opd/knee-exam';
import { shoulderExam } from './opd/shoulder-exam';
import { hipExam } from './opd/hip-exam';
import { wristHandExam } from './opd/wrist-hand-exam';
import { elbowExam } from './opd/elbow-exam';
import { footAnkleExam } from './opd/foot-ankle-exam';
import { spineExam } from './opd/spine-exam';
import { otChecklist } from './ot/ot-checklist-positioning';
import { suturing } from './ot/suturing';
import { imagingMeasurements } from './imaging/measurements';
import { supracondylarChild } from './casualty/supracondylar-child';
import { acetabulumPatterns } from './fixation/acetabulum-patterns';
import { hipFractureImplants, wiresPins } from './fixation/hip-wire-implants';
import { plateFixation, screwFixation } from './fixation/plates-screws';
import { dressingMaterials } from './ward/dressing-materials';
import { woundDressingSelection } from './ward/wound-dressing-selection';
import { femurShaftChild } from './casualty/femur-shaft-child';
import { whichTest } from './imaging/which-test';
import { thoracolumbarFracture, cervicalSpineFracture } from './trauma/spine';
import { paediatricFractureBasics, paediatricElbowFractures } from './trauma/paediatric';
import { acScInjury, scapulaFracture } from './trauma/shoulder-girdle';
import { handFracture } from './trauma/hand';
import { hipDislocation, shoulderDislocation } from './trauma/dislocations';
import { ankleFracture, pilonFracture, calcaneusFracture, talusFracture, midfootInjury, forefootFracture } from './trauma/ankle-foot';
import { patellaFracture, tibialPlateauFracture, tibialShaftFracture } from './trauma/knee-leg';
import { femoralNeckFracture, intertrochantericFracture, femoralShaftFracture, distalFemurFracture, subtrochantericFracture, pelvicRingFracture } from './trauma/hip';
import { forearmShaftFracture, distalRadiusFracture, scaphoidFracture, perilunateInjury } from './trauma/forearm-wrist';
import { distalHumerusFracture, elbowDislocation, olecranonFracture, radialHeadFracture } from './trauma/elbow';
import { clavicleFracture, humeralShaftFracture, proximalHumerusFracture } from './trauma/shoulder-arm';
import { forearmOrif } from './ot/forearm-orif';
import { interlockingNailing } from './fixation/interlocking-nailing';
import { mriBasics } from './imaging/mri-basics';
import { hipApproaches } from './anatomy/hip-approaches';
import { femurApproaches } from './anatomy/femur-approaches';
import { shoulderApproaches } from './anatomy/shoulder-approaches';
import { elbowForearmApproaches } from './anatomy/arm-approaches';
import { kneePelvisApproaches } from './anatomy/knee-pelvis-approaches';
import { spineApproaches } from './anatomy/spine-approaches';
import { fractureHealing } from './fixation/healing-stability';
import { vteProphylaxis } from './ward/vte-prophylaxis';
import { nonunionMalunion } from './trauma/nonunion';
import { spinalInjury } from './casualty/spinal-injury';
import { secondarySurvey, crushInjury, immobilisation, referral, closedFracture } from './casualty/others';

export const TOPICS: Topic[] = [
  primarySurvey, secondarySurvey, polytrauma, pelvicTrauma, openFractures, compartmentSyndrome,
  neurovascular, dislocations, reduction, spinalInjury, crushInjury, immobilisation, referral, closedFracture,
  dressingTrolley, footwearOrthoses, slabsCasts, traction, braces, externalFixation, examApproach, kneeExam, shoulderExam, hipExam, wristHandExam, elbowExam, footAnkleExam, spineExam, otChecklist, suturing, forearmOrif, clavicleFracture, proximalHumerusFracture, humeralShaftFracture, distalHumerusFracture, elbowDislocation, olecranonFracture, radialHeadFracture, forearmShaftFracture, distalRadiusFracture, scaphoidFracture, femoralNeckFracture, intertrochantericFracture, femoralShaftFracture, distalFemurFracture, subtrochantericFracture, pelvicRingFracture, perilunateInjury, patellaFracture, tibialPlateauFracture, tibialShaftFracture, ankleFracture, pilonFracture, calcaneusFracture, talusFracture, midfootInjury, forefootFracture, hipDislocation, shoulderDislocation, handFracture, acScInjury, scapulaFracture, paediatricFractureBasics, paediatricElbowFractures, thoracolumbarFracture, cervicalSpineFracture, whichTest, dressingMaterials, plateFixation, screwFixation, hipFractureImplants, wiresPins, femurShaftChild, woundDressingSelection, acetabulumPatterns, supracondylarChild, imagingMeasurements, interlockingNailing, mriBasics, hipApproaches, femurApproaches, shoulderApproaches, elbowForearmApproaches, kneePelvisApproaches, spineApproaches, fractureHealing, vteProphylaxis, nonunionMalunion
].sort((a, b) => a.order - b.order);

import { ASSETS } from './assets';

/** Put each asset's figure into its topic (classification/types/concept section, else the first) unless a figure block already exists. */
function placeFigures(topics: Topic[]) {
  for (const t of topics) {
    const placed = new Set<string>();
    for (const sec of t.sections) for (const b of [...(sec.quick ?? []), ...(sec.detailed ?? []), ...(sec.safety ?? [])]) if (b.t === 'figure') placed.add(b.asset);
    const target = t.sections.find((x) => ['classify', 'types', 'concept'].includes(x.id)) ?? t.sections[0];
    for (const a of ASSETS) if (a.topic === t.id && !placed.has(a.id) && target) target.quick = [...(target.quick ?? []), { t: 'figure', asset: a.id }];
  }
}
placeFigures(TOPICS);

import { EXTRA_QUIZ, EXTRA_Q3 } from './quizzes-extra';
/** Append a case-based Test Yourself section to topics listed in EXTRA_QUIZ that have none yet. */
for (const t of TOPICS) {
  const q3 = EXTRA_Q3[t.id];
  if (q3) {
    for (const sec of t.sections) for (const b of [...(sec.quick ?? []), ...(sec.detailed ?? [])]) if (b.t === 'quiz' && b.items.length < 3) b.items.push(q3);
  }
  const items = EXTRA_QUIZ[t.id];
  if (!items) continue;
  const has = t.sections.some((s) => [...(s.quick ?? []), ...(s.detailed ?? [])].some((b) => b.t === 'quiz'));
  if (has) continue;
  const sec = { id: 'practice-extra', kind: 'detail' as const, title: 'Test Yourself', detailed: [{ t: 'quiz' as const, items }] };
  const i = t.sections.findIndex((s) => s.id === 'takeaways');
  t.sections.splice(i < 0 ? t.sections.length : i, 0, sec);
}

export const TOPIC_MAP: Record<string, Topic> = Object.fromEntries(TOPICS.map((t) => [t.id, t]));

export const getTopic = (id: string): Topic | undefined => TOPIC_MAP[id];

export const topicsIn = (dept: DeptId): Topic[] => TOPICS.filter((t) => t.dept === dept);

/** Previous / next topic within the same department, in reading order. */
export function neighbours(id: string): { prev?: Topic; next?: Topic } {
  const t = TOPIC_MAP[id];
  if (!t) return {};
  const list = topicsIn(t.dept);
  const i = list.findIndex((x) => x.id === id);
  return { prev: list[i - 1], next: list[i + 1] };
}

export { DEPARTMENTS, DEPT_MAP, HOME_TILES, GROUPS } from './departments';
export { REFERENCES, REF_MAP } from './references';
export { ASSETS, ASSET_MAP } from './assets';
