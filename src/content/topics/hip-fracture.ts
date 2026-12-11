import type { Topic } from '../types';

const APLEY = (fig: string, page: string) => `Courtesy: Apley & Solomon’s System of Orthopaedics and Trauma, 10th ed. (CRC Press, 2018), Figure ${fig}, p. ${page}.`;

export const hipFracture: Topic = {
  id: 'neck-of-femur-fracture',
  title: 'Hip Fracture (Proximal Femur)',
  area: 'trauma',
  category: 'lower-limb',
  region: 'Hip & Femur',
  crumb: 'Trauma / Lower Limb / Hip & Femur',
  summary: 'Neck of femur, intertrochanteric and subtrochanteric fractures in the older patient',
  aliases: ['neck of femur', 'NOF', 'fracture neck of femur', 'NOF fracture', 'intracapsular', 'extracapsular', 'intertrochanteric', 'trochanteric', 'subtrochanteric', 'Garden', 'hemiarthroplasty', 'DHS', 'sliding hip screw', 'PFN', 'cephalomedullary nail'],
  status: 'full',
  review: { status: 'draft' },
  verify: [
    'Garden alignment index 155–180° AP and within 20° of 180° lateral: standard teaching, not from NICE.',
    'Complication figures (re-operation 46%, non-union 30%, osteonecrosis 14%) are from Apley ch. 30.',
    'Rehab line: screw fixation in younger patients protected for about 6 weeks is common practice, surgeon-dependent.'
  ],
  updated: '2026-12-10',
  badges: ['Clinical pathway', 'NICE CG124'],
  quickCard: {
    look: [
      "Fall, groin or hip pain, cannot weight-bear; displaced means a short, externally rotated leg. Ask why they fell.",
      "AP pelvis and lateral hip; MRI if suspected but X-rays are normal (CT if MRI is not available within 24 h)."
    ],
    act: [
      "Immediate analgesia (paracetamol, opioids, consider a fascia iliaca block). No NSAIDs. Screen for delirium.",
      "Operate on the day of admission or the next day. Displaced intracapsular: arthroplasty. Trochanteric: sliding hip screw. Reverse oblique and subtrochanteric: nail.",
      "Full weight bearing straight after surgery; physiotherapy the day after."
    ],
    flags: [
      "Subtrochanteric fracture: think pathological or atypical (bisphosphonate) fracture.",
      "Young patient with a displaced neck fracture: urgent anatomical reduction and fixation."
    ],
    numbers: [
      "Mortality rises when surgery is delayed beyond 24–36 h.",
      "Tip–apex distance under 25 mm; Garden alignment index 155–180° on the AP view."
    ]
  },
  keyPoints: [
    'Operate on the day of admission or the day after; fix what is correctable without delaying surgery (NICE).',
    'Displaced intracapsular: arthroplasty. Total hip replacement for the independent, active patient expected to live beyond 2 years (NICE).',
    'Trochanteric down to the lesser trochanter: sliding hip screw. Reverse oblique and subtrochanteric: intramedullary nail (NICE).',
    'Lag screw tip–apex distance under 25 mm.',
    'Aim for full weight bearing at once and get the patient up the day after surgery, within an orthogeriatric programme.'
  ],
  refs: ['nice-cg124', 'health-2019', 'apley10-ch30', 'baumgaertner-1995'],
  sections: [
    {
      kind: 'fundamentals',
      quick: [
        { t: 'table', head: ['Type', 'Where', 'Why it matters'], rows: [
          ['Intracapsular (femoral neck)', 'Inside the capsule, head to base of neck', 'Displacement tears the retinacular vessels: risk of osteonecrosis and non-union'],
          ['Intertrochanteric (trochanteric)', 'Between the trochanters', 'Good blood supply; unites readily, so fix and mobilise'],
          ['Subtrochanteric', 'Lesser trochanter to 5 cm below it', 'High stress, more blood loss; think of pathological and atypical (bisphosphonate) fractures']
        ], credit: 'Apley & Solomon 10e, ch. 30.', always: true },
        { t: 'why', text: 'The femoral head gets most of its blood from retinacular vessels running up the neck. A displaced neck fracture cuts them, which is why older patients get a new joint rather than screws.' }
      ],
      detailed: [
        { t: 'p', text: 'Risk doubles with each decade after 50. Most fractures follow a fall from standing height in osteoporotic bone. In a younger patient a neck fracture means high energy: look for other injuries.' },
        { t: 'p', text: 'Basicervical fractures are anatomically intracapsular but behave like trochanteric fractures and are treated as such.' }
      ],
      refs: ['apley10-ch30']
    },
    {
      kind: 'evaluation',
      quick: [
        { t: 'list', items: [
          'Fall, then hip or groin pain and inability to bear weight.',
          'Displaced fracture: leg shortened and externally rotated.',
          'Assess the whole patient: why did they fall (syncope, arrhythmia, stroke, infection), lie time, hydration, cognition, anticoagulants.',
          'Check the skin for pressure areas and the distal neurovascular status.'
        ], always: true },
        { t: 'rec', org: 'NICE CG124', strength: 'Standard', text: 'Give immediate analgesia, including to patients with cognitive impairment. Paracetamol 6-hourly, add opioids if needed; consider a nerve block (for example fascia iliaca) by trained staff. Do not use NSAIDs.', ref: 'nice-cg124', always: true },
        { t: 'rec', org: 'NICE CG124', strength: 'Standard', text: 'Screen for cognitive impairment on arrival and reassess for delirium throughout the admission.', ref: 'nice-cg124' }
      ],
      refs: ['nice-cg124', 'apley10-ch30']
    },
    {
      kind: 'imaging',
      quick: [
        { t: 'list', items: [
          'AP pelvis and a lateral of the hip.',
          'Note the fracture level, displacement, comminution and, for trochanteric fractures, the lateral wall and lesser trochanter.',
          'Subtrochanteric: look for lytic lesions and for lateral cortical beaking (atypical fracture); image the other femur if present.'
        ] },
        { t: 'rec', org: 'NICE CG124', strength: 'Standard', text: 'If a hip fracture is suspected despite normal X-rays, offer MRI. Use CT if MRI is not available within 24 hours or is contraindicated.', ref: 'nice-cg124', always: true }
      ],
      refs: ['nice-cg124', 'apley10-ch30']
    },
    {
      kind: 'classification',
      quick: [
        { t: 'figure', src: 'figures/apley-30-5-garden.webp', caption: 'Garden classification of femoral neck fractures: (a) I incomplete or valgus impacted, (b) II complete, undisplaced, (c) III partly displaced, (d) IV fully displaced.', credit: APLEY('30.5', '886') },
        { t: 'table', head: ['Practical grouping', 'Garden', 'Usual treatment in the older patient'], rows: [
          ['Undisplaced', 'I–II', 'Internal fixation if truly undisplaced on AP and lateral; arthroplasty is often preferred in the frail elderly'],
          ['Displaced', 'III–IV', 'Arthroplasty']
        ], always: true },
        { t: 'figure', src: 'figures/apley-30-6-kyle.webp', caption: 'Kyle classification of intertrochanteric fractures: stability falls from type 1 to type 4. Reverse oblique fractures sit in type 4.', credit: APLEY('30.6', '886') },
        { t: 'p', text: 'Unstable trochanteric fractures: comminuted posteromedial cortex, four-part patterns, reverse oblique fracture line, or subtrochanteric extension.' }
      ],
      refs: ['apley10-ch30']
    },
    {
      kind: 'decision',
      quick: [
        { t: 'rec', org: 'NICE CG124', strength: 'Standard', text: 'Operate on the day of admission or the day after. Treat correctable problems (anaemia, anticoagulation, volume depletion, uncontrolled diabetes or heart failure, chest infection) promptly so surgery is not delayed.', ref: 'nice-cg124', always: true },
        { t: 'table', head: ['Fracture', 'Operation'], rows: [
          ['Undisplaced intracapsular', 'Three parallel cannulated screws or a sliding hip screw (consider arthroplasty in the frail elderly)'],
          ['Displaced intracapsular, older patient', 'Cemented hemiarthroplasty, or total hip replacement if criteria met'],
          ['Displaced intracapsular, young patient', 'Urgent anatomical reduction and fixation to save the head'],
          ['Trochanteric, down to the lesser trochanter', 'Sliding hip screw'],
          ['Reverse oblique', 'Intramedullary nail'],
          ['Subtrochanteric', 'Intramedullary nail']
        ], always: true },
        { t: 'rec', org: 'NICE CG124', strength: 'Standard', text: 'Offer arthroplasty (total hip replacement or hemiarthroplasty) for displaced intracapsular fractures.', ref: 'nice-cg124' },
        { t: 'rec', org: 'NICE CG124', strength: 'Standard', text: 'Consider total hip replacement rather than hemiarthroplasty if the patient walked independently outdoors with no more than a stick, has no comorbidity that makes it unsuitable, and is expected to live independently beyond 2 years.', ref: 'nice-cg124' },
        { t: 'rec', org: 'NICE CG124', strength: 'Standard', text: 'Use a sliding hip screw rather than an intramedullary nail for trochanteric fractures above and including the lesser trochanter, except reverse oblique fractures. Use an intramedullary nail for subtrochanteric fractures.', ref: 'nice-cg124' },
        { t: 'p', text: 'Non-operative care is limited to patients who would not survive anaesthesia. Even in high-risk patients, surgery is often the best palliation for pain and nursing.' }
      ],
      detailed: [
        { t: 'rec', org: 'HEALTH trial', strength: 'Moderate', text: 'In 1495 independently walking patients over 50 with displaced neck fractures, total hip replacement did not reduce secondary procedures at 2 years compared with hemiarthroplasty, and gave a small, possibly unimportant gain in function.', ref: 'health-2019' }
      ],
      refs: ['nice-cg124', 'health-2019', 'apley10-ch30']
    },
    {
      kind: 'surgical',
      quick: [
        { t: 'list', items: [
          'Screw fixation: at least three parallel cannulated screws, one along the inferior neck and one along the posterior cortex. Do not start below the level of the lesser trochanter (stress riser).',
          'Acceptable reduction for fixation: Garden alignment index 155–180° on the AP and within 20° of 180° on the lateral.',
          'Hemiarthroplasty: hospitals should use a single type of cemented stem; consider an anterolateral rather than a posterior approach (NICE).',
          'Sliding hip screw or nail: reduce on the traction table, enter above the inferior border of the lesser trochanter, central in the neck and head.'
        ], always: true },
        { t: 'pearl', text: 'Keep the tip–apex distance under 25 mm to reduce cut-out. Check it with the TAD calculator in Clinical Tools.', always: true },
        { t: 'warn', text: 'Bone cement implantation syndrome: resuscitate well, lavage and dry the canal, vent the femur and avoid excessive pressurisation. Tell the anaesthetist before cementing.' }
      ],
      detailed: [
        { t: 'p', text: 'Cemented stems give less thigh pain and fewer periprosthetic fractures than uncemented stems in osteoporotic bone. In a young patient with a displaced neck fracture that cannot be reduced closed, open reduction through an anterior or anterolateral approach is advisable.' }
      ],
      refs: ['nice-cg124', 'apley10-ch30', 'baumgaertner-1995']
    },
    {
      kind: 'postop',
      quick: [
        { t: 'rec', org: 'NICE CG124', strength: 'Standard', text: 'Operate so that the patient can bear full weight without restriction straight after surgery.', ref: 'nice-cg124', always: true },
        { t: 'list', items: [
          'Paracetamol regularly, opioids as needed; continue delirium screening.',
          'Check haemoglobin, fluids, electrolytes and urine output; transfuse by local threshold.',
          'VTE prophylaxis, pressure-area care and early bowel and bladder care, by local protocol.',
          'Start bone health assessment and falls assessment before discharge.'
        ] }
      ],
      refs: ['nice-cg124']
    },
    {
      kind: 'rehab',
      quick: [
        { t: 'rec', org: 'NICE CG124', strength: 'Standard', text: 'Physiotherapy assessment and mobilisation the day after surgery, then at least once a day, within a ward-based hip fracture programme with orthogeriatric care.', ref: 'nice-cg124', always: true },
        { t: 'list', items: [
          'Screw fixation in younger patients is often protected (touch weight bearing for about 6 weeks) as the surgeon directs.',
          'Most recovery happens in the first 2–4 months; patients from care homes should not be excluded from rehabilitation.'
        ] }
      ],
      refs: ['nice-cg124', 'apley10-ch30']
    },
    {
      kind: 'complications',
      quick: [
        { t: 'table', head: ['Complication', 'Key facts'], rows: [
          ['Delay to theatre', 'Mortality rises when surgery is delayed beyond 24–36 hours'],
          ['Osteonecrosis, non-union', 'After fixation of displaced neck fractures in the elderly: re-operation 46%, non-union 30%, osteonecrosis 14%'],
          ['Lag screw cut-out', 'Tip–apex distance over 25 mm, poor reduction'],
          ['Dislocation, periprosthetic fracture', 'After arthroplasty; fewer periprosthetic fractures with cemented stems'],
          ['Delirium, pneumonia, VTE, pressure sores', 'Prevent with early surgery and mobilisation']
        ], credit: 'Figures from Apley & Solomon 10e, ch. 30.', always: true }
      ],
      refs: ['apley10-ch30', 'baumgaertner-1995']
    },
    {
      kind: 'guidelines',
      quick: [
        { t: 'list', items: [
          'NICE CG124 Hip fracture: management (2011, last updated 2023).',
          'HEALTH trial (NEJM 2019): total hip replacement versus hemiarthroplasty.'
        ] }
      ],
      refs: ['nice-cg124', 'health-2019']
    },
    { kind: 'references', quick: [] }
  ]
};
