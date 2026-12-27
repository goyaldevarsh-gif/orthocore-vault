import { CAMPBELL_HIP_FIG as CAMPBELL } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, otTips, p, pack, pearl, quickFig, remember, sequence, table, warn } from './kit';

export const thrOffset = pack({
  id: 'thr-offset-length-guide', title: 'Offset, Leg Length and Hip Centre', place: 'hipSurgery', updated: '2026-12-23',
  summary: 'Three numbers that decide the limp, the length and the stability. How to plan them, measure them in theatre with a pin, and fix them at the trial',
  aliases: ['offset', 'femoral offset', 'leg length', 'leg length discrepancy', 'LLD', 'limb length', 'limb lengthening after THR', 'centre of rotation', 'hip centre', 'high offset stem', 'lateralised liner', 'shuck test', 'Ranawat pin', 'neck length', 'neck cut', 'head size plus', 'skirted head', 'sciatic nerve lengthening', 'shoe lift'],
  badges: ['Campbell', 'Ranawat', 'Apley'],
  basis: 'Campbell ch. 3, pp. 179–186, 208–217 and 257–259 · Ranawat’s pin method as described in Campbell',
  tagline: 'Neck length changes both length and offset. A high-offset stem changes offset alone. Know which one you need.',
  stats: [
    ['Under 1 cm', 'Length difference is usually tolerated', 'ok', 'Aim for equal, but do not trade stability for the last millimetres.'],
    ['1.9 mm', 'Average difference with Ranawat’s pin', 'op', 'A fixed pin in the pelvis and a mark on the trochanter. No patient in that series needed a shoe raise.'],
    ['2–4 mm', 'Normal play when you pull the leg', 'info', 'The shuck test in extension. More means loose. It is a hint, not a measurement.'],
    ['30%', 'Feel that the legs are unequal', 'warn', 'Only about one third of them had it on the X-ray. The rest feel a tilted pelvis or a tight muscle.']
  ],
  look: ['Before: both legs with a tape and blocks, and the film.', 'In theatre: tip of the trochanter level with the centre of the head.'],
  act: [
    ['Set your length mark before you dislocate.', 'Afterwards the reference is gone.'],
    ['Measure again with the leg in exactly the same position.', 'A little abduction changes the distance by many millimetres.'],
    ['Loose but long enough? Take more offset, not more neck.', 'More neck makes the leg longer. More offset tightens the abductors without it.']
  ],
  flags: [
    ['Long leg planned: check the sciatic nerve after reduction.', 'Bend the hip with the knee straight and feel it. If it is like a string, shorten.'],
    ['You need a very long neck to make it stable: stop and look at the cup.', 'A badly placed cup is often “treated” with a long neck. Then the hip is long and still unstable.']
  ],
  numbers: ['Order of goals (Campbell): pain relief, stability, movement, equal length.'],
  key: [
    ['Offset: how far the shaft stands from the centre of the head.', 'It is the lever of the abductors. Less offset means limp, more load and a hip that is less stable.'],
    ['Three ways to get the leg too long.', 'Neck cut too high, neck too long, cup too low.'],
    ['Hip centre belongs inside and low.', 'Inside makes the body lever short. Low keeps the length and the abductor tension.'],
    ['A cup moved inward loses offset. Give it back on the stem.', 'Total offset is cup plus stem.'],
    ['Skirted head: the last choice.', 'The collar on the neck hits the rim early.'],
    ['Tell the patient before, not after.', 'A small difference that was explained is a detail. One that was not is a complaint.']
  ],
  glance: [
    cards('What does this change?', ['Ruler', 'Longer neck', 'Length up and offset up', 'warn'], ['ArrowLeftRight', 'High-offset stem', 'Offset up, length same', 'ok'], ['ArrowUp', 'Higher neck cut', 'Length up', 'warn'], ['CircleDot', 'Lateral liner', 'Offset up, cup side', 'info']),
    sequence('Length without surprise', 'Plan on the film', 'Pin and mark', 'Cut at the planned level', 'Trial', 'Same position, measure', 'Adjust', 'Close'),
    dodont(['Use two methods, not one', 'Compare with the other knee', 'Correct offset with offset'], ['Trust the shuck test alone', 'Lengthen to hide a bad cup', 'Promise equal legs'])
  ],
  mistakes: [
    ['Making a loose hip stable with a longer neck every time', 'Long leg, back pain, unhappy patient.', 'Check the cup and the capsule. Then take a high-offset stem.'],
    ['Measuring with the leg in another position', 'You believe you have added 1 cm, and it is not true.', 'Fix the position: same bend, same abduction, same rotation, both times.'],
    ['Equalising a leg that only looks short', 'It is too long as soon as the contracture is gone.', 'Measure the true length before surgery. Look at the pelvis and the spine.']
  ],
  from: 'Campbell ch. 3, pp. 179–186, 208, 213–217 and 254–259.',
  refs: ['campbell-2021-ch3', 'apley10-ch19', 'lld-survey-2025'],
  verify: [
    'Ranawat’s pin method and its 1.9 mm result were read in Campbell. The time to wait before a shoe raise is not fixed anywhere: the 2024 survey says there is no agreed rule.',
    'How much lengthening a nerve bears is debated. Campbell lists peroneal palsy after 1.9 to 3.7 cm and complete sciatic palsy after 4 to 5.1 cm. There is no safe number.',
    'The change table (what each move does) is our summary of Campbell pp. 184–186.'
  ],
  parts: [
    { id: 'what', title: 'Three numbers', blocks: [
      p('Imagine a gate. The hinge is the hip centre. The width of the gate is the offset. The height is the leg length. If the hinge moves, both others change.'),
      quickFig('camp-hip-3-6-stem-features', 'Offset, vertical height and neck length on a stem.', CAMPBELL('3.6', '184')),
      table('Too much, too little', ['Number', 'Too little', 'Too much'], [
        ['Offset', 'Limp, impingement, dislocation, more load', 'Pain at the side, stress on the stem'],
        ['Length', 'Loose, dislocates, limp', 'Back pain, tilted pelvis, nerve stretch'],
        ['Hip centre', 'Too high or lateral: weak abductors', 'Too deep: neck hits, loss of offset']
      ], 'Campbell ch. 3, pp. 179–186 and 257–259.'),
      fig('camp-hip-3-9-offset', 'Two ways to more offset. A, a flatter neck angle: the head also goes down. B, the neck starts further in: height stays.', CAMPBELL('3.9', '185')),
      fig('camp-hip-3-7-modular-heads', 'Heads of different neck length. Each step adds a little length and a little offset.', CAMPBELL('3.7', '185')),
      link('/topic/hip-biomechanics-guide', 'Hip biomechanics', 'Why offset matters')
    ] },
    { id: 'measure', title: 'Measure in theatre: pin and mark', blocks: [
      how(
        ['Before you prep', 'Feel both knees and heels in the final position. Remember the difference.', 'This is your quick check at the end.'],
        ['Before you dislocate: pin in the pelvis', 'Ranawat: pin below the socket, in the groove at its lower edge. Others: pin in the ilium above.', 'The pelvis does not change during the operation. The femur does.'],
        ['Mark on the trochanter', 'Cautery or a stitch, straight below the pin.', 'The second point must be on the femur.'],
        ['Write down distance and offset', 'And the position of the leg.', 'Same position again later, or the number is worthless.'],
        ['Cut the neck at the planned height', 'Measured from the top of the lesser trochanter.', 'The most common cause of a long leg is a neck that was cut too high.'],
        ['Trial, reduce, measure again', 'Compare with the plan.', 'Now a change costs nothing.']
      ),
      fig('camp-hip-3-110-ranawat-pin', 'Ranawat’s pin sits under the socket and marks the trochanter before dislocation.', CAMPBELL('3.110', '258')),
      fig('camp-hip-3-44-leg-length', 'A device with a pin and a sliding scale. It reads length and offset.', CAMPBELL('3.44', '208')),
      facts(
        ['Plan plus measurement is the best pair.', 'Together they came within 5 mm of the plan in 92% of hips. Only 2.5% were lengthened by more than 6 mm in another series.'],
        ['Tape measurement on the ward is rough.', 'It agreed with the film to within 1 cm in only half of the patients.']
      )
    ], more: [
      otTips('Campbell ch. 3, pp. 208–217 and 257–259. The third tip is ours.',
        ['Trochanter tip and head centre', 'On the trial they should have the same relation as on your plan.'],
        ['Supine patient', 'Compare the medial malleoli directly. This is an advantage of the anterior approach.'],
        ['Pin in the way?', 'Leave the hole and put the pin back for each measurement.'],
        ['Both hips are bad', 'Make the first one stable and good. Match the second one to it.'])
    ] },
    { id: 'fix', title: 'Fix it at the trial', blocks: [
      ifthen('Length and tension at the trial', [
        ['Length right, hip loose', 'High-offset stem, or lateral liner', 'Tension without length.'],
        ['Short and loose', 'Longer neck', 'Both are corrected by one move.'],
        ['Long and tight', 'Shorter neck, or seat the broach deeper and cut again', 'If only the neck gets shorter, offset is lost too. Cutting deeper keeps it.'],
        ['Long and loose', 'Look at the cup and the offset', 'More neck would only add length.'],
        ['Hip does not straighten', 'Release the anterior capsule, or a shorter neck', 'Old flexion contracture.'],
        ['Cannot reduce', 'Tight capsule in front? Then a shorter neck', 'Force breaks the femur.']
      ], 'Campbell ch. 3, pp. 216–218 and 258–259.'),
      fig('camp-hip-3-56-trial', 'Trial neck and head sit on the broach. Change it as often as you like.', CAMPBELL('3.56', '217')),
      fig('camp-hip-3-108', 'This leg is 1 cm too long. The head sits right, but an oversized cup moved the centre down.', CAMPBELL('3.108', '257')),
      pearl('High-offset stem: order it before the operation in every patient with a varus neck. You will need it.')
    ] },
    { id: 'long', title: 'Patient says: my leg is long', blocks: [
      p('First believe the patient. Then find out which kind it is.'),
      table('Two kinds', ['', 'True', 'Feels long'], [
        ['Tape from the anterior superior iliac spine', 'Different', 'Equal'],
        ['Pelvis', 'Level on a block', 'Tilted, tight muscles or a stiff spine'],
        ['What to do', 'Shoe raise. Revision only for severe trouble', 'Stretching, time. Most settle']
      ], 'Campbell ch. 3, pp. 257–259. Stimolo 2024 for the last row.'),
      warn('Leg only feels long? Stretch first. Campbell: a tilt from tight soft tissue usually answers to physiotherapy with stretching. In a survey of surgeons, 73% also chose exercises, not a shoe raise, for a 10 mm difference at one month (Stimolo 2024).'),
      facts(
        ['A short stiff spine shows up as a long leg.', 'If the pelvis cannot come level, a correct leg feels wrong.'],
        ['Too long with nerve signs is urgent.', 'Bend the knee, take the tension off, and plan the next step the same day.']
      ),
      remember(['OFFSET for tension, NECK for length', 'Do not mix them up at the trial.'], ['PIN before POP', 'Mark before you dislocate.'], ['SAME POSITION', 'Same bend, same abduction, same rotation.']),
      link('/tools/hip-offset-lld', 'Offset and leg length calculator'),
      link('/topic/templating-guide', 'Templating', 'Set the target before the operation')
    ] }
  ]
});
