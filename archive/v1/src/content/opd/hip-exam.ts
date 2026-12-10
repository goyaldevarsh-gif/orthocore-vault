import type { Topic } from '../types';
import { DRAFT } from '../review';

export const hipExam: Topic = {
  id: 'hip-examination',
  dept: 'opd',
  title: 'Hip Examination and Special Tests',
  summary: 'Deformity (Thomas test), true and apparent limb length, stability tests (Trendelenburg, telescopy, Narath, Barlow/Ortolani), contracture tests and impingement tests.',
  aliases: ['Thomas test', 'Trendelenburg', 'telescopy', 'Narath', 'Barlow', 'Ortolani', 'Ely', 'Ober', 'FAIR', 'FADDIR', 'FABER', 'FIR', 'HABER', 'Stinchfield', 'Galeazzi', 'Allis sign', 'Bryant triangle', 'limb length', 'fixed flexion deformity', 'hip impingement', 'DDH', 'piriformis'],
  tags: ['OPD', 'hip', 'examination', 'special tests'],
  order: 4,
  review: {
    ...DRAFT,
    checkpoints: ['Methods follow Pandey & Shah, Musculoskeletal Examination 2e, Ch. 7 (pp. 216-237); consultant to confirm the preferred set.']
  },
  references: ['pandey2022', 'rockwood10', 'campbell14'],
  related: ['msk-exam-approach', 'knee-examination', 'dislocations', 'neurovascular-assessment'],
  sections: [
    {
      id: 'overview',
      kind: 'overview',
      title: 'Overview',
      quick: [
        { t: 'steps', items: [
          { title: 'Look', text: 'Gait, posture, lumbar lordosis, pelvic level (both ASIS), scars, wasting of thigh and calf.' },
          { title: 'Deformity', text: 'Flexion deformity (Thomas test), abduction or adduction deformity (ASIS level), rotation.' },
          { title: 'Length', text: 'Apparent and true limb length with the pelvis squared; locate the shortening (Bryant triangle, Galeazzi).' },
          { title: 'Feel and move', text: 'Tenderness, trochanter position, range of flexion, rotation, abduction and adduction against the normal side.' },
          { title: 'Special tests', text: 'Stability, contracture, impingement (below).' },
          { title: 'Joint above and below', text: 'Spine and knee; neurovascular status.' }
        ] },
        { t: 'pearl', text: 'A fixed flexion deformity of the hip hides behind increased lumbar lordosis. Remove the lordosis (Thomas test) before you measure it.' },
        { t: 'redflag', title: 'Do not miss', items: [
          'Acute fracture or dislocation: never do a telescopy test',
          'Hip pain in a child with a limp: slipped capital femoral epiphysis, septic arthritis or Perthes disease until excluded',
          'Hip and knee pain together: examine both; hip disease can present as knee pain'
        ] }
      ]
    },
    {
      id: 'tests',
      kind: 'assessment',
      title: 'Deformity and Length',
      quick: [
        { t: 'table', head: ['Test', 'Method', 'Reading it'], rows: [
          ['Thomas hip flexion test', 'Supine on a hard couch. Flex the normal hip (knee bent) just until the lumbar lordosis is flat (your fingers are gripped). The affected thigh lifts as the deformity unmasks.', 'The angle of the affected thigh from the couch is the true fixed flexion deformity. Stop flexing the normal hip as soon as the lordosis disappears.'],
          ['Bilateral flexion deformity', 'Supine with legs over the couch edge, flex hips one at a time; or Staheli prone extension (pelvis held, extend each hip until the pelvis moves).', 'Staheli is easier in children; the angle with the horizontal is the deformity.'],
          ['ASIS level', 'Compare both ASIS.', 'Affected ASIS lower: abduction deformity. Higher: adduction deformity. Square the pelvis before measuring true length.'],
          ['Bryant triangle', 'Pelvis squared. Drop a plumb line from the ASIS and measure the horizontal distance to the tip of the greater trochanter on each side.', 'Difference in this distance: supratrochanteric shortening. No difference: infratrochanteric shortening.'],
          ['Galeazzi / Allis', 'Supine, hips 45°, knees 90°; look at the knee levels from the front and the side.', 'Lower knee on the short side. Femurs parallel with different knee levels: tibial shortening. Tibiae parallel: femoral shortening.']
        ] }
      ],
      refs: ['pandey2022']
    },
    {
      id: 'special',
      kind: 'assessment',
      title: 'Special Tests',
      quick: [
        { t: 'table', caption: 'Stability', head: ['Test', 'Method', 'Reading it'], rows: [
          ['Telescopy (piston)', 'Supine, hip and knee 90°, hip adducted 10°; thumb on the ASIS, fingers on the greater trochanter; push and pull along the femur.', 'Trochanter moves under 1 cm normally; up to 4–5 cm in a broken neck or nonunion, chronic posterior dislocation or DDH. Never in an acute fracture or dislocation.'],
          ['Trendelenburg', 'Stand behind; the patient stands on the affected leg for 30 seconds. Needs at least 15° of free abduction and adduction and pain-free single-leg stance.', 'The normal side pelvis dips: weak or failing abductors (dislocation, DDH, femoral neck fracture or nonunion, coxa vara, abductor paralysis). Assisted version (kneeling method) if the patient cannot stand.'],
          ['Narath vascular sign', 'Palpate the femoral pulse against the head, 1–2 cm inferolateral to the mid-inguinal point.', 'Pulse feeble or absent against a posteriorly dislocated or subluxed head. Difficult in obese patients.'],
          ['Barlow', 'Infant supine, hips 90°; thumb on the medial thigh, fingers on the trochanter; adduct with gentle downward pressure.', 'Head can be pushed out of the socket: dislocatable hip (DDH).'],
          ['Ortolani', 'Hips and knees 90°; abduct with gentle traction while lifting the trochanter forward.', 'Click as the head reduces: relocatable dislocated hip (DDH).']
        ] },
        { t: 'table', caption: 'Contracture', head: ['Test', 'Method', 'Reading it'], rows: [
          ['Ely', 'Prone; flex the knee with the hip extended.', 'The hip rises into flexion before the heel touches the buttock: rectus femoris contracture.'],
          ['Ober', 'Side-lying, normal hip flexed; abduct and slightly extend the upper leg, then let it drop.', 'Leg stays abducted: tight IT band or tensor fasciae latae (also gluteus maximus).'],
          ['FAIR (piriformis)', 'Side-lying, hip 60° flexed, knee 90°; adduct and internally rotate.', 'Buttock pain over the piriformis: tight piriformis.']
        ] },
        { t: 'table', caption: 'Impingement and intra-articular pain', head: ['Test', 'Method', 'Reading it'], rows: [
          ['FADDIR', 'Supine; flex hip 90°, adduct, internally rotate.', 'Anterior or groin pain: anterior impingement. Highly sensitive, not specific. Posterior pain suggests dysplasia or a tight piriformis.'],
          ['FIR', 'Hip 90° flexed and internally rotated; note the range.', 'Painful end range with less than 20° internal rotation: specific for anterior impingement.'],
          ['FABER', 'Figure-of-four; press down on the knee.', 'Hip pain: anterolateral problem. Pain over the sacroiliac joint: SI pathology. A shorter epicondyle-to-couch distance suggests capsular tightness.'],
          ['HABER', 'Hip hangs over the couch edge; abduct, externally rotate and extend with downward force at the knee.', 'Posterior hip pain: posterior impingement. Anterior pain suggests dysplasia.'],
          ['Stinchfield', 'Active straight-leg raise to 30° against resistance above the knee.', 'Pain in the groin, thigh, buttock or knee: intra-articular hip pathology. Back or SI pain is not a positive.']
        ] },
        { t: 'warning', text: 'No single test is perfect. Combine them with the history and imaging.' }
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
            q: 'In the Thomas test, when should you stop flexing the normal hip?',
            options: ['At 90°', 'As soon as the lumbar lordosis is obliterated', 'When the patient complains', 'When the knee touches the chest'],
            answer: 1,
            explain: 'Further flexion tilts the pelvis back and exaggerates the apparent deformity.'
          },
          {
            q: 'The unaffected side of the pelvis dips when the patient stands on the affected leg. What is this?',
            options: ['Negative Trendelenburg', 'Positive Trendelenburg', 'Positive Ober', 'Positive Ely'],
            answer: 1,
            explain: 'The abductors of the weight-bearing side fail to hold the pelvis level.'
          },
          {
            q: 'In which situation must a telescopy test never be done?',
            options: ['DDH', 'Chronic posterior dislocation', 'An acute fracture or dislocation', 'Femoral neck nonunion'],
            answer: 2,
            explain: 'The push-pull force can displace an acute fracture or dislocation.'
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
          'Flatten the lordosis before measuring flexion deformity.',
          'Square the pelvis before measuring true length.',
          'Trendelenburg: abductors; telescopy: unstable lever; Narath: dislocated head.',
          'Impingement tests: FADDIR (sensitive), FIR (specific), FABER, HABER.'
        ] }
      ]
    }
  ]
};
