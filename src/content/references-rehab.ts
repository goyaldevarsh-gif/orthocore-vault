import type { Reference } from './types';

const DD = 'In: DeLee JC, Drez D Jr, Miller MD, eds. DeLee & Drez\u2019s Orthopaedic Sports Medicine: Principles and Practice. 4th ed. Philadelphia: Elsevier Saunders; 2015';

/** References for the Rehabilitation track. */
export const REHAB_REFS: Reference[] = [
  { id: 'delee-4e-ch36', short: 'DeLee & Drez, ch. 36 (principles of rehabilitation)', kind: 'textbook', year: 2015,
    citation: `Paine R, Chicas E. Principles of rehabilitation. ${DD}: chapter 36, pp. 383\u2013385.` },
  { id: 'delee-4e-ch37', short: 'DeLee & Drez, ch. 37 (overview of rehabilitation protocols)', kind: 'textbook', year: 2015,
    citation: `Johnson RM, Paine R. Overview of rehabilitation protocols, with Tables 37-1 to 37-10. ${DD}: chapter 37, pp. 385\u2013400.` },
  { id: 'delee-4e-ch38', short: 'DeLee & Drez, ch. 38 (modalities in sports)', kind: 'textbook', year: 2015,
    citation: `Mangine R, Eifert-Mangine M. Modalities in sports. ${DD}: chapter 38, pp. 401\u2013409.` },
  { id: 'hoppenfeld-gait', short: 'Hoppenfeld, examination of gait', kind: 'textbook', year: 1976,
    citation: 'Hoppenfeld S. Physical Examination of the Spine and Extremities. Examination of gait, pp. 134\u2013141, with the muscle grading chart in each region chapter.' }
];
