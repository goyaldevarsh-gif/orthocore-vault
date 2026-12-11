import type { Topic } from '../types';

export const paedsForearm: Topic = {
  id: 'paeds-forearm-fracture',
  title: 'Paediatric Forearm and Wrist Fractures',
  area: 'trauma',
  category: 'paeds-trauma',
  region: 'Paediatric',
  crumb: 'Trauma / Paediatric',
  summary: 'Torus: splint and discharge. Greenstick and complete: reduce, cast, re-check',
  aliases: ['torus fracture', 'buckle fracture', 'greenstick', 'paediatric distal radius', 'children forearm fracture', 'both bone forearm child', 'elastic nail forearm', 'plastic deformation'],
  status: 'full',
  review: { status: 'draft' },
  verify: [
    'BOAST 2021 paediatric forearm: only the web summary of the standards was read, not the full PDF. BOAST gives no evidence grade and no accepted-angulation table, so acceptable angulation by age is still from Apley only. Check the BOAST PDF.',
    'Torus fractures: NICE NG38 says no rigid cast and discharge after first assessment; Apley suggests removing the splint at 3–4 weeks. Both are shown; NICE is the newer guidance.'
  ],
  updated: '2026-12-10',
  badges: ['BOAST 2021', 'NICE NG38'],
  quickCard: {
    look: [
      "Painful swollen wrist, sometimes dinner-fork deformity; check pulse, hand circulation and nerves. Pain out of proportion means compartment syndrome.",
      "Include elbow and wrist; the radial head must point to the capitellum in every view. A bowed ulna on the lateral suggests plastic deformation."
    ],
    act: [
      "Torus (buckle) of the distal radius: no rigid cast, discharge after the first assessment (NICE).",
      "Displaced distal radius: reduce, below-elbow cast, K-wire if off-ended. Greenstick beyond limits: three-point moulded cast and X-ray at 1 week.",
      "Both-bone shaft: full-length cast with the elbow at 90°; flexible nails if 100% displaced or unstable."
    ],
    flags: [
      "Greenstick fractures redisplace in the cast in about 10%: re-X-ray at 1 week.",
      "Missed Monteggia (chronic radial head subluxation); avoid repeated forceful manipulation."
    ],
    numbers: [
      "With 2 or more years of growth left: accept 20° distal, 15° middle, 10° proximal third; 100% translation if shortening is under 1 cm.",
      "Greenstick distal: up to 30° under 10 years, 15° over 10 years."
    ]
  },
  keyPoints: [
    'Torus (buckle) fracture: no rigid cast; discharge after first assessment with advice (NICE NG38).',
    'Dorsally displaced distal radius after manipulation: below-elbow cast, or K-wires if completely off-ended (NICE NG38).',
    'Greenstick: accept up to 30° under 10 years, up to 15° over 10 (Apley).',
    'Shaft fractures with 100% displacement: fix (elastic nails or wires) even if they reduce (Apley).',
    'Always X-ray elbow and wrist; look for Monteggia in a child with an ulnar fracture.'
  ],
  refs: ['boast-paeds-forearm-2021', 'nice-ng38', 'apley10-child-wrist', 'apley10-ch25-forearm'],
  sections: [
    {
      kind: 'fundamentals',
      quick: [
        { t: 'table', head: ['Type', 'What it is (Apley)'], rows: [
          ['Torus (buckle)', 'Compression side buckles; stable'],
          ['Greenstick', 'Tension side breaks, compression side bends'],
          ['Physeal', 'Usually Salter–Harris 2, epiphysis tilted back and radially'],
          ['Complete', 'Adult pattern; hard to reduce if ulna intact'],
          ['Plastic deformation', 'Bone bends without a visible break']
        ], always: true }
      ],
      refs: ['apley10-child-wrist', 'apley10-ch25-forearm']
    },
    {
      kind: 'evaluation',
      quick: [
        { t: 'list', items: [
          'Painful, swollen wrist; sometimes a dinner-fork deformity.',
          'Check pulse, hand circulation and nerves.',
          'Pain out of proportion: think compartment syndrome.'
        ], always: true }
      ],
      refs: ['apley10-child-wrist', 'apley10-ch25-forearm']
    },
    {
      kind: 'imaging',
      quick: [
        { t: 'list', items: [
          'Include the elbow and wrist. The radial head must point to the capitellum in every view.',
          'The ulna is normally straight on the lateral view; a bow suggests plastic deformation.',
          'If unsure in a young child, X-ray the other side.'
        ], always: true }
      ],
      refs: ['apley10-ch25-forearm']
    },
    {
      kind: 'classification',
      quick: [
        { t: 'table', head: ['Level (≥2 years of growth left)', 'Acceptable angulation'], rows: [
          ['Distal third', 'Up to 20°'],
          ['Middle third', 'Up to 15°'],
          ['Proximal third', 'Up to 10°'],
          ['Translation', '100% if shortening under 1 cm']
        ], credit: 'Apley & Solomon 10e, ch. 25 (shaft fractures).', always: true },
        { t: 'table', head: ['Greenstick (distal)', 'Acceptable angulation'], rows: [
          ['Under 10 years', 'Up to 30°'],
          ['Over 10 years', 'Up to 15°']
        ], credit: 'Apley & Solomon 10e, ch. 26.' }
      ],
      refs: ['apley10-ch25-forearm', 'apley10-child-wrist']
    },
    {
      kind: 'decision',
      quick: [
        { t: 'table', head: ['BOAST 2021: early management of the paediatric forearm fracture'], rows: [
          ['Have a protocol for early manipulation and casting without admission (analgesia, sedation, timely response).'],
          ['On arrival, record radial pulse, capillary refill and radial, median and ulnar nerve function.'],
          ['Give effective analgesia at first assessment and record pain scores often.'],
          ['Get orthogonal (two-view) X-rays before and after manipulation.'],
          ['Get consent from the child if competent, and from carers; document it.'],
          ['Manipulate in a suitable monitored place, by a competent orthopaedic practitioner as defined locally.'],
          ['Recheck and record neurovascular status before discharge.'],
          ['Give take-home analgesia and a leaflet. Fracture clinic within 7 days of injury.'],
          ['Consultant review of the case and images within 48 hours of injury.'],
          ['Audit regularly, including the rate of admission for further limb procedures.']
        ], credit: 'Courtesy: British Orthopaedic Association. BOAST Early management of the paediatric forearm fracture, May 2021 (Standards for Practice, wording shortened). BOAST states no evidence grade and gives no angulation limits; the full PDF was not read.', always: true },
        { t: 'rec', org: 'NICE NG38', strength: 'Standard', text: 'Do not use a rigid cast for torus fractures of the distal radius. Discharge after the first assessment and tell parents that further review is not usually needed.', ref: 'nice-ng38', always: true },
        { t: 'rec', org: 'NICE NG38', strength: 'Standard', text: 'Dorsally displaced distal radius fractures (including physeal) after manipulation: consider a below-elbow cast, or K-wire fixation if completely displaced (off-ended).', ref: 'nice-ng38', always: true },
        { t: 'table', head: ['Fracture', 'Plan (Apley)'], rows: [
          ['Physeal distal radius', 'Reduce under anaesthesia; cast 4 weeks. Seen after 2 weeks: leave alone'],
          ['Greenstick beyond limits', 'Thumb-pressure reduction, three-point moulded full-length cast, wrist and forearm neutral. X-ray at 1 week; 6 weeks total'],
          ['Complete distal radius', 'Reduce (exaggerate deformity first); full-length cast, forearm supinated. X-ray at 2 weeks; 6 weeks. K-wire if it slips'],
          ['Both-bone shaft', 'Full-length cast, elbow 90°; supinated above pronator teres, neutral below. X-ray at 1 week; 6–8 weeks'],
          ['Shaft 100% displaced or unstable', 'Flexible intramedullary nails or wires']
        ] }
      ],
      refs: ['boast-paeds-forearm-2021', 'nice-ng38', 'apley10-child-wrist', 'apley10-ch25-forearm']
    },
    {
      kind: 'surgical',
      quick: [
        { t: 'p', text: 'Flexible intramedullary nails are preferred for unstable shaft fractures; insert carefully to avoid the growth plates. Plates or K-wires are alternatives (Apley).', always: true }
      ],
      refs: ['apley10-ch25-forearm']
    },
    {
      kind: 'postop',
      quick: [
        { t: 'list', items: [
          'Avoid repeated forceful manipulation; split the plaster, elevate for 24–48 hours, encourage finger movement (Apley).',
          'Greenstick fractures redisplace in the cast in about 10%: re-X-ray at 1 week.'
        ], always: true }
      ],
      refs: ['apley10-child-wrist']
    },
    {
      kind: 'rehab',
      quick: [
        { t: 'p', text: 'Avoid contact sport for a few weeks after the cast to prevent refracture (Apley).', always: true }
      ],
      refs: ['apley10-ch25-forearm']
    },
    {
      kind: 'complications',
      quick: [
        { t: 'table', head: ['Complication', 'Notes (Apley)'], rows: [
          ['Compartment syndrome', 'Prevent with gentle reduction, split cast, elevation'],
          ['Malunion', 'Uncommon under 10 years; up to 30° remodels over 1–2 years. Explain to parents'],
          ['Radioulnar length discrepancy', 'After premature radial physeal fusion'],
          ['Missed Monteggia', 'Chronic radial head subluxation']
        ], always: true }
      ],
      refs: ['apley10-child-wrist', 'apley10-ch25-forearm']
    },
    {
      kind: 'guidelines',
      quick: [
        { t: 'list', items: ['NICE NG38: Fractures (non-complex), 2016, updated June 2025 (torus and displaced distal radius in children).'] }
      ],
      refs: ['nice-ng38']
    },
    { kind: 'references', quick: [] }
  ]
};
