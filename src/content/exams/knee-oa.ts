import type { ExamGuide } from './types';

const H = (figs: string, page: string) => `Courtesy: Hoppenfeld S. Physical Examination of the Spine and Extremities (Appleton-Century-Crofts, 1976), ${figs}, p. ${page}.`;

export const kneeOaExam: ExamGuide = {
  id: 'knee-oa-examination',
  title: 'Knee Examination (Osteoarthritis)',
  topic: 'knee-osteoarthritis',
  alsoTopics: ['meniscal-tear'],
  summary: 'Alignment, swelling, movement, crepitus, ligaments, and the hip above',
  aliases: ['knee exam', 'knee clinical examination', 'knee pain', 'effusion', 'patellar tap', 'ballotable patella', 'bulge sign', 'varus', 'valgus', 'crepitus', 'fixed flexion', 'bounce home'],
  updated: '2026-12-11',
  order: [
    'Watch the patient walk and stand. Look at the leg alignment from the front and the side.',
    'Look for swelling, scars, redness and wasting of the thigh (quadriceps).',
    'Feel: warmth, tender joint line, bony edges (osteophytes), fluid.',
    'Test for fluid: ballotable patella or the milk test.',
    'Move: straighten fully (0°) and bend (about 135°). Feel for crepitus.',
    'Stress the ligaments: valgus and varus, drawer and Lachman (see the ACL guide).',
    'Always examine the hip and the spine. Pain from there can show up in the knee.'
  ],
  flags: [
    'Hot, red, swollen knee with fever: septic arthritis until proved otherwise. Do not wait for an X-ray. See Septic Arthritis.',
    'Sudden swelling after an injury, or a locked knee: ligament or meniscal injury, not simple wear and tear. See the ACL and Meniscal Tear topics.',
    'Pain at night, rest pain or a lump: think of a tumour or infection and ask for senior review.',
    'Knee pain with a normal knee: examine the hip and the spine.',
    'A hot knee in a patient with known gout or rheumatoid arthritis may be a flare. Infection must still be excluded.'
  ],
  recs: [
    { org: 'NICE NG226', strength: 'Standard', text: 'Diagnose osteoarthritis clinically, without imaging, in people aged 45 or over with activity-related joint pain and either no morning stiffness or stiffness lasting no more than 30 minutes.', ref: 'nice-ng226' }
  ],
  tests: [
    {
      id: 'knee-look', name: 'Walk, stand and look', alias: ['alignment', 'varus', 'valgus', 'bow legs', 'quadriceps wasting'], group: 'Look',
      quick: {
        finding: 'Bow-legged (varus) or knock-kneed (valgus) stance, knee that cannot fully straighten, swelling, thin thigh.',
        meaning: 'Osteoarthritis most often causes varus because the inner (medial) side wears first. A bent knee that will not straighten is an early sign.',
        next: 'Check whether the deformity corrects by hand. Ask for a standing X-ray if you are going to plan surgery.'
      },
      position: 'Patient undressed from the waist down (underwear may stay on). Standing, then walking.',
      steps: [
        'Watch the gait. The knee should be straight when the heel hits the floor. Watch how the patient takes off shoes and socks. Note any painful or awkward movement.',
        'Standing with the knees straight, look from the front. The kneecaps should be level. The shin normally leans slightly outwards (valgus) compared with the thigh. Look for bow legs (varus) or knock knees (valgus).',
        'Look from the side. The knee should be fully straight when standing. A knee that stays bent and cannot straighten on command is abnormal, mostly if only one side. A few degrees of backward bend (hyperextension) is normal if both sides match.',
        'Look for swelling. Swelling over the kneecap or tibial bump suggests a bursa. Swelling of the whole knee suggests fluid, blood or thickened lining (synovium) inside the joint.',
        'Look at the thigh. Compare the bulk of the thigh muscles (quadriceps), especially the inner part (vastus medialis).',
        'Look for scars.'
      ],
      positive: 'Varus or valgus deformity, a knee held bent, swelling, or a thin thigh on the painful side.',
      normal: 'Level kneecaps, a slight valgus lean, a straight knee in standing, and equal thigh bulk.',
      means: [
        'Varus is the commonest deformity in osteoarthritis, because the inner (medial) compartment is most often worn.',
        'Wasting of the quadriceps is usual in osteoarthritis, and is a target for exercise treatment.',
        'In early deformity the knee corrects by hand. Severe deformity becomes fixed, and cannot be corrected passively.'
      ],
      next: ['Test whether the deformity corrects (see the stress test below).', 'Quadriceps strengthening is part of the core treatment.'],
      pitfalls: ['A swelling that fills the dimples beside the kneecap tendon suggests fluid inside the joint. A swelling over the kneecap alone is a bursa.'],
      figures: [{ src: 'figures/exam-knee-varus-apley.webp', caption: 'Varus deformity of the left knee in osteoarthritis. The inner side of the joint has worn and the leg is bowed.', credit: 'Courtesy: Apley & Solomon’s System of Orthopaedics and Trauma, 10th ed. (CRC Press, 2018), Figure 20.31(a), p. 595.' }],
      ref: 'hoppenfeld-1976'
    },
    {
      id: 'knee-feel', name: 'Feel: warmth, joint line, bony edges', alias: ['palpation', 'joint line tenderness', 'osteophytes'], group: 'Feel',
      quick: {
        finding: 'Tender joint line, bony lumps at the edge of the joint (osteophytes), warmth.',
        meaning: 'Osteoarthritis. Marked warmth and redness suggest inflammation or infection.',
        next: 'Warm and red: look for infection or inflammatory arthritis. Otherwise a clinical diagnosis in the right age group.'
      },
      position: 'Patient sitting on the edge of the couch with the knee bent. You sit on a stool in front. A bed patient lies on the back with the knees at 90°.',
      steps: [
        'The knee is easier to feel when bent. The skin is tight over the bones and the muscles relax.',
        'Put your thumbs in the soft dips on each side of the kneecap tendon. Press in. You are now on the joint line.',
        'Slide your thumb down to the sharp edge of the medial tibial plateau (the shin bone’s top edge). Move up to the inner femoral condyle.',
        'Feel for small bony lumps (osteophytes) around the condyles.',
        'Repeat on the outer (lateral) side.',
        'Compare the warmth of the two knees with the back of your hand.'
      ],
      positive: 'Tenderness along the joint line, bony lumps, and warmth.',
      means: [
        'Small bony lumps (osteophytes) are often felt in osteoarthritis.',
        'A tender joint line in the right age group fits osteoarthritis. It also occurs with meniscal tears.',
        'Marked warmth and redness are not part of ordinary osteoarthritis. Look for infection, gout or an inflammatory arthritis.'
      ],
      next: ['Warm, red, painful: arrange blood tests and consider aspiration. See Septic Arthritis.', 'Matches the NICE description: diagnose clinically. No X-ray is needed for a typical case.'],
      pitfalls: ['A tender joint line alone does not prove a meniscal tear in an older patient with arthritis.'],
      ref: 'hoppenfeld-1976'
    },
    {
      id: 'knee-effusion', name: 'Fluid in the knee: ballotable patella and milk test', alias: ['patellar tap', 'effusion', 'bulge sign', 'swelling'], group: 'Special tests',
      quick: {
        finding: 'Large effusion: the kneecap bounces (ballotable). Small effusion: a bulge appears on the outer side when the inner side is tapped after milking.',
        meaning: 'Fluid in the joint: synovitis, blood after an injury, or infection.',
        next: 'Hot or after injury: consider aspiration and blood tests. Otherwise record and monitor.'
      },
      position: 'Patient on their back with the knee straight and the quadriceps relaxed.',
      steps: [
        'Large effusion: with the knee straight and the quadriceps relaxed, push the kneecap down into its groove and release quickly.',
        'If there is a large effusion, the kneecap floats on the fluid and bounces back against your finger. This is a ballotable (or floating) patella.',
        'Small effusion: keep the knee straight. Stroke the fluid from the pouch above the kneecap and from the outer side towards the inner side of the knee.',
        'When the fluid is on the inner side, tap the joint over the fluid. A fullness appears on the outer side as the fluid moves across.',
        'Compare with the other knee.'
      ],
      positive: 'The kneecap bounces on pushing (large effusion), or a bulge appears on the opposite side after milking (small effusion).',
      normal: 'No bounce, no bulge.',
      means: [
        'Fluid in the knee joint. It may be thickened lining (synovitis), blood, or pus.',
        'In osteoarthritis, an effusion is common and comes and goes.',
        'A knee that cannot fully straighten and does not “bounce home” may be blocked by fluid, a loose body or a torn meniscus.'
      ],
      next: ['Hot, red, painful, or with fever: arrange urgent assessment for infection.', 'After an injury, a large effusion within hours suggests blood in the joint (haemarthrosis).'],
      pitfalls: ['In a very large effusion, the bounce test works. In small effusions only the milk test works.'],
      figures: [
        { src: 'figures/exam-knee-ballot.webp', caption: 'Large effusion: push the kneecap down, it bounces back (ballotable patella).', credit: H('Fig. 70', '195') },
        { src: 'figures/exam-knee-minor-effusion.webp', caption: 'Small effusion: milk the fluid to the inner side (A, B), then tap it so a bulge appears on the outer side (C).', credit: H('Fig. 71 A, B, C', '196') }
      ],
      ref: 'hoppenfeld-1976'
    },
    {
      id: 'knee-rom', name: 'Range of movement: straight and bend', alias: ['fixed flexion deformity', 'bounce home test', 'terminal extension'], group: 'Move',
      quick: {
        finding: 'Cannot fully straighten (loses the last few degrees), or bends less than the other side.',
        meaning: 'Loss of the last few degrees of straightening is one of the earliest signs of osteoarthritis. A rubbery stop suggests fluid or a mechanical block.',
        next: 'Record extension and flexion angles for follow-up. A block at extension: think of a meniscal tear or loose body.'
      },
      position: 'Patient on their back with legs flat.',
      steps: [
        'Extension: hold the ankle and extend the knee. It should reach at least 0° (straight), or beyond into a few degrees of hyperextension. The movement should be smooth.',
        'Flexion: cup the heel and bend the knee as far as it will go. Note the gap between the heel and the buttock. Normal bending is about 135°. Compare both sides.',
        'Bounce-home test: with the heel cupped in your palm, bend the knee fully, then let it straighten passively. A normal knee extends fully with a sharp, springy end-point (it “bounces home”).',
        'If the knee falls short and stops with a rubbery feel, there is a block: fluid, a loose body, or a torn meniscus.'
      ],
      positive: 'Loss of the last degrees of extension, less bending than the other side, or a rubbery block in the bounce-home test.',
      normal: 'Extension 0° or a few degrees beyond. Flexion about 135°. The bounce-home test ends with a sharp end-point.',
      means: [
        'Loss of the last few degrees of straightening is one of the earliest signs of osteoarthritis. It is due to shortening of the back of the joint capsule.',
        'Movement becomes more limited with time and may be accompanied by crepitus.',
        'A rubbery block that stops the knee reaching full extension suggests a torn meniscus, a loose body, or a swollen joint.'
      ],
      next: ['Write down the extension and flexion in degrees for each knee.', 'Block with a locked knee after an injury: refer for MRI and senior review. See Meniscal Tear.'],
      pitfalls: ['Tight hamstrings and pain can limit straightening. Ask the patient to relax.'],
      figures: [{ src: 'figures/exam-knee-bounce-grind.webp', caption: 'Bounce-home test (64, 65): the knee should drop fully straight. Fluid in the joint stops it and it rebounds (66). The patellofemoral grinding test is shown at 67.', credit: H('Figs. 64–67', '194') }],
      ref: 'hoppenfeld-1976'
    },
    {
      id: 'knee-grind', name: 'Patellofemoral grinding test', alias: ['patellar grind', 'crepitus', 'chondromalacia'], group: 'Special tests',
      quick: {
        finding: 'Roughness (crepitus) and pain as the kneecap slides under your fingers while the quadriceps tightens.',
        meaning: 'Rough surface under the kneecap or its groove. Pain on stairs or rising from a chair fits.',
        next: 'Ask about stairs and rising from a chair. Quadriceps exercise.'
      },
      position: 'Patient on their back with the legs relaxed in the neutral position.',
      steps: [
        'Push the kneecap down (towards the foot) in its groove on the thigh bone.',
        'Ask the patient to tighten the quadriceps.',
        'Feel and resist the kneecap as it moves under your fingers.',
        'Ask where the pain is. Compare with the other side.',
        'See Figure 67 in the range of movement card.'
      ],
      positive: 'Grinding or roughness, with pain.',
      normal: 'The kneecap glides smoothly and painlessly.',
      means: [
        'The surfaces under the kneecap and the groove are rough: chondromalacia, bone and cartilage damage, or osteoarthritis of the patellofemoral joint.',
        'Patients mostly complain on stairs and when getting up from a chair. The rough back of the kneecap is pushed against the groove.',
        'When the kneecap joint is the main one affected, the pain is worse on stairs than on the flat.'
      ],
      next: ['Explain the link with stairs and chairs.', 'Quadriceps strengthening and activity advice are the starting point.'],
      pitfalls: ['Crepitus can be present without pain. Count it only if it matches the patient’s pain.'],
      ref: 'hoppenfeld-1976'
    },
    {
      id: 'knee-stress', name: 'Valgus and varus stress', alias: ['collateral ligaments', 'MCL', 'LCL', 'correctable deformity'], group: 'Special tests',
      quick: {
        finding: 'The joint opens up (gaps) on the inner side with valgus stress or on the outer side with varus stress.',
        meaning: 'Damage to the medial or lateral collateral ligament. In arthritis, shows whether a deformity corrects by hand.',
        next: 'Ligament injury after trauma: see the ACL topic. Otherwise record whether the deformity corrects.'
      },
      position: 'Patient on their back with the knee slightly bent, just enough to unlock it from full straight.',
      steps: [
        'Hold the ankle with one hand. Put your other hand around the knee with the heel of your hand against the head of the fibula.',
        'Medial ligament: push the knee inwards and the ankle outwards (valgus stress). Feel the inner joint line for gapping.',
        'Lateral ligament: swap hands. Push the knee outwards and the ankle inwards (varus stress). Feel the outer joint line.',
        'If you cannot reach round the knee, hold the foot against your side to use your body as a lever and keep both hands free.',
        'A gap may be both palpable and visible. On release, the thigh and shin bones may clunk together.',
        'Test at nearly straight and at 30° of bend. Compare with the other side.'
      ],
      positive: 'Gapping or much more movement than the other side, with or without pain.',
      normal: 'A firm stop on both sides, the same as the other knee.',
      means: [
        'Gapping on the inner side means a medial collateral ligament injury. Most ligament injuries of the knee occur on the medial side.',
        'In arthritis, a deformity that corrects with this stress is still correctable. A fixed deformity does not correct.',
        'An isolated lateral ligament tear may have little effect on stability.'
      ],
      next: ['After trauma, check the cruciate ligaments too. See the ACL examination guide.', 'Record the deformity as correctable or fixed. It matters when planning treatment.'],
      pitfalls: ['A painful knee tightens up. Be gentle and compare with the good side.'],
      figures: [{ src: 'figures/exam-knee-collateral.webp', caption: 'Valgus stress opens the inner side (44). Varus stress opens the outer side (45).', credit: H('Figs. 44–45', '185') }],
      ref: 'hoppenfeld-1976'
    },
    {
      id: 'knee-hip', name: 'Check the hip and spine', alias: ['referred pain', 'hip pain in the knee'], group: 'Special tests',
      quick: {
        finding: 'Hip movement is painful or restricted, or the spine reproduces the leg pain.',
        meaning: 'Pain can be sent to the knee from the hip, the lower back, and sometimes the foot.',
        next: 'Do the hip examination (see Hip Examination).'
      },
      position: 'Patient lying down.',
      steps: [
        'Examine the joint above and the joint below every time.',
        'Do the hip: rotation and flexion. See the Hip Examination guide.',
        'Check the lower back for a nerve cause. Check the foot and ankle if needed.'
      ],
      positive: 'Painful or stiff hip, or a spine or foot problem matching the symptoms.',
      means: [
        'A slipped disc in the lower back or osteoarthritis of the hip can send pain to the knee.',
        'Foot problems such as ligament sprains or infection can sometimes show up in the knee.'
      ],
      next: ['If the knee looks normal but is painful, examine the hip and spine first.'],
      pitfalls: ['In children, hip pain often presents as knee pain. Always examine the hip.'],
      ref: 'hoppenfeld-1976'
    }
  ],
  together: [
    { finding: 'Over 45, activity-related pain, short morning stiffness (30 minutes or less)', points: 'Knee osteoarthritis (NICE: clinical diagnosis)', next: 'No X-ray needed. Start core treatment. See Knee Osteoarthritis.' },
    { finding: 'Varus deformity, wasted quadriceps, loss of the last degrees of extension', points: 'Medial compartment osteoarthritis', next: 'Quadriceps exercise, weight advice. Standing X-ray if surgery is planned.' },
    { finding: 'Hot, red, swollen knee, fever', points: 'Septic arthritis or inflammatory flare', next: 'Urgent blood tests and aspiration. See Septic Arthritis.' },
    { finding: 'Locked knee, block to straightening, injury', points: 'Meniscal tear or loose body', next: 'MRI and senior review. See Meniscal Tear.' },
    { finding: 'Gaps with valgus or varus stress after injury', points: 'Collateral ligament injury', next: 'Examine the cruciates. See the ACL examination guide.' },
    { finding: 'Painful knee, normal knee examination', points: 'Referred pain from hip or spine', next: 'Examine the hip and lower back.' }
  ],
  refs: ['hoppenfeld-1976', 'apley10-ch20', 'nice-ng226'],
  verify: [
    'The “Do not miss” list is standard first-aid teaching written for this guide. It is not quoted from one named guideline.',
    'Technique text and all figures but one come from Hoppenfeld 1976, an old edition. Check that the effusion and range-of-movement wording matches current local teaching.',
    'The earliest-sign statement (loss of the last few degrees of extension, due to the posterior capsule) is from Apley 10e ch. 20, p. 595.',
    'The NICE NG226 statement was taken from the NICE guideline already used in the Knee Osteoarthritis topic. Its wording was not re-read on the NICE page.',
    'The guide gives no sensitivity or specificity because none of our books states them for these knee tests.',
    'The next-step advice is written from the books’ own statements plus standard first steps (blood tests, aspiration, senior review). No guideline for these steps was opened.'
  ],
  gaps: [
    'Figures for walk and stand alignment from Hoppenfeld (Figs. 1 and 2, p. 172) were not cropped.',
    'Palpation figures (Hoppenfeld Figs. 3–14) were not cropped.',
    'Photograph of hip-to-knee referred pain (Hoppenfeld Fig. 72, p. 196) was not cropped.',
    'Joint line tenderness is mentioned in Apley and NICE but its sensitivity for osteoarthritis was not found in our books.'
  ]
};
