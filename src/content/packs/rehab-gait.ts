import { HOPPENFELD_GAIT_FIG } from '../courtesy';
import { cards, dodont, facts, how, ifthen, link, pack, pearl, quickFig, table, warn } from './kit';

export const rehabGait = pack({
  id: 'rehab-gait-guide', title: 'Gait: Normal Walking, Limps and Walking Aids', place: 'rehabGait', updated: '2026-12-24',
  summary: 'Normal gait numbers, the phases of the walking cycle, how to name a limp (antalgic, gluteus medius lurch, gluteus maximus lurch, drop foot, steppage) and what crutches and canes do',
  aliases: ['gait', 'gait cycle', 'stance and swing', 'limp', 'antalgic gait', 'trendelenburg gait', 'abductor lurch', 'drop foot gait', 'steppage gait', 'crutches', 'walking stick', 'cane in which hand', 'walking aids', 'gait analysis'],
  badges: ['Hoppenfeld'],
  basis: 'Hoppenfeld, Physical Examination of the Spine and Extremities, Examination of Gait (pp. 134\u2013141); aids from teaching slides (thin source)',
  tagline: 'Watch the patient walk in. Find the phase where the problem happens, then ask which muscle, joint or pain explains it.',
  stats: [
    ['60 / 40', 'Stance is 60% of the cycle (25% double support), swing is 40%', 'info', 'Hoppenfeld, Examination of Gait.'],
    ['90\u2013120', 'Steps per minute in an average adult', 'info', 'Hoppenfeld: average cadence 90 to 120 steps a minute.'],
    ['2\u20134 in', 'Normal width of the walking base, heel to heel', 'info', 'Hoppenfeld: a wider base suggests pathology.']
  ],
  look: [
    ['Start when the patient walks in. Which phase is wrong: heel strike, foot flat, midstance, push-off or swing?', 'Hoppenfeld: pinpointing the component is a first step to the cause.'],
    ['Is the base wide, the step short, or the cadence slow? Each is a clue to pain, weakness, dizziness or loss of sensation.', 'Hoppenfeld: width of base, step length and cadence are the measurable determinants.']
  ],
  act: [
    ['Name the limp using the table below, then test the muscle it suggests (see Muscle power: grading and what to record).', 'Our reading of Hoppenfeld: each gait pattern is tied to a muscle or joint problem.'],
    ['Look at the shoe: a heel nail, rough lining, wrong size or an oblique forefoot crease can explain stance pain.', 'Hoppenfeld: shoe problems cause pain throughout stance; an oblique crease suggests a stiff great toe.']
  ],
  flags: [
    ['Wide base, looking at the feet and unsteady turns: think of loss of sensation in the soles or a cerebellar problem.', 'Hoppenfeld: patients broaden the base with decreased sole sensation or cerebellar problems.'],
    ['A knee that gives way suddenly can be a dislocating patella.', 'Hoppenfeld, instability list.']
  ],
  numbers: ['Step length about 15 in', 'Centre of gravity moves up and down no more than 2 in', 'Pelvis and trunk shift about 1 in sideways to the loaded side'],
  key: [
    ['The cycle has two phases. Stance: heel strike, foot flat, midstance, push-off. Swing: acceleration, midswing, deceleration.', 'Hoppenfeld, Figs 1\u20132.'],
    ['Most gait problems show in stance, because it takes the weight and lasts longer. Pain makes the patient spend less time on the sore leg: an antalgic gait.', 'Hoppenfeld.'],
    ['A cane in the hand opposite the sore leg moves the body\u2019s centre of gravity toward the affected side and reduces the joint load on that side.', 'Teaching slides (Hogan): canes shift the centre of gravity to the affected side if used in the opposite hand.']
  ],
  glance: [
    cards('Stance and swing', ['Footprints', 'Stance 60%', 'Heel strike, foot flat, midstance, push-off. 25% with both feet down.', 'info'], ['Wind', 'Swing 40%', 'Acceleration, midswing, deceleration', 'info']),
    dodont(['Watch from the front, behind and side', 'Look at the shoes and the soles', 'Record base width and step length'], ['Judge the gait from a bed or a chair only', 'Label every limp \u201cTrendelenburg\u201d', 'Hand a stick to someone without checking they can use it'])
  ],
  mistakes: [
    ['Calling every limp \u201cpain\u201d', 'A weak gluteus medius or a drop foot gives a typical pattern with no sharp pain.', 'Use the table to name the pattern and test that muscle.'],
    ['Examining only the sitting patient', 'Gait problems show in walking, mostly in stance.', 'Watch the patient walk, in the corridor, both directions.'],
    ['Ignoring the shoe', 'Shoe problems cause pain in stance and mimic joint disease.', 'Look inside and at the sole of the shoe.']
  ],
  from: 'Hoppenfeld S. Physical Examination of the Spine and Extremities (1976), Examination of Gait, pp. 134\u2013141. Aids: teaching slides (Hogan, Time to go to REHAB), a thin source.',
  refs: ['hoppenfeld-gait'],
  verify: [
    'Numbers are from Hoppenfeld (1976), who quotes Inman. They are average values for adults, not limits for a diagnosis.',
    'The section on crutches and canes is from one slide set with pictures from web pages. It gives two statements only. It does not say how to measure the height of a stick or crutch, the swing-to and swing-through patterns, or stairs. These are gaps. Ask the physiotherapist, and see the Rehab orders page for weight-bearing terms.',
    'No instrumented gait data, speeds or joint angle tables are included.',
    'Foot drop and abductor lurch are tied to L4 and L5 in Hoppenfeld. The nerve root level is a teaching simplification.'
  ],
  parts: [
    { id: 'cycle', title: 'The walking cycle', blocks: [
      quickFig('rh-gait-phases', 'The phases of gait: stance (heel strike, foot flat, midstance, push-off) and swing (acceleration, midswing, deceleration).', HOPPENFELD_GAIT_FIG('1\u20132', '134')),
      table('Normal values', ['Measure', 'Average adult'], [
        ['Stance / swing', '60% (25% double support) / 40%'],
        ['Width of base', '2 to 4 in (heel to heel)'],
        ['Step length', 'about 15 in'],
        ['Cadence', '90 to 120 steps a minute'],
        ['Vertical movement of centre of gravity', 'no more than 2 in; it lies 2 in in front of S2'],
        ['Sideways shift of pelvis and trunk', 'about 1 in to the weight-bearing side'],
        ['Pelvic rotation in swing', '40\u00b0 forward, the opposite hip is the pivot'],
        ['Knee flexion at push-off / in swing', 'about 40\u00b0 at toe-off; peak about 65\u00b0 between toe-off and midswing']
      ], 'Source: Hoppenfeld, Examination of Gait, pp. 134\u2013141.')
    ] },
    { id: 'limps', title: 'Which phase, which problem', blocks: [
    ifthen('Name the limp', [
      ['Short time on the sore leg, patient avoids a painful part', 'Antalgic gait', 'Hoppenfeld: the patient remains on the involved leg for as short a time as possible.'],
      ['Trunk lurches toward the weak hip in stance', 'Gluteus medius (abductor) lurch', 'Hoppenfeld: weak gluteus medius (L5).'],
      ['Trunk thrown backward at heel strike', 'Gluteus maximus (extensor) lurch', 'Hoppenfeld: patient thrusts the thorax back to hold hip extension.'],
      ['Foot slaps down after heel strike, toe scrapes in swing, knee lifted high', 'Drop foot, steppage gait', 'Hoppenfeld: weak tibialis anterior (L4) and dorsiflexors.'],
      ['Patient pushes the knee back into extension with the hand', 'Weak quadriceps', 'Hoppenfeld: unstable knee at heel strike.']
    ], 'Source: Hoppenfeld, Examination of Gait.'),
      quickFig('rh-gait-lurch', 'Abduction (gluteus medius) lurch and extensor (gluteus maximus) lurch.', HOPPENFELD_GAIT_FIG('14\u201315', '139')),
      quickFig('rh-gait-drop-foot', 'Loss of ankle dorsiflexion: toe scrape, and steppage gait with the knee lifted to clear the floor.', HOPPENFELD_GAIT_FIG('16\u201317', '139')),
      table('Problem by phase', ['Phase', 'What goes wrong', 'Pattern'], [
        ['Heel strike', 'Heel spur pain; weak quadriceps or a knee fused in flexion', 'Hopping onto the foot to avoid the heel; hand pushing the knee back'],
        ['Foot flat', 'Weak dorsiflexors; fused ankle', 'Foot slaps down; flat foot reached only at midstance'],
        ['Midstance', 'Stiff flat foot, subtalar arthritis, fallen forefoot arch, weak gluteus medius or maximus, weak quadriceps', 'Pain on uneven ground; lurch to the weak side; lurch back'],
        ['Push-off', 'Stiff great toe (hallux rigidus); weak calf', 'Pushing off from the outer forefoot; flat-footed gait'],
        ['Swing', 'Weak dorsiflexors; weak quadriceps; weak hamstrings', 'Shoe scrape or steppage; exaggerated pelvic rotation; harsh heel strike and a back-knee']
      ], 'Source: Hoppenfeld, Examination of Gait, pp. 137\u2013141.')
    ] },
    { id: 'aids', title: 'Crutches and canes: what is known here', blocks: [
      facts(
        ['Crutches add stability by giving additional loaded joints. Canes reduce pain.', 'Teaching slides (Hogan): crutches and canes decrease instability and pain, respectively.'],
        ['A cane used in the opposite hand shifts the centre of gravity to the affected side, lowers the joint load on that side and restores the swing and stance ratio.', 'Teaching slides (Hogan).']
      ),
      warn('This is all the opened sources say about aids. Fit, height and gait pattern for crutches are not here. The physiotherapist teaches them.'),
      link('/topic/rehab-orders-guide', 'Rehab orders: weight-bearing terms', 'Non, partial, toe-touch and full'),
      link('/topic/rehab-assess-guide', 'Muscle power: grading and what to record', 'Test the muscle the limp points to')
    ] }
  ]
});

export const rehabAssess = pack({
  id: 'rehab-assess-guide', title: 'Muscle Power: Grading 0 to 5 and What to Record', place: 'rehabGait', updated: '2026-12-24',
  summary: 'The 0 to 5 muscle grading scale, how to apply it, and a short list of what to record at each rehab visit so that progress can be compared',
  aliases: ['muscle grading', 'MRC grading', 'muscle power', 'strength testing', 'manual muscle testing', 'grade 3 against gravity', 'what to record rehab visit', 'rehab assessment', 'oxford scale'],
  badges: ['Hoppenfeld'],
  basis: 'Hoppenfeld, Physical Examination of the Spine and Extremities, muscle grading chart (Table 1, shoulder chapter, p. 26)',
  tagline: 'Grade 3 is the key: can the muscle move the limb against gravity? Above 3 add resistance, below 3 take gravity away.',
  stats: [
    ['0\u20135', 'Six grades from no contraction to normal', 'info', 'Hoppenfeld, Table 1 muscle grading chart.'],
    ['Grade 3', 'Full movement against gravity, no extra resistance', 'op', 'Hoppenfeld, Table 1: 3 is Fair.'],
    ['Other side', 'Test the opposite limb for comparison', 'ok', 'Hoppenfeld: test the opposite shoulder to provide a means for comparison.']
  ],
  look: [
    ['Test the healthy side first, so you know what normal is for this patient.', 'Hoppenfeld: test the opposite side for comparison.'],
    ['Is pain limiting the test? Record that, because pain makes a grade unreliable.', 'Our reading: DeLee ch. 37 notes that patients limit active movement to what is painless (McRae ch. 5).']
  ],
  act: [
    ['Ask for the full range against gravity (grade 3). If the patient can, add resistance (4 or 5). If not, take gravity out of the test (2) or look for a flicker (1).', 'Hoppenfeld, Table 1.'],
    ['Write the grade for each muscle group on each side, with the date.', 'Our reading, to allow comparison across visits.']
  ],
  flags: [
    ['A sudden drop in a grade, or a new weakness in one nerve territory, is a neurological problem, not rehab progress. Call the surgeon.', 'Our reading: Hoppenfeld links grading to the nerve supply of each muscle.'],
    ['The difference between 4 and 5 depends on the examiner\u2019s hand. Use the same examiner where you can.', 'Our reading; the chart gives no objective cut-off between them.']
  ],
  numbers: ['5 normal, 4 good, 3 fair, 2 poor, 1 trace, 0 zero', 'Grade 3 = full range against gravity', 'Grade 2 = full range with gravity eliminated'],
  key: [
    ['5 Normal: complete range against gravity with full resistance. 4 Good: complete range against gravity with some resistance.', 'Hoppenfeld, Table 1.'],
    ['3 Fair: complete range against gravity. 2 Poor: complete range with gravity eliminated.', 'Hoppenfeld, Table 1.'],
    ['1 Trace: slight contractility, no joint motion. 0 Zero: no contractility.', 'Hoppenfeld, Table 1.']
  ],
  glance: [
    cards('The three that matter most', ['ArrowUp', '3 and above', 'Moves the full range against gravity', 'ok'], ['ArrowDown', '2', 'Moves the full range only with gravity removed', 'warn'], ['Zap', '1 and 0', 'A flicker only, or nothing', 'warn']),
    dodont(['Compare with the other side', 'Record grade, side, date and pain', 'Re-test with the same position'], ['Grade by feel only, without gravity in mind', 'Compare grades from different examiners without noting it', 'Ignore pain that limits the test'])
  ],
  mistakes: [
    ['Calling grade 4 when the range is incomplete', 'Grades 3 and above need a complete range against gravity.', 'Check the range first, then add resistance.'],
    ['Not removing gravity for a weak muscle', 'Without gravity eliminated you cannot tell 2 from 1 and 0.', 'Place the limb in a gravity-eliminated position and test again.'],
    ['Testing only the injured side', 'Normal differs between people.', 'Test the other side first and compare.']
  ],
  from: 'Hoppenfeld S. Physical Examination of the Spine and Extremities (1976), muscle grading chart, Table 1, p. 26 (repeated in each regional chapter).',
  refs: ['hoppenfeld-gait'],
  verify: [
    'The chart is Hoppenfeld (1976), the same one repeated in each regional chapter. It is the classic 0 to 5 scale. The MRC scale has 4\u2212, 4 and 4+ subdivisions that are not in this chart.',
    'Normal range of motion values and where to measure girth are not on this page. They are not yet taken from an opened source. They will be added when sourced.',
    'The \u201cwhat to record\u201d advice is our working list for a visit, not a published standard.'
  ],
  parts: [
    { id: 'grade', title: 'The grading chart and how to test', blocks: [
      quickFig('rh-grading-chart', 'Muscle grading chart, 5 (normal) to 0 (zero).', 'Courtesy: Hoppenfeld S. Physical Examination of the Spine and Extremities (1976), shoulder chapter, Table 1, p. 26.'),
    table('Muscle grading chart', ['Grade', 'Name', 'Meaning'], [
      ['5', 'Normal', 'Complete range against gravity with full resistance'],
      ['4', 'Good', 'Complete range against gravity with some resistance'],
      ['3', 'Fair', 'Complete range against gravity'],
      ['2', 'Poor', 'Complete range with gravity eliminated'],
      ['1', 'Trace', 'Slight contractility, no joint motion'],
      ['0', 'Zero', 'No contractility']
    ], 'Source: Hoppenfeld, Physical Examination of the Spine and Extremities, Table 1, p. 26.'),
      how(['Test the other side first'], ['Full range against gravity? If yes, add resistance'], ['If no, remove gravity and test again'], ['If no motion, feel for a contraction. Record the grade'])
    ] },
    { id: 'record', title: 'What to record at each rehab visit', blocks: [
      table('A short visit record', ['Record', 'Why'], [
        ['Date, side, operation and week since', 'Phase and restrictions depend on them'],
        ['Pain at rest and with movement', 'A rising pain means the loading is ahead of healing'],
        ['Swelling: look, and the girth if you measure it', 'Swelling inhibits muscle (DeLee ch. 36)'],
        ['Range of motion as an arc, active and passive', 'McRae ch. 5 writes motion as an arc'],
        ['Muscle grade of the key groups, both sides', 'Hoppenfeld grading'],
        ['Gait: aid, base, limp pattern', 'Hoppenfeld gait'],
        ['Weight-bearing status actually followed', 'Patients often load more than ordered']
      ], 'Our working list, built from the sources named in each row.'),
      pearl('One number the same way each visit is worth more than ten numbers measured differently.')
    ], more: [
      link('/tools/rehab-side-difference', 'Side-to-side difference tool', 'Injured side compared with the other side'),
      link('/topic/rehab-gait-guide', 'Gait', 'Name the limp and test the muscle')
    ] }
  ]
});

export const rehabRom = pack({
  id: 'rehab-rom-guide', title: 'Normal Range of Motion: Shoulder to Ankle', place: 'rehabGait', updated: '2026-12-24',
  summary: 'The normal range of motion for the shoulder, elbow, wrist, hip, knee, ankle and foot as printed in Hoppenfeld, to compare with the patient and the other side',
  aliases: ['normal range of motion', 'ROM normal values', 'goniometry normal', 'shoulder abduction 180', 'knee flexion 135', 'ankle dorsiflexion 20', 'hip rotation range', 'rehab goals range of motion'],
  badges: ['Hoppenfeld'],
  basis: 'Hoppenfeld, Physical Examination of the Spine and Extremities: range of motion lists at the start of each joint chapter',
  tagline: 'Know the number you are aiming for, but always compare with the other side first. Write the motion as an arc.',
  stats: [
    ['180\u00b0', 'Shoulder abduction (passive)', 'info', 'Hoppenfeld, shoulder chapter.'],
    ['135\u00b0', 'Knee flexion; extension 0\u00b0', 'info', 'Hoppenfeld, knee chapter.'],
    ['20\u00b0 / 50\u00b0', 'Ankle dorsiflexion / plantar flexion', 'info', 'Hoppenfeld, foot and ankle chapter.']
  ],
  look: [
    ['Measure the other side first. Normal differs between people.', 'Hoppenfeld: compare with the opposite side.'],
    ['Write active and passive motion separately. A gap between them points to weakness or a block.', 'Hoppenfeld lists active and passive range of motion tests for each joint.']
  ],
  act: [
    ['Record each motion as an arc, for example knee 0\u201390\u00b0, with the date.', 'McRae ch. 5: restrictions are documented as an arc.'],
    ['Use the values below as a goal, not a diagnosis: the same person may sit a little under or over.', 'Our reading: Hoppenfeld gives single typical values.']
  ],
  flags: [
    ['A hard, springy block before the end of range is not a stiff joint. Think of a mechanical block.', 'Our reading of Hoppenfeld\u2019s elbow section on abrupt blockage.'],
    ['Loss of extension of the knee or elbow matters more than a few degrees of flexion.', 'Our reading: DeLee ch. 37 makes full extension the first goal after elbow and knee surgery.']
  ],
  numbers: ['Hip: flexion 120\u00b0, extension 30\u00b0, abduction 45\u201350\u00b0', 'Elbow: flexion 135\u00b0+, extension 0\u20135\u00b0', 'Wrist: flexion 80\u00b0, extension 70\u00b0'],
  key: [
    ['Shoulder: abduction 180\u00b0 (2:1 glenohumeral to scapulothoracic), adduction 45\u00b0, flexion 90\u00b0, extension 45\u00b0, internal rotation 55\u00b0, external rotation 40\u201345\u00b0.', 'Hoppenfeld, shoulder chapter. These are the values listed by the book for the passive tests.'],
    ['Knee: flexion 135\u00b0, extension 0\u00b0, internal and external rotation 10\u00b0 each.', 'Hoppenfeld, knee chapter.'],
    ['Hip: flexion 120\u00b0, extension 30\u00b0, abduction 45\u201350\u00b0, adduction 20\u201330\u00b0, internal rotation 35\u00b0, external rotation 45\u00b0.', 'Hoppenfeld, hip chapter.']
  ],
  glance: [
    cards('Aim for, as printed', ['ArrowUpRight', 'Shoulder', 'Abduction 180\u00b0, flexion 90\u00b0, rotation 55\u00b0 and 40\u201345\u00b0', 'info'], ['Activity', 'Elbow', 'Flexion 135\u00b0+, extension 0\u20135\u00b0, pro- and supination 90\u00b0', 'info'], ['Footprints', 'Hip and knee', 'Hip flexion 120\u00b0, knee flexion 135\u00b0 and extension 0\u00b0', 'info'], ['Footprints', 'Ankle', 'Dorsiflexion 20\u00b0, plantar flexion 50\u00b0', 'info']),
    dodont(['Compare with the other side', 'Record active and passive separately', 'Write the motion as an arc'], ['Treat a single number as a limit', 'Mix methods between visits', 'Ignore a loss of extension'])
  ],
  mistakes: [
    ['Chasing the book value in a patient whose other side is lower', 'Normal differs between people and with age.', 'Use the other side as the goal when it is normal.'],
    ['Measuring with a different method each visit', 'You cannot tell change from method.', 'Same position and landmark each time.'],
    ['Forgetting extension', 'A knee or elbow that cannot straighten loses function and is hard to recover later.', 'Measure extension first.']
  ],
  from: 'Hoppenfeld S. Physical Examination of the Spine and Extremities (1976), range of motion lists in the opening page of the shoulder, elbow, wrist and hand, hip, knee and foot and ankle chapters.',
  refs: ['hoppenfeld-gait'],
  verify: [
    'Values are from a 1976 textbook and are typical values. Newer sources give ranges that differ a little. They are a goal, not a diagnosis.',
    'Spine range of motion is not on this page: the spine chapters in the book do not give the numbers in the same list, so they are not included.',
    'The elbow and wrist values come from the book\u2019s lists. The wrist and finger values are in the Detailed view.'
  ],
  parts: [
    { id: 'table', title: 'The numbers, joint by joint', blocks: [
      quickFig('rh-rom-hoppenfeld', 'Range of motion lists from the chapter openings, top to bottom: shoulder, elbow, hip, knee, foot and ankle.', 'Courtesy: Hoppenfeld S. Physical Examination of the Spine and Extremities (1976), chapter contents: shoulder p. 1, elbow p. 35, hip p. 143, knee p. 171, foot and ankle p. 197.'),
      table('Typical range of motion', ['Joint', 'Motion', 'Value'], [
        ['Shoulder', 'Abduction / adduction', '180\u00b0 / 45\u00b0'],
        ['Shoulder', 'Flexion / extension', '90\u00b0 / 45\u00b0'],
        ['Shoulder', 'Internal / external rotation', '55\u00b0 / 40\u201345\u00b0'],
        ['Elbow', 'Flexion / extension', '135\u00b0+ / 0\u20135\u00b0'],
        ['Forearm', 'Supination / pronation', '90\u00b0 / 90\u00b0'],
        ['Hip', 'Flexion / extension', '120\u00b0 / 30\u00b0'],
        ['Hip', 'Abduction / adduction', '45\u201350\u00b0 / 20\u201330\u00b0'],
        ['Hip', 'Internal / external rotation', '35\u00b0 / 45\u00b0'],
        ['Knee', 'Flexion / extension', '135\u00b0 / 0\u00b0'],
        ['Knee', 'Internal / external rotation', '10\u00b0 / 10\u00b0'],
        ['Ankle', 'Dorsiflexion / plantar flexion', '20\u00b0 / 50\u00b0'],
        ['Foot', 'Subtalar inversion / eversion', '5\u00b0 / 5\u00b0'],
        ['Foot', 'Forefoot adduction / abduction', '20\u00b0 / 10\u00b0'],
        ['Great toe MTP', 'Flexion / extension', '45\u00b0 / 70\u201390\u00b0']
      ], 'Source: Hoppenfeld, range of motion lists at the start of each joint chapter.')
    ], more: [
      table('Wrist and hand', ['Joint', 'Motion', 'Value'], [
        ['Wrist', 'Flexion / extension', '80\u00b0 / 70\u00b0'],
        ['Wrist', 'Ulnar / radial deviation', '30\u00b0 / 20\u00b0'],
        ['Fingers MCP', 'Flexion / extension', '90\u00b0 / 30\u201345\u00b0'],
        ['Fingers', 'Abduction / adduction', '20\u00b0 / 0\u00b0'],
        ['Thumb', 'Palmar abduction / adduction', '70\u00b0 / 0\u00b0']
      ], 'Source: Hoppenfeld, wrist and hand chapter opening list, p. 59.')
    ] },
    { id: 'use', title: 'How to use them', blocks: [
      how(['Start with the other side', 'Measure it the same way.'], ['Measure the injured side', 'Active first, then passive.'], ['Write the arc', 'For example knee 0\u201390\u00b0, with date.'], ['Compare', 'With the other side, and with the book value only when the other side is also abnormal.']),
      link('/tools/rehab-side-difference', 'Side-to-side difference tool', 'Injured against other side')
    ] },
    { id: 'links', title: 'Where this fits', blocks: [
      link('/topic/rehab-assess-guide', 'Muscle power and what to record', 'The rest of the visit record'),
      link('/topic/rehab-orders-guide', 'Rehab orders', 'Write the allowed arc')
    ] }
  ]
});
