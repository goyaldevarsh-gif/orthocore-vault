import type { Topic } from '../types';

export const pinSiteCare: Topic = {
  id: 'pin-site-care',
  title: 'Pin Site Care',
  format: 'guide',
  area: 'trauma',
  category: 'ward',
  region: 'Ward',
  crumb: 'Trauma / Ward & Perioperative Care',
  summary: 'Weekly chlorhexidine in alcohol, a non-shedding dressing with light compression, and early recognition of infection',
  aliases: ['external fixator care', 'ex fix care', 'pin tract infection', 'Ilizarov pin care', 'wire site', 'K-wire site', 'pin site infection'],
  status: 'full',
  review: { status: 'draft' },
  verify: [
    'Priority-body re-check (AAOS, AO, OTA, BOA, ESSKA, IOA, ISAKOS, AOFAS): RCN 2022 only. No AAOS, OTA or BOA graded guideline on pin-site care was read.',
    'This is expert consensus (RCN 2022, 30 respondents), not trial evidence. The guidance itself leaves open the chlorhexidine strength (0.5% or 2% in alcohol is used), the best dressing type and the timing of the first dressing.',
    'No pin site infection grading table is reproduced in this guidance; Checketts–Otterburn grading is not shown here because it was not opened.'
  ],
  updated: '2026-12-10',
  badges: ['RCN 2022', 'Ward'],
  quickCard: {
    look: [
      "Spreading redness, increasing pin site pain, reduced movement or weight bearing, increased swelling or discharge (frank pus is not always present).",
      "Swabs are not useful for diagnosing pin site infection."
    ],
    act: [
      "Clean with chlorhexidine in alcohol (saline if contraindicated) using non-shedding material; weekly clean and dress, earlier if wet.",
      "Keep covered with a non-shedding dressing and light compression; leave a crust that seals the site unless infected; no bathing, shower only just before the dressing change."
    ],
    flags: [
      "Suspected infection: escalate to the orthopaedic team the same day; the RCN guidance gives no antibiotic advice."
    ],
    numbers: [
      "Weekly dressing change; more often if infection is suspected."
    ]
  },
  keyPoints: [
    'Clean pin sites with chlorhexidine in alcohol; saline if contraindicated. Use non-shedding material, not gauze or cotton wool.',
    'Clean and dress weekly; change sooner if the dressing is wet or there is copious discharge.',
    'Keep sites covered with a non-shedding dressing and apply light compression from the first dressing.',
    'No bathing. Showering is allowed just before a dressing change.',
    'Take patient-reported pain seriously. Wound swabs are not useful for diagnosing pin site infection.'
  ],
  refs: ['rcn-pinsite-2022'],
  sections: [
    {
      kind: 'guide', id: 'routine', title: 'Routine care',
      quick: [
        { t: 'rec', org: 'RCN 2022', strength: 'Expert consensus', text: 'Clean pin and wire sites with chlorhexidine in alcohol unless skin condition, open wounds or sensitivity contraindicate it; use saline then. Use non-shedding cleansing material.', ref: 'rcn-pinsite-2022', always: true },
        { t: 'table', head: ['Step', 'RCN 2022 guidance'], rows: [
          ['Frequency', 'Weekly clean and dress. Change earlier if wet or heavy discharge; more often if infection is suspected'],
          ['Dressing', 'Cover at all times with a non-shedding dressing that keeps moisture and exudate away. No consensus on foam, gauze or chlorhexidine dressing'],
          ['Compression', 'Light compression from the first dressing using a bung, clip or other device, kept up throughout treatment'],
          ['Crusts', 'Gently remove dried exudate above wound level. Leave crust that seals the pin site unless infection is present'],
          ['Washing', 'No bathing. Shower only just before the weekly dressing change, then dry the frame and skin, clean and re-dress. Non-scented emollient on surrounding skin, avoiding the pin margin'],
          ['Swabs', 'Not useful for diagnosing pin site infection']
        ], credit: 'Royal College of Nursing, Guidance on Pin Site Care, February 2022 (009 907).', always: true }
      ],
      refs: ['rcn-pinsite-2022']
    },
    {
      kind: 'guide', id: 'infection', title: 'Recognising infection',
      quick: [
        { t: 'list', items: [
          'Spreading redness around the pin.',
          'Increasing pin site pain.',
          'Reduced movement, mobility or weight bearing.',
          'Increased swelling or discharge. Frank pus is not present in every case.',
          'Increase dressing changes and, if suspected or confirmed, gently remove crusts or plugs while cleaning.'
        ], always: true },
        { t: 'warn', text: 'The RCN guidance gives no antibiotic advice. Escalate suspected infection to the orthopaedic team the same day.', always: true }
      ],
      refs: ['rcn-pinsite-2022']
    },
    { kind: 'references', quick: [] }
  ]
};
