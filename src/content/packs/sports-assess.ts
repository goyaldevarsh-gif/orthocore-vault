import { DELEE_SM_FIG } from '../courtesy';
import { cards, dodont, facts, fig, link, pack, quickFig, sequence, table, warn } from './kit';

const D10 = (f: string, pg: string) => DELEE_SM_FIG(10, 'Imaging Overview', f, pg);
const D80 = (f: string, pg: string) => DELEE_SM_FIG(80, 'Hip Diagnosis and Decision Making', f, pg);
const D81 = (f: string, pg: string) => DELEE_SM_FIG(81, 'Hip Imaging', f, pg);
const D110 = (f: string, pg: string) => DELEE_SM_FIG(110, 'Leg, Ankle, and Foot Diagnosis and Decision Making', f, pg);
const D111 = (f: string, pg: string) => DELEE_SM_FIG(111, 'Imaging of the Foot and Ankle', f, pg);

/* ------------------------------------------------------------------ which scan when */
export const sportsScanWhen = pack({
  id: 'sports-scan-when-guide', title: 'Which Scan When: X-ray, Ultrasound, CT, Bone Scan, MRI', place: 'sportsAssess', updated: '2026-12-24',
  summary: 'What each test is good at and bad at in a sports injury: X-ray first, ultrasound for tendon and muscle and moving views, CT for hidden or complex fractures, bone scan for stress injury, MRI for soft tissue',
  aliases: ['which scan', 'which imaging', 'imaging choice', 'x-ray vs mri', 'ultrasound vs mri', 'bone scan', 'scintigraphy', 'CT scan sports', 'MRI sports injury', 'occult fracture', 'normal x-ray but pain', 'imaging overview', 'radiation young athlete'],
  badges: ['DeLee & Drez ch. 10'],
  basis: 'DeLee & Drez 4e ch. 10, Imaging overview, with ch. 106, 111 and 81',
  tagline: 'Start with a clinical diagnosis. X-ray first for bone. Ultrasound or MRI for soft tissue. CT for hidden or complex fractures. Bone scan or MRI for stress injury.',
  stats: [
    ['2 views', 'The least X-ray information needed: two views at right angles', 'info', 'DeLee ch. 10: a minimum of two orthogonal views.'],
    ['30–50%', 'Of the bone width must be destroyed before an X-ray shows it', 'warn', 'DeLee ch. 10, Fig. 10-2.'],
    ['5–10%', 'Of patients cannot tolerate a standard MRI magnet (claustrophobia)', 'info', 'DeLee ch. 10.']
  ],
  look: [
    ['Ask what decision the scan will change. Many routes reach the right answer.', 'DeLee ch. 10: often there is no single right or wrong imaging algorithm.'],
    ['Think about radiation in a young athlete, MRI access, cost, and who can scan and report well.', 'DeLee ch. 10 lists these as the factors that shape the plan.']
  ],
  act: [
    ['Bone or joint injury: plain X-ray, two views, weight bearing for foot and ankle unless a fracture is suspected.', 'DeLee ch. 10 and ch. 111.'],
    ['Tendon, muscle, ligament: ultrasound or MRI. Hidden or complex fracture: CT. Stress injury: MRI or bone scan.', 'DeLee ch. 10.']
  ],
  flags: [
    ['A normal X-ray does not exclude a fracture. Repeat films, CT, MRI or a bone scan if suspicion stays high.', 'DeLee ch. 10: options when radiographs are normal and clinical suspicion is high.'],
    ['Soft-tissue injury is mostly invisible on X-ray: tendon, ligament, fluid and muscle look alike.', 'DeLee ch. 10.']
  ],
  numbers: ['Radiation: CT dose is highest where soft tissue is thick (spine, pelvis, chest). Limb CT is less of a concern', 'MRI: ask the radiologist about any implanted device by exact name before booking'],
  key: [
    ['Each test answers a different question. Pick by the tissue you suspect.', 'DeLee ch. 10: advantages and disadvantages differ by modality.'],
    ['The scan supports the examination. It does not replace it.', 'DeLee ch. 106: abnormal tendons are found on scans of people without pain.'],
    ['Tell the radiologist exactly what you are worried about, so the right protocol is used.', 'DeLee ch. 111: MRI protocol depends on the stated concern.']
  ],
  glance: [
    cards('Pick the test', ['Anchor', 'X-ray', 'First for bone and joint. Two views.', 'ok'], ['Activity', 'Ultrasound', 'Tendon, muscle, moving views, injection guide', 'ok'], ['Layers', 'CT', 'Hidden or complex fracture, joint surface, healing', 'warn'], ['Shield', 'MRI', 'Best for soft tissue, cartilage, marrow edema', 'ok']),
    sequence('Usual order', 'Examine', 'X-ray (bone, joint)', 'Soft tissue: ultrasound or MRI', 'Still hidden fracture: CT, MRI or bone scan', 'Match the result to the examination'),
    dodont(['Order two views', 'Name the structure you suspect', 'Compare with the other side when unsure'], ['Treat the scan, not the patient', 'Order MRI for every sprain', 'Assume a normal film means no fracture'])
  ],
  mistakes: [
    ['Calling a normal X-ray “no fracture”', 'Minimally displaced, incomplete or complex-area fractures are easily missed on one projection.', 'Two orthogonal views, then repeat films, CT, MRI or bone scan if suspicion stays high (DeLee ch. 10).'],
    ['Ordering MRI of a tendon that looks abnormal in a patient without matching pain', 'Many intratendinous lesions are painless.', 'Decide by symptoms and examination first (DeLee ch. 106).'],
    ['Scanning a young athlete with CT or a bone scan when MRI or ultrasound will do', 'CT and scintigraphy carry ionising radiation.', 'Choose the lower-radiation test when it can answer the question (DeLee ch. 10).']
  ],
  from: 'DeLee & Drez 4e ch. 10 (Imaging overview, Spouge) with ch. 111 (foot and ankle imaging), ch. 106 (patellar tendon) and ch. 81 (hip imaging).',
  refs: ['delee-4e-ch10', 'delee-4e-ch111', 'delee-4e-ch106'],
  verify: [
    'DeLee gives no table of sensitivity and specificity for each modality here, so none are quoted except where the chapter prints a figure.',
    'The chapter says there is often no single correct imaging algorithm. The order on this page is a summary of the advantages and limits it lists, not a guideline.',
    'Appropriateness criteria such as those of the American College of Radiology were not found in an opened book, so they are not quoted.'
  ],
  parts: [
    { id: 'pick', title: 'Pick the test', blocks: [
      quickFig('sp-img-multimodal-navicular', 'Navicular stress reaction shown by several tests: bone scan with blood flow, blood pool and delayed views (A), and ultrasound, Doppler, CT and fat-suppressed MRI of the tendon (B). MRI alone would have made the diagnosis efficiently.', D10('10-35', '124')),
      table('Which one, and when', ['Test', 'Best for', 'Main limits'], [
        ['X-ray', 'First look at any bone or joint injury. Cheap and widely available', 'Misses early or incomplete fractures. 30–50% of bone width must be lost to show. Soft tissue not shown'],
        ['Ultrasound', 'Tendon, muscle, ligament, soft-tissue masses. Moving (dynamic) views. No radiation. Injection guide', 'Needs a skilled operator. Small field. Bone shown only by its surface'],
        ['CT', 'Hidden fractures, complex or joint-surface fractures, bone healing, hardware problems', 'Radiation dose, highest where soft tissue is thick. Weaker for soft tissue'],
        ['Bone scan', 'Very sensitive for bone stress. High negative predictive value: a normal scan excludes most bone conditions. Whole skeleton in one test', 'Non-specific. Physes can hide disease in children. Radiation including gonads'],
        ['MRI', 'Best soft-tissue contrast: muscle, tendon, ligament, cartilage, marrow. No radiation. Any plane', 'Cost and access. 5–10% claustrophobia. Device safety must be checked']
      ], 'Source: DeLee & Drez ch. 10 (advantages and disadvantages of each modality).')
    ], more: [
      facts(
        ['Radiographs are the base for the first evaluation of almost every bone and joint problem, and are very specific in acute trauma.', 'DeLee ch. 10.'],
        ['For a high clinical suspicion of fracture with normal films, the options are repeat films, CT, MRI or a bone scan.', 'DeLee ch. 10.'],
        ['Bone scan has a high negative predictive value but can be falsely negative. A radiographically hidden femoral fracture was missed on a bone scan and shown by CT.', 'DeLee ch. 10, Fig. 10-34.']
      )
    ] },
    { id: 'xray', title: 'X-ray: what it shows and misses', blocks: [
      fig('sp-img-xray-views', 'Two views of the same wrist: a midcarpal dislocation is obvious on the lateral view and subtle on the AP view.', D10('10-1', '111')),
      fig('sp-img-xray-falseneg', 'Lymphoma of bone: a small area of bone loss on the X-ray (left, arrow), but the marrow tumour is large on MRI (middle and right).', D10('10-2', '111'))
    ], more: [
      facts(
        ['Dislocations and fractures can be missed on one view, especially when they are minimally displaced, incomplete or in a complex area.', 'DeLee ch. 10.'],
        ['Early bone-destroying disease such as infection or tumour is often falsely negative on films.', 'DeLee ch. 10.'],
        ['Foot and ankle films should be weight bearing unless a fracture is suspected. If a Lisfranc injury is suspected and the first non-weight-bearing films are normal, repeat with weight bearing to look for widening of the tarsometatarsal joints.', 'DeLee ch. 111.']
      ),
      link('/topic/trauma-foot-assess-guide', 'Foot series and alignment lines'),
      link('/topic/trauma-wrist-xray-guide', 'Wrist X-ray')
    ] },
    { id: 'ultrasound', title: 'Ultrasound: tendon and moving views', blocks: [
      fig('sp-img-us-dynamic', 'Complete Achilles rupture on ultrasound. In the neutral position the gap between torn ends is 2.8 cm (left); in plantar flexion the ends come together (right).', D10('10-17', '117')),
      fig('sp-img-us-anisotropy', 'Anisotropy: the same biceps tendon looks bright when the probe is at 90° to it (left) and falsely dark when angled (right). A dark tendon is not always a diseased tendon.', D10('10-18', '117'))
    ], more: [
      facts(
        ['Ultrasound is often the first test for tendon, muscle and ligament injuries and soft-tissue masses.', 'DeLee ch. 10.'],
        ['It is dynamic, has no known harmful effect, has high spatial resolution, and Doppler is available at the push of a button.', 'DeLee ch. 10.'],
        ['It is the test of choice for peroneal tendon subluxation. It shows tendon apposition in Achilles rupture and trapping of the flexor hallucis longus tendon.', 'DeLee ch. 111.'],
        ['Limits: long learning curve, depends on the operator, small field of view. Fat makes the deeper structures harder to see.', 'DeLee ch. 10 and ch. 111.']
      ),
      link('/topic/sports-achilles-rupture-guide', 'Achilles rupture')
    ] },
    { id: 'ct-mri', title: 'CT and MRI', blocks: [
      fig('sp-img-ct-hamate', 'Hook of hamate fracture invisible on X-ray and clear on CT (arrows).', D10('10-25', '119')),
      fig('sp-img-ct-plateau', 'CT reformats of a comminuted tibial plateau fracture with depression of the joint surface.', D10('10-24', '119')),
      fig('sp-img-mri-knee-protocol', 'A standard knee MRI protocol: several sequences and planes, each adds information.', D10('10-42', '130'))
    ], more: [
      facts(
        ['CT has superb spatial resolution. It is the adjunct to X-ray for hidden and comminuted or joint-surface fractures and for judging healing and hardware.', 'DeLee ch. 10.'],
        ['In the hindfoot, CT is recommended to judge joint congruity after trauma, and it shows cystic osteochondral talar lesions well.', 'DeLee ch. 111.'],
        ['MRI has the highest soft-tissue contrast, needs no ionising radiation and can be done in any plane. Gadolinium allergy is rare and does not cross-react with iodinated CT contrast.', 'DeLee ch. 10.'],
        ['About 5–10% have claustrophobia. Orthopaedic implants are usually not ferromagnetic, but give the radiologist the exact name and maker of any implanted device before the scan.', 'DeLee ch. 10.'],
        ['For the foot and ankle, tell the radiologist the exact area. A small field of view gives better images, so a whole-foot scan is worse for the forefoot.', 'DeLee ch. 111.']
      ),
      link('/topic/scopy-mri-read-guide', 'Read a knee MRI'),
      link('/topic/scopy-shoulder-mri-read-guide', 'Read a shoulder MRI')
    ] },
    { id: 'region', title: 'By region: where to go next', blocks: [
      table('Which one, and when', ['Problem', 'First', 'Then'], [
        ['Hip and groin pain', 'AP pelvis and a lateral view', 'MR arthrogram if an impingement or labral problem is likely'],
        ['Ankle sprain with bone pain, or high ankle injury', 'Weight-bearing ankle X-ray', 'MRI for syndesmosis, talar dome or ligament question'],
        ['Heel cord or peroneal problems', 'X-ray of the foot', 'Ultrasound (moving) or MRI'],
        ['Patellar tendon pain', 'X-ray', 'Ultrasound or MRI only after 3 months of failed treatment'],
        ['Stress injury', 'X-ray (often normal)', 'MRI or bone scan'],
        ['Hidden fracture', 'Two-view X-ray', 'CT, MRI or bone scan']
      ], 'Source: DeLee & Drez ch. 10, 106, 111 and 81, summarised.')
    ], more: [
      link('/topic/sports-hip-groin-guide', 'Hip and groin pain in the athlete'),
      link('/topic/sports-foot-ankle-assess-guide', 'Foot and ankle: examine and image'),
      link('/topic/sports-bone-stress-guide', 'Stress fractures: which scan'),
      link('/topic/sports-patellar-tendinopathy-guide', 'Patellar tendon: when to scan')
    ] }
  ]
});

/* ------------------------------------------------------------------ hip and groin */
export const sportsHipGroin = pack({
  id: 'sports-hip-groin-guide', title: 'Hip and Groin Pain in the Athlete: Examine and Image', place: 'sportsAssess', updated: '2026-12-24',
  summary: 'Where the pain is, the C sign, the impingement and log-roll tests with photographs, the hip range of motion table, which X-ray views, and when to order an MR arthrogram',
  aliases: ['groin pain athlete', 'hip pain athlete', 'femoroacetabular impingement', 'FAI', 'labral tear', 'FADIR', 'FABER', 'log roll', 'C sign', 'athletic pubalgia', 'sports hernia', 'osteitis pubis', 'snapping hip', 'MR arthrogram hip', 'hip x-ray views', 'Dunn view', 'false profile', 'center edge angle', 'alpha angle', 'femoral neck stress fracture'],
  badges: ['DeLee & Drez ch. 80, 81'],
  basis: 'DeLee & Drez 4e ch. 80 (Hip diagnosis and decision making) and ch. 81 (Hip imaging)',
  tagline: 'Ask the patient to point. Deep C-shaped pain is the joint. Use the log roll, then the impingement tests. X-ray first, MR arthrogram if impingement or labrum is suspected.',
  stats: [
    ['C sign', 'Hand cupped over the greater trochanter: deep hip joint pain until proven otherwise', 'info', 'DeLee ch. 80: most characteristic of deep interior hip pain.'],
    ['Log roll', 'The most specific test for intra-articular hip disease', 'info', 'DeLee ch. 80.'],
    ['60–100%', 'Range of MR arthrogram sensitivity for labral tears: a normal scan does not rule one out', 'warn', 'DeLee ch. 81.']
  ],
  look: [
    ['Ask the patient to point with one finger. Groin and deep C-shaped pain: joint. Outer thigh: trochanter. Midline over the symphysis: pubis. Lower abdomen: hernia.', 'DeLee ch. 80, Fig. 80-1.'],
    ['Examine the abdomen, spine and sacroiliac joint too. Gut, urinary, nerve and blood-vessel problems can look like hip pain.', 'DeLee ch. 80.']
  ],
  act: [
    ['Test the joint: log roll, then flexion–adduction–internal rotation (impingement). Compare the sides.', 'DeLee ch. 80.'],
    ['Standing AP pelvis and a second view. Add an MR arthrogram if the history and tests suggest impingement or labrum.', 'DeLee ch. 80 and 81.']
  ],
  flags: [
    ['Fever, night sweats, weight loss, cancer history or immune compromise: look for infection or tumour first.', 'DeLee ch. 80: review-of-systems red flags.'],
    ['Activity-related groin pain that eases with rest: femoral neck stress fracture is possible. The superior-lateral (tension) side needs surgery to prevent nonunion or displacement.', 'DeLee ch. 80.']
  ],
  numbers: ['Hip range (average): flexion 115°, abduction 50°, adduction 30°, internal and external rotation 45°', 'Pelvic sag more than 2 cm on the same side: positive Trendelenburg'],
  key: [
    ['The site of pain narrows the cause before any test is done.', 'DeLee ch. 80: location of pain aids diagnosis.'],
    ['Painful limited internal rotation is the common sign of an intra-articular problem.', 'DeLee ch. 80: decreased internal rotation is a sign of internal hip pathology.'],
    ['Many groin problems exist side by side: joint, muscle, pubis, hernia. Name each possible source.', 'DeLee ch. 80, Box 80-1.']
  ],
  glance: [
    cards('Where it hurts', ['CircleDot', 'Groin / C sign', 'Joint: osteoarthritis, labrum, impingement', 'danger'], ['Layers', 'Outer thigh', 'Trochanteric bursitis or abductor problem', 'warn'], ['Activity', 'Symphysis', 'Osteitis pubis', 'warn'], ['AlertTriangle', 'Lower abdomen', 'Athletic hernia (athletic pubalgia)', 'warn']),
    sequence('Work-up', 'Point to the pain', 'Gait, range, log roll', 'Impingement tests', 'AP pelvis + second view', 'MR arthrogram if suspected'),
    dodont(['Compare both hips', 'Do the painful test last', 'Look at spine and abdomen'], ['Stop at “groin strain”', 'Trust a normal MRA to exclude a tear', 'Miss a stress fracture in a runner'])
  ],
  mistakes: [
    ['Treating C-sign pain as trochanteric bursitis', 'A hand cupped over the trochanter marks deep joint pain, not the bursa.', 'Complete the intra-articular examination (DeLee ch. 80).'],
    ['Examining the painful movement first', 'It stops the examination early.', 'Leave the painful spot and provocative tests until last (DeLee ch. 80).'],
    ['Ruling out a labral tear because the MR arthrogram is normal', 'Sensitivity ranges from 60% to 100%, specificity 44% to 100%.', 'Arthroscopy remains the gold standard (DeLee ch. 81).']
  ],
  from: 'DeLee & Drez 4e ch. 80 (Brooks, Redmond, Domb) and ch. 81 (Buconi, Montano, McMillan, Cosme).',
  refs: ['delee-4e-ch80', 'delee-4e-ch81'],
  verify: [
    'No sensitivity or specificity is printed for the individual physical tests, so none are quoted.',
    'The Dial test thresholds are not repeated here because the printed text and wording could not be checked against a second source.',
    'Sports hernia and osteitis pubis are named in the chapter’s differential, but treatment is not covered in the opened pages.',
    'Normal ranges of the hip angles are given by the chapter’s own cited papers, not a table of sport-specific norms.'
  ],
  parts: [
    { id: 'where', title: 'Where it hurts', blocks: [
      quickFig('sp-hip-pain-map', 'Where the pain is helps the diagnosis: 1 inside the joint (osteoarthritis, labrum), 2 outer hip (trochanteric bursitis, abductor contracture), 3 symphysis (osteitis pubis), 4 lower abdomen (athletic hernia).', D80('80-1', '935')),
      fig('sp-hip-c-sign', 'The C sign: thumb and index finger cupped around the outer thigh point to deep hip joint pain.', D80('80-2', '937'))
    ], more: [
      facts(
        ['The L3 nerve mostly supplies the hip joint, so pain can run down the front and inner thigh to the knee. Do not confuse this with compression of the lateral femoral cutaneous nerve (meralgia paraesthetica).', 'DeLee ch. 80: Hilton’s law and L3 supply.'],
        ['Snapping heard on walking suggests iliopsoas. A visible outer snap suggests the iliotibial band.', 'DeLee ch. 80.'],
        ['Trendelenburg: a pelvic sag of more than 2 cm on the same side points to an abductor problem.', 'DeLee ch. 80.']
      ),
      table('Groin pain: what to think of (DeLee Box 80-1, grouped)', ['Group', 'Examples'], [
        ['Soft tissue', 'Bursitis (trochanteric, iliopsoas), snapping hip, adductor / iliopsoas / hamstring strain, hernias including athletic pubalgia'],
        ['Bone', 'Stress fracture (pelvic, sacral, femoral neck), osteitis pubis, osteonecrosis, avulsion fractures in the young'],
        ['Joint', 'Labral tear, femoroacetabular impingement, loose body, chondral injury, ruptured ligamentum teres, osteoarthritis'],
        ['Nerve', 'Obturator, ilioinguinal, pudendal, femoral, lateral femoral cutaneous, sciatic'],
        ['Other', 'Infection, slipped capital femoral epiphysis, Perthes disease']
      ], 'Source: DeLee & Drez ch. 80, Box 80-1.'),
      link('/topic/hip-examination-guide', 'Hip examination: gait, Trendelenburg and range'),
      link('/topic/sports-strain-guide', 'Adductor and hamstring strains')
    ] },
    { id: 'tests', title: 'The tests', blocks: [
      fig('sp-hip-logroll', 'Log roll: with the hip and knee neutral, roll the leg in and out. Pain with rotation at the hip is specific for intra-articular disease.', D80('80-4', '938')),
      fig('sp-hip-fadir', 'Anterior impingement test: flexion, adduction and internal rotation. The most sensitive test for intra-articular pathology.', D80('80-5', '939')),
      fig('sp-hip-posterior-imp', 'Posterior impingement: extension with external rotation, lying with the hip over the end of the table.', D80('80-6', '939')),
      fig('sp-hip-abd-ext-er', 'Abduction, extension and external rotation: pain points to anterior instability or ligamentum teres pathology.', D80('80-8', '940')),
      table('Hip tests at a glance', ['Test', 'How', 'Positive means'], [
        ['Log roll', 'Gently roll the extended leg in and out', 'Pain: intra-articular disease. Most specific'],
        ['Stinchfield', 'Resisted flexion, gradually increased', 'Pain: joint or iliopsoas'],
        ['Heel strike', 'Strike the heel with a fist', 'Axial load on the hip reproduces pain'],
        ['Anterior impingement', 'Flex, adduct, internally rotate', 'Pain: intra-articular problem. Most sensitive. Compare the other side'],
        ['Posterior impingement', 'Hip extended, externally rotate', 'Posterior labral problem, excess acetabular anteversion or degenerative change'],
        ['FABER (Patrick)', 'Figure-of-four: flex, abduct, externally rotate', 'Back pain: sacroiliac. Outer pain: lateral impingement. Groin pain: iliopsoas'],
        ['McCarthy', 'Both hips fully flexed, then extend the painful hip in external then internal rotation', 'Reproduction of the original pain: labral problem'],
        ['Scour', 'Flex the hip and point the knee to the shoulder, take it through its arc', 'Catches or bumps: suggests impingement'],
        ['Thomas', 'Flex one hip, lower the other leg to the table', 'Cannot lower it: flexion contracture. A pop may mean a labral tear'],
        ['Abduction–extension–external rotation', 'Side-lying, hip extended and abducted 30° then flexed to full extension', 'Pain: ligamentum teres or anterior capsule instability'],
        ['Ober', 'Side-lying, abduct then release the hip', 'Delay in return: iliotibial band (extension) or gluteus medius / maximus tightness (flexion / neutral)']
      ], 'Source: DeLee & Drez ch. 80.')
    ], more: [
      fig('sp-hip-troch-palp', 'Palpating the greater trochanter: pain here points to trochanteric bursitis or gluteus medius pathology.', D80('80-3', '937')),
      table('Average hip range of motion (Table 80-1)', ['Movement', 'Degrees'], [
        ['Flexion', '115'], ['Abduction', '50'], ['Adduction', '30'], ['Internal rotation', '45'], ['External rotation', '45']
      ], 'Source: DeLee & Drez ch. 80, Table 80-1.'),
      facts(
        ['Hip range is best measured with the patient supine. Rotation is tested at 90° of flexion to stabilise the pelvis.', 'DeLee ch. 80.'],
        ['In femoroacetabular impingement, internal rotation in flexion is limited and painful. Range in the flexed hip is often better after the impingement is relieved.', 'DeLee ch. 80.'],
        ['The femoral nerve stretch test is done prone with the knee flexed. Nerve-type pain points to a femoral nerve problem and not the hip joint.', 'DeLee ch. 80.']
      )
    ] },
    { id: 'xray', title: 'Hip X-ray views', blocks: [
      fig('sp-hip-ap-features', 'Standing AP pelvis, with the features to check marked 1–10: leg length, neck-shaft angle, trabecular pattern, acetabular inclination, centre-edge angle, joint space, lateralisation, head shape, cup depth and wall orientation.', D81('81-2', '943')),
      fig('sp-hip-dunn-position', 'Dunn view positions: hip flexed 90° (A) with both legs abducted 20°. The 45° version is a modified Dunn view.', D81('81-4', '944')),
      fig('sp-hip-falseprofile-pos', 'False-profile view: standing with the pelvis turned 65° to the cassette.', D81('81-6', '944')),
      table('Which view, and why', ['View', 'Position', 'Shows'], [
        ['Standing AP pelvis', 'Standing, feet internally rotated 15°, tube about 120 cm; coccyx in line with the symphysis, 1–3 cm gap', 'Acetabular version, centre-edge angle, joint space, leg length'],
        ['Cross-table lateral', 'Supine, other hip flexed out of the way, leg internally rotated 15°', 'Front of the head-neck junction (cam)'],
        ['Dunn 45° or 90°', 'Supine, hip flexed 45° or 90°, abducted 15–20°', 'Head sphericity for cam impingement'],
        ['Frog-leg lateral', 'Supine, hip abducted 45°, knee flexed 30–40°', 'Head-neck offset, alpha angle'],
        ['False-profile', 'Standing, affected hip against the cassette, pelvis rotated 65°', 'Front coverage of the head']
      ], 'Source: DeLee & Drez ch. 81.')
    ], more: [
      table('Measurements and normal values', ['Measure', 'Value printed in DeLee ch. 81'], [
        ['Functional leg length difference', 'More than 2.0 cm is a functional discrepancy (iliac crest line on AP)'],
        ['Neck-shaft angle', 'Normal 125–140°. Below 125° coxa vara, above 140° coxa valga'],
        ['Lateral centre-edge angle', 'Normal 22–42° in adults. Below 26° may mean poor head coverage'],
        ['Anterior centre-edge angle (false-profile)', 'Below 20° can mean structural instability'],
        ['Acetabular inclination (Tönnis)', 'Normal 0–10°. More than 10°: instability. Less than 0°: pincer-type impingement'],
        ['Alpha angle', 'More than 42° suggests head-neck offset deformity (cam). Described on axial MRI and also used on lateral films'],
        ['Hip centre', 'More than 10 mm from head to ilioischial line: lateralised']
      ], 'Source: DeLee & Drez ch. 81.')
    ] },
    { id: 'mri', title: 'MR arthrogram and MRI', blocks: [
      fig('sp-hip-mri-labrum', 'Labral tear: a large hypertrophic superior labrum on MRI (arrows).', D81('81-9', '948')),
      fig('sp-hip-mri-neck-stress', 'Femoral neck stress fracture: medial neck cortical thickening and oedema (A) and an incomplete fracture line on fat-suppressed imaging (B).', D81('81-18', '950')),
      table('Which one, and when', ['Question', 'Test', 'Note'], [
        ['Arthritis, shape, version, offset', 'Standing AP pelvis plus lateral view, false-profile', 'First test for every adult with chronic hip pain'],
        ['Labral tear, cartilage, loose body', 'MR arthrogram', 'Better than plain MRI for these. Sensitivity 60–100%, specificity 44–100% against arthroscopy'],
        ['Stress fracture, muscle tear, sprain, avascular necrosis', 'MRI', 'Femoral neck stress fracture: tension side needs surgery'],
        ['Complex fracture, acetabular version', 'CT', 'DeLee describes CT for version and impingement, but MRA is more commonly used']
      ], 'Source: DeLee & Drez ch. 80 and 81.')
    ], more: [
      facts(
        ['Labral tears are most often anterosuperior or posterosuperior. In younger patients the cause is often a twist injury. In patients under 50 the cause is often impingement.', 'DeLee ch. 81.'],
        ['A negative MR arthrogram does not fully exclude a labral tear. Arthroscopy is the gold standard.', 'DeLee ch. 81.'],
        ['The anterosuperior cleft and the sublabral sulcus are normal variants. Do not call them tears.', 'DeLee ch. 81, Fig. 81-8.']
      ),
      link('/topic/sports-bone-stress-guide', 'Stress fractures: compression and tension sides')
    ] }
  ]
});

/* ------------------------------------------------------------------ foot and ankle */
export const sportsFootAnkleAssess = pack({
  id: 'sports-foot-ankle-assess-guide', title: 'Foot and Ankle in the Athlete: Examine and Image', place: 'sportsAssess', updated: '2026-12-24',
  summary: 'Where the swelling is, which tendon, cavovarus and flat foot, the heel-rise and gastrocnemius tests, weight-bearing X-rays, and when to use ultrasound or MRI for tendon, ligament and talar dome',
  aliases: ['foot ankle exam', 'ankle exam athlete', 'heel rise test', 'Silfverskiold', 'gastrocnemius contracture', 'cavovarus', 'pes planus', 'peroneal tendon', 'posterior tibial tendon', 'anterior tibial tendon rupture', 'Lisfranc bruising', 'osteochondral lesion talus', 'OLT', 'weight bearing x-ray ankle', 'ankle MRI', 'foot MRI', 'Achilles MRI'],
  badges: ['DeLee & Drez ch. 110, 111'],
  basis: 'DeLee & Drez 4e ch. 110 (Leg, ankle and foot diagnosis and decision making) and ch. 111 (Imaging of the foot and ankle)',
  tagline: 'Look at where the swelling is, test each tendon alone, compare with the other side. Weight-bearing X-rays first. Ultrasound for moving tendons, MRI for ligament, tendon and talar dome.',
  stats: [
    ['Both feet', 'Always expose and compare both lower limbs below the knee', 'info', 'DeLee ch. 110: comparison with the other side is critical.'],
    ['Weight bearing', 'X-rays are taken standing unless a fracture is suspected', 'info', 'DeLee ch. 111.'],
    ['>3 mm', 'Fluid ring around the peroneal tendons on MRI: suggests real tenosynovitis', 'info', 'DeLee ch. 111.']
  ],
  look: [
    ['Swelling site points to the tendon. Behind the medial malleolus: posterior tibial. Directly behind the heel: Achilles. Behind the lateral malleolus: peroneals. Central forefoot: think stress fracture.', 'DeLee ch. 110, Fig. 110-1.'],
    ['Plantar bruising after a midfoot injury is strongly linked with Lisfranc injury. Calluses over the fifth metatarsal point to a cavovarus foot.', 'DeLee ch. 110.']
  ],
  act: [
    ['Test each tendon alone against resistance and with a single heel rise. Compare with the other side. Check pulses and the five nerves.', 'DeLee ch. 110.'],
    ['Palpate last, centripetally and lightly in acute injury. Then X-ray standing, and add ultrasound or MRI for the structure in question.', 'DeLee ch. 110 and 111.']
  ],
  flags: [
    ['A midfoot injury with normal non-weight-bearing films: repeat standing views to look for a Lisfranc gap.', 'DeLee ch. 111.'],
    ['Foot drop with exercise that goes away at rest: exertional compartment syndrome. Numbness that is there at rest: nerve entrapment.', 'DeLee ch. 110.']
  ],
  numbers: ['Ankle dorsiflexion 10–23°, plantar flexion 23–48°', 'Great toe dorsiflexion 45–90°. Subtalar inversion 5–50°, eversion 5–26°', 'Achilles normal thickness about 7 mm (front to back) on MRI'],
  key: [
    ['One weak tendon, with the neighbours working, points to a tendon rupture. Weak groups of muscles with numbness point to a nerve.', 'DeLee ch. 110.'],
    ['Plantar-flexion power can stay near normal after a complete Achilles rupture because other tendons help.', 'DeLee ch. 110: do the single-limb heel rise.'],
    ['Do not rely on MRI alone for peroneal tendon disease. Intermediate signal is common in healthy people.', 'DeLee ch. 111.']
  ],
  glance: [
    cards('Swelling site', ['Activity', 'Behind medial malleolus', 'Posterior tibial tendon', 'warn'], ['Anchor', 'Behind heel', 'Achilles tendon', 'warn'], ['Activity', 'Behind lateral malleolus', 'Peroneal tendons', 'warn'], ['AlertTriangle', 'Central forefoot', 'Stress fracture', 'danger']),
    sequence('Work-up', 'Inspect both legs', 'Gait and alignment', 'Pulses, nerves, strength', 'Range, then palpate', 'Standing X-ray, then MRI or ultrasound'),
    dodont(['Compare sides', 'Single heel rise', 'Order standing films', 'State the structure to the radiologist'], ['Palpate first', 'Trust bruising alone', 'MRI a sprain without a question', 'Call a split peroneus brevis from MRI alone'])
  ],
  mistakes: [
    ['Testing the heel rise on both legs at once', 'The healthy leg takes over and hides the weak tendon.', 'Lift the good leg and test the injured one alone (DeLee ch. 110, Fig. 110-8).'],
    ['Taking only non-weight-bearing films for a midfoot sprain', 'Tarsometatarsal widening only appears under load.', 'Repeat standing films (DeLee ch. 111).'],
    ['Calling a bright tendon on MRI torn', 'Fluid and intermediate signal near the fibular tip can be the magic angle effect.', 'Check on more than one image and with the examination (DeLee ch. 111).']
  ],
  from: 'DeLee & Drez 4e ch. 110 (Foot and ankle diagnosis; Kadakia and others) and ch. 111 (Imaging of the foot and ankle; Kadakia).',
  refs: ['delee-4e-ch110', 'delee-4e-ch111'],
  verify: [
    'No sensitivity values are given for the individual physical tests (anterior drawer, talar tilt) in the opened pages, so none are quoted. See the ankle sprain page for the sourced grades.',
    'Normal ranges of motion vary a lot between people, as the chapter says. Asymmetry matters more than the absolute value.',
    'MRI signal criteria for peroneal and anterior tibial tendons come from cited papers read through the chapter, not from the original studies.'
  ],
  parts: [
    { id: 'look', title: 'Look: swelling, bruising, alignment', blocks: [
      quickFig('sp-ankle-plantar-ecchymosis', 'Plantar bruising (arrow) after a midfoot injury should raise suspicion of a Lisfranc injury. After 24 hours the swelling is diffuse and the sign is less useful.', D110('110-3', '1325')),
      fig('sp-ankle-cavovarus', 'Cavovarus foot: heel varus is visible from the front (A), the varus heel from behind (B) and the high arch from the side (C).', D110('110-4', '1326')),
      fig('sp-ankle-pes-planus', 'Left posterior tibial dysfunction in a long-standing flat foot: the valgus is clearly worse on the left.', D110('110-5', '1326'))
    ], more: [
      facts(
        ['Bruising along the back of the heel after an Achilles rupture sits low because of gravity. Look higher for the rupture site, for example with a Thompson test.', 'DeLee ch. 110.'],
        ['A callus over the fifth metatarsal base and head suggests a cavovarus foot. Think of this in ankle sprains, instability, fifth metatarsal fractures and peroneal tendon disease. A broad plantar forefoot callus may mean tight calf (equinus).', 'DeLee ch. 110.'],
        ['A lump at the front of the ankle after a rupture of the anterior tibial tendon can be mistaken for a tumour. The tendon draws up and bunches.', 'DeLee ch. 110, Fig. 110-2.'],
        ['Steppage gait: foot drop. Calcaneus gait: weak calf after a chronic Achilles rupture. Short stance on the sore side: antalgic gait.', 'DeLee ch. 110.']
      ),
      link('/topic/trauma-foot-assess-guide', 'Foot series and alignment lines'),
      link('/topic/trauma-midfoot-lisfranc-guide', 'Lisfranc injury')
    ] },
    { id: 'test', title: 'Test: strength, range, stability', blocks: [
      fig('sp-ankle-heelrise', 'Single-limb heel rise isolates the posterior tibial tendon. A double heel rise (A) hides the weakness because the other leg compensates. Lift the good leg (B). Valid for the posterior tibialis only if the Achilles is intact.', D110('110-8', '1328')),
      fig('sp-ankle-gastroc-test', 'Dorsiflexion with the knee straight (A) and bent (B). If range improves with the knee bent, the gastrocnemius is tight. If not, both gastrocnemius and soleus are tight.', D110('110-9', '1328')),
      table('Which tendon, which test', ['Structure', 'Test', 'What you find'], [
        ['Achilles', 'Thompson test, single heel rise, extra dorsiflexion', 'A chronic rupture shows more dorsiflexion and weak heel rise'],
        ['Posterior tibial', 'Single-limb heel rise', 'Cannot rise or cannot invert the heel'],
        ['Anterior tibial', 'Heel walking, compare the front of the ankle', 'Weakness; lump at the front of the ankle in chronic rupture'],
        ['Peroneals', 'Resisted eversion with the other hand on the tendon', 'Pain or loss of continuity behind the fibula'],
        ['Lateral ligaments', 'Anterior drawer (ATFL), varus talar tilt in dorsiflexion (CFL)', 'Compare the sides. Fluoroscopy helps for subtalar or Chopart laxity'],
        ['Syndesmosis', 'Mid-calf squeeze, external rotation stress', 'Pain over the joint line above the ankle']
      ], 'Source: DeLee & Drez ch. 110.')
    ], more: [
      facts(
        ['Passive range should be present even when active range is limited after trauma. If a joint will not move at all, think of a dislocation, subluxation or locked joint, and image.', 'DeLee ch. 110.'],
        ['Loss of 5° of dorsiflexion may be a 50% loss of useful dorsiflexion, because dorsiflexion is only about a quarter to a half of the plantar flexion range.', 'DeLee ch. 110, Fig. 110-11.'],
        ['Inversion is greater than eversion. A cavus foot has little eversion left to compensate. A flat foot copes better.', 'DeLee ch. 110, Fig. 110-12.'],
        ['The sinus tarsi is tender in many normal feet. Only a side-to-side difference counts.', 'DeLee ch. 110.'],
        ['Fatigue the muscle with repeated heel rises to find subtle weakness that a single manual test misses.', 'DeLee ch. 110.']
      ),
      link('/topic/sports-ankle-sprain-guide', 'Drawer and tilt tests, grades, syndesmosis'),
      link('/topic/sports-achilles-rupture-guide', 'Thompson test')
    ] },
    { id: 'xray', title: 'X-ray: standing views', blocks: [
      fig('sp-ankle-ap-xray', 'Standing AP ankle: medial malleolus, incisura fibularis, plafond and lateral malleolus.', D111('111-1', '1332')),
      fig('sp-foot-lat-xray', 'Standing lateral foot: talus, calcaneus, navicular, cuboid and medial cuneiform.', D111('111-2', '1332')),
      fig('sp-foot-ap-xray', 'Standing AP foot: talus, navicular, cuneiforms, metatarsals, sesamoids and phalanges.', D111('111-3', '1332'))
    ], more: [
      facts(
        ['Radiographs are the first test for arthritis, osteonecrosis, tumour, nonunion or trauma. Take them weight bearing, because alignment may explain the pain even when the bones look normal.', 'DeLee ch. 111.'],
        ['CT is the follow-up for intra-articular hindfoot fractures and for osteochondral cysts of the talus, and it is better than plain films for judging a fusion.', 'DeLee ch. 111.']
      )
    ] },
    { id: 'mri', title: 'MRI and ultrasound by structure', blocks: [
      quickFig('sp-ankle-mri-axial-tendons', 'Axial T1 MRI at the distal leg with every tendon named. A normal tendon is dark (low signal) on every sequence.', D111('111-4', '1332')),
      fig('sp-ankle-mri-peroneal-split', 'Split tear of the peroneus brevis (arrowheads) with the normal longus behind it (arrow).', D111('111-15', '1337')),
      fig('sp-ankle-mri-peroneal-tendinosis', 'Severe peroneus brevis tendinosis: thick tendon with intermediate signal on several images.', D111('111-14', '1337')),
      fig('sp-ankle-mri-atfl', 'The anterior talofibular ligament (arrow) on axial T1 (A) and fat-saturated T2 (B).', D111('111-18', '1339')),
      fig('sp-ankle-mri-olt-typical', 'Osteochondral lesion of the talus: the typical central dark lesion on T1.', D111('111-19', '1340')),
      fig('sp-ankle-mri-olt-unstable', 'Unstable osteochondral lesion: bright fluid undercuts the fragment on fat-saturated T2.', D111('111-20', '1340')),
      table('Which one, and when', ['Structure', 'Best test', 'What counts as disease'], [
        ['Achilles tendon', 'MRI or ultrasound', 'Fusiform thickening and intermediate signal: tendinosis. Fluid-bright gap through the tendon: acute rupture. Normal thickness about 7 mm'],
        ['Peroneal tendons', 'Ultrasound for subluxation. MRI for tears', 'Intermediate signal on three consecutive images (92% sensitive for relevant disease). Fluid more than 3 mm wide. Split brevis'],
        ['Anterior tibial tendon', 'Ultrasound or MRI', 'Tendon over 5 mm in the last 3 cm: 94% sensitive for tendinosis. Gap: complete tear'],
        ['Posterior tibial tendon', 'Examination first. MRI if debridement is considered or onset is sudden', 'Fluid around the tendon is sensitive but not specific (22% of normal ankles). Bright gap or absent tendon: rupture'],
        ['Lateral ligaments', 'MRI for the unclear case', 'Grade I: oedema. Grade II: partial tear, increased signal. Grade III: absent or discontinuous'],
        ['Talar dome', 'MRI, CT for cysts', 'Dark lesion on T1. Fluid under the fragment or a cyst: unstable'],
        ['Heel pain', 'Examination. MRI only to exclude other causes', 'Plantar fascia thicker than about 7–8 mm at the heel with bright signal. Normal up to 4 mm'],
        ['Nerve problems', 'Examination. MRI to exclude a mass', 'Tarsal tunnel mass. Morton neuroma over 5 mm: sensitivity 76–87%']
      ], 'Source: DeLee & Drez ch. 111.')
    ], more: [
      facts(
        ['The “magic angle” effect near the fibular tip can make normal tendons look bright. Check more than one image.', 'DeLee ch. 111.'],
        ['The peroneus quartus is a normal extra tendon in 13–26% of people. It has its own muscle belly and must not be taken for a split tear.', 'DeLee ch. 111.'],
        ['A small bright area at the Achilles insertion is normal fat. The plantaris can be intact after an Achilles rupture and be mistaken for a partial tear.', 'DeLee ch. 111.'],
        ['MRI is not advised routinely for nerve compression. Its main use is to rule out a mass in the tarsal tunnel.', 'DeLee ch. 111.'],
        ['Early osteochondral lesions may show only low T1 signal and must not be confused with bone bruising. In arthritis, judge the whole joint before calling it an osteochondral lesion.', 'DeLee ch. 111.']
      ),
      warn('A patient with arthritis and talar cartilage damage does not have the same disease or treatment as a young athlete with an osteochondral lesion.'),
      link('/topic/sports-ankle-sprain-guide', 'Ankle sprain'),
      link('/topic/sports-achilles-tendinopathy-guide', 'Achilles tendinopathy')
    ] }
  ]
});
