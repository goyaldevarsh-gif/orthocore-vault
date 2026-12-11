import type { ExamGuide } from './types';

const EO = (figs: string, page: string) => `Courtesy: Varshney MK, ed. Essential Orthopedics (Principles and Practice) (Jaypee Brothers, 2016), ch. 44, ${figs}, p. ${page}.`;

export const shoulderExam: ExamGuide = {
  id: 'shoulder-examination',
  title: 'Shoulder Examination',
  topic: 'rotator-cuff-tear',
  alsoTopics: ['shoulder-dislocation', 'frozen-shoulder'],
  summary: 'Look, feel, move, then tests for impingement, the cuff, the biceps and instability',
  aliases: ['shoulder exam', 'shoulder clinical examination', 'shoulder special tests', 'impingement', 'Neer', 'Hawkins', 'empty can', 'Jobe', 'drop arm', 'apprehension', 'sulcus sign', 'O’Brien', 'Speed', 'Yergason', 'lift off', 'belly press', 'painful arc', 'hornblower'],
  updated: '2026-12-11',
  order: [
    'Ask where the pain is. Lateral arm: cuff or impingement. All over: frozen shoulder. Top of the shoulder: AC joint. Neck pain going down the arm: examine the neck.',
    'Expose both shoulders. Look for wasting, bony lumps and skin changes.',
    'Feel: coracoid, AC joint, biceps groove, greater tuberosity, front and back of the joint line.',
    'Move: active, then passive. Compare with the other side.',
    'Special tests in a fixed order: impingement, rotator cuff, biceps and labrum, instability.',
    'Check power and feeling in the arm, and examine the neck.'
  ],
  flags: [
    'A shoulder that cannot be moved and sits out of place after a fall: dislocation. Check the axillary nerve and pulses before and after reduction. See Shoulder Dislocation.',
    'Sudden inability to lift the arm after an injury or heavy lift: full-thickness cuff tear or tendon rupture.',
    'Pain along the dermatome into the forearm and hand, with neck pain: the neck, not the shoulder. Examine the cervical spine.',
    'Fever, hot swollen shoulder: infection.',
    'Severe pain with calcium deposits on X-ray: acute calcific tendinitis, which can feel like a stone.'
  ],
  tests: [
    {
      id: 'sh-look-feel', name: 'Look, feel and move', alias: ['inspection', 'palpation', 'range of movement', 'wasting'], group: 'Look',
      quick: {
        finding: 'Wasting over the deltoid or scapula, tenderness at a specific site, or restricted movement.',
        meaning: 'Wasting: long-standing cuff or nerve problem. Tenderness location points to the structure. Loss of passive and active movement together suggests frozen shoulder.',
        next: 'Go on to the special tests. Examine the neck if the pain follows a nerve pattern.'
      },
      position: 'Both shoulders exposed. Patient sitting or standing.',
      steps: [
        'Look at both shoulders from the front and the back. Note bony lumps, wasting of the deltoid and around the scapula, and the skin of the armpit.',
        'Feel for tenderness at the coracoid, the AC joint, the groove of the biceps tendon, over the greater tuberosity, and along the front and back of the joint line.',
        'Move the shoulder actively, then passively. Describe the movement from a fixed starting position, because shoulder movements do not add up like those of a simple hinge (Codman’s paradox).',
        'Compare with the other shoulder.'
      ],
      positive: 'Wasting, tenderness at a defined site, or less movement than the other side.',
      normal: 'Equal bulk, no tender site, equal movement on both sides.',
      means: [
        'Young patient with front-of-joint pain may have an anterior labral tear. Back-of-joint pain may mean a posterior labral tear.',
        'Pain all over the shoulder, and pain only at the extremes of movement with painless middle range, is typical of adhesive capsulitis (frozen shoulder).',
        'Pain along the side of the arm, dull and boring, points to the rotator cuff or impingement.',
        'Pain over the AC joint may spread medially.',
        'Pain in the biceps groove going down the front of the arm: biceps tendinitis.'
      ],
      next: ['Continue with the special tests below.', 'If the pain follows a dermatome into the forearm and hand, examine the neck and nerve roots.'],
      pitfalls: ['Both active and passive movement are needed. If passive movement is full but active movement is weak, think of the cuff or a nerve problem.'],
      ref: 'varshney-eo-2016'
    },
    {
      id: 'sh-painful-arc', name: 'Painful arc test', alias: ['painful arc', 'arc of pain'], group: 'Special tests',
      quick: {
        finding: 'Pain between about 60° and 100° as the raised arm is lowered slowly with the arm in neutral rotation.',
        meaning: 'Impingement of the rotator cuff under the acromion. Pain near the top (above about 170°) points to the AC joint.',
        next: 'Combine with Neer, Hawkins and Jobe. See the Rotator Cuff topic.'
      },
      position: 'Patient standing or sitting. You stand behind or beside.',
      steps: [
        'Passively raise the patient’s arm fully overhead.',
        'Ask the patient to lower the arm slowly to the side.',
        'Check that the arm stays in neutral rotation. Some patients turn the arm outwards to avoid pain.',
        'Note where the pain occurs in the arc.'
      ],
      positive: 'Pain between about 60° and 100° of abduction.',
      normal: 'Smooth, painless movement all the way.',
      means: [
        'The greater tuberosity of the humerus is passing under the acromion. External rotation keeps it away, which is why neutral rotation matters.',
        'Pain at the very top of the arc (the figure shows about 170° to 180°) suggests the AC joint.'
      ],
      next: ['Combine with the other impingement and cuff tests. A positive drop-arm test, a painful arc and weakness in external rotation together diagnose a rotator cuff tear with an accuracy of more than 90%.'],
      pitfalls: ['If the arm is allowed to turn outwards, the pain disappears and the test is falsely negative.'],
      accuracy: { text: 'Sensitivity 75%, specificity 80% for impingement (Table 2 in the book).', ref: 'varshney-eo-2016' },
      figures: [{ src: 'figures/exam-shoulder-painful-arc.webp', caption: 'Painful arc. Pain between about 60° and 100° suggests impingement of the cuff (glenohumeral arc). Pain near the top suggests the AC joint.', credit: EO('Fig. 6', '1019') }],
      ref: 'varshney-eo-2016'
    },
    {
      id: 'sh-neer-hawkins', name: 'Neer sign and Hawkins-Kennedy test', alias: ['Neer’s impingement sign', 'Hawkins test', 'impingement tests'], group: 'Special tests',
      quick: {
        finding: 'Pain when the arm is raised forward and turned inwards (Neer), or when the arm at 90° is turned inwards (Hawkins-Kennedy).',
        meaning: 'Impingement of the cuff and bursa. Not specific: it can also be positive in labral tears, AC arthritis and biceps problems.',
        next: 'Do the cuff tests. Consider a lidocaine injection test, or imaging, for a clear answer.'
      },
      position: 'Patient seated or standing for Neer, supine for the modified Hawkins test.',
      steps: [
        'Neer sign: steady the shoulder blade (scapula) with one hand. With the other hand, raise the patient’s arm forward, turned inwards (internal rotation), beyond 90°.',
        'Hawkins-Kennedy: bend the patient’s shoulder to 90° and then turn it firmly inwards (internal rotation).',
        'Modified version: the patient lies on the back. Stand at the head, raise the arm fully and give an inward turning force to the bent elbow. This avoids having to hold the scapula.',
        'Ask where the pain is. In Hawkins-Kennedy it is felt in the front and side of the shoulder.',
        'Neer impingement test (to improve specificity): after a positive Neer sign, inject 5 mL of 1% lidocaine into the subacromial space and repeat. Pain that reduces or goes away is a positive result.'
      ],
      positive: 'Pain on the manoeuvre in the front or side of the shoulder.',
      normal: 'No pain.',
      means: [
        'Neer and Hawkins-Kennedy are both too non-specific. They can be positive in labral tears (Bankart, SLAP), AC joint arthritis, isolated bursitis and biceps impingement.',
        'The lidocaine test makes the Neer sign more specific for subacromial impingement.',
        'For intra-articular (internal) impingement versus subacromial (external) impingement, the Zaslav test compares inward and outward rotation strength with the arm at 90° of abduction and 80° of outward rotation. Weak inward rotation means internal impingement. It is done only after a positive Neer test.'
      ],
      next: ['Do the cuff tests and the painful arc together. Combining tests improves the yield.', 'See the Rotator Cuff topic for the treatment pathway.'],
      pitfalls: ['A positive test does not tell you which structure is painful. Use it with the cuff tests and the history.'],
      accuracy: { text: 'Neer sign: sensitivity 70%, specificity 70%. Hawkins-Kennedy: sensitivity 70% to 75%, specificity 65% to 70%. Zaslav test: more than 90% and 90%. (Table 2 in the book.)', ref: 'varshney-eo-2016' },
      figures: [
        { src: 'figures/exam-shoulder-neer.webp', caption: 'Neer’s impingement sign: the shoulder blade is steadied and the arm is raised forward, turned inwards.', credit: EO('Fig. 2', '1018') },
        { src: 'figures/exam-shoulder-hawkins.webp', caption: 'Modified Neer test (Hawkins-Kennedy), lying down.', credit: EO('Fig. 3', '1018') }
      ],
      ref: 'varshney-eo-2016'
    },
    {
      id: 'sh-jobe', name: 'Jobe (empty can) test', alias: ['Jobe-Yocum test', 'empty can', 'supraspinatus test'], group: 'Special tests',
      quick: {
        finding: 'Cannot hold the arm up against pressure, or pain, with the arm at 90° abduction, 30° forward and thumbs down.',
        meaning: 'Tear or tendinosis of the supraspinatus.',
        next: 'Repeat with the arm turned outwards: this should be nearly painless. Then the other cuff tests.'
      },
      position: 'Patient sitting or standing. Both arms out to the side.',
      steps: [
        'Hold the patient’s arm at 90° of abduction and 30° of forward flexion.',
        'Turn the arm fully inwards so the thumb points to the floor (“empty can”).',
        'Ask the patient to hold the position while you push down at the wrist.',
        'Note pain or inability to keep the arm up.',
        'Repeat with the arm turned fully outwards (thumb up). This should hurt little or not at all.'
      ],
      positive: 'The patient cannot hold the arm up against resistance because of pain or weakness.',
      normal: 'The arm holds firm without pain.',
      means: [
        'A tear or tendinosis of the supraspinatus tendon.',
        'It is less sensitive but specific: weakness in this position is useful when present.'
      ],
      next: ['Do the drop-arm test and the external rotation tests.', 'Imaging if tear is suspected. See the Rotator Cuff topic.'],
      pitfalls: ['A painful arm gives way even if the tendon is intact. Judge strength and pain separately.'],
      accuracy: { text: 'Sensitivity 45%, specificity 90% for impingement (Table 2 in the book).', ref: 'varshney-eo-2016' },
      figures: [{ src: 'figures/exam-shoulder-jobe.webp', caption: 'Jobe-Yocum test: arm at 90° abduction and 30° forward flexion, thumbs down, resisted downward.', credit: EO('Fig. 4', '1019') }],
      ref: 'varshney-eo-2016'
    },
    {
      id: 'sh-drop-arm', name: 'Drop-arm test and external rotation (Hornblower) sign', alias: ['drop arm', 'hornblower', 'external rotation lag', 'infraspinatus', 'teres minor'], group: 'Special tests',
      quick: {
        finding: 'The arm drops suddenly from 90° abduction (supraspinatus). The patient cannot hold the arm turned outwards (infraspinatus, teres minor).',
        meaning: 'A large or complete rotator cuff tear.',
        next: 'Imaging (ultrasound or MRI) and referral. See the Rotator Cuff topic.'
      },
      position: 'Patient sitting or standing for drop arm. Standing for the Hornblower sign.',
      steps: [
        'Drop-arm: abduct the shoulder beyond 90° and ask the patient to hold it there while you let go.',
        'Hornblower sign: bend the elbow to 90° and raise the arm to 90° of abduction. Ask the patient to turn the arm outwards against your resistance.',
        'External rotation lag: hold the arm turned out at the side. Let go. See if the patient can hold the outward turn.',
        'Pain or inability to hold the position is positive. In a massive tear the arm drops back to neutral.'
      ],
      positive: 'The arm cannot be held (drops down suddenly, sometimes with severe pain). Or the outward turn cannot be held.',
      normal: 'The arm stays up and the outward turn is held.',
      means: [
        'Drop arm: helpful for a massive rotator cuff tear (supraspinatus).',
        'External rotation lag: infraspinatus.',
        'Hornblower sign: infraspinatus and teres minor.',
        'A positive drop-arm test, a painful arc and weakness in external rotation together diagnose a cuff tear with an accuracy of more than 90%.'
      ],
      next: ['Ask for imaging if a tear is suspected, and refer to the shoulder service. See the Rotator Cuff topic.'],
      pitfalls: ['Pain can prevent a normal cuff from holding the arm up. If the patient is in severe pain, consider an injection and retest.'],
      figures: [
        { src: 'figures/exam-shoulder-drop-arm.webp', caption: 'Drop-arm test.', credit: EO('Fig. 23', '1025') },
        { src: 'figures/exam-shoulder-hornblower.webp', caption: 'Hornblower sign: the patient turns the arm outwards at 90° of abduction.', credit: EO('Fig. 24', '1025') }
      ],
      ref: 'varshney-eo-2016'
    },
    {
      id: 'sh-subscap', name: 'Subscapularis: lift-off, belly press and bear hug', alias: ['lift off test', 'belly press', 'Napoleon test', 'bear hug', 'subscapularis'], group: 'Special tests',
      quick: {
        finding: 'Cannot lift the hand off the back (lift-off), or the elbow drops back when pressing on the belly.',
        meaning: 'Subscapularis tear or weakness. Lift-off: lower part. Belly press: upper part.',
        next: 'Imaging and shoulder referral.'
      },
      position: 'Patient standing or sitting.',
      steps: [
        'Lift-off test: the patient puts the hand on the lower back, then lifts it off the back. Inability to keep the hand off the back with full inward rotation is positive.',
        'Belly press: the patient presses the hand against the belly with the wrist straight and the elbow in front of the body. Pain or weakness is positive.',
        'Napoleon test: the hand is on the belly with the elbow at the side. The patient brings the elbow forward while keeping the hand in place. If the patient cannot do it without moving the shoulder girdle, the test is positive.',
        'Bear hug: the patient crosses the hand over the other shoulder and pushes down against you. Pain or weakness at the subscapularis is positive.'
      ],
      positive: 'The hand cannot be lifted off the back, or pain or weakness on the belly press or bear hug.',
      normal: 'The hand lifts off the back. The belly press holds.',
      means: [
        'Lift-off tests the lower subscapularis.',
        'Belly press tests the upper subscapularis. It needs less inward rotation than the lift-off.',
        'Napoleon and bear hug are variations of the belly press.'
      ],
      next: ['Imaging if a cuff tear is suspected.', 'Combine with the other cuff tests.'],
      pitfalls: ['Do not rely on one test. Use lift-off, belly press and bear hug together, because they test different parts of the muscle.'],
      figures: [{ src: 'figures/exam-shoulder-lift-off.webp', caption: 'Lift-off test: the hand is lifted off the lower back.', credit: EO('Fig. 25', '1025') }],
      figneed: [{ what: 'Belly press and bear hug tests', suggest: 'Essential Orthopedics Fig. 26 (p. 1026) shows the bear hug test; not cropped in this pass' }],
      ref: 'varshney-eo-2016'
    },
    {
      id: 'sh-biceps', name: 'Biceps: Yergason and Speed tests', alias: ['Yergason', 'Speed', 'biceps tendinitis', 'long head of biceps', 'Ludington'], group: 'Special tests',
      quick: {
        finding: 'Pain in the biceps groove or the front of the shoulder when turning the palm up against resistance (Yergason), or when lifting the straight arm against resistance (Speed).',
        meaning: 'Problem of the long head of biceps. Speed can also be positive in a SLAP lesion.',
        next: 'Check the labrum (O’Brien test). Consider imaging.'
      },
      position: 'Patient sitting or standing.',
      steps: [
        'Yergason test: the patient stands with the arm at the side, the elbow bent to 90° and the forearm turned palm down (pronated). Ask the patient to turn the palm up (supinate) while you resist.',
        'Speed test: the patient raises the arm forward to 60° to 90° with the elbow straight and the palm up. Push down at the wrist while the patient resists.',
        'Ask where the pain is. In both tests it is the biceps groove or the front of the shoulder.',
        'Ludington test: both hands on the head with the fingers locked. Feel both biceps while the patient tightens and relaxes them. No contraction on one side suggests a ruptured long head of biceps.'
      ],
      positive: 'Pain in the biceps groove or front of the shoulder.',
      normal: 'No pain, equal strength.',
      means: [
        'Yergason test: pathology of the long head of biceps in its sheath.',
        'Speed test: long head of biceps and SLAP lesions.',
        'Ludington test: rupture of the long head of biceps if one side does not contract.'
      ],
      next: ['Do the O’Brien test for the labrum.', 'Imaging if the symptoms persist.'],
      pitfalls: ['Many biceps and labral tests overlap. A single test does not give a diagnosis.'],
      figures: [
        { src: 'figures/exam-shoulder-yergason.webp', caption: 'Yergason test.', credit: EO('Fig. 9', '1021') },
        { src: 'figures/exam-shoulder-speed.webp', caption: 'Speed test.', credit: EO('Fig. 10', '1021') }
      ],
      ref: 'varshney-eo-2016'
    },
    {
      id: 'sh-obrien', name: 'O’Brien active compression test', alias: ['O’Brien test', 'SLAP lesion', 'labral tear', 'AC joint'], group: 'Special tests',
      quick: {
        finding: 'Pain with the thumb down that eases with the palm up. Pain on top of the shoulder: AC joint. Pain or click inside: SLAP lesion.',
        meaning: 'AC joint problem or a superior labral tear (SLAP lesion).',
        next: 'MRI or MR arthrography if it matters for management. Refer.'
      },
      position: 'Patient sitting or standing.',
      steps: [
        'The patient raises the arm to 90° forward and 10° to 15° across the body, elbow straight.',
        'Turn the arm fully inwards so the thumb points down.',
        'Push down at the wrist while the patient resists.',
        'Repeat with the palm up (arm turned outwards).',
        'A positive test is pain with the first position that reduces in the second.'
      ],
      positive: 'Pain with thumb down, much less with palm up.',
      normal: 'No pain in either position.',
      means: [
        'Pain at the top of the AC joint suggests AC joint pathology.',
        'Pain or a painful click inside the joint points to a SLAP (superior labrum) lesion.'
      ],
      next: ['Consider MRI. The book lists many other SLAP tests (SLAP-prehension, biceps tension, Kim, crank, anterior slide of Kibler) but notes that of more than 125 tests only a few are useful.'],
      pitfalls: ['Many tests overlap in what they show. A single test does not prove a SLAP lesion.'],
      figures: [{ src: 'figures/exam-shoulder-obrien.webp', caption: 'O’Brien test: thumb down (A) and palm up (B).', credit: EO('Figs. 7A and B', '1020') }],
      ref: 'varshney-eo-2016'
    },
    {
      id: 'sh-apprehension', name: 'Apprehension and relocation tests', alias: ['apprehension test', 'relocation test', 'Jobe relocation', 'anterior instability'], group: 'Special tests',
      quick: {
        finding: 'Fear of the shoulder coming out when the arm is turned fully outwards. The fear goes when you press the humeral head backward.',
        meaning: 'Anterior shoulder instability.',
        next: 'X-ray, and MRI or MR arthrogram. Refer. See Shoulder Dislocation.'
      },
      position: 'Patient on their back. Arm at 90° of abduction, elbow bent to 90°.',
      steps: [
        'Slowly turn the arm fully outwards (external rotation).',
        'Watch the patient’s face and ask about a feeling that the shoulder is about to come out. Pain alone does not count.',
        'Apply a backward-to-forward push on the back of the humeral head (or take the elbow backward). Increased apprehension is a positive sign.',
        'Relocation (Jobe): push the front of the humerus backward. A decrease in apprehension means anterior instability.'
      ],
      positive: 'Apprehension (a feeling of impending dislocation), which eases with the backward pressure.',
      normal: 'No apprehension. Pain alone is not positive.',
      means: [
        'Anterior instability of the glenohumeral joint.',
        'Instability after trauma is usually one-sided with a Bankart lesion and often needs surgery (TUBS). Instability from loose ligaments is often both sides, multidirectional, and responds to rehabilitation (AMBRI).'
      ],
      next: ['X-ray and MRI or MR arthrogram. Refer to the shoulder service.', 'See the Shoulder Dislocation topic.'],
      pitfalls: ['Pain without apprehension does not make the test positive.', 'In a modified relocation test for internal impingement, pain eased by the backward force points to the back of the cuff and labrum.'],
      figures: [{ src: 'figures/exam-shoulder-apprehension.webp', caption: 'Apprehension-relocation test, lying on the back.', credit: EO('Fig. 17', '1023') }],
      ref: 'varshney-eo-2016'
    },
    {
      id: 'sh-laxity', name: 'Sulcus sign and drawer test', alias: ['sulcus sign', 'load and shift', 'laxity', 'multidirectional instability'], group: 'Special tests',
      quick: {
        finding: 'A dimple (sulcus) under the acromion when the arm is pulled down. The humeral head slides forward or back on the drawer test.',
        meaning: 'Loose shoulder (inferior laxity) or labral tear. A clunk with the drawer suggests a Bankart lesion.',
        next: 'Check the other side and other joints for general laxity. MRI. Refer.'
      },
      position: 'Sitting or standing with the arm relaxed (sulcus). Supine or sitting (drawer).',
      steps: [
        'Sulcus sign: the arm hangs relaxed at the side. Grasp the arm and pull down. Look for dimpling of the skin below the acromion.',
        'Drawer test: stand behind. Hold the humeral head. Push it forward to test the front (anterior laxity), pull it back to test the back (posterior laxity).',
        'Load-shift: press the head into the socket and feel how much force moves it out in front and behind.',
        'Compare with the other shoulder.'
      ],
      positive: 'Dimpling under the acromion, or a clunk or snap as the head slides.',
      normal: 'No sulcus. Small, equal translation on both sides.',
      means: [
        'A sulcus sign signifies inferior laxity or instability, and may signify an anteroinferior labral tear.',
        'A clunk or snap on anterior subluxation can suggest a Bankart lesion.'
      ],
      next: ['Examine other joints for general laxity (see the Beighton score in Tools).', 'Imaging and referral for painful or recurrent instability.'],
      pitfalls: ['Normal shoulders have some laxity. Always compare with the other side.'],
      figures: [
        { src: 'figures/exam-shoulder-sulcus.webp', caption: 'Sulcus sign: the skin dimples below the acromion when the arm is pulled down (A normal, B sulcus).', credit: EO('Figs. 20A and B', '1024') },
        { src: 'figures/exam-shoulder-drawer.webp', caption: 'Shoulder drawer test.', credit: EO('Fig. 18', '1024') }
      ],
      ref: 'varshney-eo-2016'
    }
  ],
  together: [
    { finding: 'Lateral arm pain, painful arc, positive Neer and Hawkins', points: 'Subacromial impingement or cuff tendinopathy', next: 'Exercise and analgesia. Imaging if weak or not improving. See Rotator Cuff.' },
    { finding: 'Drop arm, painful arc and weak external rotation together', points: 'Rotator cuff tear (accuracy over 90% in the book)', next: 'Ultrasound or MRI. Refer.' },
    { finding: 'Pain all round, loss of both active and passive movement', points: 'Frozen shoulder', next: 'See Frozen Shoulder.' },
    { finding: 'Biceps groove pain, positive Speed or Yergason', points: 'Biceps tendinitis, SLAP lesion', next: 'O’Brien test. Imaging if it persists.' },
    { finding: 'Apprehension, relocation, sulcus', points: 'Instability', next: 'X-ray, MRI or MR arthrogram. See Shoulder Dislocation.' },
    { finding: 'Pain at the top of the shoulder, O’Brien positive on top', points: 'AC joint', next: 'X-ray of the AC joint.' },
    { finding: 'Pain in the arm following a dermatome, neck pain', points: 'Cervical root', next: 'Examine the neck. See the Cervical examination.' }
  ],
  refs: ['varshney-eo-2016'],
  verify: [
    'Every shoulder test, grade and figure is from one chapter: Essential Orthopedics ch. 44 (Varshney 2016). Hoppenfeld 1976 has little on shoulder special tests and the original studies were not opened.',
    'The sensitivity and specificity values for impingement tests are those printed in Table 2 of the chapter.',
    'The chapter notes that of more than 125 shoulder tests only a few are adequate. Please confirm which of these tests your unit prefers.',
    'The “Do not miss” list and the next-step advice are standard first steps written for this guide, not quoted from a named guideline.',
    'No AAOS or ESSKA guideline on the clinical examination of the shoulder was opened.'
  ],
  gaps: [
    'Belly press and bear hug figure (Essential Orthopedics Fig. 26).',
    'Figures for inspection, palpation sites and the range of movement (not cropped).',
    'Hoppenfeld Yergason and drop arm drawings from the 1976 chapter were not compared.',
    'Test accuracy for tests other than the impingement set (drop arm, lift-off, apprehension) is not given in our books.'
  ]
};
