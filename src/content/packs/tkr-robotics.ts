import { CAMPBELL_FIG as CAMPBELL, INSALL_FIG as INSALL } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, otTips, p, pack, quickFig, rec, sequence, table, warn } from './kit';

export const tkrRobotics = pack({
  id: 'tkr-robotics-navigation-guide', title: 'Robots and Navigation in TKR', place: 'kneeSurgery', updated: '2026-12-23',
  summary: 'How the computer sees the knee, how a navigated or robotic TKR runs, and what the trials really show',
  aliases: ['robot knee accuracy', 'pin site fracture robotic', 'robotic TKR', 'robotic knee replacement', 'navigation knee', 'computer assisted surgery', 'CAS', 'MAKO', 'ROSA', 'VELYS', 'CORI', 'NAVIO', 'ROBODOC', 'haptic', 'trackers', 'pin tract fracture', 'PSI', 'patient specific instruments', 'RACER-Knee', 'functional alignment robot'],
  badges: ['RACER-Knee 2026', 'AAOS 2022', 'Insall & Scott'],
  basis: 'AAOS 2022 · RACER-Knee trial (Lancet, August 2026) · Insall & Scott 6th ed. ch. 159, 161, 162 · Campbell (2021) ch. 7',
  tagline: 'More exact cuts. Same happy patients. You still decide.',
  stats: [
    ['Same', 'Patient’s knee score at 1 year', 'info', 'RACER-Knee 2026: 339 patients, 10 hospitals in the UK. No meaningful difference in the Forgotten Joint Score.'],
    ['+10 min', 'Longer in theatre', 'warn', 'RACER-Knee: 10.5 minutes more on average.'],
    ['Fewer', 'Knees far off the plan', 'ok', 'This is what the computer does well. The spread of errors becomes smaller.'],
    ['4 pins', 'Usually two in the femur and two in the tibia', 'danger', 'Each pin is a hole in bone. A few patients break the bone through a pin hole later.']
  ],
  look: ['Are both trackers firm? Can the camera see them?', ['Does the screen match your eye?', 'If a tracker has moved, every number after that is wrong, and the screen will not tell you.']],
  act: [
    ['Check one known point again before each cut.', 'If the point has moved on the screen, the tracker has moved in the bone.'],
    ['Know how to finish the knee by hand.', 'Machines stop. The patient is already open.']
  ],
  flags: [
    ['Tracker touched or loose: stop and register again.', 'You cannot correct it by guessing.'],
    ['New thigh or shin pain weeks after surgery: X-ray the pin sites.', 'A crack through a pin hole is easy to miss if the film shows only the joint.']
  ],
  numbers: ['Navigation in TKR: no difference in function (AAOS, moderate).', 'Robot: no short-term difference (AAOS, limited).'],
  key: [
    ['The computer measures. It does not think.', 'If the points are wrong, the plan is wrong, and the cut is exactly wrong.'],
    ['More exact is proven. Better for the patient is not proven.', 'Alignment is only one of many things that make a knee feel good.'],
    ['It shines when a rod cannot be used.', 'Old plate, bent femur, blocked canal. The computer does not need the canal.'],
    ['Custom blocks from MRI or CT are not advised.', 'AAOS 2022, strong evidence: no gain.']
  ],
  glance: [
    cards('Three kinds of help', ['Monitor', 'Navigation', 'Shows where you are. You cut', 'info'], ['Hand', 'Robot arm', 'Holds you inside the plan. You push', 'ok'], ['Bot', 'Active robot', 'Cuts by itself. You watch', 'warn']),
    sequence('A robotic knee in one line', 'Scan or no scan', 'Pins', 'Register', 'Check', 'Balance on screen', 'Cut', 'Trial', 'Pins out'),
    dodont(['Plan before you scrub', 'Keep the camera line free', 'Write down the final numbers'], ['Trust one reading', 'Put pins where the implant will go', 'Promise a better knee because of the robot'])
  ],
  mistakes: [
    ['Fast, careless registration', 'Whole plan shifted. All cuts wrong together.', 'Take your time on the ankle, the epicondyles and the hip circle.'],
    ['Pins in the middle of the shaft', 'Stress riser. Fracture after some weeks.', 'Stay near the end of the bone, one straight pass, no second holes.'],
    ['Following the screen against your hands', 'A tight knee with perfect numbers.', 'Numbers and feel must agree. If not, find out why.']
  ],
  from: 'Insall & Scott ch. 161 and 162; Campbell ch. 7, pp. 442–443; AAOS 2022; RACER-Knee 2026.',
  refs: ['aaos-knee-surgical-2022', 'racer-knee-2026', 'insall-6e-ch159', 'insall-6e-ch161', 'insall-6e-ch162', 'campbell-2021-ch7', 'insall-6e-ch158'],
  verify: [
    'RACER-Knee was read on the trial’s results page (University of Warwick) and in the press release, not in the full Lancet paper. Please read the paper before you quote numbers.',
    'Names of current robots (MAKO, ROSA, VELYS, CORI) are for search only. The books that we opened are older, and we did not compare brands.',
    'Pin size and place come from Insall & Scott. Your system’s guide goes first.',
    'Campbell quotes one trial with a better knee score at 5 years after navigation. The larger picture (AAOS, pooled studies) shows no gain in function.',
    '“4 pins” is the usual number with two trackers. Some systems use one pin or none.'
  ],
  parts: [
    { id: 'how', title: 'How it sees the knee', refs: ['insall-6e-ch161', 'insall-6e-ch162', 'campbell-2021-ch7'], blocks: [
      p('A camera watches small balls that are fixed to the bones. You move the hip in a circle, and the computer finds the centre of the head. You touch the ankle and the knee, and it draws the axes. Now it knows every angle, live.'),
      quickFig('insall-161-3', 'Trackers on the femur and on the tibia. The camera must see all the balls.', INSALL('161.3', '1800')),
      table('Names you will hear', ['Word', 'Meaning'], [
        ['Imageless', 'No scan. The map is drawn in theatre'],
        ['CT-based', 'Plan on a scan before surgery'],
        ['Registration', 'Teach the computer where the bone is'],
        ['Haptic', 'The arm stops you at the edge of the plan'],
        ['Closed system', 'Works only with one maker’s implant']
      ], 'Insall & Scott ch. 161 and 162.'),
      table('Three signals', ['Signal', 'Good', 'Weak point'], [
        ['Infrared', 'Most exact, the standard', 'Needs a free line of sight. Blood on the balls'],
        ['Electromagnetic', 'No line of sight', 'Metal disturbs it'],
        ['Accelerometer', 'Small, cheap', 'Shows angles, not balance']
      ], 'Insall & Scott ch. 161, pp. 1797–1799.'),
      fig('campbell-7-45', 'A, camera and trackers. B, the screen plans each cut.', CAMPBELL('7.45', '442')),
      fig('insall-162-1', 'An active robot mills the femur by itself.', INSALL('162.1', '1808'))
    ] },
    { id: 'steps', title: 'The case, step by step', refs: ['insall-6e-ch161', 'insall-6e-ch162'], blocks: [
      how(
        ['Plan', 'Long film or CT. Your target, not the default of the machine.'],
        ['Room', 'Camera at the foot end or the opposite side. Test the line before draping.', 'People and lamps stand in the way later.'],
        ['Pins', 'About 3.2 mm. Near the end of the bone. One pass.', 'In a PS knee, keep femoral pins at least 2 cm above the joint line, away from the box.'],
        ['Register', 'Hip circle, ankle, knee points.', 'The ankle is the most common small error.'],
        ['Check', 'Touch a known point. Error under 1 mm? Go on.'],
        ['Balance on the screen', 'After osteophytes are out, stress the knee and read the gaps.', 'The plan can still be changed. After the cut it cannot.'],
        ['Cut', 'Retractors stay in. The machine does not see the MCL.'],
        ['Verify each cut', 'Flat plate with a tracker.'],
        ['Trial, then pins out', 'Record the final angles. Close the pin wounds.']
      ),
      fig('insall-161-4', 'Two pins for the femoral tracker, kept clear of the box.', INSALL('161.4', '1800')),
      otTips('Insall & Scott ch. 161 and 162.',
        ['Clean balls', 'A drop of blood shifts the picture. Change them.'],
        ['Do not lean on trackers', 'Tell the assistant before you start.'],
        ['Keep your guides ready', 'If the system fails twice, finish by hand.'],
        ['The saw still bends', 'In hard bone the blade can miss the plan by about 1 degree.']
      ),
      fig('insall-157-1', 'A trial insert with sensors shows the load on each side, here 19 and 16. The working rule: a difference of 15 pounds or less counts as balanced.', INSALL('157.1', '1767')),
      warn('Pin holes: no running or heavy loading for the first weeks, and look at them on the film if there is new pain.')
    ] },
    { id: 'evidence', title: 'Does it help the patient?', refs: ['aaos-knee-surgical-2022', 'racer-knee-2026', 'insall-6e-ch161', 'campbell-2021-ch7'], blocks: [
      table('RACER-Knee, 2026', ['Question', 'Answer'], [
        ['Who', '339 patients, 10 NHS hospitals, 33 surgeons'],
        ['Forgotten Joint Score at 1 year', 'No meaningful difference'],
        ['Exactness', 'Better with the robot'],
        ['Serious harm', 'No more than by hand'],
        ['Time', '10.5 minutes longer'],
        ['Money', 'About £950 more. Not worth the cost in year one']
      ], 'Metcalfe A, et al. Lancet. 2026; read on the trial’s results page.'),
      rec('AAOS 2022', 'No significant short-term difference in function or complications between robotic and conventional TKR.', 'aaos-knee-surgical-2022', 'Limited'),
      rec('AAOS 2022', 'No difference in outcomes, function or pain between navigation and conventional TKR.', 'aaos-knee-surgical-2022', 'Moderate'),
      rec('AAOS 2022', 'Do not use patient-specific guides.', 'aaos-knee-surgical-2022', 'Strong'),
      table('Guides printed for one patient (PSI)', ['Question', 'Answer'], [
        ['What is it?', 'A CT or MRI makes a plastic guide that fits only this knee'],
        ['Femur in the front view', 'Fewer outliers in several pooled studies'],
        ['Tibia from the side', 'More outliers in four of them'],
        ['Rotation of the femur', 'No difference'],
        ['Scores, bend, pain, blood', 'No difference'],
        ['Time', 'About 2 minutes shorter, not significant']
      ], 'Insall & Scott ch. 158, pp. 1770–1773 (nine meta-analyses).'),
      table('Gain and price', ['Gain', 'Price'], [
        ['Fewer knees far off the plan', 'Machine, service and disposables'],
        ['No rod in the canal: less fat in the blood', 'Pins in the bone'],
        ['Live numbers for balance', 'Learning time for the whole team'],
        ['Fewer revisions under 65 in one registry (navigation)', 'More minutes with an open knee']
      ], 'Insall & Scott ch. 161; Campbell ch. 7, p. 443.')
    ], more: [
      ifthen('Where is it really useful?', [
        ['Plate or nail in the femur', 'Yes', 'No rod is needed.'],
        ['Healed bend of the shaft', 'Yes', 'The computer uses hip and ankle, not the shaft.'],
        ['Very fat leg, landmarks hidden', 'Often', 'The eye fails here.'],
        ['Normal straight knee, trained surgeon', 'Optional', 'Results are the same.']
      ], 'Campbell ch. 7, pp. 442–443; Insall & Scott ch. 161.'),
      fig('campbell-7-46', 'A, healed crooked femur. B, knee replaced with navigation, without a rod.', CAMPBELL('7.46', '443')),
      fig('campbell-7-47', 'Custom cutting block made from an MRI. No proven gain.', CAMPBELL('7.47', '443')),
      facts(['What do I tell a patient who asks for the robot?', '“It helps me to be exact. Your knee will feel the same as with good hand surgery. The exercises matter more.”']),
      link('/topic/tka-bone-cuts-alignment', 'Bone cuts and alignment')
    ] }
  ]
});
