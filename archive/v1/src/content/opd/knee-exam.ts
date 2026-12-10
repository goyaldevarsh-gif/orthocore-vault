import type { Topic } from '../types';
import { DRAFT } from '../review';

export const kneeExam: Topic = {
  id: 'knee-examination',
  dept: 'opd',
  title: 'Knee Examination and Special Tests',
  summary: 'Look, feel, move, then the ligament, meniscal and patellar tests: purpose, position, method, and what a positive result means.',
  aliases: ['Lachman', 'anterior drawer', 'posterior drawer', 'pivot shift', 'McMurray', 'valgus stress', 'varus stress', 'patellar tap', 'patellar apprehension', 'knee effusion', 'ACL test', 'meniscus test', 'collateral ligament', 'sag sign', 'Thessaly', 'Apley'],
  tags: ['OPD', 'knee', 'examination', 'special tests', 'ligament', 'meniscus'],
  order: 2,
  review: {
    ...DRAFT,
    checkpoints: ['Tests and interpretations follow Pandey & Shah, Musculoskeletal Examination 2e, Ch. 8 (pp. 283-295); consultant to confirm the preferred set.']
  },
  references: ['pandey2022', 'rockwood10', 'campbell14'],
  related: ['msk-exam-approach', 'dislocations', 'neurovascular-assessment'],
  sections: [
    {
      id: 'overview',
      kind: 'overview',
      title: 'Overview',
      quick: [
        { t: 'steps', items: [
          { title: 'Look', text: 'Standing and lying: alignment (varus or valgus), swelling, wasting of quadriceps, scars, gait.' },
          { title: 'Feel', text: 'Warmth, effusion, joint line tenderness, patellar tenderness, popliteal fossa.' },
          { title: 'Move', text: 'Flexion, extension (look for a lag or fixed flexion), patellar tracking.' },
          { title: 'Special tests', text: 'Ligaments, menisci, patellofemoral joint (below).' },
          { title: 'Joint above and below', text: 'Hip movement and spine; foot and ankle.' },
          { title: 'Neurovascular', text: 'Distal pulses, common peroneal nerve, sensation.' }
        ] },
        { t: 'redflag', title: 'After trauma, think', items: [
          'A knee dislocated and spontaneously reduced: popliteal artery injury',
          'A hot, swollen knee with fever: septic arthritis',
          'Inability to straight-leg-raise: extensor mechanism injury or patellar/quadriceps rupture',
          'Large haemarthrosis soon after injury: ACL tear or fracture'
        ] }
      ]
    },
    {
      id: 'tests',
      kind: 'assessment',
      title: 'Special Tests',
      quick: [
        { t: 'p', text: 'Start with the ligament tests on the normal knee, then the injured knee, and compare translation and the end-feel (soft or hard). Source: Pandey & Shah, Ch. 8, pp. 283–295.' },
        { t: 'table', caption: 'ACL tests', head: ['Test', 'Position and method', 'Reading it'], rows: [
          ['Anterior drawer', 'Supine, knee 90°, hip 45°; sit lightly on the forefoot, thumbs on the joint line, hamstrings relaxed; pull the tibia forward.', 'More forward translation than the other knee: ACL. Done with the leg in 15° external or 30° internal rotation it looks at the anteromedial or anterolateral rotatory instability.'],
          ['Lachman', 'Supine, knee extended then brought to 15–20° flexion; stabilise the thigh and pull the tibia forward. If the thigh is large or painful, rest it on your own thigh (modified Lachman).', 'Positive if translation is more than about 3 mm with a soft end-point. More sensitive than the drawer test and useful in acute injuries where the knee cannot flex to 90°.'],
          ['Pivot shift (MacIntosh)', 'Supine; hold the ankle, finger below the fibular head; internally rotate the leg, apply valgus, and flex the knee slowly.', 'The subluxed lateral plateau reduces with a click, jump or glide at 20–30° flexion. The most specific test for ACL tear, but needs an intact MCL and IT band and often cannot be elicited in a guarded patient.'],
          ['Lelli (lever sign)', 'Supine, legs extended; fist under the upper calf, downward jerk on the lower thigh.', 'Intact ACL: heel lifts off the couch. Torn ACL: heel does not lift. Easy to do in acute settings.']
        ] },
        { t: 'table', caption: 'PCL tests', head: ['Test', 'Position and method', 'Reading it'], rows: [
          ['Posterior sag sign', 'Supine, knees 90°, hips 45°; look from the side along the shin.', 'Tibia sags back so the line touches the patella (a pen along the shin touches the patella): PCL tear. Always start here.'],
          ['Posterior drawer', 'Supine, hip 45°, knee 90°; push the tibia backward and pull it forward; feel the normal anterior step-off of the tibia.', 'Step-off lost and extra posterior shift: PCL tear. More than about 10 mm suggests a complete (grade III) tear; more than 12 mm raises the suspicion of posterolateral corner injury.'],
          ['Godfrey', 'Both hips and knees at 90° with the heels supported at the same level; look from the side.', 'Tibia sags under gravity with a torn PCL.'],
          ['Quadriceps active', 'Supine, knee 90°, foot anchored; patient tries to extend the knee.', 'The sagged tibia moves forward visibly when the quadriceps contracts.']
        ] },
        { t: 'table', caption: 'Collateral and posterolateral tests', head: ['Test', 'Position and method', 'Reading it'], rows: [
          ['Valgus stress (MCL)', 'Test at 0° and at 30° flexion; fulcrum at the lateral femoral condyle, fingers on the medial joint line.', 'Opening at 30° only: isolated MCL. Opening at 0° as well: posteromedial complex and cruciates too. Opening: 0–2 mm normal, 3–5 mild, 6–10 moderate, over 10 severe.'],
          ['Varus stress (LCL)', 'Same, at 0° and 30°; fulcrum on the medial side, thumb on the lateral joint line.', 'Opening at 30° only: LCL alone. Opening at 0° as well: posterolateral structures and cruciates too.'],
          ['External rotation (Swain)', 'Sitting, knee 90°; hold the heel and rotate the tibia externally.', 'Sudden medial joint-line pain: MCL complex injury.'],
          ['External rotation recurvatum', 'Supine; lift both legs by the great toes.', 'Hyperextension with external rotation and varus on the injured side: posterolateral corner injury. A heel height difference over about 2.5 cm may indicate posterior capsule injury.']
        ] },
        { t: 'table', caption: 'Meniscal tests', head: ['Test', 'Position and method', 'Reading it'], rows: [
          ['McMurray — medial', 'Supine; patient flexes the knee as far as is comfortable (do not force it); externally rotate the leg, apply valgus, and extend (mnemonic VALER).', 'Pain or a click on the medial joint line. The point in the arc suggests the part of the meniscus, though this is rarely used in practice.'],
          ['McMurray — lateral', 'As above but internally rotate and apply varus while extending (VARIN).', 'Pain or a click on the lateral joint line.'],
          ['Thessaly', 'Patient stands on the injured leg, knee about 20° flexed, held by your hands; rotates the body in and out three times.', 'Pain or a popping sensation on the medial or lateral joint line: meniscal tear. Described as the most sensitive and specific of these tests.'],
          ['Apley', 'Prone, knee 90°, thigh anchored. Distraction with rotation: pain suggests ligament injury. Compression with rotation: pain suggests meniscus.', 'Not routinely done: it can aggravate a tear, and patellofemoral pain can confuse it.'],
          ['Payr', 'Sit cross-legged and press gently on the knee (needs painless flexion to 90°).', 'Medial joint-line pain: posterior horn of the medial meniscus.']
        ] },
        { t: 'table', caption: 'Patella', head: ['Test', 'Position and method', 'Reading it'], rows: [
          ['Patellar tap', 'Empty the suprapatellar pouch, then tap the patella.', 'A tap against the femur: effusion.'],
          ['Fairbank apprehension', 'Supine, knee extended; push the patella laterally with the thumb while flexing from 0° to 30° and back.', 'Apprehension, guarding or sudden pain: lateral patellar instability (insufficient MPFL). Instability beyond 30° suggests trochlear dysplasia.']
        ] },
        { t: 'pearl', text: 'O\'Donoghue triad: acute ACL, MCL and medial meniscus injury. In acute injuries lateral meniscus tears are actually more common than medial.' },
        { t: 'warning', text: 'No single test is perfect. Combine them with the history and imaging, and remember that pain or guarding can make tests falsely negative.' }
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
            q: 'Which test is generally preferred to examine the ACL in an acute, swollen knee?',
            options: ['Lachman', 'McMurray', 'Valgus stress', 'Patellar tap'],
            answer: 0,
            explain: 'Lachman is done near extension, where hamstring guarding is lower and a swollen knee is easier to test.'
          },
          {
            q: 'A tibia that sags backward with hips and knees flexed to 90° suggests injury to which structure?',
            options: ['ACL', 'PCL', 'MCL', 'Medial meniscus'],
            answer: 1,
            explain: 'A posterior sag indicates posterior cruciate ligament insufficiency.'
          },
          {
            q: 'A knee opens on valgus stress at 30° but not at 0°. What is injured?',
            options: ['Isolated MCL', 'ACL only', 'Patellar tendon', 'Lateral meniscus'],
            answer: 0,
            explain: 'Opening at 30° and not at 0° points to an isolated MCL injury; opening at 0° suggests a more extensive combined injury.'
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
          'Look, feel, move, then tests.',
          'Lachman for ACL; posterior drawer or sag for PCL; stress tests at 0° and 30° for collaterals.',
          'McMurray, Thessaly and joint-line tenderness for menisci.',
          'Spontaneously reduced knee dislocation: check the popliteal artery.'
        ] }
      ]
    }
  ]
};
