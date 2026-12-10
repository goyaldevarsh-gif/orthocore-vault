import type { Pathway } from './types';

/**
 * Interactive pathways. Every end node that recommends a treatment carries a ref.
 * These are decision aids for learning; they do not replace senior judgement.
 */
export const PATHWAYS: Pathway[] = [
  {
    id: 'drf-decision', title: 'Distal radius fracture: treatment decision', topic: 'distal-radius-fracture',
    summary: 'From the ED X-ray to cast, wires or plate.', start: 'open',
    nodes: [
      { id: 'open', q: 'Is the fracture open, or is there acute median nerve compromise or vascular injury?', options: [{ label: 'Yes', to: 'emergency' }, { label: 'No', to: 'direction' }] },
      { id: 'emergency', result: 'Urgent orthopaedic management: debridement and stabilisation for open fractures (BOAST Open Fractures); urgent senior review for progressive median nerve symptoms.', tone: 'warn', ref: 'boast-drf-2017' },
      { id: 'direction', q: 'Which way is the distal fragment displaced?', options: [{ label: 'Undisplaced / minimal', to: 'stable' }, { label: 'Dorsal', to: 'reduce' }, { label: 'Volar (Smith type)', to: 'volar' }] },
      { id: 'stable', result: 'Stable fracture: removable support or cast and early mobilisation once pain allows. Fracture clinic within 72 hours.', tone: 'ok', ref: 'boast-drf-2017' },
      { id: 'volar', result: 'Treat as unstable: consider open reduction and volar plate fixation.', tone: 'op', ref: 'boast-drf-2017' },
      { id: 'reduce', q: 'Closed reduction under regional anaesthesia and moulded cast. What is the patient\'s age?', options: [{ label: 'Under 65', to: 'young' }, { label: '65 and over', to: 'older' }] },
      { id: 'young', q: 'After reduction (or on the 1–2 week film): shortening >3 mm, dorsal tilt >10° or step-off >2 mm?', options: [{ label: 'Yes', to: 'fix' }, { label: 'No', to: 'cast' }] },
      { id: 'cast', result: 'Continue cast with repeat X-ray at 1–2 weeks if the pattern is unstable. Consider cast removal and mobilisation at about 4 weeks.', tone: 'ok', ref: 'boast-drf-2017' },
      { id: 'fix', q: 'Does closed manipulation restore the radiocarpal joint?', options: [{ label: 'Yes', to: 'kwire' }, { label: 'No / complex articular', to: 'orif' }] },
      { id: 'kwire', result: 'Operative fixation. K-wires are reasonable (DRAFFT: similar 12-month function to plate); a volar plate gives faster early recovery. Extra-articular: within 1 week.', tone: 'op', ref: 'aaos-drf-2020' },
      { id: 'orif', result: 'Open reduction and internal fixation (usually volar locking plate). Intra-articular: within 72 hours of injury.', tone: 'op', ref: 'boast-drf-2017' },
      { id: 'older', q: 'Significant deformity, neurological compromise, or a high-demand patient?', options: [{ label: 'Yes', to: 'older-op' }, { label: 'No', to: 'older-cast' }] },
      { id: 'older-cast', result: 'Non-operative treatment: surgery does not improve long-term patient-reported outcome at 65 and over (strong evidence).', tone: 'ok', ref: 'aaos-drf-2020' },
      { id: 'older-op', result: 'Discuss fixation individually with a senior: weigh demand and bone quality. Expect faster early recovery with a plate but similar 12-month function (CROSSFIRE).', tone: 'op', ref: 'crossfire-2021' }
    ]
  },
  {
    id: 'acl-decision', title: 'ACL injury: rehab first or reconstruct?', topic: 'acl-injury',
    summary: 'Shared decision after a confirmed ACL tear.', start: 'locked',
    nodes: [
      { id: 'locked', q: 'Is the knee locked (cannot fully extend) or is there a multiligament injury?', options: [{ label: 'Yes', to: 'urgent' }, { label: 'No', to: 'meniscus' }] },
      { id: 'urgent', result: 'Early surgical review: displaced bucket-handle meniscal tear or multiligament injury favours early anatomic reconstruction with repair of the other structures.', tone: 'warn', ref: 'panther-acl-2020' },
      { id: 'meniscus', q: 'Repairable meniscal tear on MRI?', options: [{ label: 'Yes', to: 'early' }, { label: 'No', to: 'sport' }] },
      { id: 'early', result: 'Favour early anatomic ACL reconstruction with meniscal repair.', tone: 'op', ref: 'panther-acl-2020' },
      { id: 'sport', q: 'Does the patient want to return to jumping, cutting or pivoting sport?', options: [{ label: 'Yes', to: 'pivot' }, { label: 'No, straight-line / daily activity', to: 'rehab' }] },
      { id: 'pivot', result: 'Reconstruction preferred for medium- to long-term pivoting sport. If surgery is chosen, early reconstruction; autograft; reconstruct rather than repair.', tone: 'op', ref: 'aaos-acl-2022' },
      { id: 'rehab', q: 'Structured progressive rehabilitation. Persistent giving way despite good rehab?', options: [{ label: 'Yes', to: 'late' }, { label: 'No', to: 'continue' }] },
      { id: 'late', result: 'Refer for anatomic ACL reconstruction (persistent instability despite optimal rehabilitation).', tone: 'op', ref: 'panther-acl-2020' },
      { id: 'continue', result: 'Continue non-operative care with activity advice; KANON showed similar 2-year outcomes with rehab plus optional delayed reconstruction.', tone: 'ok', ref: 'kanon-2010' }
    ]
  }
];

export const PATHWAY_MAP: Record<string, Pathway> = Object.fromEntries(PATHWAYS.map((p) => [p.id, p]));
