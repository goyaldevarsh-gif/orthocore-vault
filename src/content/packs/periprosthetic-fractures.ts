import { CAMPBELL_FIG as CAMPBELL, CAMPBELL_HIP_FIG as HIP } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, otTips, p, pack, quickFig, remember, sequence, table, warn } from './kit';

export const periprostheticFractures = pack({
  id: 'arthroplasty-periprosthetic-fractures-guide', title: 'Fractures Around Hip and Knee Implants', place: 'complications', updated: '2026-12-23',
  summary: 'Three questions decide everything: where is it, is the implant fixed, and is the bone good?',
  aliases: ['periprosthetic fracture', 'Vancouver classification', 'Vancouver B1', 'B2', 'B3', 'Rorabeck', 'Lewis Rorabeck', 'Felix classification', 'supracondylar fracture above TKR', 'interprosthetic fracture', 'intraoperative femur fracture THR', 'calcar crack', 'cerclage', 'distal femoral replacement', 'acetabular fracture around cup'],
  badges: ['Campbell'],
  basis: 'Campbell (2021) ch. 3 and ch. 7',
  tagline: 'Where? Fixed? Bone? Then plate or revise.',
  stats: [
    ['Fixed: plate', 'Loose: revise', 'ok', 'A plate cannot hold a stem that moves. A new stem is not needed if the old one is solid.'],
    ['B2 as B1', 'The classic error', 'danger', 'A loose stem is called fixed, and gets a plate. It fails. Check the old films, and test the stem in theatre.'],
    ['1.7%', 'crack in theatre, first hip', 'warn', '12% in revision. More with cementless stems, women, and old age (Mayo registry).'],
    ['0.3 to 2%', 'break above a knee', 'info', 'Soft bone, a notch, steroids, rheumatoid disease.']
  ],
  look: [['Whole bone on the film, joint above and below.', 'A second implant changes the plan.'], 'Old films: was it loose already?', ['Pain before the fall?', 'Then the stem was probably loose.']],
  act: [['Treat like a hip fracture: pain, fluids, medical doctor, early surgery.', 'These patients are old. Many die in the first year.'], ['Find the implant name.', 'The team must bring the right parts.']],
  flags: [['Pain before the fall, or high CRP.', 'Loose or infected. Take samples in theatre.'], ['No foot pulse, or open wound.', 'First things first.']],
  numbers: ['Overlap plate and stem by at least 2 shaft widths.', 'Knee: type I still, type II moved, type III loose.'],
  key: [
    ['Fixation of the implant decides, not the line of the fracture.', 'The implant is part of the bone now.'],
    ['Test the stem in theatre in every “B1”.', 'Up to that moment you do not know.'],
    ['Do not leave a gap between two implants.', 'All bending goes to that short piece of bone.'],
    ['Let them walk soon.', 'Choose the operation that allows weight early. Bed rest kills old people.']
  ],
  glance: [
    sequence('Three questions', 'Where?', 'Fixed?', 'Bone good?', 'Plan'),
    cards('Hip: Vancouver', ['Triangle', 'A', 'Trochanter. Mostly leave', 'ok'], ['ShieldCheck', 'B1', 'Stem fixed: plate', 'info'], ['Unlink', 'B2', 'Stem loose: long stem', 'warn'], ['ShieldAlert', 'B3', 'Loose, bad bone: rebuild', 'danger'], ['Ruler', 'C', 'Far below: plate', 'info']),
    dodont(['Compare with the last good film', 'Bring revision set to a B1', 'Join both implants with one long plate'], ['Wires alone for a B1', 'Stop a plate at the tip of the stem', 'Weeks in bed'])
  ],
  mistakes: [
    ['Plate on a loose stem', 'It fails in months.', 'Test the stem. Loose: long stem past the fracture.'],
    ['Crack in theatre: “it is stable”', 'The stem sinks and the crack runs down.', 'See the whole crack. Wire before the final stem.'],
    ['Short plate between hip stem and knee', 'New fracture in between.', 'Long plate that overlaps both.']
  ],
  from: 'Campbell ch. 3, pp. 263–270, and ch. 7, pp. 465–470.',
  refs: ['campbell-2021-ch3', 'campbell-2021-ch7', 'felix-1997'],
  verify: [
    'Overlap by two shaft widths is standard fracture teaching. Campbell says to avoid stress areas between implants, without a number.',
    'Plate or nail above a knee: both have good series. The choice depends on the implant box and the bone.',
    'Weight bearing after fixation differs between surgeons.',
    'Classification pictures and grades have their own pages. Here we use them to decide.'
  ],
  parts: [
    { id: 'hip', title: 'Hip: Vancouver, and what to do', refs: ['campbell-2021-ch3'], blocks: [
      p('A is at the trochanter. B is around the stem or at its tip. C is well below. In B you ask two more questions: is the stem fixed, and is the bone good?'),
      ifthen('After surgery', [
        ['A, not moved', 'Crutches', 'Tendons hold it. Lesser trochanter: operate only if it takes the inner cortex with it.'],
        ['A, greater trochanter pulled away', 'Fix it', 'The abductors are attached there.'],
        ['B1. Stem fixed', 'Plate: screws below, cables or short screws above', 'The stem is good. Wires alone fail often.'],
        ['B2. Stem loose', 'Long cementless stem past the fracture, plus cables', 'It fixes in the good bone below.'],
        ['B3. Loose, bone is poor', 'Fluted tapered stem, or proximal femoral replacement', 'The top does not carry any more.'],
        ['C. Far below the stem', 'Plate. Leave the stem alone', 'Overlap the stem.'],
        ['D. Between hip and knee implants', 'One long plate if both are fixed', 'Loose: revise that one.']
      ], 'Campbell ch. 3, pp. 264–267.'),
      quickFig('camp-hip-3-119', 'B1. A, the stem is fixed. B, plate with screws below and cable above.', HIP('3.119', '267')),
      fig('camp-hip-3-121', 'B2. The loose stem was changed to a long one, with cables.', HIP('3.121', '267')),
      fig('camp-hip-3-122', 'B3. Fluted tapered stem. The bone above has started to come back.', HIP('3.122', '268')),
      fig('camp-hip-3-123', 'C. Plate, stem not touched.', HIP('3.123', '268')),
      link('/classifications/vancouver', 'Vancouver classification')
    ], more: [
      fig('camp-hip-3-120', 'Side plate plus a bone strut in front.', HIP('3.120', '267')),
      fig('camp-hip-3-124', 'Between two implants: one long plate.', HIP('3.124', '269'))
    ] },
    { id: 'hip-theatre', title: 'Hip: it cracks in theatre', refs: ['campbell-2021-ch3'], blocks: [
      p('It happens when you dislocate the hip, when you broach, or when you hit in the final stem. The sound changes, or the stem suddenly goes in easily.'),
      how(
        ['Stop hitting', 'Leave the broach in.', 'If you take it out the crack closes, and you think that it is shorter.'],
        ['See the end of the crack', 'Open more. Do not guess.'],
        ['Take the stem out, put a cable around', 'One cable below the end of the crack.', 'It stops the crack from running down.'],
        ['One size smaller broach inside while you tighten', 'So that the bone does not collapse.'],
        ['Put the final stem in', 'The cable gets tight.'],
        ['Past the tip? Longer stem', 'And a plate or strut if it is not stable.']
      ),
      quickFig('camp-hip-3-118', 'In theatre: A upper end, B around the stem, C below. 1 hole, 2 crack, 3 moved.', HIP('3.118', '265')),
      otTips('Campbell ch. 3, pp. 263–264.',
        ['Hip does not dislocate? Release more', 'Remove the rim spur, or cut the neck first. Never twist the leg by force.'],
        ['Narrow canal: ream, then broach', 'A broach crushes soft bone. It cannot remove hard bone.'],
        ['Thin bone or old screw holes: cable first', 'Before the first hit.']),
      facts(['Cup side: 0.4% in cementless cups.', 'Stable: add screws. Not stable: change to a cup with many screws, or plate the back column.']),
      fig('camp-hip-3-125', 'Plan for fractures around the cup.', HIP('3.125', '270'))
    ], more: [fig('camp-hip-3-118b', 'What to do for each type in theatre.', HIP('3.118', '266'))] },
    { id: 'knee-femur', title: 'Knee: above the femur', refs: ['campbell-2021-ch7'], blocks: [
      p('This is the most common one around a knee. An old person, soft bone, a simple fall.'),
      quickFig('campbell-7-80', 'Fracture just above the femoral component.', CAMPBELL('7.80', '468')),
      ifthen('Rorabeck and Lewis', [
        ['I. Not moved, implant fixed', 'Brace, follow with films', 'Many surgeons still fix it so that the patient can move.'],
        ['II. Moved, implant fixed', 'Locked plate, or nail from below', 'Bone is short and soft. Locked screws hold better.'],
        ['III. Implant loose', 'Revise with a stem. Very poor bone: distal femoral replacement', 'Allows weight at once.']
      ], 'Campbell ch. 7, pp. 468–470.'),
      table('Nail or plate?', ['Nail', 'Plate'], [
        ['Box of the femur must be open', 'Works with every design'],
        ['Enough bone for two locking screws below', 'Short piece below is possible'],
        ['Small wounds', 'Slide it under the muscle'],
        ['11 of 13 healed in about 16 weeks', 'Early movement in the series']
      ], 'Campbell ch. 7, pp. 468–469.'),
      fig('campbell-7-81', 'Nail from below. C, D healed.', CAMPBELL('7.81', '469')),
      fig('campbell-7-82', 'Locked plate, slid in under the muscle.', CAMPBELL('7.82', '469')),
      fig('campbell-7-83', 'Decision tree.', CAMPBELL('7.83', '470')),
      link('/classifications/rorabeck', 'Rorabeck classification')
    ], more: [facts(['Notch and fracture: not settled.', 'In the laboratory a notch weakens bone. In 1,089 knees with 30% notches, both fractures were in knees without a notch.'])] },
    { id: 'knee-tibia', title: 'Knee: tibia and patella', refs: ['campbell-2021-ch7', 'felix-1997'], blocks: [
      p('Tibial fractures are rare. Most of them near the tray mean a loose tray.'),
      quickFig('campbell-7-84', 'Felix: I plateau, II around the stem, III below the stem, IV tubercle.', CAMPBELL('7.84', '470')),
      ifthen('Decide', [
        ['Tray fixed, not moved', 'Brace'],
        ['Tray fixed, moved', 'Plate', 'Short screws beside the keel.'],
        ['Tray loose', 'Revise with a stem past the fracture', 'Add metal or graft.'],
        ['Tubercle pulled off', 'Fix it, protect it, leg straight', 'It is the extensor mechanism.'],
        ['Patella, leg lifts', 'Splint 6 weeks', 'Leave the button if fixed.']
      ], 'Campbell ch. 7, pp. 465–469.'),
      link('/classifications/felix', 'Felix classification'),
      link('/classifications/ortiguera-berry', 'Patella: Ortiguera and Berry'),
      link('/topic/stiffness-extensor-guide', 'Patella fracture in detail')
    ] },
    { id: 'after', title: 'After the operation', refs: ['campbell-2021-ch7', 'campbell-2021-ch3'], blocks: [
      facts(
        ['Sit out on day 1. Walk as early as the fixation allows.', 'Lungs, skin and muscle fail quickly in bed.'],
        ['Knee: start bending early if the fixation is stable.', 'A healed fracture in a stiff knee is half a success.'],
        ['Find the reason for the fall.', 'Eyes, tablets, blood pressure, home.'],
        ['Treat the bone.', 'Osteoporosis was the first disease. The next fracture can be prevented.']
      ),
      warn('New pain after a good start: the stem may have been loose. Film again.'),
      remember(['W-F-B', 'Where, Fixed, Bone.'])
    ] }
  ]
});
