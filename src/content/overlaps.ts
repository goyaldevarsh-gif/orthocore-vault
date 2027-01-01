/**
 * Pages that cover the same subject from different tracks (for example trauma, arthroscopy, rehab and sports
 * all have a page on the ACL). Each group below is a set of neighbours: every page in a group gets a "Use now"
 * chip to each of the others, so a reader who lands on one page can reach the rest without searching.
 *
 * Rules
 * - Keep a group to six pages or fewer. The first page is the main one for the subject.
 * - Ids are page ids. A page may be in several groups; the chips are capped at MAX_TOPIC_LINKS in related.ts.
 * - Never copy text between the pages. Link, and keep each page to its own job (decide, operate, advise, read the film).
 * - A test checks that every id exists and that no group repeats an id.
 */
export const OVERLAPS: { name: string; ids: string[] }[] = [
  // Which scan, which film, how to read it
  { name: 'Which scan', ids: ['rad-choose-test-guide', 'sports-scan-when-guide', 'mri-ct-guide', 'rad-tools-guide'] },
  { name: 'Reading films', ids: ['rad-present-film-guide', 'rad-xray-views-guide', 'rad-tools-guide'] },
  { name: 'Reading an MRI', ids: ['rad-mri-routine-guide', 'rad-mri-sequences-guide', 'scopy-mri-read-guide', 'scopy-shoulder-mri-read-guide', 'scopy-mri-learn-knee-guide'] },
  { name: 'Hip film', ids: ['hip-xray-guide', 'rad-adult-hip-guide', 'thr-postop-xray-guide'] },
  { name: 'Knee film', ids: ['knee-xray-guide', 'rad-knee-xray-guide', 'tkr-postop-xray-guide'] },
  { name: 'Shoulder film', ids: ['scopy-shoulder-xray-guide', 'rad-shoulder-measures-guide'] },
  { name: 'Child hip film', ids: ['rad-child-hip-guide', 'rad-sufe-guide', 'paeds-ddh-guide', 'paeds-perthes-guide', 'paeds-scfe-guide'] },
  { name: 'Child foot film', ids: ['rad-child-foot-guide', 'paeds-clubfoot-guide', 'paeds-flatfoot-guide'] },
  { name: 'Neck film', ids: ['rad-cspine-film-guide', 'trauma-spine-cervical-guide', 'trauma-spine-first-guide', 'opd-neck-arm-pain-guide', 'sports-cspine-onfield-guide'] },
  { name: 'Spine film', ids: ['rad-lumbar-spine-guide', 'opd-scoliosis-guide', 'opd-spondylolisthesis-guide', 'trauma-spine-thoracolumbar-guide'] },
  // Instruments and theatre
  { name: 'Scope instruments', ids: ['scopy-instrument-set-guide', 'scopy-instruments-guide', 'scopy-acl-instruments-guide', 'scopy-tower-guide'] },
  { name: 'Fracture instruments', ids: ['trauma-fracture-instruments-guide', 'trauma-implant-by-fracture-guide', 'trauma-fixation-stability-guide'] },
  { name: 'Plates and screws', ids: ['trauma-fixation-plates-guide', 'trauma-plating-steps-guide', 'trauma-fixation-screws-guide', 'trauma-mipo-guide'] },
  { name: 'Nails', ids: ['trauma-fixation-nails-guide', 'trauma-nail-technique-guide', 'trauma-pfn-compared-guide', 'trauma-cmn-steps-guide', 'trauma-dhs-dcs-guide'] },
  { name: 'OT discipline', ids: ['trauma-ot-discipline-guide', 'ot-setup-guide', 'trauma-ot-landmarks-guide'] },
  { name: 'Before the knife', ids: ['consent-counselling-guide', 'preop-evaluation-guide', 'anaesthesia-eras-guide', 'hypotensive-anaesthesia-guide'] },
  { name: 'Pain control', ids: ['trauma-analgesia-blocks-guide', 'anaesthesia-eras-guide', 'scopy-daycase-guide', 'drug-which-guide'] },
  { name: 'Hip approaches', ids: ['thr-approaches-guide', 'trauma-approach-hip-femur-guide', 'trauma-approach-hip-femur-more-guide'] },
  { name: 'Knee approaches', ids: ['tka-approaches', 'trauma-approach-knee-guide', 'trauma-approach-knee-more-guide'] },
  // Fractures: the operation, the advice afterwards, the views
  { name: 'Hip fracture', ids: ['trauma-hip-fracture-guide', 'adv-neck-femur-guide', 'rehab-fx-hip-guide', 'trauma-pfn-compared-guide', 'hemi-instruments-guide'] },
  { name: 'Distal radius', ids: ['trauma-dr-fracture-guide', 'trauma-dr-treatment-guide', 'rehab-fx-distal-radius-guide', 'trauma-wrist-xray-guide', 'rad-wrist-measures-guide'] },
  { name: 'Tibial plateau', ids: ['trauma-tibial-plateau-guide', 'rehab-fx-tibial-plateau-guide', 'scopy-knee-fracture-guide', 'rad-plateau-fluoro-guide', 'trauma-approach-knee-guide'] },
  { name: 'Tibial shaft', ids: ['trauma-tibial-shaft-guide', 'rehab-fx-tibial-shaft-guide', 'trauma-approach-tibia-guide', 'trauma-compartment-guide'] },
  { name: 'Femoral shaft', ids: ['trauma-femoral-shaft-guide', 'rehab-fx-femoral-shaft-guide', 'trauma-paeds-femur-guide', 'trauma-esin-steps-guide', 'trauma-traction-guide'] },
  { name: 'Ankle fracture', ids: ['trauma-ankle-fracture-guide', 'rehab-fx-ankle-guide', 'rad-ankle-lines-guide', 'trauma-pilon-fracture-guide', 'trauma-approach-ankle-guide'] },
  { name: 'Clavicle', ids: ['trauma-clavicle-guide', 'rehab-fx-clavicle-guide', 'trauma-ac-joint-guide'] },
  { name: 'Proximal humerus', ids: ['trauma-prox-humerus-guide', 'rehab-fx-prox-humerus-guide', 'shoulder-arthroplasty-guide', 'trauma-approach-shoulder-humerus-guide'] },
  { name: 'Shaft of the arm', ids: ['trauma-humeral-shaft-guide', 'rehab-fx-arm-shaft-guide', 'trauma-both-bones-guide', 'trauma-compartment-guide'] },
  { name: 'Pelvis and spine fracture', ids: ['trauma-pelvic-ring-guide', 'trauma-acetabulum-guide', 'rehab-fx-pelvis-spine-guide', 'trauma-spine-thoracolumbar-guide', 'mbd-vertebral-fracture-guide'] },
  { name: 'Periprosthetic', ids: ['arthroplasty-periprosthetic-fractures-guide', 'trauma-hip-dislocation-guide', 'tkr-complications-guide', 'thr-complications-guide'] },
  { name: 'Clots', ids: ['arthroplasty-vte-guide', 'trauma-vte-fat-embolism-guide'] },
  { name: 'Compartment and nerve', ids: ['trauma-compartment-guide', 'trauma-nerve-injury-guide', 'trauma-paeds-supracondylar-guide'] },
  { name: 'CRPS', ids: ['trauma-crps-guide', 'rehab-crps-guide'] },
  { name: 'Carpal tunnel', ids: ['trauma-carpal-tunnel-guide', 'rehab-carpal-tunnel-guide', 'trauma-nerve-injury-guide'] },
  { name: 'Hand injury', ids: ['trauma-hand-assess-guide', 'trauma-metacarpal-guide', 'trauma-phalanx-dislocation-guide', 'trauma-hand-soft-tissue-guide', 'rehab-hand-wrist-guide', 'rehab-extensor-tendon-guide'] },
  { name: 'Hand infection', ids: ['opd-hand-infection-guide', 'trauma-approach-hand-infection-guide', 'trauma-hand-soft-tissue-guide', 'inf-soft-tissue-guide'] },
  // Shoulder
  { name: 'Shoulder dislocation', ids: ['trauma-shoulder-dislocation-guide', 'trauma-shoulder-posterior-guide', 'scopy-instability-choose-guide', 'rehab-path-bankart-guide', 'rehab-path-posterior-guide', 'scopy-posterior-mdi-guide'] },
  { name: 'Rotator cuff', ids: ['scopy-cuff-decide-guide', 'scopy-cuff-repair-guide', 'rehab-path-cuff-guide', 'scopy-cuff-irreparable-guide', 'scopy-cuff-mri-guide', 'scopy-cuff-exam-guide'] },
  { name: 'Frozen shoulder', ids: ['opd-frozen-shoulder-guide', 'scopy-stiff-shoulder-guide', 'rehab-path-shoulder-nonop-guide', 'rehab-ex-shoulder-guide'] },
  { name: 'SLAP and biceps', ids: ['scopy-slap-guide', 'rehab-path-slap-guide', 'scopy-biceps-guide', 'scopy-biceps-slap-exam-guide', 'scopy-labrum-mri-guide'] },
  { name: 'AC joint', ids: ['trauma-ac-joint-guide', 'scopy-ac-joint-guide'] },
  { name: 'Shoulder rehab', ids: ['sports-rehab-shoulder-elbow-guide', 'scopy-rehab-shoulder-guide', 'rehab-ex-shoulder-guide', 'rehab-path-shoulder-nonop-guide'] },
  { name: 'Shoulder examination', ids: ['opd-ap-shoulder-guide', 'scopy-shoulder-pain-guide', 'scopy-cuff-exam-guide', 'scopy-instability-exam-guide'] },
  { name: 'Shoulder anatomy', ids: ['scopy-shoulder-anatomy-guide', 'scopy-cuff-biceps-anatomy-guide', 'scopy-shoulder-stability-guide'] },
  { name: 'Elbow', ids: ['sports-epicondylitis-guide', 'rehab-ex-elbow-guide', 'opd-ap-elbow-guide', 'rehab-path-ucl-guide'] },
  // Knee and hip, non-arthroplasty
  { name: 'ACL', ids: ['scopy-acl-decide-guide', 'rehab-path-acl-guide', 'scopy-rehab-acl-guide', 'sports-rehab-knee-guide', 'sports-knee-scores-guide', 'scopy-return-sport-guide'] },
  { name: 'PCL and multiligament', ids: ['scopy-pcl-guide', 'rehab-path-pcl-guide', 'scopy-rehab-other-guide', 'scopy-multiligament-guide', 'trauma-knee-dislocation-guide'] },
  { name: 'Corners', ids: ['scopy-corners-guide', 'scopy-corners-surgery-guide', 'scopy-mri-ligament-guide', 'trauma-knee-dislocation-guide'] },
  { name: 'Meniscus', ids: ['scopy-meniscus-decide-guide', 'scopy-rehab-meniscus-guide', 'sports-rehab-knee-guide', 'rehab-ex-knee-guide', 'scopy-mri-meniscus-guide'] },
  { name: 'Patella', ids: ['trauma-patella-guide', 'scopy-patella-classify-guide', 'scopy-patella-surgery-guide', 'rehab-path-patellofemoral-guide', 'knee-extensor-patella-guide', 'scopy-mri-patella-guide'] },
  { name: 'Knee examination', ids: ['knee-examination-guide', 'opd-ap-knee-guide', 'scopy-ligament-exam-guide', 'scopy-meniscus-pf-exam-guide', 'scopy-sports-approach-guide'] },
  { name: 'Knee anatomy', ids: ['knee-anatomy-guide', 'scopy-meniscus-anatomy-guide', 'scopy-cruciates-guide', 'scopy-knee-view-guide'] },
  { name: 'Hip examination', ids: ['hip-examination-guide', 'opd-ap-hip-guide', 'sports-hip-groin-guide'] },
  { name: 'Hip anatomy', ids: ['hip-anatomy-guide', 'comparative-anatomy-guide', 'hip-biomechanics-guide'] },
  { name: 'Hip arthroscopy', ids: ['scopy-hip-arthroscopy-guide', 'rehab-hip-arthroscopy-guide', 'sports-hip-groin-guide'] },
  { name: 'Replacement rehab', ids: ['rehab-hip-tha-guide', 'arthroplasty-rehab-guide', 'thr-complications-guide', 'tkr-complications-guide'] },
  { name: 'Failed replacement', ids: ['painful-arthroplasty-guide', 'rad-painful-implant-guide', 'pji-diagnosis-guide', 'hip-implant-failure-guide', 'knee-implant-failure-guide'] },
  { name: 'Joint infection after replacement', ids: ['pji-diagnosis-guide', 'pji-treatment-guide', 'inf-local-antibiotics-guide', 'adv-old-infection-guide', 'arthroplasty-antibiotics-guide'] },
  { name: 'Antibiotic prevention', ids: ['arthroplasty-antibiotics-guide', 'inf-prophylaxis-guide', 'inf-ssi-prevention-guide', 'inf-antibiotics-guide'] },
  // Ankle, foot, tendon
  { name: 'Ankle sprain', ids: ['sports-ankle-sprain-guide', 'rehab-path-ankle-sprain-guide', 'sports-rehab-ankle-guide', 'rehab-ex-ankle-guide', 'sports-foot-ankle-assess-guide'] },
  { name: 'Achilles', ids: ['sports-achilles-rupture-guide', 'sports-achilles-tendinopathy-guide', 'sports-tendinopathy-guide', 'rehab-ex-foot-guide'] },
  { name: 'Foot', ids: ['opd-ap-foot-guide', 'trauma-foot-assess-guide', 'sports-foot-ankle-assess-guide', 'rad-foot-angles-guide'] },
  { name: 'Rehab rules', ids: ['rehab-principles-guide', 'rehab-phases-guide', 'sports-rehab-principles-guide', 'sports-healing-load-guide', 'rehab-orders-guide'] },
  // Spine
  { name: 'Spinal infection', ids: ['inf-spine-tb-guide', 'inf-spine-pyogenic-guide', 'rad-septic-spine-guide', 'inf-tb-joint-guide', 'inf-tb-diagnosis-guide'] },
  { name: 'Back and nerve roots', ids: ['opd-back-leg-pain-guide', 'opd-cauda-equina-guide', 'rehab-spine-discectomy-guide', 'rehab-ex-back-guide', 'rehab-spine-fusion-guide'] },
  { name: 'Neck rehab', ids: ['opd-neck-arm-pain-guide', 'rehab-ex-neck-guide', 'rehab-spine-fusion-guide'] },
  // Children
  { name: 'Child hip', ids: ['opd-child-hip-emergencies-guide', 'paeds-ddh-guide', 'paeds-perthes-guide', 'paeds-scfe-guide', 'paeds-coxa-vara-guide', 'paeds-transient-synovitis-guide'] },
  { name: 'Child hip fracture and sepsis', ids: ['trauma-paeds-hip-guide', 'paeds-septic-hip-guide', 'inf-paeds-sa-guide', 'paeds-transient-synovitis-guide'] },
  { name: 'Joint sepsis', ids: ['inf-adult-sa-guide', 'inf-paeds-sa-guide', 'mbd-hot-joint-guide', 'scopy-septic-washout-guide', 'rad-septic-spine-guide'] },
  { name: 'Limb length', ids: ['paeds-lld-assess-guide', 'paeds-lld-treat-guide', 'paeds-blount-guide'] },
  { name: 'Child fracture', ids: ['trauma-paeds-principles-guide', 'rad-child-fracture-guide', 'trauma-paeds-supracondylar-guide'] },
  // Ward, casts, wounds, aids
  { name: 'Casts and slabs', ids: ['trauma-full-cast-guide', 'trauma-slab-upper-guide', 'trauma-slab-lower-guide', 'trauma-cast-care-guide', 'ortho-leg-casts-guide'] },
  { name: 'Hand and gutter casts', ids: ['ortho-ulnar-gutter-guide', 'trauma-casts-extra-guide', 'trauma-slab-upper-guide', 'trauma-hand-assess-guide'] },
  { name: 'Traction', ids: ['trauma-traction-guide', 'trauma-traction-more-guide', 'trauma-traction-extras-guide'] },
  { name: 'Dressings', ids: ['trauma-dressing-apply-guide', 'trauma-dressing-extra-guide', 'ortho-contact-layers-guide', 'trauma-ward-map-guide', 'trauma-strapping-extra-guide'] },
  { name: 'Wound and open fracture', ids: ['trauma-open-fracture-guide', 'trauma-debridement-irrigation-guide', 'trauma-soft-tissue-guide', 'inf-open-wounds-guide', 'trauma-fracture-infection-guide'] },
  { name: 'Walking aids and orthoses', ids: ['rehab-aids-choose-guide', 'rehab-aids-size-guide', 'rehab-crutch-stairs-guide', 'ortho-orthoses-guide'] },
  { name: 'Amputation', ids: ['rehab-amputation-level-guide', 'rehab-amputation-care-guide', 'onc-limb-salvage-guide'] },
  // Drugs and metabolic
  { name: 'Osteoporosis', ids: ['mbd-op-risk-guide', 'mbd-op-treatment-guide', 'drug-osteoporosis-guide', 'mbd-dxa-guide'] },
  { name: 'Gout and crystals', ids: ['mbd-gout-guide', 'drug-rheum-gout-guide', 'mbd-cppd-bcp-guide', 'mbd-hot-joint-guide'] },
  { name: 'Anti-inflammatory drugs', ids: ['drug-nsaid-guide', 'sports-nsaid-medicines-guide', 'drug-which-guide'] },
  { name: 'Injections', ids: ['drug-injectable-guide', 'sports-inject-choose-guide', 'sports-prp-biologics-guide', 'drug-supplements-guide'] },
  { name: 'Rheumatoid and joint replacement', ids: ['mbd-ra-guide', 'mbd-periop-drugs-guide', 'adv-ra-as-guide', 'mbd-ra-neck-guide'] },
  { name: 'Ankylosing spondylitis', ids: ['mbd-spondyloarthritis-guide', 'adv-ra-as-guide', 'mbd-psoriatic-reactive-guide'] }
];
