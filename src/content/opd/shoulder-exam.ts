import type { Topic } from '../types';
import { DRAFT } from '../review';

export const shoulderExam: Topic = {
  id: 'shoulder-examination',
  dept: 'opd',
  title: 'Shoulder Examination and Special Tests',
  summary: 'Look, feel, move, then the rotator cuff, impingement, biceps/labrum and instability tests: purpose, position, method and interpretation.',
  aliases: ['Neer', 'Hawkins', 'empty can', 'Jobe', 'drop arm', 'lift off', 'belly press', 'external rotation lag', 'apprehension', 'relocation', 'sulcus sign', 'Speed', "O'Brien", 'rotator cuff', 'impingement', 'frozen shoulder', 'shoulder instability'],
  tags: ['OPD', 'shoulder', 'examination', 'special tests', 'rotator cuff'],
  order: 3,
  review: {
    ...DRAFT,
    checkpoints: ['Special-test descriptions are standard teaching; accuracy figures are deliberately not quoted. Consultant to confirm the preferred set.']
  },
  references: ['rockwood10', 'campbell14'],
  related: ['msk-exam-approach', 'reduction-manoeuvres', 'neurovascular-assessment'],
  sections: [
    {
      id: 'overview',
      kind: 'overview',
      title: 'Overview',
      quick: [
        { t: 'steps', items: [
          { title: 'Look', text: 'From front, side and behind: wasting (supraspinatus, infraspinatus, deltoid), scapular position, scars, swelling.' },
          { title: 'Feel', text: 'AC joint, clavicle, greater tuberosity, bicipital groove, scapular spine.' },
          { title: 'Move', text: 'Active and passive: forward flexion, abduction, external rotation at the side, internal rotation up the back. Compare sides.' },
          { title: 'Special tests', text: 'By structure (below).' },
          { title: 'Joint above and below', text: 'Neck, elbow; the neck often refers pain to the shoulder.' },
          { title: 'Neurovascular', text: 'Axillary nerve (deltoid, regimental badge), musculocutaneous, radial, pulses.' }
        ] },
        { t: 'pearl', text: 'Loss of passive external rotation with a stiff, painful shoulder in all directions is the signature of a frozen shoulder.' }
      ]
    },
    {
      id: 'tests',
      kind: 'assessment',
      title: 'Special Tests',
      quick: [
        { t: 'table', head: ['Structure', 'Test', 'Method', 'Positive means'], rows: [
          ['Impingement', 'Neer', 'Passively elevate the internally rotated arm in the scapular plane.', 'Pain at the end of elevation: subacromial impingement.'],
          ['Impingement', 'Hawkins–Kennedy', 'Arm at 90° forward flexion and elbow at 90°; passively internally rotate.', 'Pain: subacromial impingement.'],
          ['Supraspinatus', 'Empty can (Jobe)', 'Arm at 90° in the scapular plane, thumbs down; resist elevation.', 'Pain or weakness: supraspinatus problem.'],
          ['Infraspinatus / teres minor', 'External rotation lag sign', 'Arm at the side, elbow at 90°; passively externally rotate and ask the patient to hold.', 'Arm drifts back inward: cuff tear or weakness.'],
          ['Subscapularis', 'Belly press or lift-off', 'Belly press: press the hand into the abdomen with the elbow forward. Lift-off: hand behind the back, lift away.', 'Inability or elbow dropping: subscapularis tear.'],
          ['Biceps / labrum', 'Speed\'s test or O\'Brien', 'Speed\'s: forward flexion with elbow extended and forearm supinated against resistance. O\'Brien: arm at 90° flexion and 10° adduction, thumb down then supinated.', 'Pain in the bicipital groove or deep in the joint: biceps or SLAP problem.'],
          ['Instability', 'Apprehension and relocation', 'Arm abducted and externally rotated at 90°; apprehension is relieved by pressing the humeral head back.', 'Apprehension then relief: anterior instability.'],
          ['Laxity', 'Sulcus sign', 'Pull the arm downward and look for a sulcus below the acromion.', 'Inferior instability or generalised laxity.']
        ] },
        { t: 'warning', text: 'These tests are less accurate individually than they sound. Combine several, use the history, and confirm with imaging.' }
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
            q: 'A patient cannot hold the arm in external rotation at the side after it is passively rotated outward. Which muscle is the likely problem?',
            options: ['Subscapularis', 'Infraspinatus / teres minor', 'Pectoralis major', 'Deltoid'],
            answer: 1,
            explain: 'Failure to hold external rotation (a lag) points to the external rotators.'
          },
          {
            q: 'Which test examines subscapularis?',
            options: ['Belly press', 'Neer', 'Empty can', 'Sulcus sign'],
            answer: 0,
            explain: 'Belly press and lift-off both test subscapularis.'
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
          'Look, feel, move, then tests by structure.',
          'Neer and Hawkins for impingement; Jobe for supraspinatus.',
          'Lag sign: infraspinatus; belly press and lift-off: subscapularis.',
          'Always check the neck and the axillary nerve.'
        ] }
      ]
    }
  ]
};
