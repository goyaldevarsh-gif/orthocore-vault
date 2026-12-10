import type { EvidenceItem } from './types';

/** Evidence Updates feed: newest first. */
export const EVIDENCE: EvidenceItem[] = [
  { id: 'e-aaos-acl', date: '2022', kind: 'Guideline', title: 'AAOS updates its ACL guideline', takeaway: 'Early reconstruction preferred when surgery is chosen; reconstruct rather than repair; favour autograft. LET/ALL can be added to hamstring grafts in selected patients.', ref: 'aaos-acl-2022', topics: ['acl-injury'] },
  { id: 'e-crossfire', date: '2021', kind: 'Trial', title: 'CROSSFIRE: plate vs cast in patients 60 and over', takeaway: 'No meaningful difference in 12-month wrist pain and function between volar plating and closed reduction plus cast.', ref: 'crossfire-2021', topics: ['distal-radius-fracture'] },
  { id: 'e-aaos-drf', date: '2020', kind: 'Guideline', title: 'AAOS/ASSH distal radius guideline', takeaway: 'Thresholds for surgery under 65 (>3 mm shortening, >10° dorsal tilt, >2 mm step); no long-term benefit of surgery at 65 and over.', ref: 'aaos-drf-2020', topics: ['distal-radius-fracture'] },
  { id: 'e-stability', date: '2020', kind: 'Trial', title: 'STABILITY: LET reduces hamstring graft failure', takeaway: 'Graft rupture 11% → 4% at 2 years in young high-risk patients when LET was added (NNT ≈ 14).', ref: 'stability-2020', topics: ['acl-injury'] },
  { id: 'e-panther', date: '2020', kind: 'Consensus', title: 'Panther Symposium ACL treatment consensus', takeaway: 'Operative and non-operative treatment both acceptable; shared decision-making; pivoting athletes and repairable menisci favour surgery.', ref: 'panther-acl-2020', topics: ['acl-injury'] },
  { id: 'e-drafft', date: '2014', kind: 'Trial', title: 'DRAFFT: K-wires vs volar locking plate', takeaway: 'Similar 12-month function in dorsally displaced fractures; K-wires cheaper and quicker.', ref: 'drafft-2014', topics: ['distal-radius-fracture'] },
  { id: 'e-kanon', date: '2010', kind: 'Trial', title: 'KANON: rehab-first vs early ACL reconstruction', takeaway: 'No difference at 2 years; only 23 of 59 in the rehab-first group needed delayed reconstruction.', ref: 'kanon-2010', topics: ['acl-injury'] }
];
