import type { Topic } from '../types';

export const tibialShaft: Topic = {
  id: 'tibial-shaft-fracture',
  title: 'Tibial Shaft Fracture',
  area: 'trauma',
  category: 'lower-limb',
  region: 'Tibia',
  crumb: 'Trauma / Lower Limb / Tibia',
  summary: 'Grade the soft tissues, watch the compartments, nail most unstable fractures',
  aliases: ['tibia fracture', 'tibia fibula fracture', 'leg fracture', 'Tscherne', 'Gustilo', 'IM nail tibia', 'Sarmiento cast', 'open tibia'],
  status: 'full',
  review: { status: 'draft' },
  verify: [
    'No AAOS, AO, OTA, BOA or NICE guideline with graded recommendations was found for adult tibial shaft fractures; content rests on the book source and the open-fracture standards (BOAST 2017, AAOS 2022 in the open-fracture topic). Add evidence levels if a guideline is found.',
    'All management lines are from Apley 10e ch. 31. For open fractures, the BOAST open fracture standard (see Open Fracture Management) takes priority.',
    'Antibiotic choice (first or second generation cephalosporin or co-amoxiclav, max 72 hours) is as written in Apley; check your local antibiotic policy.'
  ],
  updated: '2026-12-10',
  badges: ['Tscherne', 'Gustilo'],
  quickCard: {
    basis: "Apley 10e ch. 31 · BOAST Open Fractures (2017) · BOAST Compartment Syndrome (2025). No graded adult tibial shaft guideline found.",
    act: [
      "Low-energy, minimally displaced: long-leg cast, knee slightly flexed, ankle at 90°. Accept incomplete apposition, not rotation or angulation.",
      "Unstable, comminuted, segmental or high energy: early reamed locked nail. Plate or external fixator for metaphyseal fractures.",
      { text: "Open: antibiotics, debridement, stabilisation and early cover with plastic surgeons. Nail acceptable for Gustilo I, II, IIIA if cover is achieved at debridement.", ev: "BOAST 2017" }
    ],
    flags: [
      "Compartment syndrome, open or closed: swelling continues for days. Two-incision four-compartment fasciotomy.",
      "Proximal-half fractures: popliteal artery injury needs emergency exploration."
    ],
    numbers: [
      "Cast: X-ray at 2 weeks; below-knee or Sarmiento cast at 4–6 weeks.",
      "Union rarely under 12 weeks in adults. Open fractures: antibiotics until closure or 72 hours at most."
    ],
    look: [
      "Bruising, severe swelling, tented or crushed skin, wounds. Pulses, sensation, toe movement; note deformity before splinting.",
      "X-ray the whole tibia and fibula with knee and ankle. Grade closed injuries (Tscherne) and open ones (Gustilo)."
    ]
  },
  keyPoints: [
    'The tibia is the long bone most often fractured and most often open (Apley).',
    'Soft tissues decide the outcome: Tscherne for closed, Gustilo for open.',
    'Tibial fractures are among the commonest causes of compartment syndrome. Check repeatedly.',
    'Low-energy, undisplaced: long-leg cast; alignment near-perfect, rotation perfect.',
    'Unstable or high-energy: reamed locked intramedullary nail; union in over 95% of diaphyseal fractures.'
  ],
  refs: ['apley10-ch31-tibia'],
  sections: [
    {
      kind: 'fundamentals',
      quick: [
        { t: 'list', items: [
          'Twisting force: spiral fractures of both bones at different levels. Angulation: transverse or short oblique at the same level.',
          'Direct high-energy injury (often motorcycle) crushes or splits the skin.',
          'Long oblique fractures shorten; butterfly fragments angulate towards the butterfly; comminuted fractures are least stable.',
          'Patient factors (comorbidity, smoking, BMI, function) also shape the decision.'
        ], always: true }
      ],
      refs: ['apley10-ch31-tibia']
    },
    {
      kind: 'evaluation',
      quick: [
        { t: 'list', items: [
          'Look for bruising, severe swelling, tented or crushed skin, open wounds.',
          'Pulses, sensation, toe movement. Note deformity before splinting.',
          'Always be alert for an impending compartment syndrome.'
        ], always: true }
      ],
      refs: ['apley10-ch31-tibia']
    },
    {
      kind: 'imaging',
      quick: [
        { t: 'p', text: 'Whole tibia and fibula with knee and ankle. Record type, level, angulation and displacement. Rotation can be judged by comparing the tibiofibular interspace above and below the break (Apley).', always: true }
      ],
      refs: ['apley10-ch31-tibia']
    },
    {
      kind: 'classification',
      quick: [
        { t: 'table', head: ['Tscherne (closed)', 'Skin lesion'], rows: [
          ['IC1', 'No skin lesion'],
          ['IC2', 'Contusion, no laceration'],
          ['IC3', 'Circumscribed degloving'],
          ['IC4', 'Extensive closed degloving'],
          ['IC5', 'Necrosis from contusion']
        ], credit: 'Apley & Solomon 10e, Table 31.1.', always: true },
        { t: 'table', head: ['Gustilo (open)', 'Wound', 'Soft tissue / bone'], rows: [
          ['I', 'Under 1 cm', 'Minimal; simple low-energy fracture'],
          ['II', 'Over 1 cm', 'Moderate, some muscle damage; moderate comminution'],
          ['IIIA', 'Usually over 1 cm', 'Severe contusion; high-energy pattern but cover possible'],
          ['IIIB', 'Usually over 10 cm', 'Loss of cover; needs reconstruction'],
          ['IIIC', 'Usually over 10 cm', 'As IIIB plus vascular repair']
        ], credit: 'Apley & Solomon 10e, Table 31.2.', always: true },
        { t: 'p', text: 'Wound breakdown or infection ranges from about 1% in type I to 30% in IIIC (Apley).' }
      ],
      refs: ['apley10-ch31-tibia']
    },
    {
      kind: 'decision',
      quick: [
        { t: 'steps', items: [
          { title: 'Low-energy, undisplaced or minimally displaced', text: 'Long-leg cast, knee slightly flexed, ankle at 90°. Fibular displacement can be ignored unless the ankle is involved.' },
          { title: 'Accept', text: 'Incomplete apposition is fine; alignment near-perfect and rotation perfect. Wedge the cast for small angulation.' },
          { title: 'Unstable, comminuted, segmental, high-energy', text: 'Early surgical stabilisation, usually a reamed locked nail.' },
          { title: 'Open', text: 'Antibiotics, debridement, stabilisation, prompt soft-tissue cover, rehabilitation (with plastic surgeons).' }
        ], always: true }
      ],
      refs: ['apley10-ch31-tibia']
    },
    {
      kind: 'surgical',
      quick: [
        { t: 'table', head: ['Method', 'Use (Apley)'], rows: [
          ['Locked intramedullary nail', 'Method of choice for most shaft fractures; care with metaphyseal fractures (joint extension)'],
          ['Plate (submuscular, through access incisions)', 'Metaphyseal fractures unsuitable for nailing; some children (open physis)'],
          ['External fixator', 'Temporary in open fractures; definitive in some segmental fractures and children; circular frames avoid spanning joints']
        ], always: true },
        { t: 'list', items: [
          'Open fractures: antibiotics until soft-tissue closure or 72 hours maximum, whichever is sooner.',
          'Photograph the wound in ED, then cover it with a sterile dressing.',
          'Gustilo I, II, IIIA: locked nail is acceptable if definitive cover is achieved at debridement.',
          'More severe: temporary spanning fixator or plate; convert to nail at definitive cover, ideally within 5 days.'
        ] }
      ],
      refs: ['apley10-ch31-tibia']
    },
    {
      kind: 'postop',
      quick: [
        { t: 'list', items: [
          'Elevate and check frequently for compartment syndrome: swelling continues for days.',
          'Transverse or short oblique after nailing: weight bearing within days, to full as comfortable.',
          'Comminuted or segmental: partial weight bearing until callus shows.'
        ], always: true }
      ],
      refs: ['apley10-ch31-tibia']
    },
    {
      kind: 'rehab',
      quick: [
        { t: 'list', items: [
          'Cast: X-ray at 2 weeks; change to below-knee or Sarmiento cast at 4–6 weeks when “sticky”.',
          'Union: about 8 weeks in children, rarely under 12 weeks in adults.'
        ], always: true }
      ],
      refs: ['apley10-ch31-tibia']
    },
    {
      kind: 'complications',
      quick: [
        { t: 'table', head: ['Complication', 'Notes (Apley)'], rows: [
          ['Popliteal artery injury', 'Proximal-half fractures; emergency exploration and repair'],
          ['Compartment syndrome', 'Open or closed; two-incision four-compartment fasciotomy'],
          ['Infection', 'Rises with Gustilo grade'],
          ['Fracture spreading into the joint', 'Risk when nailing metaphyseal fractures'],
          ['Pin-site infection, joint stiffness', 'With spanning external fixators']
        ], always: true },
        { t: 'pearl', text: 'Compartment pressures and fasciotomy: see the Acute Compartment Syndrome topic.' }
      ],
      refs: ['apley10-ch31-tibia']
    },
    {
      kind: 'guidelines',
      quick: [
        { t: 'list', items: ['Open tibial fractures: BOAST Open Fractures (see Open Fracture Management topic).', 'Compartment syndrome: BOAST 2025.'] }
      ],
      refs: ['apley10-ch31-tibia']
    },
    { kind: 'references', quick: [] }
  ]
};
