import type { ExamGuide } from './types';

const H = (figs: string, page: string) => `Courtesy: Hoppenfeld S. Physical Examination of the Spine and Extremities (Appleton-Century-Crofts, 1976), ${figs}, p. ${page}.`;
const EO = (fig: string, page: string) => `Courtesy: Varshney MK, ed. Essential Orthopedics (Principles and Practice) (Jaypee Brothers, 2016), ch. 34, ${fig}, p. ${page}.`;
const AP = (fig: string, page: string) => `Courtesy: Apley & Solomon’s System of Orthopaedics and Trauma, 10th ed. (CRC Press, 2018), ${fig}, p. ${page}.`;

export const aclExam: ExamGuide = {
  id: 'acl-examination',
  title: 'ACL Examination',
  topic: 'acl-injury',
  summary: 'Lachman, anterior drawer and pivot shift, plus the other ligaments and menisci',
  aliases: ['knee ligament examination', 'Lachman', 'anterior drawer', 'pivot shift', 'jerk test', 'cruciate', 'ACL tear', 'knee instability', 'McMurray', 'posterior sag'],
  updated: '2026-12-11',
  order: [
    'Ask how it happened: twist, landing, pop, swelling within hours, giving way.',
    'Look and feel: swelling (blood in the joint), can it straighten, tender spots.',
    'Compare with the other knee for every test.',
    'Lachman test first. It works best in a painful knee.',
    'Anterior drawer test. Then the pivot shift when the knee is relaxed.',
    'Check the other ligaments: valgus and varus stress, posterior sag and drawer.',
    'Check the menisci: joint line tenderness and McMurray.',
    'X-ray for a fracture. MRI to confirm the ACL and menisci.'
  ],
  flags: [
    'Knee that looks deformed or a leg that is cold, pale or has no pulse: a knee dislocation. Examine the pulses and nerves and call for senior and vascular help.',
    'Swelling within hours after a twisting injury: blood in the joint (haemarthrosis). The ACL is often torn.',
    'A locked knee that cannot straighten: a bucket-handle meniscal tear or an ACL stump blocking extension may be the cause.',
    'In a child, the ACL may avulse the bone (tibial spine) instead of tearing. X-ray carefully.',
    'Hot red knee with fever is infection, not a ligament problem. See Septic Arthritis.'
  ],
  tests: [
    {
      id: 'acl-look', name: 'History and first look: swelling and straightening', alias: ['haemarthrosis', 'effusion', 'pop', 'double fist sign'], group: 'Look',
      quick: {
        finding: 'A pop at injury, swelling within hours, a knee that does not fully straighten, a feeling of giving way.',
        meaning: 'A torn ACL is likely. About 80% of ACL tears are complete.',
        next: 'Do the Lachman test. Examine the other ligaments and menisci. X-ray and MRI.'
      },
      position: 'Patient on their back, both legs exposed. Start with the normal knee.',
      steps: [
        'Ask how the injury happened. Common ones: a twisting injury while the foot is planted, or landing from a jump, or a stop with the knee bending inwards.',
        'Ask about a pop. A torn ACL often gives a popping sound followed quickly by swelling over a few hours, and the swelling is usually evident within 2 hours and significant by 6 hours (quoted by Essential Orthopedics).',
        'Ask about giving way. A patient may show a “double fist sign”: the fists face each other and rotate to describe the shifting.',
        'Look for swelling and bruising. Feel for warmth and for fluid (see the Knee examination guide).',
        'Check whether the knee fully straightens. If not, a torn ACL stump or a torn meniscus may block it.'
      ],
      positive: 'Swelling within hours, a pop, giving way, and a knee that does not fully straighten.',
      normal: 'No swelling, full movement, no giving way.',
      means: [
        'A pop with swelling over a few hours suggests a ligament injury with blood in the joint.',
        'About 20% of ACL tears are partial. Most (about 80%) are complete.',
        'Pain is variable and often not intense unless there is also a bone bruise or a meniscal tear.'
      ],
      next: ['Do the Lachman test, the drawer test and the pivot shift (below).', 'Use the Ottawa knee rule before X-ray if a fracture is possible. See the tool.', 'X-ray of both knees and an MRI. A standing X-ray may show a Segond fracture, a small fleck off the outer tibia, which is a clue to an ACL tear.'],
      pitfalls: ['A very swollen, painful knee may be too tense to test properly. Repeat after the swelling and pain settle, or under anaesthesia.'],
      ref: 'varshney-eo-2016'
    },
    {
      id: 'acl-lachman', name: 'Lachman test', alias: ['Lachman', 'anterior translation at 30 degrees'], group: 'Special tests',
      quick: {
        finding: 'The shin bone (tibia) slides forward more than the other side, with a soft or no end-point.',
        meaning: 'Torn ACL. This is the most accurate test for an ACL tear.',
        next: 'Check the other ligaments and menisci. MRI to confirm.'
      },
      position: 'Patient on their back with the knee bent to about 20° to 30°, the muscles relaxed.',
      steps: [
        'Bend the knee to about 20° to 30° and let the muscles relax.',
        'Hold the thigh just above the knee with one hand to steady the thigh bone (femur).',
        'Hold the top of the shin (upper tibia) with the other hand, thumb on the front, fingers behind.',
        'Pull the shin forward, parallel to the line of the thigh. Feel how far it moves and how it stops.',
        'Compare with the other knee. Note the size of the movement and whether the stop is firm or soft (“mushy”).',
        'For a large thigh or small hands: put a rolled towel under the thigh, or let the lower leg hang off the edge of the couch and steady the thigh against the couch. You can also do the test with the patient lying on the front, with the knee just off the edge of the couch, which prevents a backward sag from hiding the result.'
      ],
      positive: 'More forward movement than the other side, with no firm stop.',
      normal: 'Little movement and a firm stop, the same as the other knee.',
      means: [
        'Grade 1+: 0 to 5 mm of movement with a firm stop. Grade 2+: 5 to 10 mm with no stop. Grade 3+: more than 10 mm.',
        'Essential Orthopedics prefers Lachman to the drawer test. It can be done in a painful injured knee, it removes the effect of tight hamstrings, and the meniscus does not block it.',
        'A soft, “mushy” end-point is typical of a torn ACL.'
      ],
      next: ['Do the pivot shift and the drawer test.', 'Check the other ligaments and menisci.', 'MRI to confirm the tear and show other damage. See the ACL topic for what to do next.'],
      pitfalls: ['A posterior sag from a torn PCL makes the front movement look larger. Check the sag first.', 'A tight painful knee or a locked knee can give a false negative.'],
      accuracy: { text: 'Essential Orthopedics quotes a sensitivity of 60% to 100% (mean 84%). This is a range from several studies. The book does not list specificity.', ref: 'varshney-eo-2016' },
      figures: [
        { src: 'figures/exam-acl-lachman-eo.webp', caption: 'Lachman test: one hand holds the thigh, the other pulls the shin forward with the knee in about 30° of bend.', credit: EO('Fig. 49', '880') },
        { src: 'figures/apley-31-4c-lachman.webp', caption: 'Lachman test in practice: knee about 15° to 20° bent, one hand steadies the femur and the other draws the tibia forwards.', credit: AP('Figure 31.4(c)', '915') },
        { src: 'figures/exam-acl-apley-fig208.webp', caption: 'Testing ligament stability. Top row: collateral ligaments (side-to-side). Bottom row: the drawer test (left) and the Lachman test (right).', credit: AP('Figure 20.8', '574') }
      ],
      ref: 'varshney-eo-2016'
    },
    {
      id: 'acl-drawer', name: 'Anterior drawer test', alias: ['drawer test', 'Slocum test', 'anterior draw sign'], group: 'Special tests',
      quick: {
        finding: 'The shin slides forward from under the thigh with a soft end-point, more than the other side.',
        meaning: 'Torn ACL. With rotation, it also points to damage of the capsule and other ligaments.',
        next: 'If negative but you suspect a tear, do the Lachman and pivot shift.'
      },
      position: 'Patient on their back with the hip bent and the knee at 90°, foot flat on the couch.',
      steps: [
        'Sit lightly on the patient’s foot to hold it.',
        'Wrap both hands round the top of the shin just below the knee. Fingers behind in the hollow, relaxed hamstrings. Thumbs on the joint lines.',
        'Pull the shin forward. Note how far it moves, and whether it stops firmly or softly.',
        'Compare with the other side. A few degrees of forward movement is normal if the other knee has the same.',
        'If forward movement is present, repeat with the foot turned out (external rotation) and turned in (internal rotation).',
        'Slocum rotary drawer: the same test with the foot turned out and turned in by 30°.'
      ],
      positive: 'The shin slides forward from under the thigh, with no sudden firm stop.',
      normal: 'Little forward movement with a firm stop, the same as the other knee.',
      means: [
        'Torn ACL: more forward movement than the other side. The stop in an ACL tear is often soft or “mushy”.',
        'Turned out: normally there is less forward movement. If it is the same as with the foot straight, the ACL and the back inner part of the capsule (and perhaps the medial collateral) may be damaged.',
        'Turned in: normally there is less movement. If it is the same as with the foot straight, the ACL and the back outer part of the capsule may be torn.',
        'Grade 1: about 1.25 cm of forward movement. Grade 2: 1.25 to 1.9 cm. Grade 3: 1.9 cm or more.'
      ],
      next: ['If the drawer test is positive, the ACL needs imaging (MRI).', 'If it is negative but the story fits, do the Lachman and pivot shift. A negative drawer does not rule out a tear.'],
      pitfalls: ['The test can be falsely negative when the hamstrings are tight, when blood in the joint stops the knee bending to 90°, or when the back horn of the medial meniscus blocks the movement (“doorstop effect”).'],
      accuracy: { text: 'Essential Orthopedics quotes a sensitivity of 9% to 93% (mean 62%) for the anterior drawer test at 90°. The lower figure is as printed and should be checked.', ref: 'varshney-eo-2016' },
      figures: [{ src: 'figures/exam-knee-drawer.webp', caption: 'Position for the anterior drawer test (46). A positive anterior drawer sign: torn ACL (47). A positive posterior drawer sign: torn PCL (48).', credit: H('Figs. 46–48', '186') }],
      ref: 'hoppenfeld-1976'
    },
    {
      id: 'acl-pivot', name: 'Pivot shift test', alias: ['pivot shift of Macintosh', 'jerk test', 'anterolateral rotatory instability'], group: 'Special tests',
      quick: {
        finding: 'As the knee bends from straight, the shin suddenly slips back into place with a clunk at about 20° to 40°.',
        meaning: 'Torn ACL with rotatory instability. It is specific but often needs the patient relaxed or asleep.',
        next: 'Confirm with MRI. Examine under anaesthesia if the patient is too tense.'
      },
      position: 'Patient on their back, relaxed. Hip bent to about 30°.',
      steps: [
        'Hold the ankle and turn the leg inwards (internal rotation) with the knee straight, hip bent to about 30°.',
        'With the other hand, put a valgus force at the top of the fibula and an axial push along the leg.',
        'Bend the knee slowly while keeping the valgus and the inward rotation.',
        'In an ACL tear, the outer tibia is subluxated (partly forward) at the start. At about 20° to 40° of bend it reduces with a clunk or a palpable “shift”.',
        'Jerk test: the same manoeuvre, but begun in flexion and then straightened. The shift occurs at about 20° as the knee extends.',
        'Compare with the other knee. Grade: 1+ is a glide, 2+ is a clear shift, 3+ is a gross shift with a feeling that the condyles will dislocate.'
      ],
      positive: 'A palpable clunk or shift as the knee bends from straight.',
      normal: 'The tibia stays in place. No clunk.',
      means: [
        'The ACL controls the rotation of the knee as well as its forward movement. The pivot shift reproduces the giving-way that the patient describes.',
        'It is a sensitive test when the ACL is torn, but it is used mostly in chronic injuries because a painful or tense knee prevents it.',
        'Graded subjectively as glide (1+), shift (2+) or gross shift (3+).'
      ],
      next: ['MRI. The ACL topic covers the treatment choices.', 'A tense patient can hide the shift. Examination under anaesthesia is the best time.'],
      pitfalls: ['A skilled hand is needed. A negative test in an awake, tense patient does not exclude an ACL tear.'],
      accuracy: { text: 'Essential Orthopedics quotes a sensitivity of 27% to 95% (mean 62%) and a specificity of 35% to 99% in chronic tears. The ranges are wide because it depends on the examiner and the patient relaxing.', ref: 'varshney-eo-2016' },
      figures: [{ src: 'figures/exam-acl-pivot-eo.webp', caption: 'The pivot shift test: the leg is turned inwards, a valgus force is applied and the knee is bent. The tibia reduces with a shift at about 20° to 40°.', credit: EO('Fig. 50', '881') }],
      ref: 'varshney-eo-2016'
    },
    {
      id: 'acl-pcl', name: 'Posterior sag and posterior drawer', alias: ['PCL test', 'sag sign', 'posterior cruciate ligament'], group: 'Special tests',
      quick: {
        finding: 'With knees at 90°, the top of the shin has dropped back (sag), or it moves backward when pushed.',
        meaning: 'Torn posterior cruciate ligament (PCL).',
        next: 'Check this first, so the Lachman is not misread. Look for combined injury.'
      },
      position: 'Patient on their back, knees bent to 90°, feet flat on the couch.',
      steps: [
        'Look from the side at both knees bent to 90°. In a torn PCL the upper end of the tibia has dropped back (sag sign).',
        'Posterior drawer: with the same position as the anterior drawer, push the tibia backward instead of pulling it forward.',
        'Note how far it moves. Compare with the other side.'
      ],
      positive: 'A visible sag, or excess backward movement.',
      normal: 'The shin is level with the other side and does not move backward.',
      means: [
        'Torn PCL. The tibia sags back, and may then look as though it is moving forward on the Lachman test (a false positive).',
        'A positive sag first means you should push the shin forward to the neutral position before judging the Lachman test.'
      ],
      next: ['If the PCL is torn, look for associated posterolateral corner injury.', 'MRI and senior review.'],
      pitfalls: ['The sag can make an intact ACL seem loose. Always look for the sag before the Lachman or drawer.'],
      figures: [],
      ref: 'apley10-ch20'
    },
    {
      id: 'acl-menisci', name: 'Meniscus: joint line tenderness and McMurray test', alias: ['McMurray', 'meniscal tear', 'joint line tenderness'], group: 'Special tests',
      quick: {
        finding: 'A palpable or audible click on the joint line while the knee is straightened with the leg turned out and in valgus. Tender joint line.',
        meaning: 'Probable torn medial meniscus, most often the back half.',
        next: 'MRI. See the Meniscal Tear topic.'
      },
      position: 'Patient on their back with the leg flat.',
      steps: [
        'Hold the heel with one hand and bend the knee fully.',
        'Put the other hand on the knee with fingers on the inner joint line and the thumb on the outer joint line.',
        'Turn the shin inwards and outwards to loosen the knee.',
        'Push the outer side of the knee (valgus stress) while turning the leg outwards (external rotation).',
        'Keep the valgus stress and outward rotation, and slowly straighten the knee. Feel the inner joint line.',
        'A click you can feel or hear is a positive test.'
      ],
      positive: 'A palpable or audible click along the joint line as the knee extends.',
      normal: 'No click and no pain.',
      means: [
        'Probable tear of the medial meniscus, most likely in its back half.',
        'Tenderness along the joint line also suggests a meniscal tear.',
        'Posterior tears are difficult to detect, which is why this test was developed.'
      ],
      next: ['MRI. See the Meniscal Tear topic.', 'A locked knee after injury needs senior review.'],
      pitfalls: ['A negative test does not exclude a tear. Clinical tests miss many meniscal tears.', 'Apley states that McMurray’s test is seldom needed now because MRI is available.'],
      figures: [{ src: 'figures/exam-knee-mcmurray.webp', caption: 'McMurray test: bend the knee (58), rotate the shin in and out (59), apply a valgus stress with the leg turned out (60), then slowly straighten (61). A click is positive.', credit: H('Figs. 58–61', '192') }],
      ref: 'hoppenfeld-1976'
    }
  ],
  together: [
    { finding: 'Pop, swelling within hours, positive Lachman', points: 'ACL tear', next: 'MRI. See the ACL topic for treatment choices.' },
    { finding: 'Positive Lachman, positive pivot shift, giving way on twisting', points: 'ACL tear with rotatory instability', next: 'MRI. Talk through reconstruction or rehabilitation with senior.' },
    { finding: 'Positive sag, positive posterior drawer', points: 'PCL tear', next: 'Look for posterolateral injury. MRI and senior review.' },
    { finding: 'Gaps on valgus or varus stress', points: 'Collateral ligament injury', next: 'Check cruciates. Combined injuries change the plan.' },
    { finding: 'Click or pain at the joint line, a locked knee', points: 'Meniscal tear', next: 'MRI. A locked knee needs senior review.' },
    { finding: 'Deformed knee, cold or pulseless foot', points: 'Knee dislocation', next: 'Emergency. Examine pulses and nerves. Call senior and vascular help.' }
  ],
  refs: ['varshney-eo-2016', 'hoppenfeld-1976', 'apley10-ch20'],
  verify: [
    'Lachman, drawer and pivot shift methods and the quoted sensitivity and specificity figures are from Essential Orthopedics ch. 34 (a textbook that quotes ranges from other studies). The original studies were not opened.',
    'The printed anterior drawer sensitivity range reads 9% to 93% (mean 62%). The 9% may be a scanning or print error. Please check.',
    'Lachman grading here (1+: 0 to 5 mm; 2+: 5 to 10 mm; 3+: more than 10 mm) is from Essential Orthopedics. The ACL topic quotes Apley grades 1 to 3 of about 3 to 5, 6 to 10 and over 10 mm. Please reconcile.',
    'The anterior drawer technique and the figures come from Hoppenfeld 1976. Hoppenfeld does not describe the Lachman or the pivot shift.',
    'The posterior sag and posterior drawer card is short, from Essential Orthopedics and Apley. It has no figure of the sag sign.',
    'The AAOS 2022 ACL guideline and the ESSKA statements were not opened for examination advice, so no graded recommendation is shown here.'
  ],
  gaps: [
    'Figure for the posterior sag sign (Essential Orthopedics Fig. 65 or Apley Figure 31.3).',
    'Figure for the drawer test in the Slocum rotated positions.',
    'Stand-alone photographs of the Lachman or pivot shift from an open-access paper could be used if the owner prefers photographs to drawings.',
    'No graded recommendation (AAOS, ESSKA) on the clinical examination of the ACL has been checked.'
  ]
};
