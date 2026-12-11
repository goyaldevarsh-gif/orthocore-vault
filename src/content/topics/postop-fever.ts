import type { Topic } from '../types';

export const postopFever: Topic = {
  id: 'postop-fever',
  title: 'Post-operative Fever (After Arthroplasty)',
  format: 'guide',
  area: 'trauma',
  category: 'ward',
  region: 'Ward',
  crumb: 'Trauma / Ward & Perioperative Care',
  summary: 'Early fever is usually benign: examine for a source before ordering a work-up',
  aliases: ['pyrexia', 'fever after surgery', 'post op fever', 'temperature after knee replacement', 'POD1 fever', 'febrile after THA', 'wound infection fever'],
  status: 'full',
  review: { status: 'draft' },
  verify: [
    'No guideline for post-operative fever in orthopaedic patients was found. This guide rests on one retrospective single-centre study of 2,470 primary hip and knee replacements (Li 2022) and applies to those patients only.',
    'The study did not measure the yield of cultures or chest X-ray, so these are not discussed.',
    'Late fever, a hot red wound, drainage or severe pain need a senior review for infection regardless of this guide.'
  ],
  updated: '2026-12-10',
  badges: ['Limited evidence'],
  quickCard: {
    basis: 'Li 2022 (fever after arthroplasty). Single review; no guideline',
    look: [
      "Repeat the temperature (the study defined fever as axillary above 38 °C). Look for a source: wound, chest, urine, calves, drip sites, pressure areas."
    ],
    act: [
      "Early fever with no source: symptomatic treatment and observation; the authors do not recommend a comprehensive work-up.",
      "Source found: treat it and escalate."
    ],
    flags: [
      "Late, persistent fever or wound signs: senior review for infection."
    ],
    numbers: [
      "Knee replacement fever rate 3% (most common day 2); hip replacement 6% (day 1). Single retrospective study: only 3 periprosthetic infections, none in patients who had fever."
    ]
  },
  keyPoints: [
    'In this study 3% of knee and 6% of hip replacement patients had fever (axillary above 38 °C).',
    'Knee: fever peaked most often on day 2. Hip: most often on day 1.',
    'The authors describe early fever as a normal physiological response that does not raise the chance of periprosthetic infection.',
    'If there is no wound, urinary or chest source, they advise symptomatic treatment and no comprehensive work-up.',
    'Higher post-operative C-reactive protein (CRP) was linked to fever; so was a fall in haemoglobin in hip patients.'
  ],
  refs: ['li-fever-2022'],
  sections: [
    {
      kind: 'guide', id: 'approach', title: 'Approach',
      quick: [
        { t: 'steps', items: [
          { title: 'Confirm', text: 'Repeat the temperature. The study defined fever as axillary above 38 °C.' },
          { title: 'Examine for a source', text: 'Wound (redness, heat, discharge), chest, urine, calves, drip sites, pressure areas.' },
          { title: 'Early and no source', text: 'Symptomatic treatment and observation. The authors do not recommend a comprehensive work-up in this setting.' },
          { title: 'Source found', text: 'Treat the source and escalate.' },
          { title: 'Late, persistent, or wound signs', text: 'Senior review for infection. This guide does not cover it.' }
        ], always: true },
        { t: 'table', head: ['Operation', 'Fever rate', 'Most common day'], rows: [
          ['Knee replacement (n = 1,674)', '3%', 'Day 2 (38% of febrile patients)'],
          ['Hip replacement (n = 796)', '6%', 'Day 1 (65% of febrile patients)']
        ], credit: 'Li et al., BMC Musculoskelet Disord 2022 (single centre, 2020, retrospective).', always: true }
      ],
      refs: ['li-fever-2022']
    },
    {
      kind: 'guide', id: 'limits', title: 'Limits of the evidence',
      quick: [
        { t: 'list', items: [
          'Single centre, retrospective. Patients were also on NSAIDs and antibiotic prophylaxis, which may blunt fever.',
          'Only 3 periprosthetic infections occurred, all in patients who had not had fever, over at least one year.',
          'Fever and infection rates were not directly linked, so this does not prove fever never matters.'
        ], always: true }
      ],
      refs: ['li-fever-2022']
    },
    { kind: 'references', quick: [] }
  ]
};
