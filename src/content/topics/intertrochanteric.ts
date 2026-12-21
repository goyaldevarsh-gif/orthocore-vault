import type { Topic } from '../types';

const APLEY = (fig: string, page: string) => `Courtesy: Apley & Solomon’s System of Orthopaedics and Trauma, 10th ed. (CRC Press, 2018), Figure ${fig}, p. ${page}.`;

export const intertrochanteric: Topic = {
  id: 'intertrochanteric-fracture',
  title: 'Intertrochanteric Fracture (IT)',
  area: 'trauma',
  category: 'lower-limb',
  region: 'Hip & Femur',
  crumb: 'Trauma / Lower Limb / Hip & Femur',
  summary: 'Extracapsular trochanteric fracture: stable or unstable, sliding hip screw or nail',
  aliases: ['IT fracture', 'intertrochanteric', 'trochanteric', 'pertrochanteric', 'extracapsular hip fracture', 'DHS', 'dynamic hip screw', 'sliding hip screw', 'PFN', 'cephalomedullary nail', 'reverse oblique', 'Kyle', 'Evans', 'tip apex distance', 'cut-out'],
  status: 'full',
  review: { status: 'draft' },
  verify: [
    'Evans and Evans–Jensen classifications are not tabulated: no opened source defined the types. Kyle (Apley) and the AO lateral wall rule are used instead.',
    'AO/OTA 31A1/A2 split (lateral wall thickness under 20.5 mm is A2) is from the AO Surgery Reference page citing Hsu 2013; the 31A3 definition was not on any opened page.',
    'NICE (sliding hip screw above and including the lesser trochanter) and AAOS (sliding hip screw or cephalomedullary device for stable fractures) overlap but are not identical; both are shown.',
    'Non-union 7–20% and implant-related figures are from Apley ch. 30.'
  ],
  updated: '2026-12-11',
  badges: ['AAOS 2021', 'NICE CG124'],
  quickCard: {
    basis: "AAOS Hip Fractures in Older Adults CPG (2021) · NICE CG124 (updated 2023)",
    figure: "figures/apley-30-6-kyle.webp",
    act: [
      { text: "Early analgesia with a nerve block. No NSAIDs, no preoperative traction.", ev: "NICE CG124 · AAOS 2021 Strong" },
      { text: "Tranexamic acid and VTE prophylaxis.", ev: "AAOS 2021 · Strong" },
      { text: "Operate on the day of admission or the next day. Full weight bearing at once.", ev: "NICE CG124" },
      { text: "Stable: sliding hip screw (or a cephalomedullary nail).", ev: "NICE CG124 · AAOS 2021 Strong" },
      { text: "Reverse oblique or subtrochanteric: cephalomedullary nail.", ev: "AAOS 2021 · Strong" }
    ],
    flags: [
      "Reverse oblique: a sliding hip screw lies parallel to the fracture line and fails. Use a nail.",
      "Irreducible, superolateral shaft displacement: the lesser trochanter is pulled by iliopsoas. Do not rely on traction."
    ],
    numbers: [
      "Screw central in the head, tip–apex distance under 25 mm.",
      "Lateral wall under 20.5 mm on the AP view = AO 31A2 (thin wall), unstable."
    ],
    look: [
      "Fall, hip pain, cannot weight-bear; short, externally rotated leg. Heavy bruising and blood loss into the thigh.",
      "AP pelvis and lateral hip. Unstable if reverse oblique, posteromedial comminution or subtrochanteric extension."
    ]
  },
  keyPoints: [
    'Intertrochanteric fractures unite readily; the aim of early fixation is a good position and to get the patient up.',
    'Unstable: posteromedial comminution, reverse oblique, subtrochanteric extension, four-part.',
    'Sliding hip screw for fractures above and including the lesser trochanter (NICE); cephalomedullary nail for reverse oblique (NICE, AAOS strong).',
    'Tip–apex distance under 25 mm reduces cut-out.',
    'Full weight bearing straight away; physiotherapy the day after.'
  ],
  refs: ['aaos-hip-2021', 'nice-cg124', 'apley10-ch30', 'baumgaertner-1995', 'ao-pertroch-lateral-wall'],
  sections: [
    {
      kind: 'fundamentals',
      quick: [
        { t: 'table', head: ['Feature', 'Why it matters'], rows: [
          ['Extracapsular, between the trochanters', 'The femoral head blood supply is rarely damaged; the fracture unites readily'],
          ['Why fix at all?', 'To get a good position and, above all, to get the patient up early and avoid the complications of immobility'],
          ['Usual patient', 'Older, osteoporotic bone, low-energy fall; mortality is as high as for neck fractures']
        ], credit: 'Apley & Solomon 10e, ch. 30.', always: true },
        { t: 'why', text: 'These fractures heal even without surgery. The operation is done for the patient’s survival: early mobilisation prevents pneumonia, pressure sores and clots.' }
      ],
      detailed: [
        { t: 'p', text: 'Basicervical fractures sit at the base of the neck. They are anatomically intracapsular but behave like intertrochanteric fractures and are treated as such.' },
        { t: 'p', text: 'Mortality in hip fracture patients is about 7.5% at 30 days and 24% at 1 year; among survivors over 80, about half do not regain independent walking (Apley).' }
      ],
      refs: ['apley10-ch30']
    },
    {
      kind: 'evaluation',
      quick: [
        { t: 'pathway', id: 'hip-fracture-diagnosis', label: 'Painful hip after a fall: step-by-step diagnosis', always: true },
        { t: 'list', items: [
          'Fall, hip pain, inability to walk; displaced fracture: leg shortened and externally rotated.',
          'Assess the whole patient: why did they fall, cognition, anticoagulants, hydration, skin.',
          'Check distal neurovascular status and the rest of the limb.'
        ], always: true },
        { t: 'rec', org: 'NICE CG124', strength: 'Standard', text: 'Give immediate analgesia, including to patients with cognitive impairment; consider a nerve block. Do not use NSAIDs.', ref: 'nice-cg124', always: true },
        { t: 'rec', org: 'AAOS 2021', strength: 'Strong', text: 'Use multimodal analgesia with a preoperative nerve block. Do not use preoperative traction.', ref: 'aaos-hip-2021' }
      ],
      refs: ['nice-cg124', 'aaos-hip-2021']
    },
    {
      kind: 'imaging',
      quick: [
        { t: 'list', items: [
          'AP pelvis and lateral of the hip.',
          'Look at: the posteromedial cortex and lesser trochanter (comminution), the lateral wall of the greater trochanter, the direction of the fracture line (normal or reverse oblique), any extension below the lesser trochanter.',
          'Subtle, undisplaced fractures: MRI, or CT if MRI is not available within 24 hours.'
        ], always: true },
        { t: 'rec', org: 'NICE CG124', strength: 'Standard', text: 'If a hip fracture is suspected despite normal X-rays, offer MRI. Use CT if MRI is not available within 24 hours or is contraindicated.', ref: 'nice-cg124' },
        { t: 'figure', src: 'figures/apley-30-14-it-patterns.webp', caption: 'Two contrasting patterns: (a) Kyle type 2, the line runs down from lateral to medial with a lesser trochanter fracture and varus; unstable. (b) Type 4 reverse oblique, the line runs down from medial to lateral; even more unstable.', credit: APLEY('30.14', '891') }
      ],
      detailed: [
        { t: 'p', text: 'For the AO lateral wall: on the AP film, measure from a point 3 cm below the innominate tubercle, angled 135° upward to the fracture line. A thickness under 20.5 mm makes the fracture A2 (thin wall, less stable); 20.5 mm or more is A1. A traction view in neutral rotation is recommended; intraoperatively measure after closed reduction, before choosing the implant.' }
      ],
      refs: ['nice-cg124', 'apley10-ch30', 'ao-pertroch-lateral-wall']
    },
    {
      kind: 'classification',
      quick: [
        { t: 'figure', src: 'figures/apley-30-6-kyle.webp', caption: 'Kyle classification: stability falls from type 1 to type 4. Types 1 and 2 are nearly 60% of cases. Reverse oblique fractures are a subgroup of type 4.', credit: APLEY('30.6', '886'), always: true },
        { t: 'table', head: ['Kyle type', 'Pattern', 'Stability'], rows: [
          ['1', 'Undisplaced, uncomminuted', 'Stable'],
          ['2', 'Displaced, minimal comminution, lesser trochanter fracture, varus', 'Unstable (Fig. 30.14 shows a type 2 as unstable), but can usually be held with a sliding screw and plate'],
          ['3', 'Displaced, greater trochanter fracture, comminuted, varus', 'Unstable'],
          ['4', 'Severely comminuted, subtrochanteric extension (includes reverse oblique)', 'Very unstable']
        ], credit: 'Kyle types: Apley & Solomon 10e, ch. 30, Fig. 30.6. Stability follows the figure legends: type 1 stable; types 2 to 4 unstable, increasingly so.', always: true },
        { t: 'list', items: [
          'Unstable means: poor contact between fragments (four-part, or comminuted posteromedial cortex), or forces that keep displacing the fragments (reverse oblique, subtrochanteric extension).',
          'Reverse oblique is the worst case: the medial column support is lost and the line is parallel to a sliding screw.',
          'AO/OTA 31A1 and 31A2 are split by lateral wall thickness (under 20.5 mm = A2).'
        ], always: true }
      ],
      refs: ['apley10-ch30', 'ao-pertroch-lateral-wall']
    },
    {
      kind: 'decision',
      quick: [
        { t: 'pathway', id: 'extracapsular-decision', label: 'Which implant? Step-by-step decision', always: true },
        { t: 'rec', org: 'NICE CG124', strength: 'Standard', text: 'Operate on the day of admission or the day after. Treat correctable problems (anaemia, anticoagulation, volume depletion, uncontrolled diabetes or heart failure, chest infection) promptly so surgery is not delayed.', ref: 'nice-cg124', always: true },
        { t: 'rec', org: 'NICE CG124', strength: 'Standard', text: 'Use a sliding hip screw rather than an intramedullary nail for trochanteric fractures above and including the lesser trochanter, except reverse oblique fractures. Use an intramedullary nail for subtrochanteric fractures.', ref: 'nice-cg124', always: true },
        { t: 'rec', org: 'AAOS 2021', strength: 'Strong', text: 'For stable intertrochanteric fractures, a sliding hip screw or a cephalomedullary device is recommended. For subtrochanteric and reverse obliquity fractures a cephalomedullary device is recommended.', ref: 'aaos-hip-2021', always: true },
        { t: 'table', head: ['Pattern', 'Implant'], rows: [
          ['Kyle 1–2', 'Sliding screw with plate usually holds these (Apley); nail is an alternative (AAOS)'],
          ['Unstable, comminuted posteromedially', 'Sliding screw with plate or an intramedullary nail (Apley)'],
          ['Reverse oblique', 'Intramedullary device with an oblique screw into the head'],
          ['Subtrochanteric extension', 'Long cephalomedullary nail (see Subtrochanteric topic)']
        ], always: true },
        { t: 'p', text: 'Non-operative care is for patients who would not survive anaesthesia. Traction in bed until pain allows mobilising can give reasonable results, but depends on the quality of nursing and physiotherapy.' }
      ],
      refs: ['nice-cg124', 'aaos-hip-2021', 'apley10-ch30']
    },
    {
      kind: 'surgical',
      quick: [
        { t: 'list', items: [
          'Reduce on a fracture table: traction against a post with the ability to internally rotate the leg. Check position by X-ray.',
          'Fix with an angled device, preferably a sliding screw with a plate or an intramedullary nail.',
          'The guide wire and screw enter above the inferior border of the lesser trochanter, pass up the middle of the neck and end in the centre of the head.',
          'Tip–apex distance: add the screw tip-to-apex distance on the AP and lateral views (corrected for magnification). Under 25 mm lowers cut-out risk.'
        ], always: true },
        { t: 'figure', src: 'figures/apley-30-13-tad.webp', caption: 'Tip–apex distance: the sum of x (AP view) and y (lateral view), measured from the screw tip to the apex of the head, corrected for magnification. Under 25 mm = low cut-out risk.', credit: APLEY('30.13', '891'), always: true },
        { t: 'link', to: '/tools/tad', label: 'Tip–apex distance calculator', sub: 'Enter the AP and lateral distances', always: true },
        { t: 'figure', src: 'figures/apley-30-15-it-treatment.webp', caption: 'Treatment: (a,b) type 1–2 held with a sliding screw and plate; (c,d) a lateral-cortex osteotomy lets the screw be placed first and used as a lever, then the side plate completes fixation; (e,f) reverse oblique: intramedullary device with an oblique screw into the head.', credit: APLEY('30.15', '891') },
        { t: 'warn', text: 'Reverse oblique with a sliding hip screw: the screw is parallel to the fracture line, so it cannot compress and the shaft shifts medially. Use an intramedullary device.' }
      ],
      detailed: [
        { t: 'p', text: 'Anatomical reduction is ideal but stable fixation is equally important. If satisfactory reduction is impossible, a valgus osteotomy of the lateral cortex may be needed so that the proximal fragment abuts the shaft securely.' }
      ],
      refs: ['apley10-ch30', 'baumgaertner-1995']
    },
    {
      kind: 'postop',
      quick: [
        { t: 'rec', org: 'NICE CG124', strength: 'Standard', text: 'Operate so that the patient can bear full weight without restriction straight after surgery.', ref: 'nice-cg124', always: true },
        { t: 'rec', org: 'AAOS 2021', strength: 'Strong', text: 'Give tranexamic acid to reduce blood loss and transfusion, and use VTE prophylaxis. Suggested transfusion threshold no higher than 8 g/dL in asymptomatic patients (moderate).', ref: 'aaos-hip-2021' },
        { t: 'list', items: [
          'Paracetamol regularly, opioids as needed; delirium screening; check haemoglobin, fluids and electrolytes.',
          'Pressure-area, bowel and bladder care; bone health and falls assessment before discharge.'
        ] }
      ],
      refs: ['nice-cg124', 'aaos-hip-2021']
    },
    {
      kind: 'rehab',
      quick: [
        { t: 'rec', org: 'NICE CG124', strength: 'Standard', text: 'Physiotherapy assessment and mobilisation the day after surgery, then at least once a day, within an orthogeriatric programme.', ref: 'nice-cg124', always: true },
        { t: 'list', items: [
          'Exercises on the day of surgery if possible; up and weight bearing as soon as they are able.',
          'Most frail patients cannot limit weight bearing; a restriction often means no mobilising.'
        ] }
      ],
      refs: ['nice-cg124', 'apley10-ch30']
    },
    {
      kind: 'complications',
      quick: [
        { t: 'table', head: ['Complication', 'Key facts'], rows: [
          ['Failed fixation, cut-out', 'Poor reduction or malpositioned screw in osteoporotic bone; the implant may break if union is delayed. Redo reduction and fixation'],
          ['Malunion', 'Varus and external rotation are common, seldom severe, and rarely affect function'],
          ['Delayed or non-union', 'Seldom fails to unite; if not healing by about 6 months, reposition, refix, graft. Overall risk 7–20%, higher in bisphosphonate-related fractures'],
          ['General', 'Delirium, pneumonia, DVT/PE, pressure sores; delay beyond 24–36 h raises mortality']
        ], credit: 'Apley & Solomon 10e, ch. 30; Fig. 30.18 shows failed fixation.', always: true }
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
