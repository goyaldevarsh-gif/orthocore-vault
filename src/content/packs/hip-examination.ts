import { APLEY_FIG as APLEY, HOPPENFELD_EXAM_FIG as HEXAM } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, p, pack, pearl, quickFig, remember, sequence, table, warn } from './kit';

export const hipExamination = pack({
  id: 'hip-examination-guide', title: 'Hip Examination', place: 'hipBasics', updated: '2026-12-23',
  summary: 'A five-minute hip examination in the right order, and what each finding changes before a hip replacement',
  aliases: ['hip exam', 'Trendelenburg test', 'Trendelenburg gait', 'Thomas test', 'fixed flexion deformity', 'true leg length', 'apparent leg length', 'limb length discrepancy', 'LLD', 'internal rotation loss', 'Ober test', 'Galeazzi', 'antalgic gait', 'short leg gait', 'groin pain', 'range of motion hip', 'SOCRATES'],
  badges: ['Hoppenfeld', 'Apley', 'Campbell'],
  basis: 'Hoppenfeld, Physical Examination ch. 6 · Apley 10th ed. ch. 19 · Campbell ch. 3',
  tagline: 'Walk, stand, lie, turn. The hip gives itself away when you rotate it inward.',
  stats: [
    ['1st sign', 'Loss of internal rotation', 'danger', 'It is the earliest and most reliable sign that the trouble is inside the joint. The capsule tightens and the head is no longer round.'],
    ['Groin', 'Where true hip pain sits', 'op', 'It can go to the lateral side, the anterior thigh and the knee. Pain only in the buttock usually comes from the spine.'],
    ['ASIS → ankle', 'True leg length', 'info', 'Two fixed bony points. The tape must start just below the anterior superior iliac spine, with both legs in the same position.'],
    ['Navel → ankle', 'Apparent leg length', 'warn', 'The navel is not fixed to the leg. So this shows tilt of the pelvis and contracture, not bone length.']
  ],
  look: ['Walk: limp, lurch, dip, stiff swing.', 'Stand: scars, wasting, level of the pelvis, Trendelenburg.'],
  act: [
    ['Rotate the hip in every patient with knee pain.', 'The hip can send its pain to the knee. Many knees are X-rayed for a bad hip.'],
    ['Square the pelvis before you measure anything.', 'If the pelvis is tilted, both the length and the movement are wrong.'],
    ['Do the Thomas test with your hand under the back.', 'Only when the lumbar curve is flat do you see the real loss of extension.']
  ],
  flags: [
    ['Fever, night pain, or a hip that cannot be moved at all: infection or fracture until proven otherwise.', 'Arthritis hurts at the end of movement. An infected joint or a fracture hurts with every movement.'],
    ['Leg pain below the knee, numbness or weakness: examine the spine.', 'Spine and hip disease often live together. A hip replacement does not cure sciatica.']
  ],
  numbers: ['Normal: flexion about 120°, extension 30°, abduction 45 to 50°, adduction 20 to 30°.', 'Rotation: internal 35°, external 45°.'],
  key: [
    ['True shortening is in the bone or the joint. Apparent shortening is in the posture.', 'A fixed adducted hip looks short, although the bones are equal. The pelvis is pulled up on that side.'],
    ['A fixed abducted hip looks long.', 'The pelvis drops on that side to bring the legs together.'],
    ['Trendelenburg positive: the pelvis drops on the lifted side.', 'The fault is in the leg that the patient stands on. Remember: the sound side sags.'],
    ['Three parts can fail in a positive test: motor, lever, pivot.', 'Motor: weak muscle or nerve. Lever: short neck or torn tendon. Pivot: pain or a dislocated head.'],
    ['Pain at the end of rotation that copies the patient’s own pain means the hip.', 'Nothing else is moved when you roll the leg.'],
    ['You cannot feel the hip joint.', 'It lies too deep. If touching hurts on the outside, think of the bursa or the abductor tendon.']
  ],
  glance: [
    cards('Read the walk', ['Zap', 'Antalgic', 'Short time on the bad leg. Pain.', 'danger'], ['Activity', 'Lurch', 'Trunk swings over the weak hip.', 'warn'], ['Ruler', 'Short leg', 'The head bobs down on the short side.', 'info'], ['Lock', 'Stiff', 'Leg swings round. No flexion.', 'info']),
    sequence('Order that saves time', 'Walk', 'Stand and Trendelenburg', 'Lie: square the pelvis', 'Leg length', 'Thomas test', 'Rotation and abduction', 'Knee, spine, pulses, nerves'),
    dodont(['Compare both sides', 'Measure with both legs in the same position', 'Write the numbers down'], ['Start with special tests', 'Measure over a tilted pelvis', 'Forget the spine and the knee'])
  ],
  mistakes: [
    ['X-raying the knee for pain that comes from the hip', 'The hip disease is found late.', 'Roll the hip in every patient with thigh or knee pain.'],
    ['Measuring leg length with the pelvis tilted', 'You plan a longer leg that the patient does not need.', 'Square the pelvis. Put the good leg in the same position as the bad one.'],
    ['Taking a lurch for a pain limp', 'Weak abductors are missed and the patient limps after surgery.', 'Do the Trendelenburg test and test abduction against your hand.']
  ],
  from: 'Hoppenfeld ch. 5 and 6, pp. 137–169; Apley ch. 19, pp. 547–549; Campbell ch. 3, p. 202.',
  refs: ['hoppenfeld-exam-hip', 'apley10-ch19', 'campbell-2021-ch3'],
  verify: [
    'Apley page 549 exchanges the definitions of true and apparent leg length in one sentence. We use the standard definition, as in Hoppenfeld: true length is from the anterior superior iliac spine to the ankle.',
    'Apley says that in a Trendelenburg gait the patient lurches to the unaffected side. Hoppenfeld and the mechanics say that the trunk moves over the weak hip. We use the second one.',
    'Hoppenfeld gives hip flexion as 120 degrees in the text and as about 135 degrees in a figure.',
    'The red flags and the order of the examination are common clinical teaching, arranged by us.'
  ],
  parts: [
    { id: 'ask', title: 'Ask first: where, when, what is lost', blocks: [
      p('Ask the patient to point with one finger. A hand in the groin, or a hand that grips around the side of the hip, is the hip. A hand on the buttock is usually the back.'),
      table('Where does it hurt?', ['Place', 'Think of'], [
        ['Groin, front of the thigh', 'Hip joint'],
        ['Lateral side, painful to lie on', 'Bursa or abductor tendon'],
        ['Buttock', 'Lumbar spine, sacroiliac joint'],
        ['Knee only, normal knee', 'Hip'],
        ['Below the knee', 'Nerve root']
      ], 'Campbell ch. 3, p. 202; Apley ch. 19, p. 547.'),
      quickFig('hoppexam-6-69-referred-pain', 'Pain travels. The arrows: trouble in the spine or in the knee can be felt at the hip. The other way is just as common: a bad hip that hurts in the knee.', HEXAM('69', '169')),
      facts(
        ['Ask about shoes, socks and toenails.', 'These need flexion and rotation. They are lost early and tell you how the hip limits daily life.'],
        ['Ask how far the patient walks, and with what aid.', 'You need this before surgery, both for the decision and to show the gain later.'],
        ['Ask about steroids, alcohol, childhood hip trouble and old fractures.', 'These lead you to necrosis, dysplasia, Perthes, slipped epiphysis or post-traumatic arthritis.'],
        ['Ask about earlier surgery and a wound that leaked.', 'Old infection changes the whole plan.']
      )
    ] },
    { id: 'stand', title: 'Walk and stand', blocks: [
      fig('hoppexam-6-56-trendelenburg', 'Trendelenburg test from the posterior view. Left, negative. Right, positive: the pelvis falls on the lifted side.', HEXAM('56', '164')),
      how(
        ['Stand behind the patient', 'Watch the two dimples over the posterior superior iliac spines, or rest your fingers on the anterior ones.', 'You are watching the pelvis, not the foot.'],
        ['Ask: “Stand on your left leg.”', 'You are testing the left hip.', 'The standing side does the work.'],
        ['Look at the lifted side', 'Rises or stays level: normal. Drops: positive.', 'The abductors of the standing leg cannot hold the pelvis.'],
        ['Give it time', 'A tired muscle may fail only after some seconds.', 'Mild weakness shows late.']
      ),
      table('Why is it positive?', ['Part', 'Examples'], [
        ['Motor', 'Weak gluteus medius, superior gluteal nerve palsy, L5 root'],
        ['Lever', 'Short neck, coxa vara, torn abductor tendon'],
        ['Pivot', 'Painful joint, dislocated or subluxed head']
      ], 'Apley ch. 19, Box 19.3; Hoppenfeld ch. 6, p. 164.')
    ] },
    { id: 'length', title: 'Leg length: true and apparent', blocks: [
      p('This is the measurement that patients remember after a hip replacement. Do it well before the operation, and write it down.'),
      fig('hoppexam-6-57-true-length', 'True length. From just below the anterior superior iliac spine to the medial malleolus, on both sides.', HEXAM('57 and 58', '165')),
      fig('hoppexam-6-61-obliquity', 'Apparent length. From the navel to the medial malleolus. Here the tilted pelvis makes one leg look short.', HEXAM('61', '166')),
      ifthen('What did you find?', [
        ['True short', 'Bone or joint is short', 'Worn head, collapsed head, dysplasia, old fracture.'],
        ['True equal, apparent short', 'Fixed adduction or a tilted pelvis', 'The contracture pulls the pelvis up. Releasing it corrects the length.'],
        ['True equal, apparent long', 'Fixed abduction', 'The pelvis drops on that side.'],
        ['Both short', 'Bone loss and contracture together', 'Usual in late arthritis.']
      ], 'Hoppenfeld ch. 6, pp. 165–166; Campbell ch. 3, pp. 202 and 230.'),
      fig('hoppexam-6-59-tibia-femur', 'Is it the thigh or the shin? Bend both knees with the feet together. A, one knee higher: the tibia differs. B, one knee further forward: the femur differs.', HEXAM('59', '165')),
      warn('A stiff scoliosis tilts the pelvis and will stay after surgery. Do not try to correct that tilt with the hip.'),
      pearl('Put blocks under the short foot until the patient feels level. This is the length that the patient feels, and it is worth knowing before you plan.')
    ] },
    { id: 'move', title: 'Move: Thomas, rotation, abduction', blocks: [
      quickFig('hoppexam-6-thomas', 'The Thomas test, step by step. Flex the good hip until the back lies flat. If the other thigh lifts off the table, that angle is the fixed flexion.', HEXAM('30 to 35', '156')),
      table('Normal range', ['Movement', 'Normal', 'Lost in arthritis'], [
        ['Internal rotation', '35°', 'First'],
        ['Abduction', '45–50°', 'Early'],
        ['Extension', '30°', 'Early, hidden by the back'],
        ['External rotation', '45°', 'Late'],
        ['Adduction', '20–30°', 'Late'],
        ['Flexion', '120°', 'Late']
      ], 'Normal values: Hoppenfeld ch. 6. Order of loss: Apley ch. 19 for rotation. The rest is common clinical teaching.'),
      fig('apley-19-22-internal-rotation', 'Internal rotation with the hip bent. The foot goes out, the thigh turns in. This hip turns 40 degrees, which is normal.', APLEY('19.22', '549')),
      fig('hoppexam-6-39-rotation', 'Rotation with the hip straight. Watch the patellae. Left: external, 45 degrees. Right: internal, 35 degrees.', HEXAM('39 and 40', '158')),
      fig('hoppexam-6-36-abduction-adduction', 'Hold the pelvis with one hand. Stop when it starts to move.', HEXAM('36 and 37', '157')),
      facts(
        ['When you bend an arthritic hip, the leg turns outward by itself.', 'The head slides out of the tight spot. It is an early sign.'],
        ['Test rotation in flexion and in extension.', 'It can be free in one and blocked in the other. Walking needs it in extension.'],
        ['Too much internal rotation and little external means a neck turned far forward.', 'You see it in dysplasia. It warns you that the stem will want to go into too much anteversion.']
      )
    ] },
    { id: 'plan', title: 'Power, spine, nerves: before a THR', blocks: [
      fig('hoppexam-6-51-abductor-power', 'Abductor power. The patient lies on the side and lifts the leg. Push down on it.', HEXAM('51', '162')),
      table('Finding and what it changes', ['Finding', 'Change of plan'], [
        ['Weak abductors', 'Warn about a limp. Think of dual mobility'],
        ['Large fixed flexion', 'Plan a release. Look at the spine'],
        ['Stiff lumbar spine', 'Sitting and standing films. Cup target changes'],
        ['Old scar', 'Use it if you can. Think of infection'],
        ['No foot pulses', 'Vascular opinion first'],
        ['Foot weak already', 'Write it down before surgery'],
        ['Hip and knee both bad', 'Usually the hip first']
      ], 'Campbell ch. 3, pp. 202–205 and 262.'),
      facts(
        ['Hip before knee when both are severe.', 'A stiff hip makes a knee replacement hard to do and hard to rehabilitate. The new hip also changes the line of the leg.'],
        ['Check extension and flexion of the ankle and toes before surgery.', 'If the foot is weak after surgery, you must know whether it was weak before.']
      ),
      fig('hoppexam-6-63-ober', 'Ober test. Left: the leg falls, normal. Right: the leg stays up, because the iliotibial band is tight.', HEXAM('64 and 65', '167')),
      remember(['SOUND SIDE SAGS', 'In a positive Trendelenburg test the pelvis drops on the lifted, healthy side.'], ['TRUE = two bones', 'True length runs between two bony points. Apparent length starts at the navel.'], ['ROTATE FIRST', 'Internal rotation is the first movement to go. Test it first.']),
      link('/checklists/hip-exam', 'Hip examination checklist', 'Tick it off in the clinic'),
      link('/topic/preop-evaluation-guide', 'Pre-OT evaluation', 'Is this patient ready?')
    ] }
  ]
});
