import type { Topic } from '../types';

const APLEY = (fig: string, page: string) => `Courtesy: Apley & Solomon’s System of Orthopaedics and Trauma, 10th ed. (CRC Press, 2018), Figure ${fig}, p. ${page}.`;

export const subtrochanteric: Topic = {
  id: 'subtrochanteric-fracture',
  title: 'Subtrochanteric Fracture (ST)',
  area: 'trauma',
  category: 'lower-limb',
  region: 'Hip & Femur',
  crumb: 'Trauma / Lower Limb / Hip & Femur',
  summary: 'Fracture from the lesser trochanter to 5 cm below it: pathological or atypical, long nail',
  aliases: ['ST fracture', 'subtrochanteric', 'atypical femoral fracture', 'bisphosphonate fracture', 'Seinsheimer', 'Russell-Taylor', 'long cephalomedullary nail', 'proximal femoral nail', 'PFN'],
  status: 'full',
  review: { status: 'draft' },
  verify: [
    'Seinsheimer and Russell-Taylor types are taken from one review (Rizkalla, CORR 2019, which itself recommends against using Russell-Taylor to guide treatment); the original papers were not opened.',
    'No fixed Seinsheimer line drawings are shown: no open-licence figure was found. Apley Fig 30.9 (warning signs) is used instead.',
    'AAOS strong recommendation covers cephalomedullary devices for subtrochanteric fractures; NICE CG124 says nail. Short vs long nail is from Apley only.',
    'Non-union 7–20% and the beaking description are from Apley ch. 30.'
  ],
  updated: '2026-12-11',
  badges: ['AAOS 2021', 'NICE CG124'],
  quickCard: {
    basis: 'AAOS Hip Fractures in Older Adults CPG (2021) · NICE CG124 (updated 2023)',
    look: [
      "Fall (or high energy in the young), thigh swollen, leg short and in neutral or external rotation. More blood loss than a neck or intertrochanteric fracture.",
      "X-ray the whole femur. Look for: long line into the greater trochanter and piriform fossa, a large lesser-trochanter fragment, lytic lesions, cortical beaking."
    ],
    act: [
      "Analgesia with nerve block; skin traction or a Thomas splint can help pain and nursing until theatre. Prioritise like any hip fracture.",
      "Long cephalomedullary nail (AAOS strong, NICE nail); not a sliding hip screw.",
      "Reduce anatomically before reaming; the nail does not reduce the fracture for you."
    ],
    flags: [
      "Beaking or cortical thickening, or pain in the other thigh: atypical (bisphosphonate) fracture. Plan correction and consider fixing the other side.",
      "Lytic lesion: pathological fracture; do not nail blind."
    ],
    numbers: [
      "Zone: from the lower margin of the lesser trochanter to 5 cm below it.",
      "Non-union risk 7–20% for these fractures; higher in atypical fractures."
    ]
  },
  keyPoints: [
    'Zone is the lesser trochanter to 5 cm below it; further than that is a femoral shaft fracture.',
    'Always ask: pathological (lytic lesion) or atypical (beaking, bisphosphonates)?',
    'Treat with a long cephalomedullary nail; sliding hip screws are not suitable.',
    'Anatomical reduction before reaming; the proximal fragment is flexed, abducted and externally rotated.',
    'More blood loss than other hip fractures: traction, tranexamic acid, early theatre.'
  ],
  refs: ['aaos-hip-2021', 'nice-cg124', 'apley10-ch30', 'rizkalla-rt-2019'],
  sections: [
    {
      kind: 'fundamentals',
      quick: [
        { t: 'table', head: ['Feature', 'Why it matters'], rows: [
          ['Zone', 'Lesser trochanter to 5 cm below it. More distal is a shaft fracture'],
          ['Young adults', 'Rare, because the posteromedial calcar is thick; usually high energy'],
          ['Older patients', 'Weakened bone: osteoporosis, osteomalacia, Paget’s, metastases, or atypical change with bisphosphonates'],
          ['Deforming forces', 'Proximal fragment flexed (psoas), abducted and externally rotated (glutei); shaft adducted and displaced up'],
          ['Blood loss', 'More than neck or trochanteric fractures: anastomosing branches of the circumflex femoral arteries']
        ], credit: 'Apley & Solomon 10e, ch. 30.', always: true },
        { t: 'why', text: 'Forces on this part of the femur are very high, so a fracture here that heals badly breaks the implant. Reduction and a nail that carries load matter more than in most hip fractures.' }
      ],
      refs: ['apley10-ch30']
    },
    {
      kind: 'evaluation',
      quick: [
        { t: 'list', items: [
          'Fall in an older patient, or high-energy injury in a young one; hip or thigh pain, cannot weight-bear.',
          'Leg lies in neutral or external rotation and looks short; the thigh is often markedly swollen.',
          'Ask about bisphosphonate use, thigh pain before the fall, cancer history. A high index of suspicion for a pathological fracture.',
          'Resuscitate: this fracture bleeds. Check distal neurovascular status.'
        ], always: true },
        { t: 'rec', org: 'AAOS 2021', strength: 'Strong', text: 'Multimodal analgesia with a preoperative nerve block; do not use preoperative traction as a treatment.', ref: 'aaos-hip-2021' },
        { t: 'p', text: 'Apley notes that skin traction or a Thomas splint can be useful in subtrochanteric fractures as an adjunct to pain relief and nursing care. Traction is an interim measure only; these fractures are prioritised like other hip fractures because delay raises mortality.' }
      ],
      refs: ['apley10-ch30', 'aaos-hip-2021']
    },
    {
      kind: 'imaging',
      quick: [
        { t: 'list', items: [
          'AP and lateral of the hip and the whole femur (pathological lesions).',
          'Three features change the plan: (1) a long fracture line toward the greater trochanter and piriform fossa; (2) a large displaced fragment with the lesser trochanter; (3) lytic lesions.',
          'Cortical thickening and beaking at the fracture, often the same on the other side: atypical fracture. Image the other femur.'
        ], always: true },
        { t: 'figure', src: 'figures/apley-30-9-subtroch-warning.webp', caption: 'Warning signs on the X-ray: (a) comminution extending into the piriform fossa; (b) a medial fragment including the lesser trochanter; (c) lytic lesions in the femur.', credit: APLEY('30.9', '888'), always: true }
      ],
      refs: ['apley10-ch30']
    },
    {
      kind: 'classification',
      quick: [
        { t: 'table', caption: 'Seinsheimer (1978): fragment number, shape and location', head: ['Type', 'Description'], rows: [
          ['I', 'Undisplaced, or displaced less than 2 mm'],
          ['II-A / II-B / II-C', 'Two-part: transverse / spiral with the lesser trochanter on the proximal piece / spiral with the lesser trochanter on the distal piece'],
          ['III-A / III-B', 'Three-part: spiral with the lesser trochanter on a third fragment (inferior cortical spike) / spiral in the proximal third with a butterfly fragment'],
          ['IV', 'Comminuted, four or more fragments'],
          ['V', 'Subtrochanteric fracture extending through the greater trochanter']
        ], credit: 'Courtesy: Rizkalla JM, et al. Clin Orthop Relat Res 2019;477:257–261 (PMC6345285), after Seinsheimer 1978.', always: true },
        { t: 'table', caption: 'Russell-Taylor (1992): piriformis fossa and lesser trochanter', head: ['Type', 'Description'], rows: [
          ['1-A', 'Piriformis fossa intact; fracture extends below the lesser trochanter'],
          ['1-B', 'Piriformis fossa intact; fracture involves the lesser trochanter'],
          ['2-A', 'Involves the piriformis fossa; stable medial buttress'],
          ['2-B', 'Involves the piriformis fossa; no medial femoral cortex stability']
        ], credit: 'Courtesy: Rizkalla JM, et al. Clin Orthop Relat Res 2019;477:257–261 (PMC6345285), after Russell and Taylor 1992.', always: true },
        { t: 'warn', text: 'Seinsheimer type III-A has the highest rate of fixation failure. Both systems give little guidance on treatment: Rizkalla and colleagues recommend against using Russell-Taylor to choose treatment, because nearly all are now nailed with trochanteric-entry nails and reduction quality matters more.' }
      ],
      refs: ['rizkalla-rt-2019']
    },
    {
      kind: 'decision',
      quick: [
        { t: 'pathway', id: 'extracapsular-decision', label: 'Which implant? Step-by-step decision', always: true },
        { t: 'rec', org: 'AAOS 2021', strength: 'Strong', text: 'For subtrochanteric and reverse obliquity fractures a cephalomedullary device is recommended.', ref: 'aaos-hip-2021', always: true },
        { t: 'rec', org: 'NICE CG124', strength: 'Standard', text: 'Use an intramedullary nail for subtrochanteric fractures. Operate on the day of admission or the day after.', ref: 'nice-cg124', always: true },
        { t: 'list', items: [
          'Sliding hip screws are not biomechanically suitable here.',
          'An intramedullary device that protects the whole femoral neck has a lower non-union risk than extramedullary devices.',
          'Long nails are preferred to short ones because of fractures at the tip of a short implant.',
          'Blade plates, 95° screw-plates and locking plates are less common, and evidence for them is lacking.'
        ], always: true }
      ],
      refs: ['aaos-hip-2021', 'nice-cg124', 'apley10-ch30']
    },
    {
      kind: 'surgical',
      quick: [
        { t: 'list', items: [
          'Reduce first. The nail will not reduce the fracture; with a nail the reduction must be achieved before reaming starts.',
          'Match the shaft to the proximal fragment (flexed, abducted, externally rotated) or you create a malunion.',
          'Use as little soft-tissue stripping as needed, but an open reduction is better than a malreduced, badly fixed fracture.',
          'Check for subtle extension into the intertrochanteric region before choosing the device.',
          'Atypical fracture with plastic deformation: an osteotomy to correct the deformity and excise abnormal bone may be needed.'
        ], always: true },
        { t: 'figure', src: 'figures/apley-30-16-subtroch-fixation.webp', caption: 'Fixation options: (a) 95° screw and plate; (b) intramedullary nail with a proximal interlocking screw into the head; (c) proximal femoral plate with locking screws.', credit: APLEY('30.16', '892') },
        { t: 'warn', text: 'Do not rely on the implant to pull the fracture into position. A poor reduction means more stress on the implant and a higher risk of non-union.' }
      ],
      detailed: [
        { t: 'p', text: 'Atypical fractures: if the other femur shows beaking with pain, it is an impending fracture and prophylactic fixation of that side should be considered (Apley).' }
      ],
      refs: ['apley10-ch30']
    },
    {
      kind: 'postop',
      quick: [
        { t: 'rec', org: 'AAOS 2021', strength: 'Strong', text: 'Give tranexamic acid to reduce blood loss and transfusion. Use venous thromboembolism (VTE) prophylaxis.', ref: 'aaos-hip-2021', always: true },
        { t: 'rec', org: 'NICE CG124', strength: 'Standard', text: 'Operate so that the patient can bear full weight without restriction straight after surgery.', ref: 'nice-cg124' },
        { t: 'list', items: [
          'Check haemoglobin and fluids (more blood loss than other hip fractures).',
          'Bone health review and bisphosphonate decision before discharge; falls assessment.'
        ] }
      ],
      refs: ['aaos-hip-2021', 'nice-cg124']
    },
    {
      kind: 'rehab',
      quick: [
        { t: 'rec', org: 'NICE CG124', strength: 'Standard', text: 'Physiotherapy the day after surgery, then at least once a day, within an orthogeriatric programme.', ref: 'nice-cg124', always: true },
        { t: 'list', items: [
          'Exercises start on the day of surgery if possible; weight bearing as soon as able, as the fixation allows full weight bearing.',
          'Review the X-ray for progression to union; delayed healing is more likely in atypical fractures.'
        ] }
      ],
      refs: ['nice-cg124', 'apley10-ch30']
    },
    {
      kind: 'complications',
      quick: [
        { t: 'table', head: ['Complication', 'Key facts'], rows: [
          ['Non-union, implant failure', 'Risk of delayed or non-union 7–20%; higher in bisphosphonate-related fractures. Needs correction of deformity, renewed fixation and grafting'],
          ['Malunion', 'Prevented by anatomical reduction before fixation'],
          ['Fracture at the tip of a short nail', 'One reason long nails are preferred'],
          ['General', 'Delirium, pneumonia, deep vein thrombosis (DVT)/PE, pressure sores; delay beyond 24–36 h raises mortality']
        ], credit: 'Apley & Solomon 10e, ch. 30.', always: true }
      ],
      refs: ['apley10-ch30']
    },
    {
      kind: 'guidelines',
      quick: [
        { t: 'list', items: [
          'AAOS Management of Hip Fractures in Older Adults CPG (December 2021).',
          'NICE CG124 Hip fracture: management (2011, last updated 2023).'
        ] }
      ],
      refs: ['aaos-hip-2021', 'nice-cg124']
    },
    { kind: 'references', quick: [] }
  ]
};
