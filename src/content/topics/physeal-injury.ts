import type { Topic } from '../types';

const APLEY = (fig: string, page: string) => `Courtesy: Apley & Solomon’s System of Orthopaedics and Trauma, 10th ed. (CRC Press, 2018), Figure ${fig}, p. ${page}.`;

export const physealInjury: Topic = {
  id: 'physeal-injury',
  title: 'Physeal Injuries (Salter–Harris)',
  area: 'trauma',
  category: 'paeds-trauma',
  region: 'Paediatric',
  crumb: 'Trauma / Paediatric',
  summary: 'Classify, reduce gently, and anatomically reduce types 3 and 4',
  aliases: ['Salter Harris', 'Salter-Harris', 'SH', 'growth plate fracture', 'physeal fracture', 'epiphyseal injury', 'Thurston-Holland', 'physeal bar', 'growth arrest'],
  status: 'full',
  review: { status: 'draft' },
  verify: [
    'Priority-body re-check (AAOS, AO, OTA, BOA, ESSKA, IOA, ISAKOS, AOFAS): Textbook only (Apley, Rockwood children). No AAOS, BOA, POSNA or NICE graded guideline was read.',
    'No NICE, BOAST or AAOS guideline covers physeal injuries in general. All content is from Apley 10e ch. 23; site-specific guidance is in the individual fracture topics.'
  ],
  updated: '2026-12-10',
  badges: ['Salter–Harris', 'Textbook based'],
  quickCard: {
    look: [
      "Pain and tenderness near a joint in a child warrants an X-ray even with little deformity. Always consider non-accidental injury.",
      "The physis is radiolucent: compare with the normal side; look for a widened gap, joint incongruity or a tilted epiphysis. If in doubt, repeat the X-ray after 4–5 days."
    ],
    act: [
      "Undisplaced: cast 2–4 weeks; for types 3 and 4 add X-rays at 4 and about 10 days.",
      "Displaced type 1 or 2: reduce early, usually closed; splint 3–6 weeks.",
      "Displaced type 3 or 4: anatomical reduction of joint surface and physis; open reduction with smooth K-wires if closed fails."
    ],
    flags: [
      "Types 3 and 4 need perfect anatomical reduction or growth is disturbed.",
      "Type 5 (crush) is usually diagnosed in retrospect; follow growth after types 3, 4, 5 and knee injuries."
    ],
    numbers: [
      "Type 2 (Thurston–Holland fragment) is the commonest.",
      "Bony bar under one-third of the physis width: excise and fill with fat; larger bars: no excision, corrective osteotomy."
    ]
  },
  keyPoints: [
    'Over 10% of children’s fractures involve the physis (Apley).',
    'Pain and tenderness near a joint after injury in a child: X-ray, and compare with the other side.',
    'Types 1 and 2: closed reduction, splint 3–6 weeks; excellent prognosis.',
    'Types 3 and 4: perfect anatomical reduction; open reduction with smooth K-wires if closed fails.',
    'Undisplaced type 3 or 4: check X-ray at 4 days and about 10 days for late displacement.'
  ],
  refs: ['apley10-physis'],
  sections: [
    {
      kind: 'fundamentals',
      quick: [
        { t: 'list', items: [
          'The physis is weaker than ligaments, so a strain that tears a ligament in an adult separates the physis in a child.',
          'Most fractures run through the hypertrophic or calcified layer, which spares growth.',
          'A fracture across the germinal (reproductive) layers can cause premature fusion and growth disturbance.',
          'Commoner in boys, in infancy or at 10–12 years. Always consider non-accidental injury.'
        ], always: true }
      ],
      refs: ['apley10-physis']
    },
    {
      kind: 'evaluation',
      quick: [
        { t: 'p', text: 'Deformity is often minimal. Any pain and tenderness near a joint after injury in a child should prompt an X-ray (Apley).', always: true }
      ],
      refs: ['apley10-physis']
    },
    {
      kind: 'imaging',
      quick: [
        { t: 'list', items: [
          'The physis is radiolucent and the epiphysis may be partly ossified, so compare with the normal side.',
          'Clues: widened physeal gap, joint incongruity, tilted epiphyseal axis.',
          'If in doubt, repeat the X-ray after 4–5 days.',
          'Type 5 is usually diagnosed only in retrospect. CT or MRI sizes a later physeal bar.'
        ], always: true }
      ],
      refs: ['apley10-physis']
    },
    {
      kind: 'classification',
      quick: [
        { t: 'figure', src: 'figures/apley-23-46-salter-harris.webp', caption: 'Salter–Harris types 1 to 5.', credit: APLEY('23.46', '750'), always: true },
        { t: 'table', head: ['Type', 'Fracture line', 'Growth risk'], rows: [
          ['1', 'Transverse through the physis (separation)', 'Uncommon'],
          ['2', 'Through physis, exits through metaphysis (Thurston–Holland fragment). Commonest', 'Seldom'],
          ['3', 'Through epiphysis into the joint, then along the physis', 'May disturb growth; joint surface involved'],
          ['4', 'Through epiphysis, physis and metaphysis', 'Asymmetrical growth if displaced'],
          ['5', 'Crush of the physis, no visible fracture', 'Growth arrest']
        ], credit: 'Apley & Solomon 10e, pp. 749–750.', always: true }
      ],
      refs: ['apley10-physis']
    },
    {
      kind: 'decision',
      quick: [
        { t: 'table', head: ['Injury', 'Plan (Apley)'], rows: [
          ['Undisplaced', 'Cast or close-fitting slab 2–4 weeks'],
          ['Undisplaced type 3 or 4', 'As above, plus X-ray at 4 days and about 10 days'],
          ['Displaced type 1 or 2', 'Reduce as soon as possible, usually closed; splint 3–6 weeks'],
          ['Displaced type 3 or 4', 'Gentle manipulation under GA; cast 4–8 weeks if anatomical'],
          ['Type 3 or 4 not anatomical closed', 'Immediate open reduction and smooth K-wires; splint 4–6 weeks']
        ], always: true }
      ],
      refs: ['apley10-physis']
    },
    {
      kind: 'surgical',
      quick: [
        { t: 'p', text: 'Use smooth K-wires across the physis. Types 3 and 4 need perfect anatomical reduction of both the joint surface and the physis (Apley).', always: true }
      ],
      refs: ['apley10-physis']
    },
    {
      kind: 'postop',
      quick: [
        { t: 'p', text: 'After 4–6 weeks of splintage for an operated type 3 or 4, the child needs about as long again before unrestricted activity (Apley).', always: true }
      ],
      refs: ['apley10-physis']
    },
    {
      kind: 'rehab',
      quick: [
        { t: 'p', text: 'Follow growth after types 3, 4 and 5, and after knee physeal injuries, to catch asymmetry or arrest early.', always: true }
      ],
      refs: ['apley10-physis']
    },
    {
      kind: 'complications',
      quick: [
        { t: 'table', head: ['Problem', 'Management (Apley)'], rows: [
          ['Growth disturbance after types 1–2', 'Rare if reduced; exception: distal femur and proximal tibia (undulating physes)'],
          ['Partial fusion, asymmetrical growth', 'Types 3 and 4'],
          ['Premature fusion, short limb', 'Type 5'],
          ['Bony bar under one-third of physis width', 'Excise and fill with fat graft'],
          ['Larger bar or established deformity', 'Bar excision contraindicated; corrective osteotomy (may need repeating)']
        ], always: true }
      ],
      refs: ['apley10-physis']
    },
    {
      kind: 'guidelines',
      quick: [
        { t: 'p', text: 'No general guideline covers physeal injuries. See the site-specific topics: supracondylar humerus, paediatric forearm and wrist, femoral shaft (children).' }
      ],
      refs: ['apley10-physis']
    },
    { kind: 'references', quick: [] }
  ]
};
