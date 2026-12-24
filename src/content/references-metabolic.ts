import type { Reference } from './types';

const AP = 'In: Blom A, Warwick D, Whitehouse M, eds. Apley & Solomon\u2019s System of Orthopaedics and Trauma. 10th ed. Boca Raton: CRC Press; 2018';

/** References for the Metabolic Bone and Rheumatology track. Each was read in the project copy of the book or opened online. */
export const METABOLIC_REFS: Reference[] = [
  { id: 'apley10-ch7', short: 'Apley 10e, ch. 7 (metabolic and endocrine bone disorders)', kind: 'textbook', year: 2018,
    citation: `Clark E, Tobias J. Metabolic and endocrine bone disorders. ${AP}: chapter 7, pp. 121\u2013156.` },
  { id: 'apley10-ch3', short: 'Apley 10e, ch. 3 (inflammatory rheumatic disorders)', kind: 'textbook', year: 2018,
    citation: `Edwards C. Inflammatory rheumatic disorders. ${AP}: chapter 3, pp. 65\u201382.` },
  { id: 'apley10-ch4', short: 'Apley 10e, ch. 4 (crystal deposition disorders)', kind: 'textbook', year: 2018,
    citation: `Creamer P, Kassimos D. Crystal deposition disorders. ${AP}: chapter 4, pp. 83\u201390.` }
];
