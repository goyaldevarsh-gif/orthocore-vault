import type { Topic } from '../types';

export const pressureUlcers: Topic = {
  id: 'pressure-ulcers',
  title: 'Pressure Ulcers: Prevention and Care',
  format: 'guide',
  area: 'trauma',
  category: 'ward',
  region: 'Ward',
  crumb: 'Trauma / Ward & Perioperative Care',
  summary: 'Assess risk, offload, reposition, stage the ulcer and dress it correctly',
  aliases: ['bed sore', 'pressure sore', 'pressure injury', 'Braden', 'Waterlow', 'Norton', 'heel ulcer', 'repositioning', 'NPUAP', 'NPIAP', 'slough', 'eschar', 'unstageable'],
  status: 'full',
  review: { status: 'draft' },
  verify: [
    'Priority-body re-check (AAOS, AO, OTA, BOA, ESSKA, IOA, ISAKOS, AOFAS): NICE CG179 and NPIAP only. No priority-body orthopaedic guideline applies.',
    'Stage definitions are summarised from the text of the NPIAP 2016 paper; the full wording sits in its figure boxes. Check against the NPIAP staging poster.',
    'NICE CG179 uses the “category” wording (NPUAP-EPUAP); NPIAP uses “stage”. Both are shown.'
  ],
  updated: '2026-12-10',
  badges: ['NICE CG179', 'NPIAP'],
  quickCard: {
    look: [
      "Document a risk assessment on admission (Braden, Waterlow or Norton with clinical judgement); check pressure areas for colour change, heat, firmness and moisture; test non-blanching erythema.",
      "Categorise any ulcer (NPUAP-EPUAP) at each assessment; record surface area and depth."
    ],
    act: [
      "Reposition at least every 6 hours if at risk and every 4 hours if high risk; high-specification foam mattress; offload heels.",
      "Warm, moist healing dressings for category 2–4; autolytic debridement; nutritional supplements only for a deficiency.",
      "Antibiotics only for systemic sepsis, spreading cellulitis or osteomyelitis."
    ],
    flags: [
      "No skin massage; no gauze, routine antiseptics, electrotherapy or hyperbaric oxygen.",
      "Do not remove stable eschar on a heel or ischaemic limb; deep tissue injury may evolve."
    ],
    numbers: [
      "NPIAP stages: 1 non-blanchable, 2 partial thickness, 3 full thickness, 4 exposed deeper structures, plus unstageable and deep tissue injury."
    ]
  },
  keyPoints: [
    'Assess risk on admission and whenever the condition changes. Use a validated scale (Braden, Waterlow or Norton) with clinical judgement.',
    'Reposition at least every 6 hours if at risk and at least every 4 hours if high risk, and record the frequency.',
    'Use a high-specification foam mattress; offload the heels.',
    'Do not massage or rub the skin to prevent ulcers.',
    'Stage every ulcer and record its area and depth. Do not use gauze dressings to treat it.'
  ],
  refs: ['nice-cg179', 'edsberg-npiap-2016'],
  sections: [
    {
      kind: 'guide', id: 'prevent', title: 'Prevention',
      quick: [
        { t: 'rec', org: 'NICE CG179', strength: 'Standard', text: 'Document a risk assessment for adults admitted to secondary care. Consider a validated scale (Braden, Waterlow, Norton) alongside clinical judgement, and reassess when clinical status changes.', ref: 'nice-cg179', always: true },
        { t: 'rec', org: 'NICE CG179', strength: 'Standard', text: 'Offer a skin assessment to adults at high risk: check pressure areas for colour change, heat, firmness and moisture. Test non-blanching erythema by finger palpation or diascopy; if present, act and repeat the assessment at least every 2 hours until resolved.', ref: 'nice-cg179', always: true },
        { t: 'table', head: ['Risk level', 'Reposition'], rows: [
          ['At risk', 'Frequently and at least every 6 hours'],
          ['High risk', 'Frequently and at least every 4 hours']
        ], credit: 'NICE CG179, recommendations 1.1.8 and 1.1.9. Document the frequency required.', always: true },
        { t: 'list', items: [
          'High-specification foam mattress for adults admitted to secondary care; consider a high-specification foam theatre mattress.',
          'Discuss a strategy to offload heel pressure in the care plan.',
          'High-specification foam or equivalent cushion for wheelchair users or long sitting.',
          'Consider a barrier preparation for skin at risk from moisture or incontinence.'
        ], always: true },
        { t: 'warn', text: 'Do not offer skin massage or rubbing to prevent a pressure ulcer. Do not give nutritional supplements or extra fluids specifically to prevent ulcers if intake and hydration are adequate (NICE CG179).', always: true }
      ],
      refs: ['nice-cg179']
    },
    {
      kind: 'guide', id: 'stage', title: 'Staging',
      quick: [
        { t: 'rec', org: 'NICE CG179', strength: 'Standard', text: 'Categorise each ulcer using a validated tool such as the NPUAP-EPUAP system, repeat at each assessment, and document surface area and an estimate of depth. Do not routinely measure volume.', ref: 'nice-cg179', always: true },
        { t: 'table', head: ['Stage (NPIAP 2016)', 'Key feature'], rows: [
          ['1', 'Intact skin, non-blanchable'],
          ['2', 'Partial-thickness loss, viable pink or red moist bed, or intact or ruptured serum-filled blister'],
          ['3', 'Full-thickness tissue loss'],
          ['4', 'Extensive full-thickness loss with exposed deeper structures such as fascia'],
          ['Unstageable', 'Full-thickness loss, extent hidden by slough or eschar. Do not remove stable eschar on a heel or ischaemic limb'],
          ['Deep tissue pressure injury', 'Persistent non-blanchable deep red, maroon or purple discoloration; may evolve or resolve'],
          ['Device-related', 'An aetiology, not a stage: stage the injury as usual']
        ], credit: 'Summarised from Edsberg et al., NPIAP staging system, J Wound Ostomy Continence Nurs 2016.', always: true }
      ],
      refs: ['nice-cg179', 'edsberg-npiap-2016']
    },
    {
      kind: 'guide', id: 'treat', title: 'Treatment',
      quick: [
        { t: 'table', head: ['Do', 'Do not'], rows: [
          ['High-specification foam mattress; consider a dynamic support surface', 'Standard-specification foam mattress'],
          ['Autolytic debridement with an appropriate dressing; consider sharp debridement if autolytic would be slow', 'Routine larval therapy or enzymatic debridement'],
          ['Warm, moist healing dressing for category 2, 3 and 4 ulcers; discuss the dressing with the patient', 'Gauze dressings'],
          ['Systemic antibiotics for systemic sepsis, spreading cellulitis or underlying osteomyelitis', 'Antibiotics to heal an ulcer, or for positive swabs alone'],
          ['Nutritional supplements if there is a nutritional deficiency', 'Routine topical antiseptics or antimicrobials'],
          ['Offload heels in the care plan', 'Routine negative pressure wound therapy, unless it is needed to reduce dressing changes'],
          ['', 'Electrotherapy or hyperbaric oxygen']
        ], credit: 'NICE CG179, recommendations 1.4.', always: true }
      ],
      refs: ['nice-cg179']
    },
    { kind: 'references', quick: [] }
  ]
};
