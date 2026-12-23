/**
 * Operation and examination videos made by others. We only link to them: nothing is copied or embedded.
 *
 * To add one: open the page, check that the title and the video are really there, then add it here with the page ids it belongs to.
 * `free`: plays without an account. `login`: the publisher may ask for an account or a membership.
 */
export interface Video { id: string; title: string; by: string; source: string; url: string; access: 'free' | 'login'; note: string; topics: string[] }

const JBJS = 'JBJS Essential Surgical Techniques, on PubMed Central';
const ARTH = 'Arthroscopy Techniques, on PubMed Central';
const OVT = 'AAOS Orthopaedic Video Theater';
const pmc = (id: string) => `https://pmc.ncbi.nlm.nih.gov/articles/PMC${id}/`;
const aaos = (n: number) => `https://www.aaos.org/videos/video-detail-page/?id=${n}__Videos`;

export const VIDEOS: Video[] = [
  /* Knee */
  { id: 'jbjs-tka-cementless', title: 'TKR step by step, cementless CR', by: 'Harris AB, Oni JK (Johns Hopkins), 2024', source: JBJS, url: pmc('11392501'), access: 'free', note: '13 short clips, from skin to final check', topics: ['tka-approaches', 'tka-bone-cuts-alignment', 'tkr-commandments', 'tkr-implant-designs-guide', 'fixation-principles-guide'] },
  { id: 'orthoinfo-tkr', title: 'Total knee replacement, the whole operation', by: 'Fischer SJ', source: 'OrthoInfo, American Academy of Orthopaedic Surgeons', url: 'https://www.orthoinfo.org/bodypart/kneelower-leg/total-knee-replacement-surgical-video', access: 'free', note: 'Made for patients. Good to show in the clinic', topics: ['tkr-indications-guide', 'knee-osteoarthritis', 'consent-counselling-guide'] },
  { id: 'jomi-tka', title: 'Total knee arthroplasty, narrated', by: 'Thornhill TS, Lee DJ (Brigham and Women’s Hospital)', source: 'Journal of Medical Insight', url: 'https://jomi.com/article/13/total-knee-arthroplasty/video', access: 'login', note: 'Full operation in six chapters', topics: ['tka-approaches', 'tka-patella-final-checks', 'tkr-cementing-closure-guide', 'cementing-guide'] },
  { id: 'aaos-ps-tka', title: 'Posterior stabilised TKR: surgical technique', by: 'Faldini C et al., 2015', source: OVT, url: aaos(17206), access: 'login', note: '20 min. Films, approach, cuts and balance', topics: ['tka-bone-cuts-alignment', 'tkr-implant-designs-guide', 'tkr-commandments', 'constraint-principles-guide'] },
  { id: 'aaos-gap', title: 'Mechanical alignment and gap balancing: why and how', by: 'Spitzer AI, Behrens PH, 2018', source: OVT, url: aaos(20228), access: 'login', note: '16 min', topics: ['tka-gap-balancing', 'knee-biomechanics-guide', 'alignment-deformity-guide', 'tka-bone-cuts-alignment', 'adv-alignment-guide'] },
  { id: 'aaos-hybrid-gap', title: 'Hybrid gap balancing for a first TKR', by: 'Molho DA et al., 2022', source: OVT, url: aaos(25565), access: 'login', note: '20 min. Measured resection and gaps together', topics: ['tka-gap-balancing', 'tka-component-rotation'] },
  { id: 'aaos-pco', title: 'Posterior condylar offset: what eight guides really cut', by: 'Hepinstall MS, Coyle R, Bas MA, 2016', source: OVT, url: aaos(17769), access: 'login', note: '13 min, on model bones', topics: ['tka-component-rotation', 'tka-gap-balancing'] },
  { id: 'aaos-varus', title: 'Severe varus knee: pie-crusting of the medial side', by: 'JAAOS, 2021', source: OVT, url: aaos(24384), access: 'login', note: 'Very short clip', topics: ['tka-deformity-correction'] },
  { id: 'aaos-valgus-slide', title: 'Rigid valgus knee: sliding the lateral epicondyle', by: 'Conteduca F et al., 2016', source: OVT, url: aaos(17768), access: 'login', note: '10 min', topics: ['tka-deformity-correction', 'complex-primary-guide'] },
  { id: 'aaos-valgus-epi', title: 'Valgus knee: lateral epicondylar osteotomy', by: 'Palacio JC et al., 2020', source: OVT, url: aaos(21527), access: 'login', note: '9 min', topics: ['tka-deformity-correction', 'alignment-deformity-guide'] },
  { id: 'aaos-lateral-release', title: 'Lateral release from outside in, for bad patellar tracking', by: 'Maniar AR, Maniar RN, 2020', source: OVT, url: aaos(21611), access: 'login', note: '13 min', topics: ['tka-patella-final-checks', 'tkr-troubleshooting-guide'] },
  { id: 'aaos-robot-tka', title: 'Robotic TKR, from incision to closure', by: 'Behery OA, Long WJ, Lowe DT, 2020', source: OVT, url: aaos(21610), access: 'login', note: '11 min', topics: ['tkr-robotics-navigation-guide'] },
  { id: 'jomi-mako', title: 'Robotic-arm assisted TKR', by: 'Zarin JS, Barrazueta G (Tufts Medical Center), 2023', source: 'Journal of Medical Insight', url: 'https://jomi.com/article/214/mako-robotic-arm-assisted-total-knee-arthroplasty', access: 'login', note: 'With full text', topics: ['tkr-robotics-navigation-guide'] },
  { id: 'jbjs-uka', title: 'Half knee, fixed bearing', by: 'Winnock de Grave P et al., 2019', source: JBJS, url: pmc('6948995'), access: 'free', note: '17 short clips', topics: ['tkr-alternatives-guide', 'joint-preserving-guide', 'adv-uka-guide'] },
  { id: 'aaos-uka-gap', title: 'Half knee: balance the gaps, spare the tibia', by: 'Park DY et al., 2024', source: OVT, url: aaos(26935), access: 'login', note: '10 min', topics: ['tkr-alternatives-guide', 'adv-uka-guide'] },
  { id: 'aaos-knee-exam', title: 'Examination of the knee ligaments', by: 'JAAOS, 2021', source: OVT, url: aaos(24386), access: 'login', note: 'Very short clip', topics: ['knee-examination-guide'] },
  { id: 'jbjs-io-abx', title: 'Antibiotic into the bone before a TKR', by: 'Arthur JR et al., 2020', source: JBJS, url: pmc('8154440'), access: 'free', note: '4 clips', topics: ['arthroplasty-antibiotics-guide', 'ot-setup-guide', 'tkr-cementing-closure-guide'] },
  { id: 'jbjs-tto', title: 'Tibial tubercle osteotomy for a stiff or revision knee', by: 'DeHaan A et al., 2016', source: JBJS, url: pmc('6135613'), access: 'free', note: '16 clips, from marking to closure', topics: ['stiffness-extensor-guide', 'tka-approaches', 'revision-tkr-guide', 'tkr-troubleshooting-guide'] },
  { id: 'aaos-rev-tka-removal', title: 'Revision TKR: exposure and taking the parts out', by: 'Carli A, Figgie MP, Warth LC, Padgett DE, 2016', source: OVT, url: aaos(17764), access: 'login', note: '22 min', topics: ['revision-tkr-guide', 'knee-implant-failure-guide'] },
  { id: 'jbjs-sleeve', title: 'Bone loss in revision TKR: metaphyseal sleeve', by: 'Angerame MR et al., 2019', source: JBJS, url: pmc('6687494'), access: 'free', note: '2 clips: tibia and femur', topics: ['revision-tkr-guide', 'revision-classifications-guide'] },
  { id: 'aaos-cone', title: 'Revision TKR with a femoral cone', by: 'Shatkin MS, Chen DD, Corvi JJ, 2026', source: OVT, url: aaos(27540), access: 'login', note: '10 min', topics: ['revision-tkr-guide', 'revision-classifications-guide'] },
  { id: 'aaos-rerev', title: 'Second revision of a TKR: what is different', by: 'Rosso F et al., 2019', source: OVT, url: aaos(20268), access: 'login', note: '20 min', topics: ['revision-tkr-guide', 'painful-arthroplasty-guide', 'integrated-cases-guide'] },
  { id: 'jbjs-marlex', title: 'Extensor mechanism rebuilt with mesh', by: 'Abdel MP et al. (Mayo Clinic), 2019', source: JBJS, url: pmc('6687488'), access: 'free', note: '8 clips', topics: ['stiffness-extensor-guide', 'tkr-complications-guide'] },
  /* Hip */
  { id: 'vjsm-hip-exam', title: 'Examination of the hip', by: 'Tramer JS, Pierre K, Owen A, Safran MR, 2023', source: 'Video Journal of Sports Medicine, on PubMed Central', url: pmc('11959467'), access: 'free', note: 'The whole examination in one video', topics: ['hip-examination-guide', 'painful-arthroplasty-guide'] },
  { id: 'sports-health-hip-exam', title: 'Physical examination of the hip: tutorial', by: 'Wichman D, Rasio JP, Looney A, Nho SJ, 2020', source: 'Sports Health, on PubMed Central', url: pmc('8167346'), access: 'free', note: 'One video with the article', topics: ['hip-examination-guide'] },
  { id: 'jbjs-direct-superior', title: 'THR through the direct superior approach', by: 'Barrett AA et al., 2019', source: JBJS, url: pmc('6687490'), access: 'free', note: '13 clips, from skin to stability test', topics: ['thr-approaches-guide', 'thr-cup-guide', 'thr-stem-guide', 'thr-stability-guide', 'thr-commandments'] },
  { id: 'jbjs-daa', title: 'Direct anterior exposure for THR', by: 'Hozack WJ, Heller S, 2015', source: JBJS, url: pmc('6203483'), access: 'free', note: '12 clips', topics: ['thr-approaches-guide', 'hip-anatomy-guide', 'ot-setup-guide'] },
  { id: 'jbjs-abms', title: 'Anterior muscle-sparing approach', by: 'Levitsky MM, Neuwirth AL, Geller JA, 2022', source: JBJS, url: pmc('9931043'), access: 'free', note: '9 clips', topics: ['thr-approaches-guide'] },
  { id: 'jbjs-robot-tha', title: 'Robotic THR through the posterior approach', by: 'Schwabe MT et al., 2025', source: JBJS, url: pmc('11918557'), access: 'free', note: '14 clips', topics: ['thr-approaches-guide', 'thr-cup-guide', 'thr-offset-length-guide', 'thr-commandments', 'thr-spinopelvic-guide'] },
  { id: 'aaos-posterolateral', title: 'Less invasive posterolateral approach', by: 'AAOS', source: OVT, url: 'https://aaos.org/videos/video-detail-page/17087__Videos', access: 'login', note: 'Splits the gluteus maximus and repairs the capsule', topics: ['thr-approaches-guide'] },
  { id: 'aaos-cup-version', title: 'Measure cup anteversion with the C-arm', by: 'Boettner F et al., 2021', source: OVT, url: aaos(23245), access: 'login', note: '6 min', topics: ['thr-cup-guide', 'thr-spinopelvic-guide', 'thr-postop-xray-guide', 'hip-xray-guide'] },
  { id: 'aaos-ar-tha', title: 'THR with augmented reality: length and offset', by: 'Lombardi AV, 2023', source: OVT, url: aaos(26791), access: 'login', note: '10 min', topics: ['thr-offset-length-guide', 'templating-guide', 'hip-biomechanics-guide'] },
  { id: 'jbjs-cement-stem', title: 'Cemented stem: line-to-line technique', by: 'Laboudie P, Kerboull L, Hamadouche M, 2026', source: JBJS, url: pmc('13170739'), access: 'free', note: '11 clips', topics: ['cementing-guide', 'thr-fixation-guide', 'thr-stem-guide', 'fixation-principles-guide'] },
  { id: 'aaos-cement-daa', title: 'Cemented THR through the anterior approach', by: 'Menken LG et al., 2019', source: OVT, url: aaos(20265), access: 'login', note: '22 min', topics: ['cementing-guide', 'thr-fixation-guide'] },
  { id: 'jbjs-hemi', title: 'Half hip for a neck of femur fracture', by: 'Rodriguez-Buitrago A et al., 2019', source: JBJS, url: pmc('6687487'), access: 'free', note: '14 clips', topics: ['thr-special-hips-guide', 'thr-indications-guide', 'cementing-guide', 'adv-neck-femur-guide'] },
  { id: 'aaos-crowe4', title: 'Crowe IV hip: THR with subtrochanteric shortening', by: 'Habibi A, Aggarwal V, Lowe DT, 2026', source: OVT, url: aaos(27704), access: 'login', note: '12 min', topics: ['thr-special-hips-guide', 'complex-primary-guide', 'alignment-deformity-guide'] },
  { id: 'aaos-perthes', title: 'THR after Perthes disease', by: 'Faldini C et al., 2021', source: OVT, url: aaos(23246), access: 'login', note: '22 min', topics: ['thr-special-hips-guide', 'complex-primary-guide'] },
  { id: 'aaos-protrusio', title: 'Protrusio in three steps', by: 'Nair N, Nambiar V, Theruvil B, 2026', source: OVT, url: aaos(27513), access: 'login', note: '6 min. Ream, graft, press-fit', topics: ['thr-special-hips-guide', 'thr-cup-guide', 'complex-primary-guide'] },
  { id: 'aaos-pao', title: 'Saving a dysplastic hip: periacetabular osteotomy', by: 'Kaneuji A et al., 2023', source: OVT, url: aaos(26634), access: 'login', note: '11 min', topics: ['joint-preserving-guide', 'hip-nonoperative-guide'] },
  { id: 'jbjs-eto', title: 'Extended trochanteric osteotomy', by: 'Wyles CC et al. (Mayo Clinic), 2023', source: JBJS, url: pmc('10810589'), access: 'free', note: '12 clips', topics: ['revision-thr-guide', 'hip-implant-failure-guide'] },
  { id: 'aaos-rev-posterior', title: 'Revision THR: wide posterior exposure, step by step', by: 'Vadhera A et al., 2024', source: OVT, url: aaos(26979), access: 'login', note: '10 min', topics: ['revision-thr-guide', 'thr-troubleshooting-guide'] },
  { id: 'aaos-cement-in-cement', title: 'New stem into the old cement', by: 'Nugent M et al., 2021', source: OVT, url: aaos(23234), access: 'login', note: '10 min', topics: ['revision-thr-guide', 'cementing-guide', 'hip-implant-failure-guide'] },
  { id: 'jbjs-impaction', title: 'Impaction bone grafting of the femur', by: 'Astore F et al., 2022', source: JBJS, url: pmc('9173563'), access: 'free', note: '9 clips', topics: ['revision-thr-guide', 'revision-classifications-guide'] },
  { id: 'aaos-3d-pelvis', title: '3D printed pelvis to plan a difficult cup', by: 'Kim JY et al., 2020', source: OVT, url: aaos(21607), access: 'login', note: '11 min', topics: ['templating-guide', 'mri-ct-guide', 'complex-primary-guide', 'revision-thr-guide', 'adv-cup-bone-loss-guide'] },
  /* Infection and fracture */
  { id: 'jbjs-spacer', title: 'Moving cement spacer for an infected TKR', by: 'Meftah M, Karim AA, Incavo SJ, 2013', source: JBJS, url: pmc('6407937'), access: 'free', note: '17 clips', topics: ['pji-treatment-guide', 'pji-diagnosis-guide'] },
  { id: 'aaos-spacer-static', title: 'Fixed cement spacer with a rod', by: 'Mariorenzi M et al., 2020', source: OVT, url: aaos(21524), access: 'login', note: '10 min', topics: ['pji-treatment-guide'] },
  { id: 'aaos-hip-one-stage', title: 'Infected THR: one-stage revision', by: 'Tabrizi H et al., 2026', source: OVT, url: aaos(27529), access: 'login', note: '13 min', topics: ['pji-treatment-guide', 'integrated-cases-guide'] },
  { id: 'aaos-uka-pji', title: 'Infected half knee: one-stage change to a TKR', by: 'Shichman I et al., 2023', source: OVT, url: aaos(26666), access: 'login', note: '15 min', topics: ['pji-treatment-guide', 'integrated-cases-guide', 'adv-uka-guide'] },
  { id: 'aaos-interprosthetic', title: 'Fracture between two implants: total femur', by: 'Linton A et al., 2026', source: OVT, url: aaos(27538), access: 'login', note: '5 min', topics: ['arthroplasty-periprosthetic-fractures-guide', 'adv-hinge-mega-guide'] },
  /* Around the operation, and follow-up */
  { id: 'orthoinfo-clots', title: 'Preventing blood clots after orthopaedic surgery', by: 'American Academy of Orthopaedic Surgeons', source: 'OrthoInfo', url: 'https://www.orthoinfo.org/recovery/preventing-blood-clots-after-orthopaedic-surgery-video/', access: 'free', note: 'Made for patients. Good to show in the clinic', topics: ['arthroplasty-vte-guide', 'consent-counselling-guide'] },
  { id: 'ucla-exercises', title: 'Exercises, stairs, bed and car after knee or hip replacement', by: 'UCLA Health', source: 'UCLA Health, Orthopaedic Surgery', url: 'https://www.uclahealth.org/medical-services/orthopedics-and-sports-medicine/orthopedic-surgery/how-prepare-orthopedic-surgery/hip-knee-replacement-exercise-activity-videos', access: 'free', note: 'Short clips for patients, separate for knee, front and back approach to the hip', topics: ['arthroplasty-rehab-guide'] },
  { id: 'sonosite-acb-ipack', title: 'Adductor canal and iPACK block with ultrasound', by: 'Teames R (John Peter Smith Hospital, Fort Worth)', source: 'FUJIFILM Sonosite webinar', url: 'https://www.sonosite.com/webinars/ultrasound-guided-adductor-canal-and-ipack-blocks-knee-surgery', access: 'free', note: 'From an ultrasound maker, and the speaker is paid by it. Watch it for the technique', topics: ['anaesthesia-eras-guide'] },
  { id: 'aaos-daa-instability', title: 'Anterior approach THR: how to keep it stable', by: 'Authors not named on the open page, 2021', source: OVT, url: aaos(23247), access: 'login', note: '20 min. Plan, capsule, cup, test', topics: ['instability-dislocation-guide', 'thr-stability-guide'] },
  { id: 'aaos-dual-mobility', title: 'Dual mobility THR to lower the risk of dislocation', by: 'Authors not named on the open page', source: OVT, url: aaos(21587), access: 'login', note: 'One implant, 91 patients, followed 6 years', topics: ['instability-dislocation-guide', 'thr-bearings-guide', 'adv-dual-mobility-guide'] },
  { id: 'aaos-rev-tka-case', title: 'Case: revision TKR, discussed from start to end', by: 'Do A (Boston University), 2024', source: OVT, url: aaos(27099), access: 'login', note: '23 min', topics: ['integrated-cases-guide', 'revision-tkr-guide'] },
  /* Arthroscopy */
  { id: 'eats-beach-chair', title: 'Shoulder arthroscopy in the beach chair position', by: 'Higgins JD, Frank RM, Hamamoto JT, Provencher MT, Romeo AA, Verma NN (Rush University), 2017', source: 'Arthroscopy Techniques, on PubMed Central', url: pmc('5621929'), access: 'free', note: '3 min. Narrated set-up: table, head, arm holder, portal marking', topics: ['scopy-positioning-guide'] },
  { id: 'eats-diagnostic-shoulder', title: 'Diagnostic shoulder arthroscopy, step by step', by: 'Crimmins IM, Mulcahey MK, O’Brien MJ (Tulane), 2019', source: 'Arthroscopy Techniques, on PubMed Central', url: pmc('6551420'), access: 'free', note: 'About 4 min. The glenoid circle, the humeral circle and the subacromial space', topics: ['scopy-portals-guide'] },
  { id: 'eats-knee-survey', title: 'Diagnostic knee arthroscopy, standard order of looking', by: 'McMillan S, Saini S, Alyea E, Ford E (Rowan University), 2017', source: ARTH, url: pmc('5621831'), access: 'free', note: 'Done with a needle scope in the clinic, but the order is the same: suprapatellar pouch, patellofemoral, gutters, notch, both compartments', topics: ['scopy-portals-guide'] },
  { id: 'eats-posteromedial-portals', title: 'Two posteromedial portals for the back of the knee', by: 'Christopher ZK, Dulle DL, Makovicka JL, Chhabra A (Mayo Clinic Arizona), 2021', source: ARTH, url: pmc('7917007'), access: 'free', note: 'How the portals are placed. The case shown is removal of a posterior knee mass', topics: ['scopy-portals-guide'] },
  { id: 'eats-sliding-knots', title: 'Sliding knots: which limb to hold and why the knot slides', by: 'Kanchanatawan W et al., 2016', source: ARTH, url: pmc('5039732'), access: 'free', note: 'Colour-coded suture limbs, shown in a Bankart repair', topics: ['scopy-sutures-anchors-guide'] },
];

export interface VideoGroup { joint: 'knee' | 'hip' | 'both' | 'scopy'; title: string; ids: string[] }

/** The video library: every video sits in exactly one group. The order is the order of the page. */
export const VIDEO_GROUPS: VideoGroup[] = [
  { joint: 'knee', title: 'Examination', ids: ['aaos-knee-exam'] },
  { joint: 'knee', title: 'TKR from start to end', ids: ['jbjs-tka-cementless', 'jomi-tka', 'aaos-ps-tka', 'aaos-robot-tka', 'jomi-mako'] },
  { joint: 'knee', title: 'Balance, rotation and patella', ids: ['aaos-gap', 'aaos-hybrid-gap', 'aaos-pco', 'aaos-lateral-release'] },
  { joint: 'knee', title: 'Varus and valgus knee', ids: ['aaos-varus', 'aaos-valgus-slide', 'aaos-valgus-epi'] },
  { joint: 'knee', title: 'Half knee', ids: ['jbjs-uka', 'aaos-uka-gap'] },
  { joint: 'knee', title: 'Revision and extensor mechanism', ids: ['jbjs-tto', 'aaos-rev-tka-removal', 'jbjs-sleeve', 'aaos-cone', 'aaos-rerev', 'aaos-rev-tka-case', 'jbjs-marlex'] },
  { joint: 'hip', title: 'Examination', ids: ['vjsm-hip-exam', 'sports-health-hip-exam'] },
  { joint: 'hip', title: 'Approaches', ids: ['jbjs-direct-superior', 'jbjs-daa', 'jbjs-abms', 'jbjs-robot-tha', 'aaos-posterolateral'] },
  { joint: 'hip', title: 'Cup, stem, length and stability', ids: ['aaos-cup-version', 'aaos-ar-tha', 'jbjs-cement-stem', 'aaos-cement-daa', 'aaos-daa-instability', 'aaos-dual-mobility'] },
  { joint: 'hip', title: 'Difficult hips', ids: ['jbjs-hemi', 'aaos-crowe4', 'aaos-perthes', 'aaos-protrusio', 'aaos-pao', 'aaos-3d-pelvis'] },
  { joint: 'hip', title: 'Revision', ids: ['jbjs-eto', 'aaos-rev-posterior', 'aaos-cement-in-cement', 'jbjs-impaction'] },
  { joint: 'both', title: 'Infection and fracture', ids: ['jbjs-spacer', 'aaos-spacer-static', 'aaos-hip-one-stage', 'aaos-uka-pji', 'aaos-interprosthetic'] },
  { joint: 'scopy', title: 'Shoulder arthroscopy: set-up and survey', ids: ['eats-beach-chair', 'eats-diagnostic-shoulder'] },
  { joint: 'scopy', title: 'Knee arthroscopy: looking and portals', ids: ['eats-knee-survey', 'eats-posteromedial-portals'] },
  { joint: 'scopy', title: 'Knots', ids: ['eats-sliding-knots'] },
  { joint: 'both', title: 'Block and antibiotic', ids: ['sonosite-acb-ipack', 'jbjs-io-abx'] },
  { joint: 'both', title: 'To show your patient', ids: ['orthoinfo-tkr', 'orthoinfo-clots', 'ucla-exercises'] }
];
export const VIDEO_MAP: Record<string, Video> = Object.fromEntries(VIDEOS.map((v) => [v.id, v]));

export const videosOf = (page: string) => VIDEOS.filter((v) => v.topics.includes(page)).sort((a, b) => Number(b.access === 'free') - Number(a.access === 'free'));
