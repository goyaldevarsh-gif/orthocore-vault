import { CAMPBELL_FIG as CAMPBELL, SCOTT_FIG as SCOTT } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, otTips, p, pack, pearl, quickFig, remember, sequence, table, warn } from './kit';

export const complexPrimary = pack({
  id: 'complex-primary-guide', title: 'Complex Primary: First Joint, Hard Joint', place: 'complications', updated: '2026-12-23',
  summary: 'Bone loss, stiff knee, old osteotomy, old plate, no patella, Charcot, haemophilia: what to expect, what to order, what to do first',
  aliases: ['complex primary TKR', 'complex primary THR', 'bone loss primary knee', 'tibial defect', 'screw and cement', 'TKR after HTO', 'TKR after osteotomy', 'patella baja', 'ankylosed knee', 'stiff knee TKR', 'severe varus', 'severe valgus', 'flexion contracture', 'TKR after patellectomy', 'Charcot knee', 'haemophilia TKR', 'retained hardware', 'malunion TKR', 'conversion THR', 'extra-articular deformity'],
  badges: ['Campbell', 'Scott'],
  basis: 'Campbell (2021) ch. 7, pp. 449–458 · Scott TKA manual (3rd ed.) ch. 6, 8 and 10 · links to our deformity and special hip pages',
  tagline: 'The difficult part is not the implant. It is what you did not expect.',
  stats: [
    ['5 – 10 – more', 'mm of missing tibia: cement, screws, block', 'info', 'Small: cement. Medium: screws in cement or graft. Bigger: metal block and stem.'],
    ['8 cm', 'of skin between a new and an old lateral cut', 'warn', 'The knee skin is fed from the medial side. A thin bridge dies.'],
    ['4 to 6 weeks', 'between plate removal and TKR, if the cut is big and separate', 'op', 'The first wound heals, and cultures can come back.'],
    ['100%', 'Factor VIII level around surgery in haemophilia', 'danger', 'Campbell: below 80% more problems. A haematologist runs this, not the surgeon.']
  ],
  look: ['Old scars, old metal, old infection?', 'Can the knee bend past 70?', 'Is the bend in the bone or in the joint?'],
  act: [
    ['Long leg film, and lateral views of the whole bone.', 'A bow or an old fracture decides whether a rod can go in.'],
    ['Order one step more: stems, blocks, semi-constrained insert.', 'The ligament or the bone may be worse than on film.']
  ],
  flags: [
    ['Old plate or old infection: CRP, needle, cultures first.', 'A new joint in an infected bone is a disaster.'],
    ['Never evert the patella by force in a stiff knee.', 'The tendon tears off the bone.']
  ],
  numbers: ['Lateral condyle missing: cut from the good medial side, fill the lateral gap.', 'Patella after the cut: at least 10 mm.'],
  key: [
    ['Do not cut down to the bottom of the hole.', 'Bone gets softer with each millimetre, and the joint line moves. Cut normally, and fill what is missing.'],
    ['After a closing osteotomy bone is missing laterally.', 'So the usual “9 mm from the lateral side” takes far too much medially.'],
    ['Stem when you fill.', 'A filled corner is weak at first. The stem carries load past it.'],
    ['Charcot or no ligaments: hinge.', 'These knees dislocate early. No pain warns the patient.']
  ],
  glance: [
    cards('Four kinds of hard', ['Bone', 'Bone missing', 'Fill', 'info'], ['Lock', 'Stiff', 'Open up', 'warn'], ['Anchor', 'Old metal', 'Plan', 'op'], ['Users', 'Sick tissue', 'Team', 'danger']),
    sequence('Plan', 'Scars', 'Infection?', 'Long film', 'Metal out?', 'Exposure', 'Fill', 'Stem', 'Constraint'),
    dodont(['Template offset stems after an osteotomy', 'Use navigation or a short rod when the canal is bent'], ['Take all metal out just because it is there', 'Promise full bend to a stiff knee'])
  ],
  mistakes: [
    ['Tibia cut to the bottom of a medial defect', 'Small, soft tibia, thick plastic, low fibula.', 'Cut 8 to 10 mm from the good side, fill the rest.'],
    ['Straight stem in a shifted tibia', 'It hits the cortex, the tray hangs over.', 'Offset or short stem. Template first.'],
    ['Stiff knee opened like a normal one', 'Tendon torn in the first ten minutes.', 'Snip early, pin in the tubercle.']
  ],
  from: 'Campbell ch. 7, pp. 449–458; Scott ch. 6, 8 and 10.',
  refs: ['campbell-2021-ch7', 'scott-tka-3e-ch6', 'scott-tka-3e-ch8', 'scott-tka-3e-ch10', 'scott-tka-3e-ch4'],
  verify: [
    'Defect limits (5, 10 mm) differ between books and implants. Campbell says under 5 mm for cement alone.',
    'Screws in cement: good at about 7 years in 145 knees, but these are old series.',
    'TKR after osteotomy: some studies show worse results, others the same (Campbell).',
    'Infection after TKR in HIV: 7.7% against 3.3% in one review. In haemophilia with HIV older rates reach 30%.',
    'Factor levels and drugs belong to the haematologist. We give only the number printed in Campbell.'
  ],
  parts: [
    { id: 'bone', title: 'Bone is missing', refs: ['campbell-2021-ch7', 'scott-tka-3e-ch10', 'scott-tka-3e-ch4'], blocks: [
      p('In a severe varus knee the medial tibia is eaten away behind. In a valgus knee the lateral femoral condyle is too small. The answer is the same: normal cut, fill the rest.'),
      quickFig('campbell-7-53', 'A, hole with a rim: pack it with bone. B, edge gone: needs support.', CAMPBELL('7.53', '450')),
      table('Fill it', ['Depth', 'Way', 'Note'], [
        ['Under 5 mm', 'Cement', 'Drill the hard bone first'],
        ['5 to 10 mm', 'Screws in cement, or your own bone', 'Screw head below the tray'],
        ['Over 10 mm, one side', 'Metal block and stem', 'Make a flat step'],
        ['Hole in the middle', 'Bone chips around a trial stem', 'Free bone from your own cuts'],
        ['Very big', 'Cone or sleeve', 'As in revision']
      ], 'Our summary of Campbell ch. 7, pp. 449–452 and Scott ch. 10.'),
      fig('campbell-7-54', 'Screws hold up the cement like steel in concrete.', CAMPBELL('7.54', '450')),
      fig('campbell-7-55', 'Own bone: make the hole flat, screw a piece from the femoral cut on it, cut again.', CAMPBELL('7.55', '451')),
      fig('scott-10-7', 'Blocks below and behind the femoral condyle.', SCOTT('10.7')),
      link('/topic/revision-classifications-guide', 'AORI')
    ] },
    { id: 'stiff', title: 'The stiff or fused knee', refs: ['scott-tka-3e-ch6', 'campbell-2021-ch7'], blocks: [
      p('Two different knees. One is stuck straight: the problem is the quadriceps. The other is stuck bent: the problem is the back.'),
      table('Two plans', ['Step', 'Stuck straight', 'Stuck bent'], [
        ['Door', 'Snip or inverted V', 'Snip or inverted V'],
        ['First cut', 'Free the joint, bend gently', 'Small tibial cut first, no slope'],
        ['PCL', 'As usual', 'Take it out, PS'],
        ['Key', 'Thin the front: trochlea and patella. No big femur', 'Take spurs behind, strip the capsule'],
        ['Still not enough', 'V-Y lengthening', 'A little more distal femur']
      ], 'Scott ch. 6. More distal femur for a contracture is standard teaching.'),
      quickFig('scott-6-1', 'Inverted V in the quadriceps tendon. It takes the pull off the patellar tendon and closes well.', SCOTT('6.1')),
      fig('scott-6-2', 'A smooth pin in the tubercle: cheap insurance for the tendon.', SCOTT('6.2')),
      facts(['The bend you see at closure, with gravity only, is the bend the patient will get.', 'So measure it and write it down.']),
      link('/topic/tka-deformity-correction', 'Deformity, step by step'), link('/topic/alignment-deformity-guide', 'Where is the bend?')
    ] },
    { id: 'osteotomy', title: 'After osteotomy, plate or fracture', refs: ['scott-tka-3e-ch8', 'campbell-2021-ch7'], blocks: [
      quickFig('campbell-7-64', 'After a closing-wedge osteotomy: the lateral tibia is already short. Cut very little there.', CAMPBELL('7.64', '457')),
      table('Six traps after osteotomy', ['Trap', 'Answer'], [
        ['Low patella, scar', 'Free the tendon, snip, pin'],
        ['Tibia slopes up at the front', 'Cut at 90°, no slope'],
        ['Lateral bone missing', 'Small cut, lateral block'],
        ['Shaft shifted', 'Offset stem or short stem'],
        ['Not healed', 'Clean, graft, long stem as a nail'],
        ['Flexion gap crooked', 'Balance the gap, not only the lines']
      ], 'Scott ch. 8; Campbell ch. 7, p. 456.'),
      fig('scott-8-5', 'Slope reversed after osteotomy: the plateau now looks forward. Cut it at 90 degrees.', SCOTT('8.5')),
      fig('campbell-7-46b', 'Femur healed crooked. No rod can pass. The knee was done with navigation.', CAMPBELL('7.46', '443')),
      otTips('Scott ch. 8; Campbell ch. 7, p. 456.',
        ['Staples and screws: out in the same operation, only if in the way.', 'Every extra cut costs skin.'],
        ['Big plate with its own scar: out 4 to 6 weeks before.', 'And send cultures.'],
        ['PS knee after an osteotomy.', 'The PCL is hard to balance when the slope has changed.'],
        ['Check tray rotation twice.', 'The upper piece may have turned on the shaft. The tubercle then lies to you.']),
      link('/topic/tkr-alternatives-guide', 'Osteotomy itself')
    ] },
    { id: 'tissue', title: 'Difficult patient, difficult tissue', refs: ['campbell-2021-ch7'], blocks: [
      table('Before you say yes', ['Problem', 'Danger', 'Plan'], [
        ['No patella', 'Weak, unstable front to back', 'PS design. Say that strength stays less'],
        ['Charcot', 'Dislocates, breaks', 'Good line, stems, hinge, brace. Many should not have it'],
        ['Haemophilia', 'Bleeding, infection, stiff', 'Factor plan, special centre'],
        ['HIV', 'Infection', 'Low viral load, CD4 checked, specialist letter'],
        ['Psoriasis near the cut', 'Bacteria in the plaque', 'Treat the skin first'],
        ['Diabetes', 'Wound, infection', 'HbA1c, optimise'],
        ['Rheumatoid', 'Soft bone, weak ligament', 'Graft cysts, PS, gentle hands']
      ], 'Campbell ch. 7, pp. 457–458; Scott ch. 10 (cysts).'),
      fig('campbell-7-67', 'Haemophilia: medial tibia rebuilt with own bone and screws, stems on both sides.', CAMPBELL('7.67', '458')),
      warn('In Charcot the absence of pain is the problem. The patient walks on a broken knee and says it is fine.'),
      link('/topic/preop-evaluation-guide', 'Pre-OT evaluation')
    ] },
    { id: 'hip', title: 'The hard hip', blocks: [
      p('The hip has its own page with figures. Here only the one-line plan for each.'),
      ifthen('Hard hip, one line', [
        ['Dysplasia', 'Small cup in the true socket, small stem, maybe shorten'],
        ['Protrusio', 'Hold on the rim, graft the floor'],
        ['Old nail or plate', 'Dislocate first, then metal out'],
        ['Failed neck fracture', 'High dislocation risk: large head or dual mobility'],
        ['Fused hip', 'Test the abductors before you promise'],
        ['Stiff spine', 'Plan sitting and standing']
      ], 'Summary of our special hips and spine pages.'),
      link('/topic/thr-special-hips-guide', 'Special hips', 'Every type with films'), link('/topic/thr-spinopelvic-guide', 'Stiff spine'), link('/classifications/crowe', 'Crowe'),
      pearl('If you say “I will see in theatre” more than once in the plan, the plan is not ready.'),
      how(['The day before', 'Open the boxes. Read the labels aloud: size, side, stems, blocks.', 'The missing box is always the one you need.']),
      remember(['SCAR, BUG, BOW, HOLE, LIGAMENT', 'Five checks before every hard joint.'])
    ] }
  ]
});
