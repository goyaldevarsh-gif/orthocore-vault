import type { Topic } from '../types';
import { DRAFT } from '../review';

export const spineExam: Topic = {
  id: 'spine-examination',
  dept: 'opd',
  title: 'Spine Examination and Special Tests',
  summary: 'Lumbar flexion (Schober), cervical root tests (Spurling, upper limb tension), nerve root tension signs in the leg, thoracic and instability tests.',
  aliases: ['Schober', 'modified Schober', 'Spurling', 'ULT1', 'Elvey', 'straight leg raise', 'SLR', 'Lasegue', 'Bragard', 'bowstring', 'well leg raise', 'crossed SLR', 'femoral nerve stretch', 'reverse Lasegue', 'flip test', 'Aird test', 'Beevor sign', 'instability catch', 'IVDP', 'disc prolapse', 'sciatica', 'ankylosing spondylitis'],
  tags: ['OPD', 'spine', 'back pain', 'neck pain', 'sciatica', 'examination', 'special tests'],
  order: 8,
  review: {
    ...DRAFT,
    checkpoints: [
      'Methods follow Pandey & Shah, Musculoskeletal Examination 2e, Ch. 10 (Clinical Evaluation of the Spine, from p. 348); consultant to confirm the preferred set.',
      'The red-flag warning is standard teaching, not from the book chapter; consultant to confirm the unit list.'
    ]
  },
  references: ['pandey2022', 'campbell14'],
  related: ['msk-exam-approach', 'neurovascular-assessment', 'spinal-injury', 'hip-examination'],
  sections: [
    {
      id: 'overview',
      kind: 'overview',
      title: 'Overview',
      quick: [
        { t: 'steps', items: [
          { title: 'Look', text: 'Gait and posture, then the spine from behind and the side: shoulder and pelvis levels, scoliosis, kyphosis, lordosis, skin marks, swellings. For scoliosis, Adam forward bend: a deformity that persists on bending forward is structural.' },
          { title: 'Feel', text: 'Spinous processes and paraspinal muscles for tenderness, step, spasm and warmth.' },
          { title: 'Move', text: 'Flexion, extension, lateral flexion and rotation, in the neck and the lumbar spine.' },
          { title: 'Neurology', text: 'Power, sensation and reflexes of the limbs by root level; in the leg, add the tension signs below.' },
          { title: 'Joint above and below', text: 'Examine the hips and sacroiliac joints in back pain, and the shoulder in neck and arm pain.' }
        ] },
        { t: 'warning', text: 'Same-day escalation to the spine or operating team (standard teaching): new bladder or bowel disturbance, numbness around the saddle area, progressive weakness in both legs, or a fresh neurological deficit with back pain. Do not wait for the next clinic.' },
        { t: 'pearl', text: 'A positive nerve tension sign means a nerve root is irritated by something. It is not proof of a disc prolapse; match it with the history and the rest of the examination.' }
      ]
    },
    {
      id: 'motion',
      kind: 'assessment',
      title: 'Lumbar Movement: Schober Test',
      quick: [
        { t: 'steps', items: [
          { title: 'Mark', text: 'Standing erect, mark the midline at the level of the PSIS dimples, then 10 cm above and 5 cm below that mark. The three marks span 15 cm.' },
          { title: 'Bend', text: 'Ask the patient to bend forward as far as possible and measure the distance between the highest and lowest marks again.' },
          { title: 'Read', text: 'Normally the distance increases by 6–9 cm. An increase of less than 5 cm means reduced lumbar flexion, typical of ankylosing spondylitis but also seen in any acutely painful lumbar spine.' }
        ] },
        { t: 'p', text: 'Forward bending can also be recorded as how far the fingertips are from the floor, without bending the knees. Only a mobile thoracolumbar spine and hips allow a free bend. Lumbar extension is about 30° in total; stabilise the pelvis to stop it tilting. Extension is reduced or lost in ankylosing spondylitis. The original Schober method uses only two points, at the PSIS and 10 cm above, with the same reading.' }
      ],
      refs: ['pandey2022']
    },
    {
      id: 'neck',
      kind: 'assessment',
      title: 'Neck and Arm: Cervical Root Tests',
      quick: [
        { t: 'table', head: ['Test', 'Method', 'Reading'], rows: [
          ['Spurling', 'Seated; stand behind, interlock your fingers on the crown of the head. Extend the neck fully, side-flex it to about 30° towards the painful side, and add gentle downward pressure.', 'Pain radiating down the arm in the dermatome of the root is positive: the foramen is narrowed further by the movement.'],
          ['Upper limb tension, ULT1 (median, C5–6)', 'Test the normal side first. Depress the shoulder girdle, abduct the shoulder to 90° with external rotation, extend the elbow, supinate the forearm, extend wrist and fingers, then side-flex the neck away.', 'Reproduction of the arm symptoms suggests root or nerve tension. ULT1 is the one used most often because C5–6 roots are most commonly involved.'],
          ['ULT2A (median, C6–7)', 'Shoulder girdle depressed, shoulder abducted 20° with external rotation, elbow extended, forearm supinated, wrist and fingers extended, neck side-flexed away.', 'As above.'],
          ['ULT2B (radial, C6–7)', 'Same with the shoulder internally rotated, forearm pronated, wrist and fingers flexed.', 'As above.'],
          ['ULT3 (ulnar, C8–T1)', 'Shoulder abducted 90° with external rotation, elbow flexed, forearm pronated, wrist and fingers extended.', 'As above.']
        ] },
        { t: 'warning', text: 'Avoid Spurling if it could worsen an existing neurological deficit.' }
      ],
      refs: ['pandey2022']
    },
    {
      id: 'leg',
      kind: 'assessment',
      title: 'Back and Leg: Nerve Root Tension',
      quick: [
        { t: 'table', head: ['Test', 'Method', 'Reading'], rows: [
          ['Straight leg raise (L4–5, S1–2)', 'Supine, no pillow, no fixed flexion deformity of the knee and a mobile hip. Start with the normal leg, hold the distal tibia, other hand on the knee, raise the straight leg while watching the face. Note the angle where radiating pain starts.', 'Normal: 70–90° with ease. Positive: radiating pain below the knee before about 60°. Back pain only means a local spine problem; tightness at the back of the thigh without radiation means hamstring tightness.'],
          ['Bowstring', 'Once SLR is positive, flex the knee slightly until pain eases, then press gently on the tibial nerve in the middle of the popliteal fossa.', 'Reproduced radicular pain confirms root irritation.'],
          ['Lasègue (Bragard)', 'Raise until radiating pain, lower until it just goes, then gently dorsiflex the ankle.', 'Pain returns along the back of the thigh, leg or foot: positive.'],
          ['Well-leg raise (crossed SLR)', 'Raise only the normal leg.', 'Pain in the affected leg is positive. Highest specificity for disc prolapse, described as pathognomonic for an axillary (medial) lumbar disc prolapse.'],
          ['Femoral nerve stretch (L2–4)', 'Prone, hold the ankle, flex the knee, then gradually extend the hip with the other hand steadying the pelvis.', 'Pain or tingling in front of the thigh is positive. Pain down the front of the thigh points to upper lumbar roots; pain down the back of thigh, leg and foot to lower lumbar and sacral roots.'],
          ['Beevor sign (thoracic root, T7–12)', 'Supine, hands crossed on chest, hips and knees at 45°; sit up without using the hands and watch the umbilicus.', 'It should stay central. If it moves to one side or up, the lower rectus is weak: lower thoracic cord or root problem.']
        ] },
        { t: 'p', text: 'SLR, bowstring and Lasègue are sensitive but not specific; the well-leg raise is the most specific.' }
      ],
      refs: ['pandey2022']
    },
    {
      id: 'other',
      kind: 'assessment',
      title: 'Non-organic Signs and Instability',
      quick: [
        { t: 'table', head: ['Question', 'Test', 'Method and reading'], rows: [
          ['Does the complaint match the signs?', 'Flip test', 'Ask the patient to sit up with the legs straight "so you can examine the back". A patient with a truly positive SLR cannot, and leans back on the hands or bends the hips and knees. Sitting upright without trouble is a non-organic sign.'],
          ['Does the complaint match the signs?', 'Aird test', 'Sitting with legs hanging, lift the leg until the knee is fully straight, as in a 90° SLR. No wincing suggests no organic cause for the leg pain.'],
          ['Lumbar instability', 'Instability catch sign', 'Bend forward as far as possible, then return upright. Positive if the patient cannot return smoothly and has pain, spasm or a catch.'],
          ['Lumbar instability', 'Painful catch sign', 'Lying, lift both straight legs, then lower slowly. Positive if they drop suddenly because of back pain.'],
          ['Lumbar instability', 'Sit-to-stand test', 'Pain on sitting down that eases on standing is positive; results vary with the time of day and seat.']
        ] },
        { t: 'warning', text: 'Non-organic signs mean the signs and symptoms do not match. They never mean there is no problem: examine again and investigate as needed.' }
      ],
      refs: ['pandey2022']
    },
    {
      id: 'practice',
      kind: 'detail',
      title: 'Test Yourself',
      detailed: [
        { t: 'quiz', items: [
          {
            q: 'On modified Schober, how much should the 15 cm span increase on forward bending in a normal person?',
            options: ['1–2 cm', '3–4 cm', '6–9 cm', '12–15 cm'],
            answer: 2,
            explain: 'A rise of less than 5 cm means reduced lumbar flexion.'
          },
          {
            q: 'Which leg tension test has the highest specificity for lumbar disc prolapse?',
            options: ['Straight leg raise', 'Bowstring', 'Lasègue', 'Well-leg (crossed) raise'],
            answer: 3,
            explain: 'The other three are sensitive but only show root irritation from any cause.'
          },
          {
            q: 'Which root level does the femoral nerve stretch test examine?',
            options: ['L2–4', 'L4–S2', 'S2–4', 'T7–12'],
            answer: 0,
            explain: 'Pain in front of the thigh with the prone hip extension points to upper lumbar roots.'
          }
        ] }
      ]
    },
    {
      id: 'takeaways',
      kind: 'takeaways',
      title: 'Key Takeaways',
      quick: [
        { t: 'list', items: [
          'Look, feel, move, neurology; hips and SI joints for back pain.',
          'Schober: the 15 cm span should grow by 6–9 cm; under 5 cm is reduced flexion.',
          'Neck: Spurling and ULT1. Leg: SLR, bowstring, Lasègue, well-leg raise; femoral stretch for L2–4.',
          'Bladder or bowel change, saddle numbness or worsening weakness needs same-day escalation.'
        ] }
      ]
    }
  ]
};
