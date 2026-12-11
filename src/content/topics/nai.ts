import type { Topic } from '../types';

export const nai: Topic = {
  id: 'non-accidental-injury',
  title: 'Non-Accidental Injury (Child Safeguarding)',
  area: 'trauma',
  category: 'paeds-trauma',
  region: 'Paediatric',
  crumb: 'Trauma / Paediatric',
  summary: 'When to consider or suspect maltreatment in a child with a fracture, and what to do',
  aliases: ['NAI', 'child abuse', 'safeguarding', 'battered baby', 'child maltreatment', 'inflicted injury', 'fractures of different ages', 'metaphyseal fracture child abuse'],
  status: 'full',
  review: { status: 'draft' },
  verify: [
    'Priority-body re-check (AAOS, AO, OTA, BOA, ESSKA, IOA, ISAKOS, AOFAS): NICE CG89 and NG38 only (no per-recommendation grade). No AAOS, BOA or OTA graded source was read.',
    'Actions follow NICE CG89 (UK). In India, follow your hospital’s safeguarding and medico-legal protocol; reporting routes differ from UK children’s social care.'
  ],
  updated: '2026-12-10',
  badges: ['NICE CG89', 'NICE NG38'],
  quickCard: {
    look: [
      "Fractures without a bone condition, with no explanation or an unsuitable one, of different ages, or occult on X-ray. Hand, ligature or implement-shaped bruises; bruising on non-bony areas; unexplained burns or scalds.",
      "Look on every X-ray for other fractures of different ages, severe metaphyseal change, periosteal new bone. Repeated attendances or a distant unit; history that does not fit the mechanism."
    ],
    act: [
      "Consider: discuss with a more experienced colleague or community paediatrician, gather information from other agencies, arrange a review.",
      "Suspect: refer to children’s social care under local safeguarding arrangements.",
      "Treat the fracture as usual; safeguarding runs alongside. Document every action and outcome."
    ],
    flags: [
      "Femoral fracture in a child who is not yet walking or talking: address NAI before discharge.",
      "Humeral fracture under 3 years; diaphyseal femur fracture in any child."
    ],
    numbers: [
      "NICE CG89: consider means one possible explanation; suspect means serious concern, not proof."
    ]
  },
  keyPoints: [
    'Suspect maltreatment with any fracture when there is no bone-fragility condition and the explanation is absent or does not fit (NICE CG89).',
    'Red flags: fractures of different ages, occult fractures on X-ray, a story that does not match the injury, non-walking child with a long-bone fracture.',
    'Address non-accidental injury before discharge in every child with a femoral fracture (NICE NG38).',
    'Consider: discuss with a senior or paediatrician, gather information, review. Suspect: refer to children’s social care (NICE CG89).',
    'Record every action and its outcome.'
  ],
  refs: ['nice-cg89', 'nice-ng38', 'apley10-nai'],
  sections: [
    {
      kind: 'fundamentals',
      quick: [
        { t: 'table', head: ['Term (NICE CG89)', 'Meaning'], rows: [
          ['Consider', 'Maltreatment is one possible explanation and is in the differential'],
          ['Suspect', 'A serious level of concern, but not proof']
        ], always: true }
      ],
      refs: ['nice-cg89']
    },
    {
      kind: 'evaluation',
      quick: [
        { t: 'rec', org: 'NICE CG89', strength: 'Standard', text: 'Suspect maltreatment if a child has one or more fractures without a medical condition causing fragile bones, if the explanation is absent or unsuitable, or if there are fractures of different ages or occult fractures on X-ray.', ref: 'nice-cg89', always: true },
        { t: 'rec', org: 'NICE CG89', strength: 'Standard', text: 'Suspect maltreatment with bruising shaped like a hand, ligature, stick, teeth or implement, or bruising on non-bony areas (face, eyes, ears, buttocks) without a suitable explanation.', ref: 'nice-cg89' },
        { t: 'rec', org: 'NICE CG89', strength: 'Standard', text: 'Suspect maltreatment with burns or scalds that are unexplained, in a child who is not independently mobile, on areas not expected to touch a hot object, implement-shaped, or with sharp immersion borders.', ref: 'nice-cg89' },
        { t: 'list', items: [
          'Other injuries, especially of different ages.',
          'Repeated attendances, or attending a distant unit without good reason.',
          'History inconsistent with events or mechanism, e.g. a spiral femoral fracture in a child not yet walking (Apley).'
        ], always: true }
      ],
      refs: ['nice-cg89', 'apley10-nai']
    },
    {
      kind: 'imaging',
      quick: [
        { t: 'p', text: 'Look on every X-ray for other fractures, especially of different ages. Severe metaphyseal changes, periosteal new bone or epiphyseal separation should raise the possibility of non-accidental injury (Apley). Further imaging follows your safeguarding team’s protocol.', always: true }
      ],
      refs: ['apley10-nai', 'nice-cg89']
    },
    {
      kind: 'classification',
      quick: [
        { t: 'table', head: ['Injury', 'Why it is a warning sign'], rows: [
          ['Long-bone fracture in a non-walking child', 'Mechanism rarely fits (Apley; NICE NG38)'],
          ['Humeral fracture under 3 years', 'Consider abuse; examine tactfully for other injuries (Apley)'],
          ['Diaphyseal femur fracture in a child', 'Always consider NAI (Apley)'],
          ['Fractures of different ages', 'Suspect maltreatment (NICE CG89)']
        ], always: true }
      ],
      refs: ['apley10-nai', 'nice-cg89', 'apley10-ch24-shaft', 'apley10-ch30-shaft']
    },
    {
      kind: 'decision',
      quick: [
        { t: 'steps', items: [
          { title: 'Consider', text: 'Look for other alerting features, then do one or more: discuss with a more experienced colleague or community paediatrician, gather information from other agencies, arrange a review.' },
          { title: 'Suspect', text: 'Refer to children’s social care under local safeguarding arrangements.' },
          { title: 'Exclude', text: 'Only when a suitable explanation is found.' },
          { title: 'Record', text: 'Document every action and its outcome.' }
        ], always: true },
        { t: 'rec', org: 'NICE NG38', strength: 'Standard', text: 'Address non-accidental injury before discharge in all children with femoral fractures, especially those who are not walking or talking.', ref: 'nice-ng38', always: true }
      ],
      refs: ['nice-cg89', 'nice-ng38']
    },
    {
      kind: 'surgical',
      quick: [
        { t: 'p', text: 'Fracture treatment is the same as for an accidental injury. Safeguarding runs alongside it and does not delay it.', always: true }
      ],
      refs: ['nice-cg89']
    },
    {
      kind: 'postop',
      quick: [
        { t: 'p', text: 'Do not discharge until the safeguarding question is answered and documented (NICE NG38 for femoral fractures).', always: true }
      ],
      refs: ['nice-ng38']
    },
    {
      kind: 'rehab',
      quick: [
        { t: 'p', text: 'Follow-up should include the safeguarding team’s plan as well as fracture review.', always: true }
      ],
      refs: ['nice-cg89']
    },
    {
      kind: 'complications',
      quick: [
        { t: 'warn', text: 'A missed diagnosis sends the child back to the same risk. Over-calling also harms families: always look for a medical cause of fragile bones and document the reasoning.', always: true }
      ],
      refs: ['nice-cg89']
    },
    {
      kind: 'guidelines',
      quick: [
        { t: 'list', items: [
          'NICE CG89: Child maltreatment: when to suspect maltreatment in under 18s (2009, updated October 2017).',
          'NICE NG38: Fractures (non-complex), rec 1.7.1.'
        ] }
      ],
      refs: ['nice-cg89', 'nice-ng38']
    },
    { kind: 'references', quick: [] }
  ]
};
