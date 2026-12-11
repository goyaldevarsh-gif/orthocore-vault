import type { ExamGuide } from './types';

const H = (figs: string, page: string) => `Courtesy: Hoppenfeld S. Physical Examination of the Spine and Extremities (Appleton-Century-Crofts, 1976), ${figs}, p. ${page}.`;

export const hipExam: ExamGuide = {
  id: 'hip-examination',
  title: 'Hip Examination',
  topic: 'hip-osteoarthritis-tha',
  alsoTopics: ['neck-of-femur-fracture', 'ddh', 'limping-child', 'hip-avn'],
  summary: 'Walk, stand, measure, move, then special tests',
  aliases: ['hip exam', 'hip clinical examination', 'hip special tests', 'limp', 'hip pain', 'groin pain', 'fixed flexion deformity', 'limb length', 'leg length discrepancy'],
  updated: '2026-12-11',
  order: [
    'Watch the patient walk and stand. Note the limp.',
    'Look: level of the pelvis, scars, wasting, the curve of the lower back.',
    'Measure leg length. Find out if the shortening is real or only apparent.',
    'Feel: groin, side of the hip (greater trochanter), buttock.',
    'Move: flexion, rotation, abduction. Always compare with the other side.',
    'Special tests: Thomas, Trendelenburg, FABER, impingement, Ober.',
    'Check power and feeling in the leg, and the spine and knee above and below.'
  ],
  flags: [
    'Hip pain with a limp in a child or teenager: slipped upper femoral epiphysis (SUFE), infection or Perthes disease until proved otherwise. Do not wait.',
    'Injured patient with a short, turned-out leg and pain on movement: think of a hip fracture. Do not force movement or do telescoping.',
    'Hip pain with fever, or a hot swollen joint: infection. See Septic Arthritis.',
    'Knee pain can come from the hip. Always examine the hip when a knee is painful and the knee looks normal.',
    'Back pain with leg weakness, numb saddle area or bladder trouble: examine the spine and nerves urgently.'
  ],
  tests: [
    {
      id: 'hip-gait', name: 'Gait and stance', alias: ['walk', 'limp'], group: 'Look',
      quick: {
        finding: 'Short time on the painful leg (antalgic), a lurch of the body over the hip, a stiff swinging leg, or dipping down on one side.',
        meaning: 'Painful hip, weak hip abductors, a stiff hip, or a short leg.',
        next: 'Do the Trendelenburg test and check movement. X-ray pelvis and the hip if painful.'
      },
      position: 'Patient undressed down to underwear so the pelvis can be seen. Watch from the front, the side and the back.',
      steps: [
        'Watch the patient undress and walk into the room. Note any movement that seems painful.',
        'Ask the patient to walk away and back. Note which leg spends less time on the floor.',
        'Stand behind the patient. The two dimples above the buttocks (over the back of the pelvis) should be level. If not, the pelvis is tilted.',
        'From the front, the two bony points at the front of the pelvis (anterior superior iliac spines) should be level.',
        'From the side, look at the curve of the lower back. A flat back can mean muscle spasm. A deep hollow can be hiding a hip that cannot straighten.',
        'Look for scars, sinuses, swelling and wasting of the thigh and buttock. Compare both sides.'
      ],
      positive: 'Antalgic gait: the patient hurries off the painful leg. Stiff-leg gait: the leg swings out sideways and the spine moves more. Short-leg gait: the head dips on the short side. Trendelenburg lurch: the body swings over the hip that is taking the weight.',
      normal: 'Equal steps, level pelvis, smooth swing of both legs.',
      means: [
        'Antalgic gait: pain, most often from the hip joint.',
        'Stiff-leg gait: the hip no longer bends and straightens.',
        'Short-leg gait: true or apparent shortening (measure the legs).',
        'Trendelenburg lurch: the hip abductor muscles are not holding the pelvis level (see Trendelenburg test).',
        'A deeper hollow in the lower back can come from a fixed bend (flexion deformity) of the hip.'
      ],
      next: ['Go on to the Trendelenburg test, leg length and range of movement.', 'Ask for an X-ray of the pelvis and a side view of the painful hip.'],
      pitfalls: ['Pelvic tilt may come from the spine or from leg length, not from the hip. Measure before you decide.'],
      ref: 'apley10-hip-exam'
    },
    {
      id: 'hip-leg-length', name: 'Leg length: true and apparent', alias: ['limb length', 'tape measure', 'Galeazzi'], group: 'Look',
      quick: {
        finding: 'Tape measure differs from side to side. True: bony point to medial ankle bone. Apparent: umbilicus to medial ankle bone.',
        meaning: 'True shortening is in the bone. Apparent shortening comes from a tilted pelvis or a bent hip.',
        next: 'Find where the shortening is (femur or tibia). Look for the cause.'
      },
      position: 'Patient on their back with the pelvis square and both legs in the same position.',
      steps: [
        'Put both legs in matching positions. Check that the front pelvic bones (ASIS) are level.',
        'True length: measure from the front pelvic bone (ASIS) to the medial ankle bone (medial malleolus) on each side. Start the tape at the small dip just under the bone, because the tape slips on the bone itself.',
        'Apparent length: measure from the umbilicus (or the lower end of the breastbone) to the medial malleolus on each side.',
        'To find where the difference lies: bend both knees to 90° with the feet flat on the couch. If one knee sits higher, that shin (tibia) is longer. If one knee sits further forward, that thigh (femur) is longer.'
      ],
      positive: 'True lengths differ. Or the true lengths are equal but the apparent lengths differ.',
      normal: 'Equal lengths. Knees level when viewed from the side and the end of the couch.',
      means: [
        'Different true lengths: real bone shortening. Causes named in the book: polio, or a fracture that crossed the growth plate in childhood.',
        'Equal true lengths but different apparent lengths: no bone difference. The pelvis is tilted or the hip is held bent or pulled in (flexion or adduction deformity).',
        'Apparent shortening is the commonest cause of a leg that looks short in a stiff hip. Scoliosis can also do it.'
      ],
      next: ['True shortening: look for the cause (old fracture, infection, growth plate injury) and plan imaging with your senior.', 'Apparent shortening: look for a tilted pelvis, a spine problem, or a hip deformity. Check hip movement and do the Thomas test.'],
      pitfalls: ['Legs not in matching positions give false results. Square the pelvis first.', 'Apley describes the landmarks the other way round for true and apparent length. We followed Hoppenfeld. Use the same method each time and write which one you used.'],
      figures: [
        { src: 'figures/exam-hip-true-length.webp', caption: 'True length: tape from the front pelvic bone to the medial ankle bone (57, 58). Which bone is short: tibia (A) or femur (B) (59).', credit: H('Figs. 57–59', '165') },
        { src: 'figures/exam-hip-apparent-length.webp', caption: 'Apparent length: tape from the umbilicus (60). An apparent difference with a tilted pelvis (61).', credit: H('Figs. 60–61', '166') }
      ],
      ref: 'hoppenfeld-1976'
    },
    {
      id: 'hip-palpation', name: 'Feel around the hip', alias: ['palpation', 'trochanteric bursitis', 'tenderness'], group: 'Feel',
      quick: {
        finding: 'Tenderness over the side of the hip (greater trochanter), in the groin, or midway between the trochanter and the sitting bone.',
        meaning: 'Side-of-hip pain: bursitis or abductor tendon problem. Groin lump or swelling: nodes or hernia. Buttock tenderness: sciatic nerve or spine.',
        next: 'Check the hip joint itself by movement. X-ray if pain persists.'
      },
      position: 'Lying on the back for the groin. Lying on the side, hip bent, for the side and the buttock.',
      steps: [
        'The hip joint lies deep. You cannot feel the joint itself, so you are looking for other causes of pain.',
        'Groin: feel along the inguinal ligament (from the front pelvic bone to the pubic bone). A bulge may be a hernia. The femoral pulse is felt halfway along it. Feel for enlarged nodes.',
        'Side of the hip: press on the back of the greater trochanter. Tenderness here with side-of-hip pain points to trochanteric bursitis or an abductor tendon problem.',
        'Buttock: with the hip bent, press into the soft hollow halfway between the greater trochanter and the sitting bone (ischial tuberosity). Tenderness here can come from the sciatic nerve.',
        'Feel the iliac crest for tender nodules and for a painful scar if a bone graft was taken.'
      ],
      positive: 'Tenderness reproducing the patient’s pain over the greater trochanter, or over the sciatic nerve.',
      means: [
        'Tender greater trochanter with lateral hip girdle pain: trochanteric bursitis, with or without abductor tendon inflammation.',
        'Tender sciatic nerve point: a slipped disc in the lower back, tight piriformis muscle, or a direct nerve injury (for example a misplaced injection).',
        'Tender sitting bone can be a bursa, but it is easily mistaken for sciatic pain.'
      ],
      next: ['Side-of-hip pain with a normal hip movement: treat as a soft tissue problem and review.', 'Buttock or leg pain: examine the spine and do the straight leg raise.'],
      pitfalls: ['Pain felt at the hip often comes from the groin joint, the spine or the knee. Always check the joints above and below.'],
      ref: 'hoppenfeld-1976'
    },
    {
      id: 'hip-rom', name: 'Range of movement', alias: ['hip movement', 'internal rotation', 'flexion', 'abduction'], group: 'Move',
      quick: {
        finding: 'Less movement than the other side, especially internal rotation and abduction, or pain on movement.',
        meaning: 'Loss of internal rotation is the earliest sign of disease inside the hip joint. In a teenager, think of SUFE.',
        next: 'X-ray the pelvis and the hip. Urgent senior review for a teenager with a limp.'
      },
      position: 'Patient on the back, pelvis square, one hand of yours on the pelvis to feel when it starts to move.',
      steps: [
        'Flexion: bend the knee up to the chest. You are measuring from the hip, so stabilise the pelvis. Normal is about 120° to 135°.',
        'Extension: patient on the front, knee slightly bent. Lift the thigh. Normal is about 30°.',
        'Abduction: legs in the straight position, move the leg out until you feel the pelvis begin to move. Normal is 45° to 50°. Compare both sides.',
        'Adduction: guide the leg across the other leg. Normal is 20° to 30°.',
        'Rotation with the hip straight: hold both feet just above the ankles and roll the legs in and out, using the kneecap as a pointer. Normal is about 45° outward (external) and 35° inward (internal).',
        'Rotation with the hip bent: patient sitting on the end of the couch, hip and knee at 90°. Steady the thigh and swing the lower leg like a pendulum. The foot moves outwards when the hip turns inwards.',
        'Note pain with each movement. Ask if it is the patient’s usual pain.'
      ],
      positive: 'Reduced range, a hard end-point, or pain, compared with the other side. Loss of internal rotation comes first. Then the hip sits turned outwards. Then a fixed bend (flexion) develops.',
      normal: 'Flexion about 120° to 135°, extension 30°, abduction 45° to 50°, adduction 20° to 30°, external rotation 45°, internal rotation 35° to 40°.',
      means: [
        'Loss of internal rotation is the most reliable early sign that the problem is inside the hip joint.',
        'Osteoarthritis most often limits internal rotation and abduction.',
        'Movement that reproduces the usual pain points to the hip joint. Pain from outside the joint is less likely to follow movement.',
        'Slipped upper femoral epiphysis (SUFE) limits internal rotation and increases external rotation in a growing teenager.'
      ],
      next: ['Ask for an X-ray of the pelvis (front view) and a side view of the affected hip.', 'Teenager with a limp or knee pain and loss of internal rotation: urgent senior review and X-ray.', 'Established hip arthritis: see the Hip Osteoarthritis topic.'],
      pitfalls: ['Pelvis moving with the leg makes the range look larger. Hold the pelvis.', 'Normal ranges vary. Compare with the other side, and write the angle down.'],
      figures: [
        { src: 'figures/exam-hip-rotation.webp', caption: 'Rotation with the hip straight. Normal limits: outward 45°, inward 35°.', credit: H('Figs. 39–40', '158') },
        { src: 'figures/exam-hip-rotation-flexed.webp', caption: 'Rotation with the hip and knee bent, sitting. The lower leg acts as a pointer.', credit: H('Fig. 41', '158') }
      ],
      ref: 'hoppenfeld-1976'
    },
    {
      id: 'hip-thomas', name: 'Thomas test', alias: ['fixed flexion deformity', 'flexion contracture'], group: 'Special tests',
      quick: {
        finding: 'After the other hip is bent to flatten the back, the tested thigh lifts off the couch.',
        meaning: 'The hip cannot straighten: fixed flexion deformity. The angle to the couch is the deformity.',
        next: 'Look for the cause: X-ray the hip. Record the angle.'
      },
      position: 'Patient on their back on a firm couch. Pelvis square.',
      steps: [
        'Slide your hand under the lower back, palm up.',
        'Bend the hip you are not testing, knee bent, bringing the thigh onto the chest. Stop when the hollow of the back flattens onto your hand. The pelvis is now fixed.',
        'Ask the patient to hold that thigh on the chest and let the other leg lie down flat.',
        'Look from the side. If the straight leg cannot lie flat, or the patient arches the back to get it flat, the hip has a fixed bend.',
        'Estimate the angle between the leg and the couch. This is the size of the deformity.',
        'Repeat on the other side.'
      ],
      positive: 'The leg will not lie flat. The patient rocks forward or arches the back to bring it down.',
      normal: 'Both legs lie flat on the couch with the lower back flat.',
      means: [
        'A fixed flexion deformity of the hip. In arthritis it often follows loss of internal rotation as the joint gets stiffer.',
        'The deformity can be hidden by an exaggerated hollow in the lower back. That is why the back must be flattened first.',
        'The test also measures how far the hip can bend (flexion).'
      ],
      next: ['Record the angle of the deformity on each side.', 'X-ray pelvis and hip to look for the cause (for example arthritis).', 'See the Hip Osteoarthritis topic for treatment.'],
      pitfalls: ['If the hollow of the back is not flattened, a fixed flexion deformity is missed. Check the hand under the back.'],
      figures: [{ src: 'figures/exam-hip-thomas.webp', caption: 'Thomas test: the hollow of the back is flattened by bending the other hip (30, 31). Normal flexion (32). A fixed flexion deformity: the leg will not lie flat (33). The angle is estimated (34). Hip extension test with the patient on the front (35).', credit: H('Figs. 30–35', '156') }],
      ref: 'hoppenfeld-1976'
    },
    {
      id: 'hip-trendelenburg', name: 'Trendelenburg test', alias: ['sound side sags', 'abductor test', 'Trendelenburg sign'], group: 'Special tests',
      quick: {
        finding: 'Standing on the painful leg, the pelvis on the other side drops (or stays level) instead of lifting.',
        meaning: 'The hip abductor system is failing: weak muscle, a short or damaged lever, or a painful or unstable hip.',
        next: 'Check hip movement, power of the abductors, and X-ray the pelvis.'
      },
      position: 'Patient standing. You stand behind with your eyes level with the pelvis.',
      steps: [
        'Find the two dimples above the buttocks, or put a finger on each front pelvic bone (ASIS).',
        'Ask the patient to stand on one leg, lifting the other foot off the floor.',
        'Watch the pelvis on the side of the lifted leg. It should rise. Your finger on that front pelvic bone rises.',
        'Repeat on the other leg.',
        'Remember it as: the sound side sags. The side that drops is the unaffected side. The affected hip is the one the patient stands on.'
      ],
      positive: 'The pelvis on the lifted-leg side stays level or drops. In walking, the body lurches over the weight-bearing hip.',
      normal: 'The pelvis on the lifted-leg side rises as soon as the foot leaves the floor.',
      means: [
        'Problem with the muscle (motor): weak gluteus medius or other abductors, or a nerve problem (superior gluteal nerve, L5 root).',
        'Problem with the lever: short femoral neck, coxa vara, trochanter fracture, abductor tendon rupture.',
        'Problem with the fulcrum: pain from the hip joint, or a dislocated or partly dislocated hip (for example developmental dysplasia, slipped epiphysis).',
        'Nerve causes also include polio, spina bifida (meningomyelocele) and a root lesion in the spine.'
      ],
      next: ['Check hip range of movement and abductor power (see Power).', 'X-ray the pelvis (front view) and the affected hip.', 'Weakness without a hip cause: examine the lower back and the L5 nerve root.'],
      pitfalls: ['A painful hip can give a positive test even when the muscle is strong.', 'Do not call it positive if the patient leans or holds on for support. Ask them to stand without support, if safe.'],
      figures: [{ src: 'figures/exam-hip-trendelenburg.webp', caption: 'Trendelenburg test seen from behind. Left: negative, the pelvis on the lifted side rises. Right: positive, it drops.', credit: H('Fig. 56', '164') }],
      ref: 'hoppenfeld-1976'
    },
    {
      id: 'hip-faber', name: 'FABER (Patrick) test', alias: ['Patrick test', 'flexion abduction external rotation', 'figure of four'], group: 'Special tests',
      quick: {
        finding: 'Foot on the other knee, pressing the knee down causes pain, or the knee stays high.',
        meaning: 'Groin pain points to the hip joint. Pain at the back of the pelvis points to the sacroiliac joint.',
        next: 'X-ray the hip. Examine the spine and the sacroiliac joints if the pain is behind.'
      },
      position: 'Patient on their back. You stand on the side being tested.',
      steps: [
        'FABER stands for Flexion, ABduction, External Rotation.',
        'Place the foot of the leg being tested on the knee of the other leg (like a figure of four).',
        'Steady the pelvis on the opposite side with one hand.',
        'Press down gently on the knee of the tested leg towards the couch.',
        'Ask where the pain is felt. Compare with the other side.'
      ],
      positive: 'Pain, or the knee stays well above the couch compared with the other side.',
      normal: 'The knee falls towards the couch without pain, as far as on the other side.',
      means: [
        'Pain in the groin: the hip joint may be irritated. The book lists FABER and the scour test among the ways to judge how irritable the joint is in hip osteoarthritis.',
        'Pain at the back of the pelvis: the sacroiliac joint. Apley uses FABER to assess the sacroiliac joints in back pain.',
        'A tight knee that stays high: reduced external rotation and abduction, as in an arthritic hip.'
      ],
      next: ['Groin pain: X-ray pelvis and hip.', 'Back-of-pelvis pain: examine the lower spine, do the straight leg raise, and think of a sacroiliac cause.'],
      pitfalls: ['No sensitivity or specificity figures were found in our books, so do not rely on this test alone. Use it with movement and X-ray.'],
      figneed: [{ what: 'FABER (Patrick) test position', suggest: 'A photograph or drawing of the figure-of-four position from a textbook or an open-access paper' }],
      ref: 'varshney-eo-2016'
    },
    {
      id: 'hip-impingement', name: 'Impingement test (flexion, adduction, internal rotation)', alias: ['FADIR', 'anterior impingement', 'labral tear', 'FAI'], group: 'Special tests',
      quick: {
        finding: 'Hip and knee bent to 90°, hip turned inwards and pulled across the body gives groin pain.',
        meaning: 'Femoroacetabular impingement (FAI) or a tear of the labrum, the cartilage rim of the socket.',
        next: 'X-ray pelvis and cross-table side view of the hip. MR arthrogram if the diagnosis is in doubt.'
      },
      position: 'Patient on their back. Hip and knee bent to 90°.',
      steps: [
        'Hold the knee and ankle with the hip and knee at 90°.',
        'Turn the thigh inwards (internal rotation) while pulling it across the body (adduction).',
        'Ask if this brings on the groin pain. The posterior test is done lying on the front: extend the hip, turn it outwards and pull in. It gives pain at the back of the pelvis or the front of the hip.'
      ],
      positive: 'Groin pain on the movement. This is described as the most consistent finding in labral tears.',
      means: [
        'The femoral head or neck is knocking against the rim of the socket: impingement, often with a labral tear.',
        'Other tests in the same family (Stinchfield, McCarthy, FABER, log roll, apprehension) are named by the book but their methods were not described in the sections we used.'
      ],
      next: ['Ask for an AP pelvis and a cross-table lateral (or Dunn) view to look for a bump on the neck (cam) or a deep socket (pincer).', 'Standard MRI misses many labral tears. The book quotes only about 30% sensitivity. MR arthrography is better (95% sensitivity, 88% specificity).', 'Try 6 to 10 weeks of rest, anti-inflammatories and physiotherapy before calling it a failure. Refer if mechanical symptoms persist.'],
      pitfalls: ['A positive test does not tell you which structure is damaged. It points to the joint.'],
      accuracy: { text: 'Essential Orthopedics gives test-by-test sensitivity for the imaging, not for this manoeuvre. No sensitivity or specificity for the manoeuvre itself was found in our books.', ref: 'varshney-eo-2016' },
      figneed: [{ what: 'Impingement test (FADIR) position', suggest: 'A figure showing the hip at 90° with adduction and internal rotation, from a textbook or an open-access paper' }],
      ref: 'varshney-eo-2016'
    },
    {
      id: 'hip-ober', name: 'Ober test', alias: ['iliotibial band', 'fascia lata contracture'], group: 'Special tests',
      quick: {
        finding: 'After release, the abducted thigh stays up and does not fall to the middle.',
        meaning: 'Tight iliotibial band or fascia lata (contracture).',
        next: 'Look for the cause. Think of it in side-of-hip pain or a snapping hip.'
      },
      position: 'Patient on their side with the leg to be tested on top.',
      steps: [
        'Keep the lower leg bent for balance.',
        'Bend the knee of the top leg to 90° and lift (abduct) the thigh as far as possible. Keep the hip in the neutral position (not flexed) to relax the iliotibial tract.',
        'Release the leg. Watch what the thigh does.'
      ],
      positive: 'The thigh stays raised (abducted).',
      normal: 'The thigh drops to the middle (adduction).',
      means: [
        'A tight iliotibial band or fascia lata.',
        'In children, the book links a continued abduction to polio or spina bifida (meningomyelocele).',
        'Lateral snapping of the hip is most often from the iliotibial band. Snapping in the groin is more likely from the psoas tendon.'
      ],
      next: ['If the patient has side-of-hip pain or a lateral snap, tell them the band may be the cause.', 'In a child with a neurological cause, look for the cause.'],
      pitfalls: ['If the hip drifts into flexion during the test, the band is not truly relaxed and the result is false.'],
      figures: [{ src: 'figures/exam-hip-ober.webp', caption: 'Ober test. Starting position (63). Negative: the thigh drops (64). Positive: the thigh stays up (65).', credit: H('Figs. 63–65', '167') }],
      ref: 'hoppenfeld-1976'
    },
    {
      id: 'hip-power', name: 'Power around the hip', alias: ['muscle grading', 'MRC grade', 'iliopsoas', 'gluteus medius', 'gluteus maximus'], group: 'Nerves and power',
      quick: {
        finding: 'Weaker than the other side. Graded 0 to 5.',
        meaning: 'Weak flexors (femoral nerve L1 to L3), abductors (L5), extensors (S1) or adductors (L2 to L4). The level points to the nerve or root.',
        next: 'Record the grade. Examine the spine and look for a root lesion.'
      },
      position: 'Sitting, side-lying, on the back or on the front, depending on the muscle.',
      steps: [
        'Flexors (iliopsoas, femoral nerve L1, 2, 3): patient sitting with legs hanging. Steady the pelvis. Ask them to lift the thigh while you resist at the thigh.',
        'Extensors (gluteus maximus, inferior gluteal nerve S1): patient on the front with the knee bent. Lift the thigh while you resist. Feel the muscle tighten.',
        'Abductors (gluteus medius, superior gluteal nerve L5): patient on the side. Ask them to lift the top leg. Push it down. Or lying on the back, resist both knees pushing apart and compare.',
        'Adductors (adductor longus, obturator nerve L2, 3, 4): patient on the side with the leg raised. Ask them to pull it back to the middle against your resistance.',
        'Grade: 5 normal. 4 moves against gravity with some resistance. 3 moves against gravity. 2 moves with gravity eliminated. 1 flicker only. 0 nothing.'
      ],
      positive: 'A grade below 5, or weaker than the other side.',
      normal: 'Grade 5 on both sides.',
      means: [
        'Weak abductors: positive Trendelenburg sign (see that test).',
        'A pattern of weakness at one level (for example L5) points to a root lesion in the spine rather than a hip problem.',
        'A weak iliopsoas is also seen after knee surgery by reflex, or with an abscess in the muscle (for example tuberculosis or staphylococcus).'
      ],
      next: ['Write the grade for each muscle on each side.', 'Weakness from a root or nerve: see the spine topics and examine the lower back.'],
      pitfalls: ['Pain can limit effort. Note when pain, not weakness, stops the movement.'],
      figneed: [{ what: 'Hip muscle power tests (flexion, extension, abduction)', suggest: 'Hoppenfeld Figs. 49–52, p. 161–162, can be cropped; not done in this pass' }],
      ref: 'hoppenfeld-1976'
    },
    {
      id: 'hip-child', name: 'Newborn hip: Ortolani, Barlow and telescoping', alias: ['Barlow', 'Ortolani', 'DDH', 'clicky hip', 'developmental dysplasia of the hip'], group: 'Child',
      quick: {
        finding: 'Ortolani: a clunk as the dislocated hip is reduced when the flexed thigh is abducted. Barlow: the hip can be pushed out of the socket. Limited abduction (20° or less).',
        meaning: 'Developmental dysplasia or dislocation of the hip (DDH).',
        next: 'Refer to paediatric orthopaedics. Ortolani-positive: treat soon. Barlow-positive: review at 2 weeks, as many settle.'
      },
      position: 'Baby on their back on a firm couch, relaxed. Do the test gently with warm hands.',
      steps: [
        'Hold both hips and knees bent and compare how far both thighs open (abduct). Normal is about 90° each side.',
        'Ortolani (relocation): with the hip flexed, bring the thigh from the middle outwards (abduction). If the hip is dislocated, the head slides back into the socket with a palpable clunk.',
        'Barlow (provocation): bring the flexed hip into the middle (adduction) and give gentle backward pressure. An unstable hip slips out of the socket.',
        'Telescoping: hold the thigh and pull and push along its length while a thumb is on the greater trochanter. The trochanter moves in and out in a dislocated hip.',
        'Compare the abduction on both sides. A dislocated hip opens less, often 20° or less.'
      ],
      positive: 'A clunk (not a soft click), a hip that slips out or in, or limited abduction on one side.',
      normal: 'Both hips can be flexed, abducted and externally rotated equally, without a clunk.',
      means: [
        'Ortolani-positive: the hip is dislocated at rest and can be put back.',
        'Barlow-positive: the hip is in the socket but can be pushed out. Many stabilise on their own within 2 weeks.',
        'Limited abduction on one side, and telescoping, suggest a dislocated hip.'
      ],
      next: ['Refer to paediatric orthopaedics for ultrasound and treatment.', 'Apley: treat Ortolani-positive hips as soon as practical. It is reasonable to wait up to 2 weeks in Barlow-positive hips. If the hip has not improved clinically or on ultrasound by 2 weeks, start treatment.', 'See the DDH topic.'],
      pitfalls: ['Hard or repeated stress on a baby’s hip can do harm. Be gentle.', 'Apley states that universal ultrasound screening of all babies is not recommended in the UK. Follow local rules.'],
      figures: [
        { src: 'figures/exam-hip-ortolani.webp', caption: 'Newborn, normal: both hips flex and abduct equally without a click (66). Ortolani: the dislocated hip is reduced with a click and opens less (67).', credit: H('Figs. 66–67', '168') },
        { src: 'figures/exam-hip-telescoping.webp', caption: 'Telescoping: pull and push the femur while a thumb feels the greater trochanter move.', credit: H('Fig. 68', '168') }
      ],
      ref: 'apley10-hip-exam'
    }
  ],
  together: [
    { finding: 'Groin pain, pain with rotation, loss of internal rotation, fixed flexion (Thomas)', points: 'Arthritis of the hip joint', next: 'X-ray pelvis and hip. See Hip Osteoarthritis.' },
    { finding: 'Positive Trendelenburg, weak abductors', points: 'Muscle, nerve, lever or painful hip', next: 'Check power, X-ray, examine the L5 root.' },
    { finding: 'Teenager with limp or knee pain and loss of internal rotation', points: 'Slipped upper femoral epiphysis', next: 'Urgent senior review and X-ray.' },
    { finding: 'Side-of-hip pain, tender trochanter, tight Ober', points: 'Trochanteric bursitis or abductor tendon problem', next: 'Treat as soft tissue problem if the joint moves normally.' },
    { finding: 'Groin pain with the impingement test', points: 'Femoroacetabular impingement or labral tear', next: 'AP pelvis and cross-table lateral. MR arthrogram if unclear.' },
    { finding: 'Real leg shortening', points: 'Old growth plate injury, infection, polio', next: 'Find the cause with imaging.' },
    { finding: 'Back-of-pelvis pain with FABER, tender sciatic point', points: 'Sacroiliac joint or lumbar spine', next: 'Examine the spine. Straight leg raise.' },
    { finding: 'Newborn with a clunk or limited abduction', points: 'Developmental dysplasia of the hip', next: 'Refer to paediatric orthopaedics.' }
  ],
  refs: ['hoppenfeld-1976', 'apley10-hip-exam', 'varshney-eo-2016'],
  verify: [
    'The “Do not miss” list is standard first-aid teaching written for this guide. It is not quoted from one named guideline.',
    'Most of the technique text and every figure come from Hoppenfeld 1976. It is an old edition. It does not describe FABER, impingement tests or Stinchfield. Those use Essential Orthopedics, which names the tests but gives only brief methods.',
    'Normal ranges differ between books: internal rotation 35° (Hoppenfeld) and 40° (Apley, Figure 19.22). Please confirm the preferred values.',
    'Apley appears to give the true and apparent leg length landmarks the opposite way round to Hoppenfeld. We followed Hoppenfeld.',
    'The advice on what to do next is written from the books’ own statements plus standard first steps (X-ray, senior review). No guideline for the hip examination was opened.',
    'No sensitivity or specificity was found in our books for the Thomas, Trendelenburg, FABER or Ober tests, so none is shown.'
  ],
  gaps: [
    'FABER (Patrick) test figure.',
    'Impingement (FADIR) test figure.',
    'Hip muscle power test figures (Hoppenfeld Figs. 49–52 exist but were not cropped).',
    'Figures for gait patterns (antalgic, Trendelenburg) and for palpation of the trochanter and sciatic nerve (Hoppenfeld has them; not cropped in this pass).',
    'Stinchfield, log roll, scour and McCarthy tests: named in Essential Orthopedics without a method.'
  ]
};
