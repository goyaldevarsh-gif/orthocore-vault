import type { Reference } from './types';

/** References for the Oncology track. Each was read in the project copy of the book. */
export const ONCOLOGY_REFS: Reference[] = [
  { id: 'apley10-ch9-tumours', short: 'Apley 10e, ch. 9 (tumours)', kind: 'textbook', year: 2018,
    citation: 'Stevenson J, Parry M. Tumours. In: Blom A, Warwick D, Whitehouse M, eds. Apley & Solomon\u2019s System of Orthopaedics and Trauma. 10th ed. Boca Raton: CRC Press; 2018: chapter 9, pp. 179\u2013227.' },
  { id: 'eo-ch5-bone-tumours', short: 'Varshney, Essential Orthopedics (2016), ch. 5 (bone tumors)', kind: 'textbook', year: 2016,
    citation: 'Bone tumors. In: Varshney MK, ed. Essential Orthopedics (Principles and Practice). New Delhi: Jaypee; 2016: chapter 5, pp. 159 onward (Enneking staging p. 160, biopsy pp. 171\u2013172, limb salvage p. 174, response to chemotherapy p. 177, giant cell tumour pp. 218\u2013219).' },
  { id: 'targetortho-gp-bone-tumours', short: 'Gupta, General principles and approach to bone tumours (Target Ortho lecture)', kind: 'review', year: 2025,
    citation: 'Gupta R. General Principles and Approach to Bone Tumours. Target Ortho lecture slides (94 slides), shared by the user in this project. Used for exam and OPD points: age and site lists, the seven-step X-ray read, biopsy rules, and the staging tables as taught. It is a teaching deck, not a peer-reviewed source: figures from it were not copied.' }
];
