import type { Topic } from '../types';

export const fractureRelatedInfection: Topic = {
  id: 'fracture-related-infection',
  title: 'Fracture-Related Infection (FRI)',
  format: 'guide',
  area: 'trauma',
  category: 'complications',
  region: 'Complications',
  crumb: 'Trauma / Complications',
  summary: 'How to confirm infection around a fracture or implant, and the basic plan: sample, debride, keep or change the implant, cover the soft tissue, antibiotics',
  aliases: ['FRI', 'infected nonunion', 'infected implant', 'implant infection', 'osteomyelitis after fracture', 'post-traumatic osteomyelitis', 'DAIR', 'implant retention', 'implant exchange', 'deep infection after fixation', 'chronic osteomyelitis', 'sinus'],
  status: 'full',
  review: { status: 'draft' },
  verify: [
    'BOAST Fracture Related Infections (2019) was read through a web summary tool from the BOA web page. The linked PDF was not opened. BOAST gives standards without evidence grades, so none are shown. The 5-sample rule and 2-week antibiotic-free period match the consensus papers.',
    'Both sources are international expert-group consensus papers (open access, CC BY 4.0), not a national guideline. Diagnosis: Govaert 2020 (J Orthop Trauma). Treatment: Metsemakers 2020 (Arch Orthop Trauma Surg). The last 2,717 characters of the diagnosis paper and the last 20,000 of the treatment paper were not read.',
    'No antibiotic names, doses or route are given here. The paper says durations of 6 to 12 weeks are common, decided by a multidisciplinary team. Use your hospital protocol and an infectious disease or microbiology opinion.',
    'The paper’s own classification by time (early, delayed, late) is shown only to explain the debate. The authors say there is no strong evidence for a time-based rule.',
    'Imaging and serum marker cut-offs are not given: no source with numbers was opened.'
  ],
  updated: '2026-12-11',
  badges: ['BOAST FRI 2019', 'FRI consensus'],
  quickCard: {
    basis: 'FRI Consensus Group: diagnosis (Govaert et al., J Orthop Trauma 2020) and general treatment principles (Metsemakers et al., Arch Orthop Trauma Surg 2020)',
    look: [
      'Confirmed by any one: a sinus, fistula or wound breakdown reaching bone or implant; pus seen at surgery; the same bacteria in 2 or more deep samples; bacteria on tissue stain; many white cells on histology.',
      'Suspected by: redness, swelling, warmth, fever 38.3°C or more, persisting or new wound drainage, raised markers, loose implant, bone lysis, non-union.'
    ],
    act: [
      'Take 5 or more deep tissue samples with a separate instrument for each. Try to take them before antibiotics.',
      'Debride all dead and poorly perfused tissue until bone bleeds in many fine points.',
      'Decide: keep the implant (stable fracture and implant) or change it (unstable, poor reduction, or healed so remove it).',
      'Cover the soft tissue as soon as practically possible. Start broad antibiotics after sampling, unless the patient is septic.'
    ],
    flags: [
      'Give antibiotics before sampling only if the patient is septic, and take blood cultures first.',
      'NPWT is only a bridge: no more than about 1 week.'
    ],
    numbers: [
      'Common antibiotic course: 6 to 12 weeks. Follow up for 12 months or more after stopping treatment.'
    ]
  },
  keyPoints: [
    'One confirmatory sign is enough to diagnose FRI. Suggestive signs mean look harder.',
    'Take deep samples. Swabs of a sinus are not enough.',
    'The fracture’s stability and the implant’s stability decide whether to keep the implant.',
    'Debride well, cover the soft tissue, and treat with a team.',
    'This is not a one-surgeon problem: involve microbiology and plastics.'
  ],
  refs: ['govaert-fri-diagnosis-2020', 'metsemakers-fri-treatment-2020', 'boast-fri-2019'],
  sections: [
    {
      kind: 'guide', id: 'diagnose', title: 'Is it infected? The consensus criteria',
      quick: [
        { t: 'pathway', id: 'fri-diagnosis-pathway', label: 'Diagnose FRI: step-by-step', always: true },
        { t: 'table', head: ['Confirmatory (one is enough)', 'Suggestive (investigate further)'], rows: [
          ['Fistula, sinus or wound breakdown with a connection to the bone or implant', 'Redness, swelling, warmth'],
          ['Pus from the wound, or pus seen at surgery', 'Fever of 38.3°C or more'],
          ['The same bacteria from 2 or more separate deep tissue or implant samples', 'New, increasing or persistent wound drainage after the first few days'],
          ['Bacteria seen in deep tissue on a special stain', 'Raised white cell count, CRP or ESR'],
          ['More than 5 polymorphs per high-power field on histology', 'Implant loosening, bone lysis, non-union, sequestrum or periosteal new bone on imaging']
        ], credit: 'Govaert GAM, Kuehl R, Atkins BL, et al. Diagnosing fracture-related infection: current concepts and recommendations. J Orthop Trauma 2020;34:8–17 (CC BY 4.0). Summarised.', always: true },
        { t: 'warn', text: 'Suggestive signs alone do not prove infection. Many are normal in the first days after surgery. Look for signs that continue or are new after the first few days.', always: true }
      ],
      refs: ['govaert-fri-diagnosis-2020']
    },
    {
      kind: 'guide', id: 'sample', title: 'Sampling: how to get a diagnosis',
      quick: [
        { t: 'list', items: [
          'Deep tissue samples are mandatory. The paper prefers five samples.',
          'Use a separate instrument for each sample, to avoid cross-contamination.',
          'Where possible avoid antibiotics for at least 2 weeks before sampling. If infection is suspected, give antibiotics only after samples are taken.',
          'Give antibiotics straight away only if the patient is septic, and take blood cultures first.',
          'Send tissue for culture and also for histology.'
        ], always: true },
        { t: 'table', head: ['BOAST Fracture Related Infections (2019)', 'Standard'], rows: [
          ['Septic patient', 'Medical assessment and blood cultures at once. Do not delay parenteral antibiotics'],
          ['Early infection, patient not systemically unwell', 'Consultant clinic review within 48 hours. No antibiotics before that review'],
          ['Samples at debridement', '5 microbiology samples around the fracture, each with a separate sterile instrument and no-touch technique. 2 histology samples in chronic infection or if an acute case is doubtful'],
          ['Antibiotic-free period before sampling', 'Agree with microbiology. At least 2 weeks in non-acute cases'],
          ['Empirical antibiotics without a work-up', 'Should not be given. Stop any already started'],
          ['After sampling', 'Start broad-spectrum antibiotics, review at 48 hours, narrow to culture-specific treatment as soon as possible'],
          ['Late, recurrent or non-responding infection, infected non-union, large bone or soft-tissue defect', 'Discuss with a bone infection multidisciplinary team'],
          ['Inpatients with proven or suspected infection', 'Weekly multidisciplinary review'],
          ['Any re-operation for non-union or delayed union', 'Think of infection and take the same samples, unless the fracture is soundly united and the surgery is elective metal removal']
        ], credit: 'British Orthopaedic Association. BOAST: Fracture Related Infections (September 2019). Summarised. BOAST states no evidence grades.', always: true }
      ],
      refs: ['govaert-fri-diagnosis-2020', 'metsemakers-fri-treatment-2020', 'boast-fri-2019']
    },
    {
      kind: 'guide', id: 'treat', title: 'Treatment plan',
      quick: [
        { t: 'pathway', id: 'fri-treatment-pathway', label: 'Keep or change the implant? Step-by-step', always: true },
        { t: 'table', head: ['Step', 'What to do'], rows: [
          ['1. Team', 'Use a multidisciplinary team. Refer complex cases to a specialised centre.'],
          ['2. Host', 'Optimise nutrition, smoking, blood sugar and blood supply.'],
          ['3. Stability', 'Fracture stability is key to the plan.'],
          ['4. Debridement', 'Remove dead tissue, poorly perfused tissue and non-essential foreign bodies. Resect bone until it bleeds in many fine points. This is not a tumour resection.'],
          ['5. Irrigation', 'Normal saline at low pressure. No additives.'],
          ['6. Dead space', 'Fill with healthy living tissue where possible. Use local antimicrobials for remaining bone defects.'],
          ['7. Cover', 'Cover the soft tissue as soon as practically possible. Local muscle flaps suit the proximal tibia and distal femur. The lower third of the tibia usually needs free tissue transfer.'],
          ['8. Antibiotics', 'After samples. Broad cover first (including a glycopeptide or lipopeptide and a gram-negative agent), then narrow by culture. 6 to 12 weeks is common. After full excision of dead tissue, 2 weeks may be enough.'],
          ['9. Follow-up', 'At least 12 months after surgery and antibiotics have stopped.']
        ], credit: 'Metsemakers WJ, Morgenstern M, Senneville E, et al. General treatment principles for fracture-related infection: recommendations from an international expert group. Arch Orthop Trauma Surg 2020;140:1013–1027 (CC BY 4.0). Summarised.', always: true },
        { t: 'warn', text: 'The paper cites early (under 2 weeks), delayed (3 to 10 weeks) and late (over 10 weeks) infection, and an acute/chronic split at 6 weeks, but says there is no robust evidence for deciding by time alone. Decide by the picture in front of you.', always: true },
        { t: 'link', to: '/topic/open-fracture-management', label: 'Open fracture management', sub: 'Prevent infection from the start', always: true },
        { t: 'link', to: '/topic/septic-arthritis-osteomyelitis', label: 'Septic arthritis and osteomyelitis', sub: 'Infection without an implant', always: true },
        { t: 'link', to: '/topic/surgical-site-infection', label: 'Surgical site infection', sub: 'Superficial wound infection', always: true }
      ],
      refs: ['metsemakers-fri-treatment-2020']
    },
    { kind: 'references', quick: [] }
  ]
};
