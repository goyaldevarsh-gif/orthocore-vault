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
