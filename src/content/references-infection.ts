import type { Reference } from './types';

const AP = 'In: Blom A, Warwick D, Whitehouse M, eds. Apley & Solomon\u2019s System of Orthopaedics and Trauma. 10th ed. Boca Raton: CRC Press; 2018';
const SOT = 'In: Skaggs DL, Flynn JM, Kocher MS, Noonan KJ, Vitale MG, eds. Staying Out of Trouble in Pediatric Orthopaedics. 2nd ed. Philadelphia: Wolters Kluwer; 2021';

/** References for the Infection track. Each was read in the project copy of the book or opened online. */
export const INFECTION_REFS: Reference[] = [
  { id: 'apley10-ch2', short: 'Apley 10e, ch. 2 (infection)', kind: 'textbook', year: 2018,
    citation: `G\u00f3mez-Barrena E. Infection. ${AP}: chapter 2, pp. 31\u201363.` },
  { id: 'sot2-ch18', short: 'Staying Out of Trouble in Paediatric Orthopaedics 2e, ch. 18 (orthopaedic infections)', kind: 'textbook', year: 2021,
    citation: `Vitale MG. Orthopaedic infections. ${SOT}: chapter 18.` },
  { id: 'sot2-ch13', short: 'Staying Out of Trouble in Paediatric Orthopaedics 2e, ch. 13 (the limping child)', kind: 'textbook', year: 2021,
    citation: `The limping child (Table 13.2, laboratory tests and joint aspirate). ${SOT}: chapter 13.` }
];
