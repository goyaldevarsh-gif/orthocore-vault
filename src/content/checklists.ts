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
  joint: 'knee' | 'hip' | 'both' | 'scopy' | 'sports' | 'rehab' | 'metabolic' | 'infection';
  /** Optional filing override in the Tools page (see docs/TOOLS.md). */
  area?: 'arthroplasty' | 'arthroscopy' | 'trauma' | 'sports' | 'general';
  tag?: string;
  sections: { title: string; items: string[] }[];
  refs: string[];
  check?: string[];
}

export const CHECKLISTS: Checklist[] = [
  {
    id: 'rehab-bedridden-checklist', title: 'Bedridden patient: daily care', sub: 'Skin, turning, surface, hygiene. For the carer to tick', joint: 'rehab', area: 'general', tag: 'Rehabilitation',
    sections: [
      { title: 'Skin, twice a day', items: ['Whole skin checked, including the back, buttocks and heels', 'Red areas pressed for 3 seconds: does the redness stay?', 'No lying on a red area', 'Pain at any spot noted'] },
      { title: 'Turning', items: ['Turned every 2 hours by day and every 4 to 6 hours at night', 'Lying at 30\u00b0 tilt (right side, back, left side)', 'Patient lifted, not dragged', 'Head of bed no higher than 30\u00b0 unless breathing or feeding needs it', 'Not left on a bedpan longer than needed', 'No tubes or objects under the patient'] },
      { title: 'Surface and sitting', items: ['Pressure-reducing mattress in use if at risk', 'Mattress not in direct contact with the skin', 'No heating pad or hot water bottle on the skin', 'Sitting out: feet supported, no more than 30 minutes without relief'] },
      { title: 'Cleanliness and body care', items: ['Skin clean and dry; cleaned at once after soiling', 'Barrier product used with incontinence', 'Bath, mouth care, clean clothes and linen, nails', 'Fluids and fibre; bowel pattern noted'] },
      { title: 'Call the doctor', items: ['Skin broken or a red area that stays red', 'Fever, cough or new breathing trouble', 'Urine problems', 'The carer cannot cope'] }
    ],
    refs: ['palliative-pu-2023', 'lee-2025-bedridden'], check: ['Items restate the guideline for caregivers (Indian J Palliat Care 2023, Tables 3 and 4) and Lee, Singapore Med J 2025. Turning times have no proven best value; they follow the guideline. The treating doctor adjusts them.']
  },
  {
    id: 'rehab-phase-check', title: 'Ready for the next rehab phase?', sub: 'Goals of each phase from DeLee & Drez; tick before you move on', joint: 'rehab', area: 'general', tag: 'Rehabilitation',
    sections: [
      { title: 'Leaving the acute phase', items: ['Pain and inflammation are down', 'Motion is advancing within the surgeon\u2019s limits', 'Effects of immobilisation are limited (no new stiffness)', 'The patient knows the restrictions', 'The surgeon\u2019s week for the next step has been reached'] },
      { title: 'Leaving the intermediate phase', items: ['Motion is normal or near the other side', 'Posture and flexibility limits are addressed', 'Weak muscles are activated and strength is building', 'Exercises are pain free and in safe ranges', 'Dynamic stability and balance are started'] },
      { title: 'Leaving the advanced strengthening phase', items: ['Strength, power and endurance are improving on testing', 'Dynamic stability is good in challenging positions', 'Interval return programme is ready to start', 'No swelling or pain after the last sessions'] },
      { title: 'Return to activity', items: ['Sport or work specific training is in place', 'Interval return programme is being followed', 'Surgeon has cleared the return'] }
    ],
    refs: ['delee-4e-ch37'], check: ['Items restate the goals in DeLee & Drez ch. 37, Table 37-2. The chapter gives no numeric exit criteria, so none are invented here. The operating surgeon decides.']
  },
  {
    id: 'rehab-order-checklist', title: 'What to state in a rehab order', sub: 'Motion, weight-bearing, aids, and when to call', joint: 'rehab', area: 'general', tag: 'Rehabilitation',
    sections: [
      { title: 'Motion', items: ['Joint and side', 'Type: active, active-assisted, passive or resisted', 'Range written as an arc, for example 0\u201390\u00b0', 'Brace or splint that enforces the range, and when it comes off', 'Movements that are not allowed (for example external rotation)'] },
      { title: 'Weight-bearing', items: ['One term: non, toe-touch, partial or full', 'If partial: the percentage or the aim, and how the patient will check it', 'For how many weeks, and who will review it', 'Aid: crutches, frame or stick, and that the patient can use it', 'Acetabular fracture: toe-touch considered instead of non-weight-bearing'] },
      { title: 'Safety', items: ['The patient repeats the order back', 'Written copy given', 'Swelling, new pain, fever or numbness: whom to call', 'The surgeon\u2019s protocol attached or named'] }
    ],
    refs: ['mcrae4-c5'], check: ['Items follow McRae 4e ch. 5, pp. 101\u2013102 (terms, arc of motion, weight-bearing options and reasons). The last section is our working list.']
  },
  {
    id: 'sports-rts-knee', title: 'Return to sport after a knee ligament or meniscus injury', sub: 'Tick every box before full sport; criteria are those printed in DeLee & Drez', joint: 'sports',
    sections: [
      { title: 'Knee on examination', items: ['Full range of motion', 'No effusion', 'No instability on testing', 'No mechanical symptoms (locking, catching)', 'No tenderness over the injured ligament'] },
      { title: 'Strength and hop tests', items: ['Quadriceps and hamstring strength at least 85% of the other leg (ligament chapters); more than 80% in the meniscus chapter', 'Single-leg hop at least 85% of the other leg (posterolateral corner chapter); deficit under 15% on single-leg and crossover hops (meniscus chapter)', 'Repeat a hop test when tired: rested hops can look normal and 68% were abnormal when fatigued after ACL reconstruction'] },
      { title: 'Control and sport', items: ['No pain with running, agility drills, jumping or strengthening', 'Good knee control on single-leg balance and dynamic proprioception work', 'Passes sport-specific drills and functional screens', 'Brace, tape or pad decided if needed'] },
      { title: 'Decision (use the three-step model)', items: ['Health status checked (symptoms, swelling, range, strength, endurance, proprioception, mood)', 'Risk of this sport and position weighed', 'Pressures from coach, team, family and season named and set aside', 'Informed consent documented'] }
    ],
    refs: ['delee-4e-ch96', 'delee-4e-ch98', 'delee-4e-ch100', 'delee-4e-ch101', 'delee-4e-ch13'],
    check: ['Items read on 2026-12-24 in DeLee & Drez 4e: ch. 100 Box 100-1 (full motion, no instability, 85% strength, proprioception, no tenderness, no effusion), ch. 101 Table 101-2 and text (85% strength, 85% single-leg hop, no pain with running, agility and jumping), ch. 96 (over 80% strength, under 15% hop deficit, full motion, no mechanical symptoms), ch. 98 (no standard criteria; fatigued hops). DeLee gives no single agreed standard: these are the authors\' own tests.']
  },
  {
    id: 'sports-rtp-general', title: 'Return to play: the three steps for any injury', sub: 'Health status, sport risk, decision pressures', joint: 'sports',
    sections: [
      { title: 'Step 1: health status', items: ['Symptoms settled', 'Swelling and tenderness gone', 'Range of motion and flexibility', 'Strength, endurance and proprioception compared with the other side', 'Mood, fear and confidence', 'Past injuries and any other health problem'] },
      { title: 'Step 2: risk of this sport', items: ['Type of sport: collision, contact or non-contact', 'Position and dominant side', 'Level of play', 'Can the injury be protected with a pad, brace or tape?'] },
      { title: 'Step 3: pressures on the decision', items: ['Season timing and important games', 'Athlete, coach, family and agent pressure', 'Is pain being masked?', 'Who benefits from an early return?', 'Consent explained and written'] },
      { title: 'Graded return', items: ['Sport-specific drills at the first level with good form and control', 'Each next level only after the last one is passed', 'Change only one of frequency, intensity, time or type at once', 'Training with the team before competition'] }
    ],
    refs: ['delee-4e-ch13'],
    check: ['Steps and examples read on 2026-12-24 in DeLee & Drez 4e ch. 13 (McCormack, Lopez), which reproduces the decision-based model of Creighton and colleagues. The original paper was not opened.']
  },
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
  },
  {
    id: 'scopy-setup', title: 'Arthroscopy: before the first incision', sub: 'Room, equipment, patient and side. Knee and shoulder.', joint: 'scopy',
    sections: [
      { title: 'Before the day', items: ['VTE and anaesthetic risk identified and discussed in clinic', 'List of instruments and implants you need, and a second list of what you may need, given to theatre', 'Assistants and their roles told to theatre, and a short meeting with the team'] },
      { title: 'Equipment', items: ['Scope, camera, light cord, pump and shaver connected and working', 'Spare camera and spare light cord in the room', '30° scope on the tray, and a 70° scope available', 'Probe, spinal needle, punches in several shapes, graspers, blades and burr, cautery', 'Cannulas of several sizes, and you know the smallest each instrument needs', 'Monitor at your eye level and every control visible'] },
      { title: 'Patient', items: ['You saw the patient before sedation, history reviewed', 'Correct limb marked with your initials', 'Time-out before positioning', 'Table and holder set so every compartment can be reached', 'Other leg padded and hip flexed if in a holder (knee)', 'Head neutral, arms and knees padded, blood pressure plan agreed (beach chair)', 'Tourniquet decided and placed so the field is large enough'] },
      { title: 'After draping', items: ['Initials visible on the right limb', 'Time-out again', 'Fluid and pump ready, and you know how your pump reads'] }
    ],
    refs: ['aana-knee-ch1', 'atlas-knee-ch1', 'higgins-2017'], check: ['Built from the pearls and pitfalls of AANA The Knee ch. 1, and from Atlas ch. 1 and Higgins 2017 for the shoulder. Not a published list. Use your hospital’s own safety checklist as well.']
  },
  {
    id: 'scopy-knee-survey', title: 'Knee arthroscopy: look in this order', sub: 'A complete look before you treat the lesion', joint: 'scopy',
    sections: [
      { title: 'Enter', items: ['High anterolateral portal, sheath with a blunt obturator, knee extended to the suprapatellar pouch', 'Pump on at 30 to 40 mm Hg, suction only in bursts'] },
      { title: 'Front and sides', items: ['Suprapatellar pouch', 'Lateral gutter', 'Patellofemoral joint, with the knee bent and straight', 'Medial gutter'] },
      { title: 'Medial and notch', items: ['Medial compartment with gentle valgus', 'Back, middle and front of the medial meniscus', 'Whole medial femoral condyle cartilage, flexing and extending', 'ACL and PCL, and the ligamentum mucosum if it blocks the view'] },
      { title: 'Lateral', items: ['Figure-4 position', 'Back horn, body and front horn of the lateral meniscus', 'Lateral femoral condyle'] },
      { title: 'Work and finish', items: ['Anteromedial portal made with a spinal needle, under vision', 'Probe the menisci and the cruciates', 'Look behind the cruciates: posteromedial and posterolateral compartments', 'If the first look was limited, clear the block and look again', 'Irrigate, check no loose pieces remain', 'Close portals'] }
    ],
    refs: ['aana-knee-ch1', 'atlas-knee-ch1'], check: ['The order is the AANA author’s routine (ch. 1), with the Atlas ch. 1 additions. Both say any fixed routine works if you use it every time.']
  },
  {
    id: 'scopy-knee-mri-read', title: 'Knee MRI: read it in this order', sub: 'Sequences, three planes, then each structure', joint: 'scopy',
    sections: [
      { title: 'Before you look', items: ['Which sequences: T1, proton-density, T2, fat-suppressed, gradient echo', 'Right or left knee, and the side markers'] },
      { title: 'Sagittal, lateral to medial', items: ['Lateral femoral condyle and lateral meniscus: both horns, popliteal tendon', 'ACL: seen, continuous, normal signal and angle', 'PCL: uniform low signal', 'Medial meniscus: both horns and the root', 'Medial femoral condyle', 'Extensor mechanism: quadriceps and patellar tendons, fat pad'] },
      { title: 'Coronal, front to back', items: ['Collaterals: MCL (superficial and deep), LCL', 'Menisci: body, extrusion, root', 'Cruciates, notch', 'Posterolateral corner on coronal oblique images, and the peroneal nerve'] },
      { title: 'Axial', items: ['Patellofemoral joint: patella and trochlear cartilage', 'Medial retinaculum and MPFL', 'Popliteal fossa'] },
      { title: 'Finish', items: ['Match each T2 abnormality on T1', 'Bone: bruises, fractures, osteochondral lesions, marrow oedema', 'Loose bodies and effusion', 'A tear seen on one slice only: look at a second slice and plane'] }
    ],
    refs: ['mri-ortho-knee', 'insall-6e-ch1'], check: ['The order follows MRI for Orthopaedic Surgeons ch. 3 and 8. The structure list is from ch. 8 and Insall & Scott ch. 1. A fixed order matters more than which order.']
  },
  {
    id: 'scopy-shoulder-mri-read', title: 'Shoulder MRI: read it in this order', sub: 'Bone and outlet, cuff, biceps and interval, labrum and capsule', joint: 'scopy',
    sections: [
      { title: 'Before you look', items: ['Which planes and sequences: T1, fat-suppressed T2 or PD, gradient echo, arthrogram', 'Arm position: neutral, turned out, or ABER', 'Right or left, and the side marker'] },
      { title: '1. Bone and outlet', items: ['Acromion shape on the oblique sagittal slice just lateral to the AC joint', 'Spur: marrow fat inside it (a ligament or deltoid slip is dark on every sequence)', 'Os acromiale on axial: fluid or oedema either side means it moves', 'AC joint: capsule thickness, osteophyte pressing on the cuff', 'Coracoacromial ligament under 2 mm; coracohumeral interval'] },
      { title: '2. Rotator cuff', items: ['Supraspinatus and infraspinatus on oblique coronal and sagittal', 'Subscapularis and teres minor on axial and sagittal', 'Signal: dark, grey (tendinosis) or fluid-bright (tear)', 'Partial tear: which surface; full tear: gap and retraction', 'Magic angle excluded on T2', 'Muscle: bulk and fat on a T1 sagittal image (Goutallier); tangent sign'] },
      { title: '3. Biceps and rotator interval', items: ['Long head in the groove on axial: present, thick, torn, subluxed', 'Fluid in the sheath more than the joint effusion', 'Biceps lying medially: look inside the subscapularis (hidden lesion)', 'Interval and pulley on oblique sagittal'] },
      { title: '4. Labrum, capsule, cartilage', items: ['Anterior and posterior labrum on axial; superior labrum on coronal', 'Variants named: foramen, recess, Buford complex, cartilage undermining', 'Middle glenohumeral ligament traced over several slices', 'Bankart family, HAGL, SLAP type', 'Axillary pouch capsule under 4 mm', 'Humeral head: Hill-Sachs on the top two axial slices; glenoid rim loss'] },
      { title: 'Finish', items: ['Paralabral cyst: which notch, which nerve, which muscle', 'Bone oedema, effusion, loose bodies', 'Match each finding on a second plane or sequence', 'Write what you expect to see in the scope'] }
    ],
    refs: ['delee-4e-ch44', 'mri-ortho-shoulder'], check: ['The order follows DeLee & Drez ch. 44 (osseous outlet, cuff, biceps and interval, labrum). The items are from DeLee ch. 44 and MRI for Orthopaedic Surgeons ch. 4. Other teaching sites use a different order; a fixed order matters more than which one.']
  },
  {
    id: 'scopy-shoulder-survey', title: 'Shoulder arthroscopy: the 14-point survey', sub: 'Glenoid circle, humeral circle, subacromial space', joint: 'scopy',
    sections: [
      { title: 'Glenoid circle (1 to 9)', items: ['1. Rotator interval, superior labrum and biceps anchor', '2. Long head of biceps, pulled into the joint with a probe', '3. Superior glenohumeral ligament', '4. Middle glenohumeral ligament, and variants', '5. Subscapularis tendon, with arm rotation', '6. Anteroinferior labrum', '7. Inferior glenohumeral ligament and axillary recess', '8. Posterior labrum', '9. Posterior superior labrum, and the peel-back test'] },
      { title: 'Humeral circle (10 to 13)', items: ['10. Supraspinatus attachment', '11. Infraspinatus attachment', '12. Humeral head and bare area', '13. Capsule and its humeral attachment'] },
      { title: 'Subacromial space (14)', items: ['14. Trocar under the acromion, then bursa, coracoacromial ligament and the cuff'] }
    ],
    refs: ['crimmins-2019'], check: ['From Crimmins et al, Arthrosc Tech 2019, based on the SCOI 15-point system. One author group, one method.']
  },
  {
    id: 'scopy-knot', title: 'Arthroscopic knot: before and after', sub: 'The rules that decide whether the repair holds', joint: 'scopy',
    sections: [
      { title: 'Before you tie', items: ['The path of every suture rehearsed in your head', 'Only the two strands you will tie are in the cannula', 'The post slides in tissue and anchor, or you plan a nonsliding knot', 'A knot you know: one sliding, one nonsliding'] },
      { title: 'While you tie', items: ['The loop is snug: slack taken out with the post limb', 'The assistant watches the loop on the monitor and calls a loose loop', 'The first knot is checked before any half-hitches are added', 'At least 3 reversed half-hitches on alternating posts', 'Every half-hitch seen going down'] },
      { title: 'If it goes wrong', items: ['A knot locks in the cannula: stop pulling and free it without tension', 'The loop slips: keep tension on the post until the first hitch', 'Suture nicked or frayed: replace it'] }
    ],
    refs: ['aana-shoulder-ch1'], check: ['From AANA The Shoulder ch. 1 (Pedowitz), one author. The three-hitch rule is the chapter’s rule for every knee and shoulder repair.']
  },
  {
    id: 'scopy-cuff-repair', title: 'Rotator cuff repair: in this order', sub: 'Bursa, footprint, rehearsal, anchors, stitches, knots', joint: 'scopy',
    sections: [
      { title: 'Before the first anchor', items: ['Joint survey, biceps and subscapularis checked', 'Bursectomy done and the muscle-tendon junction seen', 'Footprint prepared to bleeding bone without removing all the cortex', 'Tendon mobility checked and releases done if needed', 'Reduction rehearsed: the tendon reaches the footprint without strain'] },
      { title: 'Anchors and stitches', items: ['Anchors placed as medial as needed to relieve tension', 'Gap between single-row anchors about 5–10 mm', 'Anchors kept at least 5 mm distal to the lateral corner of the tuberosity', 'Medial stitches 2–3 mm lateral to the muscle-tendon junction', 'Bite of tendon 10–15 mm from the edge for a simple stitch', 'One anchor at a time: pass its stitches, park and clamp them in order', 'Bigger anchor (6.5 mm) considered if the bone is poor'] },
      { title: 'Tie and finish', items: ['Arm abducted while you tie, to take tension off the stitches', 'Lateral row first if knotted, or knotless as planned', 'Repair checked from above and from the joint', 'Rehab plan written: no cuff strengthening for about 12 weeks'] }
    ],
    refs: ['aana-shoulder-ch5', 'aana-shoulder-ch12', 'delee-4e-ch52'], check: ['Built from our full-thickness cuff repair page (AANA The Shoulder ch. 5 and ch. 12, DeLee & Drez ch. 52). The two AANA chapters disagree on single against double row; the choice is yours. Not a published list.']
  },
  {
    id: 'scopy-acl-recon', title: 'ACL reconstruction: tunnels and fixation', sub: 'Footprint first, then tunnels, graft passage and fixation', joint: 'scopy',
    sections: [
      { title: 'Scope first', items: ['Menisci probed and treated before the graft is in', 'Soft tissue shaved so the ridge and the stump are seen', 'Tibial stump kept if you can', 'Notchplasty only for a narrow notch or large osteophytes'] },
      { title: 'Tunnels', items: ['Tibial guide tip midway across the footprint, at the back edge of the anterior horn of the lateral meniscus', 'Tibial guide at 50–55 degrees', 'Femoral pin through the low medial portal with the knee at 110–120 degrees', 'Pin position checked with a flexible wire before drilling', 'Pin more than a few millimetres off centre: replaced, not forced', 'Femoral socket long enough for the device (27–30 mm for an intratunnel device)', 'Bone debris cleared through the tibial tunnel'] },
      { title: 'Graft and fixation', items: ['Graft passed and the femoral side fixed first', 'Graft pretensioned and the knee cycled before the tibia is fixed', 'Tibial fixation position agreed with your source (the books differ)', 'Range of motion and stability checked at the end'] }
    ],
    refs: ['aana-knee-ch25', 'atlas-knee-ch3', 'delee-4e-ch98'], check: ['Built from our single-bundle ACL page (AANA The Knee ch. 25, Atlas ch. 3, DeLee & Drez ch. 98). The books differ on the fixation position and tension: both are on that page. Not a published list.']
  },
  {
    id: 'sports-inject-before', title: 'Before any injection in sport', sub: 'A safety pause built from DeLee & Drez and Apley; no doses are given', joint: 'sports',
    sections: [
      { title: 'Why and where', items: ['The structure is named (tendon, joint, bursa, tendon sheath or nerve)', 'The aim is clear: relief, diagnosis, or a bridge to rehab', 'Not into or beside the patellar tendon or Achilles for steroid', 'Another cause has been considered (inflammatory arthropathy, neuropathy, stress fracture)'] },
      { title: 'Safety', items: ['No fever, hot swollen joint or suspected infection', 'Bleeding tendency and blood thinners asked about', 'Patient told the relief is temporary and tendon rupture is a risk', 'Small dose, limited area'] },
      { title: 'After', items: ['Site and drug recorded', 'Rehab or loading plan started', 'Review booked; if pain persists, the diagnosis is questioned'] }
    ],
    refs: ['delee-4e-ch106', 'apley10-ch14'], check: ['Statements follow DeLee & Drez ch. 106 (steroid and tendon rupture) and Apley 10e injection passages. The bleeding and fever rows are general safety points, not from a printed rule.']
  },
  {
    id: 'sports-concussion-sideline', title: 'Concussion: sideline check', sub: 'Tick as you go; built from DeLee & Drez ch. 123 and 125 (Zurich era)', joint: 'sports',
    sections: [
      { title: 'First minutes', items: ['Airway, breathing, circulation checked', 'Neck pain, limb weakness or numbness, or unconscious: cervical spine immobilised', 'Athlete removed from play', 'Observed by a trained person'] },
      { title: 'Send to hospital if', items: ['Loss of consciousness longer than brief', 'Focal neurological deficit', 'Consciousness declining or worse than before', 'Repeat loss of consciousness or a seizure'] },
      { title: 'Sideline tools', items: ['Symptom scale scored', 'Event-specific memory questions (score, opponent, plays) asked', 'Concentration tested (digits backward, months in reverse)', 'Balance tested', 'Cranial nerves, motor, sensory, coordination and gait examined'] },
      { title: 'Before leaving', items: ['No return to play on the day of injury', 'Written advice on rest, physical and mental, given to the athlete and a responsible adult', 'Repeat check planned; graded return started only when symptom-free'] }
    ],
    refs: ['delee-4e-ch123-127'], check: ['Items follow DeLee & Drez ch. 123 and 125. The hospital list repeats the book statements; the written advice row is our working addition. The book is 2015 (Zurich consensus); check the current consensus and tool.']
  },
  {
    id: 'sports-onfield-spine', title: 'Suspected neck injury on the field', sub: 'Plan, hold, airway, roll, move; from DeLee & Drez ch. 122 and 126', joint: 'sports',
    sections: [
      { title: 'Before the match', items: ['A leader is named', 'Spine board, stretcher, cervical collar, helmet-removal tools and phone are at the field', 'Transfer hospital agreed'] },
      { title: 'On the field', items: ['Head and neck held manually; breathing checked', 'Face mask cut away or removed if the airway needs access; helmet and pads left on', 'Jaw thrust or head tilt–jaw lift used if the airway is compromised', 'No traction; stopped if pain, new neurology or resistance on realigning', 'Four-person log-roll onto the board with the leader commanding'] },
      { title: 'Before and during transfer', items: ['Baseline neurological examination recorded', 'Transferred in full uniform to a hospital able to treat spine trauma', 'A team member goes along with clinical information'] }
    ],
    refs: ['delee-4e-ch123-127'], check: ['Items follow DeLee & Drez ch. 122 (Syré et al.) and ch. 126 (Even et al.), American football equipment. Other sports need their own protocol.']
  },
  {
    id: 'mbd-hot-joint-aspirate', title: 'Hot swollen joint: aspirate and decide', sub: 'History, aspirate, tests and what to send; from Apley ch. 3 and 4', joint: 'metabolic',
    sections: [
      { title: 'History', items: ['Onset: hours (gout) or 1 to 2 days (sepsis)', 'One joint or several; fever', 'Kidney disease, diuretics, aspirin, ciclosporin', 'Immune suppression, steroids, drug injection, a joint replacement', 'Recent surgery, transfusion, trauma or illness (pseudogout triggers)', 'Known rheumatoid arthritis, psoriasis, urethritis or colitis'] },
      { title: 'Look', items: ['Tophi, nodules, skin rash or nail change', 'Which joint: first toe, knee, wrist, shoulder, ankle', 'Red hot leg that has not responded to antibiotics (think gout)'] },
      { title: 'Aspirate and send', items: ['Joint aspirated before antibiotics where possible', 'Polarised light for urate needles and CPP rhomboids', 'Gram stain and culture, even if crystals are seen', 'Cell count', 'Blood: ESR, CRP, serum urate (may be normal in the attack)', 'X-ray: cartilage calcification, erosions, soft tissue'] },
      { title: 'Decide', items: ['Treat as septic arthritis if fever, risk factors or doubt', 'Crystals plus no infection: treat the crystal disease', 'Ask rheumatology for diagnostic doubt, severe recurrent attacks, chronic tophaceous gout or kidney disease'] }
    ],
    refs: ['apley10-ch4', 'apley10-ch3'], check: ['Items restate Apley & Solomon 10e ch. 4 (differential diagnosis, Table 4.1) and ch. 3 (infection in RA). No doses. “Before antibiotics where possible” is our practical addition so that cultures are not spoiled; Apley does not state it.']
  },
  {
    id: 'mbd-ra-preop', title: 'Rheumatoid patient before joint replacement', sub: 'Drugs, neck, hands, skin, infection and steroids; from ACR/AAHKS 2022 and Apley ch. 3', joint: 'metabolic',
    sections: [
      { title: 'Drugs', items: ['Every antirheumatic listed, with the last-dose date', 'Methotrexate, leflunomide, sulfasalazine, hydroxychloroquine: continued', 'Biologic or JAK inhibitor: surgery timed to its week, or drug held (see the hold table)', 'Rheumatologist told the surgery date and restart plan'] },
      { title: 'Steroids', items: ['Daily dose and duration noted', 'Usual daily dose planned for the day of surgery', 'Adrenal insufficiency or hypothalamic disease checked: those patients may need more'] },
      { title: 'Neck', items: ['Lateral neck film in flexion and extension', 'Ranawat and Redlund-Johnell checked, CT and MRI if abnormal or unclear', 'Anaesthetist told about the rheumatoid neck'] },
      { title: 'Other joints and skin', items: ['Hands, wrists, feet and other big joints that affect crutches, transfers and rehab', 'Skin thin or fragile, ulcers or vasculitis', 'Weak muscles or neuropathy: warn that rehab will be harder'] },
      { title: 'Infection', items: ['No active infection elsewhere', 'Past severe or prosthetic joint infection: longer hold considered', 'Any sudden painful single joint aspirated first'] },
      { title: 'After surgery', items: ['Restart held drugs when the wound is healing, stitches or staples are out, and no swelling, redness, drainage or infection (about 14 days)'] }
    ],
    refs: ['acr-aahks-2022', 'apley10-ch3', 'measure-msk-ch6'], check: ['Drug items restate the ACR/AAHKS 2022 summary (check the original). Neck items restate Measurements ch. 6 and Apley ch. 3. No doses.']
  },
  {
    id: 'mbd-osteomalacia-workup', title: 'Suspected rickets or osteomalacia', sub: 'Look, test, image and treat the cause; from Apley ch. 7', joint: 'metabolic',
    sections: [
      { title: 'Look', items: ['Child: bow legs or knock knees, thick wrists and knees, rickety rosary, Harrison sulcus, short stature', 'Adult: widespread bone ache, proximal weakness, waddling gait, unexplained hip or long bone pain', 'Diet, sun exposure, clothing, pregnancy, nursing-home life', 'Malabsorption, coeliac, liver, kidney disease; anticonvulsants'] },
      { title: 'Tests', items: ['Calcium and phosphate (fasting)', 'ALP', 'PTH', '25-OHD', 'Calcium × phosphate product (below 2.4 mmol/L fits osteomalacia)', 'Kidney and liver function', 'FGF23 if phosphate is low and the vitamin D picture does not fit'] },
      { title: 'X-ray', items: ['Child: wide physes, cupped flared metaphyses, bowing', 'Adult: Looser zones in pubic rami, medial femoral neck, axillary scapula', 'Biconcave or wedge vertebrae', 'Signs of secondary hyperparathyroidism'] },
      { title: 'Plan', items: ['Cause identified and treated', 'Vitamin D replaced by the local protocol; 25-OHD rechecked', 'Phosphate-wasting forms referred to endocrinology', 'Deformity: brace or osteotomy only after the bone disease is controlled', 'Immobilised hypophosphataemic child: vitamin D paused'] }
    ],
    refs: ['apley10-ch7'], check: ['Items restate Apley & Solomon 10e ch. 7 (rickets, osteomalacia, hypophosphataemic rickets, Table 7.2). No doses.']
  },
  {
    id: 'mbd-hypercalcaemia-path', title: 'High calcium: find the cause', sub: 'PTH, urine calcium, then the cause; from Apley ch. 7', joint: 'metabolic',
    sections: [
      { title: 'First', items: ['Calcium confirmed (repeat, correct for albumin per the lab)', 'Symptoms and level noted: lassitude, nausea, weakness, stones', 'Dehydration treated with intravenous fluids if severe'] },
      { title: 'PTH', items: ['PTH measured', 'Normal or high: 24-hour urine calcium', 'High PTH with high urine calcium: primary or tertiary hyperparathyroidism', 'Normal or high PTH with low urine calcium: familial hypocalciuric hypercalcaemia', 'Suppressed PTH: search for another cause'] },
      { title: 'If PTH is suppressed', items: ['Chest, abdomen and pelvis CT', 'Bone scan or skeletal survey', 'Serum and urine electrophoresis (myeloma)', 'TSH and cortisol', 'Drugs: thiazide, lithium, vitamin A or D', 'Granulomatous disease: sarcoid, TB'] },
      { title: 'If hyperparathyroidism', items: ['Hand X-ray for phalangeal erosions; bones for brown tumours', 'Kidney: stones, nephrocalcinosis, function', 'DXA and spine films for osteoporosis', 'Surgery referral if marked and unremitting hypercalcaemia, recurrent stones, progressive nephrocalcinosis or severe osteoporosis', 'Calcium watched after surgery (hungry bone)'] }
    ],
    refs: ['apley10-ch7'], check: ['Items restate Apley & Solomon 10e ch. 7 (hypercalcaemia, hyperparathyroidism, malignancy). “Correct for albumin per the lab” is our wording: Apley does not give the formula.']
  },
  {
    id: 'mbd-op-workup', title: 'Fragility fracture: bone work-up', sub: 'History, tests, scan, causes and plan; from Apley ch. 7', joint: 'metabolic',
    sections: [
      { title: 'History', items: ['Age, sex, menopause, diet, sunlight and activity', 'Past fractures from a fall at standing height or less', 'Steroids (tablets or injections), other drugs, alcohol, smoking', 'Family history of hip fracture', 'Malabsorption, kidney or liver disease, thyroid or parathyroid disease', 'Height loss or new back pain'] },
      { title: 'Tests', items: ['Fasting calcium and phosphate', 'Alkaline phosphatase', 'PTH (read with kidney function)', '25-OHD', 'Urine calcium and phosphate if a cause is likely', 'P1NP and CTX only if the turnover state matters'] },
      { title: 'Scan', items: ['DXA of spine and hip, with VFA if available', 'Lateral spine film if a vertebral fracture is suspected'] },
      { title: 'Look for a cause if the Z-score is low, or in a man under 60', items: ['Hyperparathyroidism', 'Cancer or myeloma (ESR, anaemia)', 'Steroid excess, hypogonadism, thyroid excess', 'Coeliac and other malabsorption, chronic liver or kidney disease', 'Alcohol'] },
      { title: 'Plan', items: ['Fracture risk worked out with a tool such as FRAX or QFracture', 'Lifestyle advice: diet, weight-bearing exercise, no smoking, little alcohol', 'Calcium and vitamin D filled if intake is low', 'A fracture-risk drug if above the local threshold', 'Review of the need for treatment at 3 to 5 years'] }
    ],
    refs: ['apley10-ch7'], check: ['Items restate Apley & Solomon 10e ch. 7 (history, biochemical tests, DXA, secondary causes, prevention). No drug doses. The book gives no standard FRAX threshold, so none is listed.']
  },
  {
    id: 'inf-sampling-checklist', title: 'Suspected bone or joint infection: samples before antibiotics', sub: 'What to send, from where, and what must not wait; from Apley ch. 2 and the paediatric infection chapter', joint: 'infection',
    sections: [
      { title: 'Examine and decide', items: ['Fever, pulse, toxicity; any sign of sepsis', 'Site of maximum tenderness marked', 'Other joints, bones, back and skin looked at (several sites are common in infants)', 'Host noted: diabetes, steroids, sickle-cell disease, injecting drugs, implants, MRSA history'] },
      { title: 'Blood', items: ['Blood cultures if the temperature is above 38 °C', 'CRP and ESR (repeat in 24 to 48 hours if the first are normal)', 'White cell count; a blood smear if leukaemia is possible', 'Kidney and liver function; HIV if risk'] },
      { title: 'From the site', items: ['Pus or fluid aspirated (bone: metaphysis near the physis, with the C-arm if needed; joint: aspirate)', 'Gram stain on a smear, at once', 'Culture and sensitivity; joint fluid of a child in a blood culture bottle', 'Joint fluid: cell count, and polarised light for crystals', 'At operation: several deep tissue samples with clean instruments, not a swab of the sinus or wound surface', 'Every biopsy cultured as well as sent for histology'] },
      { title: 'Then', items: ['Antibiotics started without waiting for the result, once samples are taken', 'Imaging chosen: X-ray (normal early), ultrasound, MRI', 'Pus or a septic hip: operating theatre booked now', 'Microbiology and infectious disease team told', 'Markers repeated and followed as the trend'] }
    ],
    refs: ['apley10-ch2', 'sot2-ch18'], check: ['Items restate Apley & Solomon 10e ch. 2 (aspirate, blood cultures above 38 °C, Gram stain, deep tissue samples) and Staying Out of Trouble in Pediatric Orthopaedics 2e ch. 18 (blood culture bottle for Kingella, repeat markers, culture every biopsy). “Operating theatre booked now” for pus or a septic hip follows both books. No doses.']
  },
  {
    id: 'drug-safety-checklist', title: 'Drug safety check before prescribing', sub: 'Kidney, stomach, heart, liver, pregnancy, interactions, fracture healing; from the drug library sources', joint: 'metabolic', area: 'general', tag: 'Drugs',
    sections: [
      { title: 'Kidney', items: ['Kidney function known', 'NSAIDs: renal toxicity is a class risk', 'Tapentadol can be used in kidney impairment', 'IV zoledronate avoided in CKD; denosumab with a calcium check at 1 to 2 weeks', 'Allopurinol dose lowered when creatinine clearance is 10 to 20 (200 mg) or below 10 (100 mg)'] },
      { title: 'Stomach', items: ['NSAID gut toxicity considered; COX-2 selective drugs cause less gastric toxicity', 'Alendronate: empty stomach, 250 mL water, upright 30 minutes; not in achalasia', 'Colchicine: stop at diarrhoea or vomiting'] },
      { title: 'Heart and blood vessels', items: ['COX-2 drugs avoided after a cardiovascular event', 'Febuxostat carries a cardiac warning; allopurinol remains the choice in cardiac patients', 'Pregabalin: pedal oedema and heart failure care'] },
      { title: 'Liver', items: ['Liver tests for methotrexate (monthly for 3 months, then 2-monthly) and leflunomide', 'Capsaicin: care with raised liver enzymes', 'Tizanidine: hepatotoxicity'] },
      { title: 'Pregnancy and breastfeeding', items: ['Not covered in the opened books for most drugs: check the formulary'] },
      { title: 'Interactions', items: ['Tapentadol with noradrenaline-uptake inhibitors or tricyclics: severe hypertension; serotonin syndrome', 'Allopurinol with azathioprine, 6-mercaptopurine or theophylline', 'Capsaicin with ACE inhibitors', 'Tramadol: seizure above the dose range'] },
      { title: 'Fracture healing', items: ['NSAIDs may reduce bone healing: weigh the risk after a fracture or fusion', 'Indomethacin is used for heterotopic ossification prophylaxis'] }
    ],
    refs: ['eo-ch114-pain', 'eo-ch11-joint-drugs', 'eo-ch3-metabolic', 'apley10-trauma-analgesia'],
    check: ['Each item restates a caution printed in Essential Orthopedics ch. 114, ch. 11, ch. 3 or Apley 10e. Pregnancy is not covered by the opened books. This list is not a full formulary check.']
  },
  {
    id: 'opd-red-flags', title: 'OPD red flags in any presentation', sub: 'Seven questions before you label a pain; from Apley ch. 9, 14, 17, 18, 21 and NICE NG59', joint: 'metabolic', area: 'general',
    sections: [
      { title: 'The pain', items: ['Night pain, or pain not eased by analgesia', 'Pain that persists after an injury', 'Pain out of proportion, or constant and getting worse'] },
      { title: 'The patient', items: ['Fever, sweats, weight loss, or feeling unwell', 'Past cancer, earlier radiotherapy, or a family history of tumour', 'Diabetes, immunosuppression, steroids, or injection drug use'] },
      { title: 'Nerves and spine', items: ['Progressive or severe weakness', 'Loss of bladder or bowel control, or numbness around the saddle area', 'Both legs or both arms affected, or clumsy hands and a changed gait'] },
      { title: 'Injury and vessels', items: ['A fall or a blow: fracture, dislocation or tendon rupture asked about', 'Cold, pale or painful limb, or a swollen calf', 'A locked posterior shoulder or a snuffbox tender after a fall'] },
      { title: 'Lump', items: ['A lump over 5 cm, deep, hard or growing', 'A swelling that appeared without injury and does not settle'] },
      { title: 'Child', items: ['Limp with fever, pain or a stiff hip', 'A one-sided deformity, or a deformity that is worsening', 'Pain in the knee: hip examined'] },
      { title: 'One hot joint', items: ['Hot, swollen, red joint with fever: aspirate before antibiotics'] }
    ],
    refs: ['apley10-ch9-tumours', 'apley10-opd-elbow', 'apley10-opd-foot', 'nice-ng59'], check: ['Items collect red flags named across the OPD approach pages (Apley ch. 9, 14, 17, 18, 21 and the NICE low back pain guideline NG59 on the linked back page). It routes; each flag has its own page. No new numbers.']
  },
  {
    id: 'ward-round-prep-checklist', title: 'Ward round: preparation', sub: 'Before the round starts. Board round, results, patient, interruptions', joint: 'both', area: 'general', tag: 'Ward',
    sections: [
      { title: 'Team and plan', items: ['Board round or huddle held to prioritise patients', 'Shift handover information ready', 'Investigation results and X-rays ready to show', 'Roles agreed, including who writes the notes'] },
      { title: 'Patients', items: ['Patient told what the round is for and when it will happen', 'Anyone the patient wants present is invited', 'Patient questions and concerns gathered in advance', 'Translation or communication support arranged if needed'] },
      { title: 'Setting', items: ['No clash with theatre, clinic or other activity', 'Way to avoid interruptions agreed', 'Privacy and dignity can be protected at each bed'] },
      { title: 'Ortho trolley for the round', items: ['Dressing trolley stocked (see the dressing round page)', 'Gloves, hand rub, scissors, tape, bandages', 'Pen torch, tape measure, goniometer if used', 'Charts, drug chart and drain chart at the bedside'] }
    ],
    refs: ['rcp-ward-round-2021'], check: ['Team, patient and setting items restate the "Before the round" section of RCP Modern ward rounds 2021. The trolley list is a practical reminder from the dressing round page, not a guideline item.']
  },
  {
    id: 'postop-round-checklist', title: 'Post-operative ward round', sub: 'Day 0, 1 and 2 after ortho surgery. Tick at every patient', joint: 'both', area: 'general', tag: 'Ward',
    sections: [
      { title: 'Patient', items: ['Pain controlled and analgesia reviewed', 'Fever, pulse, blood pressure, oxygen saturation, urine output reviewed', 'Eating, drinking, bowels, nausea', 'Patient questions answered'] },
      { title: 'Operated limb', items: ['Colour, warmth, capillary refill and pulses', 'Sensation and movement of the toes or fingers', 'Swelling and pain out of proportion: think of compartment syndrome', 'Cast or splint: tight, loose, soiled? Split if tight'] },
      { title: 'Wound and drains', items: ['Dressing dry? Strike-through marked and timed', 'Drain output recorded; drain removal planned', 'Pin sites clean (see pin site care)', 'Wound looked at when the dressing is changed, not routinely lifted early'] },
      { title: 'Safety', items: ['VTE prophylaxis and compression decided and charted', 'Antibiotics stopped on time if prophylaxis only', 'Medication reviewed', 'Pressure areas checked: heels, sacrum'] },
      { title: 'Mobilisation and plan', items: ['Weight-bearing status written in the notes and at the bed', 'Physiotherapy seen, aids sized', 'Imaging needed today?', 'Discharge criteria and follow-up written down'] },
      { title: 'Record', items: ['Review and plan documented', 'Key actions assigned and handed over'] }
    ],
    refs: ['rcp-ward-round-2021', 'nice-ng89', 'rcn-pinsite-2022'], check: ['Round structure follows RCP Modern ward rounds 2021 (progress, safety including medication review, record). VTE follows NICE NG89 and pin sites follow RCN 2022. Limb checks and compartment warning are standard ortho practice and are not copied from one table. A consultant should confirm the local wording.']
  },
  {
    id: 'casting-checklist', title: 'Casting checklist', sub: 'Before, during and after a cast or slab. Tick each step', joint: 'both', area: 'trauma', tag: 'Casts',
    sections: [
      { title: 'Before', items: ['X-rays seen and the reduction rehearsed', 'Consent or explanation given to the patient', 'Rings removed', 'Analgesia or sedation given if reducing', 'Limb neurovascular status written down', 'Stockinette, wool, plaster or fibreglass rolls, lukewarm water, shears all to hand', 'Not a full cast on a swollen limb in the first hours: use a slab'] },
      { title: 'During', items: ['Stockinette longer than the cast', 'Wool with half overlap, extra over bony points and both ends', 'Roll without tension, smooth every layer with the palm, not the fingertips', 'Mould with the heel of the hand and hold until set', 'Joint held in the planned position until hard', 'Stockinette and wool folded back over the edges before the last layer'] },
      { title: 'After', items: ['Toes or fingers: colour, refill, sensation, movement', 'X-ray in the cast', 'Limb elevated', 'Written and verbal cast care instructions given', 'Return at once for pain, swelling, colour change, numbness', 'Follow-up and weight-bearing status written in the notes', 'Cast dated and checked for a tight or slack fit at review'] }
    ],
    refs: ['mcrae4-ch4', 'merck-short-leg'], check: ['Items restate McRae 4e ch. 4 (technique and aftercare) and the MSD Manual short leg cast page. It is a reminder list, not a guideline. Local protocol decides.']
  },
  {
    id: 'traction-checklist', title: 'Traction: set-up and daily check', sub: 'Skin and skeletal traction. Tick at set-up and at every round', joint: 'both', area: 'trauma', tag: 'Traction',
    sections: [
      { title: 'Set-up', items: ['Analgesia given', 'Right type chosen: skin for hours to a few days, skeletal for longer or damaged skin', 'Skin traction: tapes medial and lateral, as high as possible, bandage over, spreader bar about 10 cm from the heel', 'Skeletal pin: correct site, local anaesthetic to periosteum, stirrup free on the pin', 'Weight within the limit: skin up to 10 lb, skeletal about 15 to 20% of body weight', 'Foot of the bed raised for countertraction', 'Padded sling behind the knee, heel off the bed', 'X-ray after set-up'] },
      { title: 'Every round', items: ['Weights hanging free, not on the floor or bed', 'Ropes running in the pulleys, knots secure', 'Limb not rolled into external rotation', 'Toes: colour, refill, sensation, movement', 'Skin under tapes, heel, perineum and behind the thigh checked', 'Pin sites clean and dry, no redness or discharge', 'Patient has not slid down the bed', 'Pain, calf tenderness and breathing asked about'] },
      { title: 'Call the surgeon', items: ['Skin necrosis or blistering under tapes', 'Pin site infection or pin loosening', 'Foot drop or new numbness', 'New pain out of proportion, tense swelling', 'Traction cannot be kept on'] }
    ],
    refs: ['mcrae4-ch18', 'ao-skeletal-traction', 'apley10-ch23', 'koval-hof6'], check: ['Items restate the traction page, which cites McRae ch. 18, the AO Surgery Reference skeletal traction page, Apley ch. 23 and the Handbook of Fractures ch. 1. It is a reminder list. Local protocol decides the weights.']
  },
];

export const CHECKLIST_MAP: Record<string, Checklist> = Object.fromEntries(CHECKLISTS.map((c) => [c.id, c]));
