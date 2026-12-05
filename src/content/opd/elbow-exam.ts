import type { Topic } from '../types';
import { DRAFT } from '../review';

export const elbowExam: Topic = {
  id: 'elbow-examination',
  dept: 'opd',
  title: 'Elbow Examination and Special Tests',
  summary: 'Nerve and vascular screen of the upper limb, tests for tennis and golfer elbow, and the stability tests for the medial and lateral collateral ligaments.',
  aliases: ['Cozen', 'Mill test', 'Maudsley', 'tennis elbow', 'golfer elbow', 'reverse Cozen', 'valgus stress', 'varus stress', 'milking maneuver', 'moving valgus', 'pivot shift', 'PLRI', 'chair push-up', 'table-top relocation', 'posterolateral rotatory instability', 'carrying angle'],
  tags: ['OPD', 'elbow', 'examination', 'special tests'],
  order: 6,
  review: {
    ...DRAFT,
    checkpoints: ['Methods follow Pandey & Shah, Musculoskeletal Examination 2e, Ch. 5 (pp. 118-143); consultant to confirm the preferred set.']
  },
  references: ['pandey2022', 'rockwood10', 'campbell14'],
  related: ['msk-exam-approach', 'neurovascular-assessment', 'shoulder-examination', 'wrist-hand-examination'],
  sections: [
    {
      id: 'overview',
      kind: 'overview',
      title: 'Overview',
      quick: [
        { t: 'steps', items: [
          { title: 'Neurovascular screen first', text: 'Quick check of the five nerves: shoulder abduction (axillary), elbow flexion (musculocutaneous), wrist flexion, thumb abduction and opposition and the OK sign (median), Froment sign, little finger abduction and card test (ulnar), elbow, wrist, thumb and finger extension (radial). Add sensation, and palpate brachial, radial and ulnar pulses.' },
          { title: 'Special tests', text: 'Choose by the complaint: lateral pain (tennis elbow), medial pain (golfer elbow), or a feeling of giving way (collateral ligament instability).' },
          { title: 'Muscles', text: 'Biceps: flexion with forearm supinated. Brachialis: flexion with forearm pronated. Brachioradialis: flexion with forearm mid-prone. Triceps: extension against gravity with the hand over the head. Palpate the muscle while it contracts.' },
          { title: 'Joint above and below', text: 'Examine the shoulder, cervical spine, wrist and hand. Neck disease and rotator cuff problems can mimic elbow pain; a fall on the outstretched hand can injure the wrist, DRUJ or forearm (Essex-Lopresti lesion); a proximal and a distal nerve problem can co-exist (double crush).' },
          { title: 'Nodes', text: 'For an infected or tumour-like lesion around or below the elbow, feel the supratrochlear and axillary nodes.' }
        ] },
        { t: 'pearl', text: 'In a lateral elbow complaint, check the neck and shoulder before labelling it tennis elbow.' }
      ]
    },
    {
      id: 'tests',
      kind: 'assessment',
      title: 'Special Tests',
      quick: [
        { t: 'table', head: ['Condition', 'Test', 'Method and reading'], rows: [
          ['Tennis elbow', 'Cozen', 'Seated, elbow extended, forearm pronated, wrist radially deviated with the fist closed. Steady the elbow and resist wrist extension. Pain over the lateral epicondyle is positive.'],
          ['Tennis elbow', 'Mill', 'Palpate the lateral epicondyle with the thumb. Passively palmar flex and ulnar deviate the wrist, pronate the forearm and extend the elbow. Lateral epicondylar pain is positive.'],
          ['Tennis elbow', 'Maudsley (resisted middle finger extension)', 'Patient extends the middle finger at the MCP joint against resistance on the middle phalanx. Lateral epicondylar pain is positive: the slip to the middle finger arises from the epicondyle, the other slips arise more distally.'],
          ['Golfer elbow', 'Reverse Cozen', 'Elbow at 90°, thumb on the medial epicondyle, forearm supinated. Resist wrist palmar flexion. Medial epicondylar pain is positive.'],
          ['Medial collateral ligament', 'Static valgus stress', 'Apply valgus stress with the elbow slightly flexed and compare the opening and pain with the other side.'],
          ['Medial collateral ligament', 'Moving valgus', 'Shoulder abducted to 90°, elbow fully flexed, valgus torque with the shoulder externally rotated; keep the torque and quickly extend to 30°. Medial pain, maximum between 70° and 120° of flexion, is positive.'],
          ['Medial collateral ligament', 'Milking maneuver', 'Shoulder abducted and externally rotated, elbow at 90°, forearm supinated with a clenched fist. Pull the thumb to give a valgus force while palpating the medial joint line. Medial pain or opening is positive.'],
          ['Lateral collateral ligament', 'Static varus stress', 'Elbow at 30° flexion (unlocks the olecranon), forearm supinated, apply varus stress. Look for lateral opening or pain and compare sides.'],
          ['Posterolateral rotatory instability', 'Lateral pivot shift', 'Supine, arm overhead, forearm supinated; move from extension to flexion with axial compression and valgus. Radial head subluxation with a dimple, then a clunk on reduction, mostly 20–40° of flexion. Usually needs anaesthesia; an awake patient may only show apprehension.'],
          ['Posterolateral rotatory instability', 'Chair push-up', 'Patient rises from a chair pushing on the armrests, forearm pronated then supinated. Pain, apprehension or a sense of instability as the arm extends with the forearm supinated is positive.'],
          ['Posterolateral rotatory instability', 'Posterolateral rotatory drawer', 'Described as the most sensitive and reliable in awake and anaesthetised patients. Supine, arms overhead; apply a posterolateral rotatory force to the proximal forearm and look for radial head subluxation with a dimple above it, maximal at 20–40°. Repeat at several angles; a positive result at 80–90° means a lax posterolateral capsule, not just the LCL.'],
          ['Posterolateral rotatory instability', 'Table-top relocation', 'Press-up at a table edge with elbows pointing out and forearm supinated. Pain and apprehension near 40° flexion; relief when the examiner holds the radial head with the thumb; return when the thumb is removed. Persisting pain with the thumb on suggests a radial head or capitellar fracture or radiocapitellar arthritis.']
        ] },
        { t: 'warning', text: 'The lateral pivot shift can be painful in an awake patient; stop if the patient guards and compare with the normal side.' }
      ],
      refs: ['pandey2022', 'rockwood10', 'campbell14']
    },
    {
      id: 'practice',
      kind: 'detail',
      title: 'Test Yourself',
      detailed: [
        { t: 'quiz', items: [
          {
            q: 'Why does the Maudsley test point to tennis elbow?',
            options: ['The middle finger slip of extensor digitorum arises from the lateral epicondyle', 'It tests the flexor carpi radialis', 'It loads the medial epicondyle', 'It tests the annular ligament'],
            answer: 0,
            explain: 'The middle finger slip arises from the lateral epicondyle while the other slips arise more distally.'
          },
          {
            q: 'Which test is described as the most sensitive for posterolateral rotatory instability?',
            options: ['Chair push-up', 'Milking maneuver', 'Posterolateral rotatory drawer', 'Reverse Cozen'],
            answer: 2,
            explain: 'The posterolateral rotatory drawer can be done reliably in awake and anaesthetised patients.'
          },
          {
            q: 'At what elbow flexion is the static varus stress test performed?',
            options: ['0°', '30°', '90°', '120°'],
            answer: 1,
            explain: '30° of flexion unlocks the olecranon from its fossa.'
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
          'Nerve and pulse screen first, then the tests that match the complaint.',
          'Tennis elbow: Cozen, Mill, Maudsley. Golfer elbow: reverse Cozen.',
          'Medial stability: valgus tests. Lateral stability: varus, pivot shift, chair push-up, drawer, table-top.',
          'Always examine the neck, shoulder and wrist as well.'
        ] }
      ]
    }
  ]
};
