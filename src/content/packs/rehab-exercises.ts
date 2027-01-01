import { DELEE_TABLE } from '../courtesy';
import { cards, dodont, facts, how, ifthen, link, pack, pearl, quickFig, sequence, table, warn } from './kit';

const CH = 'Johnson RM, Paine R';
const BOOK = 'DeLee JC, Drez D Jr, Miller MD. Orthopaedic Sports Medicine 4e, chapter 37 (Johnson RM, Paine R), pp. 385\u2013400.';
const GAP = 'This page gives the menu of exercises from DeLee ch. 37 and no sets, repetitions, loads or timing. The chapter gives none in the tables. Use the surgeon\u2019s protocol and the therapist\u2019s prescription.';

export const rehabExShoulder = pack({
  id: 'rehab-ex-shoulder-guide', title: 'Shoulder Exercise Menu: Cuff, Scapula and Dynamic Training', place: 'rehabExUpper', updated: '2026-12-24',
  summary: 'How to build a shoulder programme from five exercise groups: dumbbell routine, cuff specific, scapular retraction, scapular protraction and dynamic training',
  aliases: ['shoulder exercises', 'rotator cuff exercises', 'scapular stabilisation exercises', 'shoulder strengthening', 'prone horizontal abduction', 'side lying external rotation', 'tubing external rotation', 'shoulder rehab exercise list'],
  badges: ['DeLee & Drez ch. 37'],
  basis: 'DeLee & Drez 4e ch. 37 (Johnson, Paine), Tables 37-3 to 37-7 and the shoulder text',
  tagline: 'A shoulder programme is a short menu: pick one thing from each group. Dumbbell routine, cuff, scapula pulling, scapula pushing, then dynamic work.',
  stats: [
    ['5 groups', 'Dumbbell routine, cuff, scapular retraction, scapular protraction, dynamic', 'info', 'DeLee ch. 37, Tables 37-3 to 37-7: choose from each category as the patient needs.'],
    ['Pain free', 'The rule for every exercise in the intermediate phase', 'ok', 'DeLee ch. 37: exercises should be pain free and in safe ranges.'],
    ['Surgeon first', 'Early phase exercises depend on the operation and protocol', 'op', 'DeLee ch. 37, cuff repair section.']
  ],
  look: [
    ['Which phase is the patient in? These tables are for the intermediate and advanced phases.', 'DeLee ch. 37: the outline is for intermediate and advanced strengthening.'],
    ['Which muscle is weak: cuff, scapular pullers or scapular pushers? Choose the group that matches.', 'DeLee ch. 37: select the exercise from each category according to need.']
  ],
  act: [
    ['Pick one dumbbell routine, then add cuff-specific work for the weak cuff muscle, then one scapular exercise for pulling and one for pushing.', 'DeLee ch. 37, Tables 37-3 to 37-6.'],
    ['Finish with one or two dynamic exercises that look like the patient\u2019s real movement.', 'DeLee ch. 37, Table 37-7.']
  ],
  flags: [
    ['Pain with an exercise, or a repair younger than its protocol allows, means stop and ask the surgeon.', 'DeLee ch. 37: pain-free exercise; the shoulder protocols restrict motion by week.'],
    ['Do not give strong cuff work early after a repair. Passive work first.', 'DeLee ch. 37, rotator cuff repairs.']
  ],
  numbers: ['Five groups, choose from each', 'Cuff repair: passive motion first, full passive motion by week 6', 'No sets or repetitions in the source tables'],
  key: [
    ['The dumbbell routines group exercises that activate many cuff and scapular muscles at once. Choose one routine.', 'DeLee ch. 37, Table 37-3.'],
    ['Cuff-specific work isolates one muscle: supraspinatus (side-lying abduction to 45\u00b0), posterior cuff (external rotation versions) and subscapularis (tubing internal rotation on the diagonal).', 'DeLee ch. 37, Table 37-4.'],
    ['Scapular training has two halves: retraction with downward rotation (pulling) and protraction with upward rotation (pushing). Choose one of each.', 'DeLee ch. 37, Tables 37-5 and 37-6.']
  ],
  glance: [
    cards('Five shoulder groups', ['Dumbbell', 'Dumbbell routine', 'Many cuff and scapular muscles at once. Choose one routine.', 'info'], ['Target', 'Cuff specific', 'Supraspinatus, posterior cuff, subscapularis. Choose the weak one.', 'op'], ['ArrowLeft', 'Scapula: pull', 'Retraction and downward rotation. Choose one.', 'info'], ['ArrowRight', 'Scapula: push', 'Protraction and upward rotation. Choose one.', 'info']),
    sequence('How to build a shoulder session', 'Pick one dumbbell routine', 'Add the cuff muscle that is weak', 'Add one pulling and one pushing scapular exercise', 'End with one or two dynamic, sport or work exercises'),
    dodont(['Choose from each group by need', 'Keep every exercise pain free', 'Follow the surgeon\u2019s weeks after repair'], ['Do all exercises on the page', 'Start dynamic work before the cuff and scapula are strong', 'Copy a programme from a book without the patient\u2019s protocol'])
  ],
  mistakes: [
    ['Training only the cuff', 'The scapula is the base the cuff works from. A weak scapula makes the cuff work badly.', 'Add a pulling and a pushing scapular exercise to every programme (Tables 37-5, 37-6).'],
    ['Doing the whole list', 'The tables are menus: choose one exercise from each group by need.', 'Select by weakness and goal, as the chapter instructs.'],
    ['Loading a fresh repair', 'Cuff repair protocols give passive motion first. Strong work is from about the fourth month.', 'Read the phase and weeks first (see Phases of Rehabilitation).']
  ],
  from: BOOK,
  refs: ['delee-4e-ch37'],
  verify: [GAP, 'The chapter notes that the exercise choices come mostly from electromyography studies. EMG activity is not proof of a better outcome.', 'The figure shows the dumbbell routine table. The other four tables are on the Detailed view as a list of the exercises named in the book.'],
  parts: [
    { id: 'which', title: 'Which one, and when', blocks: [
      ifthen('Which one, and when', [
        ['Cuff repair or labral repair, weeks 0 to 6, or pain at shoulder level', 'Wake the muscle first: isometrics and isolated scapular or cuff work below shoulder level.', 'DeLee ch. 37.'],
        ['Intermediate phase, weak muscle identified', 'Pick the cuff exercise by muscle: side-lying abduction (supraspinatus), external rotation (posterior cuff), tubing internal rotation (subscapularis).', 'DeLee ch. 37, Table 37-4.'],
        ['Scapular dyskinesis, advanced phase', 'Scapular pulling and pushing exercises, then dynamic training.', 'DeLee ch. 37, Tables 37-5 to 37-7.'],
        ['Throwing athlete ready for return', 'Dynamic shoulder training, functional and sport specific.', 'DeLee ch. 37.']
      ], 'DeLee & Drez ch. 37, Tables 37-3 to 37-7.')
    ] },
    { id: 'cards', title: 'Each exercise: how, what it trains, when', blocks: [
      table('Exercise cards', ['Exercise','Position and how it is done (as named in the book)','Trains','When'], [
        ['Dumbbell flexion, elevation in the scapular plane with external rotation, abduction', 'Standing, dumbbell in hand: raise the arm forward (flexion), up in the plane of the scapula with the arm turned out, and out to the side (abduction)', 'Rotator cuff and scapular muscles together', 'Intermediate strengthening'],
        ['Prone horizontal abduction with external rotation, and prone external rotation', 'Lying face down (or on a stability ball): lift the arm out to the side at 90\u00b0 and 100\u00b0 of abduction with the thumb turned up; external rotation at 90\u00b0 of abduction', 'Posterior cuff, scapular retractors', 'Advanced strengthening (ball version)'],
        ['Side-lying abduction to 45\u00b0', 'Lying on the other side, raise the arm to 45\u00b0 of abduction', 'Supraspinatus', 'Intermediate, as needed'],
        ['External rotation: side-lying, tubing, cable column, in the scapular plane, or at 90\u00b0 of abduction', 'Side-lying with a weight, or standing with tubing or a cable, elbow bent, turn the forearm outward', 'Posterior cuff (infraspinatus, teres minor)', 'Intermediate, as needed'],
        ['Tubing internal rotation on a diagonal', 'Standing with tubing, turn the arm inward along a diagonal path', 'Subscapularis', 'Intermediate, as needed'],
        ['Scapular retraction and downward rotation (pulling) exercises', 'Row and pull movements that squeeze the scapulae back; D1/D2 diagonals, golf diagonals, wall dribbles, body blade, simulated throwing, rhythmic stabilisation', 'Scapular stabilisers for pulling', 'Advanced strengthening'],
        ['Scapular protraction and upward rotation (pushing) exercises', 'Push movements that bring the scapula forward and up', 'Scapular stabilisers for pushing; scapulohumeral rhythm', 'Intermediate to advanced'],
        ['Dynamic shoulder training', 'Functional and sport-specific movement patterns', 'Whole shoulder complex', 'Advanced; return to activity']
      ], 'Positions are our plain-words reading of the exercise names and picture labels in DeLee & Drez ch. 37, Tables 37-3 to 37-7. The book does not describe each exercise in sentences.'),
      how(['Say the aim in one line','Tell the patient which muscle the exercise is for and why, so they can feel it work.','DeLee ch. 37: choose each exercise for a target muscle and goal.'],['Show it once, then watch them do it','Check the position named in the table below, and that the movement is pain free and in a safe range.','DeLee ch. 37: exercises should be pain free and in safe ranges.'],['Start with the easy version','Begin with the activation or isolation exercise, then move to the harder, whole-limb version (activate, integrate, reinforce).','DeLee ch. 37, AIR continuum.'],['Add load only when the form is right','Progress resistance and volume as the phase advances. The book gives no numbers: use the therapist\u2019s prescription.','DeLee ch. 37, return-to-activity phase.'],['Re-check pain and swelling afterwards','Pain or swelling after exercise means the load was too high. Step back and tell the surgeon if it persists.','DeLee ch. 36 and 37.']),
      pearl('Teach one exercise at a time. A patient who does three exercises well gains more than one who does ten badly.')
    ] },
    { id: 'dumbbell', title: 'Dumbbell routine and cuff exercises', blocks: [
      quickFig('rh-ex-dumbbell', 'Dumbbell routines for the shoulder: standing flexion, elevation in the scapular plane with external rotation, abduction; prone horizontal abduction with external rotation, then on a stability ball.', DELEE_TABLE(37, CH, '37-3', '389')),
      quickFig('rh-ex-cuff', 'Exercises that target specific rotator cuff muscles.', DELEE_TABLE(37, CH, '37-4', '390'))
    ], more: [
      table('Cuff exercises named in Table 37-4', ['Muscle', 'Exercise in the book'], [
        ['Supraspinatus', 'Side-lying abduction to 45\u00b0'],
        ['Posterior cuff', 'Side-lying external rotation, tubing or cable column external rotation, side-lying external rotation in the scapular plane, tubing external rotation at 90\u00b0 of abduction'],
        ['Subscapularis', 'Tubing internal rotation on a diagonal']
      ], 'Source: DeLee & Drez ch. 37, Table 37-4, p. 390.')
    ] },
    { id: 'scapula', title: 'Scapular pull and push', blocks: [
      quickFig('rh-ex-scap-retract', 'Scapular retraction and downward rotation exercises, for pulling strength and holding the scapula still.', DELEE_TABLE(37, CH, '37-5', '391')),
      quickFig('rh-ex-scap-protract', 'Scapular protraction and upward rotation exercises, for pushing and scapulohumeral rhythm.', DELEE_TABLE(37, CH, '37-6', '392')),
      facts(
        ['Retraction exercises train the muscles that hold the scapula still while the arm moves, as in pulling.', 'DeLee ch. 37: scapular-stabilising muscles act to hold the scapulae isometrically while the arm moves.'],
        ['Protraction exercises help pushing and the normal rhythm between the scapula and the arm in elevation.', 'DeLee ch. 37: they help maintain scapulohumeral rhythm with active elevation of the arm.']
      )
    ] },
    { id: 'dynamic', title: 'Dynamic training, the last step', blocks: [
      quickFig('rh-ex-dynamic-shoulder', 'Dynamic shoulder complex training in functional and sport-specific movement patterns.', DELEE_TABLE(37, CH, '37-7', '393')),
      pearl('Dynamic exercises copy the real movement of work or sport. Add them last, when cuff and scapula are strong.')
    ], more: [
      link('/topic/rehab-phases-guide', 'Phases of rehabilitation', 'Which phase is the patient in?'),
      link('/topic/scopy-rehab-shoulder-guide', 'Shoulder arthroscopy rehab', 'Protocols after cuff, SLAP and stabilisation')
    ] }
  ]
});

export const rehabExElbow = pack({
  id: 'rehab-ex-elbow-guide', title: 'Elbow and Wrist Exercise Menu', place: 'rehabExUpper', updated: '2026-12-24',
  summary: 'Elbow exercise groups: elbow flexors and extensors, forearm rotation, wrist motion, wrist radial and ulnar deviation and rhythmic stabilisation, with the throwing elbow protocol',
  aliases: ['elbow exercises', 'wrist exercises', 'forearm pronation supination exercises', 'biceps triceps strengthening', 'wrist roller', 'UCL reconstruction rehab', 'throwing elbow rehab', 'elbow rehab exercise list'],
  badges: ['DeLee & Drez ch. 37'],
  basis: 'DeLee & Drez 4e ch. 37 (Johnson, Paine), Table 37-8 and the elbow text',
  tagline: 'The elbow programme trains the whole arm: biceps, triceps, forearm turning and wrist. For the thrower, the forearm pronator and wrist flexors guard the inside of the elbow.',
  stats: [
    ['30\u2013100\u00b0', 'Elbow brace range after a throwing elbow operation in the book\u2019s protocol', 'op', 'DeLee ch. 37, elbow section: ROM brace adjusted for motion from 30 to 100\u00b0 of flexion.'],
    ['Week 6', 'Full unrestricted motion goal in that protocol', 'op', 'DeLee ch. 37: restore full motion by the end of week 6.'],
    ['+5\u00b0 / +10\u00b0', 'Weekly steps: extension 5\u00b0, flexion 10\u00b0', 'info', 'DeLee ch. 37, elbow section.']
  ],
  look: [
    ['Is this a throwing athlete after surgery or a general elbow or wrist problem? The throwing protocol is stricter.', 'DeLee ch. 37, elbow section.'],
    ['Full elbow extension is the first goal after surgery. Check what extension the patient has.', 'DeLee ch. 37: the primary goal of the acute phase is full extension.']
  ],
  act: [
    ['Early: posterior splint, then a hinged brace set to 30\u2013100\u00b0 of flexion, opening by 5\u00b0 of extension and 10\u00b0 of flexion each week.', 'DeLee ch. 37, elbow protocol.'],
    ['Later: pick biceps, triceps, forearm rotation, wrist and rhythmic stabilisation exercises from Table 37-8.', 'DeLee ch. 37, Table 37-8.']
  ],
  flags: [
    ['No external rotation work in the first 6 weeks after this operation, to protect the elbow from valgus load.', 'DeLee ch. 37, elbow section.'],
    ['Loss of extension that does not recover is a sign to call the surgeon early.', 'Our reading: full extension is the first goal (DeLee ch. 37); a stalled one needs the surgeon.']
  ],
  numbers: ['Brace range 30\u2013100\u00b0 at first', 'Add 5\u00b0 extension and 10\u00b0 flexion each week', 'Full motion goal by week 6'],
  key: [
    ['The first goal after surgery is full elbow extension.', 'DeLee ch. 37, elbow section.'],
    ['The pronator and wrist flexor group protects the inside of the elbow against valgus force in throwing. Train it.', 'DeLee ch. 37, elbow summary.'],
    ['Rhythmic stabilisation drills in different arm positions teach the muscles to protect the joint.', 'DeLee ch. 37, elbow summary.']
  ],
  glance: [
    cards('Elbow exercise groups', ['Dumbbell', 'Elbow flexors', 'Biceps long and short head, eccentric work for throwing deceleration', 'info'], ['Dumbbell', 'Elbow extensors', 'Triceps heads: lateral, medial, long', 'info'], ['RotateCw', 'Forearm and wrist', 'Supination and pronation, flexion and extension, radial and ulnar deviation', 'op'], ['Waves', 'Rhythmic stabilisation', 'Throwing, bat and backhand positions', 'ok']),
    sequence('Throwing elbow after surgery', 'Posterior splint, then hinged brace 30\u2013100\u00b0', 'Open the brace: +5\u00b0 extension and +10\u00b0 flexion each week', 'Full motion by week 6; no external rotation exercises meanwhile', 'Strengthen forearm pronators and wrist flexors, then rhythmic stabilisation'),
    dodont(['Win full extension first', 'Train wrist flexors and pronators in throwers', 'Choose one or two exercises per group'], ['Push external rotation before week 6 in that protocol', 'Skip the wrist and forearm', 'Use a hinged brace limit that the surgeon did not set'])
  ],
  mistakes: [
    ['Only training biceps and triceps', 'The forearm and wrist muscles guard the elbow against valgus in throwing.', 'Add forearm rotation and wrist training (Table 37-8).'],
    ['Pushing motion faster than the weekly steps', 'The repaired ligament is protected by the brace range.', 'Follow the surgeon\u2019s steps; the book\u2019s example is 5\u00b0 and 10\u00b0 a week.'],
    ['Letting flexion contracture settle in', 'Full extension is the first goal and gets harder to win later.', 'Check extension at every visit and start extension work in the acute phase.']
  ],
  from: BOOK,
  refs: ['delee-4e-ch37'],
  verify: [GAP, 'The 30\u2013100\u00b0 brace and the weekly steps are one protocol in DeLee ch. 37 for a throwing elbow after surgery. Other protocols differ. The surgeon\u2019s protocol overrides this page.', 'The book does not say which operation the example protocol is for beyond \u201cpostoperative\u201d. Ask the surgeon.'],
  parts: [
    { id: 'which', title: 'Which one, and when', blocks: [
      ifthen('Which one, and when', [
        ['Weak elbow flexion or extension', 'Biceps or triceps work with dumbbell or tubing; eccentric biceps for throwers.', 'DeLee ch. 37, Table 37-8.'],
        ['Forearm rotation or wrist weakness', 'Supination and pronation with a dumbbell, wrist flexion and extension, then radial and ulnar deviation.', 'DeLee ch. 37, Table 37-8.'],
        ['Advanced phase, thrower or racquet athlete', 'Rhythmic stabilisation in the sport position.', 'DeLee ch. 37, Table 37-8.']
      ], 'DeLee & Drez ch. 37, Table 37-8.')
    ] },
    { id: 'cards', title: 'Each exercise: how, what it trains, when', blocks: [
      table('Exercise cards', ['Exercise','Position and how it is done (as named in the book)','Trains','When'], [
        ['Biceps: long head, short head, eccentric work', 'Elbow bent against a dumbbell or tubing; the eccentric version is the slow lowering used to train throwing deceleration', 'Elbow flexors', 'Intermediate, then advanced'],
        ['Triceps: lateral and medial head; long head', 'Dumbbell or tubing, elbow straightened against the load', 'Elbow extensors', 'Intermediate, then advanced'],
        ['Forearm supination and pronation', 'Dumbbell (held off-centre) or wrist roller, turn the palm up and down', 'Forearm rotators; pronator protects the inner elbow', 'Intermediate, then advanced'],
        ['Wrist flexion and extension', 'Dumbbell, wrist flips with a plyoball, or wrist roller', 'Wrist flexors and extensors', 'Intermediate, then advanced'],
        ['Radial and ulnar deviation', 'Dumbbell or wrist roller, tilt the hand sideways', 'Wrist deviators', 'Intermediate, then advanced'],
        ['Rhythmic stabilisation', 'Partner pushes in different directions while the patient holds the throwing, bat or backhand position', 'Co-contraction to protect the joint', 'Advanced']
      ], 'Our plain-words reading of DeLee & Drez ch. 37, Table 37-8 labels.'),
      how(['Say the aim in one line','Tell the patient which muscle the exercise is for and why, so they can feel it work.','DeLee ch. 37: choose each exercise for a target muscle and goal.'],['Show it once, then watch them do it','Check the position named in the table below, and that the movement is pain free and in a safe range.','DeLee ch. 37: exercises should be pain free and in safe ranges.'],['Start with the easy version','Begin with the activation or isolation exercise, then move to the harder, whole-limb version (activate, integrate, reinforce).','DeLee ch. 37, AIR continuum.'],['Add load only when the form is right','Progress resistance and volume as the phase advances. The book gives no numbers: use the therapist\u2019s prescription.','DeLee ch. 37, return-to-activity phase.'],['Re-check pain and swelling afterwards','Pain or swelling after exercise means the load was too high. Step back and tell the surgeon if it persists.','DeLee ch. 36 and 37.']),
      pearl('Teach one exercise at a time. A patient who does three exercises well gains more than one who does ten badly.')
    ] },
    { id: 'table', title: 'The elbow exercise outline', blocks: [
      quickFig('rh-ex-elbow-1', 'Elbow complex outline, part 1: biceps training (long head, short head, eccentric work for throwing deceleration).', DELEE_TABLE(37, CH, '37-8', '393')),
      quickFig('rh-ex-elbow-2', 'Elbow complex outline, part 2: triceps, forearm supination and pronation, wrist motions, radial and ulnar deviation, rhythmic stabilisation.', DELEE_TABLE(37, CH, '37-8 (continued)', '394'))
    ], more: [
      table('Choose from each group', ['Group', 'Choices in the book'], [
        ['Elbow flexors (one or two)', 'Long head of biceps, short head of biceps, eccentric training for throwing deceleration'],
        ['Elbow extensors', 'Lateral and medial head of triceps; long head of triceps'],
        ['Supination and pronation (one)', 'Dumbbell training; wrist roller'],
        ['Wrist flexion and extension (one)', 'Dumbbell; wrist flips with a plyoball; wrist roller'],
        ['Radial and ulnar deviation (one)', 'Dumbbell; wrist roller'],
        ['Rhythmic stabilisation (as needed)', 'Throwing position; baseball bat; tennis backhand']
      ], 'Source: DeLee & Drez ch. 37, Table 37-8, pp. 393\u2013394.')
    ] },
    { id: 'throw', title: 'The throwing elbow protocol', blocks: [
      ifthen('Where is this patient in the throwing elbow protocol?', [
        ['Early after surgery', 'Posterior splint, then a hinged brace set to 30\u2013100\u00b0. Win full extension.', 'DeLee ch. 37: primary goal of the acute phase is full extension.'],
        ['Weeks 1 to 6', 'Open the brace 5\u00b0 of extension and 10\u00b0 of flexion each week. No external rotation exercises.', 'DeLee ch. 37, elbow section.'],
        ['Week 6 onward', 'Full motion expected. Build forearm pronator and wrist flexor strength, then rhythmic stabilisation.', 'DeLee ch. 37, elbow summary.']
      ], 'Our reading of DeLee & Drez ch. 37, elbow protocol.'),
      warn('This is one protocol from one chapter. Your surgeon\u2019s protocol overrides it.')
    ], more: [link('/topic/rehab-phases-guide', 'Phases of rehabilitation', 'Four-phase framework')] }
  ]
});

export const rehabExKnee = pack({
  id: 'rehab-ex-knee-guide', title: 'Knee Exercise Menu: Squats, Single-Leg and Control', place: 'rehabExLower', updated: '2026-12-24',
  summary: 'Six exercise groups for the knee: activation, squatting, single-leg, bent-leg and straight-leg hamstring and glute work, and balance and perturbation training',
  aliases: ['knee exercises', 'quadriceps strengthening', 'straight leg raise', 'clams', 'wall squat', 'leg press', 'lunges', 'step ups', 'bridging', 'glute ham', 'knee rehab exercise list', 'closed chain knee exercises'],
  badges: ['DeLee & Drez ch. 37'],
  basis: 'DeLee & Drez 4e ch. 37 (Johnson, Paine), Table 37-9 and the knee text',
  tagline: 'Wake the quadriceps, then squat, then go single-leg. Alternate bent-leg and straight-leg hamstring and glute days. Finish with balance work. Hip strength protects the knee.',
  stats: [
    ['6 groups', 'Activation, squat, single-leg, bent-leg, straight-leg, control', 'info', 'DeLee ch. 37, Table 37-9.'],
    ['Hip', 'Weak hip abductors and rotators raise patellofemoral load', 'op', 'DeLee ch. 37: weakness may increase hip internal rotation and knee valgus, raising lateral patellofemoral forces.'],
    ['Alternate', 'Bent-leg and straight-leg hamstring work on alternate days', 'ok', 'DeLee ch. 37, categories D and E.']
  ],
  look: [
    ['Is the quadriceps switched on? If not, start with activation exercises, not squats.', 'DeLee ch. 37: activation exercises are used early to isolate the key muscles.'],
    ['Does the knee fall inwards (valgus) on a squat or step? That means hip control work is needed.', 'DeLee ch. 37, category F: resist hip internal rotation, adduction and knee valgus.']
  ],
  act: [
    ['Build the session in this order: activation, one or two squat exercises, one or two single-leg exercises, one hamstring and glute exercise, one control exercise.', 'DeLee ch. 37, Table 37-9, categories A to F.'],
    ['Keep the exercises pain free in stable ranges, and follow the ligament protocol after a graft.', 'DeLee ch. 37, knee section; ch. 36.']
  ],
  flags: [
    ['A swollen, hot, stiff knee after an exercise means loading was too high. Stop and reassess.', 'DeLee ch. 36 and 37: effusion inhibits the quadriceps and exercise must be pain free.'],
    ['Do not load a new graft or repair beyond its protocol.', 'DeLee ch. 37; the surgeon\u2019s protocol overrides.']
  ],
  numbers: ['Choose 1\u20132 squat and 1\u20132 single-leg exercises', 'One hamstring and glute exercise: bent-leg or straight-leg, alternate days', 'One balance or perturbation exercise'],
  key: [
    ['Activation first: quadriceps and hamstring setting, straight leg raises in four directions, side-lying hip abduction and external rotation, standing hip abduction.', 'DeLee ch. 37, Table 37-9, category A.'],
    ['Squats go from leg press and wall squat to the dumbbell goblet squat, so the load can grow.', 'DeLee ch. 37, category B.'],
    ['Single-leg training trains the stabilisers more and is more functional than two-leg work.', 'DeLee ch. 37, category C.']
  ],
  glance: [
    cards('Six knee groups', ['Zap', 'A Activation', 'Isometrics, straight leg raises, clams, standing hip abduction', 'info'], ['Dumbbell', 'B Squats', 'Leg press, wall squat, goblet squat', 'info'], ['Footprints', 'C Single-leg', 'Lunges, step-ups, single-leg squat and press', 'op'], ['Activity', 'F Control', 'Gait drills, unstable squats, perturbation, reaching', 'ok']),
    sequence('Build a knee session', 'A: wake the muscle', 'B and C: squat, then single-leg', 'D or E: hamstring and glute work, alternate days', 'F: balance and perturbation training'),
    dodont(['Work the hip as well as the knee', 'Alternate bent-leg and straight-leg days', 'Progress the base before the unstable surface'], ['Start with heavy squats on an inhibited quadriceps', 'Allow the knee to fall inwards', 'Ignore the swelling after exercise'])
  ],
  mistakes: [
    ['Squatting before the quadriceps is awake', 'An inhibited quadriceps cannot control the knee. Other muscles take over.', 'Start with setting and straight leg raises (category A).'],
    ['Forgetting the hip', 'Weak hip abduction and external rotation lead to knee valgus and more patellofemoral load.', 'Add clams and hip abduction work; check the knee on single-leg tasks.'],
    ['Training the same hamstring exercise every day', 'The book alternates bent-leg and straight-leg work on different days.', 'Alternate D and E.']
  ],
  from: BOOK,
  refs: ['delee-4e-ch37', 'delee-4e-ch36'],
  verify: [GAP, 'The chapter picks exercises from published EMG studies. It does not say which is best for a given graft. Ligament protocols restrict some exercises early.', 'The chapter does not state which exercises are safe at which week after ACL or meniscus surgery. See the arthroscopy rehab pages for the protocols.'],
  parts: [
    { id: 'which', title: 'Which one, and when', blocks: [
      ifthen('Which one, and when', [
        ['Early after surgery or injury, quadriceps will not fire', 'Quadriceps and hamstring setting, straight leg raises, clams.', 'DeLee ch. 37, Table 37-9.'],
        ['Intermediate phase', 'Leg press, wall squat, goblet squat; lunges and step-ups as control improves.', 'DeLee ch. 37, Table 37-9.'],
        ['Hamstring or glute weakness', 'Bridging, single-leg bridge, hamstring curls; straight-leg dead lift for the straight-leg pattern.', 'DeLee ch. 37, Table 37-9.'],
        ['Advanced phase, knee falls inward on landing', 'Gait drills, unstable-surface squats, perturbation and reaching.', 'DeLee ch. 37, Table 37-9.']
      ], 'DeLee & Drez ch. 37, Table 37-9.')
    ] },
    { id: 'cards', title: 'Each exercise: how, what it trains, when', blocks: [
      table('Exercise cards', ['Exercise','Position and how it is done (as named in the book)','Trains','When'], [
        ['Quadriceps and hamstring setting; straight leg raises in four directions', 'Tighten the muscle without moving the knee; raise the straight leg forward, out, in or back', 'Quadriceps, hamstrings, hip muscles', 'Early: activation'],
        ['Side-lying hip abduction and external rotation (clams); standing hip abduction', 'Lie on the side with hips and knees bent and open the top knee like a clam; or lift the leg out to the side standing', 'Gluteal muscles, hip rotators', 'Early: activation'],
        ['Leg press, wall squat, dumbbell goblet squat', 'Closed-chain squats where the load can grow, from machine to free weight', 'Quadriceps and whole leg', 'Intermediate'],
        ['Lunges, multiplanar lunges, step-ups, single-leg wall squat or press', 'Static, reverse, forward, walking, twisting or lateral lunge; forward or lateral step-up', 'Stabilisers, one leg at a time', 'Intermediate to advanced'],
        ['Bridging, single-leg bridge, ball or slide-board bridge and curl, hamstring curl, glute ham raise', 'Bent-knee hip lift and curls, alternated with straight-leg work', 'Hamstrings and glutes (bent-leg)', 'Intermediate to advanced'],
        ['Modified straight-leg dead lift (two-leg or single-leg), hip machine', 'Hip hinge with the knees nearly straight', 'Hamstrings and glutes (straight-leg)', 'Intermediate to advanced'],
        ['Gait drills, unstable-surface squats, perturbation, dynamic balance and reaching', 'Stand, squat or reach on moving or unstable surfaces while pushed gently', 'Balance and control; resist knee valgus', 'Advanced']
      ], 'Our plain-words reading of DeLee & Drez ch. 37, Table 37-9 labels.'),
      how(['Say the aim in one line','Tell the patient which muscle the exercise is for and why, so they can feel it work.','DeLee ch. 37: choose each exercise for a target muscle and goal.'],['Show it once, then watch them do it','Check the position named in the table below, and that the movement is pain free and in a safe range.','DeLee ch. 37: exercises should be pain free and in safe ranges.'],['Start with the easy version','Begin with the activation or isolation exercise, then move to the harder, whole-limb version (activate, integrate, reinforce).','DeLee ch. 37, AIR continuum.'],['Add load only when the form is right','Progress resistance and volume as the phase advances. The book gives no numbers: use the therapist\u2019s prescription.','DeLee ch. 37, return-to-activity phase.'],['Re-check pain and swelling afterwards','Pain or swelling after exercise means the load was too high. Step back and tell the surgeon if it persists.','DeLee ch. 36 and 37.']),
      pearl('Teach one exercise at a time. A patient who does three exercises well gains more than one who does ten badly.')
    ] },
    { id: 'table', title: 'The knee exercise outline (Table 37-9)', blocks: [
      quickFig('rh-ex-knee-1', 'Activation, quadriceps-dominant squatting and single-leg training exercises for the knee.', DELEE_TABLE(37, CH, '37-9', '397')),
      quickFig('rh-ex-knee-2', 'Bent-leg and straight-leg hamstring and gluteal exercises, and proprioceptive, neuromuscular control and perturbation exercises.', DELEE_TABLE(37, CH, '37-9 (continued)', '398'))
    ], more: [
      table('Table 37-9 in words', ['Group', 'Exercises named'], [
        ['A Activation', 'Quadriceps and hamstring setting; straight leg raises (flexion, abduction, adduction, extension); side-lying hip abduction and external rotation (clams); standing hip abduction'],
        ['B Squats (one or two)', 'Leg press; wall squats; dumbbell goblet squat'],
        ['C Single-leg (one or two)', 'Lunge variations; multiplanar lunges; step-up variations; single-leg wall squats; single-leg press'],
        ['D Bent-leg hamstring and glute (one)', 'Bridging and single-leg bridging; stability ball bridges and curls; slide board bridge and curls; hamstring curls; glute ham raise'],
        ['E Straight-leg hamstring and glute (one)', 'Modified straight-leg dead lift; single-leg version; hip machine'],
        ['F Control (one)', 'Dynamic gait activities; squats on unstable surfaces; perturbation training; dynamic balance and reaching']
      ], 'Source: DeLee & Drez ch. 37, Table 37-9, pp. 397\u2013398.')
    ] },
    { id: 'hip', title: 'Why the hip belongs in a knee programme', blocks: [
      facts(
        ['People with patellofemoral pain are weaker in hip abduction and external rotation than controls.', 'DeLee ch. 37, knee section, citing several studies.'],
        ['That weakness may increase hip internal rotation and knee valgus, which raises lateral patellofemoral forces.', 'DeLee ch. 37.'],
        ['Gluteal strengthening is stressed in the rehab of knee problems, with better function and less pain reported.', 'DeLee ch. 37.']
      ),
      link('/topic/scopy-rehab-acl-guide', 'ACL rehab after arthroscopy', 'Phases and protocol after reconstruction'),
      link('/topic/rehab-principles-guide', 'Principles: muscle inhibition and stiffness', 'Why the quadriceps shuts down')
    ] }
  ]
});

export const rehabExAnkle = pack({
  id: 'rehab-ex-ankle-guide', title: 'Ankle Exercise Menu: Sprain and Instability', place: 'rehabExLower', updated: '2026-12-24',
  summary: 'Four exercise groups for ankle rehab after a lateral sprain: band or cuff work in all planes, calf training, single-leg work and balance control',
  aliases: ['ankle exercises', 'lateral ankle sprain rehab', 'peroneal strengthening', 'eversion exercises', 'calf raises', 'ankle proprioception training', 'chronic ankle instability exercises', 'ankle rehab exercise list'],
  badges: ['DeLee & Drez ch. 37'],
  basis: 'DeLee & Drez 4e ch. 37 (Johnson, Paine), Table 37-10 and the ankle text',
  tagline: 'Ankle rehab is early motion, then strength in all four directions, then calf, single-leg and balance training. Train the evertors on purpose.',
  stats: [
    ['4 groups', 'Activation, calf, single-leg, balance control', 'info', 'DeLee ch. 37, Table 37-10.'],
    ['Early', 'Most programmes start motion early', 'ok', 'DeLee ch. 37, ankle section: most programmes promote early range of motion.'],
    ['Evertors', 'Specific eversion training is advised in instability', 'op', 'DeLee ch. 37: additional evertor training is warranted in ankle instability.']
  ],
  look: [
    ['Is it a first sprain or a repeated one? Repeated sprain means instability and needs evertor and balance work.', 'DeLee ch. 37, ankle section.'],
    ['Can the patient balance on the injured leg? Loss of the position sense is common after a sprain.', 'DeLee ch. 37: loss of proprioception after ankle injury is well documented.']
  ],
  act: [
    ['Start range of motion early. Then band or cuff-weight work in plantar flexion, dorsiflexion, eversion and inversion.', 'DeLee ch. 37, ankle section and Table 37-10, category A.'],
    ['Add calf raises, then lunges and calf raises, then balance and perturbation work.', 'DeLee ch. 37, categories B to D.']
  ],
  flags: [
    ['A fracture, a syndesmosis injury or a ligament rupture is not a simple sprain. Image it before starting the sprain programme.', 'Our reading: DeLee ch. 37 discusses lateral sprains only. Other injuries need their own protocol.'],
    ['Swelling that rises with exercise means slow down.', 'DeLee ch. 36 and 37: pain-free exercise.']
  ],
  numbers: ['Four groups, A to D', 'Choose 1\u20132 calf exercises and 2\u20133 single-leg exercises', 'Choose 2\u20133 balance and perturbation exercises'],
  key: [
    ['Prevention and treatment both rest on proprioceptive training and strength training.', 'DeLee ch. 37, lateral ankle sprains.'],
    ['Evertor exercises use bands or cuff weights, in an open chain, in the eversion plane.', 'DeLee ch. 37.'],
    ['Single-leg \u201chybrid\u201d exercises train the whole lower limb together and help neuromuscular control.', 'DeLee ch. 37, category C.']
  ],
  glance: [
    cards('Four ankle groups', ['Zap', 'A Activation', 'Band or cuff weights in all four planes', 'info'], ['Dumbbell', 'B Calf', 'Standing, leg press and seated calf raises', 'info'], ['Footprints', 'C Single-leg', 'Lunges and lunges into calf raise', 'op'], ['Activity', 'D Control', 'Balance and perturbation on unstable positions', 'ok']),
    sequence('Ankle after a lateral sprain', 'Early motion', 'Band or cuff work: up, down, out, in', 'Calf training, then single-leg lunges', 'Balance and perturbation, then work- or sport-specific tasks'),
    dodont(['Start motion early', 'Train eversion strength and balance', 'Finish with sport or work tasks'], ['Rest the ankle for weeks', 'Skip balance work because strength is good', 'Treat a suspected fracture as a sprain'])
  ],
  mistakes: [
    ['Strength only, no balance work', 'Loss of position sense is a main reason sprains recur.', 'Add category D balance and perturbation work.'],
    ['Long immobilisation of a simple sprain', 'The book describes early motion for most programmes.', 'Start motion early and follow the surgeon or therapist plan.'],
    ['Missing the evertors', 'Instability needs specific eversion training, which is not covered by general calf work.', 'Use a band or cuff weight for eversion as in category A.']
  ],
  from: BOOK,
  refs: ['delee-4e-ch37'],
  verify: [GAP, 'The chapter covers lateral ankle sprain only. It has no tables for Achilles, fracture or post-surgical ankles.', 'Grading, taping, bracing and return-to-sport criteria for the ankle are not in this chapter.'],
  parts: [
    { id: 'which', title: 'Which one, and when', blocks: [
      ifthen('Which one, and when', [
        ['Early, sprain or evertor weakness', 'Band or cuff-weight work in the four directions.', 'DeLee ch. 37, Table 37-10.'],
        ['Intermediate phase', 'Standing, leg-press and seated calf raises; lunge variations.', 'DeLee ch. 37, Table 37-10.'],
        ['Advanced phase, instability or return to sport', 'Dynamic gait, unstable-surface squats, perturbation, balance and reaching.', 'DeLee ch. 37, Table 37-10.']
      ], 'DeLee & Drez ch. 37, Table 37-10.')
    ] },
    { id: 'cards', title: 'Each exercise: how, what it trains, when', blocks: [
      table('Exercise cards', ['Exercise','Position and how it is done (as named in the book)','Trains','When'], [
        ['Band or cuff-weight work: plantar flexion, dorsiflexion, eversion, inversion', 'Seated or lying, push the foot against a band or weight in each of the four directions', 'Ankle muscles; evertors in instability', 'Early, as needed'],
        ['Standing, leg-press and seated calf raises', 'Rise onto the toes against body weight, a machine or a seated load', 'Gastrosoleus', 'Intermediate'],
        ['Lunge variations and lunges into calf raise', 'Step into a lunge, then rise onto the toes', 'Whole leg, one side at a time', 'Intermediate to advanced'],
        ['Dynamic gait, unstable-surface squats, perturbation, balance and reaching', 'Balance on one leg or on unstable ground and reach or resist a push', 'Proprioception and ankle control', 'Advanced']
      ], 'Our plain-words reading of DeLee & Drez ch. 37, Table 37-10 labels.'),
      how(['Say the aim in one line','Tell the patient which muscle the exercise is for and why, so they can feel it work.','DeLee ch. 37: choose each exercise for a target muscle and goal.'],['Show it once, then watch them do it','Check the position named in the table below, and that the movement is pain free and in a safe range.','DeLee ch. 37: exercises should be pain free and in safe ranges.'],['Start with the easy version','Begin with the activation or isolation exercise, then move to the harder, whole-limb version (activate, integrate, reinforce).','DeLee ch. 37, AIR continuum.'],['Add load only when the form is right','Progress resistance and volume as the phase advances. The book gives no numbers: use the therapist\u2019s prescription.','DeLee ch. 37, return-to-activity phase.'],['Re-check pain and swelling afterwards','Pain or swelling after exercise means the load was too high. Step back and tell the surgeon if it persists.','DeLee ch. 36 and 37.']),
      pearl('Teach one exercise at a time. A patient who does three exercises well gains more than one who does ten badly.')
    ] },
    { id: 'table', title: 'The ankle exercise outline (Table 37-10)', blocks: [
      quickFig('rh-ex-ankle', 'Ankle complex outline: band or cuff training in all planes, gastrosoleus training, single-leg training, and proprioceptive and neuromuscular control exercises.', DELEE_TABLE(37, CH, '37-10', '399'))
    ], more: [
      table('Table 37-10 in words', ['Group', 'Exercises named'], [
        ['A Activation (as needed)', 'Elastic band or cuff weights in plantar flexion, dorsiflexion, eversion and inversion'],
        ['B Gastrosoleus (one or two)', 'Standing calf raises; leg press calf raises; seated calf raises'],
        ['C Single-leg (two or three)', 'Lunge variations; multiplanar lunges; lunges into calf raise'],
        ['D Control (two or three)', 'Dynamic gait activities; squats on unstable surfaces; perturbation training; dynamic balance and reaching']
      ], 'Source: DeLee & Drez ch. 37, Table 37-10, p. 399.')
    ] },
    { id: 'why', title: 'Why strength and balance both', blocks: [
      facts(
        ['Proprioceptive training and strength training are the two most common strategies to prevent ankle sprains.', 'DeLee ch. 37, lateral ankle sprains.'],
        ['Position sense is lost after an ankle injury, which has been documented in the literature.', 'DeLee ch. 37, citing the literature on proprioception after injury.']
      ),
      pearl('Rehab ends with the real task. Add work- or sport-specific movements before the patient goes back.'),
      link('/topic/rehab-phases-guide', 'Phases of rehabilitation', 'Four-phase framework')
    ] }
  ]
});
