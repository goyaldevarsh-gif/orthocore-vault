import type { Topic } from '../types';
import { DRAFT } from '../review';

export const hipApproaches: Topic = {
  id: 'hip-approaches',
  dept: 'anatomy',
  title: 'Surgical Approaches to the Hip',
  summary: 'Anterior (Smith-Petersen), anterolateral (Watson-Jones), direct lateral, posterior and medial: when each is used, the plane, and what to protect.',
  aliases: ['Smith-Petersen', 'Watson-Jones', 'Hardinge', 'direct lateral', 'transgluteal', 'Moore', 'southern approach', 'Kocher-Langenbeck', 'posterior approach hip', 'hemiarthroplasty approach', 'THR approach', 'internervous plane', 'lateral femoral cutaneous nerve', 'sciatic nerve', 'superior gluteal nerve', 'femoral nerve'],
  tags: ['approaches', 'hip', 'anatomy', 'OT'],
  order: 1,
  review: {
    ...DRAFT,
    checkpoints: ['Facts paraphrased from Hoppenfeld, deBoer and Buckley, Surgical Exposures in Orthopaedics 4e, Ch. 8 (pp. 403-462); consultant to confirm against the unit\'s preferred technique. Figures are not reproduced.']
  },
  references: ['hoppenfeld4', 'campbell14'],
  related: ['ot-checklist-positioning', 'hip-examination', 'reduction-manoeuvres'],
  sections: [
    {
      id: 'overview',
      kind: 'overview',
      title: 'Overview',
      quick: [
        { t: 'p', text: 'Four basic approaches use the muscle intervals around the hip. Anterior: sartorius and tensor fasciae latae. Anterolateral: tensor fasciae latae and gluteus medius. Posterior: between gluteus medius and maximus, or splitting gluteus maximus. Medial: adductor longus and gracilis.' },
        { t: 'table', head: ['Approach', 'Position', 'Plane', 'Typical uses'], rows: [
          ['Anterior (Smith-Petersen)', 'Supine; sandbag under the buttock for pelvic osteotomy', 'Internervous: sartorius (femoral) and tensor fasciae latae (superior gluteal). Deep: rectus femoris and gluteus medius.', 'Open reduction of developmental dislocation, synovial biopsy, arthrodesis, total hip and hemiarthroplasty, pelvic tumour excision.'],
          ['Anterolateral (Watson-Jones)', 'Supine, affected buttock at the table edge, table tilted away', 'Between tensor fasciae latae and gluteus medius.', 'Most commonly used for total hip replacement; hemiarthroplasty; fixation of femoral neck fractures; biopsy.'],
          ['Direct lateral (transgluteal)', 'Supine, greater trochanter at the table edge', 'No true internervous plane: gluteus medius and vastus lateralis are split in their own fibre lines.', 'Joint replacement without trochanteric osteotomy; early mobilisation. Less exposure, hard for revision.'],
          ['Posterior (Moore, southern)', 'True lateral, affected limb up, bony prominences padded', 'No true internervous plane: gluteus maximus split in its fibres.', 'Hemiarthroplasty, total hip and revision, ORIF of posterior acetabular fractures, drainage of hip sepsis, loose bodies, open reduction of posterior dislocation.'],
          ['Medial', 'Supine, hip flexed and abducted', 'Between adductor longus and gracilis; deep between adductor brevis and magnus.', 'Access to the lesser trochanter and medial hip; protect the obturator nerve branches.']
        ] },
        { t: 'pearl', text: 'Choose the approach by what you must see and what you cannot afford to lose. The posterior approach spares the abductors but dislocates by flexion and internal rotation; the anterolateral gives the best acetabulum with a safe femoral shaft but needs the abductors dealt with.' }
      ],
      refs: ['hoppenfeld4']
    },
    {
      id: 'anterior',
      kind: 'surgical',
      title: 'Anterior (Smith-Petersen)',
      quick: [
        { t: 'steps', items: [
          { title: 'Incision', text: 'Along the anterior half of the iliac crest to the anterior superior iliac spine, then curve down about 8 to 10 cm towards the lateral side of the patella.' },
          { title: 'Superficial', text: 'Externally rotate the leg to make sartorius stand out. Find the gap with the tensor fasciae latae about 3 inches below the spine, where the fascia is thinner. Incise the deep fascia on the medial side of the tensor so you stay in its sheath and spare the lateral femoral cutaneous nerve.' },
          { title: 'Vessel', text: 'The ascending branch of the lateral femoral circumflex artery crosses the interval below the spine: ligate or coagulate it.' },
          { title: 'Deep', text: 'Retract sartorius medially and tensor laterally to reach rectus femoris and gluteus medius. Detach the straight and reflected heads of rectus femoris, retract iliopsoas medially, and open the capsule.' }
        ] },
        { t: 'redflag', title: 'Structures at risk', items: [
          'Lateral femoral cutaneous nerve: painful neuroma and numb lateral thigh if cut',
          'Femoral nerve and vessels lie directly in front of the joint in the femoral triangle; the nerve is the most lateral of the bundle',
          'Ascending branch of lateral femoral circumflex artery'
        ] },
        { t: 'p', text: 'The approach does not expose the whole acetabulum unless muscles are stripped off the pelvis.' }
      ],
      refs: ['hoppenfeld4']
    },
    {
      id: 'anterolateral',
      kind: 'surgical',
      title: 'Anterolateral (Watson-Jones)',
      quick: [
        { t: 'p', text: 'Popularised by Watson-Jones and modified by Charnley, Harris and Müller. All variants use the same plane between tensor fasciae latae and gluteus medius; they differ in how the abductors are released, by trochanteric osteotomy or by detaching the anterior gluteus medius and the gluteus minimus from the trochanter, so the hip can be adducted for femoral reaming and the acetabulum can be seen fully.' },
        { t: 'redflag', title: 'Structures at risk', items: [
          'Femoral nerve: the most lateral structure of the femoral bundle; usually injured by compression from over-vigorous medial retraction, less often by retractors placed inside iliopsoas',
          'Femoral artery and vein: pierced by an acetabular retractor that passes through iliopsoas. Rest the retractor tip firmly on bone, anterior retractor at 1 o\'clock in a right hip and 11 o\'clock in a left hip',
          'Profunda femoris artery and the transverse branch of the lateral circumflex artery: coagulate when vastus lateralis is mobilised'
        ] },
        { t: 'pearl', text: 'Finding the plane between rectus femoris and the anterior capsule is easier with the limb in about 30° of flexion.' }
      ],
      refs: ['hoppenfeld4']
    },
    {
      id: 'lateral',
      kind: 'surgical',
      title: 'Direct Lateral',
      quick: [
        { t: 'steps', items: [
          { title: 'Incision', text: 'Starting 5 cm above the tip of the greater trochanter, run a longitudinal incision over the tip and down the line of the femoral shaft for about 8 cm.' },
          { title: 'Split', text: 'Incise the fascia in line, retract tensor anteriorly and gluteus maximus posteriorly. Split gluteus medius and then vastus lateralis in their own fibre lines; develop an anterior flap and divide the gluteus minimus tendon to reach the capsule.' },
          { title: 'Capsule', text: 'Open it with a longitudinal T-shaped incision.' }
        ] },
        { t: 'redflag', title: 'Structures at risk', items: [
          'Superior gluteal nerve runs between gluteus medius and minimus about 3 to 5 cm above the trochanter tip: do not split higher; put a stay suture at the apex of the split so it cannot extend',
          'Femoral nerve and vessels with anterior retractors',
          'Transverse branch of the lateral circumflex artery'
        ] },
        { t: 'p', text: 'The bulk of gluteus medius is kept intact, allowing early mobilisation, but exposure is narrower than the anterolateral approach with osteotomy, and revision is difficult. It extends easily down the femur by splitting vastus lateralis.' }
      ],
      refs: ['hoppenfeld4']
    },
    {
      id: 'posterior',
      kind: 'surgical',
      title: 'Posterior (Moore, southern)',
      quick: [
        { t: 'steps', items: [
          { title: 'Position', text: 'True lateral with the limb up. Pad the lateral malleolus and knee of the lower leg, place a pillow between the knees, drape the limb free.' },
          { title: 'Incision and split', text: 'Centre the incision over the greater trochanter, incise the fascia lata and split gluteus maximus in the line of its fibres (no true internervous plane, but the muscle is not significantly denervated).' },
          { title: 'Short rotators', text: 'Internally rotate the hip to stretch the short external rotators and move the field away from the sciatic nerve. Place stay sutures in piriformis and obturator internus, detach them close to the femur and lay them back over the sciatic nerve to protect it. Leave quadratus femoris alone unless you must: its vessels bleed.' },
          { title: 'Capsule', text: 'Open the posterior capsule longitudinally or in a T shape.' }
        ] },
        { t: 'redflag', title: 'Structures at risk', items: [
          'Sciatic nerve: compressed by the posterior blade of a self-retaining retractor. Keep retractors on the cut rotators; do not dissect the nerve out. It may divide high, so look for a second smaller trunk if the one you see seems too small',
          'Inferior gluteal artery: branches cut when gluteus maximus is split; the main trunk may retract into the pelvis in greater sciatic notch fractures and needs the abdomen opened to tie the internal iliac artery',
          'Quadratus femoris vessels from the lateral circumflex artery'
        ] },
        { t: 'warning', text: 'Dislocation after a posterior approach happens with flexion and internal rotation, so it is more likely in frail bed-bound patients lying with the hip flexed and adducted. Say so when you write the post-op orders.' }
      ],
      refs: ['hoppenfeld4']
    },
    {
      id: 'medial',
      kind: 'surgical',
      title: 'Medial',
      quick: [
        { t: 'p', text: 'Develop the plane between gracilis and adductor longus with a gloved finger, then go between adductor brevis and adductor magnus until you feel the lesser trochanter. Protect the anterior division of the obturator nerve (between adductor longus and brevis) and the posterior division (in obturator externus), which supplies the adductor part of adductor magnus and hip extension.' }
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
            q: 'Which interval does the anterior (Smith-Petersen) approach use?',
            options: ['Gluteus medius and maximus', 'Sartorius and tensor fasciae latae', 'Adductor longus and gracilis', 'Rectus femoris and vastus lateralis'],
            answer: 1,
            explain: 'This is a true internervous plane: femoral nerve and superior gluteal nerve.'
          },
          {
            q: 'How far above the greater trochanter tip may you split gluteus medius before risking the superior gluteal nerve?',
            options: ['Up to 10 cm', 'No further than about 3 to 5 cm above the trochanter', '15 cm', 'It is not at risk'],
            answer: 1,
            explain: 'The nerve runs 3 to 5 cm above the upper border of the trochanter between medius and minimus.'
          },
          {
            q: 'What protects the sciatic nerve in the posterior approach after detaching piriformis and obturator internus?',
            options: ['Nothing is needed', 'Reflect the muscles back over the nerve', 'Dissect and sling the nerve', 'Cut quadratus femoris'],
            answer: 1,
            explain: 'The reflected cut rotators lie over the nerve; retractors go on them, not on the nerve.'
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
          'Four intervals: sartorius/TFL, TFL/gluteus medius, medius/maximus, adductor longus/gracilis.',
          'Anterior: lateral femoral cutaneous nerve. Anterolateral: femoral nerve and vessels. Lateral: superior gluteal nerve. Posterior: sciatic nerve.',
          'Posterior spares the abductors but has a higher dislocation risk with flexion and internal rotation.'
        ] }
      ]
    }
  ]
};
