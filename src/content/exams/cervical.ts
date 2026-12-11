import type { ExamGuide } from './types';

const HOP = (figs: string, page: string) => `Courtesy: Hoppenfeld S. Physical Examination of the Spine and Extremities (Appleton-Century-Crofts, 1976), ${figs}, p. ${page}.`;

export const cervicalExam: ExamGuide = {
  id: 'cervical-examination',
  title: 'Cervical Spine Examination',
  topic: 'cervical-myelopathy',
  alsoTopics: ['cervical-spine-injury'],
  summary: 'Look, feel, move, then Spurling, distraction, nerve root level and signs of cord compression',
  aliases: ['neck exam', 'neck examination', 'cervical exam', 'cervical radiculopathy', 'spurling', 'distraction test', 'compression test', 'valsalva', 'adson', 'hoffmann', 'lhermitte', 'finger escape', 'root level', 'neck range of motion', 'thoracic outlet'],
  updated: '2026-12-11',
  order: [
    'Ask about pain in the neck and arm, numbness, clumsy hands, trouble walking and bladder or bowel change. After an injury, treat the neck as unstable until cleared.',
    'Look at the neck and posture. Note wasting, torticollis and a stiff, guarded neck.',
    'Feel the bony points and the muscles at the front and back of the neck.',
    'Move the neck actively: bend forwards and backwards, turn, and tilt to each side. Do not force the neck if the spine may be unstable.',
    'Special tests: Spurling, distraction, compression, Valsalva.',
    'Examine both arms: reflexes, power and feeling by nerve root level. Then check for signs of cord compression.',
    'Examine the shoulder, and in the legs check reflexes, tone and plantar response.'
  ],
  flags: [
    'Neck pain after a fall or crash: do not move the neck. Follow the neck injury pathway first. See Cervical Spine Injury.',
    'Clumsy hands, trouble with buttons, an unsteady walk or stiff legs: cord compression (myelopathy). See Cervical Myelopathy.',
    'Weakness getting worse, or bladder and bowel change: urgent imaging and referral.',
    'Fever with neck pain, or a history of cancer or weight loss: think of infection or a tumour.'
  ],
  tests: [
    {
      id: 'c-look-feel-move', name: 'Look, feel and move', alias: ['inspection', 'palpation', 'range of motion', 'neck movements'], group: 'Look',
      quick: {
        finding: 'Wasting, a tilted or guarded neck, tender spots, or loss of movement and a jerky arc.',
        meaning: 'A smooth full arc is normal. Painful, stiff or jerky movement points to muscle spasm, a joint problem or an injury.',
        next: 'Go on to Spurling and the arm examination. Image first if there was an injury.'
      },
      position: 'Patient sitting or standing with the neck and shoulders exposed. Examiner in front, then behind.',
      steps: [
        'Look at the neck from the front, side and back. Note posture, any tilt of the head, wasting of the neck or shoulder muscles, and scars.',
        'Feel the muscles and bony points at the back of the neck, and the soft tissues at the front. Compare both sides. Feel for tenderness at the base of the skull and along the nerves in that area.',
        'Flexion and extension: ask the patient to nod forwards and touch the chin to the chest, then look up at the ceiling.',
        'Rotation: ask the patient to turn the head to each side. The chin should come almost in line with the shoulder.',
        'Lateral bending: ask the patient to tilt the ear towards the shoulder, without lifting the shoulder. Normal is about 45° to each side.',
        'Watch whether the arc of movement is smooth or stops and starts. Do not move the neck passively if the spine could be unstable.'
      ],
      positive: 'Loss of range, a jerky or painful arc, or a fixed head tilt.',
      normal: 'Chin to chest, eyes to the ceiling, chin nearly in line with each shoulder, ear about 45° towards each shoulder.',
      means: [
        'About half of neck flexion and extension takes place between the skull and the first vertebra. About half of rotation takes place between the first and second vertebrae.',
        'Loss of one movement only can come from a problem at one level, for example a block between vertebrae.',
        'A jerky arc after a car accident can be soft tissue injury around the neck.',
        'A limited movement may also come from enlarged lymph nodes or torticollis.'
      ],
      next: ['Continue with Spurling, distraction and compression.', 'Image the neck if movement is lost after an injury, or if there are signs of cord compression.'],
      pitfalls: ['Do not move the neck of a patient with a possible unstable injury.', 'Watch for the patient lifting a shoulder to cheat the side bend.'],
      figures: [{ src: 'figures/exam-cervical-rom.webp', caption: 'Normal neck movement. Flexion and extension (Fig. 24), rotation (Fig. 25), lateral bending (Fig. 26).', credit: HOP('Figs. 24–26', '115') }],
      figneed: [{ what: 'Inspection and palpation of the neck', suggest: 'Hoppenfeld 1976, cervical chapter, palpation figures (pp. 110–114), not yet cropped' }],
      ref: 'hoppenfeld-1976'
    },
    {
      id: 'c-spurling', name: 'Spurling test', alias: ['foraminal compression', 'Spurling’s test', 'neck compression with side bend'], group: 'Special tests',
      quick: {
        finding: 'Arm pain or tingling on the same side when the neck is turned, tilted and pressed down on.',
        meaning: 'Pressure on a nerve root in the neck, often from a disc or bony spur.',
        next: 'Check the level by reflexes, power and feeling. MRI if weakness, or pain that does not settle.'
      },
      position: 'Patient sitting. Examiner stands behind.',
      steps: [
        'Ask the patient to turn the head to the painful side, lift the chin a little and tilt the head towards that side.',
        'Press straight down on the top of the head.',
        'Ask whether the arm pain or tingling is brought on. Stop if it is.',
        'Ask where the symptom goes, because the area tells you which root is affected.'
      ],
      positive: 'Pain or tingling in the arm on the same side.',
      normal: 'Neck pain at most, no arm symptoms.',
      means: [
        'Narrowing of the exit hole of a nerve root, for example from a disc prolapse.',
        'The area of pain or tingling follows the dermatome of that root (see the root level table).'
      ],
      next: ['Match the arm symptoms with reflexes and power to name the level.', 'MRI if there is weakness, or if pain continues despite treatment.'],
      pitfalls: [
        'Do not press hard. Stop at the first arm symptom.',
        'Do not do this test after an injury before the neck is cleared.',
        'Neck pain alone is not a positive test. The arm must be involved.'
      ],
      figneed: [{ what: 'Spurling test', suggest: 'Apley 10e ch. 17 describes the test without a clear drawing in our copy. Not sourced.' }],
      ref: 'apley10-ch17'
    },
    {
      id: 'c-distraction', name: 'Distraction and compression tests', alias: ['neck distraction', 'neck traction test', 'axial compression', 'compression test'], group: 'Special tests',
      quick: {
        finding: 'Distraction (lifting the head) eases the pain. Compression (pressing on the head) makes it worse.',
        meaning: 'Pain from narrowing of the nerve exit hole or the small joints. Where it spreads tells you the level.',
        next: 'Check the root level. Neck traction may help symptoms.'
      },
      position: 'Distraction: patient sitting or lying. Compression: sitting or lying.',
      steps: [
        'Distraction: place one open palm under the chin and the other hand at the back of the head.',
        'Slowly lift the head, taking its weight off the neck. Ask whether the pain eases.',
        'Compression: press down on the top of the head with the patient sitting or lying.',
        'Ask whether neck or arm pain is increased. If it is, note exactly where it goes and whether it follows a dermatome.'
      ],
      positive: 'Distraction: pain relieved. Compression: pain in the neck or arm made worse.',
      normal: 'No change with either test.',
      means: [
        'Relief on distraction suggests that the pain comes from narrowing of the exit hole of a nerve root, or from the joint capsules.',
        'Pain on compression can come from a narrowed exit hole, pressure on the small joints, or muscle spasm. It may reproduce the arm pain and help find the level.'
      ],
      next: ['Use the root level table to name the root.', 'If distraction relieves pain, traction is a reasonable thing to consider in treatment, but this is a teaching point, not a graded recommendation.'],
      pitfalls: ['Lift gently. Do not do either test if the neck may be unstable.'],
      figures: [{ src: 'figures/exam-cervical-distraction-compression.webp', caption: 'Distraction test (left) and compression test (right).', credit: HOP('Figs. 38 and 39', '126') }],
      ref: 'hoppenfeld-1976'
    },
    {
      id: 'c-valsalva', name: 'Valsalva test', alias: ['Valsalva manoeuvre', 'Valsalva maneuver'], group: 'Special tests',
      quick: {
        finding: 'Neck or arm pain when the patient bears down against a closed throat.',
        meaning: 'Something inside the spinal canal, such as a disc or a tumour, raises the pressure on the nerve.',
        next: 'Match with root level. Image if pain is severe or weakness is present.'
      },
      position: 'Patient sitting.',
      steps: [
        'Ask the patient to take a breath and hold it.',
        'Ask the patient to bear down as if passing a bowel motion.',
        'Ask whether this brings on or increases pain, and where the pain is.'
      ],
      positive: 'Increase in neck pain, or pain in the arm that follows a dermatome.',
      normal: 'No new pain.',
      means: [
        'Bearing down raises the pressure around the spinal cord. A space-occupying lesion in the canal, such as a herniated disc or a tumour, can then cause pain.',
        'The pain may follow the dermatome of the affected level.'
      ],
      next: ['Image the neck if the test is positive and other signs agree.'],
      pitfalls: ['This is a subjective test and depends on the patient describing the pain accurately.'],
      figures: [{ src: 'figures/exam-cervical-valsalva.webp', caption: 'Valsalva test. Pain may be felt in the neck and down the arm.', credit: HOP('Fig. 40', '126') }],
      ref: 'hoppenfeld-1976'
    },
    {
      id: 'c-root-level', name: 'Nerve root level: reflexes, power, feeling', alias: ['dermatomes', 'myotomes', 'C5 C6 C7 C8', 'upper limb neurology', 'biceps reflex', 'triceps reflex'], group: 'Nerves and power',
      quick: {
        finding: 'A lost reflex, a weak muscle group, or numbness in one area.',
        meaning: 'Names the nerve root that is pressed, and therefore the disc level.',
        next: 'MRI if the deficit is clear, or if it is getting worse.'
      },
      position: 'Patient sitting with both arms exposed. Compare left with right.',
      steps: [
        'Test the reflexes: biceps (C5), brachioradialis (C6), triceps (C7).',
        'Test power: shoulder abduction and elbow flexion (C5), wrist extension (C6), wrist flexion, finger extension and elbow extension (C7), finger flexion (C8), spreading the fingers using the hand muscles (C8 and T1).',
        'Test feeling: lateral arm (C5), lateral forearm (C6), middle finger (C7), medial forearm (C8), medial arm (T1).',
        'Compare with the other side and write down the pattern.'
      ],
      positive: 'A reflex reduced or lost, or muscle weakness or numbness following one root.',
      normal: 'Equal reflexes, power and feeling on both sides.',
      means: [
        'A disc between C4 and C5 presses on the C5 root, C5–C6 on C6, C6–C7 on C7, C7–T1 on C8, and T1–T2 on T1.',
        'Finger flexion and hand intrinsic weakness (C8 and T1) can also come from a nerve problem further out, such as the ulnar nerve.'
      ],
      next: ['Compare the pattern with the arm symptoms from Spurling.', 'MRI if there is a clear deficit, or if weakness is getting worse.'],
      pitfalls: ['The same weakness or numbness can come from a nerve further down the arm. If the pattern does not fit a root, test the individual nerves (radial, ulnar, median, axillary, musculocutaneous).'],
      figures: [{ src: 'figures/exam-cervical-levels.webp', caption: 'Table 1. Neurology of the upper limb by disc level and root.', credit: HOP('Table 1', '125') }],
      ref: 'hoppenfeld-1976'
    },
    {
      id: 'c-myelopathy', name: 'Signs of cord compression (myelopathy)', alias: ['Hoffmann sign', 'finger escape sign', 'finger fatigue test', 'Lhermitte sign', 'Trömner sign', 'upper motor neuron signs'], group: 'Nerves and power',
      quick: {
        finding: 'Clumsy hands, positive Hoffmann or Trömner sign, brisk reflexes, finger escape, electric shock down the spine on bending the neck.',
        meaning: 'Pressure on the spinal cord itself, not just a nerve root.',
        next: 'Urgent MRI and spinal referral. See Cervical Myelopathy.'
      },
      position: 'Patient sitting. Test the hands, then the legs.',
      steps: [
        'Ask about clumsy hands, trouble with buttons or handwriting, and an unsteady, stiff walk.',
        'Look at the hands for wasting.',
        'Finger escape sign: ask the patient to hold the fingers out straight and together. Note if the little finger drifts out.',
        'Finger fatigue test: ask the patient to open and close the fist quickly. Slow or fewer than expected repeats is positive.',
        'Hoffmann sign and Trömner sign: flick the nail of the middle finger (or the fingertip) and watch for the thumb and index finger to flex.',
        'Lhermitte sign: ask about an electric shock down the spine or limbs when the neck is bent forwards.',
        'Test reflexes in the arms and the legs. Brisk reflexes, spasticity and an upgoing plantar response (Babinski) point to the cord.'
      ],
      positive: 'Any of these signs, especially several together.',
      normal: 'Normal hand use and none of these signs.',
      means: [
        'These are upper motor neuron signs. They suggest that the cord is compressed, for example by a bulging disc, osteophytes or a narrow canal.',
        'Hand clumsiness and an unsteady walk are early features.'
      ],
      next: ['Urgent MRI of the cervical spine and a spinal surgeon opinion.', 'See the Cervical Myelopathy topic for classification and treatment.'],
      pitfalls: [
        'Early myelopathy is often missed. Ask about the hands and the walk in every neck patient.',
        'These signs can also appear in other cord conditions. Do not assume the neck is the only cause.'
      ],
      figneed: [{ what: 'Hoffmann sign, finger escape and finger fatigue test', suggest: 'Apley 10e ch. 17 describes these in text. No clear figure found in our copy.' }],
      ref: 'apley10-ch17'
    },
    {
      id: 'c-adson', name: 'Adson test (thoracic outlet)', alias: ['Adson’s test', 'subclavian artery compression', 'cervical rib', 'scalene'], group: 'Special tests',
      quick: {
        finding: 'The wrist pulse gets weaker or disappears when the arm is raised and turned out and the patient turns the head towards it.',
        meaning: 'The subclavian artery is pinched, for example by a cervical rib or tight scalene muscles.',
        next: 'X-ray for a cervical rib. Refer if symptoms are clear.'
      },
      position: 'Patient sitting. Examiner stands in front and holds the wrist.',
      steps: [
        'Feel the radial pulse at the wrist and keep your finger on it.',
        'Abduct, extend and externally rotate the patient’s arm.',
        'Ask the patient to take a deep breath and turn the head towards the arm being tested.',
        'Feel for a marked weakening or loss of the pulse.'
      ],
      positive: 'Marked weakening or loss of the radial pulse.',
      normal: 'The pulse stays the same.',
      means: [
        'The subclavian artery is compressed where it passes between the scalene muscles, or by an extra cervical rib.'
      ],
      next: ['X-ray of the neck and upper chest to look for a cervical rib.', 'Refer if the symptoms and the test agree.'],
      pitfalls: ['Pulse changes can be seen in people without symptoms. Do not act on this test alone. Use it together with the history and arm symptoms.'],
      figures: [{ src: 'figures/exam-cervical-adson.webp', caption: 'Adson test. Fig. 42: pulse at rest. Fig. 43: arm raised, head turned, pulse lost if the artery is compressed.', credit: HOP('Figs. 42 and 43', '127') }],
      ref: 'hoppenfeld-1976'
    }
  ],
  together: [
    { finding: 'Arm pain on Spurling, a reflex or power change at one root, relief on distraction', points: 'Cervical root compression (radiculopathy), often a disc or spur', next: 'Most settle with time and simple treatment. MRI if weak or persistent.' },
    { finding: 'Clumsy hands, positive Hoffmann, brisk reflexes, unsteady walk', points: 'Cervical myelopathy', next: 'Urgent MRI and spinal referral. See Cervical Myelopathy.' },
    { finding: 'Neck pain after an injury, painful or jerky movement', points: 'Soft tissue injury, or a bony injury until proved otherwise', next: 'Follow the neck injury pathway. See Cervical Spine Injury.' },
    { finding: 'Weakening of the pulse on the Adson test with arm symptoms', points: 'Thoracic outlet compression', next: 'X-ray for cervical rib. Refer.' },
    { finding: 'Arm symptoms that do not match a root', points: 'Nerve further down (carpal tunnel, ulnar nerve) or shoulder', next: 'Test the individual nerves. Examine the shoulder.' }
  ],
  refs: ['hoppenfeld-1976', 'apley10-ch17'],
  verify: [
    'Look, feel, move, distraction, compression, Valsalva, Adson, the root level table and the figures are from Hoppenfeld 1976 (cervical chapter). Spurling and the myelopathy signs are from Apley 10e ch. 17, from text only.',
    'Hoppenfeld lists the root level by disc space and gives the biceps reflex for both C5 and C6. Please check this against your teaching.',
    'No sensitivity or specificity is quoted for the neck tests, because none was found in our books.',
    'The next-step advice is standard first-step guidance written for this guide, not quoted from a named guideline.',
    'No AAOS, NASS or other guideline on the clinical examination of the neck was opened.'
  ],
  gaps: [
    'Spurling test figure (no clear drawing in Apley 10e in our copy).',
    'Hoffmann sign, finger escape sign, finger fatigue test and Lhermitte sign figures.',
    'Palpation and inspection figures (Hoppenfeld pp. 110–114, not cropped).',
    'Swallowing test (Hoppenfeld Fig. 41) was not included.'
  ]
};
