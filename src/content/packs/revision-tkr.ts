import { CAMPBELL_FIG as CAMPBELL, INSALL_FIG as INSALL, REVISION_FIG as REV } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, otTips, p, pack, pearl, quickFig, remember, sequence, table, warn } from './kit';

export const revisionTkr = pack({
  id: 'revision-tkr-guide', title: 'Revision TKR: Out Gently, In Solid', place: 'complications', updated: '2026-12-23',
  summary: 'Know why it failed, get in safely, take the parts out without the bone, rebuild tibia, flexion, extension, and fix in two zones',
  aliases: ['revision TKA', 'revision knee', 'RTKA', 'augments', 'cones', 'sleeves', 'metaphyseal cone', 'offset stem', 'zonal fixation', 'joint line', 'quadriceps snip', 'tibial tubercle osteotomy', 'V-Y quadricepsplasty', 'CCK', 'rotating hinge', 'implant removal', 'stacked osteotomes', 'patella bone loss', 'cemented stem', 'press-fit stem'],
  badges: ['Insall & Scott', 'Campbell', 'Rodríguez-Merchán', 'NJR 2026'],
  basis: 'Rodríguez-Merchán, Revision Total Joint Arthroplasty (2020) ch. 2 · Insall & Scott 6th ed. ch. 170, 171, 174 · Campbell (2021) ch. 7 · Scott TKA ch. 10 · NJR 2026',
  tagline: 'No reason, no revision. If you do not know why it failed, the new one will fail too.',
  stats: [
    ['60-60-30', 'Minutes: out, in, close', 'info', 'A target from one team. A long operation means more infection.'],
    ['2 of 3', 'zones must hold', 'op', 'Joint surface, metaphysis, shaft. The surface is usually damaged, so you need another one.'],
    ['< 15 mm', 'plastic. More than that: joint line is too high', 'warn', 'Thick plastic lifts the joint. The patella then rubs on the tibia. Build the femur down instead.'],
    ['1 in 5', 'revised again by 5 years, if the first knee failed within 1 year', 'danger', 'NJR 2026. The first revision is the best chance. Send difficult ones to a centre.']
  ],
  look: ['Why did it fail?', 'Infected until proven otherwise', 'Scars, stiffness, old implant name'],
  act: [
    ['Aspirate before every revision.', 'An “aseptic” loosening may be a silent infection. Then the whole plan changes.'],
    ['Know the implant. Order its own tools and inserts.', 'Sometimes only one part must go, but only its own maker’s insert will fit.']
  ],
  flags: [
    ['Pain without a cause: do not explore.', 'Revision for unknown pain mostly gives a second painful knee.'],
    ['Tight patellar tendon while opening: stop and release more.', 'A torn tendon is the worst thing that can happen. There is no good repair.']
  ],
  numbers: ['Joint line: 15 mm above the fibular head, 25 mm below the lateral epicondyle, 30 mm below the medial one.', 'Stem goes 2 shaft widths past any window or cut.'],
  key: [
    ['Tibia first, then flexion, then extension.', 'The tibia is in both gaps. When it is flat, you have a floor to measure from.'],
    ['Flexion gap is usually too big.', 'The back of the femur is lost. A bigger femur with posterior blocks and an offset stem closes it. Thick plastic does not.'],
    ['Take the least constraint that is stable.', 'Constraint goes to the bone as load. More constraint needs longer stems.'],
    ['Time spent on removal is bone saved.', 'Cut the interface all around, then tap. If it needs a hard blow, it is not cut yet.'],
    ['Patella: leave a good one alone.', 'A firm, unworn button that tracks well is better than a thin broken patella.']
  ],
  glance: [
    sequence('In theatre', 'Open', 'Insert out', 'Femur out', 'Tibia out', 'Class', 'Tibia', 'Flexion', 'Extension', 'Patella'),
    cards('Fill the hole', ['Droplet', 'Small', 'Cement, screws', 'ok'], ['Layers', 'One side', 'Block', 'info'], ['Anchor', 'Funnel', 'Cone or sleeve', 'op']),
    dodont(['Use the most lateral useful scar', 'Look at the back of the parts: how much bone is on them?'], ['Lever on the bone', 'Evert the patella by force'])
  ],
  mistakes: [
    ['Femur sized to the bone that is left', 'Too small, loose in flexion.', 'Size from the old film, the other knee or the epicondyles, and fill the gap with blocks.'],
    ['Joint line up, thick plastic', 'Low patella, poor bend, pain.', 'Distal femoral blocks.'],
    ['Stem as the only fixation', 'It toggles above and hurts at the tip.', 'Metaphysis plus stem.']
  ],
  from: 'Rodríguez-Merchán ch. 2, pp. 13–29; Insall & Scott ch. 170, 171 and 174; Campbell ch. 7, pp. 473–476; Scott ch. 10; NJR 2026 executive summary.',
  refs: ['rodriguez-merchan-revision-2015', 'insall-6e-ch170', 'insall-6e-ch171', 'insall-6e-ch174', 'campbell-2021-ch7', 'scott-tka-3e-ch10', 'njr-2026'],
  verify: [
    'Joint line distances are averages from one book. They change with the size of the patient. Compare with the other knee.',
    'The 60-60-30 minutes are the target of one Madrid team.',
    'Skin bridge: that chapter warns about parallel cuts less than about 7 cm apart. Campbell asks for 8 cm next to an old lateral scar.',
    'Cone and sleeve results are mostly 2 to 5 years. For one tibial cone over 95% were not revised at 5 years or more.',
    'Some short reasons behind the info buttons are our own explanation, not a quote.',
    'Two-zone fixation is an expert rule (Morgan-Jones). No trial proves it.'
  ],
  parts: [
    { id: 'plan', title: 'Why did it fail?', refs: ['insall-6e-ch171', 'campbell-2021-ch7'], blocks: [
      p('A revision starts at the desk. Put the reason in one line: loose tibia in varus, unstable in flexion, infected. Then the operation has an aim.'),
      ifthen('Reason and aim', [
        ['Infection', 'Other road: DAIR, one or two stages'],
        ['Loose', 'Find why: varus, wear, infection. Correct that'],
        ['Unstable', 'Balance or more constraint. Not only a thicker insert'],
        ['Stiff', 'Wrong size or rotation? Without a cause the result is poor'],
        ['Rotation wrong, patella out', 'Revise the turned part'],
        ['No reason found', 'Do not operate. Look at hip, spine and nerves']
      ], 'Campbell ch. 7; Insall & Scott ch. 171.'),
      table('Order list', ['Must be in the room', 'Why'], [
        ['Maker’s extractor and screwdriver', 'Out without damage'],
        ['Thin osteotomes, small saw, wire saw, burr', 'Cut the interface'],
        ['Femur and tibia with blocks, stems (offset too)', 'Bone loss is always more'],
        ['Cones or sleeves', 'Funnel defects'],
        ['Semi-constrained insert and a hinge', 'Ligament can go during removal'],
        ['Antibiotic cement, cables, blood', 'You will need one of them']
      ], 'Rodríguez-Merchán ch. 2, Table 2.1; the rest is our summary of the chapter.'),
      link('/topic/pji-diagnosis-guide', 'Rule out infection'), link('/topic/knee-implant-failure-guide', 'Why knees fail'), link('/topic/revision-classifications-guide', 'AORI')
    ] },
    { id: 'open', title: 'Get in safely', refs: ['rodriguez-merchan-revision-2015', 'insall-6e-ch170'], blocks: [
      p('Stiff scar pulls on the patellar tendon. Go up the ladder, one step at a time, and stop when the tibia comes forward easily.'),
      fig('rev-2-1', 'The ladder, from left to right. Snip and tubercle osteotomy only if the first four steps are not enough.', REV('2.1', '14')),
      table('Three big doors', ['', 'How', 'When', 'After'], [
        ['Quadriceps snip', '45° up and lateral through the tendon', 'First choice', 'Normal rehab'],
        ['V-Y', 'Turn the quadriceps down', 'Very stiff, short muscle', 'Lag, brace, slow'],
        ['Tubercle osteotomy', 'Long piece, over 6 cm, 1 cm thick, lateral hinge', 'Low patella, long cemented stem', 'No active straight leg raise at first']
      ], 'Rodríguez-Merchán ch. 2, pp. 14–15; Insall & Scott ch. 170.'),
      fig('insall-170-5', 'Quadriceps snip: the cut goes up and outwards. The knee opens and the tendon insertion is safe.', INSALL('170.5', '1889')),
      fig('insall-170-10', 'Tubercle osteotomy: a long shingle opens like a door to the side. It also shows the stem.', INSALL('170.10', '1893')),
      otTips('Rodríguez-Merchán ch. 2, pp. 13–15; Scott ch. 6.',
        ['Many scars: use the most lateral one that works.', 'Skin of the knee gets its blood mostly from the medial side.'],
        ['Thick flaps, under the fascia.', 'Vessels run from deep to the skin.'],
        ['Clean both gutters and the pouch first.', 'Scar there holds the knee tight. Freeing it gives bend before any big step.'],
        ['Take the insert out early.', 'Everything becomes loose. Now you have room.'],
        ['A smooth pin in the tubercle.', 'It stops the tendon from peeling.'],
        ['Slide the patella, do not flip it.', 'Turning over is the moment when it tears.'])
    ] },
    { id: 'out', title: 'Take it out', refs: ['rodriguez-merchan-revision-2015', 'insall-6e-ch171'], blocks: [
      how(
        ['1. Insert', 'Out with its own tool or a Hohmann.', 'Room and bend.'],
        ['2. Femur', 'Cut between metal and cement, not between cement and bone. Front, chamfers, end, back.', 'Cement can be picked out. Bone cannot be put back.'],
        ['3. Tap', 'Straight along the axis with the extractor.', 'Side blows break a condyle.'],
        ['4. Tibia', 'Sublux forward, see all around. Saw medially, then behind the keel, lateral side last.', 'The posterolateral corner is the dangerous and stubborn one.'],
        ['5. Lift', 'Stack osteotomes one on another, or use the extractor.', 'They lift slowly and spread the force.'],
        ['6. Cement', 'In small pieces under vision.', 'Big pieces pull bone.'],
        ['7. Patella', 'Firm and fine: stays. Otherwise saw below the button, burr the pegs.', 'Levering breaks it.']
      ),
      fig('insall-171-5', 'Thin osteotomes go between metal and cement, along the femur.', INSALL('171.5', '1901')),
      fig('insall-171-7', 'Small saw, flat below the tray. Watch the tip: it must not dive into bone.', INSALL('171.7', '1902')),
      fig('rev-2-4', 'Look at the back. Left: clean, bone stayed in the patient. Right: a lot of bone came out.', REV('2.4', '17')),
      fig('rev-2-5', 'Tray up with the extractor. Then the cement comes out in small pieces.', REV('2.5', '18')),
      warn('Stem that does not move: window in front of the femur, or tubercle osteotomy on the tibia. Do not hammer more.')
    ] },
    { id: 'build', title: 'Build it: three steps', refs: ['rodriguez-merchan-revision-2015', 'insall-6e-ch171', 'insall-6e-ch174', 'scott-tka-3e-ch10'], blocks: [
      p('Now you have two broken ends. Build a floor, then the space in bend, then the space in straight.'),
      table('Step by step', ['Step', 'Aim', 'With what'], [
        ['1. Tibia', 'Flat, 90° to the shaft, near its old height', 'Small cut, block, cone, stem'],
        ['2. Flexion', 'Femur of the right size and rotation', 'Epicondyles, posterior blocks, offset stem'],
        ['3. Extension', 'Joint line back at its place', 'Distal blocks, then choose the insert']
      ], 'Rodríguez-Merchán ch. 2, pp. 19–20; Insall & Scott ch. 171.'),
      quickFig('insall-171-17', 'Loose in flexion: fill behind the femur and below the tibia. Not only with thick plastic.', INSALL('171.17', '1906')),
      ifthen('Gaps in revision', [
        ['Loose in bend, fine in straight', 'Bigger femur, posterior blocks'],
        ['Loose in straight, fine in bend', 'Distal femoral blocks'],
        ['Loose in both', 'Thicker insert or tibial blocks'],
        ['Still loose on one side', 'More constraint']
      ], 'Insall & Scott ch. 171 and 174, p. 1940.'),
      fig('campbell-7-57', 'Blocks and wedges on femur and tibia.', CAMPBELL('7.57', '452')),
      fig('rev-2-10', 'Porous cone pressed into the femur. Bone grows into it. The knee is cemented inside it.', REV('2.10', '23')),
      fig('rev-2-9', 'A, bone loss below the tray. B and C, sleeve and stem hold deeper, in good bone.', REV('2.9', '23')),
      table('Cone or sleeve?', ['', 'Cone', 'Sleeve'], [
        ['Joined to the implant', 'With cement', 'By a taper'], ['Turn it separately from the implant', 'Yes', 'No'], ['Prepare', 'Burr or reamer', 'Broaches'], ['Problem', 'Hard to take out, cracks', 'Broken junction in a few']
      ], 'Insall & Scott ch. 174, pp. 1942–1945; Rodríguez-Merchán ch. 2, pp. 22–23.')
    ] },
    { id: 'fix', title: 'Fix it, and how much constraint', refs: ['rodriguez-merchan-revision-2015', 'insall-6e-ch171'], blocks: [
      table('Which stem?', ['', 'Cemented', 'Press-fit'], [
        ['Good for', 'Soft bone, wide canal', 'Good shaft that fits'], ['Length', 'Short is enough', 'Long, reaches the shaft'], ['Plus', 'Holds at once, carries antibiotic', 'Easier to take out, guides the line'], ['Minus', 'Hard to take out', 'Pain at the tip, can force a wrong line']
      ], 'Rodríguez-Merchán ch. 2, pp. 24–25; Scott ch. 10. “Easier to take out” is general teaching.'),
      fig('insall-171-24', 'Offset stem: the canal is not in the middle of the bone. The step in the stem solves it.', INSALL('171.24', '1912')),
      fig('rev-2-13', 'Long press-fit stems on both sides.', REV('2.13', '26')),
      ifthen('Constraint', [
        ['Both collaterals good', 'PS'], ['One weak, some bone loss', 'Semi-constrained (CCK)'], ['Both gone, big bone loss, or hyperextension', 'Rotating hinge']
      ], 'Rodríguez-Merchán ch. 2, pp. 26–27.'),
      fig('rev-2-15', 'Patella after removal. Over 10 mm: new button. Thin: leave it, graft it, or porous metal.', REV('2.15', '28')),
      facts(['Rebuilding a collateral ligament with a graft gave poor results.', 'So surgeons use more constraint instead.'], ['Weight at once is usual, if the build is firm.', 'If in doubt: part weight for 6 weeks, then a film.']),
      link('/topic/constraint-principles-guide', 'Constraint'), link('/topic/stiffness-extensor-guide', 'Extensor mechanism'), link('/checklists/tkr-planning', 'TKR planning'),
      pearl('Before closing, ask: is the reason for the failure gone? If the answer is not clear, look again.'),
      remember(['FLOOR, BEND, STRAIGHT', 'And two zones that hold.'])
    ] }
  ]
});
