/**
 * Spine scoring tools (Dec 2026): SLIC, ISNCSCI totals and the 17-point JOA cervical myelopathy score.
 * Every number is printed in an opened book (named in `check`). TLICS and the ASIA Impairment Scale
 * are in calculators.ts and are not repeated here.
 */
import type { Calculator, CalcResult, Values, Field } from './calculators';
import { MCRAE_FIG } from './courtesy';

const set = (v: Values, ids: string[]) => ids.every((id) => v[id] !== undefined && !Number.isNaN(v[id]));

// ---------------------------------------------------------------- SLIC
export function slic(v: Values): CalcResult | null {
  if (!set(v, ['morph', 'dlc', 'neuro'])) return null;
  const compression = (v.neuro ?? 0) > 0 && v.cord === 1 ? 1 : 0;
  if ((v.neuro ?? 0) > 0 && v.cord === undefined) return null;
  const total = (v.morph ?? 0) + (v.dlc ?? 0) + (v.neuro ?? 0) + compression;
  const lines = [`Morphology ${v.morph} + discoligamentous complex ${v.dlc} + neurology ${v.neuro}${compression ? ' + 1 for continuing cord compression' : ''}. The highest possible score is 10.`];
  if (total <= 3) return { value: `SLIC ${total}`, headline: 'Usually treated without surgery', tone: 'ok', lines: [...lines, 'Collar or brace, with upright films to look for hidden instability.'] };
  if (total === 4) return { value: 'SLIC 4', headline: 'In between: decide on other factors', tone: 'warn', lines: [...lines, 'Rockwood: use other injuries, medical problems and neurological deficit to decide.'] };
  return { value: `SLIC ${total}`, headline: total === 5 ? 'Leans to surgery (5): a senior decision' : 'Usually treated with surgery', tone: 'op', lines: [...lines, ...(total === 5 ? ['Rockwood words the upper band as “exceeding 5”, so 5 itself is not placed by the text. Treat it as leaning towards surgery and decide with the senior.'] : [])] };
}

const slicFields: Field[] = [
  { id: 'morph', kind: 'choice', label: 'Injury shape (morphology), score the worst', options: [
    { label: 'No abnormality', value: 0 }, { label: 'Compression', value: 1 }, { label: 'Burst', sub: 'compression with the back wall of the body involved', value: 2 },
    { label: 'Distraction', sub: 'pulled apart', value: 3 }, { label: 'Translation or rotation', sub: 'one vertebra shifted on the next', value: 4 }] },
  { id: 'dlc', kind: 'choice', label: 'Discoligamentous complex (disc and ligaments)', help: 'Judge on CT and MRI.', options: [
    { label: 'Intact', value: 0 }, { label: 'Indeterminate', value: 1 }, { label: 'Disrupted', value: 2 }] },
  { id: 'neuro', kind: 'choice', label: 'Neurological status', options: [
    { label: 'Intact', value: 0 }, { label: 'Root injury', value: 1 }, { label: 'Complete cord injury', value: 2 }, { label: 'Incomplete cord injury', value: 3 }] },
  { id: 'cord', kind: 'yesno', label: 'Continuing cord compression with a deficit?', help: 'Adds 1 point.', showIf: (v) => (v.neuro ?? 0) > 0 }
];

// ---------------------------------------------------------------- ISNCSCI totals
export function isncsciTotals(v: Values): CalcResult | null {
  const ids = ['rue', 'lue', 'rle', 'lle', 'rlt', 'llt', 'rpp', 'lpp'];
  if (!set(v, ids)) return null;
  const bad = ids.filter((id) => (v[id] as number) < 0 || (v[id] as number) > (id.endsWith('lt') || id.endsWith('pp') ? 56 : 25));
  if (bad.length) return { headline: 'A value is out of range', tone: 'warn', lines: ['Each side: upper limb motor 0 to 25, lower limb motor 0 to 25, light touch 0 to 56, pin prick 0 to 56.'] };
  const ue = (v.rue as number) + (v.lue as number), le = (v.rle as number) + (v.lle as number);
  const lt = (v.rlt as number) + (v.llt as number), pp = (v.rpp as number) + (v.lpp as number);
  return {
    value: `Motor ${ue + le} / 100`,
    headline: `Light touch ${lt} / 112, pin prick ${pp} / 112`,
    tone: ue + le === 100 && lt === 112 && pp === 112 ? 'ok' : 'warn',
    lines: [
      `Upper extremity motor score ${ue} of 50 (right ${v.rue}, left ${v.lue}). Lower extremity motor score ${le} of 50 (right ${v.rle}, left ${v.lle}).`,
      `Light touch: right ${v.rlt}, left ${v.llt}. Pin prick: right ${v.rpp}, left ${v.lpp}.`,
      'Totals follow change over time. They do not give the AIS grade: use the ASIA Impairment Scale tool for that.'
    ]
  };
}

const sumField = (id: string, label: string, max: number, help: string): Field => ({ id, kind: 'number', label, unit: `of ${max}`, step: 1, help });
const MOTOR_UL = 'Add the five key muscles, 0 to 5 each: elbow flexors C5, wrist extensors C6, elbow extensors C7, finger flexors C8, little-finger abductors T1.';
const MOTOR_LL = 'Add the five key muscles, 0 to 5 each: hip flexors L2, knee extensors L3, ankle dorsiflexors L4, long toe extensors L5, ankle plantar flexors S1.';
const SENS = 'Add the 28 key points, 0 (absent), 1 (altered) or 2 (normal) each.';

// ---------------------------------------------------------------- JOA (17 points)
export function joa17(v: Values): CalcResult | null {
  if (!set(v, ['arm', 'leg', 'sensArm', 'sensLeg', 'sensTrunk', 'bladder'])) return null;
  const sens = (v.sensArm as number) + (v.sensLeg as number) + (v.sensTrunk as number);
  const total = (v.arm as number) + (v.leg as number) + sens + (v.bladder as number);
  return {
    value: `JOA ${total} / 17`,
    headline: total === 17 ? 'No deficit on this score' : `${17 - total} point${17 - total === 1 ? '' : 's'} below normal`,
    tone: total >= 15 ? 'ok' : total >= 12 ? 'warn' : 'op',
    lines: [
      `Hand function ${v.arm} of 4, walking ${v.leg} of 4, sensation ${sens} of 6, bladder ${v.bladder} of 3.`,
      'Apley prints no severity bands for this score. Use it to follow the same patient over time: a fall is a reason to bring the review forward.'
    ]
  };
}
const sensOpts = [{ label: 'Apparent sensory loss', value: 0 }, { label: 'Minimal sensory loss', value: 1 }, { label: 'Normal', value: 2 }];

export const SPINE_CALCULATORS: Calculator[] = [
  {
    id: 'slic', title: 'SLIC: subaxial cervical injury (C3 to C7)', sub: 'Morphology, disc and ligaments, neurology: one score to guide surgery', group: 'spine',
    fields: slicFields, compute: slic, refs: ['apley10-ch28', 'rg10-ch48'], topic: 'trauma-spine-cervical-guide',
    caveat: 'Score the injury on CT and MRI. The score guides, it does not replace the surgeon’s judgement of the whole patient.',
    check: ['Points read in Apley 10e, chapter 28, Table 28.3 (p. 846): no abnormality 0, compression 1, burst +1 (=2), distraction 3, translation or rotation 4 (the row label is cut off in the text copy; Rockwood 10e ch. 48 confirms translation or rotation is the worst, scoring 10 at the maximum); disc and ligaments intact 0, indeterminate 1, disrupted 2; neurology intact 0, root 1, complete cord 2, incomplete cord 3, plus 1 for continuing cord compression with a deficit. Bands read in Rockwood 10e, ch. 48: 3 or less usually non-operative, 4 decided by other factors, over 5 usually operative.']
  },
  {
    id: 'isncsci-totals', title: 'ISNCSCI motor and sensory totals', sub: 'Add up the ASIA chart: motor out of 100, light touch and pin prick out of 112', group: 'spine',
    fields: [
      sumField('rue', 'Right arm motor (C5 to T1)', 25, MOTOR_UL), sumField('lue', 'Left arm motor (C5 to T1)', 25, MOTOR_UL),
      sumField('rle', 'Right leg motor (L2 to S1)', 25, MOTOR_LL), sumField('lle', 'Left leg motor (L2 to S1)', 25, MOTOR_LL),
      sumField('rlt', 'Right light touch', 56, SENS), sumField('llt', 'Left light touch', 56, SENS),
      sumField('rpp', 'Right pin prick', 56, SENS), sumField('lpp', 'Left pin prick', 56, SENS)
    ],
    compute: isncsciTotals, refs: ['mcrae4-ch14', 'rg10-ch49', 'isncsci-2019'], topic: 'trauma-spine-first-guide',
    figures: [{ src: 'figures/tr-isncsci-chart.webp', caption: 'The ASIA chart (2013 version): key muscles C5 to T1 and L2 to S1, key sensory points, and the maximum totals (50 motor, 56 light touch, 56 pin prick per side).', credit: MCRAE_FIG(14, 'Spine', '14.5', '299') }],
    caveat: 'A muscle that cannot be tested (NT) means the total cannot be given for that limb. Spinal shock makes an early examination unreliable.',
    check: ['Key muscles, the 0 to 5 motor scale, the 0, 1, 2 sensory scale and the printed maxima (50 motor and 56 light touch and 56 pin prick per side) read on the chart in McRae 4e, Fig. 14.5 (p. 299). Rockwood 10e, ch. 49: the motor score is a 100-point scale from five key muscles in each of four limbs. 112 is the sum of the two sides’ 56.']
  },
  {
    id: 'joa-cervical', title: 'JOA score: cervical myelopathy (17 points)', sub: 'Hands, walking, sensation and bladder', group: 'spine',
    fields: [
      { id: 'arm', kind: 'choice', label: 'I. Upper limb function', options: [
        { label: 'Cannot eat with chopsticks or a spoon', value: 0 }, { label: 'Spoon is possible, chopsticks are not', value: 1 },
        { label: 'Chopsticks possible but inadequate', value: 2 }, { label: 'Chopsticks possible but awkward', value: 3 }, { label: 'Normal', value: 4 }] },
      { id: 'leg', kind: 'choice', label: 'II. Lower limb function', options: [
        { label: 'Cannot walk', value: 0 }, { label: 'Needs a cane or aid on flat ground', value: 1 }, { label: 'Needs a cane or aid on stairs', value: 2 },
        { label: 'Walks without aid, but slowly', value: 3 }, { label: 'Normal', value: 4 }] },
      { id: 'sensArm', kind: 'choice', label: 'III A. Sensation: upper limb', options: sensOpts },
      { id: 'sensLeg', kind: 'choice', label: 'III B. Sensation: lower limb', options: sensOpts },
      { id: 'sensTrunk', kind: 'choice', label: 'III C. Sensation: trunk', options: sensOpts },
      { id: 'bladder', kind: 'choice', label: 'IV. Bladder function', options: [
        { label: 'Complete retention', value: 0 }, { label: 'Severe disturbance', sub: 'inadequate emptying, straining, dribbling', value: 1 },
        { label: 'Mild disturbance', sub: 'frequency or hesitancy', value: 2 }, { label: 'Normal', value: 3 }] }
    ],
    compute: joa17, refs: ['apley10-ch17'],
    caveat: 'The upper-limb item is written around chopsticks. Use the same test for the same patient each visit.',
    check: ['Every item and point (4 + 4 + 6 + 3 = 17) copied from Apley 10e, Box 17.1 (p. 476). Apley prints no severity bands, so none are given here.']
  }
];
