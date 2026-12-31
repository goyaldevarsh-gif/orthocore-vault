import { APLEY_FIG, INSALL_FIG } from '../courtesy';
import { cards, dodont, facts, fig, ifthen, link, p, pack, pearl, quickFig, sequence, table, warn } from './kit';

const TRIA = 'Original: Tria AJ Jr, Klein KS. An Illustrated Guide to the Knee (Churchill Livingstone, 1992).';
const INST = (fg: string, pg: string) => INSALL_FIG(fg, pg, TRIA);

/* ------------------------------------------------------------------ K5 */
export const scopySportsApproach = pack({
  id: 'scopy-sports-approach-guide', title: 'Approach to the Sports Knee', place: 'scopyKneeAssess', updated: '2026-12-23',
  summary: 'From the story of the injury to the first test and the right scan: the ACL, meniscus, PCL, collateral and patella pictures, and what a locked knee means',
  aliases: ['sports knee', 'acute knee injury', 'knee history', 'hemarthrosis', 'haemarthrosis', 'locked knee', 'knee locking', 'giving way', 'mechanism of injury knee', 'pop', 'twisting injury', 'when to get MRI', 'ACL history', 'meniscus history', 'hyperextension injury', 'knee dislocation'],
  badges: ['Insall & Scott ch. 3', 'Sokal 2022', 'Atlas ch. 2', 'MRI for Orthopaedic Surgeons ch. 8'],
  basis: 'Insall & Scott Surgery of the Knee, 6th ed., ch. 1 and 3 · Sokal et al, KSSTA 2022 (open access) · Atlas of Knee Arthroscopy ch. 2 · MRI for Orthopaedic Surgeons ch. 8',
  tagline: 'The story points to the structure. Examine for that structure first, and use MRI to confirm, not to replace, a careful examination.',
  stats: [
    ['2 h', 'Effusion within 2 hours of injury goes with ACL tear', 'op', 'Sokal 2022: history elements are a pivoting injury, usually without direct contact, a pop, effusion within 2 hours, and instability.'],
    ['up to 50%', 'People with ACL tear who also have a collateral ligament injury', 'warn', 'Sokal 2022.'],
    ['up to 50%', 'Knee dislocations with vessel injury (nerve injury up to 30%)', 'danger', 'MRI for Orthopaedic Surgeons ch. 8.'],
    ['12 months', 'Delay to ACL surgery after which medial meniscal tears become much more likely', 'warn', 'Atlas ch. 2: more than 12 months greatly raises the risk, and about 5 months doubles it.']
  ],
  look: [
    ['Ask how it happened: pivot without contact, a blow to the front of a bent knee, a valgus or varus force, a patella that went out.', 'Insall & Scott ch. 3: a full description of the mechanism directs the examination. Insall & Scott ch. 1 gives hyperextension or a blow to the front of the flexed knee for the PCL.'],
    'Locked knee (cannot straighten, sudden block) and how soon the effusion came'
  ],
  act: [
    ['Examine the suspected structure first, then the rest. Do not rely on MRI alone.', 'Insall & Scott ch. 3: the physical examination gives details that are overlooked when MRI is the only tool, and MRI is used to confirm clinical suspicion.'],
    ['If the history says ACL but the tests are negative, get MRI or arthroscopy.', 'Sokal 2022.'],
    ['In a knee dislocation, check the vessels and nerves before anything else.', 'MRI for Orthopaedic Surgeons ch. 8: vessel injury in up to 50%, nerve injury up to 30%.']
  ],
  flags: [
    ['A locked knee may be a displaced meniscal tear.', 'Insall & Scott ch. 3 and MRI for Orthopaedic Surgeons ch. 8: a displaced fragment is a common cause of a locked knee.'],
    ['Knee dislocation, even when the knee has gone back in.', 'MRI for Orthopaedic Surgeons ch. 8: vessel injury in up to 50%.'],
    ['Injury to one ligament often hides another one.', 'Sokal 2022: up to half of ACL tears have a collateral injury.']
  ],
  numbers: ['Pivot, pop, effusion within 2 h, instability: ACL pattern (Sokal 2022).', 'ACL delay: more than 12 months greatly raises medial meniscal tear risk (Atlas ch. 2).', 'Meniscal tears: 6 per 1000 (Atlas ch. 2).'],
  key: [
    ['Medial tears are more common overall. With an acute ACL rupture the lateral meniscus is the one more often torn.', 'Atlas ch. 2.'],
    ['Symptoms of a meniscal tear: snapping, clicking, intermittent locking and effusion.', 'Atlas ch. 2.'],
    ['MRI confirms. It does not replace the examination.', 'Insall & Scott ch. 3.']
  ],
  glance: [
    cards('Story to structure', ['Zap', 'Pivot, pop, swelling in 2 h', 'ACL. Lachman and pivot shift.', 'op'], ['Scissors', 'Twist, locking, clicking', 'Meniscus. Joint line, McMurray, Thessaly.', 'op'], ['ArrowDown', 'Blow to the front of the bent knee', 'PCL. Posterior drawer and sag.', 'warn'], ['AlertTriangle', 'Dislocation', 'Vessels and nerves first', 'danger']),
    sequence('Order for the first visit', 'Mechanism and timing', 'Locked, swollen, unstable?', 'Examine the suspected structure', 'Examine the rest of the ligaments', 'Plain X-ray', 'MRI if the answer would change the plan'),
    dodont(['Ask exactly how it happened', 'Examine both knees', 'Check pulses and nerves after a dislocation'], ['Order MRI first and examine later', 'Stop at the first positive finding'])
  ],
  mistakes: [
    ['Relying on MRI and examining lightly', 'MRI is a picture. The examination gives details of the mechanism, locking, and stability that the scan can miss.', 'Take a full history, examine the suspected structure, and use MRI to confirm what you suspect.'],
    ['Stopping at the ACL or the meniscus', 'Up to half of ACL tears have a collateral injury, and the corners are easy to overlook.', 'Test all the ligaments in every knee. The ligament exam page shows how.'],
    ['Missing a vascular injury in a knee dislocation', 'Vessel injury occurs in up to 50% of knee dislocations, and a limb can be lost.', 'Check pulses and nerves in any knee that was dislocated, even if it has reduced.']
  ],
  from: 'Insall & Scott Surgery of the Knee, 6th ed., ch. 1 and 3; Sokal et al, KSSTA 2022; Atlas of Knee Arthroscopy ch. 2; MRI for Orthopaedic Surgeons ch. 8.',
  refs: ['insall-6e-ch3', 'insall-6e-ch1', 'acl-tests-2022', 'atlas-knee-ch1', 'mri-ortho-knee'],
  verify: [
    'This page does not give a treatment plan. Our sources describe the examination and the imaging, not the choice of treatment. Treatment pages follow with the ACL and meniscus batches.',
    'The pairing of each story with a structure is a summary of the sources named in each line. Other presentations exist.',
    'We left out “giving way against mechanical locking” as a separate teaching point because none of the sources we opened defines it in a useful way.'
  ],
  parts: [
    { id: 'story', title: 'The story first', blocks: [
      p('Ask exactly how the injury happened. A full account of the mechanism points to the structure, sharpens the examination and makes the diagnosis more accurate (Insall & Scott ch. 3).'),
      quickFig('apley-20-18-meniscus-tears', 'A torn medial meniscus: (a) twisting force with the knee bent and taking weight; (b) the first split; (c) it extends forwards; (d) backwards; (e) both ways, a bucket-handle tear.', APLEY_FIG('20.18', '582')),
      table('Story to structure', ['The story', 'Think of', 'Source'], [
        ['Pivoting injury, usually no contact, a pop, effusion within 2 hours, instability', 'ACL', 'Sokal 2022'],
        ['Twisting on a bent, weight-bearing knee; snapping, clicking, locking, effusion', 'Meniscus', 'Atlas ch. 2; Apley ch. 20'],
        ['Hyperextension, or a blow to the front of the bent knee', 'PCL', 'Insall & Scott ch. 1'],
        ['Lateral patellar dislocation', 'MPFL, bone bruises of lateral femoral condyle and medial patella', 'MRI for Orthopaedic Surgeons ch. 8'],
        ['High-energy twisting or an obvious dislocation', 'Several ligaments, and vessels and nerves', 'MRI for Orthopaedic Surgeons ch. 8']
      ])
    ] },
    { id: 'locked', title: 'The locked knee', blocks: [
      p('A knee that cannot be straightened may be locked by a displaced tear. Do not confuse it with a lag, where the patient cannot straighten it but you can, or with a contracture, where neither can.'),
      facts(
        ['A locked knee may mean a large displaced meniscal tear.', 'Insall & Scott ch. 3.'],
        ['A displaced meniscal fragment is a common cause of a locked knee. A bucket-handle tear moves into the notch.', 'MRI for Orthopaedic Surgeons ch. 8.'],
        ['The Helfet test is only for a locked knee.', 'Insall & Scott ch. 3: with a mechanical block the tibial tubercle cannot turn out as the knee extends, and that failure is the positive result.']
      ),
      link('/topic/scopy-meniscus-pf-exam-guide', 'Meniscus examination tests'),
      link('/topic/knee-examination-guide', 'The general knee examination', 'Lag, contracture, and locked knee in a table')
    ] },
    { id: 'when-mri', title: 'When to scan and what to expect', blocks: [
      facts(
        ['If the history suggests ACL but clinical tests are negative, consider arthrometry, MRI or arthroscopy.', 'Sokal 2022: the Lever sign is the only test that moves the negative probability moderately.'],
        ['Delay raises the risk of medial meniscal and cartilage injury in the ACL-deficient knee.', 'Atlas ch. 2.'],
        ['After a lateral patellar dislocation, look for bone bruises of the lateral femoral condyle and medial patella and for an MPFL tear.', 'MRI for Orthopaedic Surgeons ch. 8.']
      ),
      link('/topic/scopy-mri-read-guide', 'How to read a knee MRI')
    ], more: [
      ifthen('If the story is…', [
        ['An acute pivoting injury with early swelling', 'Examine for ACL and meniscus, and the collaterals. Image if the plan depends on it.', 'Sokal 2022; Insall & Scott ch. 3.'],
        ['A lock', 'Think of a displaced meniscal fragment', 'MRI for Orthopaedic Surgeons ch. 8.'],
        ['A dislocation', 'Vessels and nerves first, then ligaments', 'MRI for Orthopaedic Surgeons ch. 8.']
      ]),
      pearl('This page decides which structure to suspect. The ligament and meniscus pages after it show how to confirm with tests.')
    ] }
  ]
});

/* ------------------------------------------------------------------ K6 */
export const scopyLigamentExam = pack({
  id: 'scopy-ligament-exam-guide', title: 'Ligament Examination, Test by Test', place: 'scopyKneeAssess', updated: '2026-12-23',
  summary: 'Lachman, anterior drawer, pivot shift, Lever sign, jerk, Losee, flexion-rotation drawer; posterior drawer, sag, quadriceps active; Slocum, dial, recurvatum and reverse pivot, with pooled accuracy',
  aliases: ['Lachman', 'anterior drawer', 'pivot shift', 'Lever sign', 'jerk test', 'Losee test', 'flexion rotation drawer', 'posterior drawer', 'posterior sag', 'quadriceps active test', 'posterior Lachman', 'Slocum test', 'dial test', 'external rotation test', 'recurvatum', 'reverse pivot shift', 'posterolateral drawer', 'varus stress', 'valgus stress', 'ACL tests sensitivity', 'ACL test accuracy', 'grading laxity', 'endpoint'],
  badges: ['Insall & Scott ch. 3', 'Sokal 2022'],
  basis: 'Insall & Scott Surgery of the Knee, 6th ed., ch. 3 (Clinical examination) · Sokal et al, KSSTA 2022 (meta-analysis, open access)',
  tagline: 'No ligament test is perfect. Pivot shift is best for ruling an ACL tear in, the Lever sign for ruling it out, and the Lachman is less accurate than older reviews said.',
  stats: [
    ['55% / 94%', 'Pivot shift: sensitivity / specificity', 'op', 'Sokal 2022, bivariate pooled, awake patients, no concomitant ligament injury.'],
    ['81% / 85%', 'Lachman: sensitivity / specificity', 'info', 'Sokal 2022. The older univariate review gave 85% and 94%.'],
    ['83% / 85%', 'Anterior drawer: sensitivity / specificity', 'info', 'Sokal 2022.'],
    ['83% / 91%', 'Lever sign: sensitivity / specificity', 'ok', 'Sokal 2022. Lower-quality studies; see the caution in verify.']
  ],
  look: [
    ['Grade by opening and endpoint: I minimal, II some with a distinct endpoint, III gross with no endpoint.', 'Insall & Scott ch. 3.'],
    'Compare with the other knee every time'
  ],
  act: [
    ['Lachman at 30°, drawer at 90°. A strong pivot shift confirms an ACL tear. A negative test does not exclude one.', 'Sokal 2022: pivot shift specificity 94% and sensitivity 55%.'],
    ['Use valgus and varus stress at 0° and at 30°.', 'Insall & Scott ch. 3: at 0° the MCL and posteromedial capsule, at 30° the MCL alone; the same for the lateral side.'],
    ['Posterior drawer at 90°: grade by where the anterior tibia lies against the condyles.', 'Insall & Scott ch. 3.']
  ],
  flags: [
    ['Pivot shift and jerk are painful. In an acute knee they are hard to do awake.', 'Insall & Scott ch. 3: the anterolateral tests are easier in chronic instability or with sedation.'],
    ['Negative ACL tests do not rule out an ACL tear if the story fits.', 'Sokal 2022.'],
    ['A PCL tear with a posterior sag can look like a positive anterior drawer.', 'Insall & Scott ch. 3 describes the posterior sag; check the starting position before you call a drawer.']
  ],
  numbers: ['Lachman: 30° flexion. Drawer: 90°. Posterior Lachman: 30°. Posterior drawer: 90°.', 'Slocum: drawer at 90° in external rotation. Posterolateral drawer: 90° with 15° internal rotation.', 'Dial: prone, 30° and 90°.'],
  key: [
    ['Lachman is thought more sensitive for the PL bundle and the anterior drawer for the AM bundle.', 'Insall & Scott ch. 3.'],
    ['Posterior drawer grade III, with the tibia behind the condyles, often means a multiligament or severe capsular injury.', 'Insall & Scott ch. 3.'],
    ['Pooled data exclude knees with other ligament injury. In a multiligament knee the numbers may not apply.', 'Sokal 2022.']
  ],
  glance: [
    cards('Test, position, structure', ['Hand', 'Lachman', '30°. ACL, PL bundle', 'op'], ['Hand', 'Anterior drawer', '90°. ACL, AM bundle', 'op'], ['Zap', 'Pivot shift', 'Extension, valgus, IR. ACL and rotation', 'warn'], ['ArrowDown', 'Posterior drawer', '90°. PCL', 'info']),
    dodont(['Compare both knees', 'Write down grade and endpoint', 'Use more than one test'], ['Use a single negative test to exclude', 'Rely on the pivot shift in an acute painful knee'])
  ],
  mistakes: [
    ['Calling a negative Lachman “no ACL tear”', 'Pooled sensitivity is 81%, so about one in five torn ACLs is missed, and less when the knee is guarded.', 'If the story fits, add the pivot shift or Lever sign, and get an MRI or consider arthroscopy (Sokal 2022).'],
    ['Reading a drawer from the wrong starting point', 'With a chronic PCL tear the tibia sits back, and an anterior pull looks like laxity.', 'Look for the sag first. Bring the tibia to neutral, then test (Insall & Scott ch. 3).'],
    ['Testing only at 30° for the collaterals', 'The capsule hides the MCL and LCL result at full extension and in flexion.', 'Test at both 0° and 30° and compare the opening (Insall & Scott ch. 3).']
  ],
  from: 'Insall & Scott Surgery of the Knee, 6th ed., ch. 3; Sokal et al, KSSTA 2022.',
  refs: ['insall-6e-ch3', 'acl-tests-2022'],
  verify: [
    'Pooled accuracy is from one meta-analysis (Sokal 2022) of awake patients with no other ligament injury. Reviews with other settings give different values: Benjaminse’s univariate estimate for the Lachman was 85% and 94%.',
    'The Lever sign data come from studies of limited quality and possible verification bias. The authors warn that results by time since injury should be read with caution. The Lever sign technique is not described in the sources we opened, so there is no figure.',
    'The dial test: Insall & Scott state asymmetry at 90° points to the PCL and at 30° to the posterolateral structures. The knee examination page in this app says “both: PCL too”. We follow Insall & Scott here, and this should be checked against a second source.',
    'Our sources for ligament testing describe a standard technique. Technique and grading terms vary between authors.'
  ],
  parts: [
    { id: 'acl', title: 'ACL tests', blocks: [
      p('Two tests are used most: the Lachman at 30° and the anterior drawer at 90°. Add a rotational test when you suspect more than an ACL tear.'),
      quickFig('scopy-ins-anterior-drawer', 'Anterior drawer test: the knee is flexed to 90° and an anterior force is applied to the proximal tibia.', INST('3.19', '74')),
      table('ACL tests, pooled accuracy', ['Test', 'Sensitivity', 'Specificity', 'Use'], [
        ['Anterior drawer', '83% [77–88]', '85% [64–95]', 'Standard awake test'],
        ['Lachman', '81% [73–87]', '85% [73–92]', 'Standard awake test. Less accurate than older reviews said.'],
        ['Pivot shift', '55% [47–62]', '94% [88–97]', 'Best for ruling in. Complete tears: specificity 96%, sensitivity 48%.'],
        ['Lever sign', '83% [68–92]', '91% [83–95]', 'Best for ruling out, with caution about study quality']
      ], 'Sokal et al, KSSTA 2022: bivariate pooled values with 95% intervals, awake patients, no other ligament injury. Lachman in complete tears 68% and 79%; post-acute 70% and 77%.'),
      link('/topic/knee-examination-guide', 'Lachman and the other basic tests in the general examination')
    ], more: [
      fig('scopy-ins-flexion-rotation-drawer', 'Flexion-rotation drawer: the tibia is cradled in the examiner’s hands, and the knee is flexed to show reduction of the tibia and internal rotation of the femur.', INST('3.20', '75')),
      p('Flexion-rotation drawer: apply an anterior force from 15° of flexion. The tibia subluxes forward as in the Lachman, and as the knee flexes it reduces with a clunk and internal rotation of the femur (Insall & Scott ch. 3).'),
      fig('scopy-ins-quad-active-test', 'Quadriceps active test for the ACL at 30° of flexion (A) and for the PCL at 90° (B).', INSALL_FIG('3.21', '75', 'Original: Scott WN (ed). The Knee (Mosby, 1994).')),
      p('Quadriceps active test for the ACL: hold the knee at 30° and ask the patient to extend it. An ACL-deficient knee pulls the tibia slightly forward before the lower leg begins to extend (Insall & Scott ch. 3).')
    ] },
    { id: 'rotation', title: 'Pivot shift, jerk and Losee', blocks: [
      p('These three tests look for anterolateral rotatory subluxation of the tibia. They give more discomfort and are hard to do in an acute knee without sedation. In chronic instability they are easier (Insall & Scott ch. 3).'),
      table('Three rotatory tests', ['Test', 'Start', 'Movement', 'Positive'], [
        ['Pivot shift', 'Full extension, valgus, internal rotation, forward pressure on the fibular head', 'Flex the knee', 'Lateral tibia is forward, then reduces with a palpable clunk during flexion'],
        ['Jerk', 'Flexion, internal rotation, forward pressure on the fibula, valgus', 'Extend the knee', 'Lateral tibial condyle reduces with a clunk, sometimes visible'],
        ['Losee', 'Flexion, valgus, tibia held in external rotation', 'Extend, rotating the tibia internally', 'Clunk of reduction, as in the jerk test']
      ], 'Insall & Scott ch. 3.'),
      fig('scopy-ins-jerk-test', 'Jerk test: the test starts with the knee in flexion, with internal rotation and valgus stress, to show anterolateral subluxation of the tibia.', INST('3.23', '76')),
      fig('scopy-ins-losee-test', 'Losee test: the knee starts in flexion with the foot externally rotated and valgus stress applied. The tibia is rotated internally as the knee extends.', INST('3.24', '76')),
      link('/topic/knee-examination-guide', 'Pivot shift figure and the basic examination')
    ] },
    { id: 'pcl', title: 'PCL tests', blocks: [
      p('Two tests: the posterior Lachman at 30° and the posterior drawer at 90°. A chronic PCL tear often has a posterior sag.'),
      fig('scopy-ins-posterior-lachman', 'The “posterior” Lachman test applies a posterior force to the proximal tibia with the knee flexed 30°.', INST('3.25', '77')),
      table('Posterior drawer grades', ['Grade', 'Front of the tibia against the femoral condyles', 'Note'], [
        ['I', 'More posterior translation but still in front of the condyles', ''],
        ['II', 'Flush with the condyles', ''],
        ['III', 'Behind the condyles', 'Often means a multiligament or severe capsular injury']
      ], 'Insall & Scott ch. 3.'),
      facts(
        ['Posterior sag: with the knee at 90° the tibia sits back. The quadriceps active test brings it forward before the leg starts to extend.', 'Insall & Scott ch. 3.']
      ),
      link('/topic/knee-examination-guide', 'Posterior drawer figure in the general examination')
    ], more: [
      link('/topic/scopy-mri-ligament-guide', 'PCL laxity grades by step-off, and the PCL on MRI')
    ] },
    { id: 'corners', title: 'Collateral ligaments and the corners', blocks: [
      facts(
        ['Valgus stress at 0° tests the MCL and the posteromedial capsule. At 30° it tests the MCL alone.', 'Insall & Scott ch. 3, Fig. 3.16.'],
        ['Varus stress at 0° tests the LCL and the posterolateral capsule. At 30° it tests the LCL alone.', 'Insall & Scott ch. 3, Fig. 3.17.'],
        ['Grade I: minimal or no opening, with pain. Grade II: some opening with a distinct endpoint. Grade III: gross instability, no endpoint.', 'Insall & Scott ch. 3.']
      ),
      table('Tests for the corners', ['Test', 'How', 'What it shows'], [
        ['Slocum', 'Anterior drawer at 90° with the leg externally rotated', 'Normally the posteromedial capsule tightens and less anterior motion occurs. If torn, anterior motion increases and the tibia rolls out.'],
        ['Posterolateral drawer', 'Anterior drawer at 90° with 15° of internal rotation', 'If the posterolateral capsule is torn, anterior motion increases and the tibia rolls in.'],
        ['Dial test', 'Prone. Record external rotation of the tibia at 30° and 90°, and compare with the other side', 'Asymmetry at 30°: posterolateral structures. Asymmetry at 90°: PCL.'],
        ['Hyperextension recurvatum', 'Hold the leg in full extension', 'The knee hyperextends and the tibia rotates externally when the posterolateral capsule is torn.'],
        ['Reverse pivot shift', 'Knee flexed, tibia externally rotated, then extend', 'At 20 to 30° the lateral tibia is posteriorly subluxed. As the knee extends it reduces with a clunk: deficient posterolateral capsule.']
      ], 'Insall & Scott ch. 3.'),
      fig('scopy-ins-slocum-posterolateral', 'Left: Slocum test at 90° with the foot externally rotated, to test the posteromedial capsule. Right: the posterolateral capsule is tested with the knee flexed to 90° and the tibia rotated internally.', INST('3.27 and 3.28', '77'))
    ], more: [
      fig('scopy-ins-recurvatum', 'Hyperextension recurvatum test: increased extension of the knee, with external tibial rotation and drop-back.', INST('3.29', '78')),
      fig('scopy-ins-reverse-pivot', 'Reverse pivot-shift test: the knee is flexed and the tibia is externally rotated, then the knee is extended.', INST('3.30', '78')),
      link('/topic/scopy-corners-guide', 'Anatomy of the corners'),
      link('/topic/scopy-mri-ligament-guide', 'What the corners look like on MRI')
    ] }
  ]
});

/* ------------------------------------------------------------------ K7 */
export const scopyMeniscusPfExam = pack({
  id: 'scopy-meniscus-pf-exam-guide', title: 'Meniscus and Patella Examination', place: 'scopyKneeAssess', updated: '2026-12-23',
  summary: 'Joint line tenderness, McMurray, Bragard, Steinmann, Apley, Thessaly and the rest of the meniscal tests, with how reliable they are, and the patellar tests: compression, tilt, glide, apprehension and tracking',
  aliases: ['patellar apprehension', 'J sign', 'patellar glide test', 'patellar tilt test', 'McMurray Thessaly Apley', 'McMurray', 'Bragard', 'Steinmann', 'Apley grind', 'Apley distraction', 'Bohler', 'duck walk', 'Helfet', 'Merke', 'Payr', 'Thessaly', 'joint line tenderness', 'meniscus test accuracy', 'patellar compression', 'patellar grind', 'patellar tilt', 'patellar glide', 'patellar apprehension', 'J sign', 'Q angle', 'patellar mobility', 'quadrants'],
  badges: ['Insall & Scott ch. 3', 'Smoak 2020', 'Atlas ch. 2'],
  basis: 'Insall & Scott Surgery of the Knee, 6th ed., ch. 3 · Smoak et al, OJSM 2020 (summary of reviews, open access) · Atlas of Knee Arthroscopy ch. 2',
  tagline: 'Meniscal tests are not reliable alone. Use them together with the story, joint line tenderness and the scan. The patella is tested for tilt, glide and apprehension, not by grinding.',
  stats: [
    ['61–70%', 'McMurray sensitivity in reviews', 'warn', 'Smoak 2020 summary of reviews. The kappa between examiners was low (0.16 to 0.38).'],
    ['75%', 'Thessaly pooled sensitivity (range 53 to 89)', 'info', 'Smoak 2020. Kappa 0.37 to 0.72.'],
    ['2', 'Quadrants of patellar glide that are normal in each direction', 'ok', 'Insall & Scott ch. 3.'],
    ['20–30°', 'Knee flexion for patellar mobility and apprehension tests', 'op', 'Insall & Scott ch. 3.']
  ],
  look: [
    ['Joint line tenderness and which position changes it.', 'Insall & Scott ch. 3: the Bragard and Steinmann second tests use a change of tenderness with position.'],
    'Patella: tracking, tilt, glide and apprehension'
  ],
  act: [
    ['Do several meniscal tests, because each one alone is weak. Match them with the story and with the scan.', 'Smoak 2020: reviews say the tests should not be used alone; McMurray has high specificity and low sensitivity.'],
    ['Test the patella at 20 to 30° of flexion for mobility and apprehension.', 'Insall & Scott ch. 3.'],
    ['Look at hip rotation in every anterior knee pain case.', 'Insall & Scott ch. 3: excess internal rotation from femoral anteversion raises the Q angle.']
  ],
  flags: [
    ['The patellar grind test is not recommended.', 'Insall & Scott ch. 3: in extension, entrapped synovium causes pain even in a normal patellofemoral joint.'],
    ['A normal McMurray does not exclude a meniscal tear.', 'Smoak 2020.'],
    ['Do not use the Helfet test unless the knee is locked.', 'Insall & Scott ch. 3.']
  ],
  numbers: ['Q angle: 14 ± 3° in men, 17 ± 3° in women (Insall & Scott ch. 3).', 'Patellar glide should not exceed 2 quadrants either way; less than 1 quadrant medially means a tight lateral retinaculum.', 'Examination against MRI: clinical exam, medial sensitivity 85 to 94%, lateral 66 to 99% (Smoak 2020, quoting Brady and Weiss).'],
  key: [
    ['A posterior tear clicks early in extension. A click later suggests a more anterior tear.', 'Insall & Scott ch. 3, McMurray test.'],
    ['In the Steinmann second test, tenderness that moves back with flexion and forward with extension means a tear that moves. Tenderness that stays put means a fixed lesion.', 'Insall & Scott ch. 3.'],
    ['The inability to tilt the patella to the horizontal in extension means a tight lateral retinaculum.', 'Insall & Scott ch. 3.']
  ],
  glance: [
    cards('Meniscus tests in two groups', ['Hand', 'Palpation', 'Bragard, McMurray, Steinmann 2nd', 'op'], ['Repeat', 'Rotation', 'Apley, Bohler, Merke, Payr, Steinmann 1st, duck walk', 'info'], ['Lock', 'Helfet', 'Only in a locked knee', 'warn'], ['AlertTriangle', 'Accuracy', 'Moderate. Use together.', 'warn']),
    dodont(['Use several tests plus the story', 'Record where the joint line pain is', 'Test patellar tilt, glide and apprehension'], ['Trust a single test', 'Use the patellar grind test'])
  ],
  mistakes: [
    ['Calling a meniscal tear because the McMurray is positive, or excluding it because it is negative', 'Sensitivity is only about 61 to 70%, and examiners often disagree.', 'Combine several tests with the history, joint line tenderness and imaging (Smoak 2020).'],
    ['Using the patellar grind test to diagnose chondral damage', 'It is painful in many normal knees and especially in patella alta.', 'Use palpation of the facets, tilt, glide and apprehension instead (Insall & Scott ch. 3).'],
    ['Examining the patella and forgetting the hip', 'Femoral anteversion raises the Q angle and may cause maltracking.', 'Check hip rotation. Internal rotation that exceeds external by more than 30° is pathological (Insall & Scott ch. 3).']
  ],
  from: 'Insall & Scott Surgery of the Knee, 6th ed., ch. 3; Smoak et al, OJSM 2020; Atlas of Knee Arthroscopy ch. 2.',
  refs: ['insall-6e-ch3', 'smoak-2020', 'atlas-knee-ch1'],
  verify: [
    'Test accuracy is quoted second-hand from Smoak 2020, a summary of reviews, because we could not open the original reviews. The numbers are as that summary gives them.',
    'The statement that an experienced surgeon’s examination may match MRI for the medial meniscus is from the Atlas, quoting one study.',
    'The patellar tests are described as in Insall & Scott ch. 3. We did not find accuracy data for them in our sources.',
    'The limit of 30° difference between internal and external hip rotation comes from Insall & Scott ch. 3 and may differ in other sources.'
  ],
  parts: [
    { id: 'palpation', title: 'Palpation tests', blocks: [
      p('Start by feeling the joint line. Then use the tests that depend on palpating a click or a change in tenderness.'),
      quickFig('scopy-ins-meniscus-palpation-tests', 'Meniscal tests that depend on palpation. Bragard: extension and external rotation increase tenderness. McMurray: a palpable click. Steinmann second: tenderness moves anteriorly with extension.', INST('3.14', '71')),
      table('Palpation tests', ['Test', 'How', 'Result'], [
        ['Bragard (medial)', 'External rotation of the tibia with extension brings the medial meniscus forward, under the finger', 'More tenderness along the medial joint line with a medial tear. Flexion and internal rotation lessen it. For a lateral tear, internal rotation and extension increase it.'],
        ['McMurray', 'Medial: external rotation of the tibia, passive motion from flexion to extension. Lateral: internal rotation.', 'A palpable click at the joint line. A posterior tear clicks within the first few degrees from full flexion. A later click suggests a more anterior tear.'],
        ['Steinmann second', 'Feel the joint line while flexing and extending', 'Tenderness moves posteriorly in flexion and anteriorly in extension: a meniscal tear that moves. Tenderness that stays in one place is a fixed joint line problem.']
      ], 'Insall & Scott ch. 3.')
    ] },
    { id: 'rotation', title: 'Rotation tests', blocks: [
      p('These depend on pain on the joint line when the tibia is rotated.'),
      fig('scopy-ins-meniscus-rotation-tests', 'Meniscal tests that depend on rotation: Apley, Apley grind, Bohler, duck walk, Helfet, Merke (internal and external body rotation), Payr and Steinmann first.', INST('3.15', '72')),
      table('Rotation tests', ['Test', 'How', 'Result'], [
        ['Apley grind', 'Press the tibiofemoral surfaces together while rotating', 'Pain favours a meniscal tear'],
        ['Apley distraction', 'Same, with the surfaces distracted', 'Less pain than the grind favours a meniscal tear over a fixed joint line problem. Equal pain favours an articular surface problem.'],
        ['Bohler', 'Varus stress for a medial tear, valgus for a lateral', 'More pain from the compression'],
        ['Duck walk', 'Squat and walk. Compresses the posterior horns', 'Pain with a posterior meniscal tear'],
        ['Steinmann first', 'Seated, knee at 90°, sudden external rotation of the tibia (medial) or internal rotation (lateral)', 'Pain at the joint line on that side'],
        ['Merke', 'Weight-bearing; turn the body over the leg', 'Internal body rotation gives external tibial rotation and medial pain in a medial tear'],
        ['Payr', 'Turkish sitting, downward force on the knee (a varus stress)', 'Medial pain in a medial tear. Medial side only.'],
        ['Helfet', 'The tibial tubercle should turn out as the knee extends', 'Only for a locked knee. Failure to rotate normally is a positive test.']
      ], 'Insall & Scott ch. 3.'),
      link('/topic/knee-examination-guide', 'McMurray, Apley and Thessaly figures in the general examination')
    ] },
    { id: 'accuracy', title: 'How reliable are the tests?', blocks: [
      table('Accuracy of meniscal examination', ['Measure', 'Value', 'Source'], [
        ['McMurray sensitivity', '61 to 70.5%. Kappa 0.16 to 0.38.', 'Smoak 2020 (reviews)'],
        ['Thessaly', 'Pooled sensitivity 75% [53–89]. Kappa 0.37 to 0.72.', 'Smoak 2020'],
        ['Joint line tenderness', 'Sensitivity 44 to 83%. Kappa 0.11 to 0.25.', 'Smoak 2020'],
        ['Clinical examination, medial meniscus', 'Sensitivity 85 to 94%, specificity 56 to 75%', 'Smoak 2020, quoting Brady and Weiss'],
        ['Clinical examination, lateral meniscus', 'Sensitivity 66 to 99%, specificity 66 to 99%', 'Smoak 2020, quoting Brady and Weiss'],
        ['MRI, medial meniscus', 'Sensitivity 89%, specificity 88%', 'Smoak 2020, quoting Phelan'],
        ['MRI, lateral meniscus', 'Sensitivity 78%, specificity 95%', 'Smoak 2020, quoting Phelan']
      ], 'Smoak 2020: values as given for the reviews named. No difference between 1.0, 1.5 and 3.0 T MRI in the same summary. Ultrasound: sensitivity 78 to 89%, specificity 84 to 90%.'),
      p('The Atlas notes that an experienced surgeon’s examination may be as good as MRI for the medial meniscus, quoting Ercin and colleagues (Atlas ch. 2).'),
      warn('These are pooled numbers from reviews. They do not give you the chance of a tear in the patient in front of you.')
    ] },
    { id: 'patella', title: 'The patella tests', blocks: [
      p('Examine the patellofemoral joint when the knee is flexed about 30°, because the facets do not touch the femoral groove until then (Insall & Scott ch. 3).'),
      fig('scopy-ins-patellar-compression', 'Patellar compression test: with the knee flexed slightly to engage the patella in the trochlea, direct compression is applied to the patella.', INST('3.9', '69')),
      table('Patellar tests', ['Test', 'How', 'Normal and abnormal'], [
        ['Compression', 'Knee flexed about 30°. Press the patella onto the femur, at increasing flexion.', 'Pain over the medial or lateral facet. A repeated test at more flexion helps to find where the chondral lesion is.'],
        ['Tilt (passive)', 'Full extension, lift the lateral edge', 'Neutral or slight lateral tilt is normal. If the patella cannot tilt past neutral, the lateral retinaculum is tight.'],
        ['Mobility', 'Flexion 20 to 30°, translate medially and laterally', 'Not more than 2 quadrants in either direction. Less than 1 quadrant of medial glide means a tight lateral retinaculum.'],
        ['Apprehension', 'Flexion 20 to 30°, push the patella laterally', 'Fear, quadriceps contraction and pushing your hand away. Lateral apprehension suggests recurrent subluxation, dislocation or laxity. Medial apprehension is rare and often follows an over-done lateral release.'],
        ['J sign', 'Watch tracking from flexion to extension', 'The patella jumps laterally near extension: a pathological J sign (recurrent subluxation, laxity, or after a lateral dislocation).']
      ], 'Insall & Scott ch. 3.'),
      link('/topic/knee-examination-guide', 'Patellar tracking, tilt and apprehension figures')
    ], more: [
      facts(
        ['Q angle in extension, supine: 14 ± 3° for men and 17 ± 3° for women. A Q angle above 20° is excessive. The angle falls with flexion.', 'Insall & Scott ch. 3.'],
        ['Hip rotation: too much internal rotation from femoral anteversion can raise the Q angle, and may be part of “miserable malalignment”.', 'Insall & Scott ch. 3.'],
        ['The grind test, with the quadriceps contracting against compression, is not recommended.', 'Insall & Scott ch. 3.']
      ),
      link('/topic/scopy-mri-patella-guide', 'The patella on MRI and the measurements')
    ] }
  ]
});
