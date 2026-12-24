import type { Reference } from './types';

const AP = 'In: Blom A, Warwick D, Whitehouse M, eds. Apley & Solomon\u2019s System of Orthopaedics and Trauma. 10th ed. Boca Raton: CRC Press; 2018';

/** References for the Metabolic Bone and Rheumatology track. Each was read in the project copy of the book or opened online. */
export const METABOLIC_REFS: Reference[] = [
  { id: 'apley10-ch7', short: 'Apley 10e, ch. 7 (metabolic and endocrine bone disorders)', kind: 'textbook', year: 2018,
    citation: `Clark E, Tobias J. Metabolic and endocrine bone disorders. ${AP}: chapter 7, pp. 121\u2013156.` },
  { id: 'apley10-ch3', short: 'Apley 10e, ch. 3 (inflammatory rheumatic disorders)', kind: 'textbook', year: 2018,
    citation: `Edwards C. Inflammatory rheumatic disorders. ${AP}: chapter 3, pp. 65\u201382.` },
  { id: 'apley10-ch4', short: 'Apley 10e, ch. 4 (crystal deposition disorders)', kind: 'textbook', year: 2018,
    citation: `Creamer P, Kassimos D. Crystal deposition disorders. ${AP}: chapter 4, pp. 83\u201390.` },
  { id: 'acr-eular-gout-2015', short: 'Neogi 2015, ACR/EULAR gout classification criteria', kind: 'guideline', year: 2015,
    citation: 'Neogi T, Jansen TLTA, Dalbeth N, et al. 2015 Gout classification criteria: an American College of Rheumatology/European League Against Rheumatism collaborative initiative. Arthritis Rheumatol 2015;67:2557\u201368. doi:10.1002/art.39254', url: 'https://doi.org/10.1002/art.39254' },
  { id: 'pisetsky-ward-2012', short: 'Pisetsky and Ward 2012, advances in treatment of inflammatory arthritis (2010 RA criteria, ASAS axial SpA criteria)', kind: 'review', year: 2012,
    citation: 'Pisetsky DS, Ward MM. Advances in the treatment of inflammatory arthritis. Best Pract Res Clin Rheumatol 2012;26:251\u201383. doi:10.1016/j.berh.2012.03.001', url: 'https://doi.org/10.1016/j.berh.2012.03.001' },
  { id: 'reumatologia-2022-joint-scores', short: 'Reumatologia 2022, methods of assessment of joint involvement (CDAI, SDAI, DAS28 bands)', kind: 'review', year: 2022,
    citation: 'Methods of assessment of joint involvement in various systemic connective tissue diseases. Reumatologia 2022;60:53\u201362. doi:10.5114/reum.2022.114186', url: 'https://doi.org/10.5114/reum.2022.114186' },
  { id: 'measure-msk-ch6', short: 'Measurements in MSK Radiology, ch. 6 (cervical spine)', kind: 'textbook', year: 2020,
    citation: 'Roche C. Cervical spine. In: Cassar-Pullicino VN, Davies AM, eds. Measurements in Musculoskeletal Radiology. Springer; 2020: chapter 6, pp. 105\u2013180.' },
  { id: 'acr-aahks-2022', short: 'ACR/AAHKS 2022, perioperative antirheumatic drugs in hip and knee arthroplasty', kind: 'guideline', year: 2022,
    citation: 'Goodman SM, et al. 2022 American College of Rheumatology/American Association of Hip and Knee Surgeons guideline for the perioperative management of antirheumatic medication in patients with rheumatic diseases undergoing elective total hip or total knee arthroplasty. PubMed 35732511. Read from the AAHKS summary table; the full text was not opened.', url: 'https://www.aahks.org/wp-content/uploads/2026/03/Periop-Management-of-Antirheumatic-Drugs.pdf' }
];
