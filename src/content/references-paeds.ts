import type { Reference } from './types';

const SOT = 'Skaggs DL, Flynn JM, Kocher MS, Noonan KJ, Vitale MG, eds. Staying Out of Trouble in Pediatric Orthopaedics. 2nd ed. Philadelphia: Wolters Kluwer; 2021: ';
const APLEY = 'In: Blom A, Warwick D, Whitehouse M, eds. Apley & Solomon’s System of Orthopaedics and Trauma. 10th ed. Boca Raton: CRC Press; 2018: ';

/** References for the paediatric pages (hip, limb length, deformity and gait). Chapter numbers read in our copy of each book. */
export const PAEDS_REFS: Reference[] = [
  { id: 'sootp-ch24', short: 'Staying Out of Trouble 2e, ch. 24 (DDH)', kind: 'textbook', year: 2021, citation: SOT + 'chapter 24, Hip I: Developmental dysplasia of the hip.' },
  { id: 'sootp-ch25', short: 'Staying Out of Trouble 2e, ch. 25 (Perthes, SCFE, septic hip)', kind: 'textbook', year: 2021, citation: SOT + 'chapter 25, Hip II: Legg-Calvé-Perthes disease, slipped capital femoral epiphysis, and transient synovitis versus septic arthritis.' },
  { id: 'sootp-ch26', short: 'Staying Out of Trouble 2e, ch. 26 (adolescent hip)', kind: 'textbook', year: 2021, citation: SOT + 'chapter 26, Hip III: Adolescent hip.' },
  { id: 'sootp-ch27', short: 'Staying Out of Trouble 2e, ch. 27 (bow legs, in-toeing)', kind: 'textbook', year: 2021, citation: SOT + 'chapter 27, Knees bow out, feet turn in, who cares?' },
  { id: 'sootp-ch28', short: 'Staying Out of Trouble 2e, ch. 28 (leg length)', kind: 'textbook', year: 2021, citation: SOT + 'chapter 28, Leg length discrepancy.' },
  { id: 'sootp-ch29', short: 'Staying Out of Trouble 2e, ch. 29 (foot)', kind: 'textbook', year: 2021, citation: SOT + 'chapter 29, Foot problems.' },
  { id: 'sootp-ch16', short: 'Staying Out of Trouble 2e, ch. 16 (cerebral palsy)', kind: 'textbook', year: 2021, citation: SOT + 'chapter 16, Cerebral palsy.' },
  { id: 'sootp-ch13', short: 'Staying Out of Trouble 2e, ch. 13 (limping child)', kind: 'textbook', year: 2021, citation: SOT + 'chapter 13, The limping child.' },
  { id: 'sootp-ch18', short: 'Staying Out of Trouble 2e, ch. 18 (infection)', kind: 'textbook', year: 2021, citation: SOT + 'chapter 18, Infection.' },
  { id: 'sootp-ch12', short: 'Staying Out of Trouble 2e, ch. 12 (newborn)', kind: 'textbook', year: 2021, citation: SOT + 'chapter 12, Issues of the newborn.' },
  { id: 'sootp-ch21', short: 'Staying Out of Trouble 2e, ch. 21 (early-onset scoliosis, congenital muscular torticollis)', kind: 'textbook', year: 2021, citation: SOT + 'chapter 21, Spine I: early-onset scoliosis (section on congenital muscular torticollis).' },
  { id: 'apley10-ch8', short: 'Apley 10e, ch. 8 (genetic disorders and malformations)', kind: 'textbook', year: 2018, citation: 'Genetic disorders, skeletal dysplasias and malformations. ' + APLEY + 'chapter 8.' },
  { id: 'apley10-ch17', short: 'Apley 10e, ch. 17 (the neck, children)', kind: 'textbook', year: 2018, citation: 'The neck: torticollis and cervical anomalies in children. ' + APLEY + 'chapter 17, pp. 462 to 464.' },
  { id: 'apley10-ch10', short: 'Apley 10e, ch. 10 (neuromuscular disorders)', kind: 'textbook', year: 2018, citation: 'Neuromuscular disorders (cerebral palsy). ' + APLEY + 'chapter 10.' },
  { id: 'apley10-ch20', short: 'Apley 10e, ch. 20 (the knee, children)', kind: 'textbook', year: 2018, citation: 'The knee: deformities in children. ' + APLEY + 'chapter 20.' },
  { id: 'apley10-ch21', short: 'Apley 10e, ch. 21 (ankle and foot)', kind: 'textbook', year: 2018, citation: 'The ankle and foot: congenital and childhood deformities. ' + APLEY + 'chapter 21.' }
];
