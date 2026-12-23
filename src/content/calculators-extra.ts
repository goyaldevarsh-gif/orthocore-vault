/**
 * More scores and calculators for knee and hip arthroplasty: perioperative risk, frailty, delirium,
 * kidney function, hip and spine measurements, the gap planner, and score-only entry for licensed
 * outcome questionnaires (the app never reproduces their questions: you type the total).
 *
 * Each carries `check` notes that say where the items were read.
 */
import type { Calculator, CalcResult, Values, Field } from './calculators';
import { GAP_GRID } from './gaps';

const allSet = (v: Values, ids: string[]) => ids.every((id) => v[id] !== undefined && !Number.isNaN(v[id]));
const rd1 = (n: number) => Math.round(n * 10) / 10;
const YES = (id: string, label: string, help?: string): Field => ({ id, kind: 'yesno', label, help });

// ---------------------------------------------------------------- Caprini 2005
const CAPRINI: [string, string, number][] = [
  ['c_minor', 'Minor surgery planned', 1], ['c_bmi', 'BMI over 25', 1], ['c_swollen', 'Swollen legs now', 1], ['c_varicose', 'Varicose veins', 1],
  ['c_preg', 'Pregnant or within 1 month after delivery', 1], ['c_abort', 'Unexplained or recurrent spontaneous abortion', 1], ['c_ocp', 'Oral contraceptive or hormone replacement', 1],
  ['c_sepsis', 'Sepsis in the last month', 1], ['c_lung', 'Serious lung disease including pneumonia in the last month', 1], ['c_copd', 'Abnormal lung function (COPD)', 1],
  ['c_mi', 'Acute myocardial infarction', 1], ['c_chf', 'Heart failure in the last month', 1], ['c_ibd', 'History of inflammatory bowel disease', 1], ['c_bedmed', 'Medical patient at bed rest', 1],
  ['c_arthro', 'Arthroscopic surgery', 2], ['c_major', 'Major open surgery over 45 minutes', 2], ['c_lap', 'Laparoscopic surgery over 45 minutes', 2], ['c_cancer', 'Malignancy, present or past', 2],
  ['c_bed72', 'Confined to bed over 72 hours', 2], ['c_cast', 'Immobilising plaster cast', 2], ['c_cvc', 'Central venous access', 2],
  ['c_vte', 'Previous DVT or pulmonary embolism', 3], ['c_fhvte', 'Family history of VTE', 3], ['c_fvl', 'Factor V Leiden', 3], ['c_pt', 'Prothrombin 20210A', 3], ['c_la', 'Lupus anticoagulant', 3],
  ['c_acl', 'Anticardiolipin antibodies', 3], ['c_hcy', 'Raised serum homocysteine', 3], ['c_hit', 'Heparin-induced thrombocytopenia', 3], ['c_thromb', 'Other inherited or acquired thrombophilia', 3],
  ['c_stroke', 'Stroke in the last month', 5], ['c_tja', 'Elective major lower-limb arthroplasty', 5], ['c_fx', 'Hip, pelvis or leg fracture in the last month', 5], ['c_multi', 'Multiple trauma in the last month', 5], ['c_sci', 'Acute spinal cord injury in the last month', 5]
];
export function caprini(v: Values): CalcResult | null {
  if (!allSet(v, ['c_age', ...CAPRINI.map((c) => c[0])])) return null;
  const t = (v.c_age ?? 0) + CAPRINI.reduce((s, [k, , w]) => s + (v[k] ?? 0) * w, 0);
  const band = t <= 1 ? 'Low risk' : t === 2 ? 'Moderate risk' : t <= 4 ? 'High risk' : 'Highest risk (5 or more)';
  return {
    value: `Caprini ${t}`, headline: band, tone: t >= 5 ? 'warn' : 'ok',
    lines: [
      'Bands: 0 to 1 low, 2 moderate, 3 to 4 high, 5 or more highest.',
      'A knee or hip replacement scores 5 on its own, so every patient reaches the top band. Use the score to see what else is adding risk (age, past clot, cancer, thrombophilia), then follow your VTE protocol.'
    ]
  };
}

// ---------------------------------------------------------------- Padua
const PADUA: [string, string, number][] = [
  ['p_cancer', 'Active cancer (metastases, or chemotherapy or radiotherapy in the last 6 months)', 3], ['p_vte', 'Previous VTE', 3], ['p_mob', 'Reduced mobility (bed rest with bathroom privileges for at least 3 days)', 3],
  ['p_thromb', 'Known thrombophilia', 3], ['p_trauma', 'Recent trauma or surgery (within 1 month)', 2], ['p_age', 'Age 70 or over', 1], ['p_hf', 'Heart or respiratory failure', 1],
  ['p_mi', 'Acute myocardial infarction or ischaemic stroke', 1], ['p_inf', 'Acute infection or rheumatological disorder', 1], ['p_bmi', 'BMI 30 or over', 1], ['p_horm', 'Hormonal treatment now', 1]
];
export function padua(v: Values): CalcResult | null {
  if (!allSet(v, PADUA.map((p) => p[0]))) return null;
  const t = PADUA.reduce((s, [k, , w]) => s + (v[k] ?? 0) * w, 0);
  return {
    value: `Padua ${t}`, headline: t >= 4 ? 'High risk of VTE (4 or more)' : 'Low risk of VTE (under 4)', tone: t >= 4 ? 'warn' : 'ok',
    lines: ['Built for medical inpatients, not for joint replacement. Use Caprini or your unit’s protocol around the operation; Padua is useful for a patient who stays on a medical ward.']
  };
}

// ---------------------------------------------------------------- STOP-Bang
const STOP = ['snore', 'tired', 'observed', 'pressure', 'bmi35', 'age50', 'neck', 'male'];
export function stopBang(v: Values): CalcResult | null {
  if (!allSet(v, STOP)) return null;
  const t = STOP.reduce((s, k) => s + (v[k] ?? 0), 0);
  const band = t >= 5 ? 'High risk of obstructive sleep apnoea' : t >= 3 ? 'Intermediate risk' : 'Low risk';
  return { value: `STOP-Bang ${t}`, headline: band, tone: t >= 3 ? 'warn' : 'ok', lines: ['0 to 2 low, 3 to 4 intermediate, 5 to 8 high.', t >= 3 ? 'Tell the anaesthetist before surgery. Plan monitoring and opioid-sparing analgesia.' : 'Low score. Ask again if the history changes.'] };
}

// ---------------------------------------------------------------- 4AT
export function fourAt(v: Values): CalcResult | null {
  if (!allSet(v, ['a1', 'a2', 'a3', 'a4'])) return null;
  const t = (v.a1 ?? 0) + (v.a2 ?? 0) + (v.a3 ?? 0) + (v.a4 ?? 0);
  return {
    value: `4AT ${t}`,
    headline: t >= 4 ? 'Possible delirium (4 or more)' : t >= 1 ? 'Possible cognitive impairment (1 to 3)' : 'Delirium or severe cognitive impairment unlikely (0)',
    tone: t >= 4 ? 'warn' : 'ok',
    lines: ['A screening score, not a diagnosis. A score of 4 or more needs a full delirium assessment. A score of 0 can still hide delirium if item 4 could not be checked.']
  };
}

// ---------------------------------------------------------------- Clinical Frailty Scale
const CFS_TEXT = ['', 'Very fit', 'Fit', 'Managing well', 'Living with very mild frailty', 'Living with mild frailty', 'Living with moderate frailty', 'Living with severe frailty', 'Living with very severe frailty', 'Terminally ill'];
export function cfs(v: Values): CalcResult | null {
  if (v.cfs === undefined) return null;
  const s = v.cfs;
  return {
    value: `CFS ${s}`, headline: CFS_TEXT[s], tone: s >= 5 ? 'warn' : 'ok',
    lines: [s >= 5 ? 'Frail (5 or more): expect a higher risk of delirium, complications and a longer stay. Plan early and involve geriatric or rehabilitation teams.' : 'Not frail (under 5).', 'Score from what the patient was like two weeks ago, not at their worst.']
  };
}

// ---------------------------------------------------------------- Cockcroft–Gault
export function cockcroft(v: Values): CalcResult | null {
  if (!allSet(v, ['cgAge', 'cgWt', 'cgSex', 'cgCr', 'cgUnit']) || (v.cgCr ?? 0) <= 0) return null;
  const k = (140 - (v.cgAge ?? 0)) * (v.cgWt ?? 0);
  const female = v.cgSex === 1;
  const cr = v.cgUnit === 0
    ? (k * (female ? 1.04 : 1.23)) / (v.cgCr ?? 1)
    : (k * (female ? 0.85 : 1)) / (72 * (v.cgCr ?? 1));
  const r = Math.round(cr);
  return {
    value: `${r} mL/min`,
    headline: r >= 90 ? 'Normal' : r >= 60 ? 'Mildly reduced' : r >= 30 ? 'Moderately reduced' : r >= 15 ? 'Severely reduced' : 'Kidney failure range',
    tone: r < 30 ? 'warn' : 'ok',
    lines: ['Cockcroft–Gault creatinine clearance with actual body weight. It over-estimates in obese and oedematous patients.', 'Use it for drug dosing as each drug’s label directs (many antibiotics and anticoagulants have kidney-based limits).']
  };
}

// ---------------------------------------------------------------- RCRI
const RCRI = ['r_ihd', 'r_chf', 'r_cva', 'r_ins', 'r_cr', 'r_surg'];
export function rcri(v: Values): CalcResult | null {
  if (!allSet(v, RCRI)) return null;
  const t = RCRI.reduce((s, k) => s + (v[k] ?? 0), 0);
  return {
    value: `RCRI ${t}`, headline: t === 0 ? 'Class I: lowest risk' : t === 1 ? 'Class II' : t === 2 ? 'Class III' : 'Class IV: highest risk', tone: t >= 2 ? 'warn' : 'ok',
    lines: ['Counts six risk factors for a major cardiac event after non-cardiac surgery. The more factors, the higher the risk.', 'Joint replacement is not a high-risk operation in this index, so the surgery item is usually No. The percentage risks differ between studies and are not given here.']
  };
}

// ---------------------------------------------------------------- Canal flare index
export function canalFlare(v: Values): CalcResult | null {
  if (!allSet(v, ['cfi20', 'cfiIs']) || (v.cfiIs ?? 0) <= 0) return null;
  const r = Math.round(((v.cfi20 ?? 0) / (v.cfiIs ?? 1)) * 100) / 100;
  const type = r >= 4.7 ? 'Champagne-flute canal' : r < 3 ? 'Stovepipe canal' : 'Normal canal';
  return {
    value: `CFI ${r.toFixed(2)}`, headline: type, tone: r > 4.7 || r < 3 ? 'warn' : 'ok',
    lines: [
      'Canal flare index = canal width 20 mm above the top of the lesser trochanter ÷ canal width at the isthmus. Under 3 stovepipe, 3 to 4.7 normal, over 4.7 champagne flute.',
      r < 3 ? 'A stovepipe canal fits Dorr C: a stem must be chosen for a wide parallel canal, and cementless fixation is less favourable (Campbell).' : r > 4.7 ? 'A champagne-flute canal fits Dorr A: strong proximal bone. Distal engagement alone risks a fracture (Campbell).' : 'A normal canal suits most stems.'
    ]
  };
}

// ---------------------------------------------------------------- Spinopelvic
export function spinopelvic(v: Values): CalcResult | null {
  if (!allSet(v, ['pt', 'ss'])) return null;
  const pi = rd1((v.pt ?? 0) + (v.ss ?? 0));
  const lines = [`Pelvic incidence = pelvic tilt + sacral slope = ${v.pt}° + ${v.ss}° = ${pi}°. It is fixed for the individual.`];
  let warn = false;
  if (v.ll !== undefined && !Number.isNaN(v.ll)) {
    const m = rd1(pi - (v.ll ?? 0));
    lines.push(`PI − lumbar lordosis = ${m > 0 ? '+' : ''}${m}°. Within ±10° the spine fits the pelvis; more than +10° is a mismatch (flat back) and tends to come with a high pelvic tilt.`);
    if (Math.abs(m) > 10) warn = true;
  }
  if (v.ssSit !== undefined && !Number.isNaN(v.ssSit)) {
    const d = rd1((v.ss ?? 0) - (v.ssSit ?? 0));
    const pat = d < 10 ? 'stiff' : d > 30 ? 'hypermobile' : 'normal';
    lines.push(`Sacral slope change standing to sitting = ${d}°: ${pat} (under 10° stiff, 10° to 30° normal, over 30° hypermobile). Use the matching row of Campbell Table 3.1 in the cup position check.`);
    if (pat !== 'normal') warn = true;
  }
  return { value: `PI ${pi}°`, headline: warn ? 'Spine–pelvis pattern may change the safe cup position' : 'No spinopelvic warning from these numbers', tone: warn ? 'warn' : 'ok', lines };
}

// ---------------------------------------------------------------- Gap planner
const GS = [{ label: 'Tight', value: -1 }, { label: 'Good', value: 0 }, { label: 'Loose', value: 1 }];
export function gapPlanner(v: Values): CalcResult | null {
  if (v.gapExt === undefined || v.gapFlex === undefined) return null;
  const cell = GAP_GRID.find((c) => c.ext === v.gapExt && c.flex === v.gapFlex);
  if (!cell) return null;
  return {
    value: cell.act, headline: cell.see, tone: cell.where === 'done' ? 'ok' : 'warn',
    lines: [...cell.steps, ...(cell.trap ? [`Trap: ${cell.trap}`] : []), 'The same grid is in the Gap balancing topic, with figures.']
  };
}

// ---------------------------------------------------------------- Score-only entry for licensed questionnaires
export function oxfordScore(v: Values): CalcResult | null {
  if (v.oxs === undefined || (v.oxs ?? -1) < 0 || (v.oxs ?? 0) > 48) return null;
  const s = v.oxs ?? 0;
  const band = s >= 42 ? 'Best band (42 to 48)' : s >= 34 ? 'Second band (34 to 41)' : s >= 27 ? 'Third band (27 to 33)' : 'Lowest band (0 to 26)';
  const lines = ['Four bands from Kalairajah 2005: 42 to 48 best, 34 to 41, 27 to 33, and 0 to 26 worst. They were made for the hip score.'];
  if (v.oxPre !== undefined && !Number.isNaN(v.oxPre)) lines.push(`Change from before surgery: ${s - (v.oxPre ?? 0) > 0 ? '+' : ''}${s - (v.oxPre ?? 0)} points.`);
  return { value: `${s} / 48`, headline: band, tone: s >= 34 ? 'ok' : 'warn', lines };
}
export function womacNorm(v: Values): CalcResult | null {
  if (!allSet(v, ['wp', 'ws', 'wf'])) return null;
  const p = (v.wp ?? 0) / 20 * 100, st = (v.ws ?? 0) / 8 * 100, f = (v.wf ?? 0) / 68 * 100, tot = ((v.wp ?? 0) + (v.ws ?? 0) + (v.wf ?? 0)) / 96 * 100;
  return {
    value: `Total ${rd1(tot)} / 100`, headline: 'Higher is worse (Likert 3.1 version)', tone: tot >= 50 ? 'warn' : 'ok',
    lines: [`Pain ${rd1(p)}, stiffness ${rd1(st)}, function ${rd1(f)} (each scaled to 100).`, 'Raw ranges: pain 0 to 20, stiffness 0 to 8, function 0 to 68, total 0 to 96. Some units report 100 as best: check which direction your unit uses before comparing.']
  };
}
export function fjs12(v: Values): CalcResult | null {
  if (v.fjs === undefined || (v.fjs ?? 0) < 12 || (v.fjs ?? 0) > 60) return null;
  const s = rd1(100 - (((v.fjs ?? 0) - 12) / 48) * 100);
  return { value: `FJS ${s}`, headline: s >= 80 ? 'The patient is rarely aware of the joint' : s >= 50 ? 'Sometimes aware of the joint' : 'Often aware of the joint', tone: s >= 50 ? 'ok' : 'warn', lines: ['Sum of the 12 items (each 1 never to 5 mostly) converted so that 100 means the joint is forgotten.', 'The descriptive wording is only a guide; the score is meant to be compared between groups and over time.'] };
}
export function kss1989(v: Values): CalcResult | null {
  if (!allSet(v, ['kssK', 'kssF'])) return null;
  const band = (x: number) => x >= 80 ? 'excellent' : x >= 70 ? 'good' : x >= 60 ? 'fair' : 'poor';
  return {
    value: `Knee ${v.kssK} · Function ${v.kssF}`, headline: `Knee score ${band(v.kssK ?? 0)}, function score ${band(v.kssF ?? 0)}`, tone: (v.kssK ?? 0) >= 70 && (v.kssF ?? 0) >= 70 ? 'ok' : 'warn',
    lines: ['Knee Society clinical rating system (1989): the knee score (pain, movement, stability, minus deductions) and the function score (walking, stairs, minus deductions) are kept separate, 0 to 100 each.', 'Bands: 80 to 100 excellent, 70 to 79 good, 60 to 69 fair, under 60 poor. This is not the 2011 Knee Society Score, which is licensed.']
  };
}

const CFS_OPTS = [1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => ({ label: `${n}. ${CFS_TEXT[n]}`, value: n }));

export const EXTRA_CALCULATORS: Calculator[] = [
  {
    id: 'caprini', title: 'Caprini VTE risk score', sub: 'Risk of clot around surgery (2005 model)', group: 'periop',
    fields: [
      { id: 'c_age', kind: 'choice', label: 'Age', options: [{ label: 'Under 41', value: 0 }, { label: '41 to 60', value: 1 }, { label: '61 to 74', value: 2 }, { label: '75 or over', value: 3 }] },
      ...CAPRINI.map(([id, label, w]) => YES(id, `${label} (${w})`))
    ],
    compute: caprini, refs: ['zhou-2018', 'caprini-2005'],
    check: ['Items and points read in Zhou 2018 (free full text). Bands differ: the 2005 model calls 2 moderate and 3 to 4 high; the ACCP version calls 1 to 2 low and 3 to 4 moderate. Both call 5 or more the top band.']
  },
  {
    id: 'padua', title: 'Padua prediction score', sub: 'VTE risk in medical inpatients', group: 'periop',
    fields: PADUA.map(([id, label, w]) => YES(id, `${label} (${w})`)),
    compute: padua, refs: ['zhou-2018', 'padua-2010'],
    check: ['Items, points and the limit of 4 read in Zhou 2018 (free full text). Not an arthroplasty tool.']
  },
  {
    id: 'stop-bang', title: 'STOP-Bang', sub: 'Obstructive sleep apnoea screen before surgery', group: 'periop',
    fields: [
      YES('snore', 'Do you snore loudly (louder than talking, or heard through a closed door)?'), YES('tired', 'Do you often feel tired or sleepy in the daytime?'),
      YES('observed', 'Has anyone seen you stop breathing in your sleep?'), YES('pressure', 'High blood pressure, or on treatment for it?'),
      YES('bmi35', 'BMI over 35?'), YES('age50', 'Age over 50?'), YES('neck', 'Neck circumference over 40 cm?'), YES('male', 'Male sex?')
    ],
    compute: stopBang, refs: ['insall-6e-ch185', 'chung-2008'],
    check: ['The eight questions were read in Insall & Scott 6th ed., ch. 185, Table 185.2. The bands (0 to 2, 3 to 4, 5 to 8) were not in that table: confirm them.']
  },
  {
    id: '4at', title: '4AT delirium screen', sub: 'Quick bedside screen for delirium', group: 'periop',
    fields: [
      { id: 'a1', kind: 'choice', label: 'Alertness', options: [{ label: 'Normal', sub: 'Fully alert, not agitated', value: 0 }, { label: 'Mild sleepiness for under 10 seconds after waking, then normal', value: 0 }, { label: 'Clearly abnormal', value: 4 }] },
      { id: 'a2', kind: 'choice', label: 'AMT4: age, date of birth, place, year', options: [{ label: 'No mistakes', value: 0 }, { label: '1 mistake', value: 1 }, { label: '2 or more mistakes, or untestable', value: 2 }] },
      { id: 'a3', kind: 'choice', label: 'Attention: say the months backwards from December', options: [{ label: 'Seven months or more correct', value: 0 }, { label: 'Fewer than 7 months, or refuses to start', value: 1 }, { label: 'Untestable', sub: 'Too unwell, drowsy or inattentive to start', value: 2 }] },
      { id: 'a4', kind: 'choice', label: 'Acute change or fluctuating course', help: 'In alertness, thinking or behaviour over the last 2 weeks and still present in the last 24 hours.', options: [{ label: 'No', value: 0 }, { label: 'Yes', value: 4 }] }
    ],
    compute: fourAt, refs: ['bellelli-2014'],
    check: ['Items, points and limits read in the official 4AT user guide (the4at.com).']
  },
  {
    id: 'cfs', title: 'Clinical Frailty Scale', sub: 'Frailty before joint replacement, 1 to 9', group: 'periop',
    fields: [{ id: 'cfs', kind: 'choice', label: 'Which describes the patient best two weeks ago?', options: CFS_OPTS }],
    compute: cfs, refs: ['rockwood-2005'],
    check: ['Level names are paraphrased from the Clinical Frailty Scale (Rockwood). The full descriptions and pictures are licensed for clinical use by Dalhousie University; read them there. Not read in a supplied source.']
  },
  {
    id: 'cockcroft-gault', title: 'Creatinine clearance (Cockcroft–Gault)', sub: 'Kidney function for drug dosing', group: 'periop',
    fields: [
      { id: 'cgAge', kind: 'number', label: 'Age', unit: 'years' }, { id: 'cgWt', kind: 'number', label: 'Weight', unit: 'kg', step: 0.5 },
      { id: 'cgSex', kind: 'choice', label: 'Sex', options: [{ label: 'Male', value: 0 }, { label: 'Female', value: 1 }] },
      { id: 'cgUnit', kind: 'choice', label: 'Creatinine unit', options: [{ label: 'µmol/L', value: 0 }, { label: 'mg/dL', value: 1 }] },
      { id: 'cgCr', kind: 'number', label: 'Serum creatinine', unit: 'as chosen', step: 0.01 }
    ],
    compute: cockcroft, refs: ['cockcroft-1976'],
    check: ['Formula (140 − age) × weight × 1.23 (male) or 1.04 (female) ÷ creatinine in µmol/L, or ÷ (72 × creatinine in mg/dL) with × 0.85 for women, is from memory of Cockcroft and Gault 1976. The descriptive bands are the usual kidney-function ranges, used here only as a guide.']
  },
  {
    id: 'rcri', title: 'Revised Cardiac Risk Index', sub: 'Cardiac risk before non-cardiac surgery', group: 'periop',
    fields: [
      YES('r_ihd', 'Ischaemic heart disease (past heart attack, angina, positive stress test, nitrate use or Q waves)?'), YES('r_chf', 'History of heart failure?'),
      YES('r_cva', 'History of stroke or TIA?'), YES('r_ins', 'Diabetes treated with insulin?'), YES('r_cr', 'Serum creatinine over 2 mg/dL (177 µmol/L)?'),
      YES('r_surg', 'High-risk surgery (inside the abdomen or chest, or above the groin vessels)?', 'Joint replacement is not one of these.')
    ],
    compute: rcri, refs: ['parvizi-pji-2014', 'lee-1999'],
    check: ['Five patient factors and the creatinine limit of 2 mg/dL read in Springer & Parvizi, ch. 4, Table 4.2. The surgery item is from the 1999 paper, which was not opened. Event percentages were left out on purpose because they differ between studies.']
  },
  {
    id: 'canal-flare-index', title: 'Canal flare index', sub: 'Shape of the proximal femoral canal', group: 'hip',
    figures: [{ src: 'figures/cls-dorr.webp', caption: 'Dorr type A, B and C femurs: the canal shape the index puts a number on.', credit: 'Courtesy: Campbell’s Operative Orthopaedics (Elsevier, 2021), chapter 3, Arthroplasty of the Hip (Harkess JW, Crockarell JR Jr), Figure 3.3, p. 181. (From Dorr LD et al., Bone 14:231, 1993.)' }],
    fields: [
      { id: 'cfi20', kind: 'number', label: 'Canal width 20 mm above the top of the lesser trochanter', unit: 'mm', step: 0.5 },
      { id: 'cfiIs', kind: 'number', label: 'Canal width at the isthmus', unit: 'mm', step: 0.5 }
    ],
    compute: canalFlare, refs: ['oba-2016', 'noble-1988', 'campbell-2021-ch3'], topic: 'hip-osteoarthritis-tha',
    check: ['Limits (under 3, 3 to 4.7, 4.7 or more) read in Oba 2016 (free full text). The measuring level, 20 mm above the lesser trochanter, is from Noble 1988, which was not opened: confirm it. The Dorr links are in Campbell ch. 3.']
  },
  {
    id: 'spinopelvic', title: 'Spinopelvic numbers', sub: 'Pelvic incidence, mismatch and mobility', group: 'hip',
    fields: [
      { id: 'pt', kind: 'number', label: 'Pelvic tilt, standing', unit: '°' }, { id: 'ss', kind: 'number', label: 'Sacral slope, standing', unit: '°' },
      { id: 'll', kind: 'number', label: 'Lumbar lordosis, standing (optional)', unit: '°' }, { id: 'ssSit', kind: 'number', label: 'Sacral slope, sitting (optional)', unit: '°' }
    ],
    figures: [{ src: 'figures/camp-hip-3-42-pelvic-incidence.webp', caption: 'Pelvic incidence: from the middle of the femoral heads to the middle of the S1 plate, against a line at right angles to that plate.', credit: 'Courtesy: Campbell’s Operative Orthopaedics (Elsevier, 2021), chapter 3, Arthroplasty of the Hip (Harkess JW, Crockarell JR Jr), Figure 3.42.' }],
    compute: spinopelvic, refs: ['lum-2020', 'pagan-2024', 'stefl-2017', 'campbell-2021-ch3'],
    check: ['Sacral slope limits (under 10° stiff, 10° to 30° normal, over 30° hypermobile) read in Lum 2020. PI = PT + SS and the 10° mismatch limit read in Pagan 2024. Both are free full text. Campbell ch. 3 Table 3.1 gives the cup targets.']
  },
  {
    id: 'gap-planner', title: 'Gap planner', sub: 'Extension and flexion gap: what to change', group: 'knee',
    fields: [
      { id: 'gapExt', kind: 'choice', label: 'Extension gap with the trial in', options: GS },
      { id: 'gapFlex', kind: 'choice', label: 'Flexion gap with the trial in', options: GS }
    ],
    compute: gapPlanner, refs: ['campbell-2021-ch7', 'insall-6e-ch151'], topic: 'tka-gap-balancing'
  },
  {
    id: 'oxford-score', title: 'Oxford Knee or Hip Score', sub: 'Type in the total (0 to 48) to read the band and the change', group: 'scores',
    fields: [
      { id: 'oxs', kind: 'number', label: 'Total score now', unit: '/ 48' },
      { id: 'oxPre', kind: 'number', label: 'Total before surgery (optional)', unit: '/ 48' }
    ],
    compute: oxfordScore, refs: ['oxford-bands-2013', 'collins-2011', 'murray-2007'],
    check: ['The questionnaire is owned by Oxford University Innovation and licensed, so its twelve questions are not reproduced. This tool only reads a total you type. Range 0 to 48 read in Collins 2011, bands read in PMC3825899, which quotes Kalairajah 2005. Other bands are in use, so compare the number, not only the band.'],
    caveat: 'Higher is better (48 is best) in the current scoring. Older papers used the reverse.'
  },
  {
    id: 'womac-normalised', title: 'WOMAC: scale your totals', sub: 'Type in the three sub-scale totals (Likert 3.1)', group: 'scores',
    fields: [
      { id: 'wp', kind: 'number', label: 'Pain total (5 items)', unit: '/ 20' },
      { id: 'ws', kind: 'number', label: 'Stiffness total (2 items)', unit: '/ 8' },
      { id: 'wf', kind: 'number', label: 'Physical function total (17 items)', unit: '/ 68' }
    ],
    compute: womacNorm, refs: ['collins-2011', 'bellamy-1988'],
    check: ['WOMAC is licensed, so the questions are not reproduced. Item counts and ranges (pain 0 to 20, stiffness 0 to 8, function 0 to 68) read in Collins 2011 (free full text).']
  },
  {
    id: 'fjs-12', title: 'Forgotten Joint Score (FJS-12)', sub: 'Type in the sum of the 12 answers (12 to 60)', group: 'scores',
    fields: [{ id: 'fjs', kind: 'number', label: 'Sum of the 12 items', unit: '12 to 60' }],
    compute: fjs12, refs: ['behrend-2012'],
    check: ['Conversion 100 − (sum − 12) ÷ 48 × 100 and the 1 (never) to 5 (mostly) answer scale are from memory of Behrend 2012. Check the paper and the licence terms before using the questionnaire itself.']
  },
  {
    id: 'kss-1989', title: 'Knee Society clinical rating (1989)', sub: 'Type in the knee score and the function score', group: 'scores',
    fields: [
      { id: 'kssK', kind: 'number', label: 'Knee score', unit: '/ 100' },
      { id: 'kssF', kind: 'number', label: 'Function score', unit: '/ 100' }
    ],
    compute: kss1989, refs: ['insall-1989'],
    check: ['Only the two totals and the bands (80, 70, 60) are used, from memory of Insall 1989. The 2011 Knee Society Score and the full item sheets are licensed and are not included.']
  }
];
