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
    citation: `The limping child (Table 13.2, laboratory tests and joint aspirate). ${SOT}: chapter 13.` },
  { id: 'pji-ch9-soriano', short: 'Soriano, Antibiotics in treatment of PJI (Springer & Parvizi 2014, ch. 9)', kind: 'textbook', year: 2014,
    citation: 'Soriano A. Antibiotics in treatment of periprosthetic joint infections. In: Springer BD, Parvizi J, eds. Periprosthetic Joint Infection of the Hip and Knee. New York: Springer; 2014: chapter 9, pp. 107\u2013121.' },
  { id: 'pji-ch10-mclaren', short: 'McLaren et al., PMMA and antimicrobial delivery (Springer & Parvizi 2014, ch. 10)', kind: 'textbook', year: 2014,
    citation: 'McLaren AC, Estes CS, McLemore R. PMMA and antimicrobial delivery. In: Springer BD, Parvizi J, eds. Periprosthetic Joint Infection of the Hip and Knee. New York: Springer; 2014: chapter 10, pp. 125\u2013140.' },
  { id: 'eo-ch94-spine', short: 'Varshney, Essential Orthopedics (2016), ch. 94 (spinal infections)', kind: 'textbook', year: 2016,
    citation: 'Varshney MK. Vertebral discitis and osteomyelitis and other spinal infections. In: Varshney MK, ed. Essential Orthopedics (Principles and Practice). New Delhi: Jaypee; 2016: chapter 94, pp. 1491\u20131525.' },
  { id: 'eo-ch11-tb', short: 'Varshney, Essential Orthopedics (2016), ch. 11 (mycobacterial arthritis)', kind: 'textbook', year: 2016,
    citation: 'Varshney MK, Sharma S. Joint disorders including inflammatory and noninflammatory arthritis and infection (mycobacterial arthritis). In: Varshney MK, ed. Essential Orthopedics (Principles and Practice). New Delhi: Jaypee; 2016: chapter 11, pp. 439\u2013443.' },
  { id: 'eo-ch115-nf', short: 'Pavan, Essential Orthopedics (2016), ch. 115 (necrotizing fasciitis)', kind: 'textbook', year: 2016,
    citation: 'Pavan S. Necrotizing fasciitis. In: Varshney MK, ed. Essential Orthopedics (Principles and Practice). New Delhi: Jaypee; 2016: chapter 115, pp. 1864\u20131866.' },
  { id: 'eo-ch4-om', short: 'Varshney and Sharma, Essential Orthopedics (2016), ch. 4 (infections of bone)', kind: 'textbook', year: 2016,
    citation: 'Varshney MK, Sharma S. Infections of bone. In: Varshney MK, ed. Essential Orthopedics (Principles and Practice). New Delhi: Jaypee; 2016: chapter 4, pp. 114\u2013158.' },
  { id: 'swiss-ims-2016', short: 'Swiss guideline: Infections of the musculoskeletal system (swiss orthopaedics and SSI, 2016)', kind: 'guideline', year: 2016,
    citation: 'Ochsner PE, Borens O, Bodler PM, Broger I, Eich G, Hefti F, et al. Infections of the musculoskeletal system: basic principles, prevention, diagnosis and treatment. 1st electronic English edition. Grandvaux: swiss orthopaedics and the Swiss Society for Infectious Diseases expert group; 2016.' }
];
