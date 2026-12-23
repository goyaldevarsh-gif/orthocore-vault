/**
 * Tick-off checklists for knee and hip arthroplasty (examination, planning, theatre, follow-up,
 * painful joint, infection work-up). They list what to check, not how to treat. Items come from
 * standard practice and the arthroplasty textbooks; none is a dose or a guideline recommendation.
 * Ticks are kept on the device only.
 */
export interface Checklist {
  id: string;
  title: string;
  sub: string;
  joint: 'knee' | 'hip' | 'both';
  sections: { title: string; items: string[] }[];
  refs: string[];
  check?: string[];
}

export const CHECKLISTS: Checklist[] = [
  {
    id: 'knee-exam', title: 'Knee examination before replacement', sub: 'OPD: what to check in the painful arthritic knee', joint: 'knee',
    sections: [
      { title: 'Ask and watch', items: ['Pain site, night pain, walking distance, stairs, aids', 'Gait: limp, thrust, stiff knee gait', 'Standing alignment: varus or valgus, rotation, foot position'] },
      { title: 'Movement', items: ['Range of motion, both active and passive', 'Fixed flexion deformity (measure it)', 'Extensor lag and quadriceps strength', 'Patellar tracking and patellar grind'] },
      { title: 'Stability', items: ['Varus and valgus stress at 0° and 30°: is the deformity correctable?', 'MCL and LCL competence', 'ACL and PCL status'] },
      { title: 'Always', items: ['Skin: scars, infection, psoriasis, ulcers', 'Pulses and neurological check', 'Examine the hip and spine: referred pain is common'] }
    ],
    refs: ['campbell-2021-ch7'], check: ['Checklist built from standard examination practice and a knee-replacement tool list supplied by the project owner. Not a quote from a supplied book.']
  },
  {
    id: 'tkr-planning', title: 'Pre-operative TKR planning', sub: 'X-rays, measurements and the plan on paper', joint: 'knee',
    sections: [
      { title: 'Films', items: ['Standing AP knee', 'Standing flexed (Rosenberg) view', 'Lateral', 'Skyline or Merchant for the patella', 'Full-length standing hip–knee–ankle film', 'CT rotation profile or MRI only for selected cases'] },
      { title: 'Measure', items: ['HKA, mLDFA, MPTA and JLCA: where is the deformity, femur or tibia?', 'Posterior tibial slope', 'Femoral rotation: posterior condylar line, transepicondylar axis, Whiteside’s line', 'Joint line level and posterior condylar offset', 'Patellar height (Insall–Salvati, Caton–Deschamps)'] },
      { title: 'Decide', items: ['Sizes and resection levels (template)', 'Bone defects: augments, stems, grafts ready?', 'Level of constraint needed and backup implants', 'Alignment strategy and releases expected'] }
    ],
    refs: ['campbell-2021-ch7', 'scott-tka-3e-ch2'], check: ['Built from the project owner’s tool list and standard planning practice. Tools for these measurements are under Tools.']
  },
  {
    id: 'tkr-theatre', title: 'TKR in theatre: checks before closing', sub: 'Alignment, balance, patella, fixation', joint: 'knee',
    sections: [
      { title: 'Cuts and rotation', items: ['Distal femoral cut and tibial cut checked against the guide', 'Femoral rotation and tibial rotation checked', 'Posterior tibial slope as planned'] },
      { title: 'Balance', items: ['Extension gap rectangular and equal on both sides', 'Flexion gap rectangular and equal to extension', 'Trial: full extension, flexion, no lift-off, stable at 0°, 30° and 90°'] },
      { title: 'Patella and fixation', items: ['Patella tracks without a lateral release or thumb pressure (no-thumb test)', 'Joint line not raised, patella not overstuffed', 'Cement mantle even, bone dry, no debris', 'Final alignment checked'] }
    ],
    refs: ['scott-tka-3e-ch2', 'insall-6e-ch151'], check: ['Summarises the Batch 1 topics (bone cuts, component rotation, gap balancing, patella). Check the topics for the numbers.']
  },
  {
    id: 'knee-followup', title: 'TKR follow-up', sub: 'Clinic and X-ray check after knee replacement', joint: 'knee',
    sections: [
      { title: 'Clinic', items: ['Pain: when, where, start-up or night pain', 'Range of motion and extensor lag', 'Stability in flexion and extension', 'Wound, warmth, effusion, sinus'] },
      { title: 'X-ray (compare with the first film)', items: ['Component alignment and sizing', 'Radiolucent lines: zone and width', 'Joint line restored', 'Patellar tracking and position', 'Osteolysis or subsidence'] }
    ],
    refs: ['campbell-2021-ch7'], check: ['Built from the project owner’s post-operative assessment list.']
  },
  {
    id: 'hip-exam', title: 'Hip examination before replacement', sub: 'OPD: what to check in the painful arthritic hip', joint: 'hip',
    sections: [
      { title: 'Watch', items: ['Gait and Trendelenburg sign', 'Single-leg stance', 'Pelvic obliquity and standing posture'] },
      { title: 'Movement and tests', items: ['Range of motion, both hips', 'Thomas test for fixed flexion deformity', 'FABER, FADIR and log-roll', 'Stinchfield (resisted straight leg raise)'] },
      { title: 'Length and strength', items: ['True and apparent leg length', 'Abductor strength'] },
      { title: 'Always', items: ['Lumbar spine and spinopelvic stiffness (it changes the safe cup position)', 'Knee examination: hip pain may be referred to the knee', 'Skin and neurovascular status'] }
    ],
    refs: ['campbell-2021-ch3'], check: ['Built from standard examination practice and the project owner’s hip tool list. Spine–pelvis point is from Campbell ch. 3 (Table 3.1).']
  },
  {
    id: 'thr-planning', title: 'Pre-operative THR planning', sub: 'X-rays, measurements and the plan on paper', joint: 'hip',
    sections: [
      { title: 'Films', items: ['AP pelvis with both hips', 'AP and lateral of the hip (cross-table lateral)', 'CT for complex anatomy, MRI only if the diagnosis is uncertain', 'Standing and sitting lateral spine–pelvis film if the spine is stiff or fused'] },
      { title: 'Measure', items: ['Centre of rotation and hip centre', 'Femoral offset and global offset', 'Leg length difference', 'Femoral version', 'Canal shape: Dorr type, canal flare index, cortical index', 'Pelvic tilt and sacral slope'] },
      { title: 'Decide', items: ['Cup size and stem size and type (cemented or not)', 'Target cup inclination and anteversion for this spine', 'Bearing and head size, dual mobility or constraint if at risk', 'Bone defects or dysplasia (Crowe) and backup implants'] }
    ],
    refs: ['campbell-2021-ch3'], check: ['Built from the project owner’s hip tool list. Cup targets by spine pattern are in Campbell Table 3.1; use the cup position check under Tools.']
  },
  {
    id: 'thr-theatre', title: 'THR in theatre: checks before closing', sub: 'Cup, stem, length, offset, stability', joint: 'hip',
    sections: [
      { title: 'Cup', items: ['Cup seated on bone, rim not proud', 'Inclination and anteversion by the transverse ligament and landmarks', 'Osteophytes and soft tissue that could impinge removed'] },
      { title: 'Stem', items: ['Broach stable and in the planned version', 'Trial reduction: length and offset', 'Shuck test and leg length against the other side'] },
      { title: 'Stability', items: ['Range of motion tested: flexion, internal rotation, extension with external rotation', 'No impingement and no tendency to dislocate', 'Combined anteversion makes sense', 'Fluoroscopy or X-ray if in doubt'] }
    ],
    refs: ['campbell-2021-ch3'], check: ['Built from the project owner’s intra-operative tool list and Campbell ch. 3. Approach-specific tests differ.']
  },
  {
    id: 'hip-followup', title: 'THR follow-up', sub: 'Clinic and X-ray check after hip replacement', joint: 'hip',
    sections: [
      { title: 'Clinic', items: ['Pain: groin, thigh, start-up or night', 'Stability: any dislocation or feeling of giving way', 'Leg length and gait', 'Wound and sinus'] },
      { title: 'X-ray (compare with the first film)', items: ['Cup inclination and anteversion', 'Stem alignment and subsidence', 'Leg length, offset and centre of rotation', 'Radiolucent lines by DeLee–Charnley and Gruen zones', 'Osteolysis', 'Heterotopic ossification (Brooker)'] }
    ],
    refs: ['campbell-2021-ch3'], check: ['Built from the project owner’s post-operative assessment list.']
  },
  {
    id: 'periop-optimisation', title: 'Before elective knee or hip replacement', sub: 'Optimise the patient: risk, infection, bleeding, clots', joint: 'both',
    sections: [
      { title: 'Risk', items: ['ASA grade and Charlson index', 'BMI, HbA1c in diabetes, haemoglobin, albumin', 'Smoking and alcohol', 'Sleep apnoea screen, delirium and frailty risk in the elderly'] },
      { title: 'Infection', items: ['Skin intact, no active infection elsewhere', 'Dental and urinary sources dealt with if symptomatic', 'Decolonisation and antibiotic plan per local protocol'] },
      { title: 'Bleeding and clots', items: ['Anticoagulants and antiplatelets: stop and restart plan', 'Tranexamic acid plan', 'VTE risk and prophylaxis plan'] },
      { title: 'Plan', items: ['Consent: risks, expectations, rehabilitation', 'Implants and backups confirmed', 'Discharge plan and help at home'] }
    ],
    refs: ['parvizi-pji-2014', 'aahks-txa-2018'], check: ['Built from the project owner’s perioperative tool list. Obesity as a PJI risk factor was read in Springer & Parvizi; the tranexamic acid CPG is cited for context. Thresholds and drug plans follow local protocol and are not given here.']
  },
  {
    id: 'painful-arthroplasty', title: 'Painful knee or hip replacement', sub: 'Work-up in order: find the cause before you operate', joint: 'both',
    sections: [
      { title: 'History', items: ['Was there ever a pain-free interval? (never: think infection, malposition or referred pain)', 'Start-up pain, night pain, pain on loading', 'Fever, wound problems, delayed healing'] },
      { title: 'Examination', items: ['Movement, stability and extensor mechanism or abductors', 'Leg length and rotation', 'Spine, hip or knee (the other joint), vascular and nerve causes'] },
      { title: 'Tests', items: ['X-ray against the earlier films: position, loosening, osteolysis, fracture', 'ESR and CRP', 'Aspirate the joint if infection is possible', 'CT for rotation and bone loss, bone scan or MRI with metal suppression if still unclear'] }
    ],
    refs: ['parvizi-pji-2014', 'rodriguez-merchan-revision-2015'], check: ['Order of work-up is standard practice and the project owner’s list. Infection steps follow Springer & Parvizi. Not a published algorithm.']
  },
  {
    id: 'pji-workup', title: 'Suspected periprosthetic infection', sub: 'Tests to send and criteria to apply', joint: 'both',
    sections: [
      { title: 'Blood', items: ['ESR and CRP (raised for weeks after surgery, so read early values with care)'] },
      { title: 'Aspirate the joint', items: ['Cell count and neutrophil percentage', 'Culture, ideally before any antibiotic', 'Leucocyte esterase, alpha-defensin, synovial CRP if available'] },
      { title: 'At surgery', items: ['Several tissue samples for culture', 'Histology of periprosthetic tissue', 'Sonication of removed implants if available', 'Look for a sinus tract and purulence'] },
      { title: 'Decide', items: ['Apply EBJIS 2021 or ICM 2018 (see the tools)', 'Classify by timing (Tsukayama)', 'Plan with the infection team: debridement with implant retention or exchange'] }
    ],
    refs: ['parvizi-pji-2014', 'parvizi-icm-2018', 'ebjis-2021'], check: ['MSIS items and the timing types were read in Springer & Parvizi. The test list follows the project owner’s infection tool list.']
  },
  {
    id: 'dair', title: 'DAIR: wash and keep the implant', sub: 'Before, during and after', joint: 'both',
    sections: [
      { title: 'Is it the right patient?', items: ['Early after surgery, or sudden and short symptoms', 'Implant firm on film', 'Skin good, no sinus', 'Germ known, or the infection team agrees'] },
      { title: 'Before', items: ['Joint fluid taken before any antibiotic, if the patient is stable', 'Implant names known, new insert, liner and head in all sizes', 'Full revision set in the room, if a part is loose', 'Consent: infection may come back, a bigger operation may follow'] },
      { title: 'In theatre', items: ['Fluid and at least 5 tissue samples', 'Moving parts out, back of the joint reached', 'All infected tissue removed until it bleeds', 'Every fixed part tested for loosening', 'Wash, new gloves, drapes and tools, then new parts'] },
      { title: 'After', items: ['Antibiotic plan written with the infection team, and a date to review it', 'Wound looked at early: a leaking wound goes back', 'Film and CRP at follow-up'] }
    ],
    refs: ['boa-specs-pji-2024', 'boast-pji-2023', 'parvizi-pji-2014', 'insall-6e-ch172'], check: ['Summarises our PJI treatment page. Time limits for DAIR differ between sources and are discussed there. No doses are given.']
  },
  {
    id: 'revision-tkr-planning', title: 'Revision TKR planning', sub: 'Reason, tools, bone, backup', joint: 'knee',
    sections: [
      { title: 'Reason', items: ['Cause of failure written in one line', 'Infection tested: CRP, ESR, joint fluid', 'Old operation notes and implant stickers found'] },
      { title: 'Patient', items: ['Scars, skin, pulses', 'Movement, lag, and stability in straight and in bend', 'Patella: height, bone, tracking'] },
      { title: 'Films', items: ['Standing AP, lateral, skyline, long leg film', 'AORI class for femur and tibia, one level worse expected', 'Joint line compared with the other knee', 'Shafts templated: length, width, offset'] },
      { title: 'Order', items: ['Extraction tools of that maker, thin osteotomes, small saw, wire saw, burr', 'Blocks, stems (offset too), cones or sleeves', 'Semi-constrained insert and a hinge', 'Cement, cables, graft, blood', 'Plan for exposure: snip, tubercle osteotomy'] }
    ],
    refs: ['rodriguez-merchan-revision-2015', 'insall-6e-ch171'], check: ['Summarises our Revision TKR page (Rodríguez-Merchán ch. 2, Insall & Scott ch. 171).']
  },
  {
    id: 'revision-thr-planning', title: 'Revision THR planning', sub: 'Cup, stem, bone, backup', joint: 'hip',
    sections: [
      { title: 'Reason', items: ['Pain place and start-up pain fit the finding', 'Infection tested: CRP, ESR, joint fluid if in doubt', 'Old notes: cup, liner, head size, taper'] },
      { title: 'Patient', items: ['Old scars and approach', 'Leg length, abductors, sciatic nerve written down', 'Any dislocation before, and the direction'] },
      { title: 'Films', items: ['Pelvis AP and whole femur in two planes', 'Paprosky class for cup and stem', 'CT if there is a big hole or a possible pelvic break', 'Cement or cup inside the pelvis: vessels studied', 'Osteotomy length measured, shaft left below it'] },
      { title: 'Order', items: ['Head and stem extractors, curved cup blades, flexible osteotomes, trephines, burr', 'Porous cups, screws, augments, cage', 'Long and tapered fluted stems', 'Large heads, dual mobility, constrained liner', 'Cables, plates, graft, blood'] }
    ],
    refs: ['campbell-2021-ch3', 'rodriguez-merchan-revision-2015'], check: ['Summarises our Revision THR page (Campbell ch. 3, pp. 286–321; Rodríguez-Merchán ch. 5).']
  },
  {
    id: 'safe-discharge', title: 'Ready to go home', sub: 'After a knee or hip replacement', joint: 'both',
    sections: [
      { title: 'Patient', items: ['Pain controlled with tablets', 'Walks safely with an aid, manages the toilet and the stairs at home', 'Eats, drinks, passes urine', 'Wound dry, observations normal, clear mind'] },
      { title: 'Limb', items: ['Nerves and pulses checked and written down', 'Film after surgery seen by the team', 'Hip: knows the movements to avoid, if your team uses precautions', 'Knee: knows how to work on full straightening'] },
      { title: 'Papers', items: ['Clot prevention: drug, dose and last day written', 'Old medicines: what to restart and when', 'Dates for wound check, physiotherapy and clinic', 'Implant names and side given to the patient'] },
      { title: 'Knows when to call', items: ['Leaking or red wound, fever', 'New calf pain, chest pain or breathlessness', 'Fall, sudden pain, short or turned leg', 'A phone number that is answered'] }
    ],
    refs: ['campbell-2021-ch3', 'campbell-2021-ch7', 'nice-ng157'], check: ['Built from our rehabilitation, clot prevention and follow-up pages and standard practice. Not a published list. Use your unit’s discharge criteria.']
  }
];

export const CHECKLIST_MAP: Record<string, Checklist> = Object.fromEntries(CHECKLISTS.map((c) => [c.id, c]));
