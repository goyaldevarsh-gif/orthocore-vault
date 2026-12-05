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
    checkpoints: ['Special-test descriptions are standard teaching; accuracy figures are deliberately not quoted. Consultant to confirm the preferred set.']
  },
  references: ['rockwood10', 'campbell14'],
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
        { t: 'table', caption: 'Ligament tests', head: ['Test', 'Position and method', 'Positive means'], rows: [
          ['Lachman', 'Knee in about 20–30° flexion; stabilise the femur and pull the tibia forward.', 'Increased forward translation with a soft or absent end-point: ACL injury.'],
          ['Anterior drawer', 'Knee at 90°, foot stabilised; pull the tibia forward.', 'Increased forward translation: ACL injury (less sensitive than Lachman).'],
          ['Posterior drawer', 'Knee at 90°; push the tibia backward.', 'Increased backward translation: PCL injury.'],
          ['Posterior sag sign', 'Hip and knee at 90°, with the legs supported; look at the tibial contour.', 'Tibia sags back: PCL injury.'],
          ['Pivot shift', 'Extended knee with valgus and internal rotation, then flexed.', 'A clunk or shift as the tibia reduces: ACL deficiency.'],
          ['Valgus stress', 'At 0° and 30° flexion; apply a valgus force.', 'Opening at 30°: MCL; at 0° as well: more extensive injury.'],
          ['Varus stress', 'At 0° and 30° flexion; apply a varus force.', 'Opening at 30°: LCL; at 0° as well: more extensive injury.']
        ] },
        { t: 'table', caption: 'Meniscal and patellofemoral tests', head: ['Test', 'Position and method', 'Positive means'], rows: [
          ['McMurray', 'Fully flex the knee, rotate the tibia, then extend while keeping rotation and varus/valgus.', 'Pain or a palpable click on the joint line: meniscal tear.'],
          ['Thessaly', 'Patient stands on the injured leg with the knee flexed about 20° and rotates the body.', 'Pain or locking along the joint line: meniscal tear.'],
          ['Joint-line tenderness', 'Palpate medial and lateral joint lines with the knee flexed.', 'Tenderness supports a meniscal problem; confirm with other tests.'],
          ['Patellar tap / effusion test', 'Empty the suprapatellar pouch, then tap the patella.', 'A tap or fluid wave: effusion.'],
          ['Patellar apprehension', 'Knee near extension; push the patella laterally.', 'Apprehension or guarding: patellar instability.']
        ] },
        { t: 'warning', text: 'No single test is perfect. Combine them with the history and imaging, and remember that pain or guarding can make tests falsely negative.' }
      ],
      refs: ['rockwood10', 'campbell14']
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
