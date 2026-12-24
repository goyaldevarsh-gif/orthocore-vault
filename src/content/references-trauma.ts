import type { Reference } from './types';

/** References for the trauma track. Page numbers are left out where our copy of the book has none we could check. */
const RG = (n: number, title: string, authors: string): Reference => ({
  id: `rg10-ch${n}`, short: `Rockwood & Green 10e, ch. ${n}`, kind: 'textbook', year: 2025,
  citation: `${authors}. ${title}. In: Tornetta P III, Ricci WM, Ostrum RF, McKee MD, Ollivere BJ, de Ridder VA, eds. Rockwood and Green’s Fractures in Adults. 10th ed. Wolters Kluwer; 2025: chapter ${n}.`
});
const MC = (n: number, title: string): Reference => ({
  id: `mcrae4-c${n}`, short: `McRae 4e, ch. ${n}`, kind: 'textbook', year: 2024,
  citation: `${title}. In: White TO, Mackenzie SP. McRae’s Orthopaedic Trauma and Emergency Fracture Management. 4th ed. Elsevier; 2024: chapter ${n}.`
});
const AO = (id: string, short: string, title: string): Reference => ({
  id, short, kind: 'textbook', year: 2017,
  citation: `${title}. In: Buckley RE, Moran CG, Apivatthakakul T, eds. AO Principles of Fracture Management. 3rd ed. Thieme; 2017.`
});

export const TRAUMA_REFS: Reference[] = [
  { id: 'rg10-prox-ulna', short: 'Rockwood & Green 10e, proximal ulna fractures', kind: 'textbook', year: 2025,
    citation: 'Proximal ulna fractures (olecranon). In: Tornetta P III, Ricci WM, Ostrum RF, McKee MD, Ollivere BJ, de Ridder VA, eds. Rockwood and Green’s Fractures in Adults. 10th ed. Wolters Kluwer; 2025. Chapter number not checked in our copy.' },
  RG(7, 'Imaging considerations in orthopaedic trauma', 'Dynako J, Joseph NM, Rickets C, Mamczak CN'),
  RG(10, 'Principles of nonoperative management of fractures', 'Ollivere BJ, Duckworth AD'),
  RG(11, 'Principles of external fixation', 'Watson JT'),
  RG(12, 'Principles and biomechanics of internal fixation', 'Bishop JA, Goodnough LH, Gardner MJ'),
  RG(14, 'Management of the multiply injured patient', 'Brahmbhatt TS, Vallier HA'),
  RG(16, 'Classification and initial management of open fractures', 'Ferguson J, Govaert G, McNally M'),
  RG(17, 'Acute compartment syndrome', 'Harvey EJ, Bernstein M, Duckworth AD'),
  RG(18, 'Principles of mangled extremity management', 'Johnson JL, Gaski GE'),
  RG(19, 'Soft tissue coverage for injuries and fractures', 'Khan U, Kelly MB, O’Grady E, Al-Hourani K'),
  RG(20, 'Principles of nerve injuries and their management', 'Hems TEJ'),
  RG(21, 'Limb amputation after trauma', 'Penn-Barwell JG, Kendrew JM, McVie JL, Sargeant ID, Rowlands TK'),
  RG(26, 'Venous thromboembolism in patients with skeletal trauma', 'Schneider PS'),
  RG(27, 'Complex regional pain syndrome', 'Frölke JP, Boersma E'),
  RG(28, 'Perioperative pain management of fractures', 'Miller A, Flanagan CD, Mir H'),
  RG(29, 'Osteomyelitis and other orthopaedic infections', 'Panteli M, Giannoudis PV'),
  RG(30, 'Principles of nonunion and bone defect treatment', 'Ricci WM, Ollivere BJ'),
  RG(31, 'Principles of malunion treatment', 'Brinker MR, O’Connor DP, Warner SJ'),
  MC(2, 'Management of the injured patient'),
  MC(3, 'Limb-threatening injuries'),
  MC(4, 'Closed management of fractures'),
  MC(15, 'Pelvis'),
  MC(14, 'Spine'),
  MC(5, 'Operative management of fractures'),
  MC(8, 'Shoulder girdle'),
  MC(9, 'Humerus'),
  MC(10, 'Elbow'),
  MC(11, 'Forearm'),
  MC(12, 'Wrist and carpus'),
  MC(13, 'Hand'),
  MC(16, 'Acetabulum'),
  MC(17, 'Hip'),
  MC(18, 'Femur'),
  MC(19, 'Knee'),
  MC(20, 'Tibia'),
  MC(21, 'Ankle'),
  MC(22, 'Foot'),
  MC(23, 'Principles of paediatric trauma'),
  MC(24, 'Upper limb paediatric trauma'),
  MC(25, 'Lower limb paediatric trauma'),
  { id: 'koval-hof6', short: 'Handbook of Fractures 6e', kind: 'textbook', year: 2020, citation: 'Egol KA, Koval KJ, Zuckerman JD. Handbook of Fractures. 6th ed. Wolters Kluwer; 2020.' },
  { id: 'hop4-ch1', short: 'Hoppenfeld, Surgical Exposures, ch. 1', kind: 'textbook', year: 2009, citation: 'Hoppenfeld S, deBoer P, Buckley R. The Shoulder. In: Surgical Exposures in Orthopaedics: The Anatomic Approach. 4th ed. Lippincott Williams & Wilkins; 2009: chapter 1.' },
  { id: 'hop4-ch2', short: 'Hoppenfeld, Surgical Exposures, ch. 2', kind: 'textbook', year: 2009, citation: 'Hoppenfeld S, deBoer P, Buckley R. The Humerus. In: Surgical Exposures in Orthopaedics: The Anatomic Approach. 4th ed. Lippincott Williams & Wilkins; 2009: chapter 2.' },
  { id: 'hop4-ch3', short: 'Hoppenfeld, Surgical Exposures, ch. 3', kind: 'textbook', year: 2009, citation: 'Hoppenfeld S, deBoer P, Buckley R. The Elbow. In: Surgical Exposures in Orthopaedics: The Anatomic Approach. 4th ed. Lippincott Williams & Wilkins; 2009: chapter 3.' },
  { id: 'hop4-ch4', short: 'Hoppenfeld, Surgical Exposures, ch. 4', kind: 'textbook', year: 2009, citation: 'Hoppenfeld S, deBoer P, Buckley R. The Forearm. In: Surgical Exposures in Orthopaedics: The Anatomic Approach. 4th ed. Lippincott Williams & Wilkins; 2009: chapter 4.' },
  { id: 'hop4-ch5', short: 'Hoppenfeld, Surgical Exposures, ch. 5', kind: 'textbook', year: 2009, citation: 'Hoppenfeld S, deBoer P, Buckley R. The Wrist and Hand. In: Surgical Exposures in Orthopaedics: The Anatomic Approach. 4th ed. Lippincott Williams & Wilkins; 2009: chapter 5.' },
  { id: 'hop4-ch7', short: 'Hoppenfeld, Surgical Exposures, ch. 7', kind: 'textbook', year: 2009, citation: 'Hoppenfeld S, deBoer P, Buckley R. Pelvis and Acetabulum. In: Surgical Exposures in Orthopaedics: The Anatomic Approach. 4th ed. Lippincott Williams & Wilkins; 2009: chapter 7.' },
  { id: 'hop4-ch8', short: 'Hoppenfeld, Surgical Exposures, ch. 8', kind: 'textbook', year: 2009, citation: 'Hoppenfeld S, deBoer P, Buckley R. The Hip. In: Surgical Exposures in Orthopaedics: The Anatomic Approach. 4th ed. Lippincott Williams & Wilkins; 2009: chapter 8.' },
  { id: 'hop4-ch9', short: 'Hoppenfeld, Surgical Exposures, ch. 9', kind: 'textbook', year: 2009, citation: 'Hoppenfeld S, deBoer P, Buckley R. The Femur. In: Surgical Exposures in Orthopaedics: The Anatomic Approach. 4th ed. Lippincott Williams & Wilkins; 2009: chapter 9.' },
  { id: 'hop4-ch10', short: 'Hoppenfeld, Surgical Exposures, ch. 10', kind: 'textbook', year: 2009, citation: 'Hoppenfeld S, deBoer P, Buckley R. The Knee. In: Surgical Exposures in Orthopaedics: The Anatomic Approach. 4th ed. Lippincott Williams & Wilkins; 2009: chapter 10.' },
  { id: 'hop4-ch11', short: 'Hoppenfeld, Surgical Exposures, ch. 11', kind: 'textbook', year: 2009, citation: 'Hoppenfeld S, deBoer P, Buckley R. The Tibia and Fibula. In: Surgical Exposures in Orthopaedics: The Anatomic Approach. 4th ed. Lippincott Williams & Wilkins; 2009: chapter 11.' },
  { id: 'hop4-ch12', short: 'Hoppenfeld, Surgical Exposures, ch. 12', kind: 'textbook', year: 2009, citation: 'Hoppenfeld S, deBoer P, Buckley R. The Foot and Ankle. In: Surgical Exposures in Orthopaedics: The Anatomic Approach. 4th ed. Lippincott Williams & Wilkins; 2009: chapter 12.' },
  AO('aop3-vol1', 'AO Principles 3e, Vol. 1', 'Volume 1: Principles')
];
