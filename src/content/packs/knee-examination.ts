import { APLEY_FIG as APLEY, INSALL_FIG as INSALL } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, p, pack, pearl, quickFig, remember, sequence, table, warn } from './kit';

const TRIA = 'From Tria AJ Jr, Klein KS: An Illustrated Guide to the Knee, 1992.';

export const kneeExamination = pack({
  id: 'knee-examination-guide', title: 'Knee Examination', place: 'kneeBasics', updated: '2026-12-22',
  summary: 'A 5-minute routine: stand, walk, look, feel, move, stress. What each finding means before a knee replacement',
  aliases: ['clinical examination of knee', 'effusion', 'patellar tap', 'bulge test', 'Lachman', 'anterior drawer', 'posterior drawer', 'pivot shift', 'McMurray', 'Apley grind', 'Thessaly', 'varus stress', 'valgus stress', 'dial test', 'extensor lag', 'fixed flexion deformity', 'varus thrust', 'patellar apprehension', 'J sign', 'Q angle', 'range of motion', 'flexion contracture', 'ballottement', 'cross fluctuation', 'lateral thrust', 'posterior sag', 'patellar grind', 'apprehension test', 'thigh girth', 'quadriceps wasting', 'Baker cyst'],
  badges: ['Insall & Scott', 'Apley', 'Hoppenfeld'],
  basis: 'Insall & Scott 6th ed. ch. 3 · Apley 10th ed. ch. 20 · Hoppenfeld, knee chapter',
  tagline: 'Stand, walk, look, feel, move, stress. Always end at the hip.',
  stats: [
    ['0–150°', 'Normal range of movement (Apley)', 'ok', 'Compare with the other knee. Some people can hyperextend by a few degrees.'],
    ['0° and 30°', 'Test the collaterals at both angles', 'op', 'At 30 degrees the posterior capsule is slack, so only the collateral is tested. Opening at 0 degrees means that the capsule is gone too.'],
    ['20–30°', 'Flexion for the Lachman test', 'info', 'At this angle the bones and the menisci do not block the slide, so the ACL is tested alone.'],
    ['10 cm', 'Above the patella: measure the thigh here', 'info', 'Quadriceps wasting starts here and is easy to compare with the other side.']
  ],
  look: ['Standing: varus, valgus, flexion. Walking: limp or thrust.', 'Lying: scars, swelling, quadriceps wasting.'],
  act: [
    ['Ask the patient to point to the pain with one finger.', 'One spot on the joint line fits disease of one compartment. A hand over the whole knee fits widespread arthritis, or pain from elsewhere.'],
    ['Stress the knee: does the deformity correct?', 'If it corrects, the ligaments are not short. If it is fixed, expect a release.'],
    ['Measure flexion contracture and extensor lag separately.', 'Contracture: the knee cannot be straightened by you. Lag: you can straighten it, but the patient cannot. They have different causes.'],
    ['Examine the hip, spine, pulses and the skin.', 'A worn hip and a lumbar root can both cause knee pain. Bad skin or absent pulses change the plan.']
  ],
  flags: [
    ['Pain when you rotate the hip: X-ray the hip before you plan a knee.', 'The hip and the knee share nerves (obturator and femoral), so the brain can place hip pain at the knee.'],
    ['Hot swollen knee, fever, or no active extension: this is not routine arthritis.', 'Think of infection, crystals, or a broken extensor mechanism.']
  ],
  numbers: ['Q angle: 14 ± 3 degrees in men, 17 ± 3 in women. Over 20 is too much.'],
  key: [
    ['Watch the patient walk before the patient lies down.', 'A thrust appears only under body weight. It shows that the ligament on the open side is stretched.'],
    ['Opening at 30 degrees only: collateral. Opening at 0 degrees too: collateral and capsule.', 'In full extension the tight posterior capsule can hide a torn collateral ligament.'],
    ['Flexion contracture: passive loss. Extensor lag: active loss.', 'A contracture is treated by bone, capsule and osteophytes. A lag is a muscle or tendon problem.'],
    ['The Lachman test is more sensitive than the anterior drawer test.', 'At 90 degrees the hamstrings and the posterior medial meniscus can hold the tibia, and hide a torn ACL.'],
    ['Check for posterior sag before you test the ACL.', 'If the PCL is torn, the tibia starts too far back. You then pull it to normal and call it a positive anterior drawer.'],
    ['Never finish a knee examination without the hip.', 'Hip arthritis can hurt only at the knee.']
  ],
  glance: [
    cards('Three questions before a TKR', ['Stethoscope', 'Is the pain from the knee?', 'Hip, spine, vessels, bursa.', 'danger'], ['Scale', 'Does the deformity correct?', 'Stress it at 0 and 30 degrees.', 'op'], ['Activity', 'Does the extensor work?', 'Straight leg raise without a lag.', 'warn']),
    sequence('The 5-minute routine', 'Stand', 'Walk', 'Look', 'Feel', 'Move', 'Stress', 'Hip, spine, pulses'),
    dodont(['Compare both knees', 'Start with the painless side', 'Write the degrees down'], ['Rely on one meniscal test', 'Call every loss of extension a contracture', 'Skip the hip'])
  ],
  mistakes: [
    ['Varus and valgus stress only in full extension', 'A torn collateral is missed, because the capsule holds.', 'Test at 0 and at 30 degrees.'],
    ['Calling a lag a contracture', 'You plan more bone cuts for a muscle problem.', 'Lift the heel. If the knee goes straight, it is a lag.'],
    ['Knee replaced for hip pain', 'The pain is still there after surgery.', 'Rotate the hip in every patient. X-ray it if it hurts.']
  ],
  from: 'Insall & Scott ch. 3, pp. 65–78; Apley ch. 20, pp. 569–575.',
  refs: ['insall-6e-ch3', 'apley10-ch20-exam', 'hoppenfeld-exam-knee', 'campbell-2021-ch7'],
  verify: [
    'The angle for the Lachman test is 30 degrees in Insall & Scott and 20 degrees in Apley. Both are shown as 20 to 30 degrees.',
    'Q angle limits differ. Insall & Scott: over 20 degrees is excessive. Campbell: over 15 in men and over 20 in women is abnormal.',
    'Effusion grades 1 to 4 are from Insall & Scott, Figure 3.6. Other books grade effusion differently.',
    'The routine “stand, walk, look, feel, move, stress” is our own order, based on Apley’s and Insall’s sequence.'
  ],
  parts: [
    { id: 'stand-walk', title: 'Stand and walk', blocks: [
      p('The knee tells its story when it carries weight. So look at the patient standing and walking first. On the couch, half of the signs disappear.'),
      fig('insall-3-1', 'Thrust. In the stance phase the knee jumps to one side. A, medial thrust. B, lateral thrust.', INSALL('3.1', '66', TRIA)),
      fig('insall-3-3', 'Drop a plumb line from the hip to the ankle. In a varus knee it falls medially, in a valgus knee laterally.', INSALL('3.3', '66', TRIA)),
      table('What the walk tells you', ['You see', 'It means'], [
        ['Short time on one leg', 'Pain (antalgic gait)'],
        ['Lateral thrust', 'Varus knee, lateral ligaments stretched'],
        ['Medial thrust', 'Valgus knee, MCL stretched'],
        ['Knee held bent all the time', 'Flexion contracture'],
        ['Hand pushes the thigh, or the knee snaps back', 'Weak quadriceps: look for a nerve problem']
      ], 'Insall & Scott ch. 3, pp. 65–66; Apley ch. 20.'),
      facts(['Look at the knee from behind too.', 'You see a Baker’s cyst, the heel, and the true alignment better, because the patella does not distract you.'])
    ] },
    { id: 'look-feel', title: 'Look and feel', blocks: [
      p('Now the patient lies down. Look at the skin first. Old scars, psoriasis and bad veins can stop a replacement before it starts.'),
      fig('apley-20-4-effusion-look', 'Swelling. The whole joint may be swollen, or only one spot.', APLEY('20.4', '572')),
      fig('apley-20-6-fluid-tests', 'Four tests for fluid: the hollow beside the tendon, the patellar tap, and the bulge test in three steps.', APLEY('20.6', '573')),
      ifthen('Which test for fluid?', [
        ['Little fluid', 'Bulge test', 'Empty the medial side, press on the lateral side, and watch a wave appear medially.'],
        ['Moderate fluid', 'Patellar tap', 'Press the pouch empty, then tap the patella on the femur. It clicks.'],
        ['Very large effusion', 'Cross fluctuation', 'Fluid moves from one hand to the other. The tap fails, because the knee is too tense.']
      ], 'Apley ch. 20, p. 573.'),
      fig('insall-3-6', 'Four grades of effusion, from a little fluid to a tense knee.', INSALL('3.6', '68', TRIA)),
      how(
        ['Feel the joint line with the knee bent', 'Start at the soft spot beside the patellar tendon and go backward.', 'In flexion the joint line opens in front, and the bony edges are easy to feel.'],
        ['Feel the points around the joint', 'Pes anserinus below the medial joint line, Gerdy’s tubercle, fibular head, popliteal fossa.', 'Pes bursitis lies 2 to 3 fingers below the joint line. A new knee does not cure it.'],
        ['Measure the thighs', '10 cm above the patella, on both sides.']
      )
    ] },
    { id: 'move', title: 'Move', blocks: [
      fig('apley-20-5-movement', 'Extension, flexion, and the hand under the knee to find a small flexion deformity.', APLEY('20.5', '572')),
      how(
        ['Put your hand under the knee', 'Ask the patient to press it down. If a gap remains, there is a flexion deformity.', 'It finds a small loss of extension that the eye misses.'],
        ['Lift both heels', 'Look at the two knees from the side.', 'Gravity pulls the knee straight. What remains is the true contracture.'],
        ['Ask for a straight leg raise', 'The knee must stay straight.', 'If the knee sags, the extensor mechanism is weak or broken.'],
        ['Bend fully, then compare heel to buttock', 'Write down both knees.', 'Flexion before surgery is the best guide to flexion after surgery.']
      ),
      table('The knee will not go straight: three reasons', ['', 'Patient cannot, you can', 'Neither of you can', 'Sudden block'], [
        ['Name', 'Extensor lag', 'Flexion contracture', 'Locked knee'],
        ['Problem', 'Muscle, tendon or patella', 'Capsule, osteophytes', 'Torn meniscus, loose body']
      ], 'Insall & Scott ch. 3, p. 67; Apley ch. 20.'),
      remember(['Lag = Lazy muscle. Contracture = Capsule.', 'If you can straighten it, the joint is free.'])
    ] },
    { id: 'patella', title: 'Patella', blocks: [
      p('Patients with patellofemoral pain complain about stairs and about standing up after a long sit.'),
      fig('insall-3-10', 'Tracking. The patient straightens the knee slowly while you watch the patella. A sudden slide to the lateral side near extension is the J sign.', INSALL('3.10', '70', TRIA)),
      fig('insall-3-11', 'Tilt test. You should be able to lift the lateral edge to the horizontal. If not, the lateral retinaculum is tight.', INSALL('3.11', '70', TRIA)),
      fig('insall-3-12', 'Apprehension test at 20 to 30 degrees. Push the patella laterally and watch the face.', INSALL('3.12', '70', TRIA)),
      facts(['The patellar grind test is not reliable.', 'It hurts in many normal knees. Use it only together with other findings.'], ['A tight lateral retinaculum before surgery predicts tracking problems after a TKR.', 'The new groove cannot pull a tethered patella into place. Check rotation first, then consider a lateral release.'])
    ] },
    { id: 'stress', title: 'Stress the ligaments', blocks: [
      p('For a TKR, the collaterals and the PCL matter most. The ACL is usually removed anyway, but it decides whether a partial replacement is possible.'),
      quickFig('insall-3-16', 'Valgus stress. In full extension the MCL and the capsule hold together. At 30 degrees the MCL is alone.', INSALL('3.16', '73', TRIA)),
      fig('insall-3-17', 'Varus stress. The same idea for the LCL and the posterolateral corner.', INSALL('3.17', '73', TRIA)),
      table('Read the result', ['Opens at', 'What has failed'], [['30 degrees only', 'Collateral ligament'], ['0 and 30 degrees', 'Collateral, capsule, and perhaps a cruciate'], ['Opens, then stops hard at neutral', 'Lost cartilage and bone, not a torn ligament']], 'Insall & Scott ch. 3, pp. 72–73; Apley ch. 20, p. 574.'),
      facts(['In arthritis, a knee can open only because cartilage is missing.', 'This is pseudolaxity. The ligament has its normal length. Fill the space, and the knee is stable again.']),
      fig('insall-3-18', 'Lachman test. Hold the thigh, pull the tibia forward, and feel the stop.', INSALL('3.18', '74', TRIA)),
      fig('insall-3-26', 'Posterior drawer test at 90 degrees. Look for a sag before you push.', INSALL('3.26', '77', TRIA)),
      table('Cruciates in one table', ['Test', 'Position', 'Tests'], [
        ['Lachman', '20 to 30 degrees', 'ACL'], ['Anterior drawer', '90 degrees', 'ACL, anteromedial bundle'], ['Pivot shift', 'Extension to flexion, valgus and internal rotation', 'ACL and rotation'],
        ['Posterior sag and drawer', '90 degrees', 'PCL'], ['External rotation (dial)', '30 and 90 degrees', '30 only: posterolateral corner. Both: PCL too']
      ], 'Insall & Scott ch. 3, pp. 72–78.'),
      fig('insall-3-22', 'Pivot shift. The tibia is out of place in extension, and jumps back at 20 to 30 degrees.', INSALL('3.22', '76', TRIA)),
      fig('apley-20-8-stability', 'The collateral and cruciate tests on a patient.', APLEY('20.8', '574'))
    ], more: [
      p('How strong is the evidence? The pivot shift hurts, so it is more useful under anaesthesia. No single ligament test is enough. Combine it with the history.')
    ] },
    { id: 'meniscus-hip', title: 'Meniscus, hip, and the final list', blocks: [
      p('In an arthritic knee, a torn meniscus is common and rarely the main problem. Do not chase it. In a younger patient it matters.'),
      fig('apley-20-19-meniscus-tests', 'Top (a, b): McMurray test. Bottom: Apley’s tests, first grind (c, d), then pull (e, f). Grinding hurts with a meniscal tear. Distraction hurts with a ligament injury.', APLEY('20.19', '582')),
      fig('apley-20-9', 'Thessaly test. Stand on one leg, bend slightly, and turn.', APLEY('20.9', '575')),
      warn('Rotate the hip. If this brings back the knee pain, X-ray the pelvis before you do anything else.'),
      table('Knee pain that is not from the knee', ['Source', 'Clue'], [
        ['Hip', 'Pain on internal rotation. X-ray it'], ['Lumbar spine', 'Pain below the knee, numbness, reflex change'], ['Vessels', 'Cramp after a fixed distance, weak pulses'], ['Pes bursitis', 'One tender spot below the medial joint line']
      ], 'Campbell ch. 7, p. 425; Hoppenfeld, knee chapter.'),
      facts(['Write down the pulses and the foot movements before every knee replacement.', 'If a problem appears after surgery, you need the starting point.']),
      link('/topic/tkr-indications-guide', 'Next: does this patient need a knee replacement?', 'When to operate and when to wait'),
      pearl('One finger on the medial joint line, a varus knee that corrects, and an intact ACL: think about a partial replacement.')
    ] }
  ]
});
