import { CAMPBELL_FIG as CAMPBELL, INSALL_FIG as INSALL } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, otTips, p, pack, quickFig, sequence, table, warn } from './kit';

export const tkrCommandments = pack({
  id: 'tkr-commandments', title: 'The 12 Commandments of TKR', place: 'kneeRules', updated: '2026-12-23',
  summary: 'Twelve rules to carry into every knee replacement. Tap a rule to see why, and which book it comes from',
  aliases: ['10 commandments', '12 commandments', 'commandments of knee replacement', 'commandments of TKR', 'commandments of TKA', 'golden rules knee replacement', 'rules of TKR', 'TKR rules', 'TKR checklist', 'dos and donts TKR', 'intraoperative rules TKR', 'flexion gap equals extension gap', 'stability test TKR', 'trial reduction', 'what to pick from the tray', 'Ranawat', 'inside-out release', 'pie crusting'],
  badges: ['12 rules', 'Campbell', 'Insall & Scott', 'Scott'],
  basis: 'Campbell (2021) ch. 7 · Insall & Scott 6th ed. ch. 145, 149–151 · Scott, 3rd ed. · ACR/AAHKS 2023',
  tagline: 'Straight limb, square cuts, equal gaps, central patella, clean wound.',
  stats: [
    ['3', 'Rules before the knife', 'info', 'Most disappointments are decided before surgery: wrong patient, wrong joint or hidden infection.'],
    ['7', 'Rules in theatre', 'warn', 'Alignment, balance and rotation cannot be repaired by exercise later.'],
    ['2', 'Rules after closure', 'ok', 'A clean wound and a straight knee are won or lost in the first days.']
  ],
  look: ['Right patient, right joint, no infection.', 'Whole limb seen on a standing film.'],
  act: ['Cut square. Clear osteophytes. Then balance.', 'Turn the femur slightly out, and the tray to the medial third of the tubercle.', 'Fix the cause of maltracking, not the patella.'],
  flags: ['Patellar tendon starts to peel: stop and extend the exposure.', 'New foot drop: bend the knee, loosen the dressing.'],
  numbers: ['Joint line: do not raise it by more than 4 mm.', 'Patella: leave at least 12 mm of bone.'],
  key: [
    ['Bone cuts set the alignment. Soft tissue sets the balance.', 'If you use one to repair a mistake in the other, the next step gets harder.'],
    ['Extension gap: distal femur. Flexion gap: posterior femur. Both: tibia.', 'This single line solves most problems at trial.'],
    ['No single landmark is always right. Check with a second one.', 'Worn or small condyles move the landmark, and you cannot see this from the landmark itself.']
  ],
  glance: [
    sequence('One knee in one line', 'Select', 'Expose', 'Cut', 'Balance', 'Rotate', 'Track', 'Cement', 'Close', 'Move'),
    cards('The four things that last', ['Ruler', 'Straight', 'Limb and components in line', 'info'], ['Scale', 'Balanced', 'Equal, rectangular gaps', 'ok'], ['RotateCw', 'Rotated', 'Femur and tray never turned in', 'warn'], ['ShieldCheck', 'Clean', 'No infection, sound wound', 'danger']),
    dodont(['Look twice, cut once', 'Trial after each release', 'Test the patella with no thumb'], ['Release before the osteophytes are out', 'Accept a tray that is turned in', 'Leave theatre with a bent knee'])
  ],
  mistakes: [
    ['Releasing ligaments before removing osteophytes', 'Too much release. The knee becomes loose once the osteophytes are out.', 'Osteophytes first, then test, then release step by step.'],
    ['Cutting more distal femur for every tight knee', 'High joint line, wobble in mid-flexion.', 'Clear the back of the knee first. Stop at 4 mm (Campbell).'],
    ['Lateral release for a patella that tilts', 'The tilt comes back, because the tray or femur is still turned in.', 'Check rotation first.']
  ],
  from: 'Campbell ch. 7, pp. 417–453; Insall & Scott ch. 145 and 149–151; Scott ch. 2–5.',
  refs: ['campbell-2021-ch7', 'insall-6e-ch145', 'insall-6e-ch149', 'insall-6e-ch150', 'insall-6e-ch151', 'scott-tka-3e-ch2', 'scott-tka-3e-ch3', 'scott-tka-3e-ch4', 'scott-tka-3e-ch5', 'acr-aahks-2023-timing', 'scott-tka-3e-ch13', 'nice-ng157', 'ranawat-2012-inside-out'],
  verify: [
    'The list of twelve, its order and the short wording are ours. No book prints such a list. The source of each rule is named behind its “i” button.',
    'The intra-op page (order of steps, tests, tray and closure lists) is our summary of the steps in Campbell, Insall & Scott and Scott. The words “sit, stand, bend” for the three tests are ours.',
    'How much side opening is normal differs between books. Ranawat prints 2 to 3 mm of springy give, Campbell 1 to 2 mm. The test table shows both.',
    'The inside-out technique was read in the open paper by Ranawat, Meftah and Ranawat (2012). Other schools release the medial sleeve from the tibia instead. Both work.',
    'Rule 2 (long film for every deformed knee) is our wording of the planning advice in Campbell.',
    'Rule 7 (4 mm limit): Campbell’s limit. Scott accepts more in severe contractures.',
    'Rule 12: the foot drop and early extension advice combines Insall & Scott and Scott. The instruction to check on the ward on days 1 and 2 is from the valgus knee section.'
  ],
  parts: [
    { id: 'before', title: 'Before the knife', blocks: [
      how(
        ['Treat the patient, not the X-ray', 'Pain, examination and film must agree. Rule out hip, spine and artery.', 'If the pain comes from somewhere else, a perfect knee replacement will not help. Source: Campbell ch. 7, p. 425.'],
        ['See the whole limb, standing', 'Measure the axis before you plan the cuts.', 'A bowed femur or an old fracture changes the entry point and the cutting angle, and a short film hides it. Source: Campbell ch. 7, pp. 417 and 434.'],
        ['Never put metal into an infected or unprepared body', 'No infection anywhere. Sugar controlled. Nicotine stopped.', 'Bacteria live on the implant under a film that antibiotics cannot clear. Source: Campbell ch. 7, p. 425; ACR/AAHKS 2023.']
      ),
      quickFig('campbell-7-34', 'Rule 2. Hip, knee and ankle on one standing film.', CAMPBELL('7.34', '434'))
    ] },
    { id: 'theatre', title: 'In theatre', blocks: [
      how(
        ['Guard the patellar tendon', 'If the tubercle starts to peel, stop bending and extend the exposure.', 'A torn patellar tendon is very hard to repair, and the knee cannot straighten without it. Source: Campbell ch. 7, pp. 436–438; Insall & Scott ch. 149.'],
        ['Cut the tibia square, and the femur to the mechanical axis', 'Usually 5 to 7 degrees of valgus on the distal femur.', 'The rod follows the shaft, not the line from hip to knee. The angle corrects this difference. Source: Campbell ch. 7, pp. 417 and 439–442.'],
        ['Osteophytes out first, then release only the tight side', 'Small steps. Test after each step.', 'Osteophytes push the ligament out like a tent pole. Once they are gone, the ligament may already be long enough. Source: Campbell ch. 7, pp. 444–447; Scott ch. 3.'],
        ['Make two equal rectangles', 'Same gap in extension and at 90 degrees. Do not raise the joint line by more than 4 mm.', 'Unequal gaps give a knee that is loose in one position and tight in the other. A high joint line gives wobble in mid-flexion. Source: Campbell ch. 7, pp. 442–448.'],
        ['Never turn the femur or the tray inwards', 'Femur: about 3 degrees out from the posterior condyles, checked against a second landmark. Tray: medial third of the tubercle.', 'Turning in moves the groove medially or the tubercle laterally. Both pull the patella out. Source: Insall & Scott ch. 145, p. 1604, and ch. 150; Campbell ch. 7, p. 418.'],
        ['Put back what you took from the patella', 'Measure before. Remove as much as you replace. Leave 12 mm or more.', 'A thicker patella is tight in flexion. A thinner one can break. Source: Scott ch. 5; Insall & Scott ch. 145, pp. 1602–1608.'],
        ['The patella must track with no thumb', 'If it tilts, look at the femur and the tray before you release anything.', 'After surgery there is no thumb. Source: Scott ch. 5; Campbell ch. 7, pp. 450–453.']
      ),
      fig('campbell-7-18', 'Rule 5. The mechanical axis, the vertical line and the shaft of the femur. The shaft is about 6 degrees off.', CAMPBELL('7.18', '417')),
      fig('insall-150-17-rotation-references', 'Rule 8. The reference lines for femoral rotation.', INSALL('150.17', '1673')),
      fig('insall-145-27-patella-thickness', 'Rule 9. Bone and button together equal the original thickness.', INSALL('145.27', '1606'))
    ] },
    { id: 'intraop', title: 'Intra-op rules: gaps, stability, tray', refs: ['campbell-2021-ch7', 'insall-6e-ch149', 'insall-6e-ch150', 'scott-tka-3e-ch2', 'scott-tka-3e-ch3', 'scott-tka-3e-ch13', 'nice-ng157', 'ranawat-2012-inside-out'], blocks: [
      p('This is the page to read in the changing room. Five moments, and what to look at in each one.'),
      table('The law of the gaps', ['Say it', 'It means', 'If it is not so'], [
        ['Flexion gap = extension gap', 'The same spacer block fits at 0 and at 90 degrees', 'One gap wrong: change the femur. Both wrong: change the tibia or the insert'],
        ['Inside = outside', 'Each gap is a rectangle, not a wedge', 'Wedge in extension: release the tight side. Wedge in flexion: look at femoral rotation first'],
        ['Fill last', 'Choose the insert after the gaps match', 'A thick insert never repairs unequal gaps']
      ], 'Campbell ch. 7, pp. 440–449; Scott ch. 2.'),
      table('Five tests with the trials in', ['Test', 'Good', 'Bad, and what it says'], [
        ['Stand: full extension. Lift the heel', 'Straight, no spring back', 'Stays bent: extension tight. Sinks backwards: extension loose'],
        ['Stand: push in and out, straight and just unlocked', 'Small, equal, springy opening: 1 to 3 mm', 'Opens on one side only: the other side is tight, or this ligament is hurt'],
        ['Sit: 90 degrees. Pull and push the tibia', 'Firm end point', 'Tray lifts in front: flexion tight or PCL tight. Drops back: flexion loose'],
        ['Bend: slow, full range, no thumb', 'Patella stays in the middle', 'Tilts: check rotation of the femur and the tray, and patellar thickness'],
        ['Turn: look at the tray', 'Femur and tray face each other in extension', 'Tray turns by itself: mark the new place']
      ], 'Campbell ch. 7, pp. 448–453; Scott ch. 2; side opening: 2 to 3 mm in Ranawat 2012, 1 to 2 mm in Campbell.'),
      quickFig('campbell-7-52-tight-flexion-liftoff', 'The tray lifts at the front in flexion: the flexion gap is too tight.', CAMPBELL('7.52', '449')),
      ifthen('What do I pick up from the tray?', [
        ['Before the cuts', 'Two retractors that protect: MCL and patellar tendon', 'If they are not in place, the saw does not start.'],
        ['After the cuts', 'Curved osteotome and spreader: clear the back', 'Osteophytes and loose pieces behind the femur block both bend and stretch.'],
        ['To test the gaps', 'Spacer blocks or a tensioner. Not the final insert', 'Trials are free. Opened implants are not.'],
        ['Between two femoral sizes', 'The nearer one. Smaller if it overhangs or the knee was stiff', 'Scott goes up only at half a size or more. A big femur fills the flexion gap and hurts at the sides.'],
        ['Between two tray sizes', 'The smaller one', 'Overhang hurts (Scott). But do not leave the edge of hard bone without cover.'],
        ['Knee still loose at the thickest insert', 'Ask for more constraint, stems and wedges', 'So these must be in the building before you start.']
      ], 'Scott ch. 2; Campbell ch. 7; the first two lines are our summary.'),
      table('Leave closed until you need it', ['Keep in the room, not opened', 'Open only when'], [
        ['Final implants', 'Size, side and expiry date have been read aloud. NICE asks for a stop here'],
        ['Constrained insert, stem, wedge', 'The trial has proved the need'],
        ['Screw and washer, suture anchors', 'A crack, or a torn ligament or tendon'],
        ['Cement', 'Bone is dry and everybody is ready']
      ], 'NICE NG157; Campbell ch. 7; Scott ch. 13. The list is our summary.'),
      how(
        ['Before you close: look behind', 'No cement, no loose bone behind the condyles.', 'You will never see this place again.'],
        ['Before you close: look for blood', 'Cuff down. Lateral genicular, back capsule.', 'A haematoma is painful, stiff and a feeding ground for bacteria.'],
        ['Before you close: move it', 'Full range with the real insert, then again after the capsule is closed.', 'A tight capsule or a wrong step in closing shows only now.'],
        ['Before you close: count', 'Swabs, pins, drill tips and trial pegs.', 'A forgotten pin is found on the ward X-ray.'],
        ['Before the drapes come off: foot', 'Pulse and colour.', 'Hours count in an arterial injury.']
      )
    ], more: [
      otTips('Ranawat CS, Meftah M, Ranawat AS. JBJS Essent Surg Tech. 2012;2(3):e16. For varus with flexion contracture.',
        ['Stay inside the joint', 'The tibial sleeve is not stripped. The release is done from the gap itself.'],
        ['Back corner first', 'With the knee straight and spread, cut the capsule at the level of the tibial cut, from the PCL to the back edge of the superficial MCL.'],
        ['Test again', 'Spacer block in. Often this is enough.'],
        ['Then pie-crust', 'Three to five stabs with a number 11 blade, only in the tight fibres of the superficial MCL.'],
        ['Stretch, do not cut on', 'Push gently into valgus again and again, until the gap is a rectangle with 2 to 3 mm of springy give.']
      ),
      facts(
        ['Stop pie-crusting when the ligament gives. Do not go for one stab more.', 'The last fibres can tear at once. Then you need a constrained knee.'],
        ['Release changes one side by a few millimetres. If you need more, look again for an osteophyte.', 'Osteophytes are the most common hidden reason for a tight side.']
      ),
      link('/topic/ot-setup-guide', 'Which bend at which step', 'Limb position grid, retractors and tray'),
      link('/topic/tka-gap-balancing', 'All nine gap combinations'),
      link('/topic/tkr-troubleshooting-guide', 'Something went wrong?', 'Problems on the table and their answers')
    ] },
    { id: 'after', title: 'Cement, close and move', blocks: [
      how(
        ['Clean, dry bone, and hold still until the cement is hard', 'Full extension, no side stress. Then remove loose cement from the back.', 'Blood and fat stop the cement from entering the bone. Side stress can lift one edge of the tray while the cement sets. Source: Scott ch. 2, Cementing Components.'],
        ['Leave with a straight knee, a sound wound and a moving foot', 'Check the pulse and foot. Check the foot again on day 1 and day 2.', 'Lost extension is hard to win back, and a nerve palsy can appear late after a valgus correction. Source: Insall & Scott ch. 150, pp. 1717–1719; Scott ch. 2 and 4.']
      ),
      warn('New foot drop after a valgus correction: bend the knee and loosen the dressing at once.'),
      link('/topic/tka-patella-final-checks', 'Patella and final checks', 'Tracking, thickness, last look'),
      link('/topic/tka-gap-balancing', 'Rule 7 in detail', 'The nine gap combinations and what to do')
    ] }
  ]
});
