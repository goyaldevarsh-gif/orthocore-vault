import { CAMPBELL_FIG as CAMPBELL, INSALL_FIG as INSALL, SCOTT_FIG as SCOTT } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, otTips, p, pack, quickFig, remember, sequence, table, warn } from './kit';

export const tkrTroubleshooting = pack({
  id: 'tkr-troubleshooting-guide', title: 'TKR: When It Goes Wrong on the Table', place: 'kneeSurgery', updated: '2026-12-23',
  summary: 'Gaps that do not match, holes in the bone, a cut MCL, a torn patellar tendon, a crack or bleeding: what to do now',
  aliases: ['intraoperative complications TKR', 'MCL injury', 'cut MCL', 'patellar tendon avulsion', 'patellar tendon rupture', 'extensor mechanism injury', 'bone defect tibia', 'Rand classification', 'AORI', 'metal augment', 'wedge', 'tibial bone loss', 'popliteus impingement', 'notching', 'popliteal artery injury', 'trial does not fit', 'patella not tracking', 'flexion gap tight', 'extension gap loose', 'intraoperative fracture'],
  badges: ['Scott', 'Insall & Scott', 'Campbell'],
  basis: 'Scott, 3rd ed. ch. 2 and 13 · Insall & Scott 6th ed. ch. 150 · Campbell (2021) ch. 7',
  tagline: 'Stop. Say it aloud. Find the cause. Then fix that.',
  stats: [
    ['4 moments', 'when the MCL gets cut', 'danger', 'Opening the inner side, taking out the meniscus, the back femoral cut and the tibial cut (Scott). A retractor protects it in all four.'],
    ['5 and 10 mm', 'Depth of a bone hole that changes the plan', 'warn', 'Under 5 mm cement. Between 5 and 10 graft. Over 10 a metal wedge.'],
    ['4 weeks', 'Protection after a tendon repair, at least', 'info', 'The tendon heals to bone slowly. Lifting the straight leg pulls it off again.'],
    ['Pulse', 'before you close', 'ok', 'An arterial injury found now can be repaired. Found tomorrow, the leg may be lost.']
  ],
  look: ['Trial in: which gap, which side, which angle?', ['Tubercle: is the tendon still on?', 'Look each time you bend the knee past 90 degrees in a stiff leg.']],
  act: [
    ['Keep the trials in while you think.', 'They hold the knee and show the problem. Cutting more bone is the last answer, not the first.'],
    ['Call early: senior, vascular surgeon, implant store.', 'Ten minutes of waiting is better than a wrong step.']
  ],
  flags: [
    ['Bright blood from the back of the knee: pack it, cuff up, call the vascular surgeon.', 'Blind clamping hurts the nerve beside the artery.'],
    ['Knee opens on the inner side with no end point: the MCL is gone.', 'If you close like this, the knee falls into valgus.']
  ],
  numbers: ['Tibial cut: not deeper than about 10 mm from the good side.', 'Notch of the femur deeper than 3 mm: think of a stem.'],
  key: [
    ['One gap wrong: femur. Both wrong: tibia or insert.', 'This one line answers most problems with trials.'],
    ['Do not chase a hole with a deeper cut.', 'Bone gets weaker with each millimetre, and the tray gets smaller.'],
    ['A tendon that starts to peel is a warning. A torn one is a disaster.', 'So extend the exposure when you see the first white line.'],
    ['Final knee different from the trial? Something is not seated.', 'The bones did not change in two minutes.']
  ],
  glance: [
    sequence('When something is wrong', 'Stop', 'Trials in', 'Name it', 'Cause', 'Small fix', 'Test again'),
    cards('Five emergencies', ['Scissors', 'MCL cut', 'Repair, protect or constrain', 'danger'], ['Unlink', 'Tendon off', 'Fix, augment, brace', 'danger'], ['Bone', 'Bone crack', 'Screw or stem', 'warn'], ['Droplet', 'Artery', 'Pack and call', 'danger'], ['Square', 'Bone hole', 'Cement, graft, wedge', 'info']),
    dodont(['Put in a pin before the tendon peels', 'Mark tray rotation before cement', 'Write the event in the notes'], ['Cut more bone in a hurry', 'Close a knee that you do not trust', 'Hide it from the patient'])
  ],
  mistakes: [
    ['Deeper tibial cut to get below the hole', 'Weak bone, small tray, thick insert.', 'Cut at the normal level and fill the hole.'],
    ['Thicker insert for a knee that is loose only in extension', 'Now it does not bend.', 'Build up the distal femur, with a stem.'],
    ['Lateral release for a patella that tilts', 'It tilts again later, and the patella loses blood supply.', 'Look at femoral and tray rotation and at patellar thickness first.']
  ],
  from: 'Scott ch. 2 and 13; Insall & Scott ch. 150, pp. 1712–1719; Campbell ch. 7, pp. 448–453.',
  refs: ['scott-tka-3e-ch2', 'scott-tka-3e-ch13', 'insall-6e-ch150', 'campbell-2021-ch7', 'insall-6e-ch142', 'aaos-knee-surgical-2022'],
  verify: [
    'MCL cut in theatre: Scott repairs and braces. Others go straight to a constrained knee. A small series (15 knees) did well with neither. We show the choices, and the evidence is weak.',
    'Notch over 3 mm as a reason for a stem is common teaching. We did not find a fixed number in the opened chapters.',
    'Fracture steps are short here. The page on fractures around the knee gives the details.',
    'Depth steps (5 and 10 mm) are Insall & Scott. Rand and AORI are named for the grade only.'
  ],
  parts: [
    { id: 'gaps', title: 'The trial does not feel right', refs: ['insall-6e-ch150', 'scott-tka-3e-ch2', 'campbell-2021-ch7'], blocks: [
      ifthen('Find your problem', [
        ['Tight in flexion only', 'Free the PCL or go PS. Add slope. Then a smaller femur', 'Scott adds slope up to 10 degrees at most. First check that the tibial cut is not sloping forwards.'],
        ['Loose in flexion only', 'Bigger femur with metal at the back. Or thicker insert and release behind', 'The posterior cut was too deep, or the size is too small.'],
        ['Tight in extension only', 'Clear the back. Release the capsule. Then 2 mm more distal femur', 'Osteophytes behind are the usual reason.'],
        ['Loose in extension only', 'Metal on the distal femur, with a stem', 'More cutting cannot help. You must add.'],
        ['Tight in both', 'Take 2 mm more tibia', 'The tibia sits in both gaps.'],
        ['Loose in both', 'Thicker insert', 'Same reason.'],
        ['Inner or outer side only', 'Release the tight side', 'In flexion check the femoral rotation first.']
      ], 'Insall & Scott ch. 150, pp. 1717–1719; Scott ch. 2; Campbell ch. 7, pp. 448–449.'),
      quickFig('insall-150-108', 'A, normal gaps. B, extension gap too large. C, the answer: build up the femur.', INSALL('150.108', '1719')),
      fig('insall-150-107', 'What each cut does to the two gaps. Tibia changes both, the femur changes one.', INSALL('150.107', '1718')),
      table('Other surprises', ['You see', 'Think of', 'Do'], [
        ['Final knee tighter than the trial', 'Femur sits proud or bent, cement under the tray', 'Look at the chamfers. Take it off while it is soft'],
        ['Tray has turned', 'Soft bone, no mark', 'Mark the front with blue dye before cement'],
        ['Clunk at the outer back, 40 to 90 degrees', 'Popliteus rubs on bone or metal', 'Clear osteophytes, smaller femur. Release it from the femur last'],
        ['Patella tilts', 'Femur or tray turned in, thick patella', 'Correct the cause. Lateral release last'],
        ['Knee springs back from full extension', 'Tight back capsule, or a thick insert', 'Clear the back']
      ], 'Insall & Scott ch. 150, pp. 1717–1719; Scott ch. 13.'),
      link('/topic/tka-gap-balancing', 'The full nine-box gap grid')
    ] },
    { id: 'bone', title: 'A hole in the bone', refs: ['insall-6e-ch150', 'campbell-2021-ch7'], blocks: [
      p('In a bad bow leg the inner tibia is worn like a step. Make the normal cut first. What is left of the hole is your real problem, and it is often small.'),
      quickFig('insall-150-98', 'Under 5 mm cement. 5 to 10 mm graft. Over 10 mm a wedge.', INSALL('150.98', '1712')),
      fig('insall-150-97', 'Wrong: cut to the bottom of the hole. Right: cut at the normal level.', INSALL('150.97', '1712')),
      ifthen('Fill it', [
        ['Under 5 mm', 'Cement. Drill the hard base. Screws if wide', 'Simple and strong in old patients.'],
        ['5 to 10 mm', 'Bone from the cuts, fixed with screws', 'Good for young patients. It must sit on bleeding bone.'],
        ['Over 10 mm', 'Metal wedge or block, with a stem', 'Strong at once.'],
        ['Ring of bone is whole (contained)', 'Pack with bone chips or cement', 'The rim carries the tray.']
      ], 'Insall & Scott ch. 150, pp. 1712–1716; Campbell ch. 7, pp. 450–452.'),
      fig('campbell-7-53', 'A, contained: the rim is whole. B, not contained: the rim is missing.', CAMPBELL('7.53', '450')),
      fig('insall-150-101', 'Graft: freshen the base, fit the piece, fix it with screws, cut it flat.', INSALL('150.101', '1714'))
    ], more: [
      fig('insall-150-99', 'Step cut: turn a slope into a step, so that cement is pressed and not pushed out.', INSALL('150.99', '1712')),
      fig('campbell-7-54', 'Screws under the tray carry the cement.', CAMPBELL('7.54', '450')),
      fig('insall-150-105', 'A metal wedge on the inner side.', INSALL('150.105', '1717')),
      fig('insall-150-106', 'Valgus knee: the hole is on the outer femur. Build it up.', INSALL('150.106', '1717')),
      fig('campbell-7-57', 'Wedges for femur and tibia.', CAMPBELL('7.57', '452')),
      fig('campbell-7-58', 'Porous metal cones for large holes.', CAMPBELL('7.58', '452')),
      facts(
        ['Move the tray to the good side if the hole is small.', 'A smaller tray, placed outwards, may leave the hole uncovered. Then trim the loose edge.'],
        ['Stay above the level of the tubercle bump on the outer side (Gerdy).', 'Below this level bone is weak, and the ligaments lose their hold.']
      )
    ] },
    { id: 'mcl', title: 'The MCL is cut', refs: ['scott-tka-3e-ch13', 'insall-6e-ch142', 'campbell-2021-ch7'], blocks: [
      p('You hear nothing. The knee just opens. Test it: straight and at 30 degrees. No end point means that it is gone.'),
      table('Four dangerous moments (Scott)', ['Moment', 'Protect with'], [
        ['Stripping the upper inner tibia', 'Stay on bone, knee turned out'],
        ['Taking out the inner meniscus', 'Leave a thin rim. Cut away from the ligament'],
        ['Back cut of the inner condyle', 'Retractor between saw and ligament'],
        ['Inner part of the tibial cut', 'Retractor at least 1.5 cm wide, exactly at the cut']
      ], 'Scott ch. 13.'),
      quickFig('scott-13-4-meniscus-mcl', 'Removing the inner meniscus. The deep MCL is just behind the knife.', SCOTT('13.4')),
      fig('scott-13-6-tibial-mcl-retractor', 'Retractor exactly at the level of the tibial cut.', SCOTT('13.6')),
      how(
        ['Stop and look', 'Torn in the middle, or pulled off the bone?'],
        ['Finish the bone work with care', 'Small cuts, thicker insert, not more than 3 degrees of valgus.', 'Valgus pulls on the repair at every step.'],
        ['Repair', 'Locking stitch (Krackow) in the middle. Anchor or staple at the bone. Tie it with a trial that is 2 mm thinner.', 'With the final, thicker insert the repair becomes tight.'],
        ['Keep the PCL if you can', 'It helps the inner side.'],
        ['Protect', 'Hinged brace for 6 weeks. Movement allowed.'],
        ['Or constrain', 'Above 80 years, or a poor repair: CCK with stems.', 'An old patient needs one safe operation.']
      )
    ], more: [facts(['Fifteen knees with an MCL that came off the tibia did as well without a brace or constraint.', 'Small series (Koo and Choi, quoted in Insall & Scott). It fits a ligament that peels as a sleeve, not one that is cut in the middle.'])] },
    { id: 'tendon', title: 'The tendon comes off', refs: ['scott-tka-3e-ch13', 'campbell-2021-ch7'], blocks: [
      p('The patellar tendon peels from the tubercle in stiff knees. Without it nobody can climb a stair. Preventing it costs five minutes.'),
      otTips('Scott ch. 13; Campbell ch. 7.',
        ['Smooth pin through the tendon', 'A 1/8 inch pin into the tubercle stops the peel.'],
        ['Snip early', 'Stiff knee: a quadriceps snip before you need it.'],
        ['Slide, do not evert', 'Push the patella aside. Turning it over pulls harder.'],
        ['Turn the tibia out', 'This brings the tubercle towards the patella.']
      ),
      how(
        ['Partly off', 'Stitch it to the inner sleeve. Protect.'],
        ['Completely off', 'Anchors or staple in the tubercle, plus the inner sleeve.'],
        ['Always add tissue', 'Semitendinosus, left on the tibia, passed through or around the patella.', 'A repair alone stretches or tears.'],
        ['Test the bend', 'Where does it get tight? Allow 10 degrees less.'],
        ['Protect for at least 4 weeks', 'No straight leg raise. Bend only to the tested limit.', 'Lifting the leg is the hardest pull on the repair.']
      ),
      quickFig('campbell-7-79', 'Semitendinosus rebuilds the patellar tendon.', CAMPBELL('7.79', '467')),
      facts(['Found late? Direct repair fails. Think of a graft with bone (Achilles) and at least 6 weeks straight.', 'The tendon has shortened, and its end is scar.'])
    ] },
    { id: 'crack', title: 'Crack, notch, artery, nerve', refs: ['scott-tka-3e-ch13', 'campbell-2021-ch7', 'insall-6e-ch150'], blocks: [
      ifthen('What now?', [
        ['Inner tibial edge has come off', 'Screw with washer', 'Usually it holds the MCL.'],
        ['Condyle cracks in the box cut', 'Two screws, and a stem across it', 'More common in small, soft femurs with a PS box.'],
        ['Front of the femur is notched', 'Deep: stem. Shallow: be careful with force', 'A step in the cortex starts a fracture.'],
        ['Small crack of the patella', 'Leave or stitch. Protect the bend', 'A screw may split it further.'],
        ['Rod made a hole in the shaft', 'Stem beyond the hole', 'At least two shaft widths past it.'],
        ['Bright bleeding behind', 'Pack, cuff up, vascular surgeon', 'Artery lies just behind the capsule, slightly to the outer side.'],
        ['Foot does not lift after waking', 'Bend the knee, open the dressing', 'Takes the pull off the peroneal nerve.']
      ], 'Scott ch. 13; Campbell ch. 7; Insall & Scott ch. 150. “Two shaft widths” is general fracture teaching.'),
      warn('Keep the knee bent and the tibia pulled forward when the saw or knife goes near the back. This moves the artery only a little, so a retractor stays essential.'),
      remember(['STOP', 'Say it. Trials in. One cause. Plan before the next cut.']),
      link('/topic/tkr-implant-designs-guide', 'When constraint is the answer')
    ] }
  ]
});
