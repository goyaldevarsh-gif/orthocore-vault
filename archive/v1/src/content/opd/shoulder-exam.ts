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
  references: ['pandey2022', 'rockwood10', 'campbell14', 'itoi2023'],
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
      id: 'itoi-cuff',
      kind: 'assessment',
      title: 'Rotator Cuff Signs (Shoulderology)',
      quick: [
        { t: 'p', text: 'A second source for the cuff examination: Itoi, Shoulderology, Ch. 2 (Physical Examination), section 5, PDF pp. 32-43. Paraphrased; it adds a few signs and a way to separate infraspinatus from teres minor.' },
        { t: 'table', caption: 'Pain signs and tendon-specific signs', head: ['Sign', 'How', 'What it means'], rows: [
          ['Painful arc', 'Pain during active elevation or lowering of the arm.', 'Mechanical impingement between acromion and cuff.'],
          ['Impingement sign', 'Pain during passive elevation and lowering. Hold the scapula still. Neer: pain near 90° of elevation, done in internal and in external rotation to localise the site. Hawkins: internally rotate with the arm at 90° flexion (or 90° abduction).', 'Pain on passive movement. If a subacromial local anaesthetic injection abolishes it, the book calls this a positive impingement test.'],
          ['Supraspinatus palpation', 'With the arm hanging and the shoulder extended, the tendon comes forward from under the acromion. Rotate the arm and feel for a defect.', 'The book reports palpation for a full-thickness supraspinatus tear is as accurate as MRI or ultrasound.'],
          ['Empty can / full can', 'Both arms at 90° in the scapular plane, thumbs down (empty can) or up (full can); resist a downward push.', 'Weakness: supraspinatus tear. Full can causes less pain. Book gives accuracy 75% (full can) and 70% (empty can), no significant difference.'],
          ['External rotation lag', 'Hold the arm in passive maximum external rotation at the side, ask the patient to keep it there.', 'Arm drifts back: infraspinatus tear.'],
          ['Hornblower and dropping signs', 'Hornblower: the patient can only bring the hand to the mouth by lifting the elbow high with the wrist extended. Dropping: passively place the arm in abduction and external rotation, let go.', 'Positive when the teres minor is also torn. The book reads lag under 40°, negative hornblower and negative dropping as infraspinatus only; lag over 40° with both signs positive as infraspinatus plus teres minor.'],
          ['Lift-off and internal rotation lag', 'Hand on the lumbar back; lift it off actively (lift-off) or hold it passively lifted and let go (lag).', 'Cannot lift or the hand drops back: subscapularis. Only the subscapularis works at that extreme of internal rotation, which is why the test is specific.'],
          ['Belly press and bear-hug', 'Belly press: press the abdomen with the hand and elbow in one frontal plane. Bear-hug: palm on the opposite shoulder, resist the examiner pulling it off.', 'Use when the hand cannot reach the back. Weak subscapularis: the patient extends the shoulder and flexes the wrist to press, or the hand is pulled off easily.']
        ] }
      ],
      refs: ['itoi2023']
    },
    {
      id: 'itoi-instability',
      kind: 'assessment',
      title: 'Dislocation: Lesion Pattern and Immobilisation Position',
      quick: [
        { t: 'p', text: 'Source: Itoi, Shoulderology, Ch. 5 (Shoulder Instability), PDF pp. 134 and 170-177. Draft: the immobilisation position below comes from a research group\'s trials and is not yet standard practice. Follow your consultant\'s protocol.' },
        { t: 'list', items: [
          'Typical mechanism: a posteriorly directed force on the arm in abduction and external rotation (varies by sport, for example head-first sliding in baseball).',
          'After a first anterior dislocation, a Bankart lesion (labrum and inferior glenohumeral ligament torn off the glenoid) is found in 96 to 97% of cases. Less often the ligament avulses from the humerus (HAGL), tears in its substance, or both (floating IGHL).',
          'The book suggests doing the anterior apprehension test at three abduction angles to estimate the extent of the lesion: below 90° tends to extend it upward, above 90° downward.'
        ] },
        { t: 'table', caption: 'Position of the arm after reduction: what the book found', head: ['Finding', 'Detail'], rows: [
          ['Length and rigidity of immobilisation', 'Rowe found no difference in recurrence with 1 to 6 weeks, or between no immobilisation, sling, strapping and cast.'],
          ['Why position may matter', 'On cadaver and MRI studies the Bankart lesion lines up against the glenoid in external rotation but stays displaced in the usual adduction and internal rotation sling.'],
          ['Randomised trial (198 patients, 3 weeks)', 'External rotation brace versus internal rotation sling: recurrence 26% versus 42%; compliance 72% versus 53%. Return to the pre-injury sport level was not significantly different.'],
          ['Protection after the 3 weeks', 'A motion-restriction band for 0, 3 or 6 weeks after the brace made no significant difference.'],
          ['Better position?', 'MRI showed best reduction in 30° abduction with 60° external rotation, then 30° and 30°. The 60° position was significantly less comfortable, so the group chose 30° abduction and 30° external rotation; a trial against the standard sling was under way when the book was written.']
        ] },
        { t: 'warning', text: 'The book itself says the external-rotation result is one group\'s trial and the abduction position is still being tested. Do not change the sling position on your own; ask your consultant what the unit uses.' }
      ],
      refs: ['itoi2023']
    },
    {
      id: 'itoi-frozen',
      kind: 'assessment',
      title: 'Stiff Shoulder: ISAKOS Terms',
      quick: [
        { t: 'p', text: 'Source: Itoi, Shoulderology, Ch. 7 (Frozen Shoulder), section 1, PDF pp. 210-215.' },
        { t: 'list', items: [
          'ISAKOS consensus (2014): "frozen shoulder" means primary idiopathic stiff shoulder only. There is no "secondary frozen shoulder".',
          'Secondary stiff shoulder (after trauma or another shoulder disorder) is grouped by where the problem is: intra-articular, capsular, extra-articular or neurological.',
          'Diabetes, thyroid disease and smoking are risk factors, not proven causes. A stiff shoulder in a diabetic with no trauma and no other shoulder disorder is still a frozen shoulder.',
          'The book argues against the terms periarthritis (no inflammation around the shoulder) and adhesive capsulitis (no adhesion between capsule and humeral head).',
          'This differs from the older AAOS wording (primary and secondary frozen shoulder). Know both when reading old papers.'
        ] }
      ],
      refs: ['itoi2023']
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
