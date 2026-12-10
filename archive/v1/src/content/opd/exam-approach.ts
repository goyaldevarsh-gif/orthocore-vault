import type { Topic } from '../types';
import { DRAFT } from '../review';

export const examApproach: Topic = {
  id: 'msk-exam-approach',
  dept: 'opd',
  title: 'Musculoskeletal Examination: The Approach',
  summary: 'One routine for every joint: introduce, expose, look, feel, move, special tests, neurovascular status, and the joint above and below.',
  aliases: ['look feel move', 'clinical examination', 'GALS', 'OPD examination', 'history taking orthopaedics', 'examination routine', 'range of motion', 'special tests'],
  tags: ['OPD', 'examination', 'history', 'approach'],
  order: 1,
  review: {
    ...DRAFT,
    checkpoints: ['Examination routine is standard teaching; consultant to confirm the unit\'s preferred order and special-test set.']
  },
  references: ['rockwood10', 'campbell14'],
  related: ['knee-examination', 'shoulder-examination', 'neurovascular-assessment'],
  sections: [
    {
      id: 'overview',
      kind: 'overview',
      title: 'Overview',
      quick: [
        { t: 'steps', title: 'The routine, every time', items: [
          { title: 'Introduce and consent', text: 'Name, purpose, chaperone where appropriate, wash hands.' },
          { title: 'History first', text: 'Presenting complaint, onset, mechanism, pain (site, character, night pain), swelling, locking, giving way, function, previous injury or surgery, drugs, allergies.' },
          { title: 'Expose and position', text: 'Expose both sides so you can compare; keep the patient comfortable and covered.' },
          { title: 'Look', text: 'Skin, scars, swelling, deformity, wasting, posture, gait.' },
          { title: 'Feel', text: 'Warmth, tenderness along the joint line and bone, effusion, masses. Watch the patient\'s face.' },
          { title: 'Move', text: 'Active first, then passive; range of motion against the normal side; note pain, crepitus, end-feel.' },
          { title: 'Special tests', text: 'Chosen from the working diagnosis; each has a purpose, a position and an interpretation.' },
          { title: 'Neurovascular status', text: 'Power, sensation, reflexes and pulses distal to the joint.' },
          { title: 'Joint above and below', text: 'Check the spine for the shoulder, hip for the knee, and so on.' }
        ] },
        { t: 'pearl', text: 'Compare with the other side, every time. Normal differs from person to person; the opposite limb is the best control.' },
        { t: 'redflag', title: 'Do not miss', items: [
          'Hot, swollen, painful joint with fever or inability to move: septic arthritis until proven otherwise',
          'Night pain, weight loss, or a mass: tumour or infection',
          'Progressive weakness or sphincter change: spinal cord or cauda equina',
          'Pulseless or cold limb: vascular emergency'
        ] }
      ]
    },
    {
      id: 'concept',
      kind: 'concepts',
      title: 'Understand the Concept',
      detailed: [
        { t: 'concept', c: {
          understand: 'Examination tests a hypothesis. History gives you the likely diagnoses; the examination confirms or removes them.',
          why: 'Special tests are not magic. Each one loads a specific structure; if the patient is relaxed and you know the anatomy, the result tells you which structure hurts or fails.',
          principles: [
            'History points, examination confirms.',
            'Look, feel, move, in that order, and always test the other side.',
            'Active movement shows function; passive shows the joint.',
            'A negative special test does not exclude pathology; combine tests with history.',
            'Examine the joint above and below, because pain refers.'
          ],
          application: 'Before you begin, say your top two diagnoses, and choose your special tests to separate them.'
        } }
      ],
      refs: ['rockwood10', 'campbell14']
    },
    {
      id: 'practice',
      kind: 'detail',
      title: 'Test Yourself',
      detailed: [
        { t: 'quiz', items: [
          {
            q: 'What is the standard order of the physical examination of a joint?',
            options: ['Move, feel, look', 'Look, feel, move', 'Feel, move, look', 'Special tests first'],
            answer: 1,
            explain: 'Look first so you do not cause pain before observing; feel next; then move; special tests follow.'
          },
          {
            q: 'Why examine the joint above and below?',
            options: ['To save time', 'Pain can be referred from nearby joints and the spine', 'It is only needed for fractures', 'It is a hospital rule'],
            answer: 1,
            explain: 'Hip disease can present as knee pain, and neck disease as shoulder pain.'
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
          'Look, feel, move, special tests, neurovascular.',
          'Always compare sides.',
          'Choose special tests to separate your top diagnoses.',
          'Examine the joint above and below.'
        ] }
      ]
    }
  ]
};
