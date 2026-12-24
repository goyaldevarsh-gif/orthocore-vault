import type { Reference } from './types';

const DD = 'In: DeLee JC, Drez D Jr, Miller MD, eds. DeLee & Drez’s Orthopaedic Sports Medicine: Principles and Practice. 4th ed. Philadelphia: Elsevier Saunders; 2015';

/** References for the Sports Medicine track. */
export const SPORTS_REFS: Reference[] = [
  {
    id: 'delee-4e-ch13', short: 'DeLee & Drez, ch. 13 (fractures in sports medicine, stress fractures, return to sport)', kind: 'textbook', year: 2015,
    citation: `McCormack RG, Lopez CA. Commonly encountered fractures in sports medicine. ${DD}: chapter 13, pp. 160–170.`
  },
  {
    id: 'delee-4e-ch87', short: 'DeLee & Drez, ch. 87 (hip and thigh contusions and strains)', kind: 'textbook', year: 2015,
    citation: `McMillan S, Buconi B, Montano M. Hip and thigh contusions and strains. ${DD}: chapter 87, pp. 1006–1014.`
  },
  {
    id: 'delee-4e-ch88', short: 'DeLee & Drez, ch. 88 (hamstring injuries)', kind: 'textbook', year: 2015,
    citation: `Guanche CA. Hamstring injuries. ${DD}: chapter 88, pp. 1015–1021.`
  },
  {
    id: 'delee-4e-ch100', short: 'DeLee & Drez, ch. 100 (medial collateral ligament injuries)', kind: 'textbook', year: 2015,
    citation: `Medial collateral ligament injuries, with Box 100-1 return-to-play guidelines. ${DD}: chapter 100.`
  },
  {
    id: 'mri-ortho-hip', short: 'MRI for Orthopaedic Surgeons, ch. 7 (hip)', kind: 'textbook', year: 2010,
    citation: 'The hip. In: Khanna AJ, ed. MRI for Orthopaedic Surgeons. New York: Thieme; 2010: chapter 7 (muscle strains, stress fractures of the femoral neck).'
  }
];
