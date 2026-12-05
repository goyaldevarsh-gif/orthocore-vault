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
    checkpoints: ['Tests and interpretations follow Pandey & Shah, Musculoskeletal Examination 2e, Ch. 4 (pp. 91-106); consultant to confirm the preferred set.']
  },
  references: ['pandey2022', 'rockwood10', 'campbell14'],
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
        { t: 'p', text: 'Compare with the normal shoulder, and start with the least provocative test. Source: Pandey & Shah, Ch. 4, pp. 91–106.' },
        { t: 'table', caption: 'Impingement and bursitis', head: ['Test', 'Method', 'Reading it'], rows: [
          ['Neer sign', 'Forward flex the arm fully through the scapular plane.', 'Pain after about 140–150° suggests subacromial impingement. Do this before Neer test (the same sign after a subacromial local-anaesthetic injection, to see if the pain source is in the subacromial space).'],
          ['Hawkins–Kennedy', 'Shoulder 90° forward flexion, elbow 90°; gently internally rotate.', 'Pain: subacromial bursitis (and impingement). Impingement is usually secondary to another cause, such as a cuff tear, so look for it.']
        ] },
        { t: 'table', caption: 'Rotator cuff', head: ['Tendon', 'Test', 'Method', 'Reading it'], rows: [
          ['Supraspinatus', 'Full can first', 'Arm 60–70° elevated in the scapular plane, externally rotated (thumb up); resist downward push at the wrist.', 'Weakness (with or without pain): supraspinatus tear. More accurate than empty can.'],
          ['Supraspinatus', 'Empty can (Jobe)', 'As above with the thumb pointing down. Provocative: do it only if the full can is strong and painless.', 'Pain or weakness: tear, tendinopathy, bursitis or impingement.'],
          ['Supraspinatus', 'Drop arm', 'Passively abduct to 180°; ask the patient to lower the arm slowly to the waist.', 'Pain, sudden drop or weakness, usually below 90°, suggests a supraspinatus tear.'],
          ['Infraspinatus', 'Resisted external rotation; external rotation lag at 20° and 90° (drop sign); Patte', 'Lag test: hold the arm near full external rotation (minus 5°), release the wrist, ask the patient to hold for about 10 seconds.', 'Arm falling back more than 10° into internal rotation: infraspinatus tear. Drop sign differs from the drop arm sign.'],
          ['Teres minor', 'Lag tests and Patte; Hornblower', 'As for infraspinatus; Hornblower: difficulty bringing the hand to the mouth.', 'Lag of more than 40° at 20° abduction, or a large drop at 90°: teres minor.'],
          ['Subscapularis', 'Gerber lift-off, passive lift-off lag, belly press (Napoleon), belly-off, bear-hug', 'Lift-off: hand behind the back at mid-lumbar level, lift it away against resistance. Belly press: hand on the abdomen with the elbow in front of the trunk; the elbow should not fall back.', 'Cannot lift or hold the hand; elbow falls behind. Use belly press, belly-off or bear-hug if internal rotation is painful or limited. Bear-hug is the most sensitive; the others are more specific.']
        ] },
        { t: 'table', caption: 'Labrum, biceps and AC joint', head: ['Test', 'Method', 'Reading it'], rows: [
          ['O\'Brien', 'Arm 90° forward flexion, 10° adduction, fully internally rotated (thumb down); resist upward flexion without shrugging.', 'Pain or weakness: SLAP tear (not highly specific; falsely positive with a cuff tear or other painful shoulder).'],
          ['Crank (compression rotation)', 'Abduct to 160°, elbow 90°; axially load toward the glenoid and rotate in and out.', 'Pain or clicks: SLAP tear.'],
          ['Speed', 'Shoulder 90° flexed, forearm supinated, elbow extended; resist further flexion.', 'Pain in the bicipital groove or along the biceps: biceps tendinitis.'],
          ['Yergason', 'Elbow 90°, forearm pronated at the side; patient supinates against resistance.', 'Pain in the bicipital groove.'],
          ['Popeye sign', 'Look at the mid-arm as the elbow is flexed beyond 90°.', 'Bulge: ruptured long head of biceps.'],
          ['AC joint tenderness', 'Palpate the AC joint (patients often point to it).', 'Sensitive and specific for AC joint arthritis.']
        ] },
        { t: 'table', caption: 'Instability', head: ['Test', 'Method', 'Reading it'], rows: [
          ['Apprehension / relocation–release', 'Supine, shoulder abducted and externally rotated; push the head back (relocate) then release.', 'Apprehension or pain on releasing, relieved by relocation: anteroinferior instability (Bankart lesion).'],
          ['Gagey hyperabduction', 'Stabilise the scapula and passively abduct.', 'Abduction over 105° suggests a lax or torn inferior glenohumeral ligament.'],
          ['Anterior and posterior drawer (Gerber–Ganz)', 'Supine; push or pull the humeral head with the scapula steadied; internal rotation for the posterior drawer, external rotation for the anterior drawer.', 'Excess movement, clicks or apprehension compared with the normal side. Grade I 0–1 cm, II 1–2 cm, III over 2 cm.'],
          ['Load and shift', 'Seated, arm at 20° forward flexion and abduction; push the head onto the glenoid and shift it forward and back.', 'Normal translation is about 25% of head diameter forward and 50% backward.'],
          ['Jerk test', '90° abduction and internal rotation, axial load, then horizontal adduction.', 'A jerk, pain or apprehension: posterior instability.'],
          ['Sulcus sign', 'Arm hanging, elbow 90°; pull down on the elbow. Repeat in external rotation.', 'A sulcus under the lateral acromion more than a fingerbreadth that does not improve with external rotation: inferior or multidirectional instability.']
        ] },
        { t: 'warning', text: 'These tests are less accurate individually than they sound. Combine several, use the history, and confirm with imaging. A massive cuff tear can cause pseudoparalysis (cannot lift the arm beyond about 40–50°).' }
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
          'Neer and Hawkins for impingement and bursitis; full can then empty can for supraspinatus.',
          'External rotation lag: infraspinatus and teres minor; lift-off, belly press, bear-hug: subscapularis.',
          'Always check the neck and the axillary nerve.'
        ] }
      ]
    }
  ]
};
