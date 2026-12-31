/**
 * Infection and wear tools for knee and hip replacement: KLIC, CRIME80, EBJIS 2021, the pre-operative
 * infection risk of Tan 2018, and polyethylene wear per year. Points were read in the sources named in `refs`.
 */
import type { Calculator, CalcResult, Values, Field } from './calculators';

const YES = (id: string, label: string, help?: string): Field => ({ id, kind: 'yesno', label, help });
const allSet = (v: Values, ids: string[]) => ids.every((id) => v[id] !== undefined && !Number.isNaN(v[id]));
const sum = (v: Values, items: [string, string, number][]) => items.reduce((s, [k, , w]) => s + (v[k] ?? 0) * w, 0);
const CAMPBELL_FIG = 'Courtesy: Campbell’s Operative Orthopaedics (Elsevier, 2021), chapter 3, Arthroplasty of the Hip (JW Harkess, JR Crockarell Jr), Figure 3.131, p. 275. (From Argenson JN et al., J Arthroplasty 34:S399, 2019.)';
const DAIR_FIG = [{ src: 'figures/camp-hip-3-131-klic.webp', caption: 'A, KLIC: infection soon after surgery. B, CRIME80: late infection from the blood. Bars show how often DAIR failed.', credit: CAMPBELL_FIG }];
const WEAK = 'Do not decide by this number alone. In a 2025 test on 102 patients neither KLIC nor CRIME80 could tell who would fail. Use it to talk, not to refuse surgery.';

// ---------------------------------------------------------------- KLIC
const KLIC: [string, string, number][] = [
  ['kK', 'Kidney: chronic renal failure', 2], ['kL', 'Liver cirrhosis', 1.5], ['kI', 'Index surgery was for a fracture, or was a revision', 1.5], ['kC', 'Cemented prosthesis', 2], ['kCrp', 'CRP over 115 mg/L', 2.5]
];
export function klic(v: Values): CalcResult | null {
  if (!allSet(v, KLIC.map((x) => x[0]))) return null;
  const t = sum(v, KLIC);
  const rate = t <= 2 ? '4.5%' : t <= 3.5 ? '19%' : t <= 5 ? '55%' : t < 7 ? '71%' : '100%';
  return {
    value: `KLIC ${t}`, headline: `DAIR failed in ${rate} of the original group with this score`, tone: t > 3.5 ? 'warn' : 'ok',
    lines: ['Failure rates in the first study: up to 2 points 4.5%, to 3.5 points 19%, 4 to 5 points 55%, 5.5 to 6.5 points 71%, 7 or more 100%.', WEAK]
  };
}

// ---------------------------------------------------------------- CRIME80
const CRIME: [string, string, number][] = [
  ['crC', 'COPD', 2], ['crCrp', 'CRP over 150 mg/L', 1], ['crR', 'Rheumatoid arthritis', 3], ['crI', 'Index prosthesis was for a fracture', 3], ['crM', 'Male', 1], ['crE', 'Moving parts will be exchanged', -1], ['cr80', 'Age over 80', 2]
];
export function crime80(v: Values): CalcResult | null {
  if (!allSet(v, CRIME.map((x) => x[0]))) return null;
  const t = sum(v, CRIME);
  const rate = t <= -1 ? '22%' : t === 0 ? '28%' : t <= 2 ? '40%' : t <= 4 ? '64%' : '79%';
  return {
    value: `CRIME80 ${t}`, headline: `DAIR failed in ${rate} of the original group with this score`, tone: t >= 3 ? 'warn' : 'ok',
    lines: ['Failure rates in the first study: −1 point 22%, 0 points 28%, 1 to 2 points 40%, 3 to 4 points 64%, 5 or more 79%.', 'The only item in your hands: change the moving parts. It takes one point off.', WEAK]
  };
}

// ---------------------------------------------------------------- EBJIS 2021
const EB = ['eSinus', 'eTwo', 'eDef', 'eHist', 'eSon', 'eClin', 'eCrp', 'eOne'];
export function ebjis(v: Values): CalcResult | null {
  if (!allSet(v, EB)) return null;
  const wbc = v.eWbc, pmn = v.ePmn;
  const proof = [
    v.eSinus && 'sinus or visible implant', v.eTwo && 'same germ in two samples', v.eDef && 'alpha-defensin', v.eHist === 2 && 'histology', v.eSon === 2 && 'sonication over 50 CFU/ml',
    wbc !== undefined && wbc > 3000 && 'cell count over 3000', pmn !== undefined && pmn > 80 && 'neutrophils over 80%'
  ].filter(Boolean) as string[];
  const hint = [
    v.eOne && 'one positive culture', v.eHist === 1 && 'histology in one field', v.eSon === 1 && 'sonication, some growth',
    wbc !== undefined && wbc > 1500 && 'cell count over 1500', pmn !== undefined && pmn > 65 && 'neutrophils over 65%'
  ].filter(Boolean) as string[];
  const sign = !!v.eClin || !!v.eCrp;
  const missing = wbc === undefined && pmn === undefined ? ['No cell count entered. Without joint fluid you cannot call it clean.'] : [];
  if (proof.length) return { value: 'Confirmed', headline: 'Infection confirmed', tone: 'warn', lines: [`Proof: ${proof.join(', ')}.`, 'One proof test is enough. Now find the germ and plan the treatment.'] };
  if (sign && hint.length) return { value: 'Likely', headline: 'Infection likely', tone: 'warn', lines: [`A sign or raised CRP, plus: ${hint.join(', ')}.`, 'Look for proof: repeat the needle, tissue samples, histology, sonication.', ...missing] };
  if (sign || hint.length) return { value: 'Not settled', headline: 'Something is positive, but it is not enough', tone: 'warn', lines: ['EBJIS calls it likely only when a clinical sign or raised CRP comes together with another positive test.', 'Repeat or add tests before you plan a revision.', ...missing] };
  return { value: 'Unlikely', headline: missing.length ? 'Nothing positive so far' : 'Infection unlikely', tone: missing.length ? 'warn' : 'ok', lines: ['All entered tests are quiet.', ...missing] };
}

// ---------------------------------------------------------------- Tan 2018
const TAN: [string, string, number][] = [
  ['tDrug', 'Drug abuse', 62], ['tHiv', 'HIV or AIDS', 49], ['tCoag', 'Coagulopathy', 38], ['tRen', 'Kidney disease', 35], ['tPsy', 'Psychosis', 31], ['tChf', 'Congestive heart failure', 31],
  ['tRheum', 'Rheumatologic disease', 30], ['tAn', 'Deficiency anaemia', 19], ['tDm', 'Diabetes', 19], ['tLiv', 'Liver disease', 17], ['tSm', 'Smoker', 10]
];
const TAN_RATE = [0.36, 0.47, 0.61, 0.79, 1.02, 1.32, 1.7, 2.19, 2.83, 3.64, 4.67, 5.97, 7.6, 9.65, 12.16, 15.22, 18.89];
export function tanRisk(v: Values): CalcResult | null {
  if (!allSet(v, ['tBmi', 'tMale', 'tOp', 'tPrior', ...TAN.map((x) => x[0])])) return null;
  const b = v.tBmi as number;
  if (b < 12 || b > 80) return { headline: 'Check the BMI', tone: 'warn', lines: ['Enter a BMI between 12 and 80 kg/m².'] };
  const points = Math.max(0, 0.0865 * b * b - 5.072 * b + 74.35) + (v.tMale ? 18 : 0) + (v.tOp ?? 0) + (v.tPrior ?? 0) + sum(v, TAN);
  const k = Math.round(points / 10);
  const rate = k > 16 ? 'over 18.9%' : `about ${TAN_RATE[k]}%`;
  return {
    value: `${Math.round(points)} points`, headline: `Risk of joint infection: ${rate}`, tone: k >= 6 ? 'warn' : 'ok',
    lines: ['The rate is read from the nearest step of the published table.', 'Work on what you can change before surgery: smoking, sugar, anaemia, weight.', 'The original also gives 7 points for US government insurance. It is left out here.']
  };
}

// ---------------------------------------------------------------- Polyethylene wear
export function wearRate(v: Values): CalcResult | null {
  if (!allSet(v, ['wHead', 'wHeadFilm', 'wMove', 'wYears'])) return null;
  const { wHead, wHeadFilm, wMove, wYears } = v as Record<string, number>;
  if (wHead <= 0 || wHeadFilm <= 0 || wYears <= 0 || wMove < 0) return { headline: 'Check the numbers', tone: 'warn', lines: ['Head size, size on film and years must be above zero.'] };
  const real = wMove * (wHead / wHeadFilm);
  const perYear = real / wYears;
  const over = perYear >= 0.1;
  return {
    value: `${perYear.toFixed(2)} mm per year`, headline: over ? 'At or above 0.1 mm per year: bone holes become likely' : 'Below 0.1 mm per year', tone: over ? 'warn' : 'ok',
    lines: [`Real movement ${real.toFixed(2)} mm after correcting for film size, over ${wYears} years.`, over ? 'Look for osteolysis, compare all films, see the patient more often.' : 'Modern cross-linked plastic usually wears far less than this.', 'Part of the movement in the first years is settling, not wear. Measure from the 1-year film if you have it.']
  };
}


// ---------------------------------------------------------------- Hip AVN: size, place and option
export function avnDecision(v: Values): CalcResult | null {
  if (!allSet(v, ['aStage', 'aPain', 'aJic'])) return null;
  const stage = v.aStage as number, pain = !!v.aPain, jic = v.aJic as number;
  const ap = v.aAp, lat = v.aLat;
  const cna = ap !== undefined && lat !== undefined ? ap + lat : undefined;
  const lines: string[] = [];
  const jicName = ['', 'A (medial third or less)', 'B (medial two-thirds or less)', 'C1 (more than two-thirds, inside the edge)', 'C2 (reaches or crosses the acetabular edge)'][jic];
  lines.push(`Place (JIC): type ${jicName}. Types C1 and C2 are the big, load-bearing lesions.`);
  let risk = '';
  if (cna !== undefined) {
    risk = cna < 190 ? 'low' : cna <= 240 ? 'moderate' : 'high';
    lines.push(`Size (Kerboul): ${ap}° + ${lat}° = ${cna}°. ${risk[0].toUpperCase() + risk.slice(1)} risk of collapse (under 190° low, 190° to 240° moderate, over 240° high).`);
  } else lines.push('Size (Kerboul): enter the arc on the AP and the lateral view to get the combined angle.');
  const big = jic >= 3 || (cna !== undefined && cna > 240);
  if (big) lines.push('Poor ground for a joint-saving operation (a combined angle over 240° is a poor prognostic factor in Varshney). Tell the patient this before you operate.');
  let headline: string, tone: 'ok' | 'warn' | 'op';
  if (stage === 5) { headline = 'Stage IV: total hip replacement'; tone = 'op'; lines.push('Both sides of the joint are worn. A joint-saving operation no longer helps.'); }
  else if (stage >= 3) {
    headline = `Stage ${stage === 3 ? 'IIIA' : 'IIIB'}: replacement is favoured over joint saving`; tone = 'op';
    lines.push('ARCO/AAOS 2026: weak recommendation, very low evidence. If the patient is likely to live more than 25 years, decide together.');
    if (stage === 4) lines.push('Collapse of more than 2 mm is also a poor prognostic factor for saving the head (Varshney).');
  } else if (!pain) {
    headline = big ? 'No pain, big lesion: discuss a small operation' : 'No pain, small lesion: watch and treat the cause'; tone = big ? 'warn' : 'ok';
    lines.push(big ? 'Large lesions under the load often collapse (Apley: over 60%, usually within 3 years). Scan the other hip too.' : 'Small lesions away from the load may never collapse. Review with X-ray and MRI.');
  } else {
    headline = 'Pain before collapse: core decompression or vascularised fibular graft'; tone = 'warn';
    lines.push('ARCO/AAOS 2026: weak recommendation, low or very low evidence. Osteotomy is also named by the guideline. Do not add a non-vascularised fibula to core decompression.');
    if (big) lines.push('With a big lesion, plan for the chance that the head collapses anyway, and talk about replacement.');
  }
  lines.push('Always add: scan the other hip, remove the cause (steroid, alcohol), and check for a crack on CT or MRI if the pain changes.');
  return { value: `Stage ${['', 'I', 'II', 'IIIA', 'IIIB', 'IV'][stage]}`, headline, tone, lines };
}

export const JOINT_CALCULATORS: Calculator[] = [
  {
    id: 'ebjis-2021', title: 'EBJIS 2021: is it infected?', sub: 'Unlikely, likely or confirmed joint infection', group: 'infection', topic: 'pji-diagnosis-guide',
    fields: [
      YES('eSinus', 'Sinus tract to the joint, or implant visible?', 'Proof on its own.'),
      YES('eClin', 'Other clinical sign?', 'Loose early, wound healing trouble, recent fever or germs in blood, pus around the joint.'),
      YES('eCrp', 'CRP over 10 mg/L?', 'Not reliable in the first weeks after surgery.'),
      { id: 'eWbc', kind: 'number', label: 'Joint fluid: cell count (leave empty if not done)', unit: 'cells/µL' },
      { id: 'ePmn', kind: 'number', label: 'Joint fluid: neutrophils (leave empty if not done)', unit: '%' },
      YES('eDef', 'Alpha-defensin positive?', 'Answer no if not done.'),
      YES('eOne', 'One positive culture?'),
      YES('eTwo', 'Same germ in two or more samples?', 'Proof on its own.'),
      { id: 'eSon', kind: 'choice', label: 'Sonication fluid', options: [{ label: 'Not done or negative', value: 0 }, { label: 'Growth, 50 CFU/ml or less', value: 1 }, { label: 'Over 50 CFU/ml', value: 2 }] },
      { id: 'eHist', kind: 'choice', label: 'Tissue under the microscope', options: [{ label: 'Not done or negative', value: 0 }, { label: '5 or more neutrophils in one field', value: 1 }, { label: '5 or more neutrophils in each of 5 fields', value: 2 }] }
    ],
    compute: ebjis, refs: ['ebjis-2021'],
    check: ['Limits were read in the text of the EBJIS 2021 paper. The clinical signs and the 1500 / 65% step come from the same text.', '“Not settled” is our own label for one positive finding that does not reach “likely”. The nuclear scan is not included.'],
    caveat: 'For hip and knee. In the first weeks after surgery, with fresh bleeding, or in inflammatory disease the cell count can be high without infection.'
  },
  {
    id: 'pji-risk', title: 'Infection risk before surgery', sub: 'Points and estimated joint infection rate (Tan 2018)', group: 'periop', topic: 'preop-evaluation-guide',
    fields: [
      { id: 'tBmi', kind: 'number', label: 'BMI', unit: 'kg/m²', step: 0.1 },
      YES('tMale', 'Male?'),
      { id: 'tOp', kind: 'choice', label: 'Operation', options: [{ label: 'Primary THR', value: 18 }, { label: 'Primary TKR', value: 28 }, { label: 'Revision THR', value: 50 }, { label: 'Revision TKR', value: 81 }, { label: 'Revision of hip and knee', value: 87 }] },
      { id: 'tPrior', kind: 'choice', label: 'Earlier operations on this joint', options: [{ label: 'None', value: 0 }, { label: 'One', value: 60 }, { label: 'Two', value: 87 }, { label: 'Three or more', value: 100 }] },
      ...TAN.map(([id, label]) => YES(id, `${label}?`))
    ],
    compute: tanRisk, refs: ['campbell-2021-ch3'],
    check: ['Points and rates were read in Campbell (2021) ch. 3, Tables 3.3A and B, p. 273, reprinted from Tan TL et al., J Bone Joint Surg Am 100:777, 2018. The paper itself was not opened.', 'It was built in one US hospital group. We found no check in Indian patients.'],
    caveat: 'It compares risk and shows what to improve. It does not say who may be operated on.'
  },
  {
    id: 'klic', title: 'KLIC score', sub: 'Early infection after surgery: will DAIR fail?', group: 'infection', topic: 'pji-treatment-guide', figures: DAIR_FIG,
    fields: KLIC.map(([id, label, w]) => YES(id, `${label}?`, `${w} points`)),
    compute: klic, refs: ['campbell-2021-ch3', 'tornero-2015', 'contente-2025'],
    check: ['Items, points and bars were read in Campbell (2021) ch. 3, Figure 3.131. The first paper was not opened.'],
    caveat: 'For early infection after surgery. For sudden late infection use CRIME80.'
  },
  {
    id: 'crime80', title: 'CRIME80 score', sub: 'Late sudden infection from the blood: will DAIR fail?', group: 'infection', topic: 'pji-treatment-guide', figures: DAIR_FIG,
    fields: CRIME.map(([id, label, w]) => YES(id, `${label}?`, `${w === -1 ? '−1' : w} point${Math.abs(w) === 1 ? '' : 's'}`)),
    compute: crime80, refs: ['campbell-2021-ch3', 'wouthuyzen-2019', 'contente-2025'],
    check: ['Items, points and bars were read in Campbell (2021) ch. 3, Figure 3.131. The abstract of the 2019 paper names the same risk factors.'],
    caveat: 'For late acute infection. For early infection after surgery use KLIC.'
  },
  {
    id: 'poly-wear', title: 'Plastic wear per year (hip)', sub: 'Two films, one number, compared with 0.1 mm per year', group: 'hip', topic: 'thr-bearings-guide',
    fields: [
      { id: 'wHead', kind: 'number', label: 'Real head size (from the implant record)', unit: 'mm' },
      { id: 'wHeadFilm', kind: 'number', label: 'Head size measured on the new film', unit: 'mm', step: 0.1 },
      { id: 'wMove', kind: 'number', label: 'How far the head centre moved towards the cup between the films', unit: 'mm', step: 0.1 },
      { id: 'wYears', kind: 'number', label: 'Years between the films', unit: 'years', step: 0.5 }
    ],
    compute: wearRate, refs: ['campbell-2021-ch3'],
    check: ['The 0.1 mm per year limit is the “generally accepted osteolysis threshold” in Campbell (2021) ch. 3, p. 198. The film correction is simple scaling by head size.', 'Hand measurement on plain films is rough. Both films must have the same view and similar magnification.'],
    caveat: 'A trend over several films is worth more than one result.'
  },
  {
    id: 'avn-decision', title: 'Hip AVN: which option?', sub: 'ARCO stage, JIC place and Kerboul size, then the option', group: 'hip', topic: 'hip-avn',
    fields: [
      { id: 'aStage', kind: 'choice', label: 'ARCO 2019 stage', options: [{ label: 'I: X-ray normal, MRI positive', value: 1 }, { label: 'II: X-ray changes, no crack', value: 2 }, { label: 'IIIA: crack or collapse, 2 mm or less', value: 3 }, { label: 'IIIB: collapse over 2 mm', value: 4 }, { label: 'IV: arthritis', value: 5 }] },
      { id: 'aPain', kind: 'yesno', label: 'Pain from this hip' },
      { id: 'aJic', kind: 'choice', label: 'Place of the lesion (JIC type, on AP X-ray or MRI)', options: [{ label: 'A: medial third or less of the weight-bearing part', value: 1 }, { label: 'B: medial two-thirds or less', value: 2 }, { label: 'C1: more than two-thirds, not reaching the edge', value: 3 }, { label: 'C2: reaches the acetabular edge', value: 4 }] },
      { id: 'aAp', kind: 'number', label: 'Kerboul: arc of necrosis on the AP view (optional)', unit: '°' },
      { id: 'aLat', kind: 'number', label: 'Kerboul: arc of necrosis on the lateral view (optional)', unit: '°' }
    ],
    compute: avnDecision, refs: ['arco-aaos-onfh-2026', 'varshney-2016', 'apley10-ch6'],
    check: ['Stage and options follow the ARCO/AAOS 2026 recommendations already on the hip AVN page. Kerboul bands (190°/240°), JIC types and poor prognostic factors read in Varshney, Essential Orthopedics, ch. 6, pp. 271 to 276.', 'Books quote other Kerboul cut-offs for the original X-ray method (160° and 200°) and higher numbers for MRI. Use the same method each time.', 'Which osteotomy suits which JIC type was not found in the sources opened, so the tool does not decide it.'],
    caveat: 'A guide for discussion. The guideline evidence for every joint-saving option is weak.'
  }
];
