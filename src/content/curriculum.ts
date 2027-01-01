import { TOPIC_MAP } from './index';
import { sectionAnchor, sectionTitle, type Topic } from './types';

/**
 * The master curriculum: 3 sections, their categories, and 84 topics numbered 1 to 84. The menu, Home, section pages, menu search,
 * progress and Next / Previous all read this list, so nothing is written twice.
 *
 * - `id` is permanent. It names the topic in links and saved progress, so never rename or reuse one.
 * - `pages` are the built learning pages behind a topic. No pages means that it is not written yet.
 * - To publish a topic, build its page and add the page id here.
 * - Lesson headings live inside the learning page and are never a fourth menu level.
 */
export interface CurriculumTopic { id: string; title: string; /** What it covers, shown on the section page. */ note?: string; pages?: string[] }
export interface CurriculumCategory { id: string; title: string; topics: CurriculumTopic[] }
export type Group = 'arthroplasty' | 'arthroscopy' | 'trauma' | 'sports' | 'rehab' | 'metabolic' | 'infection' | 'radiology' | 'opd' | 'oncology' | 'drugs' | 'ward' | 'paeds';
export const GROUPS: { id: Group; title: string; icon: string }[] = [{ id: 'trauma', title: 'Trauma', icon: 'Siren' }, { id: 'ward', title: 'Ward and Procedures', icon: 'Bandage' }, { id: 'arthroplasty', title: 'Arthroplasty', icon: 'Disc' }, { id: 'arthroscopy', title: 'Arthroscopy', icon: 'Microscope' }, { id: 'sports', title: 'Sports Medicine', icon: 'Medal' }, { id: 'rehab', title: 'Rehabilitation', icon: 'Accessibility' }, { id: 'metabolic', title: 'Metabolic Bone and Rheumatology', icon: 'Bone' }, { id: 'infection', title: 'Infection', icon: 'Bug' }, { id: 'radiology', title: 'Radiology and Imaging', icon: 'ScanLine' }, { id: 'opd', title: 'OPD Common Conditions', icon: 'Stethoscope' }, { id: 'oncology', title: 'Oncology', icon: 'Microscope' }, { id: 'drugs', title: 'Drug Library', icon: 'Pill' }, { id: 'paeds', title: 'Paediatric Orthopaedics', icon: 'Baby' }];
export interface CurriculumSection { id: string; /** The menu category: Arthroplasty or Arthroscopy. */ group: Group; no: string; title: string; icon: string; /** The golden rules of the operation: one page, shown first in the section and not numbered. */ rules?: { page: string; title: string }; categories: CurriculumCategory[] }

type Row = [id: string, title: string, note?: string, ...pages: string[]];
const cat = (id: string, title: string, rows: Row[]): CurriculumCategory => ({ id, title, topics: rows.map(([tid, t, note, ...pages]) => ({ id: tid, title: t, ...(note ? { note } : {}), ...(pages.length ? { pages } : {}) })) });

const RAW_CURRICULUM: CurriculumSection[] = [
  { id: 'knee', group: 'arthroplasty', no: '01', title: 'Knee Arthroplasty', icon: 'Disc', rules: { page: 'tkr-commandments', title: 'Commandments of TKR' }, categories: [
    cat('knee-fundamentals', 'Fundamentals and clinical assessment', [
      ['knee-anatomy', 'Knee anatomy', 'Functional and surgical anatomy', 'knee-anatomy-guide'],
      ['knee-biomechanics', 'Knee biomechanics and kinematics', '', 'knee-biomechanics-guide'],
      ['knee-extensor-patella', 'Extensor mechanism and the patella', 'Role of the patella, moment arm, forces, tracking and patellofemoral problems', 'knee-extensor-patella-guide'],
      ['knee-examination', 'Knee examination', 'Clinical and functional assessment', 'knee-examination-guide'],
      ['knee-xray', 'Knee X-ray', 'Views, interpretation and measurements', 'knee-xray-guide'],
      ['knee-oa', 'Knee OA', 'Cartilage degeneration, pathophysiology and deformity', 'knee-osteoarthritis'],
      ['tkr-indications', 'TKR indications', 'When to operate and when to wait', 'tkr-indications-guide'],
      ['knee-oa-nonoperative', 'Non-operative management of knee OA', 'Exercise, weight, tablets, braces and injections', 'knee-oa-nonoperative-guide'],
      ['tkr-alternatives', 'Alternatives to TKR', 'UKA, HTO and other joint-preserving options', 'tkr-alternatives-guide']
    ]),
    cat('primary-tkr', 'Primary TKR: surgical principles', [
      ['tkr-approaches', 'TKR approaches', 'Exposure, positioning and surgical anatomy', 'tka-approaches'],
      ['tkr-instruments', 'TKR instruments', 'Every tool in the tray: what it does and when to use it', 'tkr-instruments-guide'],
      ['tkr-bone-cuts', 'Bone cuts and alignment', 'Mechanical, kinematic, restricted kinematic and functional alignment', 'tka-bone-cuts-alignment'],
      ['tkr-rotation', 'Femoral rotation and tibial positioning', '', 'tka-component-rotation'],
      ['tkr-gap-balancing', 'Gap balancing', 'Flexion, extension and soft-tissue releases', 'tka-gap-balancing'],
      ['tkr-patella', 'Patella management and final checks', 'Patella and final intraoperative checks', 'tka-patella-final-checks'],
      ['tkr-implant-designs', 'CR, PS, ultracongruent and constrained designs', 'With DePuy, Zimmer and Stryker systems at a glance', 'tkr-implant-designs-guide'],
      ['tkr-deformity-correction', 'Varus, valgus and flexion contracture', 'Deformity correction', 'tka-deformity-correction'],
      ['tkr-cementing-closure', 'Tourniquet, cementing, fixation and closure', '', 'tkr-cementing-closure-guide'],
      ['tkr-robotics-navigation', 'Robotics and computer-assisted navigation', '', 'tkr-robotics-navigation-guide'],
      ['tkr-troubleshooting', 'TKR intraoperative troubleshooting', 'Bone defects, ligament injury, fractures and component errors', 'tkr-troubleshooting-guide']
    ]),
    cat('advanced-tkr', 'TKR complications and advanced assessment', [
      ['tkr-complications', 'TKR complications', 'Early and late', 'tkr-complications-guide'],
      ['tkr-postop-xray', 'Postoperative X-ray assessment of TKR', '', 'tkr-postop-xray-guide'],
      ['knee-implant-failure', 'Knee implant wear, loosening, osteolysis and failure', '', 'knee-implant-failure-guide']
    ]),
    cat('knee-advanced', 'Advanced', [
      ['adv-alignment', 'Alignment philosophies', 'Mechanical, kinematic, restricted and functional', 'adv-alignment-guide'],
      ['adv-midflexion', 'Mid-flexion instability', 'And flexion-extension mismatch', 'adv-midflexion-guide'],
      ['adv-uka', 'Unicompartmental knee arthroplasty (UKA) in depth', 'Selection, technique, failure and conversion', 'adv-uka-guide']
    ])
  ] },
  { id: 'hip', group: 'arthroplasty', no: '02', title: 'Hip Arthroplasty', icon: 'CircleDot', rules: { page: 'thr-commandments', title: 'Commandments of THR' }, categories: [
    cat('hip-fundamentals', 'Fundamentals and clinical assessment', [
      ['hip-anatomy', 'Hip anatomy', 'Functional and surgical anatomy', 'hip-anatomy-guide'],
      ['hip-biomechanics', 'Hip biomechanics', 'Joint forces, offset, version and abductor mechanics', 'hip-biomechanics-guide'],
      ['hip-examination', 'Hip examination', 'Clinical and functional assessment', 'hip-examination-guide'],
      ['hip-xray', 'Hip X-ray', 'Views, interpretation and measurements', 'hip-xray-guide'],
      ['hip-oa-avn', 'Hip OA and AVN', 'Pathophysiology and progression', 'hip-osteoarthritis-tha', 'hip-avn'],
      ['thr-indications', 'THR indications', 'When to operate and when to wait', 'thr-indications-guide'],
      ['hip-oa-avn-nonoperative', 'Non-operative management of hip OA and AVN', '', 'hip-nonoperative-guide']
    ]),
    cat('primary-thr', 'Primary THR: surgical principles', [
      ['thr-approaches', 'THR approaches', 'Posterior, lateral, anterolateral and anterior', 'thr-approaches-guide'],
      ['thr-instruments', 'THR instruments', 'Reamers, impactors, broaches, cement tools and revision extractors', 'thr-instruments-guide'],
      ['hemi-instruments', 'Hemiarthroplasty: unipolar, bipolar and instruments', 'Head choice, sizing, canal preparation and cementing', 'hemi-instruments-guide'],
      ['thr-cup', 'Acetabular preparation and cup positioning', '', 'thr-cup-guide'],
      ['thr-stem', 'Femoral preparation and stem selection', '', 'thr-stem-guide'],
      ['thr-offset-length', 'Offset, leg length and centre of rotation', '', 'thr-offset-length-guide'],
      ['thr-stability', 'Stability, impingement and dislocation prevention', '', 'thr-stability-guide'],
      ['thr-fixation', 'Cemented versus cementless fixation', '', 'thr-fixation-guide'],
      ['thr-bearings', 'Bearing surfaces and implant selection', '', 'thr-bearings-guide'],
      ['thr-spinopelvic', 'Spinopelvic relationship and functional cup positioning', '', 'thr-spinopelvic-guide'],
      ['thr-special-hips', 'Special hips', 'DDH, post-traumatic arthritis, AVN and neck of femur', 'thr-special-hips-guide'],
      ['thr-troubleshooting', 'THR intraoperative troubleshooting', 'Perforation, fractures, inadequate fixation and instability', 'thr-troubleshooting-guide']
    ]),
    cat('advanced-thr', 'THR complications and advanced assessment', [
      ['thr-complications', 'THR complications', 'Early and late', 'thr-complications-guide'],
      ['thr-postop-xray', 'Postoperative X-ray assessment of THR', '', 'thr-postop-xray-guide'],
      ['hip-implant-failure', 'Hip implant wear, loosening, osteolysis and failure', '', 'hip-implant-failure-guide']
    ]),
    cat('hip-advanced', 'Advanced', [
      ['adv-dual-mobility', 'Dual mobility cup', 'Who, how and what goes wrong', 'adv-dual-mobility-guide'],
      ['adv-abductor', 'Abductor deficiency', 'Repair, gluteus maximus transfer and salvage', 'adv-abductor-guide'],
      ['adv-cup-bone-loss', 'Severe acetabular bone loss', 'Augment, cage, cup-cage, triflange and discontinuity', 'adv-cup-bone-loss-guide'],
      ['adv-neck-femur', 'Neck of femur fracture', 'Fix, hemiarthroplasty or THR', 'adv-neck-femur-guide']
    ])
  ] },
  { id: 'common', group: 'arthroplasty', no: '03', title: 'Common to Hip and Knee', icon: 'Layers', categories: [
    cat('implant-science', 'Foundation and implant science', [
      ['comparative-anatomy', 'Comparative anatomy and biomechanics', 'Functional biomechanics of hip and knee', 'comparative-anatomy-guide'],
      ['alignment-deformity', 'Alignment and deformity', 'Principles and correction', 'alignment-deformity-guide'],
      ['joint-degeneration', 'Cartilage, OA, AVN and joint degeneration', '', 'joint-degeneration-guide'],
      ['implant-materials', 'Implant materials and bearing surfaces', '', 'implant-materials-guide'],
      ['fixation-principles', 'Fixation principles', 'Cemented, cementless and hybrid', 'fixation-principles-guide'],
      ['cementing', 'Cementing: the complete guide', 'Technique, antibiotic cement, cement reaction and removal', 'cementing-guide'],
      ['implant-constraint', 'Implant designs and constraint principles', '', 'constraint-principles-guide'],
      ['implant-tribology', 'Implant biomechanics and tribology', 'Wear, corrosion, fretting and trunnionosis', 'implant-tribology-guide']
    ]),
    cat('preop-planning', 'Patient selection and preoperative planning', [
      ['mri-or-ct', 'When to order MRI or CT', 'Indications and clinical utility', 'mri-ct-guide'],
      ['joint-preserving', 'Alternatives to arthroplasty', 'Joint-preserving procedures', 'joint-preserving-guide'],
      ['preop-optimisation', 'Preoperative optimisation', 'Medical, metabolic, nutritional and infection risk', 'preop-evaluation-guide'],
      ['templating', 'Templating', 'Implant sizing and reconstruction planning', 'templating-guide'],
      ['consent-medicolegal', 'Consent, counselling and medicolegal considerations', '', 'consent-counselling-guide']
    ]),
    cat('perioperative-rehab', 'Perioperative management and rehabilitation', [
      ['ot-setup', 'OT setup: marking, positioning, painting and draping', 'With retractors, limb position at each step, and washes', 'ot-setup-guide'],
      ['anaesthesia-eras', 'Anaesthesia, ERAS and regional nerve blocks', '', 'anaesthesia-eras-guide', 'hypotensive-anaesthesia-guide'],
      ['blood-management-txa', 'Blood management and tranexamic acid', '', 'blood-management-guide'],
      ['arthroplasty-vte', 'VTE prophylaxis', 'DVT and pulmonary embolism prevention', 'arthroplasty-vte-guide'],
      ['arthroplasty-antibiotics', 'Antibiotics and infection prevention', '', 'arthroplasty-antibiotics-guide'],
      ['arthroplasty-rehab', 'TKR and THR rehabilitation', 'Early, intermediate and advanced phases', 'arthroplasty-rehab-guide'],
      ['outcomes-registries', 'Outcomes and joint registries', 'Patient-reported outcome measures and registries', 'outcomes-registries-guide']
    ]),
    cat('complications-revision', 'Complications, revision and follow-up', [
      ['pji-diagnosis', 'Periprosthetic joint infection (PJI)', 'Diagnosis and management', 'pji-diagnosis-guide'],
      ['pji-treatment', 'PJI treatment algorithms', 'DAIR, one-stage and two-stage revision', 'pji-treatment-guide'],
      ['instability-dislocation', 'Instability and dislocation', 'Evaluation and management', 'instability-dislocation-guide'],
      ['stiffness-extensor', 'Stiffness and extensor mechanism complications', '', 'stiffness-extensor-guide'],
      ['painful-arthroplasty', 'Painful arthroplasty', 'Systematic evaluation', 'painful-arthroplasty-guide'],
      ['arthroplasty-periprosthetic-fractures', 'Periprosthetic fractures', 'Classification and treatment', 'arthroplasty-periprosthetic-fractures-guide'],
      ['revision-classifications', 'Revision classifications', 'AORI, Paprosky and Vancouver', 'revision-classifications-guide'],
      ['complex-primary', 'Complex primary arthroplasty', 'Deformity and bone loss', 'complex-primary-guide'],
      ['revision-tkr', 'Revision TKR', 'Stems, augments, cones, sleeves and constraint', 'revision-tkr-guide'],
      ['revision-thr', 'Revision THR', 'Acetabular and femoral reconstruction', 'revision-thr-guide'],
      ['revision-bone-loss', 'Revision bone loss: which filler', 'AORI type and Paprosky type against cement, graft, augment, cone, sleeve', 'revision-bone-loss-fillers-guide'],
      ['followup-surveillance', 'Arthroplasty follow-up and surveillance', '', 'followup-surveillance-guide'],
      ['integrated-cases', 'Integrated case discussions', 'Clinical and surgical cases', 'integrated-cases-guide']
    ]),
    cat('common-advanced', 'Advanced', [
      ['adv-hinge-mega', 'Hinge and mega-prosthesis', 'Rotating hinge, distal and proximal femoral replacement', 'adv-hinge-mega-guide'],
      ['adv-bilateral', 'Both joints: together or staged', 'And hip or knee first', 'adv-bilateral-guide'],
      ['adv-ra-as', 'Rheumatoid arthritis and ankylosing spondylitis', 'Medicines, soft bone, fused hip and stiff spine', 'adv-ra-as-guide'],
      ['adv-old-infection', 'Arthroplasty after old infection or TB', 'One stage or two, and how long the drugs', 'adv-old-infection-guide']
    ])
  ] },
  /* ---------- Arthroscopy ---------- */
  { id: 'scopy-common', group: 'arthroscopy', no: '01', title: 'Common Foundations', icon: 'Layers', categories: [
    cat('scopy-basics', 'Equipment, set-up and decisions', [
      ['scopy-tower', 'The arthroscopy tower: scope, camera, light and video', 'Which scope, how to keep the picture upright, and what to check before you cut', 'scopy-tower-guide'],
      ['scopy-fluid', 'Fluid, pump and swelling', 'Pressure, flow, bleeding and fluid that escapes into the tissues', 'scopy-fluid-guide'],
      ['scopy-instruments', 'Instruments: shavers, burrs, punches, graspers and probes', 'Which tool for which job, and how to use a shaver safely', 'scopy-instruments-guide'],
      ['scopy-instrument-set', 'Arthroscopy instruments one by one', 'Scope, probe, punch, passer, knot pusher and aimer, each with a picture', 'scopy-instrument-set-guide'],
      ['scopy-sutures', 'Sutures, anchors and arthroscopic knots', 'Why knots fail and the rules that hold', 'scopy-sutures-anchors-guide'],
      ['scopy-portals', 'Portals and the systematic survey', 'Knee and shoulder portals and the order of looking', 'scopy-portals-guide'],
      ['scopy-positioning', 'Positioning, tourniquet and anaesthesia', 'Leg holder, beach chair, lateral, and what to pad', 'scopy-positioning-guide'],
      ['scopy-choose', 'When arthroscopy helps and when it does not', 'The knee and shoulder trials, indications and what to tell the patient', 'scopy-choose-guide'],
      ['scopy-septic', 'Septic joint: arthroscopic washout', 'Knee and shoulder: aspirate, drain, and how often a second washout is needed', 'scopy-septic-washout-guide'],
      ['scopy-daycase', 'Day surgery: setting, nerve blocks and pain control', 'Who goes home, femoral and interscalene blocks, safety, pain plan, and a map to problems and recovery', 'scopy-daycase-guide']
    ])
  ] },
  { id: 'scopy-knee', group: 'arthroscopy', no: '02', title: 'Knee Arthroscopy', icon: 'Activity', categories: [
    cat('scopy-knee-anatomy', 'Anatomy for the arthroscopist', [
      ['scopy-k-view', 'The knee seen through the scope, compartment by compartment', 'What normal looks like on the monitor, and the pitfalls', 'scopy-knee-view-guide'],
      ['scopy-k-cruciates', 'Cruciate ligaments: anatomy and function', 'Bundles, footprints, and what each one restrains', 'scopy-cruciates-guide'],
      ['scopy-k-meniscus', 'Meniscus anatomy: zones, blood supply, roots, load', 'Why some tears heal and some do not', 'scopy-meniscus-anatomy-guide'],
      ['scopy-k-corners', 'Medial, posteromedial and posterolateral corners', 'Layers, structures and what they hold', 'scopy-corners-guide']
    ]),
    cat('scopy-knee-assess', 'Assessment', [
      ['scopy-k-sports', 'Approach to the sports knee', 'History, locked or giving way, and who needs what', 'scopy-sports-approach-guide'],
      ['scopy-k-ligament-exam', 'Ligament examination, test by test', 'Lachman, drawer, pivot, posterior and corner tests, with accuracy', 'scopy-ligament-exam-guide'],
      ['scopy-k-meniscus-exam', 'Meniscus and patella examination', 'Palpation, rotation tests, patellar tests', 'scopy-meniscus-pf-exam-guide']
    ]),
    cat('scopy-knee-imaging', 'Imaging', [
      ['scopy-k-mri-read', 'Reading a knee MRI in order', 'A fixed routine, sequences and what to check', 'scopy-mri-read-guide'],
      ['scopy-k-mri-meniscus', 'Meniscus on MRI', 'Tear patterns, roots, bucket-handle and pitfalls', 'scopy-mri-meniscus-guide'],
      ['scopy-k-mri-ligament', 'Ligaments on MRI', 'ACL, PCL, collaterals, corners and dislocation', 'scopy-mri-ligament-guide'],
      ['scopy-k-mri-cartilage', 'Cartilage and OCD on MRI', 'Grading, unstable fragments, and sequences', 'scopy-mri-cartilage-guide'],
      ['scopy-k-mri-patella', 'The patella on imaging', 'Dislocation, MPFL and the measurements', 'scopy-mri-patella-guide'],
      ['scopy-k-mri-learn', 'Learn the knee MRI: normal next to abnormal', 'A short routine, then normal beside torn for each structure, and the mimics', 'scopy-mri-learn-knee-guide']
    ]),
    cat('scopy-knee-meniscus', 'Meniscus surgery', [
      ['scopy-k-men-access', 'Opening the knee for meniscus work', 'Tight compartments, accessory portals and the probe check', 'scopy-meniscus-access-guide'],
      ['scopy-k-men-tears', 'Meniscus tears on the monitor', 'Patterns, zones, stable or unstable, with arthroscopic images', 'scopy-meniscus-tears-guide'],
      ['scopy-k-men-decide', 'Meniscus: repair, trim or leave', 'The decision, and partial meniscectomy step by step', 'scopy-meniscus-decide-guide'],
      ['scopy-k-men-repair', 'Meniscal repair techniques', 'Inside-out, outside-in, all-inside, mattress sutures, healing aids', 'scopy-meniscus-repair-guide'],
      ['scopy-k-men-root', 'Meniscal root tears', 'Medial and lateral posterior roots, classification, transtibial and anchor repair', 'scopy-meniscus-root-guide'],
      ['scopy-k-men-ramp', 'Ramp lesions', 'The posteromedial corner of the medial meniscus: finding and repairing', 'scopy-meniscus-ramp-guide'],
      ['scopy-k-men-discoid', 'Discoid meniscus', 'Watanabe types, saucerisation and repair of the rim', 'scopy-meniscus-discoid-guide'],
      ['scopy-k-men-transplant', 'Meniscal transplant, and when a repair fails', 'Indications, sizing, bone fixation, results', 'scopy-meniscus-transplant-guide']
    ]),
    cat('scopy-knee-acl', 'ACL surgery', [
      ['scopy-k-acl-decide', 'ACL: operate or not, and when', 'Who needs surgery, timing, what to look for on the scope', 'scopy-acl-decide-guide'],
      ['scopy-k-acl-graft', 'ACL grafts and harvest', 'Patellar tendon, hamstring, quadriceps: how to take and prepare', 'scopy-acl-graft-guide'],
      ['scopy-k-acl-fixation', 'ACL graft fixation: screw, button, cross-pin', 'Every fixation device, femur and tibia: which one, when, and what goes wrong', 'scopy-acl-fixation-guide'],
      ['scopy-k-acl-instruments', 'ACL instruments one by one', 'Guides, pins, reamers, depth gauge and graft board, with what goes wrong', 'scopy-acl-instruments-guide'],
      ['scopy-k-acl-length', 'ACL tunnel length, graft length and button loop', 'How to decide the socket depth and the loop, with diagrams and a calculator', 'scopy-acl-length-guide'],
      ['scopy-k-acl-single', 'Single-bundle reconstruction', 'Footprints, tunnels, fixation', 'scopy-acl-single-bundle-guide'],
      ['scopy-k-acl-double', 'Double-bundle reconstruction', 'Two bundles: when, how, and what the evidence says', 'scopy-acl-double-bundle-guide'],
      ['scopy-k-acl-allinside', 'All-inside ACL and ACL repair', 'Sockets, closed loops, length rule; repair of proximal tears', 'scopy-acl-allinside-guide'],
      ['scopy-k-acl-revision', 'Revision ACL', 'Why it failed, work-up, staging, results', 'scopy-acl-revision-guide'],
      ['scopy-k-acl-child', 'ACL tear in a growing child', 'Technique by skeletal age, growth risk', 'scopy-acl-child-guide'],
      ['scopy-k-acl-all', 'Anterolateral ligament with the ACL', 'Who needs a lateral procedure, gracilis technique, results', 'scopy-acl-all-guide'],
      ['scopy-k-acl-pivot', 'High-grade pivot shift', 'What else is torn: meniscus root, lateral structures, slope', 'scopy-acl-pivot-guide']
    ]),
    cat('scopy-knee-pcl', 'PCL and multiligament', [
      ['scopy-k-pcl', 'PCL: treat or reconstruct, and how', 'Grading, who needs surgery, transtibial, inlay, all-inside, rehab', 'scopy-pcl-guide'],
      ['scopy-k-corners-surgery', 'Corner surgery: lateral and medial', 'Posterolateral corner, MCL and posteromedial corner reconstruction', 'scopy-corners-surgery-guide'],
      ['scopy-k-multiligament', 'The multiligament knee', 'Vessels and nerves, timing, order of surgery, staging', 'scopy-multiligament-guide']
    ])
    ,cat('scopy-knee-cartilage', 'Cartilage and OCD', [
      ['scopy-k-cartilage-choose', 'Cartilage: choosing the procedure', 'What to fix first, chondroplasty, microfracture and marrow stimulation', 'scopy-cartilage-choose-guide'],
      ['scopy-k-cartilage-restore', 'Cartilage restoration', 'Plug transfer, fresh allograft, cell implant, selection and rehab', 'scopy-cartilage-restore-guide'],
      ['scopy-k-ocd', 'Osteochondritis dissecans', 'Stable or unstable, drilling, fixation, lost fragment', 'scopy-ocd-guide'],
      ['scopy-k-acic', 'One-stage collagen gel repair (ACIC)', 'Microdrilling with a gel under CO₂, who it suits, steps, rehab', 'scopy-acic-guide']
    ])
    ,cat('scopy-knee-patella', 'Patella and synovium', [
      ['scopy-k-patella-surgery', 'Patellar instability surgery', 'Lateral release limits, MPFL reefing and reconstruction, tubercle transfer, rehab', 'scopy-patella-surgery-guide'],
      ['scopy-k-patella-classify', 'Patella instability: classify, measure, then choose', 'Dejour groups, trochlear dysplasia A to D, height, TT-TG, tilt, and the algorithm', 'scopy-patella-classify-guide'],
      ['scopy-k-synovium', 'Synovium, plica, fat pad, loose bodies', 'Plica, synovectomy and PVNS, Hoffa fat pad, loose body removal', 'scopy-synovium-guide']
    ])
    ,cat('scopy-knee-fracture', 'Fractures around the knee', [
      ['scopy-k-fracture', 'Arthroscopy for fractures around the knee', 'Tibial plateau and tibial eminence: who, steps, fixation, rehab, fluid danger', 'scopy-knee-fracture-guide']
    ])
    ,cat('scopy-knee-after', 'Complications and rehab', [
      ['scopy-k-comp-ligament', 'ACL and ligament surgery complications', 'Stiff knee and cyclops lesion, graft failure, infection, nerve, prevention', 'scopy-complications-ligament-guide'],
      ['scopy-k-comp-nerve', 'Meniscus, nerve and vessel complications', 'Saphenous and peroneal nerves, popliteal artery, cartilage damage, fluid, clots', 'scopy-complications-nerve-vessel-guide'],
      ['scopy-k-failed', 'Still symptomatic after ACL or meniscus surgery', 'Unstable, stiff, painful or hot: name the problem, find the cause, then choose the page', 'scopy-failed-knee-guide'],
      ['scopy-k-rehab-meniscus', 'Rehab after meniscus surgery', 'Three phases, repair, root, transplant, trimming, what to check before play', 'scopy-rehab-meniscus-guide'],
      ['scopy-k-rehab-acl', 'Rehab after ACL reconstruction', 'Weight, brace, extension, open and closed chain, balance, results', 'scopy-rehab-acl-guide'],
      ['scopy-k-rehab-other', 'Rehab after PCL, multiligament and cartilage surgery', 'One table by operation, corner four phases, cartilage three phases', 'scopy-rehab-other-guide'],
      ['scopy-k-return-sport', 'Return to running and sport, preventing reinjury', 'Tests, times by operation, step-by-step return, prevention', 'scopy-return-sport-guide']
    ])
  ] },
  { id: 'scopy-shoulder', group: 'arthroscopy', no: '03', title: 'Shoulder Arthroscopy', icon: 'Activity', categories: [
    cat('scopy-shoulder-anatomy', 'Anatomy for the arthroscopist', [
      ['scopy-s-anatomy', 'Shoulder anatomy for the arthroscopist', 'Joints, glenoid, acromion, bursa, coracoid and the nerves at risk', 'scopy-shoulder-anatomy-guide'],
      ['scopy-s-cuff-biceps', 'Rotator cuff and biceps anatomy', 'Four cuff muscles, footprint, rotator interval, biceps pulley and anchor', 'scopy-cuff-biceps-anatomy-guide'],
      ['scopy-s-stability', 'How the shoulder stays stable and moves', 'Labrum, ligaments, capsule, cuff, scapula and rhythm', 'scopy-shoulder-stability-guide']
    ]),
    cat('scopy-shoulder-assess', 'Assessment', [
      ['scopy-s-pain', 'Approach to shoulder pain', 'History by age, five common diagnoses, inspection, motion, neck versus shoulder', 'scopy-shoulder-pain-guide'],
      ['scopy-s-cuff-exam', 'Cuff and impingement examination', 'Neer, Hawkins, full can, lag signs, lift-off, belly press, bear hug', 'scopy-cuff-exam-guide'],
      ['scopy-s-biceps-exam', 'Biceps, SLAP and AC examination', 'Speed, Yergason, Popeye, O’Brien, crank, cross-body adduction', 'scopy-biceps-slap-exam-guide'],
      ['scopy-s-instab-exam', 'Instability examination', 'Apprehension, relocation, jerk, load and shift, sulcus, laxity versus instability', 'scopy-instability-exam-guide'],
      ['scopy-s-dyskinesis', 'Scapular dyskinesis and the overhead athlete', 'Throwing phases, GIRD, SICK scapula, internal impingement, rehab', 'scopy-dyskinesis-guide']
    ]),
    cat('scopy-shoulder-imaging', 'Imaging', [
      ['scopy-s-xray', 'Shoulder X-ray views', 'True AP, Grashey, axillary, scapular Y, Stryker notch, West Point, outlet, Zanca', 'scopy-shoulder-xray-guide'],
      ['scopy-s-mri-read', 'Shoulder MRI: how to read it', 'Planes, sequences, arm position, arthrogram, ultrasound, order, traps', 'scopy-shoulder-mri-read-guide'],
      ['scopy-s-cuff-mri', 'Rotator cuff on MRI', 'Tendinosis, partial and full tears, retraction, fat, tangent sign, subscapularis', 'scopy-cuff-mri-guide'],
      ['scopy-s-labrum-mri', 'Labrum, SLAP, HAGL and pulley on MRI', 'Normal variants, SLAP types, Bankart family, HAGL, interval, biceps', 'scopy-labrum-mri-guide'],
      ['scopy-s-mri-normal', 'Learn the shoulder MRI: normal on each plane', 'Labelled normal slices, then normal beside abnormal for cuff, labrum, biceps', 'scopy-shoulder-mri-normal-guide'],
      ['scopy-s-bone-loss', 'Glenoid bone loss and Hill-Sachs', 'CT methods, percent of glenoid, inverted pear, on-track and off-track', 'scopy-bone-loss-guide']
    ]),
    cat('scopy-shoulder-setup', 'Set-up and survey', [
      ['scopy-s-position', 'Shoulder set-up: positions, traction, pressure', 'Lateral or beach chair, arm position, nerve and brain risks, pump pressure', 'scopy-shoulder-positioning-guide'],
      ['scopy-s-diagnostic', 'Diagnostic glenohumeral arthroscopy', 'Portals, survey order, normal variants, SLAP and Bankart on the monitor', 'scopy-shoulder-diagnostic-guide'],
      ['scopy-s-subacromial', 'Subacromial space: entry, bursa, decompression', 'Entry, bursa, cuff from above, arm position, decompression steps', 'scopy-subacromial-guide']
    ]),
    cat('scopy-shoulder-cuff', 'Rotator cuff surgery', [
      ['scopy-s-cuff-decide', 'Cuff tears: decide, and partial tears', 'Who to repair, tear patterns, partial tears and transtendon repair', 'scopy-cuff-decide-guide'],
      ['scopy-s-cuff-repair', 'Full-thickness repair: building the construct', 'Single row, double row, anchors, stitches, knots, rehab, risks', 'scopy-cuff-repair-guide'],
      ['scopy-s-cuff-mobilise', 'Mobilising a stiff cuff: releases and interval slides', 'Bursal release, excavation, capsular release, posterior and anterior slide, nerve danger', 'scopy-cuff-mobilise-guide'],
      ['scopy-s-cuff-irreparable', 'Massive, irreparable and failed repairs: options', 'Partial repair, graft patch, nerve release, reverse replacement, revision', 'scopy-cuff-irreparable-guide'],
      ['scopy-s-subscap', 'Subscapularis tears: find, classify, repair', 'Tests, MRI, comma sign, biceps, repair from low to high, rehab, risks', 'scopy-subscapularis-guide'],
      ['scopy-s-calcific', 'Calcific tendinitis', 'Phases, X-ray, needling and shock-wave, arthroscopic removal, open questions', 'scopy-calcific-guide']
    ]),
    cat('scopy-shoulder-instab', 'Instability surgery', [
      ['scopy-s-instab-choose', 'Front instability: choosing the operation', 'Age, ISIS score, bone loss, glenoid track, the plan by group', 'scopy-instability-choose-guide'],
      ['scopy-s-instab-repair', 'Arthroscopic Bankart repair and HAGL', 'Portals, freeing the capsule, anchors low to high, interval, HAGL, rehab', 'scopy-instability-repair-guide'],
      ['scopy-s-instab-remplissage', 'Remplissage, failed Bankart and bone procedures', 'Filling the Hill-Sachs, why a Bankart fails, bone block and Latarjet principles', 'scopy-remplissage-bone-guide'],
      ['scopy-s-instab-posterior', 'Posterior instability and MDI', 'Kim lesions, posterior labral repair, Beighton, plication, rehab', 'scopy-posterior-mdi-guide']
    ]),
    cat('scopy-shoulder-biceps', 'SLAP and biceps', [
      ['scopy-s-slap', 'SLAP lesions: repair or tenodesis', 'Snyder types, who needs surgery, anchor repair step by step, rehab and results', 'scopy-slap-guide'],
      ['scopy-s-biceps', 'Biceps tenotomy and tenodesis', 'When to cut, when to fix, length and tension, suprapectoral screw step by step', 'scopy-biceps-guide']
    ]),
    cat('scopy-shoulder-stiff', 'Stiff shoulder', [
      ['scopy-s-stiff', 'Stiff shoulder: capsular release', 'Stages, when to operate, manipulation against release, 360° release step by step, rehab', 'scopy-stiff-shoulder-guide']
    ]),
    cat('scopy-shoulder-arthritis', 'Cartilage and arthritis', [
      ['scopy-s-arthritis', 'Glenohumeral arthritis: what arthroscopy can do', 'Types, Walch, Hamada, Sirveaux and Samilson-Prieto classes, debridement, microfracture, biologic resurfacing', 'scopy-gh-arthritis-guide']
    ]),
    cat('scopy-shoulder-ac', 'AC joint', [
      ['scopy-s-ac', 'AC joint: repair and reconstruction', 'Rockwood types, who needs surgery, acute repair in 2 weeks, graft reconstruction, rehab', 'scopy-ac-joint-guide']
    ]),
    cat('scopy-shoulder-after', 'Complications and rehab', [
      ['scopy-s-complications', 'Shoulder arthroscopy: what can go wrong', 'Overall risks, position, heat and chondrolysis, nerve danger map, problems by operation', 'scopy-shoulder-complications-guide'],
      ['scopy-s-rehab', 'Shoulder rehab by operation', 'Cuff, subscapularis, patch, Bankart, Latarjet, posterior, biceps, SLAP, release and more in tables', 'scopy-rehab-shoulder-guide'],
      ['scopy-s-throwing', 'The thrower: conditioning and return to throwing', 'Four phases, motion, scapula, cuff, position sense, stepped throwing programme', 'scopy-throwing-guide']
    ])
  ] }
  ,{ id: 'shoulder-arth', group: 'arthroplasty', no: '04', title: 'Shoulder Arthroplasty', icon: 'Disc', categories: [
    cat('shoulder-arth-core', 'Indications, designs and complications', [
      ['shoulder-arthroplasty', 'Shoulder replacement: anatomic, hemi and reverse', 'Who needs one, which kind, what the reverse needs, the operation in outline, complications', 'shoulder-arthroplasty-guide']
    ])
  ] }
  ,{ id: 'scopy-other', group: 'arthroscopy', no: '04', title: 'Hip, Elbow and Ankle Arthroscopy', icon: 'Microscope', categories: [
    cat('scopy-other-core', 'Basics and portals', [
      ['scopy-o-hip', 'Hip arthroscopy: basics, indications and portals', 'Who to scope, traction, the three portals, the survey, complications', 'scopy-hip-arthroscopy-guide'],
      ['scopy-o-elbow', 'Elbow arthroscopy: basics, indications and portals', 'Indications, portals and nerve distances, the order of looking, complications', 'scopy-elbow-arthroscopy-guide'],
      ['scopy-o-ankle', 'Ankle arthroscopy: basics, indications and portals', 'Impingement, small-joint kit, strap distraction, portals, the 21-point survey', 'scopy-ankle-arthroscopy-guide']
    ])
  ] }
  ,/* ---------- Trauma ---------- */
  { id: 'trauma-casualty', group: 'trauma', no: '01', title: 'Casualty and Emergency', icon: 'Siren', categories: [
    cat('trauma-initial', 'Initial assessment', [
      ['trauma-t-primary', 'Primary survey: xABCDE', 'The first minutes of major trauma, in order', 'trauma-primary-survey-guide'],
      ['trauma-t-shock', 'Shock, blood and the lethal triad', 'Types of shock, fluids and blood, what keeps bleeding going', 'trauma-shock-resuscitation-guide'],
      ['trauma-t-secondary', 'Secondary and tertiary survey', 'AMPLE, head to toe, log roll, clearing the neck', 'trauma-secondary-survey-guide'],
      ['trauma-t-pelvis', 'Pelvic binder and pelvic bleeding', 'Binder at the trochanters, then packing or embolisation', 'trauma-pelvic-binder-guide']
    ]),
    cat('trauma-limb', 'Limb-threatening injuries', [
      ['trauma-t-limb', 'Cold limb, mangled limb, signpost injuries', 'Six Ps, ABI, when to think of amputation', 'trauma-limb-threat-guide'],
      ['trauma-t-compartment', 'Acute compartment syndrome', 'Recognise, split, fasciotomy', 'trauma-compartment-guide'],
      ['trauma-t-open', 'Open fracture: the first hours', 'Antibiotics, debridement, cover', 'trauma-open-fracture-guide']
    ]),
    cat('trauma-reduction', 'Dislocations and reduction', [
      ['trauma-t-dislo-rules', 'Dislocated joint: common rules of reduction', 'Look, sedate, reduce, recheck; which joint page to open', 'trauma-dislocation-reduction-guide']
    ]),
    cat('trauma-duty', 'On call', [
      ['trauma-t-oncall', 'On call in casualty: quick sequence and where to look', 'First 10 minutes, which page for which call', 'trauma-on-call-guide']
    ]),
    cat('trauma-analgesia', 'Pain relief and blocks', [
      ['trauma-t-analgesia', 'Casualty pain relief and local blocks', 'WHO ladder, lidocaine and bupivacaine limits, haematoma, ring, nerve and fascia iliaca blocks', 'trauma-analgesia-blocks-guide']
    ])
  ] }
,
  { id: 'trauma-splints', group: 'ward', no: '01', title: 'Splints, Casts and Slings', icon: 'Bandage', categories: [
    cat('trauma-casts', 'Reduce, hold, move', [
      ['trauma-t-reduction', 'Closed reduction: reduce, hold, move', 'Colles example: disimpact, unlock, hinge, hold', 'trauma-reduction-guide'],
      ['trauma-t-slab-up', 'Backslabs for the arm', 'U-slab, above-elbow, wrist slab', 'trauma-slab-upper-guide'],
      ['trauma-t-slab-low', 'Backslabs for the leg', 'Below-knee, above-knee, the Z-shape', 'trauma-slab-lower-guide'],
      ['trauma-t-orthoses', 'Orthoses and calipers: foot, AFO, KAFO, knee, hip', 'Parts, indications, which one and when', 'ortho-orthoses-guide'],
      ['trauma-t-legcasts', 'Short leg, cylinder and hip spica casts: steps', 'Padding, layers, positions, pitfalls', 'ortho-leg-casts-guide'],
      ['trauma-t-tracextra', 'Dunlop traction and care on traction', 'Side-arm traction; child on skin traction', 'trauma-traction-extras-guide'],
      ['trauma-t-tracmore', 'More traction and frames', 'Sliding, tibial, Braun frame, stirrup, VAC', 'trauma-traction-more-guide'],
      ['trauma-t-castsextra', 'More casts: spica, PTB, walking heel', 'Draft, source to confirm', 'trauma-casts-extra-guide'],
      ['trauma-t-strapextra', 'Strapping and bandaging extras', 'Chest, ball bandage, Cramer wire', 'trauma-strapping-extra-guide'],
      ['trauma-t-dressextra', 'Dressing basics and antiseptics', 'Layers, trays, pus culture', 'trauma-dressing-extra-guide'],
      ['trauma-t-gutter', 'Ulnar gutter splint: steps', '4th and 5th metacarpal and finger fractures', 'ortho-ulnar-gutter-guide'],
      ['trauma-t-fullcast', 'Full casts and three-point moulding', 'Rolling, moulding, plaster or synthetic', 'trauma-full-cast-guide'],
      ['trauma-t-sling', 'Slings and limb elevation', 'Broad, elevation, collar and cuff, Bradford', 'trauma-sling-guide'],
      ['trauma-t-castcare', 'Cast care, constriction and removal', 'Tight cast, saw, rings, orthoses', 'trauma-cast-care-guide'],
      ['trauma-t-traction', 'Traction: skin, skeletal pins and tongs', 'Weights, pin sites, Gardner-Wells, halo, fixator', 'trauma-traction-guide']
    ])
  ] }
,
  { id: 'trauma-upper', group: 'trauma', no: '03', title: 'Upper Limb Fractures', icon: 'Bone', categories: [
    cat('trauma-humerus', 'Shoulder girdle and humerus', [
      ['trauma-t-prox-hum', 'Proximal humerus fracture: Neer, sling or surgery', 'Parts, collar and cuff, plate or replacement, approaches', 'trauma-prox-humerus-guide'],
      ['trauma-t-hum-shaft', 'Humeral shaft fracture: brace first, check the radial nerve', 'Radial nerve, brace, plate or nail, approaches', 'trauma-humeral-shaft-guide'],
      ['trauma-t-clavicle', 'Clavicle fracture: sling, plate or nothing', 'Robinson types, tenting, who needs a plate', 'trauma-clavicle-guide'],
      ['trauma-t-acj', 'AC joint injury: Rockwood grades', 'Which grades need surgery, SCJ', 'trauma-ac-joint-guide'],
      ['trauma-t-sh-dislo', 'Anterior shoulder dislocation: reduce gently, then check', 'Methods, nerves, surgery', 'trauma-shoulder-dislocation-guide'],
      ['trauma-t-sh-post', 'Posterior and inferior shoulder dislocation: do not miss', 'Light-bulb sign, axial view, luxatio erecta, scapula', 'trauma-shoulder-posterior-guide']
    ]),
    cat('trauma-elbow', 'Elbow', [
      ['trauma-t-dist-hum', 'Distal humerus fracture: two plates and early motion', 'Exam, X-ray lines, AO, plating', 'trauma-distal-humerus-guide'],
      ['trauma-t-rad-head', 'Radial head and neck fracture', 'Mason, Essex-Lopresti, fix or replace', 'trauma-radial-head-guide'],
      ['trauma-t-olecranon', 'Olecranon fracture', 'Mayo, tension band, plate', 'trauma-olecranon-guide'],
      ['trauma-t-elbow-disl', 'Elbow dislocation and terrible triad', 'Reduction, coronoid, ligaments', 'trauma-elbow-dislocation-guide']
    ]),
    cat('trauma-forearm', 'Forearm', [
      ['trauma-t-fa-ring', 'Forearm injuries: Galeazzi, Essex-Lopresti, radial shaft', 'Six patterns, DRUJ, Henry approach', 'trauma-forearm-ring-guide'],
      ['trauma-t-both-bones', 'Both-bones fracture, night stick, forearm compartment syndrome', 'Two incisions, radial bow, fasciotomy', 'trauma-both-bones-guide'],
      ['trauma-t-monteggia', 'Monteggia fracture-dislocation', 'Bado, PUDA, ulna first', 'trauma-monteggia-guide']
    ]),
    cat('trauma-hand', 'Hand', [
      ['trauma-t-hand-assess', 'Hand injury: examine, X-ray, splint', 'Cascade, rotation, position of safety, slabs', 'trauma-hand-assess-guide'],
      ['trauma-t-metacarpal', 'Metacarpal fractures', 'Boxer, shaft, base, Bennett, Rolando', 'trauma-metacarpal-guide'],
      ['trauma-t-phalanx', 'Phalanx fractures, mallet, gamekeeper, finger dislocations', 'PIP, MCP, DIP, central slip, thumb UCL', 'trauma-phalanx-dislocation-guide'],
      ['trauma-t-hand-soft', 'Hand tendons, fingertips and infections', 'Tendon zones, nailbed, Kanavel signs', 'trauma-hand-soft-tissue-guide']
    ]),
    cat('trauma-wrist', 'Wrist and carpus', [
      ['trauma-t-wr-xray', 'Wrist X-rays: how to read them', 'Inclination, tilt, alignment, Gilula lines, scaphoid series', 'trauma-wrist-xray-guide'],
      ['trauma-t-dr-frac', 'Distal radius fracture: patterns and decisions', 'Colles, Smith, Barton, stability', 'trauma-dr-fracture-guide'],
      ['trauma-t-dr-treat', 'Distal radius: cast, wires, plate, fixator', 'What each option offers', 'trauma-dr-treatment-guide'],
      ['trauma-t-scaphoid', 'Scaphoid fracture and the clinical scaphoid', 'Examination, views, MRI, who needs a screw', 'trauma-scaphoid-guide'],
      ['trauma-t-perilunate', 'Carpal instability and perilunate dislocation', 'Terry Thomas, DISI, Mayfield, Tavernier', 'trauma-perilunate-guide'],
      ['trauma-t-ctr', 'Acute carpal tunnel, hamate and other carpal injuries', 'Split the cast, decompression, hook of hamate, De Quervain', 'trauma-carpal-tunnel-guide']
    ])
  ] },
  { id: 'trauma-lower', group: 'trauma', no: '04', title: 'Lower Limb Fractures', icon: 'Bone', categories: [
    cat('trauma-pelvis', 'Pelvis and acetabulum', [
      ['trauma-t-pelvic-ring', 'Pelvic ring fractures: classify, stabilise, fix', 'Young and Burgess, Tile, Denis, packing, fixation', 'trauma-pelvic-ring-guide'],
      ['trauma-t-acetabulum', 'Acetabular fractures: Judet views, classification, approach', 'Columns, spur sign, operate or not, Stoppa, Kocher-Langenbeck', 'trauma-acetabulum-guide']
    ]),
    cat('trauma-hip', 'Hip', [
      ['trauma-t-hip-fx', 'Hip fracture: neck, trochanteric, subtrochanteric', 'Garden, Evans, replace or fix, DHS or nail, TAD', 'trauma-hip-fracture-guide'],
      ['trauma-t-hip-dis', 'Hip dislocation, femoral head and periprosthetic fractures', 'Reduction, Pipkin, dislocated THR, Vancouver', 'trauma-hip-dislocation-guide']
    ]),
    cat('trauma-femur', 'Femur', [
      ['trauma-t-fem-shaft', 'Femoral shaft fracture: traction, nail, plate', 'Blood loss, antegrade or retrograde nail, neck with shaft', 'trauma-femoral-shaft-guide'],
      ['trauma-t-dist-fem', 'Distal femoral fracture: nail, plate or replace', 'AO 33, Hoffa, broomstick in a bucket, locked plating', 'trauma-distal-femur-guide']
    ]),
    cat('trauma-knee', 'Knee', [
      ['trauma-t-knee-dis', 'Knee dislocation and ligament injuries', 'Reduce, popliteal artery, Schenck, ACL, PCL, collaterals, tibial spine, meniscus', 'trauma-knee-dislocation-guide'],
      ['trauma-t-extensor', 'Quadriceps and patellar tendon rupture', 'Straight leg raise, ultrasound, repair, brace', 'trauma-extensor-mechanism-guide'],
      ['trauma-t-patella', 'Patellar fracture and dislocation', 'Tension band, patellectomy, MPFL, Q angle', 'trauma-patella-guide']
    ]),
    cat('trauma-tibia', 'Tibia', [
      ['trauma-t-plateau', 'Tibial plateau fracture', 'Schatzker, three columns, CT, approaches, plates', 'trauma-tibial-plateau-guide'],
      ['trauma-t-tib-shaft', 'Tibial shaft fracture: cast, nail, plate', 'Reduction, compartments, nailing steps, proximal and distal', 'trauma-tibial-shaft-guide']
    ]),
    cat('trauma-ankle', 'Ankle', [
      ['trauma-t-ankle', 'Ankle fracture: Weber, Lauge-Hansen, cast or fix', 'Stable or unstable, reduction, fibula, malleoli, syndesmosis', 'trauma-ankle-fracture-guide'],
      ['trauma-t-pilon', 'Pilon fracture', 'Span, scan, plan; AO 43; approaches; fusion', 'trauma-pilon-fracture-guide']
    ]),
    cat('trauma-foot', 'Foot', [
      ['trauma-t-foot-assess', 'Painful foot: examine and X-ray', 'Columns, foot series, Bohler and Gissane, alignment lines', 'trauma-foot-assess-guide'],
      ['trauma-t-talus', 'Talus fracture and dislocation: Hawkins', 'Neck, body, processes, reduction, avascular necrosis, subtalar dislocation', 'trauma-talus-guide'],
      ['trauma-t-calcaneus', 'Calcaneus fracture: Sanders, cast or fix', 'CT, urgent tongue-type, lateral approach, fusion', 'trauma-calcaneus-guide'],
      ['trauma-t-lisfranc', 'Midfoot and Lisfranc injury', 'Nutcracker, Quenu and Kuss, stress films, screws and fusion', 'trauma-midfoot-lisfranc-guide'],
      ['trauma-t-forefoot', 'Metatarsal, toe, foot compartment and sprain', 'Fifth base zones, toes, fasciotomy, turf toe', 'trauma-forefoot-guide']
    ])
  ] },
  { id: 'trauma-paeds', group: 'trauma', no: '05', title: 'Paediatric Trauma', icon: 'Bone', categories: [
    cat('trauma-paeds-principles', 'Principles', [
      ['trauma-t-paeds-principles', 'Child fractures: growth plate, remodelling, abuse', 'Salter-Harris, torus and greenstick, remodelling, nerves, non-accidental injury', 'trauma-paeds-principles-guide']
    ]),
    cat('trauma-paeds-elbow', 'Elbow', [
      ['trauma-t-paeds-sc', 'Supracondylar fracture in a child', 'Gartland, hand colour, reduction and pinning, complications', 'trauma-paeds-supracondylar-guide'],
      ['trauma-t-paeds-elbow', 'Child elbow: condyle, epicondyle, radial neck', 'Weiss, Roberts manoeuvre, Metaizeau, dislocation', 'trauma-paeds-elbow-guide']
    ]),
    cat('trauma-paeds-forearm', 'Forearm and Wrist', [
      ['trauma-t-paeds-forearm', 'Child forearm and wrist: both bones, Monteggia, distal radius', 'Cast or flexible nail, follow-up by age, buckle, k-wire', 'trauma-paeds-forearm-guide']
    ]),
    cat('trauma-paeds-lower', 'Hip and Femur', [
      ['trauma-t-paeds-hip', 'Child hip: fracture, dislocation, slipped epiphysis', 'Delbet, spica or screws, Loder, Southwick, opposite hip', 'trauma-paeds-hip-guide'],
      ['trauma-t-paeds-femur', 'Child femoral shaft: spica, nails or plate by age', 'Pavlik, gallows, TENS, bridge plate, acceptable limits', 'trauma-paeds-femur-guide']
    ]),
    cat('trauma-paeds-kneeleg', 'Knee, Tibia, Ankle and Foot', [
      ['trauma-t-paeds-knee', 'Child knee: distal femur, patella, tibial tuberosity', 'Physeal fractures, sleeve fracture, Watson-Jones, Cozen valgus', 'trauma-paeds-knee-guide'],
      ['trauma-t-paeds-tibia-ankle', 'Child tibia, ankle and foot: shaft, triplane, Tillaux', 'Cast limits, flexible nails, Dias-Tachdjian, CT', 'trauma-paeds-tibia-ankle-guide']
    ])
  ] },
  { id: 'trauma-spine', group: 'trauma', no: '06', title: 'Spine', icon: 'Bone', categories: [
    cat('trauma-spine-first', 'First Care and Cord Injury', [
      ['trauma-t-spine-first', 'Spinal injury: first care, clearing the neck, cord injury', 'Log roll, clearance, ASIA grade, cord syndromes, complications', 'trauma-spine-first-guide'],
      ['trauma-t-spine-ward', 'Spinal cord injury: first 72 hours and ward care', 'Complete or incomplete, spinal against neurogenic shock, steroids, skin, bladder, chest, clots, dysreflexia', 'trauma-spine-ward-guide']
    ]),
    cat('trauma-spine-cervical', 'Cervical Spine', [
      ['trauma-t-spine-cervical', 'Cervical spine: atlas, axis, facet dislocation', 'Reading the film, Levine, Anderson-D Alonzo, hangman, Allen-Ferguson', 'trauma-spine-cervical-guide']
    ]),
    cat('trauma-spine-tl', 'Thoracolumbar Spine', [
      ['trauma-t-spine-tl', 'Thoracolumbar fracture: AO types, TLICS, brace or surgery', 'A0 to A4, B1 to B3, C, N grade, TLICS', 'trauma-spine-thoracolumbar-guide']
    ])
  ] },
  { id: 'trauma-softtissue', group: 'trauma', no: '07', title: 'Soft Tissue and Nerve', icon: 'Bone', categories: [
    cat('trauma-st-skin', 'Soft Tissue Injury', [
      ['trauma-t-soft-tissue', 'Soft tissue: blisters, degloving, crush, cover', 'Skin signs, crush syndrome, 48 hour look, reconstructive ladder', 'trauma-soft-tissue-guide']
    ]),
    cat('trauma-st-nerve', 'Nerve Injury', [
      ['trauma-t-nerve', 'Nerve injury: Seddon, unique tests, when to operate', 'Neurapraxia to neurotmesis, MRC grades, radial palsy, timing', 'trauma-nerve-injury-guide']
    ])
  ] },
  { id: 'trauma-ot', group: 'trauma', no: '08', title: 'Operative Principles', icon: 'Bone', categories: [
    cat('trauma-ot-discipline', 'Theatre Ethics and Discipline', [
      ['trauma-t-ot-discipline', 'OT ethics and discipline: before, during, after', 'Know the patient, consent and side, time-out, sterile field, TULIPS, position, radiation, honest notes', 'trauma-ot-discipline-guide'],
      ['trauma-t-ot-landmarks', 'Mark the landmarks: why, what and how', 'Side and level marking, incision over the bone path, C-arm and cable check, spine level', 'trauma-ot-landmarks-guide']
    ]),
    cat('trauma-ot-stability', 'Stability and Implant Choice', [
      ['trauma-t-fix-stability', 'Fixation principles: stability, reduction, which implant', 'Absolute and relative stability, moment arm, strain, implant choice table', 'trauma-fixation-stability-guide'],
      ['trauma-t-fix-bysite', 'Which implant for which fracture, by site', 'Table by region with the page for each', 'trauma-implant-by-fracture-guide']
    ]),
    cat('trauma-ot-screwplate', 'Screws and Plates', [
      ['trauma-t-fix-screws', 'Screws: types, sizes, lag screw steps', 'Cortical and cancellous, Table 5.1, seven steps', 'trauma-fixation-screws-guide'],
      ['trauma-t-fix-plates', 'Plates: compression, neutralisation, buttress, bridge, locking', 'Four jobs, DCP technique, locked plate failure', 'trauma-fixation-plates-guide']
    ]),
    cat('trauma-ot-nails', 'Nails, Fixators and Wires', [
      ['trauma-t-fix-nails', 'Nails, external fixators and tension band wiring', 'Working length, reaming, ex-fix frames, TBW, weight-bearing', 'trauma-fixation-nails-guide']
    ]),
    cat('trauma-ot-implants', 'Implants and Instruments', [
      ['trauma-t-dhs-dcs', 'DHS and DCS: instruments and steps', 'Angle guide, guide wire, triple reamer, tap, lag screw, barrel plate; five steps; DCS', 'trauma-dhs-dcs-guide'],
      ['trauma-t-pfn-compared', 'Proximal femoral nails compared: PFN, Gamma, PFNA2, TFNA', 'Two screws or helical blade, short or long, which one and when', 'trauma-pfn-compared-guide'],
      ['trauma-t-cmn-steps', 'Cephalomedullary nail: instruments and steps', 'Start point, ball-tipped wire, jig, lag screw wire, distal lock; start-point mistakes', 'trauma-cmn-steps-guide'],
      ['trauma-t-pins-wires', 'Pins, wires and cerclage', 'K-wire, Steinmann, Denham, Schanz, cerclage, tension band; cutters and chuck', 'trauma-pins-wires-guide'],
      ['trauma-t-fx-instruments', 'Fracture surgery instruments one by one', 'Bone lever and hook, plate benders, compression clamp and device, mallet, nail impactor, stirrup and tongs', 'trauma-fracture-instruments-guide'],
      ['trauma-t-plating-steps', 'Plating step by step: drill guides, compression, bending', 'Green and gold guides, universal guide, tension device, prebending, locking-screw order', 'trauma-plating-steps-guide'],
      ['trauma-t-exfix-steps', 'External fixator: pins, clamps, frame and pin care', 'Schanz screw and clamps, safe zones, stiffness, modular reduction steps, pin care, when to convert', 'trauma-exfix-steps-guide'],
      ['trauma-t-nail-technique', 'Nailing technique and checks: length, entry, reduction aids, rotation, locking', 'Nail length, entry points, Schanz screws, distractor, Poller screws, backstroke, length and rotation checks', 'trauma-nail-technique-guide'],
      ['trauma-t-mipo', 'Minimally invasive plating (MIPO): plan, reduce, plate, check', 'When MIPO, danger zones, reduction tools, plate length and contour, rotation check, back-up plan', 'trauma-mipo-guide'],
      ['trauma-t-esin', 'Elastic nailing (ESIN) in children: femur and forearm steps', 'Nail size 40 percent, entry, prebend, pass, cut, remove', 'trauma-esin-steps-guide']
    ])
  ] },
  { id: 'trauma-ward', group: 'ward', no: '02', title: 'Ward and Wound', icon: 'Bone', categories: [
    cat('trauma-ward-map', 'Ward and Wound Map', [
      ['trauma-t-wardmap', 'Dressings, round, trolley, splints, traction: which page', 'Solutions, materials, Oxum, Placentrex, ward round, slabs, traction', 'trauma-ward-map-guide'],
      ['trauma-t-dressapply', 'Applying a dressing step by step', 'Hydrocolloid, hydrogel, saline gauze, film, wound pouch; how often to change', 'trauma-dressing-apply-guide'],
      ['trauma-t-wardequip', 'Ward equipment: spirometer, bulb drain, compression stockings', 'How to use, what to record, when to call', 'trauma-ward-equipment-guide'],
      ['trauma-t-contact', 'Jelonet, magnesium sulphate paste, Oxoferin', 'What they are, how to use, warnings', 'ortho-contact-layers-guide']
    ]),
    cat('trauma-ward-wound', 'Debridement and Wound Wash', [
      ['trauma-t-debridement', 'Debridement and wound wash: steps, viable or dead, repeat, cover', 'Layer by layer, saline volume and pressure, 48 hour look, cover timing', 'trauma-debridement-irrigation-guide']
    ])
  ] },
  { id: 'trauma-compl', group: 'trauma', no: '10', title: 'Complications', icon: 'Bone', categories: [
    cat('trauma-compl-nonunion', 'Nonunion', [
      ['trauma-t-nonunion', 'Nonunion: types, work-up, which treatment', 'Hypertrophic, atrophic, oligotrophic, septic; exchange nail, Masquelet', 'trauma-nonunion-guide']
    ]),
    cat('trauma-compl-infection', 'Fracture Infection', [
      ['trauma-t-fri', 'Fracture-related infection and osteomyelitis', 'FRI criteria, Cierny-Mader, organisms, antibiotics, surgery options', 'trauma-fracture-infection-guide']
    ]),
    cat('trauma-compl-malunion', 'Malunion', [
      ['trauma-t-malunion', 'Malunion: assess, CORA, osteotomy, fixation', 'Four deformity types, CORA, opening/closing/dome/clamshell, acute vs gradual', 'trauma-malunion-guide']
    ]),
    cat('trauma-compl-vte', 'VTE and Fat Embolism', [
      ['trauma-t-vte', 'VTE and fat embolism: risk, prophylaxis, diagnosis', 'TESS and TRiP(cast), prophylaxis algorithm by risk group, Wells and D-dimer, Gurd criteria', 'trauma-vte-fat-embolism-guide']
    ]),
    cat('trauma-compl-crps', 'CRPS', [
      ['trauma-t-crps', 'Complex regional pain syndrome', 'Budapest criteria, mimics to exclude, early movement, desensitisation, amputation caution', 'trauma-crps-guide']
    ])
  ] },
  { id: 'trauma-after', group: 'trauma', no: '11', title: 'After Surgery', icon: 'Bone', categories: [
    cat('trauma-after-map', 'After Fracture Surgery Map', [
      ['trauma-t-after', 'After fracture surgery: orders, rehab, follow-up, late problems', 'Rehab pages, orders, clot plan, cast and pin care, complication pages', 'trauma-after-surgery-map-guide']
    ])
  ] },
  { id: 'trauma-classlib', group: 'trauma', no: '12', title: 'Classifications', icon: 'Bone', categories: [
    cat('trauma-class-master', 'Master Library', [
      ['trauma-t-classlib', 'Trauma classifications by region: what each grades, where to find it', 'Entries with figures, fracture pages, Garden, Robinson, Frykman, TLICS and more', 'trauma-classification-library-guide']
    ])
  ] },
  { id: 'trauma-approaches', group: 'trauma', no: '13', title: 'Surgical Approaches', icon: 'Bone', categories: [
    cat('trauma-approach-a', 'Shoulder and Humerus', [
      ['trauma-t-approach-a', 'Approaches: clavicle, shoulder and humerus', 'Which approach, position, plane, dangers, radial and axillary nerve', 'trauma-approach-shoulder-humerus-guide']
    ]),
    cat('trauma-approach-b', 'Elbow and Forearm', [
      ['trauma-t-approach-b', 'Approaches: elbow and forearm', 'Posterior with olecranon osteotomy, medial, anterolateral, radial head, Henry, ulna, posterior radius', 'trauma-approach-elbow-forearm-guide']
    ]),
    cat('trauma-approach-c', 'Wrist and Scaphoid', [
      ['trauma-t-approach-c', 'Approaches: wrist and scaphoid', 'Dorsal, volar, volar and dorsolateral scaphoid; radial artery and superficial radial nerve', 'trauma-approach-wrist-scaphoid-guide']
    ]),
    cat('trauma-approach-d', 'Pelvis and Acetabulum', [
      ['trauma-t-approach-d', 'Approaches: pelvis and acetabulum', 'Symphysis, SI joint, ilioinguinal, posterior acetabulum; sciatic, femoral nerve, bladder', 'trauma-approach-pelvis-acetabulum-guide']
    ]),
    cat('trauma-approach-e', 'Hip and Femur', [
      ['trauma-t-approach-e', 'Approaches: hip and femur', 'Anterior, anterolateral, posterior hip; lateral and posterolateral femur; nail entry', 'trauma-approach-hip-femur-guide']
    ]),
    cat('trauma-approach-f', 'Tibia and Fibula', [
      ['trauma-t-approach-f', 'Approaches: tibia and fibula', 'Plateau anterolateral and posteromedial, anterior and posterolateral shaft, distal windows, fibula, nail entry', 'trauma-approach-tibia-guide']
    ]),
    cat('trauma-approach-g', 'Knee', [
      ['trauma-t-approach-g', 'Approaches: knee', 'Medial parapatellar, lateral, posterior; infrapatellar nerve, common peroneal nerve, popliteal vessels', 'trauma-approach-knee-guide']
    ]),
    cat('trauma-approach-h', 'Ankle and Hindfoot', [
      ['trauma-t-approach-h', 'Approaches: ankle and hindfoot', 'Anterior ankle, medial and lateral malleolus, posterolateral, lateral calcaneus; sural, saphenous, peroneal nerves', 'trauma-approach-ankle-guide']
    ]),
    cat('trauma-approach-i', 'Cervical Spine', [
      ['trauma-t-approach-i', 'Approaches: cervical spine', 'Anterior C3-T1, posterior subaxial, C1-2; vertebral artery, recurrent laryngeal nerve, spinal cord', 'trauma-approach-cervical-guide']
    ]),
    cat('trauma-approach-j', 'Thoracic Spine and Ribs', [
      ['trauma-t-approach-j', 'Approaches: thoracic spine and ribs', 'Costotransversectomy, transthoracic, posterior fusion, rib excision', 'trauma-approach-thoracic-guide']
    ]),
    cat('trauma-approach-k', 'Lumbar Spine', [
      ['trauma-t-approach-k', 'Approaches: lumbar spine', 'Posterior, tube MIS, anterior transperitoneal and retroperitoneal, anterolateral', 'trauma-approach-lumbar-guide']
    ]),
    cat('trauma-approach-l', 'Hand and Finger Tendons', [
      ['trauma-t-approach-l', 'Approaches: hand tendons and ulnar nerve', 'Volar zigzag, midlateral, Guyon canal', 'trauma-approach-hand-guide']
    ]),
    cat('trauma-approach-m', 'Hand Infections', [
      ['trauma-t-approach-m', 'Approaches: draining hand infections', 'Paronychia, felon, web space, sheath, deep palmar spaces, bursae', 'trauma-approach-hand-infection-guide']
    ]),
    cat('trauma-approach-n', 'Hindfoot (further)', [
      ['trauma-t-approach-n', 'Approaches: further hindfoot exposures', 'Medial with osteotomy, posteromedial, anterolateral, lateral hindfoot, subtalar', 'trauma-approach-hindfoot-more-guide']
    ]),
    cat('trauma-approach-o', 'Midfoot and Forefoot', [
      ['trauma-t-approach-o', 'Approaches: midfoot and forefoot', 'Dorsal midfoot, great toe MTP, lesser MTP and web space', 'trauma-approach-foot-guide']
    ]),
    cat('trauma-approach-p', 'Hip and Femur (further)', [
      ['trauma-t-approach-p', 'Approaches: direct lateral and medial hip, further femur', 'Direct lateral, Ludloff, anteromedial and posterior femur, distal femur MIS, retrograde nail', 'trauma-approach-hip-femur-more-guide']
    ]),
    cat('trauma-approach-q', 'Knee (further)', [
      ['trauma-t-approach-q', 'Approaches: knee portals, meniscectomy, medial approach, ACL window', 'Anterolateral and anteromedial portals, open meniscectomy, medial approach, over-the-top femoral window', 'trauma-approach-knee-more-guide']
    ]),
    cat('trauma-approach-r', 'Shoulder and Humerus (further)', [
      ['trauma-t-approach-r', 'Approaches: AC and subacromial, posterior shoulder, portals, distal humerus', 'Anterolateral AC, minimal-access lateral window, posterior shoulder, portals, anterolateral and lateral distal humerus', 'trauma-approach-shoulder-more-guide']
    ])
  ] },
  { id: 'sports-core', group: 'sports', no: '01', title: 'Injury Core', icon: 'Activity', categories: [
    cat('sports-healing', 'Load and tissue healing', [
      ['sports-t-healing', 'Tissue healing and load: tendon, ligament, bone', 'Phases, timelines, what load helps and what harms', 'sports-healing-load-guide']
    ]),
    cat('sports-muscle', 'Muscle', [
      ['sports-t-contusion', 'Muscle contusion and myositis ossificans', 'Jackson and Feagin grades, knee flexion rule, thigh pad', 'sports-contusion-guide'],
      ['sports-t-strain', 'Muscle strain: grades, quadriceps, adductor, hamstring', 'Grade I to III, MRI, rehab phases, proximal hamstring avulsion', 'sports-strain-guide']
    ]),
    cat('sports-tendon', 'Tendon', [
      ['sports-t-tendinopathy', 'Tendinopathy: what it is and how it fails', 'Tendinosis not tendinitis, hypovascular sites, rupture', 'sports-tendinopathy-guide'],
      ['sports-t-patellar', 'Patellar tendinopathy (jumper’s knee)', 'Blazina stages, 3-month loading plan, which scan', 'sports-patellar-tendinopathy-guide'],
      ['sports-t-achilles', 'Achilles tendinopathy: insertional and mid-portion', 'Which site, eccentric loading, which operation', 'sports-achilles-tendinopathy-guide'],
      ['sports-t-achilles-rupture', 'Achilles tendon rupture', 'Thompson test, operate or not, week-by-week protocol', 'sports-achilles-rupture-guide'],
      ['sports-t-epicondylitis', 'Tennis and golfer’s elbow', 'Tests, other causes, loading, steroid and surgery', 'sports-epicondylitis-guide']
    ]),
    cat('sports-ligament', 'Ligament', [
      ['sports-t-ligament', 'Ligament sprain: strain, rupture, avulsion', 'Healing, what to protect, what to move', 'sports-ligament-guide'],
      ['sports-t-ankle', 'Ankle sprain: lateral, high ankle, medial', 'Drawer and tilt, grades, brace, syndesmosis', 'sports-ankle-sprain-guide']
    ]),
    cat('sports-bone', 'Bone stress', [
      ['sports-t-bonestress', 'Stress fracture: stress reaction to fracture, low and high risk sites', 'Compression or tension side, MRI, who needs surgery', 'sports-bone-stress-guide']
    ])
  ] },
  { id: 'sports-assess', group: 'sports', no: '02', title: 'Region Assessment and Imaging', icon: 'Search', categories: [
    cat('sports-assess-regions', 'Which scan and region guides', [
      ['sports-t-scan', 'Which scan when: X-ray, ultrasound, CT, bone scan, MRI', 'Strengths and limits of each test, hidden fractures, radiation', 'sports-scan-when-guide'],
      ['sports-t-hip-groin', 'Hip and groin pain in the athlete', 'Where it hurts, log roll, impingement tests, X-ray views, MR arthrogram', 'sports-hip-groin-guide'],
      ['sports-t-foot-ankle', 'Foot and ankle: examine and image', 'Swelling site, heel rise, standing films, MRI by tendon and ligament', 'sports-foot-ankle-assess-guide']
    ])
  ] },
  { id: 'sports-rtp', group: 'sports', no: '03', title: 'Return to Play and Rehab', icon: 'Trophy', categories: [
    cat('sports-rtp-principles', 'Principles', [
      ['sports-t-rtp', 'Return to play: the three-step decision model', 'Health status, sport risk, decision modifiers', 'sports-rtp-model-guide'],
      ['sports-t-rehab-principles', 'Rehab principles: four phases, AIR, protecting cartilage', 'Phases and goals, muscle inhibition, stiffness, kinetic chain', 'sports-rehab-principles-guide']
    ]),
    cat('sports-rtp-joints', 'Joint-wise rehab and criteria', [
      ['sports-t-rehab-knee', 'Knee rehab: ACL, meniscus, MCL, PCL, patellofemoral', 'What each needs and the return criteria DeLee prints', 'sports-rehab-knee-guide'],
      ['sports-t-rehab-shoulder', 'Shoulder and elbow rehab: protected ranges after repair', 'Cuff, SLAP, anterior and posterior repair, elbow brace', 'sports-rehab-shoulder-elbow-guide'],
      ['sports-t-rehab-ankle', 'Ankle rehab after sprain', 'Evertors, calf, single leg, balance and perturbation', 'sports-rehab-ankle-guide']
    ])
  ] },
  { id: 'sports-inject', group: 'sports', no: '04', title: 'Injections and Medicines', icon: 'Shield', categories: [
    cat('sports-inject-choose', 'Choose and evidence', [
      ['sports-t-inject', 'Injections: which one, and when', 'Steroid, PRP, anaesthetic by site; where steroid is risky', 'sports-inject-choose-guide'],
      ['sports-t-prp', 'PRP and stem cells: evidence by condition', 'Tennis elbow, tendons, cuff, ACL, cartilage, muscle', 'sports-prp-biologics-guide'],
      ['sports-t-nsaid', 'NSAIDs and medicines in athletes', 'Benefits, risks, ketorolac, asthma drugs, banned list', 'sports-nsaid-medicines-guide']
    ])
  ] },
  { id: 'sports-onfield', group: 'sports', no: '05', title: 'Concussion and On-Field Emergencies', icon: 'Siren', categories: [
    cat('sports-onfield-recognise', 'Recognise and act', [
      ['sports-t-concussion', 'Concussion on the sideline', 'Red flags, symptom and memory check, no same-day return', 'sports-concussion-sideline-guide'],
      ['sports-t-concussion-rtp', 'Concussion: graduated return and slow recovery', 'Six steps, 24 hours each, school first, when to stop', 'sports-concussion-rtp-guide'],
      ['sports-t-cspine', 'On-field cervical spine injury', 'Plan, log-roll, face mask and helmet, NEXUS, return criteria', 'sports-cspine-onfield-guide'],
      ['sports-t-stinger', 'Stingers and burners', 'Grades, imaging, EMG, Torg ratio, return', 'sports-stinger-guide'],
      ['sports-t-heat', 'Exertional heat illness', 'Exhaustion, heat stroke, low sodium, rhabdomyolysis', 'sports-heat-illness-guide']
    ])
  ] },
  { id: 'sports-scores', group: 'sports', no: '06', title: 'Key Scores and Tests', icon: 'Medal', categories: [
    cat('sports-scores-knee', 'Knee scores and change', [
      ['sports-t-knee-scores', 'Knee scores: Lysholm, Tegner, IKDC, KOOS and more', 'Which one, and when; full Lysholm and Tegner tables; MCID and MDC', 'sports-knee-scores-guide']
    ])
  ] },
  { id: 'rehab-foundations', group: 'rehab', no: '01', title: 'Foundations of Rehabilitation', icon: 'Accessibility', categories: [
    cat('rehab-principles', 'Principles, phases and orders', [
      ['rehab-t-phases', 'Phases of rehabilitation: acute to return to activity', 'Four phases, the goals of each, and the rule for joint function', 'rehab-phases-guide'],
      ['rehab-t-principles', 'Principles: muscle inhibition, stiffness, cartilage, kinetic chain', 'Why the quadriceps shuts down, how a stiff joint forms, what to protect', 'rehab-principles-guide'],
      ['rehab-t-orders', 'Writing the rehab order: motion and weight bearing', 'Active, assisted, passive; non, toe-touch, partial, full; arc and brace', 'rehab-orders-guide'],
      ['rehab-t-modalities', 'Ice, electrical stimulation, ultrasound, laser: what each does', 'Cryotherapy, TENS, muscle stimulation, iontophoresis, laser, ultrasound', 'rehab-modalities-guide']
    ]),
    cat('rehab-gait', 'Gait, aids and assessment', [
      ['rehab-t-gait', 'Gait: normal cycle, limps and what causes them', 'Stance and swing, antalgic, lurch, drop foot, steppage', 'rehab-gait-guide'],
      ['rehab-t-power', 'Muscle power grading and the rehab visit', 'Grade 0 to 5, how to test, what to record each visit', 'rehab-assess-guide'],
      ['rehab-t-rom', 'Normal range of motion', 'Shoulder to ankle, as printed in Hoppenfeld', 'rehab-rom-guide']
    ])
  ] },
  { id: 'rehab-exercises', group: 'rehab', no: '02', title: 'Exercise Library', icon: 'Dumbbell', categories: [
    cat('rehab-ex-upper', 'Upper limb', [
      ['rehab-t-ex-shoulder', 'Shoulder exercises by purpose', 'Dumbbell routines, cuff, scapular retraction and protraction, dynamic training', 'rehab-ex-shoulder-guide'],
      ['rehab-t-ex-elbow', 'Elbow, forearm and wrist exercises', 'Flexors, extensors, forearm rotation, wrist, rhythmic stabilisation', 'rehab-ex-elbow-guide']
    ]),
    cat('rehab-ex-lower', 'Lower limb', [
      ['rehab-t-ex-knee', 'Knee exercises by purpose', 'Activation, squats, single-leg, hamstring and glute, balance', 'rehab-ex-knee-guide'],
      ['rehab-t-ex-ankle', 'Ankle exercises by purpose', 'Band and cuff, calf, single-leg, balance and perturbation', 'rehab-ex-ankle-guide'],
      ['rehab-t-ex-hip', 'Hip abductor exercises by level', 'Isometric and side-lying, side-step and step-up, single-leg and lunge', 'rehab-ex-hip-guide'],
      ['rehab-t-ex-foot', 'Foot and heel exercises', 'Calf and plantar fascia stretches with hold times, eccentric calf raises', 'rehab-ex-foot-guide']
    ]),
    cat('rehab-ex-spine', 'Spine', [
      ['rehab-t-ex-back', 'Back exercises: chronic low back pain', 'Stabilisation, motor control, stretching, strengthening; weeks and sessions', 'rehab-ex-back-guide'],
      ['rehab-t-ex-neck', 'Neck exercises: what to prescribe', 'Range of motion, chin tuck, strengthening, scapular work, doses', 'rehab-ex-neck-guide']
    ])
  ] },
  { id: 'rehab-by-region', group: 'rehab', no: '03', title: 'Rehab by Region and Pathology', icon: 'Stethoscope', categories: [
    cat('rehab-path-upper', 'Upper limb', [
      ['rehab-t-path-cuff', 'Rotator cuff repair', 'Passive first, week 6 motion, month 4 strength', 'rehab-path-cuff-guide'],
      ['rehab-t-path-slap', 'SLAP repair', 'No biceps, under 90 degrees, week 8 and 12 goals', 'rehab-path-slap-guide'],
      ['rehab-t-path-bankart', 'Anterior stabilisation (Bankart)', 'External rotation limits by week', 'rehab-path-bankart-guide'],
      ['rehab-t-path-posterior', 'Posterior stabilisation', 'No internal rotation or adduction for 6 weeks', 'rehab-path-posterior-guide'],
      ['rehab-t-path-nonop', 'Non-operative shoulder', 'Start at the intermediate phase', 'rehab-path-shoulder-nonop-guide'],
      ['rehab-t-path-ucl', 'UCL reconstruction (elbow)', 'Extension first, brace 30 to 100, no external rotation', 'rehab-path-ucl-guide'],
      ['rehab-t-hand-wrist', 'Hand and wrist rehabilitation', 'Position of safety, splints, fracture weeks, flexor tendon protocol', 'rehab-hand-wrist-guide'],
      ['rehab-t-extensor', 'Extensor tendon repair: splint and motion plan', 'Static, early active and relative motion, zones V and VI', 'rehab-extensor-tendon-guide'],
      ['rehab-t-cts', 'Carpal tunnel: advice before and after release', 'No wrist splint, finger movement, wound, return to work', 'rehab-carpal-tunnel-guide'],
      ['rehab-t-crps', 'CRPS: spot it and act early', 'Budapest criteria, early therapy, mirror therapy, when to refer', 'rehab-crps-guide']
    ]),
    cat('rehab-path-lower', 'Lower limb', [
      ['rehab-t-path-acl', 'ACL reconstruction', 'Extension, early load, strength and control', 'rehab-path-acl-guide'],
      ['rehab-t-path-pcl', 'PCL reconstruction', 'Locked brace, quadriceps, 0 to 60 degrees', 'rehab-path-pcl-guide'],
      ['rehab-t-path-pfps', 'Patellofemoral pain', 'Hip, trunk and quadriceps together', 'rehab-path-patellofemoral-guide'],
      ['rehab-t-path-ankle', 'Lateral ankle sprain', 'Early motion, balance, peroneals', 'rehab-path-ankle-sprain-guide']
    ]),
    cat('rehab-path-spine', 'Spine', [
      ['rehab-t-spine-disc', 'Lumbar discectomy and decompression', 'Walk now, 2 to 6 week limits, no corset', 'rehab-spine-discectomy-guide'],
      ['rehab-t-spine-fusion', 'Spinal fusion and disc replacement', '12 weeks for fusion; neck rehab from 4 to 6 weeks', 'rehab-spine-fusion-guide']
    ]),
    cat('rehab-path-hip', 'Hip', [
      ['rehab-t-hip-arthro', 'Hip arthroscopy (FAI, labral repair)', 'Brace 2 weeks, gluteus medius, jog at week 12', 'rehab-hip-arthroscopy-guide'],
      ['rehab-t-hip-tha', 'Total hip replacement', 'Phases, exit criteria and the precautions evidence', 'rehab-hip-tha-guide']
    ]),
    cat('rehab-path-fracture', 'Fractures', [
      ['rehab-t-fx-clavicle', 'Clavicle fracture: what to advise', 'Sling for comfort, early movement', 'rehab-fx-clavicle-guide'],
      ['rehab-t-fx-prox-humerus', 'Proximal humerus fracture: what to advise', 'Pendular day 1, active at week 6', 'rehab-fx-prox-humerus-guide'],
      ['rehab-t-fx-distal-radius', 'Distal radius fracture: what to advise', 'Cast care, free fingers, week-1 review', 'rehab-fx-distal-radius-guide'],
      ['rehab-t-fx-hip', 'Hip fracture: what to advise', 'Full weight-bearing after most operations', 'rehab-fx-hip-guide'],
      ['rehab-t-fx-femoral-shaft', 'Femoral shaft fracture: what to advise', 'Load by pattern, physiotherapy from 2 weeks', 'rehab-fx-femoral-shaft-guide'],
      ['rehab-t-fx-tibial-plateau', 'Tibial plateau fracture: what to advise', 'Hinged brace, non-weight-bearing', 'rehab-fx-tibial-plateau-guide'],
      ['rehab-t-fx-tibial-shaft', 'Tibial shaft fracture: what to advise', 'Nail or plate, cast plan', 'rehab-fx-tibial-shaft-guide'],
      ['rehab-t-fx-ankle', 'Ankle fracture: what to advise', 'Boot or non-weight-bearing by fixation', 'rehab-fx-ankle-guide'],
      ['rehab-t-fx-arm-shaft', 'Humeral shaft and forearm shaft fractures: what to advise', 'Brace, nerve check, free movement, lifting limit', 'rehab-fx-arm-shaft-guide'],
      ['rehab-t-fx-pelvis-spine', 'Pelvis, acetabulum and spine fractures: what to advise', 'Protected weight-bearing, clot prevention, trunk control', 'rehab-fx-pelvis-spine-guide']
    ])
  ] },
  { id: 'rehab-aids', group: 'rehab', no: '04', title: 'Aids and Bedridden Care', icon: 'Stethoscope', categories: [
    cat('rehab-aids-walk', 'Walking aids and wheelchairs', [
      ['rehab-t-aids-choose', 'Choosing an aid', 'Cane, crutch, walker, rollator, wheelchair', 'rehab-aids-choose-guide'],
      ['rehab-t-aids-size', 'Setting the height', 'Wrist crease, armpit and olecranon rules', 'rehab-aids-size-guide'],
      ['rehab-t-crutch-stairs', 'Crutch walking and stairs', 'Gait for each weight-bearing order, up with the good, down with the bad', 'rehab-crutch-stairs-guide']
    ]),
    cat('rehab-aids-bed', 'Bed care and pressure injury', [
      ['rehab-t-bedridden', 'Caring for a bedridden patient', 'Turning, mattress, skin checks, when to refer', 'rehab-bedridden-guide']
    ])
  ] },
  { id: 'rehab-amputation', group: 'rehab', no: '05', title: 'Amputation and Prosthesis', icon: 'Bone', categories: [
    cat('rehab-amputation-core', 'Amputation and the stump', [
      ['rehab-t-amputation-level', 'Amputation: level, flaps and stump closure', 'Three Ds, blood-flow checks, level, steps of a clean stump', 'rehab-amputation-level-guide'],
      ['rehab-t-amputation-care', 'After amputation: stump care, prosthesis, phantom pain', 'Dressing, early prosthesis, pain, complications', 'rehab-amputation-care-guide']
    ])
  ] },
  { id: 'mbd-bone', group: 'metabolic', no: '01', title: 'Bone Biology and Investigation', icon: 'Bone', categories: [
    cat('mbd-bone-basics', 'Regulation and tests', [
      ['mbd-t-calcium', 'Calcium, phosphate, PTH and vitamin D', 'How bone is regulated; low calcium and its first treatment', 'mbd-calcium-vitd-guide'],
      ['mbd-t-tests', 'Bone tests: what to order and what it shows', 'Bloods, urine, X-ray, bone markers, biopsy', 'mbd-bone-tests-guide'],
      ['mbd-t-dxa', 'DXA: T-score, Z-score and who to scan', 'WHO bands, indications, what DXA cannot tell', 'mbd-dxa-guide']
    ])
  ] },
  { id: 'mbd-osteoporosis', group: 'metabolic', no: '02', title: 'Osteoporosis and Fragility Fracture', icon: 'Bone', categories: [
    cat('mbd-op-core', 'Osteoporosis', [
      ['mbd-t-op-risk', 'Osteoporosis: risk factors, causes and fracture risk', 'Bone loss, Box 7.1 risk factors, secondary causes, men, steroids', 'mbd-op-risk-guide'],
      ['mbd-t-op-treat', 'Osteoporosis: drugs, duration and side effects', 'Bisphosphonates, denosumab, teriparatide, raloxifene, strontium', 'mbd-op-treatment-guide'],
      ['mbd-t-vertebral', 'Osteoporotic vertebral fracture', 'Grade by height loss, pain care, augmentation', 'mbd-vertebral-fracture-guide']
    ])
  ] },
  { id: 'mbd-joint', group: 'metabolic', no: '03', title: 'Inflammatory and Crystal Joint Disease', icon: 'Bone', categories: [
    cat('mbd-joint-core', 'Hot joint, gout and rheumatoid arthritis', [
      ['mbd-t-hot-joint', 'The hot swollen joint: septic, crystal or inflammatory', 'Gout versus sepsis, aspirate, mimics', 'mbd-hot-joint-guide'],
      ['mbd-t-gout', 'Gout', 'Attack, tophi, urate targets, drug choices, surgery', 'mbd-gout-guide'],
      ['mbd-t-cppd', 'Pseudogout (CPPD) and calcium phosphate disease', 'Chondrocalcinosis, acute CPP, calcific shoulder, Milwaukee shoulder', 'mbd-cppd-bcp-guide'],
      ['mbd-t-ra', 'Rheumatoid arthritis: recognise, assess and plan', 'Signs, tests, 2010 criteria, CDAI, drugs, surgery, complications', 'mbd-ra-guide'],
      ['mbd-t-ra-neck', 'Rheumatoid neck: atlantoaxial subluxation and basilar invagination', 'Ranawat, Redlund-Johnell, Clark, McGregor; when to image', 'mbd-ra-neck-guide'],
      ['mbd-t-periop-drugs', 'Antirheumatic drugs around joint replacement', 'Continue, hold and restart; steroid rule; ACR/AAHKS 2022', 'mbd-periop-drugs-guide']
    ])
  ] },
  { id: 'mbd-mineral', group: 'metabolic', no: '04', title: 'Rickets, Hypercalcaemia and Bone Disease', icon: 'Bone', categories: [
    cat('mbd-mineral-core', 'Mineral and bone disorders', [
      ['mbd-t-rickets', 'Rickets and osteomalacia', 'Looser zones, osteomalacia vs osteoporosis, hypophosphataemic forms', 'mbd-rickets-osteomalacia-guide'],
      ['mbd-t-hypercalc', 'High calcium and hyperparathyroidism', 'Cause path, phalangeal erosions, hungry bone', 'mbd-hypercalcaemia-hpt-guide'],
      ['mbd-t-ckd', 'Kidney disease and bone (CKD-MBD)', 'Three bone patterns, DXA limits, drugs when kidney is poor', 'mbd-ckd-mbd-guide'],
      ['mbd-t-paget', 'Paget disease of bone', 'Stages, X-ray, ALP, fractures, sarcoma, surgery', 'mbd-paget-guide']
    ])
  ] },
  { id: 'mbd-spa', group: 'metabolic', no: '05', title: 'Spondyloarthritis, Juvenile and Connective Tissue Disease', icon: 'Bone', categories: [
    cat('mbd-spa-core', 'Spondyloarthritis and psoriatic arthritis', [
      ['mbd-t-spa', 'Ankylosing spondylitis and axial spondyloarthritis', 'Inflammatory back pain, wall test, X-ray, ASAS and New York criteria, fracture, osteotomy', 'mbd-spondyloarthritis-guide'],
      ['mbd-t-psa', 'Psoriatic, reactive and bowel-related arthritis', 'CASPAR, mutilans, hot joint after infection, Crohn hip and psoas', 'mbd-psoriatic-reactive-guide']
    ]),
    cat('mbd-jia-core', 'Juvenile arthritis and lupus', [
      ['mbd-t-jia', 'Juvenile arthritis and lupus', 'Four JIA types, eyes, airway, splints and surgery; SLE and avascular necrosis', 'mbd-jia-ctd-guide']
    ])
  ] },
  { id: 'inf-found', group: 'infection', no: '01', title: 'Foundations', icon: 'Bug', categories: [
    cat('inf-found-core', 'Principles and sampling', [
      ['inf-t-principles', 'How bone and joint infection starts and the six steps of treatment', 'Routes, host, biofilm, pus, dead bone, cover', 'inf-principles-guide'],
      ['inf-t-sampling', 'Before the first antibiotic: samples, markers, organisms', 'Aspirate, cultures, CRP and ESR, synovial counts, organism by situation', 'inf-sampling-guide'],
      ['inf-t-organisms', 'Which organism: clue, habit and drug class', 'Staphylococci, streptococci, enterococci, Gram-negatives, anaerobes, fungi', 'inf-organisms-guide'],
      ['inf-t-errors', 'Common errors in bone and joint infection', 'Swabs, rifampicin, culture time, prolonged courses, no surgery', 'inf-errors-guide']
    ])
  ] },
  { id: 'inf-abx', group: 'infection', no: '02', title: 'Antibiotics and Local Delivery', icon: 'Bug', categories: [
    cat('inf-abx-core', 'Systemic and local', [
      ['inf-t-antibiotics', 'Antibiotics for bone and joint infection: reach, biofilm, rifampin rules', 'MIC, three patterns, bone and abscess penetration, classes, side effects (no doses)', 'inf-antibiotics-guide'],
      ['inf-t-local', 'Local antibiotic delivery: cement, beads and spacers', 'Low and high dose, release, drugs, mixing, kidney safety', 'inf-local-antibiotics-guide']
    ])
  ] },
  { id: 'inf-children', group: 'infection', no: '03', title: 'Children', icon: 'Bug', categories: [
    cat('inf-children-core', 'Bone and joint infection in children', [
      ['inf-t-paeds-sa', 'Septic arthritis in children: the hip is an emergency', 'Septic hip against transient synovitis, washout, follow-up', 'inf-paeds-sa-guide']
    ])
  ] },
  { id: 'inf-adult-sa', group: 'infection', no: '04', title: 'Septic Arthritis in Adults', icon: 'Bug', categories: [
    cat('inf-adult-sa-core', 'Native joint', [
      ['inf-t-adult-sa', 'Septic arthritis in adults and gonococcal arthritis', 'Aspirate, crystals and mimics, drainage, antibiotics', 'inf-adult-sa-guide']
    ])
  ] },
  { id: 'inf-om', group: 'infection', no: '05', title: 'Osteomyelitis', icon: 'Bug', categories: [
    cat('inf-om-core', 'Acute, subacute and chronic', [
      ['inf-t-aho', 'Acute osteomyelitis in children and adults', 'Why the metaphysis, imaging timeline, antibiotics by group, when to drain', 'inf-aho-guide'],
      ['inf-t-subacute', 'Subacute osteomyelitis and Brodie abscess', 'Cavity, tumour mimics, biopsy and culture', 'inf-subacute-guide'],
      ['inf-t-chronic', 'Chronic osteomyelitis: dead bone, staging and surgery', 'Cierny staging, debridement, dead space, cover', 'inf-chronic-om-guide']
    ])
  ] },
  { id: 'inf-spine', group: 'infection', no: '06', title: 'Spine Infection', icon: 'Bug', categories: [
    cat('inf-spine-core', 'Pyogenic spine', [
      ['inf-t-spine-pyo', 'Spondylodiscitis and epidural abscess: diagnose early, biopsy, decide on surgery', 'Markers, MRI against TB and tumour, antibiotics, brace or operation', 'inf-spine-pyogenic-guide']
    ])
  ] },
  { id: 'inf-tb', group: 'infection', no: '07', title: 'TB of Bone and Joint', icon: 'Bug', categories: [
    cat('inf-tb-core', 'Joint tuberculosis', [
      ['inf-t-tb-joint', 'Tuberculosis of bone and joint: recognise, prove and treat', 'Picture, biopsy, national regimen, follow-up', 'inf-tb-joint-guide']
    ]),
    cat('inf-tb-spine-core', 'Spinal tuberculosis', [
      ['inf-t-tb-spine', 'Spinal TB (Pott disease): classify, treat, decide on surgery', 'Tuli, Kumar, Mehta-Bhojraj, GATA, spine-at-risk, middle-path regimen', 'inf-spine-tb-guide']
    ]),
    cat('inf-tb-dx-core', 'Proof and drug resistance', [
      ['inf-t-tb-dx', 'Proving skeletal TB: which test, and drug-resistant TB terms', 'Smear, culture, Xpert, PCR, histology, MDR and XDR', 'inf-tb-diagnosis-guide']
    ])
  ] },
  { id: 'inf-special', group: 'infection', no: '08', title: 'Soft Tissue and Special Infections', icon: 'Bug', categories: [
    cat('inf-special-emerg', 'Emergencies', [
      ['inf-t-nf', 'Necrotising fasciitis: recognise early, debride wide', 'Signs, LRINEC, organisms, finger test, daily debridement', 'inf-nf-guide'],
      ['inf-t-soft', 'Skin and soft tissue infection: which needs surgery', 'Abscess, erysipelas, cellulitis, septic bursitis sorted by urgency', 'inf-soft-tissue-guide']
    ]),
    cat('inf-special-wounds', 'Diabetic foot and wounds', [
      ['inf-t-diab', 'Diabetic foot: ulcer, infection or Charcot', 'Wagner and A/B, probe to bone, biopsy, total contact cast', 'inf-diabetic-foot-guide'],
      ['inf-t-wounds', 'Open wounds: debride, close by day 7, vacuum rules', 'Algorithm, lavage, negative-pressure therapy', 'inf-open-wounds-guide']
    ]),
    cat('inf-special-hosts', 'Special hosts and sites', [
      ['inf-t-special-hosts', 'Newborn, sickle cell, pyomyositis and foot puncture', 'Infarct against infection, muscle abscess against septic hip, Pseudomonas', 'inf-special-hosts-guide']
    ]),
    cat('inf-special-rare', 'Rare and look-alike conditions', [
      ['inf-t-sterile', 'CRMO, SAPHO, Garré and Caffey: bone inflammation without infection', 'Culture-negative multifocal lesions', 'inf-sterile-osteitis-guide'],
      ['inf-t-rare', 'Brucella, actinomyces, mycetoma, syphilis, yaws, leprosy', 'The clue for each rare infection', 'inf-rare-guide']
    ])
  ] },
  { id: 'inf-prevent', group: 'infection', no: '09', title: 'Prevention and Map', icon: 'Bug', categories: [
    cat('inf-prevent-pointers', 'Prevention and pointers', [
      ['inf-t-ssi', 'Surgical site infection: prevention and risk factors', 'Glucose, smoking, carriage, rheumatology drugs, skin preparation', 'inf-ssi-prevention-guide'],
      ['inf-t-prophylaxis', 'Antibiotic prophylaxis and operating measures', 'Timing, drugs, tourniquet, when not to give, dental question', 'inf-prophylaxis-guide'],
      ['inf-t-hub', 'Which infection page, for which question', 'Where PJI, fracture-related and diabetic foot infection live', 'inf-hub-guide']
    ])
  ] },
  { id: 'rad-found', group: 'radiology', no: '01', title: 'Foundations of Imaging', icon: 'ScanLine', categories: [
    cat('rad-found-core', 'Which test and how it works', [
      ['rad-t-choose', 'Which test for which question', 'X-ray, ultrasound, CT, MRI, bone scan: strengths, limits, first choice', 'rad-choose-test-guide'],
      ['rad-t-xray', 'The plain film: views, stress views, weight-bearing, dose', 'Two views, avulsions, fat pads, stress and loaded films', 'rad-xray-views-guide'],
      ['rad-t-ct', 'CT, dual-energy CT and metal artefact', 'Fracture and implant CT, gout, artefact reduction', 'rad-ct-guide'],
      ['rad-t-mri-seq', 'MRI sequences in plain words', 'T1 or T2, STIR, gadolinium, gradient echo, metal', 'rad-mri-sequences-guide'],
      ['rad-t-mri-routine', 'Reading any MRI in five steps', 'A fixed routine, plane by plane', 'rad-mri-routine-guide'],
      ['rad-t-nuc', 'Bone scan, SPECT-CT and arthrography', 'What function and joint-link tests add', 'rad-bone-scan-arthro-guide']
    ])
  ] },
  { id: 'rad-system', group: 'radiology', no: '02', title: 'Systematic Approach', icon: 'ScanLine', categories: [
    cat('rad-sys-core', 'Reading and describing a film', [
      ['rad-t-present', 'Looking at and presenting any film: rule of twos and ABCS', 'A fixed order, and where the other routines are', 'rad-present-film-guide']
    ])
  ] },
  { id: 'rad-spine', group: 'radiology', no: '03', title: 'Spine Imaging', icon: 'ScanLine', categories: [
    cat('rad-spine-core', 'Cervical and thoracolumbar', [
      ['rad-t-craniocervical', 'Craniocervical junction on X-ray', 'Basilar invagination lines, atlanto-occipital dissociation, atlantoaxial interval', 'rad-craniocervical-guide'],
      ['rad-t-cspine-film', 'The lateral C-spine film in injury', 'Pseudosubluxation, Swischuk line, translation, odontoid displacement, soft tissue', 'rad-cspine-film-guide'],
      ['rad-t-lumbar', 'Thoracolumbar films: Cobb angle and slip grade', 'Scoliosis measurement, Meyerding percentage, standing films', 'rad-lumbar-spine-guide']
    ])
  ] },
  { id: 'rad-shoulder-elbow', group: 'radiology', no: '04', title: 'Shoulder and Elbow Imaging', icon: 'ScanLine', categories: [
    cat('rad-shoulder-elbow-core', 'Films, CT and lines', [
      ['rad-t-shoulder-measures', 'Shoulder measures: critical angle, acromial index, version, bone loss', 'True AP and CT numbers linked to cuff tear, arthritis and instability', 'rad-shoulder-measures-guide'],
      ['rad-t-elbow-lines', 'The elbow film: lines, Baumann angle, effusion', 'Radiocapitellar and anterior humeral lines, reduction of supracondylar fracture', 'rad-elbow-lines-guide']
    ])
  ] },
  { id: 'rad-wrist', group: 'radiology', no: '05', title: 'Wrist and Hand Imaging', icon: 'ScanLine', categories: [
    cat('rad-wrist-core', 'Wrist films and measures', [
      ['rad-t-wrist-measures', 'Wrist films: carpal angles, gap, radius, ulnar variance', 'Scapholunate gap and angle, DISI and VISI, inclination, length, tilt', 'rad-wrist-measures-guide']
    ])
  ] },
  { id: 'rad-hip', group: 'radiology', no: '06', title: 'Pelvis and Hip Imaging', icon: 'ScanLine', categories: [
    cat('rad-hip-core', 'Child hip and adult hip', [
      ['rad-t-child-hip', 'The child’s hip: lines, acetabular index, Graf, migration', 'Hilgenreiner and Perkin, ultrasound alpha angle, Reimers percentage', 'rad-child-hip-guide'],
      ['rad-t-adult-hip', 'The adult hip film: centre-edge, Tönnis, neck-shaft, leg length', 'Socket cover and leg length on one level AP pelvis', 'rad-adult-hip-guide'],
      ['rad-t-sufe', 'The limping adolescent hip: Klein’s line, Southwick angle', 'Slipped epiphysis, neck-shaft angle, Perthes distance', 'rad-sufe-guide']
    ])
  ] },
  { id: 'rad-knee', group: 'radiology', no: '07', title: 'Knee Imaging', icon: 'ScanLine', categories: [
    cat('rad-knee-core', 'Knee film and measures', [
      ['rad-t-knee-xray', 'The knee film: alignment, tibial slope, patellar height', 'Long-leg angles, slope and patella ratios with the printed limits', 'rad-knee-xray-guide']
    ])
  ] },
  { id: 'rad-tumour', group: 'radiology', no: '10', title: 'Tumour, Infection and Metabolic Imaging', icon: 'ScanLine', categories: [
    cat('rad-bone-core', 'Bone lesions', [
      ['rad-t-bone-lesion', 'Reading a bone lesion: age, margin, periosteal reaction, matrix', 'Aggressive against slow lesions, cartilage cap, fracture risk', 'rad-bone-lesion-guide']
    ]),
    cat('rad-inf-core', 'Infection', [
      ['rad-t-osteomyelitis', 'Imaging osteomyelitis: what each test shows and when', 'Child, chronic bone infection, diabetic foot against neuropathic joint', 'rad-osteomyelitis-guide'],
      ['rad-t-septic-spine', 'Septic joint, infected spine, infected implant', 'Spondylodiscitis, TB against pyogenic, leucocyte scan', 'rad-septic-spine-guide']
    ]),
    cat('rad-arth-core', 'Arthritis and joint disease', [
      ['rad-t-arthritis', 'Reading an arthritic joint: OA, rheumatoid, seronegative, gout', 'Seven-point routine and the erosion that tells the disease', 'rad-arthritis-film-guide']
    ])
  ] },
  { id: 'rad-children', group: 'radiology', no: '09', title: 'Children’s Imaging', icon: 'ScanLine', categories: [
    cat('rad-ch-core', 'Fractures and growth plate', [
      ['rad-t-child-fracture', 'The child’s injury film: growth plate and suspected abuse', 'Incomplete fractures, Salter-Harris, metaphyseal lesions, normal mimics', 'rad-child-fracture-guide']
    ]),
    cat('rad-ch-foot', 'Foot', [
      ['rad-t-child-foot', 'The child’s foot film: clubfoot, flatfoot, metatarsus adductus', 'Two lines, Table 15.1 values and the checker', 'rad-child-foot-guide']
    ])
  ] },
  { id: 'rad-implants', group: 'radiology', no: '11', title: 'Implants and Artefacts', icon: 'ScanLine', categories: [
    cat('rad-imp-core', 'The painful implant', [
      ['rad-t-painful-implant', 'The painful implant: which image, in what order', 'Serial films, aspirate, metal-safe MRI and CT, leucocyte scan', 'rad-painful-implant-guide']
    ])
  ] },
  { id: 'rad-tools', group: 'radiology', no: '13', title: 'Tools Library', icon: 'ScanLine', categories: [
    cat('rad-tools-core', 'Measuring tools', [
      ['rad-t-tools', 'Which measuring tool for which film', 'Every imaging tool in one list, by region', 'rad-tools-guide']
    ])
  ] },
  { id: 'rad-intraop', group: 'radiology', no: '12', title: 'Intra-operative Imaging and Safety', icon: 'ScanLine', categories: [
    cat('rad-intraop-core', 'C-arm and radiation', [
      ['rad-t-carm', 'The C-arm: parts, brightness control, movements', 'Centring, accuracy of fluoroscopy and the levers you call out', 'rad-carm-guide'],
      ['rad-t-radiation', 'Radiation safety in the operating room', 'Printed doses, limits, distance, shielding', 'rad-radiation-safety-guide']
    ]),
    cat('rad-fluoro-core', 'Fluoroscopic views by region', [
      ['rad-t-pelvis-fluoro', 'Pelvis and sacrum: AP, inlet, outlet, lateral, rollover', 'True-view landmarks and the S1 safe zone', 'rad-pelvis-fluoro-guide'],
      ['rad-t-hip-fluoro', 'Hip and proximal femur: AP, standard and rollover lateral', 'Screw inside the head on every view; positions and trade-offs', 'rad-hip-fluoro-guide'],
      ['rad-t-plateau-fluoro', 'Tibial plateau: AP, 10° caudal tilt, modified laterals', 'Profile the medial or lateral plateau; keep the beam clear', 'rad-plateau-fluoro-guide'],
      ['rad-t-calcaneus-fluoro', 'Calcaneus: lateral, Harris axial, AP and Broden views', 'What each view shows and how to set up', 'rad-calcaneus-fluoro-guide']
    ])
  ] },
  { id: 'rad-foot', group: 'radiology', no: '08', title: 'Foot and Ankle Imaging', icon: 'ScanLine', categories: [
    cat('rad-foot-core', 'Ankle films and foot angles', [
      ['rad-t-ankle-lines', 'The ankle film: clear spaces, overlap, talocrural angle, stress', 'Syndesmosis, deltoid and lateral ligament numbers', 'rad-ankle-lines-guide'],
      ['rad-t-foot-angles', 'Foot angles: Boehler, pitch, hallux valgus, IMA, DMAA', 'Calcaneus, arch and forefoot angles in one place', 'rad-foot-angles-guide']
    ])
  ] }
  ,{ id: 'opd-common', group: 'opd', no: '01', title: 'OPD Common Conditions', icon: 'Stethoscope', categories: [
    cat('opd-spine', 'Back, leg and neck pain', [
      ['opd-t-back', 'Low back pain, sciatica and walking leg pain', 'Red flags, root, NICE do-nots, disc against stenosis', 'opd-back-leg-pain-guide'],
      ['opd-t-ces', 'Cauda equina syndrome: recognise, scan now, decompress', 'Five features, saddle and anal tone, emergency MRI, large central disc', 'opd-cauda-equina-guide'],
      ['opd-t-listhesis', 'Spondylolysis and spondylolisthesis: type, grade, rest or fuse', 'Wiltse type, Meyerding, slip angle, child against adult, when to fuse', 'opd-spondylolisthesis-guide'],
      ['opd-t-scoliosis', 'Scoliosis: postural or structural, Adams, Cobb, brace or fuse', 'Examine step by step, Risser, 20 to 30 degrees brace, over 50 surgery', 'opd-scoliosis-guide'],
      ['opd-t-neck', 'Neck and arm pain: radiculopathy or myelopathy', 'Root table, myelopathic hand, who needs decompression', 'opd-neck-arm-pain-guide']
    ]),
    cat('opd-shoulder', 'Shoulder', [
      ['opd-t-frozen', 'Frozen shoulder: say it settles, then choose', 'Phases, what else it can be, injection and physiotherapy, UK FROST', 'opd-frozen-shoulder-guide']
    ]),
    cat('opd-child', 'Children’s hip', [
      ['opd-t-childhip', 'The child’s hip: DDH, Perthes, SCFE, septic arthritis', 'Age tells the diagnosis, what cannot wait, traps', 'opd-child-hip-emergencies-guide']
    ])
  ] }
  ,{ id: 'onc-work', group: 'oncology', no: '01', title: 'Work-up and Staging', icon: 'Microscope', categories: [
    cat('onc-work-core', 'Diagnose, biopsy and stage', [
      ['onc-t-diagnose', 'Diagnosing a bone tumour: history, examination, work-up order', 'Red flags, tumour mimics, tests in order, sarcoma until proven otherwise', 'onc-diagnosing-guide'],
      ['onc-t-finder', 'Most likely diagnosis from the X-ray: age, site, appearance', 'Age band and part of the bone lead to a short list', 'onc-xray-finder-guide'],
      ['onc-t-biopsy', 'Biopsy of a bone tumour', 'Needle or open, the tract, what goes wrong', 'onc-biopsy-guide'],
      ['onc-t-staging', 'Staging and grading: Enneking, TNM, FNCLCC, margins', 'What each stage changes in the operation', 'onc-staging-guide']
    ])
  ] },
  { id: 'onc-benign', group: 'oncology', no: '02', title: 'Benign Bone Tumours', icon: 'Microscope', categories: [
    cat('onc-benign-core', 'Bone-forming, cartilage, cystic and fibrous', [
      ['onc-t-benign-a', 'Benign bone-forming and cartilage tumours', 'Osteoid osteoma, osteoblastoma, osteochondroma, enchondroma, chondroblastoma', 'onc-benign-forming-guide'],
      ['onc-t-benign-b', 'Cystic and fibrous lesions of bone', 'Non-ossifying fibroma, bone cysts, fibrous dysplasia, LCH', 'onc-benign-cystic-guide']
    ]),
    cat('onc-gct-core', 'Giant cell tumour', [
      ['onc-t-gct', 'Giant cell tumour of bone', 'Campanacci grade, curettage with adjuvant, denosumab, resection', 'onc-gct-guide']
    ])
  ] },
  { id: 'onc-malig', group: 'oncology', no: '03', title: 'Malignant Bone Tumours', icon: 'Microscope', categories: [
    cat('onc-malig-core', 'Primary and metastatic', [
      ['onc-t-osteosarcoma', 'Osteosarcoma: management step by step', 'Work-up, biopsy, chemotherapy, resection, response, follow-up', 'onc-osteosarcoma-guide'],
      ['onc-t-ewing', 'Ewing sarcoma: management step by step', 'Same order; radiotherapy as a local-control choice', 'onc-ewing-guide'],
      ['onc-t-chondro', 'Chondrosarcoma and chordoma', 'Grade decides; surgery is the treatment', 'onc-chondrosarcoma-chordoma-guide'],
      ['onc-t-marrow', 'Myeloma, lymphoma and plasmacytoma of bone', 'Recognise, test, who treats, what surgery is for', 'onc-myeloma-lymphoma-guide'],
      ['onc-t-mets', 'Metastatic bone disease and pathological fracture', 'Unknown primary, Mirels, fixation choice, spine, radiotherapy', 'onc-metastases-guide']
    ])
  ] },
  { id: 'onc-soft', group: 'oncology', no: '04', title: 'Soft Tissue Tumours and Treatment', icon: 'Microscope', categories: [
    cat('onc-soft-core', 'Sarcoma, salvage and follow-up', [
      ['onc-t-sts', 'Soft-tissue sarcoma and the unplanned excision', 'A lump to work up, MRI before biopsy, the “whoops” excision', 'onc-soft-tissue-guide'],
      ['onc-t-salvage', 'Limb salvage, reconstruction and amputation', 'Margins, reconstruction choices, when to amputate', 'onc-limb-salvage-guide'],
      ['onc-t-adjuvant', 'Chemotherapy, radiotherapy and follow-up basics', 'What the surgeon needs to know and when to refer', 'onc-adjuvant-followup-guide']
    ])
  ] }
  ,{ id: 'opd-approach', group: 'opd', no: '02', title: 'OPD Approach by Symptom', icon: 'Stethoscope', categories: [
    cat('opd-ap-lower', 'Lower limb pain', [
      ['opd-t-ap-knee', 'The painful knee: approach', 'Age, swelling, locking; which page next', 'opd-ap-knee-guide'],
      ['opd-t-ap-hip', 'Hip and groin pain: approach', 'C-sign, internal rotation, inside or outside the joint', 'opd-ap-hip-guide'],
      ['opd-t-ap-foot', 'Heel, foot and ankle pain: approach', 'Where it hurts names the structure', 'opd-ap-foot-guide']
    ]),
    cat('opd-ap-upper', 'Upper limb pain', [
      ['opd-t-ap-shoulder', 'The painful shoulder: approach', 'Six groups of shoulder pain and the page for each', 'opd-ap-shoulder-guide'],
      ['opd-t-ap-elbow', 'Elbow pain: approach', 'Outer, inner, back, front', 'opd-ap-elbow-guide'],
      ['opd-t-ap-wrist', 'Wrist and hand pain and numbness: approach', 'Corners of the wrist, CTS-6, trigger finger, de Quervain', 'opd-ap-wrist-hand-guide']
    ]),
    cat('opd-ap-general', 'Child, lump and many joints', [
      ['opd-t-ap-child', 'The child with a deformity or a limp: approach', 'Normal limits, Blount, when to review', 'opd-ap-child-guide'],
      ['opd-t-ap-lump', 'A lump or swelling: approach', 'Image first, biopsy rules, sarcoma until proved otherwise', 'opd-ap-lump-guide'],
      ['opd-t-ap-joints', 'Many painful joints: approach', 'Pattern of joints and the page for each disease', 'opd-ap-joints-guide']
    ]),
    cat('opd-ap-hand', 'Hand', [
      ['opd-t-dupuytren', 'Dupuytren’s contracture: stage, then choose', 'Needle, collagenase, fasciectomy, graft', 'opd-dupuytren-guide'],
      ['opd-t-hand-inf', 'Hand infections: what needs draining', 'Deep spaces, bites, herpetic whitlow, safe position', 'opd-hand-infection-guide']
    ])
  ] }
  ,{ id: 'drug-pain', group: 'drugs', no: '01', title: 'Pain Drugs', icon: 'Pill', categories: [
    cat('drug-nsaid', 'Paracetamol and NSAIDs', [
      ['drug-t-nsaid', 'Paracetamol and NSAIDs: one card each', 'Paracetamol, ibuprofen, diclofenac, naproxen, aceclofenac, etoricoxib, celecoxib, ketorolac, indomethacin', 'drug-nsaid-guide']
    ]),
    cat('drug-opioid', 'Opioids', [
      ['drug-t-opioid', 'Opioids: one card each', 'Tramadol, tapentadol, codeine, morphine, buprenorphine; ladder, equivalence, side effects', 'drug-opioid-guide']
    ]),
    cat('drug-neuro', 'Neuropathic and muscle drugs', [
      ['drug-t-neuro', 'Nerve-pain and muscle drugs: one card each', 'Gabapentin, pregabalin, amitriptyline, duloxetine, muscle relaxants', 'drug-neuro-muscle-guide']
    ])
  ] },
  { id: 'drug-local', group: 'drugs', no: '02', title: 'Topical and Injected', icon: 'Pill', categories: [
    cat('drug-topical', 'Topical gels, patches and sprays', [
      ['drug-t-topical', 'Topical drugs: one card each', 'Diclofenac gel, other NSAID gels, capsaicin, lidocaine, counter-irritants, cooling spray', 'drug-topical-guide']
    ]),
    cat('drug-inject', 'Injectable drugs', [
      ['drug-t-inject', 'Injected drugs: the drug side', 'Corticosteroid, hyaluronic acid, PRP, local anaesthetic; links to the technique pages', 'drug-injectable-guide']
    ])
  ] },
  { id: 'drug-bone', group: 'drugs', no: '03', title: 'Bone, Joint and Healing', icon: 'Pill', categories: [
    cat('drug-osteoporosis', 'Osteoporosis drugs', [
      ['drug-t-osteoporosis', 'Osteoporosis drugs: one card each', 'Calcium and vitamin D, bisphosphonates, denosumab, teriparatide, romosozumab, raloxifene, calcitonin', 'drug-osteoporosis-guide']
    ]),
    cat('drug-rheum', 'Rheumatology and gout drugs', [
      ['drug-t-rheum', 'Rheumatology and gout drugs: one card each', 'DMARDs, steroids, biologics, JAK inhibitors, colchicine, allopurinol, febuxostat', 'drug-rheum-gout-guide']
    ]),
    cat('drug-supp', 'Tendon healing and supplements', [
      ['drug-t-supp', 'Supplements and joint-care products: what the books say', 'Glucosamine, chondroitin, curcumin, collagen, boswellia, omega-3, vitamin C; evidence stated plainly', 'drug-supplements-guide']
    ])
  ] },
  { id: 'drug-choose', group: 'drugs', no: '04', title: 'Choose the Drug', icon: 'Pill', categories: [
    cat('drug-choose-core', 'Which drug for which problem', [
      ['drug-t-which', 'Which drug for which problem', 'Acute fracture pain, after surgery, OA flare, tendon, nerve pain, gout, osteoporosis, RA; links to every card', 'drug-which-guide']
    ])
  ] },
  { id: 'paeds-hip', group: 'paeds', no: '01', title: 'The Child’s Hip', icon: 'Baby', categories: [
    cat('paeds-hip-growth', 'Growth-related hip problems', [
      ['paeds-t-scfe', 'Slipped capital femoral epiphysis (SCFE)', 'Stable or unstable, Klein line, Southwick, pin in situ, unstable slip', 'paeds-scfe-guide'],
      ['paeds-t-perthes', 'Perthes disease', 'Stages, Herring groups, containment, when to operate, the hinged hip', 'paeds-perthes-guide'],
      ['paeds-t-ddh', 'Developmental dysplasia of the hip (DDH)', 'Screen, Pavlik, Ilfeld, closed and open reduction, the late hip', 'paeds-ddh-guide'],
      ['paeds-t-coxavara', 'Coxa vara in a child', 'Infantile, congenital, acquired; HPA, Fairbank triangle, valgus osteotomy', 'paeds-coxa-vara-guide']
    ]),
    cat('paeds-hip-pain', 'The painful hip', [
      ['paeds-t-septic', 'Septic hip in a child', 'Kocher, ultrasound, aspirate, anterior washout, drain, CRP', 'paeds-septic-hip-guide'],
      ['paeds-t-synovitis', 'Transient synovitis (irritable hip)', 'Diagnosis of exclusion, what to rule out, rest and review', 'paeds-transient-synovitis-guide']
    ])
  ] }
  ,{ id: 'paeds-limb', group: 'paeds', no: '02', title: 'Limb Length', icon: 'Ruler', categories: [
    cat('paeds-limb-measure', 'Measure, predict and treat', [
      ['paeds-t-lld-assess', 'Leg length discrepancy: measure, predict, decide', 'Blocks, scanogram, growth rules, multiplier table, cut-offs', 'paeds-lld-assess-guide'],
      ['paeds-t-lld-treat', 'Leg length: treatment', 'Shoe lift, epiphysiodesis, shortening, lengthening, magnetic nail', 'paeds-lld-treat-guide']
    ])
  ] }
  ,{ id: 'paeds-deform', group: 'paeds', no: '03', title: 'Deformity and Gait', icon: 'Footprints', categories: [
    cat('paeds-deform-core', 'Deformity, gait and neuromuscular', [
      ['paeds-t-cp', 'Cerebral palsy: tone, GMFCS, hips, contractures, surgery', 'Hip surveillance, SEMLS, equinus, crouch, spine', 'paeds-cp-guide'],
      ['paeds-t-blount', 'Bow legs, knock knees and Blount disease', 'Normal limits, Blount signs, guided growth, osteotomy, rickets', 'paeds-blount-guide'],
      ['paeds-t-torticollis', 'Congenital muscular torticollis', 'Wry neck in the infant: stretch, helmet, other causes, rare release', 'paeds-torticollis-guide'],
      ['paeds-t-flatfoot', 'Flatfoot in the child', 'Flexible or rigid, heel cord, tarsal coalition, when to operate', 'paeds-flatfoot-guide'],
      ['paeds-t-intoeing', 'In-toeing and the rotational profile', 'Foot progression angle, thigh-foot angle, torsion, when to operate', 'paeds-in-toeing-guide'],
      ['paeds-t-clubfoot', 'Clubfoot (Ponseti)', 'Casting, tenotomy, bracing, relapse, metatarsus adductus', 'paeds-clubfoot-guide']
    ])
  ] }
];

/** Menu order: trauma and the basics first, then the rest. Sections stay in their own number order. */
const GROUP_RANK: Record<Group, number> = { trauma: 0, ward: 1, arthroplasty: 2, arthroscopy: 3, sports: 4, rehab: 5, metabolic: 6, infection: 7, radiology: 8, opd: 9, oncology: 10, drugs: 11, paeds: 12 };
export const CURRICULUM: CurriculumSection[] = [...RAW_CURRICULUM].sort((a, b) => GROUP_RANK[a.group] - GROUP_RANK[b.group] || a.no.localeCompare(b.no));

export interface Place { section: CurriculumSection; category: CurriculumCategory; topic: CurriculumTopic; n: number }
/** All topics in order. `n` is the topic's number inside its menu category (Arthroplasty or Arthroscopy). */
export const PLACES: Place[] = CURRICULUM.flatMap((section) => section.categories.flatMap((category) => category.topics.map((topic) => ({ section, category, topic }))))
  .map((p, i, all) => ({ ...p, n: all.slice(0, i).filter((q) => q.section.group === p.section.group).length + 1 }));
export const SECTION_BY_ID: Record<string, CurriculumSection> = Object.fromEntries(CURRICULUM.map((s) => [s.id, s]));
export const PLACE_BY_ID: Record<string, Place> = Object.fromEntries(PLACES.map((p) => [p.topic.id, p]));
/** Where a learning page sits. */
export const PLACE_OF_PAGE: Record<string, Place> = Object.fromEntries(PLACES.flatMap((p) => (p.topic.pages ?? []).map((id) => [id, p])));

/** Golden rules pages, by page id. */
export const RULES_OF_PAGE: Record<string, CurriculumSection> = Object.fromEntries(CURRICULUM.flatMap((s) => (s.rules ? [[s.rules.page, s]] : [])));

export const isLive = (t: CurriculumTopic) => !!t.pages?.length;
export const topicsOf = (s: CurriculumSection) => s.categories.flatMap((c) => c.topics);
export const topicLink = (t: CurriculumTopic) => `/topic/${t.pages?.[0] ?? t.id}`;
/** Learning pages of a section in reading order. */
export const pagesOf = (s: CurriculumSection) => topicsOf(s).flatMap((t) => t.pages ?? []);

/* ---------- Menu search ---------- */
export type NavHit =
  | { kind: 'section'; section: CurriculumSection }
  | { kind: 'category'; section: CurriculumSection; category: CurriculumCategory }
  | { kind: 'rules'; section: CurriculumSection }
  | { kind: 'topic'; place: Place }
  | { kind: 'lesson'; place: Place; title: string; to: string };

const norm = (s: string) => ` ${s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, ' ').trim()} `;
/** Short forms that mean the same operation. */
const SAME: Record<string, string> = { tka: 'tkr', tkr: 'tka', tha: 'thr', thr: 'tha' };

/** Lesson headings inside a page: its sections, and the titled tables, ladders and cards in them. */
function lessons(t: Topic) {
  return (t.sections ?? []).filter((s) => s.kind !== 'references').flatMap((s) => {
    const to = `/topic/${t.id}?s=${sectionAnchor(s)}`;
    const titles = [...s.quick, ...(s.detailed ?? [])].flatMap((b) => (b.t === 'ladder' || b.t === 'ifthen' ? [b.title] : b.t === 'table' && b.caption ? [b.caption] : []));
    return [sectionTitle(s), ...titles].map((title) => ({ title, to }));
  });
}

let index: { hit: NavHit; title: string; extra: string }[] | undefined;
function build() {
  const out: NonNullable<typeof index> = [];
  for (const section of CURRICULUM) {
    out.push({ hit: { kind: 'section', section }, title: norm(section.title), extra: '' });
    if (section.rules) out.push({ hit: { kind: 'rules', section }, title: norm(section.rules.title), extra: norm(`golden rules ${section.title}`) });
    for (const category of section.categories) out.push({ hit: { kind: 'category', section, category }, title: norm(category.title), extra: norm(section.title) });
  }
  for (const place of PLACES) {
    const pages = (place.topic.pages ?? []).map((id) => TOPIC_MAP[id]);
    out.push({ hit: { kind: 'topic', place }, title: norm(place.topic.title), extra: norm([place.topic.note ?? '', place.category.title, place.section.title, ...pages.flatMap((p) => [p.title, ...(p.aliases ?? [])])].join(' ')) });
    for (const p of pages) for (const l of lessons(p)) out.push({ hit: { kind: 'lesson', place, ...l }, title: norm(l.title), extra: norm(`${place.topic.title} ${p.title}`) });
  }
  return out;
}

/** Topics, categories, sections and lesson headings that contain every word typed. */
export function searchCurriculum(q: string, max = 30): NavHit[] {
  const words = norm(q).trim().split(' ').filter(Boolean);
  if (!words.length) return [];
  index ??= build();
  const has = (text: string, w: string) => text.includes(` ${w}`) || (!!SAME[w] && text.includes(` ${SAME[w]} `));
  // Names in the menu first, then topics matched by an alias or their section, then lessons.
  const tier = (x: { d: { hit: NavHit }; inTitle: boolean }) => (x.d.hit.kind === 'lesson' ? (x.inTitle ? 2 : 3) : x.inTitle ? 0 : 1);
  return index
    .map((d, i) => ({ d, i, inTitle: words.every((w) => has(d.title, w)), ok: words.every((w) => has(d.title, w) || has(d.extra, w)) && (d.hit.kind !== 'lesson' || words.some((w) => has(d.title, w))) }))
    .filter((x) => x.ok)
    .sort((a, b) => tier(a) - tier(b) || a.i - b.i)
    .slice(0, max)
    .map((x) => x.d.hit);
}
