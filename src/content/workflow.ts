/**
 * Duty mode: the app entered by what you are doing on duty. Only links to pages that already exist.
 * Three duties, each a list of steps; a step is at most 7 rows in three groups. `r` on a row = body region chip.
 * A test checks that every id exists and the size limits hold.
 */
export type RowKind = 'page' | 'chk' | 'cls' | 'calc' | 'path';
export type Region = 'upper' | 'lower' | 'pelvis-spine' | 'child';
export interface WRow { k: RowKind; id: string; /** Short reason to open it, in plain words. */ note?: string; r?: Region }
export interface WGroup { label: 'Do now' | 'Look up' | 'More' | 'The injury' | 'Tools'; rows: WRow[] }
export interface WStep { id: string; title: string; sub: string; groups: WGroup[] }
export interface WDuty { id: string; title: string; sub: string; icon: string; steps: WStep[] }

export const REGION_LABEL: Record<Region, string> = { upper: 'Upper limb', lower: 'Lower limb', 'pelvis-spine': 'Pelvis and spine', child: 'Child' };

const p = (id: string, note?: string, r?: Region): WRow => ({ k: 'page', id, note, r });
const c = (id: string, note?: string): WRow => ({ k: 'chk', id, note });
const l = (id: string, note?: string, r?: Region): WRow => ({ k: 'cls', id, note, r });
const k = (id: string, note?: string): WRow => ({ k: 'calc', id, note });
const w = (id: string, note?: string): WRow => ({ k: 'path', id, note });

export const DUTIES: WDuty[] = [
  {
    id: 'casualty', title: 'Casualty to follow-up', sub: 'Casualty, ward, OT, post-op, follow-up (trauma)', icon: 'Siren',
    steps: [
      { id: 'casualty', title: 'Casualty', sub: 'First 10 minutes, then the injured part', groups: [
        { label: 'Do now', rows: [p('trauma-on-call-guide', 'Quick sequence, where to look'), p('trauma-primary-survey-guide', 'xABCDE'), p('trauma-open-fracture-guide', 'Open wound on a limb: first hours'), p('trauma-compartment-guide', 'Tight, painful limb')] },
        { label: 'Look up', rows: [
          p('trauma-shock-resuscitation-guide', 'Bleeding and blood'), p('trauma-pelvic-binder-guide', 'Pelvic binder'), p('trauma-limb-threat-guide', 'Cold or mangled limb'), p('trauma-dislocation-reduction-guide', 'Dislocated joint rules'), p('trauma-reduction-guide', 'Closed reduction: reduce, hold, move'), p('trauma-analgesia-blocks-guide', 'Pain relief and blocks')
        ] },
        { label: 'The injury', rows: [
          p('trauma-prox-humerus-guide', undefined, 'upper'), p('trauma-clavicle-guide', undefined, 'upper'), p('trauma-shoulder-dislocation-guide', undefined, 'upper'), p('trauma-elbow-dislocation-guide', undefined, 'upper'), p('trauma-both-bones-guide', undefined, 'upper'), p('trauma-dr-fracture-guide', undefined, 'upper'), p('trauma-scaphoid-guide', undefined, 'upper'),
          p('trauma-hip-fracture-guide', undefined, 'lower'), p('trauma-femoral-shaft-guide', undefined, 'lower'), p('trauma-tibial-plateau-guide', undefined, 'lower'), p('trauma-tibial-shaft-guide', undefined, 'lower'), p('trauma-ankle-fracture-guide', undefined, 'lower'), p('trauma-calcaneus-guide', undefined, 'lower'), p('trauma-hip-dislocation-guide', undefined, 'lower'),
          p('trauma-pelvic-ring-guide', undefined, 'pelvis-spine'), p('trauma-acetabulum-guide', undefined, 'pelvis-spine'), p('trauma-spine-first-guide', undefined, 'pelvis-spine'), p('trauma-spine-cervical-guide', undefined, 'pelvis-spine'), p('trauma-spine-thoracolumbar-guide', undefined, 'pelvis-spine'),
          p('trauma-paeds-principles-guide', undefined, 'child'), p('trauma-paeds-supracondylar-guide', undefined, 'child'), p('trauma-paeds-forearm-guide', undefined, 'child'), p('trauma-paeds-hip-guide', undefined, 'child'), p('trauma-paeds-femur-guide', undefined, 'child')
          
        ] },
        { label: 'Tools', rows: [l('gustilo-anderson', 'Open fracture grade'), k('mess', 'Mangled limb score'), c('casting-checklist', 'Before you close a slab')] }
      ] },
      { id: 'ward', title: 'Ward', sub: 'Admit, immobilise, care every day', groups: [
        { label: 'Do now', rows: [c('ward-round-prep-checklist', 'Before the round'), p('trauma-ward-map-guide', 'Dressings, round, traction: which page'), c('casting-checklist', 'Cast and slab check'), c('traction-checklist', 'Traction set-up and daily check')] },
        { label: 'Look up', rows: [p('trauma-cast-care-guide', 'Cast care, tight cast, removal'), p('trauma-traction-guide', 'Skin and skeletal traction'), p('trauma-dressing-apply-guide', 'Apply a dressing'), p('trauma-vte-fat-embolism-guide', 'Clots and fat embolism'), p('trauma-soft-tissue-guide', 'Blisters, crush, cover')] },
        { label: 'Tools', rows: [c('drug-safety-checklist', 'Before you prescribe'), k('wells-dvt', 'Suspected DVT'), k('caprini', 'Clot risk')] }
      ] },
      { id: 'ot', title: 'OT', sub: 'Plan, mark, fix, check', groups: [
        { label: 'Do now', rows: [p('trauma-preop-orders-guide', 'Pre-op orders and timing'), p('trauma-ot-discipline-guide', 'Before, during, after'), p('trauma-ot-landmarks-guide', 'Mark the site'), p('trauma-implant-by-fracture-guide', 'Which implant for which fracture'), p('trauma-fixation-stability-guide', 'Stability and choice of fixation')] },
        { label: 'Look up', rows: [p('trauma-fixation-screws-guide', 'Screws'), p('trauma-fixation-plates-guide', 'Plates'), p('trauma-fixation-nails-guide', 'Nails, fixators, wires'), p('trauma-fracture-instruments-guide', 'Instruments one by one'), p('rad-carm-guide', 'C-arm in theatre'), p('trauma-classification-library-guide', 'Classifications by region')] }
      ] },
      { id: 'postop', title: 'Post-op', sub: 'Orders and the first ward rounds', groups: [
        { label: 'Do now', rows: [c('postop-round-checklist', 'Post-operative ward round'), p('trauma-after-surgery-map-guide', 'Orders, rehab, follow-up map'), p('rehab-orders-guide', 'Motion and weight-bearing terms')] },
        { label: 'Look up', rows: [p('trauma-vte-fat-embolism-guide', 'Clot prevention'), p('trauma-cast-care-guide', 'Cast care'), p('rehab-phases-guide', 'Phases of rehab'), p('rehab-crutch-stairs-guide', 'Crutch walking and stairs')] },
        { label: 'Tools', rows: [c('rehab-order-checklist', 'What to write in a rehab order'), c('safe-discharge', 'Ready to go home')] }
      ] },
      { id: 'followup', title: 'Follow-up', sub: 'Union, complications, rehab', groups: [
        { label: 'Do now', rows: [p('trauma-after-surgery-map-guide', 'What to check at each visit')] },
        { label: 'Look up', rows: [p('trauma-nonunion-guide', 'Nonunion'), p('trauma-malunion-guide', 'Malunion'), p('trauma-fracture-infection-guide', 'Fracture-related infection'), p('rehab-crps-guide', 'CRPS'), p('trauma-nerve-injury-guide', 'Nerve injury')] },
        { label: 'Tools', rows: [c('rehab-phase-check', 'Ready for the next phase?')] }
      ] }
    ]
  },
  {
    id: 'opd', title: 'OPD', sub: 'Complaint, examine, investigate, treat', icon: 'Stethoscope',
    steps: [
      { id: 'complaint', title: 'Complaint', sub: 'Start from the symptom', groups: [
        { label: 'Do now', rows: [c('opd-red-flags', 'Red flags in any presentation')] },
        { label: 'Look up', rows: [
          p('opd-ap-knee-guide', 'Painful knee'), p('opd-ap-hip-guide', 'Hip and groin pain'), p('opd-ap-foot-guide', 'Heel, foot, ankle'), p('opd-ap-shoulder-guide', 'Painful shoulder'), p('opd-ap-elbow-guide', 'Elbow pain'), p('opd-ap-wrist-hand-guide', 'Wrist and hand'), p('opd-back-leg-pain-guide', 'Back and leg pain')
        ] },
        { label: 'More', rows: [p('opd-neck-arm-pain-guide', 'Neck and arm pain'), p('opd-ap-child-guide', 'Child with a limp or deformity'), p('opd-ap-lump-guide', 'A lump'), p('opd-ap-joints-guide', 'Many painful joints')
        ] },
        { label: 'Tools', rows: [w('hip-pain-pathway', 'Hip pain')] }
      ] },
      { id: 'examine', title: 'Examine', sub: 'Joint by joint', groups: [
        { label: 'Do now', rows: [p('knee-examination-guide', 'Knee'), p('hip-examination-guide', 'Hip'), p('scopy-cuff-exam-guide', 'Shoulder: cuff and impingement'), p('scopy-ligament-exam-guide', 'Knee ligaments, test by test')] },
        { label: 'Look up', rows: [p('scopy-meniscus-pf-exam-guide', 'Meniscus and patella'), p('scopy-instability-exam-guide', 'Shoulder instability'), p('scopy-biceps-slap-exam-guide', 'Biceps, SLAP, AC'), p('trauma-hand-assess-guide', 'Hand'), p('trauma-foot-assess-guide', 'Foot')] },
        { label: 'Tools', rows: [c('knee-exam', 'Knee exam checklist'), c('hip-exam', 'Hip exam checklist')] }
      ] },
      { id: 'investigate', title: 'Investigations', sub: 'Which test, in what order', groups: [
        { label: 'Do now', rows: [p('rad-xray-views-guide', 'Plain film: which views'), p('mri-ct-guide', 'When to order MRI or CT'), p('mbd-bone-tests-guide', 'Bone tests')] },
        { label: 'Look up', rows: [p('inf-sampling-guide', 'Before the first antibiotic'), p('onc-diagnosing-guide', 'Bone tumour work-up'), p('rad-painful-implant-guide', 'Painful implant: which image')] },
        { label: 'Tools', rows: [c('inf-sampling-checklist', 'Samples before antibiotics'), c('mbd-op-workup', 'Fragility fracture work-up'), c('mbd-hot-joint-aspirate', 'Hot joint: aspirate')] }
      ] },
      { id: 'treat', title: 'Treatment', sub: 'Decide, prescribe, advise', groups: [
        { label: 'Do now', rows: [p('drug-which-guide', 'Which drug for which problem'), c('drug-safety-checklist', 'Drug safety before prescribing'), p('rehab-phases-guide', 'Phases of rehab')] },
        { label: 'Look up', rows: [p('knee-oa-nonoperative-guide', 'Knee OA without surgery'), p('hip-nonoperative-guide', 'Hip OA without surgery'), p('drug-injectable-guide', 'Injections'), p('ortho-orthoses-guide', 'Orthoses and calipers'), p('tkr-indications-guide', 'When to refer for TKR'), p('thr-indications-guide', 'When to refer for THR')] },
        { label: 'Tools', rows: [w('hip-oa-treatment', 'Hip OA treatment'), w('knee-surgery-pathway', 'Knee surgery')] }
      ] }
    ]
  },
  {
    id: 'elective', title: 'Elective surgery', sub: 'Hip and knee replacement: plan, operate, orders, follow-up', icon: 'Bone',
    steps: [
      { id: 'preop', title: 'Pre-op planning', sub: 'Is the patient and the plan ready', groups: [
        { label: 'Do now', rows: [p('preop-evaluation-guide', 'Is the patient ready'), c('periop-optimisation', 'Before elective knee or hip replacement'), p('consent-counselling-guide', 'Consent'), p('templating-guide', 'Templating')] },
        { label: 'Look up', rows: [p('tkr-indications-guide', 'TKR: when to operate'), p('thr-indications-guide', 'THR: when to operate'), p('tkr-alternatives-guide', 'Alternatives to TKR'), p('mri-ct-guide', 'MRI or CT'), p('adv-neck-femur-guide', 'Neck of femur fracture: fix, half hip or THR')] },
        { label: 'Tools', rows: [c('tkr-planning', 'Pre-operative TKR planning'), c('thr-planning', 'Pre-operative THR planning'), c('mbd-ra-preop', 'Rheumatoid patient')] }
      ] },
      { id: 'intraop', title: 'Intra-op', sub: 'Set up, cut, fit, check', groups: [
        { label: 'Do now', rows: [p('ot-setup-guide', 'Mark, position, paint, drape'), c('tkr-theatre', 'TKR: checks before closing'), c('thr-theatre', 'THR: checks before closing')] },
        { label: 'Look up', rows: [p('tka-approaches', 'TKR approaches'), p('thr-approaches-guide', 'THR approaches'), p('tka-bone-cuts-alignment', 'Bone cuts and alignment'), p('tkr-instruments-guide', 'TKR instruments'), p('thr-instruments-guide', 'THR instruments'), p('cementing-guide', 'Cementing')] },
        { label: 'Tools', rows: [p('tkr-troubleshooting-guide', 'TKR: when it goes wrong'), p('thr-troubleshooting-guide', 'THR troubleshooting'), p('hypotensive-anaesthesia-guide', 'Hypotensive anaesthesia'), l('vancouver-intraop', 'Fracture found during the operation')] }
      ] },
      { id: 'postorders', title: 'Post-op orders', sub: 'Clots, antibiotics, blood, rehab, discharge', groups: [
        { label: 'Do now', rows: [p('arthroplasty-postop-orders-guide', 'What to write, in order'), p('arthroplasty-vte-guide', 'Clot prevention'), p('arthroplasty-antibiotics-guide', 'Antibiotics'), p('arthroplasty-rehab-guide', 'Rehab after TKR and THR'), c('safe-discharge', 'Ready to go home')] },
        { label: 'Look up', rows: [p('blood-management-guide', 'Blood and tranexamic acid'), p('anaesthesia-eras-guide', 'ERAS and nerve blocks'), p('tkr-complications-guide', 'TKR complications'), p('thr-complications-guide', 'THR complications'), p('instability-dislocation-guide', 'Dislocation')] },
        { label: 'Tools', rows: [k('caprini', 'Clot risk'), c('rehab-order-checklist', 'What to write in a rehab order')] }
      ] },
      { id: 'electivefollow', title: 'Follow-up', sub: 'Catch problems early', groups: [
        { label: 'Do now', rows: [p('followup-surveillance-guide', 'Follow-up schedule'), c('knee-followup', 'TKR follow-up'), c('hip-followup', 'THR follow-up')] },
        { label: 'Look up', rows: [p('painful-arthroplasty-guide', 'Painful replacement'), p('pji-diagnosis-guide', 'PJI: prove it'), p('pji-treatment-guide', 'PJI: keep, change, two steps'), p('rad-painful-implant-guide', 'Which image')] },
        { label: 'Tools', rows: [c('painful-arthroplasty', 'Painful knee or hip replacement'), c('pji-workup', 'Suspected infection'), c('dair', 'DAIR')] }
      ] }
    ]
  }
];

export const DUTY_MAP: Record<string, WDuty> = Object.fromEntries(DUTIES.map((d) => [d.id, d]));
export const STEP_LIMIT = 7;
