import type { Topic } from '../types';

const APLEY = (fig: string, page: string) => `Courtesy: Apley & Solomon’s System of Orthopaedics and Trauma, 10th ed. (CRC Press, 2018), Figure ${fig}, p. ${page}.`;

export const hipFracture: Topic = {
  id: 'neck-of-femur-fracture',
  title: 'Neck of Femur Fracture (NOF)',
  area: 'trauma',
  category: 'lower-limb',
  region: 'Hip & Femur',
  crumb: 'Trauma / Lower Limb / Hip & Femur',
  summary: 'Intracapsular femoral neck fracture: Garden, Pauwels, fix or replace, and the occult fracture',
  aliases: ['neck of femur', 'NOF', 'fracture neck of femur', 'NOF fracture', 'hip fracture', 'intracapsular', 'femoral neck', 'subcapital', 'Garden', 'Pauwels', 'hemiarthroplasty', 'bipolar', 'cannulated screws', 'THR hip fracture'],
  status: 'full',
  review: { status: 'draft' },
  verify: [
    'Garden alignment index 155–180° AP and within 20° of 180° lateral: from Apley 10e Fig 30.10 (Garden’s original paper not opened).',
    'Pauwels angle thresholds (30° and 50°) are from the 2016 Shen review of Pauwels’s original; the angle changes with leg position and observer agreement is poor, so it is shown as a guide only.',
    'AO/OTA 31B (subcapital, transcervical, basicervical) is not tabulated: no opened source gave the full code list. AO Surgery Reference lists subcapital and transcervical.',
    'Complication figures (re-operation 46%, non-union 30%, osteonecrosis 14%) are from Apley ch. 30; osteonecrosis is also quoted there as about 30% (displaced) and 10% (undisplaced): sources differ by context.',
    '“Young patient” has no fixed age in the sources; Apley uses under 60 for open reduction of an irreducible displaced fracture.'
  ],
  updated: '2026-12-11',
  badges: ['AAOS 2021', 'NICE CG124'],
  quickCard: {
    basis: "AAOS Hip Fractures in Older Adults CPG (2021) · NICE CG124 (updated 2023)",
    figure: "figures/apley-30-5-garden.webp",
    act: [
      { text: "Early analgesia with a nerve block. No NSAIDs, no preoperative traction.", ev: "NICE CG124 · AAOS 2021 Strong" },
      { text: "Operate on the day of admission or the next day. Full weight bearing straight away.", ev: "NICE CG124" },
      { text: "Displaced, older patient: arthroplasty with a cemented stem.", ev: "AAOS 2021 · Strong" },
      { text: "Total hip replacement only if independent outdoors (stick at most), fit, and expected to live over 2 years. Otherwise cemented hemiarthroplasty.", ev: "NICE CG124" },
      "Young, displaced: urgent anatomical reduction and fixation."
    ],
    flags: [
      "Young patient with a high-energy neck fracture: look for an ipsilateral femoral shaft fracture (1–9%).",
      "Do not delay surgery for routine echocardiography. Delay beyond 24–36 h raises mortality."
    ],
    numbers: [
      "Garden I–II undisplaced, III–IV displaced. Acceptable reduction: 155–180° AP, within 20° of 180° lateral. Fixing: three parallel screws.",
      "Mortality 7.5% at 1 month, 24% at 1 year (NHFD 2015, via Apley)."
    ],
    look: [
      "Fall, then groin or hip pain and cannot weight-bear. Displaced: short, externally rotated leg. An impacted fracture may still walk. Ask why they fell; screen for delirium.",
      "AP pelvis and lateral hip. Normal X-ray but pain persists: MRI, or CT if MRI is not available within 24 h."
    ]
  },
  keyPoints: [
    'Displaced intracapsular fracture in an older patient: arthroplasty rather than fixation (AAOS strong; NICE).',
    'Total hip replacement for the independent, active patient expected to live beyond 2 years (NICE); use a cemented stem (AAOS strong).',
    'Young patient: save the head with urgent anatomical reduction and fixation.',
    'Normal X-ray but cannot weight-bear: MRI, or CT if MRI is not available within 24 hours (NICE).',
    'Operate on the day of admission or the day after; aim for full weight bearing at once.'
  ],
  refs: ['aaos-hip-2021', 'nice-cg124', 'health-2019', 'apley10-ch30', 'shen-pauwels-2016'],
  sections: [
    {
      kind: 'fundamentals',
      quick: [
        { t: 'table', head: ['Feature', 'Why it matters'], rows: [
          ['Intracapsular: head to base of neck', 'Displacement tears the retinacular vessels, so osteonecrosis and non-union are common'],
          ['Basicervical (very base of the neck)', 'Anatomically intracapsular but behaves and is treated like an intertrochanteric fracture'],
          ['Younger patient', 'Usually high energy: screen for other injuries, including the ipsilateral femoral shaft'],
          ['Older patient', 'Fall from standing in osteoporotic bone; the fracture itself may cause the fall. Ask why they fell']
        ], credit: 'Apley & Solomon 10e, ch. 30.', always: true },
        { t: 'why', text: 'The femoral head gets most of its blood from retinacular vessels running up the neck. A displaced neck fracture cuts them, which is why older patients get a new joint rather than screws.' }
      ],
      detailed: [
        { t: 'p', text: 'Hip fracture risk doubles with each decade after 50. About 7.5% of patients die within 1 month and 24% within 12 months (National Hip Fracture Database, England, Wales and Northern Ireland, 2015, quoted in Apley). About 4% of older patients sustain another fracture at the same fall, most often wrist or proximal humerus.' },
        { t: 'p', text: 'Prodromal pain before the fall suggests a stress fracture of the neck. Hip fracture rates are lowest in south Asia and Africa, but the absolute numbers are rising with ageing populations.' }
      ],
      refs: ['apley10-ch30']
    },
    {
      kind: 'evaluation',
      quick: [
        { t: 'pathway', id: 'hip-fracture-diagnosis', label: 'Painful hip after a fall: step-by-step diagnosis', always: true },
        { t: 'list', items: [
          'Fall, then hip or groin pain and inability to walk. Displaced: leg shortened and externally rotated.',
          'Impacted fractures may still walk; debilitated or demented patients may not complain at all.',
          'Assess the whole patient: why did they fall (syncope, arrhythmia, stroke, infection), lie time, hydration, cognition, anticoagulants.',
          'Young adult with a femoral shaft fracture: always examine for an ipsilateral neck fracture, whether or not they complain of hip pain.'
        ], always: true },
        { t: 'rec', org: 'NICE CG124', strength: 'Standard', text: 'Give immediate analgesia, including to patients with cognitive impairment. Paracetamol 6-hourly, add opioids if needed; consider a nerve block (for example fascia iliaca) by trained staff. Do not use NSAIDs.', ref: 'nice-cg124', always: true },
        { t: 'rec', org: 'AAOS 2021', strength: 'Strong', text: 'Use multimodal analgesia that includes a preoperative nerve block. Do not use preoperative traction.', ref: 'aaos-hip-2021' },
        { t: 'rec', org: 'NICE CG124', strength: 'Standard', text: 'Screen for cognitive impairment on arrival and reassess for delirium throughout the admission.', ref: 'nice-cg124' }
      ],
      refs: ['nice-cg124', 'aaos-hip-2021', 'apley10-ch30']
    },
    {
      kind: 'imaging',
      quick: [
        { t: 'list', items: [
          'AP pelvis and a lateral of the hip.',
          'Note displacement, comminution (posterior) and the fracture angle. If a pathological lesion is suspected, image the whole femur.',
          'Occult fracture: X-ray normal but the patient cannot weight-bear. MRI is the most sensitive and specific. If MRI is not available quickly, use CT. A bone scan only if neither is available.'
        ] },
        { t: 'rec', org: 'NICE CG124', strength: 'Standard', text: 'If a hip fracture is suspected despite normal X-rays, offer MRI. Use CT if MRI is not available within 24 hours or is contraindicated.', ref: 'nice-cg124', always: true },
        { t: 'figure', src: 'figures/apley-30-8-occult-hip-imaging.webp', caption: 'Occult femoral neck fracture: (a) plain X-ray looks normal two weeks after a fall; (b) bone scan shows a hot area at the base of the neck; (c) MRI shows the fracture.', credit: APLEY('30.8', '888') }
      ],
      detailed: [
        { t: 'p', text: 'Occult fractures are found in about half of patients who have normal X-rays and ongoing pain that prevents weight bearing when further imaging is done (Apley).' }
      ],
      refs: ['nice-cg124', 'apley10-ch30']
    },
    {
      kind: 'classification',
      quick: [
        { t: 'figure', src: 'figures/apley-30-5-garden.webp', caption: 'Garden classification of femoral neck fractures: (a) I incomplete or valgus impacted, (b) II complete, undisplaced, (c) III partly displaced, (d) IV fully displaced.', credit: APLEY('30.5', '886') },
        { t: 'table', head: ['Garden', 'Description', 'Practical group'], rows: [
          ['I', 'Incomplete, valgus-impacted ("abduction") fracture', 'Undisplaced'],
          ['II', 'Complete, no displacement', 'Undisplaced'],
          ['III', 'Complete, partial displacement; fragments still joined by the posterior retinaculum; head trabeculae no longer line up with the pelvis', 'Displaced'],
          ['IV', 'Complete, full displacement; head lies correctly in the acetabulum so trabeculae line up again', 'Displaced']
        ], credit: 'Garden stages: Apley & Solomon 10e, ch. 30, Fig. 30.5.', always: true },
        { t: 'table', caption: 'Pauwels classification (fracture line angle to the horizontal)', head: ['Type', 'Angle', 'Forces'], rows: [
          ['I', 'Up to 30°', 'Compression dominates'],
          ['II', '30° to 50°', 'Shear forces that may impair healing'],
          ['III', '50° and above', 'Shear dominates, with a varus force']
        ], credit: 'Courtesy: Shen M, et al. An update on the Pauwels classification. J Orthop Surg Res 2016;11:161 (CC BY 4.0), after Pauwels 1935.', always: true },
        { t: 'warn', text: 'Pauwels angle changes with leg rotation and abduction on the film, and observers agree poorly (kappa 0.31 in one study). Use it as a guide to shear, not as a rule. For a steep (type III) fracture, fixed-angle devices are generally favoured biomechanically over cannulated screws.' }
      ],
      refs: ['apley10-ch30', 'shen-pauwels-2016']
    },
    {
      kind: 'decision',
      quick: [
        { t: 'pathway', id: 'nof-decision', label: 'Which operation? Step-by-step decision', always: true },
        { t: 'rec', org: 'NICE CG124', strength: 'Standard', text: 'Operate on the day of admission or the day after. Treat correctable problems (anaemia, anticoagulation, volume depletion, uncontrolled diabetes or heart failure, chest infection) promptly so surgery is not delayed.', ref: 'nice-cg124', always: true },
        { t: 'rec', org: 'AAOS 2021', strength: 'Strong', text: 'For an unstable (displaced) femoral neck fracture in an older adult, arthroplasty is recommended over fixation. Use a cemented femoral stem.', ref: 'aaos-hip-2021', always: true },
        { t: 'table', head: ['Fracture', 'Operation'], rows: [
          ['Truly undisplaced (Garden I–II) on both views', 'Three parallel cannulated screws or a sliding hip screw; arthroplasty is often preferred in the frail elderly'],
          ['Displaced, older patient', 'Cemented hemiarthroplasty, or total hip replacement if criteria met'],
          ['Displaced, young patient', 'Urgent anatomical reduction and fixation to save the head'],
          ['Basicervical', 'Treat like an intertrochanteric fracture']
        ], always: true },
        { t: 'rec', org: 'NICE CG124', strength: 'Standard', text: 'Consider total hip replacement rather than hemiarthroplasty if the patient walked independently outdoors with no more than a stick, has no comorbidity that makes it unsuitable, and is expected to live independently beyond 2 years.', ref: 'nice-cg124' },
        { t: 'rec', org: 'AAOS 2021', strength: 'Moderate', text: 'Unipolar and bipolar hemiarthroplasty are equally beneficial. Total hip arthroplasty may offer a functional benefit in well-selected patients, with more complications.', ref: 'aaos-hip-2021' },
        { t: 'p', text: 'Non-operative care is limited to patients who would not survive anaesthesia. Even in high-risk patients, surgery is often the best palliation for pain and nursing.' }
      ],
      detailed: [
        { t: 'p', text: 'Fixing a displaced neck fracture in an older patient carries re-operation in 46%, non-union in 30% and osteonecrosis in 14% (Apley). Fixing a fracture in a poor position risks failure: an anatomical reduction is mandatory if you fix.' },
        { t: 'rec', org: 'HEALTH trial', strength: 'Moderate', text: 'In 1495 independently walking patients over 50 with displaced neck fractures, total hip replacement did not reduce secondary procedures at 2 years compared with hemiarthroplasty, and gave a small, possibly unimportant gain in function.', ref: 'health-2019' },
        { t: 'p', text: 'Total hip replacement should also be considered in preference to hemiarthroplasty if treatment was delayed for weeks (acetabular damage suspected), or with metastatic disease or Paget’s disease (Apley). Dislocation after total hip replacement is 2–20%; acetabular erosion after hemiarthroplasty reaches 66% in active, independent patients.' }
      ],
      refs: ['nice-cg124', 'aaos-hip-2021', 'health-2019', 'apley10-ch30']
    },
    {
      kind: 'surgical',
      quick: [
        { t: 'figure', src: 'figures/apley-30-10-garden-alignment.webp', caption: 'Judging the reduction before fixing: on the AP view the trabecular line meets the medial shaft at 160° (acceptable 155–180°); on the lateral view the trabeculae should be in line (180°, acceptable within 20°).', credit: APLEY('30.10', '889'), always: true },
        { t: 'list', items: [
          'Screw fixation: at least three parallel cannulated screws, one along the inferior neck and one along the posterior neck cortex as a buttress. Entry must be above the lower margin of the lesser trochanter (stress riser).',
          'Undisplaced fixation: touch weight bearing for the first 6 weeks, then increase as the X-ray and symptoms allow.',
          'Hemiarthroplasty or total hip: a single type of cemented stem; consider an anterolateral rather than a posterior approach (NICE).',
          'Irreducible displaced fracture, patient under 60: open reduction through an anterior or anterolateral approach (Smith-Petersen or Watson-Jones).'
        ], always: true },
        { t: 'figure', src: 'figures/apley-30-11-screw-fixation.webp', caption: 'Cannulated screws: (a,b) a Garden II fracture stabilised with three screws; (c,d) ideal positions: one centrally supporting the inferior neck, two central in level skirting the anterior and posterior neck cortices, the lowest entering above the lesser trochanter.', credit: APLEY('30.11', '889') },
        { t: 'warn', text: 'Bone cement implantation syndrome is rare. Resuscitate well, lavage, dry and vent the canal and avoid excessive pressurisation. Tell the anaesthetist before cementing.' }
      ],
      detailed: [
        { t: 'p', text: 'Cemented stems give lower postoperative pain scores and fewer periprosthetic fractures than uncemented stems in osteoporotic bone, and a survival benefit in adjusted national-database analyses (Apley). Aspiration or capsulotomy to relieve intracapsular pressure has little evidence of benefit and low risk, and is often done.' }
      ],
      refs: ['nice-cg124', 'apley10-ch30']
    },
    {
      kind: 'postop',
      quick: [
        { t: 'rec', org: 'NICE CG124', strength: 'Standard', text: 'Operate so that the patient can bear full weight without restriction straight after surgery.', ref: 'nice-cg124', always: true },
        { t: 'rec', org: 'AAOS 2021', strength: 'Strong', text: 'Give tranexamic acid to reduce blood loss and transfusion. Use VTE prophylaxis. Spinal or general anaesthesia are both appropriate.', ref: 'aaos-hip-2021' },
        { t: 'list', items: [
          'In asymptomatic patients a transfusion threshold no higher than 8 g/dL is suggested (AAOS, moderate).',
          'Paracetamol regularly, opioids as needed; continue delirium screening, pressure-area, bowel and bladder care.',
          'Start bone health assessment and falls assessment before discharge.'
        ] }
      ],
      refs: ['nice-cg124', 'aaos-hip-2021']
    },
    {
      kind: 'rehab',
      quick: [
        { t: 'rec', org: 'NICE CG124', strength: 'Standard', text: 'Physiotherapy assessment and mobilisation the day after surgery, then at least once a day, within a ward-based hip fracture programme with orthogeriatric care.', ref: 'nice-cg124', always: true },
        { t: 'rec', org: 'AAOS 2021', strength: 'Strong', text: 'Use interdisciplinary (orthogeriatric) care programmes to reduce complications and improve outcomes.', ref: 'aaos-hip-2021' },
        { t: 'list', items: [
          'Most frail patients cannot limit their weight bearing: an instruction to limit it often means they are not mobilised. Remember “weight-bear to survive”.',
          'Recovery depends on pre-fracture activity; further improvement after 2–4 months is unlikely.'
        ] }
      ],
      refs: ['nice-cg124', 'aaos-hip-2021', 'apley10-ch30']
    },
    {
      kind: 'complications',
      quick: [
        { t: 'table', head: ['Complication', 'Key facts'], rows: [
          ['Delay to theatre', 'Strong evidence of higher mortality if surgery is delayed more than 24–36 hours'],
          ['Osteonecrosis', 'About 30% after displaced and 10% after undisplaced fractures; X-ray changes may take up to 18 months. Over 45 years: joint replacement'],
          ['Non-union', 'More than 30% of femoral neck fractures; higher when severely displaced. Young: osteotomy, or revise fixation with bone graft. Elderly: joint replacement'],
          ['After arthroplasty', 'Dislocation (2–20% after total hip), infection, periprosthetic fracture, embolism, acetabular erosion'],
          ['General', 'Delirium, pneumonia, DVT/PE, pressure sores. About half of survivors over 80 do not regain independent walking']
        ], credit: 'Apley & Solomon 10e, ch. 30.', always: true }
      ],
      refs: ['apley10-ch30']
    },
    {
      kind: 'guidelines',
      quick: [
        { t: 'list', items: [
          'AAOS Management of Hip Fractures in Older Adults CPG (December 2021).',
          'NICE CG124 Hip fracture: management (2011, last updated 2023).',
          'HEALTH trial (NEJM 2019): total hip replacement versus hemiarthroplasty.'
        ] }
      ],
      refs: ['aaos-hip-2021', 'nice-cg124', 'health-2019']
    },
    { kind: 'references', quick: [] }
  ]
};
