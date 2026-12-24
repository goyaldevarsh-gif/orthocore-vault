/**
 * Metabolic bone and rheumatology calculators. Filed under General in the Tools page (see docs/TOOLS.md).
 * Every cut-off here is a number printed in an opened source; licensed tools are not rebuilt.
 */
import type { Calculator, CalcResult, Values } from './calculators';

const rd2 = (n: number) => Math.round(n * 100) / 100;
const has = (v: Values, id: string) => v[id] !== undefined && !Number.isNaN(v[id]);

const band = (t: number) => (t < -2.5 ? 'osteoporosis range (below −2.5)' : t < -1 ? 'osteopenia range (−1.0 to −2.5)' : 'normal bone mass (above −1.0)');

/** SD score = (measured BMD − reference mean) / reference SD. */
export function tScore(v: Values): CalcResult | null {
  if (!has(v, 'bmd') || !has(v, 'youngMean') || !has(v, 'sd')) return null;
  const sd = v.sd as number;
  if (sd <= 0) return null;
  const t = rd2(((v.bmd as number) - (v.youngMean as number)) / sd);
  const lines = [`T-score ${t}: ${band(t)}.`, 'WHO bands as printed in Apley & Solomon ch. 7: osteoporosis below −2.5, osteopenia −1.0 to −2.5, normal above −1.0.'];
  let z: number | undefined;
  if (has(v, 'ageMean')) {
    z = rd2(((v.bmd as number) - (v.ageMean as number)) / sd);
    lines.push(`Z-score ${z}: standard deviations from the mean of people the same age. A low Z-score asks for a search for a secondary cause (hyperparathyroidism, cancer, steroid excess).`);
  }
  lines.push('The DXA report prints the T-score already. Use this only to check a number or a reference range. Bone density is only one risk factor: decide treatment with a fracture-risk tool as well.');
  return { value: `T ${t}`, headline: t < -2.5 ? 'Osteoporosis range' : t < -1 ? 'Osteopenia range' : 'Normal bone mass', tone: t < -2.5 ? 'op' : t < -1 ? 'warn' : 'ok', lines };
}


/** ACR/EULAR 2010 RA classification score, in our own wording of the table printed in Pisetsky and Ward 2012. */
export function ra2010(v: Values): CalcResult | null {
  if (!has(v, 'joints') || !has(v, 'sero') || !has(v, 'acute') || !has(v, 'dur')) return null;
  const total = (v.joints as number) + (v.sero as number) + (v.acute as number) + (v.dur as number);
  const yes = total >= 6;
  return {
    value: `${total} of 10`, headline: yes ? 'Classified as rheumatoid arthritis (6 or more)' : 'Below 6: not classified as RA by these criteria', tone: yes ? 'op' : 'ok',
    lines: [
      `Joints ${v.joints}, serology ${v.sero}, acute-phase reactants ${v.acute}, duration ${v.dur}: total ${total}.`,
      yes ? 'A score of 6 or more classifies the patient as having RA.' : 'A lower score does not rule RA out: a patient can be reassessed later, and the clinical picture decides.',
      'These are classification criteria. They do not replace the clinical diagnosis. Read the original criteria paper for who they apply to and for the RF and anti-CCP cut-offs.'
    ]
  };
}

/** CDAI = TJC28 + SJC28 + patient global + evaluator global. SDAI adds CRP (mg/dL). Cut-offs as printed in Reumatologia 2022. */
export function cdaiSdai(v: Values): CalcResult | null {
  if (!has(v, 'tjc') || !has(v, 'sjc') || !has(v, 'pga') || !has(v, 'ega')) return null;
  if ((v.tjc as number) > 28 || (v.sjc as number) > 28 || (v.pga as number) > 10 || (v.ega as number) > 10) return null;
  const cdai = rd2((v.tjc as number) + (v.sjc as number) + (v.pga as number) + (v.ega as number));
  const cb = cdai < 2.8 ? 'remission' : cdai <= 10 ? 'low activity' : cdai <= 22 ? 'moderate activity' : 'high activity';
  const lines = [`CDAI ${cdai}: ${cb}. (Remission below 2.8, low up to 10, moderate up to 22, high above 22.)`];
  let sdai: number | undefined;
  if (has(v, 'crp')) {
    sdai = rd2(cdai + (v.crp as number));
    const sb = sdai < 3.3 ? 'remission' : sdai <= 11 ? 'low activity' : sdai <= 26 ? 'moderate activity' : 'high activity';
    lines.push(`SDAI ${sdai}: ${sb}. (Remission below 3.3, low up to 11, moderate up to 26, high above 26.)`);
  }
  lines.push('Counts use 28 joints. The patient and evaluator scores are on a 0 to 10 scale. CRP is in mg/dL.', 'Use the same score each visit. Tender joints can also come from old damage, so look at the swollen count too.');
  const act = cdai > 22 ? 'op' : cdai > 10 ? 'warn' : 'ok';
  return { value: `CDAI ${cdai}${sdai !== undefined ? ` · SDAI ${sdai}` : ''}`, headline: `Disease activity: ${cb} (CDAI)`, tone: act, lines };
}

/** ACR/EULAR 2015 gout classification, in our own wording of the table in Neogi et al. */
export function gout2015(v: Values): CalcResult | null {
  if (!has(v, 'entry')) return null;
  if (v.entry === 0) return { value: 'Not applicable', headline: 'Entry criterion not met', tone: 'ok', lines: ['The criteria apply only after at least one episode of swelling, pain or tenderness in a peripheral joint or bursa.'] };
  if (v.msu === 1) return { value: 'Gout', headline: 'Classified as gout: crystals found', tone: 'op', lines: ['Urate crystals in a symptomatic joint or bursa (synovial fluid) or in a tophus are sufficient. No scoring is needed.'] };
  const keys = ['pattern', 'chars', 'course', 'tophus', 'urate', 'fluid', 'dcs', 'erosion'];
  if (!has(v, 'msu') || keys.some((k) => !has(v, k))) return null;
  const total = keys.reduce((a, k) => a + (v[k] as number), 0);
  const yes = total >= 8;
  return {
    value: `${total}`, headline: yes ? 'Classified as gout (8 or more)' : 'Below 8: not classified as gout by these criteria', tone: yes ? 'op' : 'ok',
    lines: [
      `Total score ${total}. A score of 8 or more is required.`,
      'Score the serum urate when the patient was not on urate-lowering treatment and was beyond 4 weeks from the start of an attack, if you can. Use the highest value.',
      'Marking “crystals found” is a shortcut that classifies without scoring. Absent crystals on a proper polarised-light exam take 2 points off.',
      'These are classification criteria, not a diagnostic test. In the source validation set the sensitivity was 0.92 and specificity 0.89.'
    ]
  };
}


/** Ranawat and Redlund-Johnell cut-offs as printed in Measurements in MSK Radiology ch. 6 (Roche). */
export function craniocervical(v: Values): CalcResult | null {
  if (!has(v, 'male')) return null;
  const male = v.male === 1;
  const lines: string[] = [];
  let abnormal = false; let any = false;
  if (has(v, 'ranawat')) {
    any = true;
    const cut = male ? 15 : 13; const bad = (v.ranawat as number) < cut;
    abnormal = abnormal || bad;
    lines.push(`Ranawat ${v.ranawat} mm: ${bad ? `below ${cut} mm, suggests basilar invagination` : `${cut} mm or more, not suggestive`}. (Average ${male ? '17' : '15'} mm.)`);
  }
  if (has(v, 'rj')) {
    any = true;
    const cut = male ? 34 : 29; const bad = (v.rj as number) < cut;
    abnormal = abnormal || bad;
    lines.push(`Redlund-Johnell ${v.rj} mm: ${bad ? `below ${cut} mm, suggests basilar invagination` : `${cut} mm or more, not suggestive`}. (Average ${male ? '41.6' : '37.1'} mm.)`);
  }
  if (!any) return null;
  lines.push(abnormal ? 'If any method suggests basilar invagination or is equivocal, get CT and MRI.' : 'Normal values do not exclude it: about 6% of rheumatoid basilar invagination is missed even with three methods. Image further if there are symptoms.', 'Plain film values differ from CT values (magnification).');
  return { headline: abnormal ? 'Suggests basilar invagination' : 'Not suggestive on these lines', tone: abnormal ? 'op' : 'ok', lines };
}


/** Calcium x phosphate product: Apley ch. 7 Table 7.2 prints under 2.4 mmol/L (squared units) for osteomalacia and above 2.4 for osteoporosis. */
export function caPhosphate(v: Values): CalcResult | null {
  if (!has(v, 'ca') || !has(v, 'p')) return null;
  const prod = rd2((v.ca as number) * (v.p as number));
  const low = prod < 2.4;
  return { value: `${prod}`, headline: low ? 'Below 2.4: fits osteomalacia (with the other features)' : 'Above 2.4: fits osteoporosis rather than osteomalacia', tone: low ? 'warn' : 'ok', lines: [
    `Calcium × phosphate = ${prod} (mmol/L × mmol/L).`,
    'Apley Table 7.2 lists this beside ALP, phosphate, muscle weakness, pain and Looser zones. It is one clue and not a test on its own.', 'Use the same fasting sample for both values.' ] };
}

/** ASAS classification criteria for axial spondyloarthritis, as printed in Table 2 of Pisetsky and Ward 2012. */
export function axspa(v: Values): CalcResult | null {
  if (!has(v, 'pain') || !has(v, 'age')) return null;
  if (v.pain === 0 || v.age === 0) return { value: 'Not applicable', headline: 'Entry features not met', tone: 'ok', lines: ['The criteria apply to chronic back pain with onset before age 45. Both must be present.'] };
  if (!has(v, 'sij') || !has(v, 'b27') || !has(v, 'feat')) return null;
  const n = v.feat as number;
  const imaging = v.sij === 1 && n >= 1;
  const b27 = v.b27 === 1 && n >= 2;
  const yes = imaging || b27;
  return {
    value: yes ? 'Meets criteria' : 'Not met', headline: yes ? `Classified as axial spondyloarthritis (${imaging ? 'imaging arm' : 'HLA-B27 arm'})` : 'Criteria not met', tone: yes ? 'op' : 'ok',
    lines: [
      'Chronic back pain, onset before age 45, then EITHER sacroiliitis on imaging (MRI or radiographs) with 1 or more SpA feature, OR HLA-B27 positive with 2 or more SpA features.',
      `You entered: sacroiliitis on imaging ${v.sij === 1 ? 'yes' : 'no'}, HLA-B27 ${v.b27 === 1 ? 'positive' : 'not positive or not done'}, ${n} SpA feature${n === 1 ? '' : 's'}.`,
      'HLA-B27 is itself on the feature list in the table. The opened review does not say whether it counts towards the 2 features in the HLA-B27 arm: check the original ASAS paper.',
      'Classification criteria, tested against an expert diagnosis (sensitivity 0.83, specificity 0.84 in the paper). The clinical picture decides.'
    ]
  };
}

/** CASPAR psoriatic arthritis classification: 3 or more points, with inflammatory articular disease. As printed in Pisetsky and Ward 2012 (text). */
export function caspar(v: Values): CalcResult | null {
  if (!has(v, 'psor') || !has(v, 'nail') || !has(v, 'rf') || !has(v, 'dact') || !has(v, 'bone')) return null;
  const total = (v.psor as number) + (v.nail as number) + (v.rf as number) + (v.dact as number) + (v.bone as number);
  const yes = total >= 3;
  return {
    value: `${total} points`, headline: yes ? 'Meets CASPAR (3 or more)' : 'Below 3: does not meet CASPAR', tone: yes ? 'op' : 'ok',
    lines: [
      'CASPAR applies to a patient who already has inflammatory articular disease (joint, spine or entheseal).',
      'Points: current psoriasis 2; past psoriasis or family history of psoriasis 1; nail dystrophy 1; RF negative 1; dactylitis 1; new bone formation on hand or foot X-ray 1.',
      'The X-ray item may reduce sensitivity in early disease. A lower score does not exclude psoriatic arthritis.'
    ]
  };
}

export const METABOLIC_CALCULATORS: Calculator[] = [
  {
    id: 'mbd-tscore', title: 'T-score and Z-score from bone density', sub: 'Density, reference mean and SD to the WHO band', group: 'scores', area: 'general', tag: 'Metabolic bone and rheumatology',
    fields: [
      { id: 'bmd', kind: 'number', label: 'Measured bone mineral density', unit: 'g/cm²', step: 0.01, help: 'From the DXA report, at the same site.' },
      { id: 'youngMean', kind: 'number', label: 'Young adult reference mean', unit: 'g/cm²', step: 0.01, help: 'Printed on the DXA report next to the T-score.' },
      { id: 'sd', kind: 'number', label: 'Reference standard deviation', unit: 'g/cm²', step: 0.01 },
      { id: 'ageMean', kind: 'number', label: 'Age-matched reference mean (optional, for the Z-score)', unit: 'g/cm²', step: 0.01 }
    ],
    compute: tScore, refs: ['apley10-ch7'], topic: 'mbd-dxa-guide',
    caveat: 'Use the same machine, site and reference database as the report. Not a substitute for the printed report.',
    check: ['T-score and Z-score definitions and the WHO bands are as written in Apley & Solomon 10e ch. 7, p. 135. The formula (measured minus mean, divided by SD) is the standard SD score.']
  },
  {
    id: 'ra-classification-2010', title: 'RA classification: ACR/EULAR 2010', sub: 'Joints, serology, acute-phase reactants, duration: 6 or more', group: 'scores', area: 'general', tag: 'Metabolic bone and rheumatology',
    fields: [
      { id: 'joints', kind: 'choice', label: 'Joint involvement', options: [
        { label: '1 large joint', value: 0 }, { label: '2 to 10 large joints', value: 1 }, { label: '1 to 3 small joints (with or without large)', value: 2 },
        { label: '4 to 10 small joints (with or without large)', value: 3 }, { label: 'More than 10 joints, at least 1 small', value: 5 }] },
      { id: 'sero', kind: 'choice', label: 'Serology (RF and anti-CCP)', options: [
        { label: 'Both negative', value: 0 }, { label: 'Low-positive RF or low-positive anti-CCP', value: 2 }, { label: 'High-positive RF or high-positive anti-CCP', value: 3 }] },
      { id: 'acute', kind: 'choice', label: 'Acute-phase reactants', options: [{ label: 'CRP and ESR both normal', value: 0 }, { label: 'CRP or ESR abnormal', value: 1 }] },
      { id: 'dur', kind: 'choice', label: 'Duration of symptoms', options: [{ label: 'Under 6 weeks', value: 0 }, { label: 'More than 6 weeks', value: 1 }] }
    ],
    compute: ra2010, refs: ['pisetsky-ward-2012', 'apley10-ch3'], topic: 'mbd-ra-guide',
    caveat: 'Classification criteria for studies and for support. The clinical diagnosis decides. Use the lab’s own cut-offs for low and high positive.',
    check: ['Joint, serology, acute-phase and duration points and the cut-off of 6 are read in the table printed in Pisetsky and Ward 2012, Table 1. That table does not define low-positive and high-positive; use the laboratory’s or the original criteria paper.']
  },
  {
    id: 'ra-cdai-sdai', title: 'RA activity: CDAI and SDAI', sub: 'Joint counts and global scores to remission, low, moderate or high', group: 'scores', area: 'general', tag: 'Metabolic bone and rheumatology',
    fields: [
      { id: 'tjc', kind: 'number', label: 'Tender joints', unit: 'of 28', step: 1 },
      { id: 'sjc', kind: 'number', label: 'Swollen joints', unit: 'of 28', step: 1 },
      { id: 'pga', kind: 'number', label: 'Patient global disease activity', unit: '0 to 10', step: 0.5 },
      { id: 'ega', kind: 'number', label: 'Evaluator global disease activity', unit: '0 to 10', step: 0.5 },
      { id: 'crp', kind: 'number', label: 'CRP (optional, for SDAI)', unit: 'mg/dL', step: 0.1 }
    ],
    compute: cdaiSdai, refs: ['reumatologia-2022-joint-scores'], topic: 'mbd-ra-guide',
    caveat: 'Joint counts are of 28 joints. Tender joints may be old damage, not inflammation. Do not compare scores made with different indices.',
    check: ['CDAI: the sum of tender joints, swollen joints, patient and evaluator global scores. SDAI adds CRP. Bands read in Table I of Reumatologia 2022;60:53. The printed table leaves tiny gaps between bands; we treat the stated upper limit as inclusive. CRP units (mg/dL) are as printed there.']
  },
  {
    id: 'gout-classification-2015', title: 'Gout classification: ACR/EULAR 2015', sub: 'Entry, crystals, then a score of 8 or more', group: 'scores', area: 'general', tag: 'Metabolic bone and rheumatology',
    fields: [
      { id: 'entry', kind: 'yesno', label: 'Entry: at least one episode of swelling, pain or tenderness in a peripheral joint or bursa' },
      { id: 'msu', kind: 'yesno', label: 'Urate crystals in a symptomatic joint, bursa or tophus', help: 'If yes, the patient is classified as gout without scoring.', showIf: (v) => v.entry === 1 },
      { id: 'pattern', kind: 'choice', label: 'Joint or bursa pattern in symptomatic episode(s)', showIf: (v) => v.entry === 1 && v.msu === 0, options: [
        { label: 'Other', value: 0 }, { label: 'Ankle or midfoot (no first MTP involved)', value: 1 }, { label: 'First MTP (mono or oligo episode)', value: 2 }] },
      { id: 'chars', kind: 'choice', label: 'Episode features: red joint, cannot bear touch, great difficulty walking', showIf: (v) => v.entry === 1 && v.msu === 0, options: [
        { label: 'None', value: 0 }, { label: 'One', value: 1 }, { label: 'Two', value: 2 }, { label: 'Three', value: 3 }] },
      { id: 'course', kind: 'choice', label: 'Time course (2 or more of: peak under 24 h, settles within 14 days, complete resolution between)', showIf: (v) => v.entry === 1 && v.msu === 0, options: [
        { label: 'No typical episode', value: 0 }, { label: 'One typical episode', value: 1 }, { label: 'Recurrent typical episodes', value: 2 }] },
      { id: 'tophus', kind: 'choice', label: 'Tophus (draining or chalky nodule in a typical place)', showIf: (v) => v.entry === 1 && v.msu === 0, options: [{ label: 'Absent', value: 0 }, { label: 'Present', value: 4 }] },
      { id: 'urate', kind: 'choice', label: 'Serum urate (uricase method)', showIf: (v) => v.entry === 1 && v.msu === 0, options: [
        { label: 'Not measured, or 4 to under 6 mg/dL', value: 0 }, { label: 'Under 4 mg/dL (0.24 mmol/L)', value: -4 }, { label: '6 to under 8 mg/dL', value: 2 },
        { label: '8 to under 10 mg/dL', value: 3 }, { label: '10 mg/dL or more', value: 4 }] },
      { id: 'fluid', kind: 'choice', label: 'Synovial fluid examined by a trained observer', showIf: (v) => v.entry === 1 && v.msu === 0, options: [{ label: 'Not done', value: 0 }, { label: 'No urate crystals seen', value: -2 }] },
      { id: 'dcs', kind: 'choice', label: 'Imaging: double-contour sign on ultrasound or urate on dual-energy CT', showIf: (v) => v.entry === 1 && v.msu === 0, options: [{ label: 'Absent or not available', value: 0 }, { label: 'Present', value: 4 }] },
      { id: 'erosion', kind: 'choice', label: 'Radiograph of hands or feet: at least one erosion (not DIP, not gull-wing)', showIf: (v) => v.entry === 1 && v.msu === 0, options: [{ label: 'Absent or not available', value: 0 }, { label: 'Present', value: 4 }] }
    ],
    compute: gout2015, refs: ['acr-eular-gout-2015', 'apley10-ch4'], topic: 'mbd-gout-guide',
    caveat: 'Classification criteria, not a diagnostic test. Certain diagnosis is crystals in fluid or a tophus.',
    check: ['Entry, sufficient criterion, every point value (pattern 1 and 2; characteristics 1 to 3; time course 1 and 2; tophus 4; urate 2, 3, 4, and minus 4 under 4 mg/dL; MSU-negative minus 2; imaging 4 and 4) and the cut-off of 8 are read in Table 2 of Neogi et al. 2015 (open author manuscript). Words are our own.']
  },
  {
    id: 'ra-craniocervical', title: 'Rheumatoid neck: Ranawat and Redlund-Johnell', sub: 'Two plain film distances against the sex-specific cut-off', group: 'scores', area: 'general', tag: 'Metabolic bone and rheumatology',
    fields: [
      { id: 'male', kind: 'choice', label: 'Sex', options: [{ label: 'Male', value: 1 }, { label: 'Female', value: 0 }] },
      { id: 'ranawat', kind: 'number', label: 'Ranawat: C2 pedicle centre to the C1 transverse line', unit: 'mm', step: 0.5, help: 'Lateral cervical spine film.' },
      { id: 'rj', kind: 'number', label: 'Redlund-Johnell: McGregor line to the lower endplate of C2', unit: 'mm', step: 0.5 }
    ],
    compute: craniocervical, refs: ['measure-msk-ch6'], topic: 'mbd-ra-neck-guide',
    caveat: 'Enter either or both. No single line is more than 90% sensitive: use CT and MRI if abnormal or unclear.',
    check: ['Cut-offs and averages are read in Measurements in Musculoskeletal Radiology ch. 6, sections 6.5 (Ranawat: under 15 mm men, under 13 mm women) and 6.7 (Redlund-Johnell: under 34 mm men, under 29 mm women).']
  },
  {
    id: 'mbd-ca-phosphate', title: 'Calcium × phosphate product', sub: 'Osteomalacia or osteoporosis clue from Apley Table 7.2', group: 'scores', area: 'general', tag: 'Metabolic bone and rheumatology',
    fields: [
      { id: 'ca', kind: 'number', label: 'Serum calcium', unit: 'mmol/L', step: 0.01 },
      { id: 'p', kind: 'number', label: 'Serum phosphate', unit: 'mmol/L', step: 0.01 }
    ],
    compute: caPhosphate, refs: ['apley10-ch7'], topic: 'mbd-rickets-osteomalacia-guide',
    caveat: 'A clue from one table, not a diagnosis. Read with ALP, symptoms, muscle strength and X-ray.',
    check: ['The cut-off of 2.4 mmol/L (product) is as printed in Apley & Solomon 10e ch. 7, Table 7.2, p. 142. The book does not say how well it performs.']
  },
  {
    id: 'axspa-asas', title: 'Axial spondyloarthritis: ASAS criteria', sub: 'Chronic back pain under 45: imaging arm or HLA-B27 arm', group: 'scores', area: 'general', tag: 'Metabolic bone and rheumatology',
    fields: [
      { id: 'pain', kind: 'choice', label: 'Back pain for 3 months or more', options: [{ label: 'No', value: 0 }, { label: 'Yes', value: 1 }] },
      { id: 'age', kind: 'choice', label: 'Age at onset under 45 years', options: [{ label: 'No', value: 0 }, { label: 'Yes', value: 1 }] },
      { id: 'sij', kind: 'choice', label: 'Sacroiliitis on imaging (MRI or X-ray)', showIf: (v) => v.pain === 1 && v.age === 1, options: [{ label: 'No or not done', value: 0 }, { label: 'Yes', value: 1 }] },
      { id: 'b27', kind: 'choice', label: 'HLA-B27', showIf: (v) => v.pain === 1 && v.age === 1, options: [{ label: 'Negative or not done', value: 0 }, { label: 'Positive', value: 1 }] },
      { id: 'feat', kind: 'number', label: 'Number of SpA features present (0 to 11)', unit: '', step: 1, showIf: (v) => v.pain === 1 && v.age === 1, help: 'Inflammatory back pain, arthritis, heel enthesitis, dactylitis, uveitis, psoriasis, colitis or Crohn, good response to NSAIDs, family history of SpA, HLA-B27, raised CRP.' }
    ],
    compute: axspa, refs: ['pisetsky-ward-2012', 'apley10-ch3'], topic: 'mbd-spondyloarthritis-guide',
    caveat: 'Classification criteria, not a diagnostic test. They also do not need a definite X-ray sacroiliitis, unlike the modified New York criteria.',
    check: ['Criteria and the list of SpA features read in Table 2 of Pisetsky and Ward 2012 (open author manuscript). Sensitivity 0.83 and specificity 0.84 are quoted there. Whether HLA-B27 counts as one of the 2 features in its own arm is not stated in the opened review and is flagged in the result text.']
  },
  {
    id: 'psa-caspar', title: 'Psoriatic arthritis: CASPAR criteria', sub: 'Inflammatory joint disease plus 3 points', group: 'scores', area: 'general', tag: 'Metabolic bone and rheumatology',
    fields: [
      { id: 'psor', kind: 'choice', label: 'Psoriasis', options: [{ label: 'None', value: 0 }, { label: 'Past psoriasis or family history', value: 1 }, { label: 'Current psoriasis', value: 2 }] },
      { id: 'nail', kind: 'choice', label: 'Nail dystrophy (pitting, onycholysis, hyperkeratosis)', options: [{ label: 'No', value: 0 }, { label: 'Yes', value: 1 }] },
      { id: 'rf', kind: 'choice', label: 'Rheumatoid factor', options: [{ label: 'Positive or not tested', value: 0 }, { label: 'Negative', value: 1 }] },
      { id: 'dact', kind: 'choice', label: 'Dactylitis', options: [{ label: 'No', value: 0 }, { label: 'Yes', value: 1 }] },
      { id: 'bone', kind: 'choice', label: 'New bone formation near joints on hand or foot X-ray', options: [{ label: 'No', value: 0 }, { label: 'Yes', value: 1 }] }
    ],
    compute: caspar, refs: ['pisetsky-ward-2012', 'apley10-ch3'], topic: 'mbd-psoriatic-reactive-guide',
    caveat: 'Use only in a patient with inflammatory joint, spine or entheseal disease. Classification, not diagnosis.',
    check: ['Point values read in the text of Pisetsky and Ward 2012 (open author manuscript): current psoriasis 2; past or family history 1; nail dystrophy, RF negative, dactylitis and new bone formation 1 each; 3 or more. The nail and bone descriptions in brackets are our wording and should be checked against the CASPAR paper.']
  }
];
