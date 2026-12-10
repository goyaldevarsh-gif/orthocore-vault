import type { Topic } from '../types';
import { DRAFT } from '../review';

export const femurApproaches: Topic = {
  id: 'femur-approaches',
  dept: 'anatomy',
  title: 'Surgical Approaches to the Femur',
  summary: 'Lateral, posterolateral, anteromedial and minimal access approaches, with the entry points for antegrade and retrograde nailing and the vessels you must control.',
  aliases: ['lateral approach femur', 'Henry approach', 'Thompson approach', 'Marcy posterolateral', 'distal femur approach', 'antegrade nail entry', 'retrograde nail entry', 'piriformis entry', 'trochanteric entry', 'perforating arteries', 'intertrochanteric approach', 'DHS approach', 'supracondylar femur plating', 'vastus lateralis split'],
  tags: ['approaches', 'femur', 'anatomy', 'OT', 'nailing'],
  order: 2,
  review: {
    ...DRAFT,
    checkpoints: ['Facts paraphrased from Hoppenfeld, deBoer and Buckley, Surgical Exposures in Orthopaedics 4e, Ch. 9 (pp. 463-508); consultant to confirm against the unit\'s preferred technique. Figures are not reproduced.']
  },
  references: ['hoppenfeld4'],
  related: ['hip-approaches', 'ot-checklist-positioning', 'external-fixation', 'thomas-splint-traction'],
  sections: [
    {
      id: 'overview',
      kind: 'overview',
      title: 'Overview',
      quick: [
        { t: 'p', text: 'The four basic approaches to the femoral shaft (lateral, posterolateral, anterolateral, anteromedial) all go through parts of quadriceps. Only the posterolateral uses an internervous plane. Splitting the muscle is acceptable because the femoral nerve divides high in the thigh, so more distal fibres are not denervated. The posterior approach is kept for exploring the sciatic nerve or when skin problems rule out the others. Most femoral shaft fractures are now nailed by a closed technique.' },
        { t: 'table', head: ['Approach', 'Main use', 'Plane', 'Danger'], rows: [
          ['Lateral', 'Intertrochanteric fracture fixation (the most common approach in orthopaedics), subtrochanteric and shaft fractures, osteotomy, biopsy. Extensile to the whole shaft.', 'None: vastus lateralis is split.', 'Perforating branches of profunda femoris: blood loss, rarely life-threatening.'],
          ['Posterolateral', 'Distal two thirds, supracondylar fractures; ideal for the distal third.', 'Along the lateral intermuscular septum; part of vastus lateralis origin is still detached.', 'Perforating arteries tearing flush with the septum; superior lateral geniculate vessels.'],
          ['Anteromedial', 'Distal two thirds and knee: medial plating of intra-articular distal femoral fractures.', 'Between rectus femoris and vastus medialis; vastus intermedius split.', 'Medial superior genicular artery; vastus medialis attachment to the patella.'],
          ['Minimal access distal femur', 'Plating of distal femoral fractures through two windows (lateral parapatellar below, lateral femoral shaft above).', 'Epi-periosteal tunnel between the windows.', 'Superior genicular vessels; always use imaging.']
        ] }
      ],
      refs: ['hoppenfeld4']
    },
    {
      id: 'lateral',
      kind: 'surgical',
      title: 'Lateral Approach',
      quick: [
        { t: 'steps', items: [
          { title: 'Position', text: 'Trochanteric fractures: supine on an orthopaedic (traction) table, leg internally rotated 15° to cancel femoral neck anteversion and bring the lateral surface into a true lateral view. Shaft surgery: lateral position with the limb up, bony prominences of the lower limb padded, pillows between the knees and malleoli. Any case using an image intensifier needs the orthopaedic table.' },
          { title: 'Incision', text: 'Longitudinal from the middle of the greater trochanter down the lateral thigh over the femur. Length depends on the job; image guidance allows a much shorter incision.' },
          { title: 'Fascia', text: 'Incise fascia lata in line. In about one third of patients the tensor fasciae latae extends below the trochanter and must be split in line to expose vastus lateralis.' },
          { title: 'Muscle', text: 'Incise the fascia over vastus lateralis, pass a retractor over the front of the shaft and another through the same gap to the back, and spread them to split the muscle bluntly. Coagulate the vessels that cross the field before they are avulsed.' }
        ] },
        { t: 'pearl', text: 'Split the muscle with a blunt instrument rather than cutting it straight through with a knife: the perforating arteries are easier to see and control.' }
      ],
      refs: ['hoppenfeld4']
    },
    {
      id: 'distal',
      kind: 'surgical',
      title: 'Posterolateral, Anteromedial and Distal Femur',
      quick: [
        { t: 'redflag', title: 'Remember', items: [
          'Posterolateral: perforating arteries pierce the lateral intermuscular septum. Ligate or coagulate them one by one as you go; if torn flush with the septum they retract behind it and bleed out of control',
          'Anteromedial: repair the vastus medialis carefully at closure or the patella may subluxate laterally; the upper third is better exposed by a lateral approach because the femoral vessels and nerve intrude',
          'Superior lateral and medial superior genicular vessels cross the femur above the condyles: ligate, or a large haematoma follows',
          'Posterior approach: the sciatic nerve lies medial to biceps proximally; identify and protect it distally'
        ] },
        { t: 'p', text: 'The posterolateral approach can extend up to the greater trochanter or down into a lateral parapatellar approach to see the whole distal femur, used for intra-articular fractures. For the distal femoral minimal access approach, an external fixator or distraction clamp on the lateral femur and tibia opens the lateral knee for articular visualisation.' }
      ],
      refs: ['hoppenfeld4']
    },
    {
      id: 'nailing',
      kind: 'surgical',
      title: 'Minimal Access for Nailing',
      quick: [
        { t: 'table', head: ['Nail', 'Entry', 'Watch for'], rows: [
          ['Antegrade (proximal femur)', 'Decided radiographically from the nail design and the patient. The piriform fossa is the nearest landmark but cannot be palpated and does not always line up with the canal in both planes. For straight nails, a line down from the anterior superior iliac spine crossed with a line along the lateral femur marks the skin; split gluteus maximus fibres.', 'Entry too lateral: varus at a proximal-third fracture with a rigid nail, and an iatrogenic medial cortex fracture. Entry too medial: a vertical basicervical neck fracture and damage to the head blood supply (avascular necrosis). Superior gluteal nerve through gluteus medius.'],
          ['Retrograde (distal femur)', 'Supine on a radiolucent table, a large triangular ridge under the knee to flex it 90°, sandbag under the ipsilateral buttock so the patella faces forward. 3 cm longitudinal incision about 1 cm from the medial border of the patella, starting 2 cm above its lower pole; through the medial retinaculum and synovium (no internervous plane).', 'Posterior cruciate ligament insertion at the medial condyle if the entry is wrong; infrapatellar branch of the saphenous nerve if the incision goes distally.']
        ] },
        { t: 'warning', text: 'Use image guidance in every minimal access approach. A short incision gives less soft tissue damage but less visualisation, so the anatomy has to be in your head.' }
      ],
      refs: ['hoppenfeld4']
    },
    {
      id: 'practice',
      kind: 'detail',
      title: 'Test Yourself',
      detailed: [
        { t: 'quiz', items: [
          {
            q: 'Which femoral approach uses an internervous plane?',
            options: ['Lateral', 'Posterolateral', 'Anterolateral', 'Anteromedial'],
            answer: 1,
            explain: 'Only the posterolateral approach follows an internervous plane; the others split quadriceps muscle.'
          },
          {
            q: 'An antegrade nail entry point that is too medial risks:',
            options: ['Varus at the fracture', 'Vertical basicervical neck fracture and avascular necrosis', 'Peroneal nerve injury', 'Patellar subluxation'],
            answer: 1,
            explain: 'Too lateral gives varus and a medial cortex fracture; too medial threatens the neck and the head blood supply.'
          },
          {
            q: 'Why is repair of vastus medialis important after the anteromedial approach?',
            options: ['To prevent lateral subluxation of the patella', 'To prevent sciatic nerve injury', 'To avoid compartment syndrome', 'To stop gluteal bleeding'],
            answer: 0,
            explain: 'The lowest fibres of vastus medialis stabilise the patella against lateral subluxation.'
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
          'Lateral for the proximal third and trochanteric fractures; posterolateral or anteromedial for the distal two thirds.',
          'Perforating branches of profunda femoris bleed: coagulate as you split.',
          'Genicular vessels at the condyles need ligating.',
          'Nail entry point is judged on two views; too lateral or too medial each has its own injury.'
        ] }
      ]
    }
  ]
};
