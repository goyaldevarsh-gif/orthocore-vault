import type { ExamGuide } from './types';

const HOP = (figs: string, page: string) => `Courtesy: Hoppenfeld S. Physical Examination of the Spine and Extremities (Appleton-Century-Crofts, 1976), ${figs}, p. ${page}.`;
const EO = (figs: string, page: string) => `Courtesy: Varshney MK. Lumbar Disk Herniation and Spinal Stenosis, in Varshney MK, ed. Essential Orthopedics (Jaypee Brothers, 2016), ch. 88, ${figs}, p. ${page}.`;

export const lumbarDiscExam: ExamGuide = {
  id: 'lumbar-disc-examination',
  title: 'Lumbar Disc (PIVD) Examination',
  topic: 'lumbar-disc-herniation',
  alsoTopics: ['lumbar-spinal-stenosis'],
  summary: 'Back and leg pain: look, move, straight leg raise, root level by reflex, power and feeling, and cauda equina check',
  aliases: ['PIVD', 'prolapsed disc', 'sciatica exam', 'back exam', 'lumbar spine examination', 'SLR', 'straight leg raise', 'Lasegue', 'femoral stretch', 'Kernig', 'Milgram', 'Naffziger', 'cauda equina', 'L5 S1 root', 'crossed SLR', 'well leg raise', 'Bragard'],
  updated: '2026-12-11',
  order: [
    'Ask about the leg: is pain below the knee, does it follow a line, is there numbness, weakness or foot drop? Ask about bladder, bowel and numbness around the anus.',
    'Look at the back with the patient standing: posture, a tilt to one side (sciatic list), muscle spasm, wasting.',
    'Feel the spine, the muscles beside it and the sciatic nerve.',
    'Move: bend forwards and backwards, to the sides, and rotate. Note where pain starts and whether the leg pain comes.',
    'Lying down: straight leg raise on each side, then the well-leg raise. Femoral stretch if pain is in the front of the thigh.',
    'Examine both legs by nerve root: reflexes, power, feeling.',
    'Always ask about and check for cauda equina signs (saddle numbness, bladder, rectal tone) before the patient leaves.'
  ],
  flags: [
    'Cauda equina syndrome: severe pain in both legs, numbness in the buttocks, back of legs or around the anus, urine retention or incontinence, lax anal tone. This is an emergency. Same-day hospital referral and MRI.',
    'Progressive weakness or foot drop: urgent MRI and referral.',
    'Fever, weight loss, cancer history, night pain, or pain lying down: think of infection or tumour, not a disc.',
    'Back pain after a fall in an older patient or one on steroids: think of a fracture.'
  ],
  recs: [],
  tests: [
    {
      id: 'l-look-feel-move', name: 'Look, feel and move', alias: ['inspection', 'palpation', 'range of motion', 'sciatic list', 'paraspinal spasm'], group: 'Look',
      quick: {
        finding: 'Tilt of the trunk (sciatic list), muscle spasm, a flattened lumbar curve, tender spots, reduced bending that brings on leg pain.',
        meaning: 'A list and spasm are common with a disc prolapse. Pain on extension points more to spondylolisthesis.',
        next: 'Go on to the straight leg raise and the nerve root examination.'
      },
      position: 'Patient standing, back and legs exposed, then lying.',
      steps: [
        'Look from behind and from the side. Note a tilt of the trunk, the lumbar curve, spasm of the muscles beside the spine and wasting.',
        'Feel along the spinous processes for tenderness or a step. Knead the muscles beside the spine to feel spasm. Feel the buttock for the sciatic nerve midway between the greater trochanter and the ischial tuberosity, with the hip flexed.',
        'Flexion: ask the patient to bend forwards with straight knees. If the fingertips do not reach the toes, measure fingertips to floor.',
        'Extension: stand beside the patient, put a hand on the back as a support, and ask the patient to lean back.',
        'Lateral bending: stabilise the pelvis and ask the patient to lean to each side. Compare both sides.',
        'Rotation: stabilise the pelvis and turn the shoulders each way.'
      ],
      positive: 'Tilt, spasm, loss of lordosis, tender site, or reduced movement.',
      normal: 'Normal curve, equal movement, no list.',
      means: [
        'In a disc prolapse the patient may tilt away from the side of the leg pain, or towards it, to take pressure off the nerve root. The direction depends on where the disc sits relative to the root.',
        'Pain that gets worse on extension and eases on flexion suggests spondylolisthesis.',
        'Muscle spasm on both sides can flatten the lumbar curve completely.',
        'Most of the forward bend comes from the hips, so tight hamstrings or hips can limit it.'
      ],
      next: ['Continue with nerve tension tests and the nerve root examination.'],
      pitfalls: ['A patient in severe spasm may refuse to bend. Do not force the movement.', 'Lipoma or a tuft of hair over the spine can signal spina bifida. Note it.'],
      figures: [{ src: 'figures/exam-lumbar-rom.webp', caption: 'Lumbar movement. Fig. 27: forward bend (left) and extension (right). Fig. 28: lateral bending.', credit: HOP('Figs. 27 and 28', '248') }],
      figneed: [{ what: 'Inspection (sciatic list) and palpation sites', suggest: 'EO ch. 88 Figs 3A and B show the list, but are drawings of the disc and root. Hoppenfeld lumbar palpation figures (pp. 241–247) not yet cropped.' }],
      ref: 'hoppenfeld-1976'
    },
    {
      id: 'l-slr', name: 'Straight leg raise (Lasègue) and well-leg raise', alias: ['SLR', 'Lasegue', 'Lasègue sign', 'sciatic stretch', 'crossed SLR', 'well leg raise', 'cross leg SLR', 'Bragard', 'bowstring'], group: 'Special tests',
      quick: {
        finding: 'Leg pain, from the back down the leg, when the straight leg is raised to about 35° to 70°. Pain in the other leg when the well leg is raised.',
        meaning: 'Pressure on the L5 or S1 nerve root, most often from a disc. The well-leg test is less sensitive but more specific.',
        next: 'Name the root by reflex, power and feeling. MRI if weak, if cauda equina signs, or if no better after conservative treatment.'
      },
      position: 'Patient lying on the back. You stand at the foot of the side being tested.',
      steps: [
        'Lift the leg by the heel with the knee straight. Keep your other hand on the front of the knee so that it does not bend.',
        'Raise it slowly. Normally the leg rises to about 80° without pain.',
        'Ask the patient where the pain is. Back pain alone does not count. The test is positive when pain shoots down the leg, usually between 35° and 70°.',
        'At the point where pain begins, lower the leg a little and then push the foot upwards (dorsiflex the ankle). Sciatic pain returns. If dorsiflexion does not bring pain, the cause is probably tight hamstrings.',
        'Ask the patient to point to where the pain is: the spine, or along the course of the sciatic nerve.',
        'Well-leg (crossed) test: raise the pain-free leg. If this brings pain in the back and down the other, involved leg, the test is positive.'
      ],
      positive: 'Pain going down the leg below the knee on raising the leg, and again on foot dorsiflexion. Or pain in the involved leg when the other leg is raised.',
      normal: 'The leg rises to about 80° with no pain beyond a hamstring pull.',
      means: [
        'The sciatic nerve and the lower lumbar roots (L5 and S1) are being stretched. Tension is most often from a disc prolapse.',
        'Sensitivity of SLR is high (72–97%) but specificity is low (a false positive in 11–66%), per the book. It is a good screening test, not proof.',
        'The well-leg raise is positive in only 23–42% of patients (lower sensitivity), but is more specific. It points to a central disc, a large herniation in the lateral recess, or a free fragment.',
        'The SLR does not stretch roots above L5. A disc at L3–L4 pressing on the L4 root can have a normal SLR. Use the femoral stretch test for it.'
      ],
      next: ['Match with root level on examination.', 'If the exam is clear and the patient is improving, follow the Lumbar Disc topic (most settle without surgery).', 'MRI if weakness, a positive well-leg raise with severe symptoms, cauda equina signs, or no improvement.'],
      pitfalls: [
        'Hamstring pain only at the back of the thigh is not a positive test.',
        'Do not let the knee bend.',
        'Do not rely on SLR alone: a negative result does not exclude an upper lumbar disc.',
        'If the patient says that the leg cannot be raised, use the Hoover test with SLR to check effort. The book describes it, without a source on accuracy.'
      ],
      accuracy: { text: 'SLR: true positive in 72–97% of patients, false positive in 11–66%. Well-leg raise: true positive in 23–42%, with higher specificity (the book’s figure for false positives is garbled in our copy, so it is not quoted).', ref: 'varshney-eo-2016' },
      figures: [
        { src: 'figures/exam-lumbar-slr.webp', caption: 'Straight leg raise (Fig. 37). Foot dorsiflexion at the point of pain reproduces sciatic pain (Fig. 38). A positive well-leg raise: back pain on the involved side when the uninvolved leg is raised (Fig. 39).', credit: HOP('Figs. 37–39', '257') },
        { src: 'figures/exam-lumbar-eo-slr.webp', caption: 'The passive SLR (Fig. 4) and how foot dorsiflexion and knee flexion change nerve tension (Figs 5A to D).', credit: EO('Fig. 4 and Figs 5A–D', '1388') }
      ],
      ref: 'varshney-eo-2016'
    },
    {
      id: 'l-femoral', name: 'Femoral nerve stretch test', alias: ['femoral stretch', 'reverse SLR', 'upper lumbar root', 'L2 L3 L4 test'], group: 'Special tests',
      quick: {
        finding: 'Pain in the front of the thigh when the hip is extended with the knee bent.',
        meaning: 'Irritation of the upper lumbar roots (L1 to L4), for example from a high lumbar disc.',
        next: 'Check quadriceps power, knee reflex and feeling over the front and medial leg. MRI if present with weakness.'
      },
      position: 'Patient lying on the side or on the front.',
      steps: [
        'Bend the knee to 90°.',
        'Extend the hip by lifting the thigh backwards with one hand on the buttock or pelvis to keep it steady.',
        'Ask about pain in the front of the thigh.'
      ],
      positive: 'Pain in the front of the thigh.',
      normal: 'No pain.',
      means: ['The femoral nerve and the upper lumbar roots are under tension. The book states that SLR will not show this.'],
      next: ['Examine the quadriceps, knee reflex and sensation over the medial leg.', 'MRI if there is weakness or no improvement.'],
      pitfalls: ['A tight hip flexor or hip pain can limit hip extension. Do not confuse stiffness with pain.'],
      figures: [{ src: 'figures/exam-lumbar-eo-femoral.webp', caption: 'Femoral nerve stretch test.', credit: EO('Fig. 6', '1389') }],
      ref: 'varshney-eo-2016'
    },
    {
      id: 'l-root-level', name: 'Nerve root level: reflexes, power, feeling', alias: ['L4 L5 S1', 'dermatomes', 'myotomes', 'ankle reflex', 'knee jerk', 'EHL', 'tibialis anterior', 'foot drop', 'heel walking', 'toe walking'], group: 'Nerves and power',
      quick: {
        finding: 'Weak ankle or great-toe movement, lost knee or ankle jerk, numbness in a stripe of the leg or foot.',
        meaning: 'Shows which root is pressed. L4: knee jerk, tibialis anterior, medial leg. L5: great toe extension, dorsum of foot. S1: ankle jerk, peronei, lateral foot.',
        next: 'MRI if a clear deficit, foot drop or deficit getting worse.'
      },
      position: 'Patient sitting on the edge of the couch, then standing and lying.',
      steps: [
        'L4: test ankle dorsiflexion and inversion (tibialis anterior) by pushing against the inner side of the first metatarsal head. Test the knee jerk. Feel the medial leg and medial foot.',
        'L5: test great toe extension (extensor hallucis longus) by pressing on the nail of the toe while the patient pulls the toe up. Test toe extension, and hip abduction (gluteus medius). There is no reliable reflex. Feel the lateral leg and the top of the foot.',
        'S1: test ankle plantar flexion and eversion (peroneus longus and brevis). Test the ankle jerk with the foot gently dorsiflexed. Feel the lateral foot and sole. Ask the patient to walk on the toes.',
        'Ask the patient to walk on the heels (L4 and L5) and on the toes (S1).',
        'Compare both legs.'
      ],
      positive: 'Reduced reflex, weak muscle or numb area that fits one root.',
      normal: 'Equal reflexes, power and feeling on both sides.',
      means: [
        'The disc between L3 and L4 presses on the L4 root, L4–L5 on L5, and L5–S1 on S1.',
        'Dermatomal sensory loss is the most important localising sign, per the book. Loss of the ankle jerk with S1 sensory loss has an 80% positive predictive value for an S1 disc. Numbness in the L5 dermatome has a positive predictive value of 76%, and in the S1 dermatome 50%. Weakness of the lateral four toes has a positive predictive value of 76% for L4–L5 disc herniation, and adding weakness of the great toe extensor raises it to 86%.',
        'The knee jerk is mostly L4 but also takes L2 and L3. It has no reliable diagnostic value for lower discs, according to the book.',
        'L5 root: variable Trendelenburg sign and gait. L4 root: unable to heel walk.'
      ],
      next: ['MRI if a clear motor deficit, foot drop, or a deficit that is getting worse.', 'Most patients improve without surgery. About 90% improve in the natural history, per the book.'],
      pitfalls: ['The calf muscles are too strong to test by hand. Use toe walking.', 'A foot drop can also be from a nerve at the knee (peroneal nerve). Look at the hip abductors and inversion too.', 'Do not rely on the knee jerk to find a lower disc.'],
      figneed: [{ what: 'Dermatome and root level figures for L4, L5 and S1', suggest: 'Hoppenfeld lumbar chapter Figs 30–32 (pp. 250–253) show them. Not yet cropped.' }],
      ref: 'hoppenfeld-1976'
    },
    {
      id: 'l-pressure', name: 'Cough, Valsalva, Naffziger and Milgram tests', alias: ['Valsalva', 'Naffziger', 'Milgram', 'cough impulse', 'intrathecal pressure'], group: 'Special tests',
      quick: {
        finding: 'Back or leg pain when coughing, straining, after jugular compression, or when the straight legs cannot be held up for 30 seconds.',
        meaning: 'Something inside or around the thecal sac, such as a disc, is raising pressure on the nerve.',
        next: 'Match with SLR and root level. Image if the picture fits.'
      },
      position: 'Patient lying on the back (Milgram, Naffziger) or sitting (Valsalva).',
      steps: [
        'Cough: ask whether coughing or sneezing brings on the pain.',
        'Valsalva: ask the patient to bear down as if opening the bowels. Ask whether back or leg pain follows.',
        'Naffziger: press gently on the jugular veins on both sides of the neck for about 10 seconds, until the face begins to flush. Then ask the patient to cough. Pain on coughing is a positive test.',
        'Milgram: with the patient lying on the back, ask them to lift both straight legs about 2 inches (5 cm) off the couch and hold them as long as possible. If they can hold for 30 seconds without pain, intrathecal pathology is unlikely.',
        'Ask the patient to show where the pain is felt.'
      ],
      positive: 'Pain in the back or leg with coughing, bearing down or jugular compression. Milgram: cannot hold the legs up, or pain on trying.',
      normal: 'No pain. Milgram: legs held 30 seconds without pain.',
      means: [
        'The book states that these tests raise the pressure inside the thecal sac (intrathecal pressure). Pain suggests a space-occupying lesion such as a herniated disc, or a problem of the dura itself.',
        'The cough impulse test is described as increasing pain in patients with a disc herniation.'
      ],
      next: ['Combine with SLR and the root level findings.', 'Image if the history and exam agree.'],
      pitfalls: ['Do not do the Naffziger test hard: press gently for a short time. Skip it in patients with neck problems, glaucoma or carotid disease (this safety note is common practice, not from our books).', 'The tests need an honest description of pain. They are subjective.'],
      figures: [
        { src: 'figures/exam-lumbar-milgram.webp', caption: 'Milgram test. Fig. 43: holding the legs 2 inches off the couch. Fig. 44: unable to hold the position.', credit: HOP('Figs. 43 and 44', '259') },
        { src: 'figures/exam-lumbar-naffziger-valsalva.webp', caption: 'Naffziger test (Fig. 45) and Valsalva manoeuvre (Fig. 46).', credit: HOP('Figs. 45 and 46', '260') }
      ],
      ref: 'hoppenfeld-1976'
    },
    {
      id: 'l-kernig', name: 'Kernig test', alias: ['Kernig’s sign', 'neck flexion test', 'meningeal irritation'], group: 'Special tests',
      quick: {
        finding: 'Neck bent forwards brings neck, back or leg pain.',
        meaning: 'Irritation of the covering of the spinal cord or nerve root, as in meningeal irritation or nerve root involvement.',
        next: 'Look for fever and stiff neck. Examine the root level.'
      },
      position: 'Patient lying on the back with both hands behind the head.',
      steps: [
        'Ask the patient to lift the head and bend the neck forwards, chin to chest.',
        'Ask about pain in the neck, the back or down the legs.',
        'Ask where the pain starts.'
      ],
      positive: 'Pain in the back or down the legs on neck flexion.',
      normal: 'Chin reaches the chest without back or leg pain.',
      means: ['Hoppenfeld describes it as a test that stretches the cord and reproduces pain. It points to meningeal irritation, nerve root involvement or dural irritation.'],
      next: ['Fever with neck stiffness needs urgent assessment for meningitis. Otherwise combine with the other nerve tension tests.'],
      pitfalls: ['Neck pain alone can come from the neck. Do not call it positive unless back or leg pain follows.'],
      figures: [{ src: 'figures/exam-lumbar-kernig.webp', caption: 'The Kernig test stretches the spinal cord and reproduces pain.', credit: HOP('Fig. 42', '258') }],
      ref: 'hoppenfeld-1976'
    },
    {
      id: 'l-ces', name: 'Cauda equina check', alias: ['saddle anaesthesia', 'saddle anesthesia', 'rectal tone', 'anal reflex', 'bladder', 'retention', 'CES'], group: 'Nerves and power',
      quick: {
        finding: 'Numbness around the anus and buttocks, urine retention or leakage, loose anal tone, weakness in both legs.',
        meaning: 'Severe compression of the lumbar and sacral roots. A surgical emergency.',
        next: 'Same-day referral and MRI. Do not wait.'
      },
      position: 'Patient lying on the side or on the back. Explain what you will do and get consent.',
      steps: [
        'Ask: any new trouble passing urine, a weak stream, leakage, bowel incontinence, numbness around the anus or between the legs, or sexual dysfunction?',
        'Test feeling in the three rings around the anus with a sharp point: S2 (outer), S3 (middle) and S4–S5 (inner).',
        'Touch the skin beside the anus and watch for the sphincter to contract (superficial anal reflex).',
        'Do a rectal examination (Hoppenfeld advises it in every back patient) and check sphincter tone.',
        'Check power in both legs, the ankle jerks and the plantar response.'
      ],
      positive: 'Saddle numbness, reduced rectal tone or sphincter contraction, retention or overflow, or both legs weak.',
      normal: 'Normal feeling around the anus, the sphincter contracts, normal tone, no urinary symptoms.',
      means: [
        'The book states that cauda equina syndrome occurs in about 2% of patients with lumbar disc herniation, and is a medical emergency needing urgent hospital referral.',
        'Features listed: urinary retention, faecal incontinence, neurological symptoms and signs in the lower limbs, gait abnormality, saddle numbness and a lax anal sphincter.'
      ],
      next: ['Same-day referral to a spine or neurosurgical team and emergency MRI.', 'Document the time of onset and the findings.'],
      pitfalls: ['Early cauda equina may have no weakness. Always ask about the bladder.', 'A normal rectal exam does not exclude early disease if the story fits. Refer on the story.'],
      figures: [{ src: 'figures/exam-lumbar-eo-ces.webp', caption: 'Cauda equina syndrome: what happens when the roots between L2 and S1 are compressed.', credit: EO('Fig. 7', '1389') }],
      ref: 'varshney-eo-2016'
    }
  ],
  together: [
    { finding: 'Leg pain below the knee, positive SLR, an S1 or L5 deficit', points: 'Lumbar disc prolapse at L4–L5 or L5–S1', next: 'Most improve without surgery. See Lumbar Disc. MRI if weak or no better.' },
    { finding: 'Front-of-thigh pain, positive femoral stretch, weak quadriceps, reduced knee jerk', points: 'High lumbar disc (L3–L4 or above)', next: 'MRI if a deficit. SLR may be normal.' },
    { finding: 'Positive well-leg raise', points: 'Central or large disc, or free fragment', next: 'Lower threshold for MRI and referral.' },
    { finding: 'Both legs, saddle numbness, bladder or bowel change, lax anal tone', points: 'Cauda equina syndrome', next: 'Emergency. Same-day MRI and surgical referral.' },
    { finding: 'Back pain that worsens on extension, relieved by flexion', points: 'Spondylolisthesis or stenosis', next: 'See Lumbar Spinal Stenosis. Imaging if needed.' },
    { finding: 'Pain in both legs on walking, relieved by sitting', points: 'Neurogenic claudication (stenosis)', next: 'See Lumbar Spinal Stenosis.' }
  ],
  refs: ['hoppenfeld-1976', 'varshney-eo-2016'],
  verify: [
    'Look, feel, move, Kernig, Milgram, Naffziger, Valsalva, the root level method and the SLR figure 37–39 are from Hoppenfeld 1976. SLR and well-leg sensitivities, femoral stretch, cough test, red flags, cauda equina features and Figs 4–7 are from Essential Orthopedics ch. 88 (Varshney 2016).',
    'Positive predictive values (76%, 50%, 86%, 80%) are quoted from Essential Orthopedics ch. 88 pp. 1387–1388 as printed. The well-leg raise false-positive range in our copy is garbled, so it is not quoted.',
    'The safety note about Naffziger (neck, glaucoma, carotids) and the idea of rectal examination for all back patients are standard teaching, not quoted from a guideline. Hoppenfeld does advise a rectal exam in every back patient.',
    'The NICE low back pain and sciatica guideline (NG59) is used in the Lumbar Disc topic. No exam-specific graded advice was opened here.',
    'No sensitivity or specificity is given for Milgram, Naffziger, Valsalva or Kernig because our books give none.'
  ],
  gaps: [
    'Dermatome and root level figures for L4, L5 and S1 (Hoppenfeld Figs 30–32, not cropped).',
    'Heel and toe walking, and the Hoover test (Hoppenfeld Figs 40–41 exist, not included).',
    'Babinski and Oppenheim tests, cremasteric reflex (Hoppenfeld Figs 33–36, not included).',
    'Sacroiliac joint tests (pelvic rock, Gaenslen, Patrick/FABERE) are in Hoppenfeld but left out here to stay on disc disease.',
    'Palpation figures for the lumbar spine.',
    'No graded guideline statement on clinical examination found (NICE NG59 not checked for exam content).'
  ]
};
