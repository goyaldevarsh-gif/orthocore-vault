import type { Topic } from '../types';

const APLEY = (fig: string, page: string) => `Courtesy: Apley & Solomon’s System of Orthopaedics and Trauma, 10th ed. (CRC Press, 2018), Figure ${fig}, p. ${page}.`;

export const femoralShaft: Topic = {
  id: 'femoral-shaft-fracture',
  title: 'Femoral Shaft Fracture',
  area: 'trauma',
  category: 'lower-limb',
  region: 'Hip & Femur',
  crumb: 'Trauma / Lower Limb / Hip & Femur',
  summary: 'Splint, resuscitate, look for the hip, then a reamed locked nail',
  aliases: ['femur fracture', 'shaft of femur', 'diaphyseal femur', 'Winquist', 'IM nail femur', 'retrograde nail', 'antegrade nail', 'floating knee', 'Thomas splint', 'gallows traction'],
  status: 'full',
  review: { status: 'draft' },
  verify: [
    'AAOS 2026 paediatric femur CPG read through a web tool: summary table only; rationale, evidence tables and the last 4,800 characters were not read. The flexible nail recommendation is Strong in the summary but the rationale says it was downgraded to Limited: check the PDF. No AAOS, AO or OTA guideline with grades was found for adult femoral shaft: adult lines are Apley only.',
    'All adult management lines are from Apley 10e ch. 30; NICE NG38 covers only analgesia, pre-hospital splinting and children.',
    'Union “within 20 weeks” after nailing and “under 5 months” in general are Apley figures.'
  ],
  updated: '2026-12-10',
  badges: ['AAOS 2026', 'NICE NG38', 'Winquist'],
  quickCard: {
    look: [
      "Usually high energy, often with other injuries: do a secondary survey; check pulses, nerves, compartments, pelvis and the rest of the limb. Ipsilateral tibial fracture is a floating knee.",
      "AP and lateral of the whole femur with hip and knee; X-ray the pelvis every time (an adducted proximal fragment can hide a hip dislocation)."
    ],
    act: [
      "Analgesia per NICE NG38 (paracetamol, codeine, IV morphine for severe pain; no NSAIDs in frail or older adults); traction splint pre-hospital.",
      "Adults: reamed locked intramedullary nail. Plate or external fixator for end fractures, vascular repair, bone loss or damage control.",
      "Floating knee: fix the femur first. Child: choose by age and weight (NICE NG38) and address non-accidental injury before discharge."
    ],
    flags: [
      "Over a litre can be lost into the thigh; vascular injury must not be put down to spasm.",
      "Fat embolism and ARDS, especially with chest, head, abdominal or pelvic injury."
    ],
    numbers: [
      "Nail union expected in about 20 weeks; malrotation is the commonest malunion.",
      "Open fracture: formal debridement in theatre within 24 hours."
    ]
  },
  keyPoints: [
    'Over a litre of blood can be lost into the thigh. Resuscitate and splint in traction before moving the patient (Apley).',
    'X-ray the whole femur with hip and knee. An ipsilateral neck fracture occurs in about 10%: fix the neck first (Apley).',
    'Adults: a reamed, locked intramedullary nail is the method of choice (Apley).',
    'Children: admit all femoral shaft fractures; treatment depends on age and weight (NICE NG38).',
    'Watch for compartment syndrome, vascular injury and fat embolism.'
  ],
  refs: ['apley10-ch30-shaft', 'nice-ng38', 'aaos-peds-femur-2026'],
  sections: [
    {
      kind: 'fundamentals',
      quick: [
        { t: 'list', items: [
          'Usually high-energy trauma in younger adults. In a child, always consider non-accidental injury (Apley).',
          'Spiral: twisting fall with the foot fixed. Transverse or oblique: direct blow or angulation, common in road accidents.',
          'Thick muscle cover gives a good blood supply, so open fractures often close primarily after debridement.',
          'Fractures at the junction of the middle and distal thirds can injure the femoral artery in the adductor canal.'
        ], always: true },
        { t: 'table', head: ['Level', 'Proximal fragment', 'Distal fragment'], rows: [
          ['Proximal third', 'Flexed, abducted, externally rotated (gluteus medius, iliopsoas)', 'Adducted'],
          ['Middle third', 'Flexed, externally rotated, less abducted', '—'],
          ['Distal third', 'Adducted', 'Tilted back by gastrocnemius']
        ], credit: 'Apley & Solomon 10e, ch. 30, p. 897.' }
      ],
      refs: ['apley10-ch30-shaft']
    },
    {
      kind: 'evaluation',
      quick: [
        { t: 'list', items: [
          'Swelling, deformity, painful movement. Often part of multiple injuries: do a careful secondary survey.',
          'Check pulses and nerves, compartments, pelvis and the rest of the limb.',
          'Ipsilateral tibial fracture = floating knee.'
        ], always: true },
        { t: 'rec', org: 'NICE NG38', strength: 'Standard', text: 'Adults with suspected long-bone fractures: oral paracetamol for mild pain, paracetamol with codeine for moderate pain, IV paracetamol with titrated IV morphine for severe pain. No NSAIDs in frail or older adults.', ref: 'nice-ng38', always: true },
        { t: 'rec', org: 'NICE NG38', strength: 'Standard', text: 'Children with displaced femoral fractures: consider a femoral nerve block or fascia iliaca block in the emergency department.', ref: 'nice-ng38' }
      ],
      refs: ['apley10-ch30-shaft', 'nice-ng38']
    },
    {
      kind: 'imaging',
      quick: [
        { t: 'p', text: 'AP and lateral of the whole femur, including the hip and knee. Note the pattern: it guides treatment (Apley).', always: true },
        { t: 'warn', text: 'An adducted proximal fragment can mean an associated hip dislocation, which is often missed. X-ray the pelvis with every femoral shaft fracture (Apley).', always: true }
      ],
      refs: ['apley10-ch30-shaft']
    },
    {
      kind: 'classification',
      quick: [
        { t: 'figure', src: 'figures/apley-30-22-winquist.webp', caption: 'Winquist classification by comminution: (a) type 1, tiny cortical fragment; (b) type 2, larger butterfly with at least 50% cortical contact; (c) type 3, butterfly over 50% of bone width; (d) type 4, segmental.', credit: APLEY('30.22', '898'), always: true },
        { t: 'p', text: 'Soft-tissue damage and instability rise with each Winquist grade.' }
      ],
      refs: ['apley10-ch30-shaft']
    },
    {
      kind: 'decision',
      quick: [
        { t: 'rec', org: 'NICE NG38', strength: 'Standard', text: 'Pre-hospital: consider a traction splint, or the other leg as a splint, for a suspected fracture above the knee.', ref: 'nice-ng38', always: true },
        { t: 'table', head: ['Situation', 'Method (Apley)'], rows: [
          ['Most adult shaft fractures', 'Reamed locked intramedullary nail'],
          ['Fracture at either end of shaft, vascular repair needed, growing child', 'Plate (MIPO through short incisions)'],
          ['Severe open injury, damage control, bone loss (transport)', 'External fixator'],
          ['Unfit for surgery, no facilities, young child', 'Traction, then spica or cast-brace']
        ], always: true },
        { t: 'table', head: ['Age / weight', 'NICE NG38 options (children)'], rows: [
          ['Premature, birth injury', 'Simple padded splint'],
          ['0–6 months', 'Pavlik harness or gallows traction'],
          ['3–18 months, up to 15 kg', 'Gallows traction'],
          ['1–6 years', 'Straight-leg skin traction (impractical over 25 kg), possibly then hip spica'],
          ['4–12 years, up to 50 kg', 'Elastic intramedullary nails'],
          ['11 years to maturity, over 50 kg', 'Elastic nails with end caps, lateral-entry antegrade rigid nail, or submuscular plate']
        ], credit: 'NICE NG38, rec 1.4.9 (admit all children with femoral shaft fractures).' },
        { t: 'table', head: ['AAOS 2026 paediatric diaphyseal femur CPG', 'Strength'], rows: [
          ['Under 36 months: evaluate for child abuse', 'Strong'],
          ['6 months or younger: Pavlik harness or spica cast (similar outcomes)', 'Limited'],
          ['6 months to 5 years, shortening under 2 cm: early spica, or traction then delayed spica', 'Moderate'],
          ['5 to 11 years: flexible intramedullary nails (summary says Strong; the full rationale says the group downgraded it to Limited)', 'Strong in summary, Limited in rationale'],
          ['11 years to skeletal maturity: rigid trochanteric-entry nail, submuscular plate or flexible nails; avoid piriformis or near-piriformis entry rigid nail', 'Limited'],
          ['Regional pain block supports comfort around surgery', 'Limited'],
          ['Waterproof cast liner for spica is an option', 'Limited']
        ], credit: 'Courtesy: AAOS. Treatment of Pediatric Diaphyseal Femur Fractures CPG, 2026 update (summary of recommendations; wording shortened). Strong needs two or more high-quality studies; moderate needs moderate-quality; limited is low-quality or conflicting.', always: true },
        { t: 'rec', org: 'NICE NG38', strength: 'Standard', text: 'Address non-accidental injury before discharge in every child with a femoral fracture, especially children who are not yet walking or talking.', ref: 'nice-ng38' },
        { t: 'pearl', text: 'Floating knee: fix the femur first. A retrograde femoral nail and antegrade tibial nail can go through one incision over the patellar tendon (Apley).' }
      ],
      refs: ['nice-ng38', 'apley10-ch30-shaft']
    },
    {
      kind: 'surgical',
      quick: [
        { t: 'list', items: [
          'Reamed nails need fewer revisions than unreamed nails.',
          'Choose a nail close to the isthmus diameter. Thin nails are quicker but fail by fatigue before union.',
          'Use a nail long enough to span the canal; lock proximally and distally.',
          'Antegrade (piriform fossa or trochanter tip) and retrograde (intercondylar notch) are equally suitable. Antegrade can leave hip or thigh pain; retrograde can leave knee pain.',
          'Retrograde suits obesity, bilateral femur fractures, ipsilateral tibial fracture, and an ipsilateral neck fracture. Check compatibility with any knee replacement.'
        ], always: true },
        { t: 'p', text: 'Open fractures: IV antibiotics early, cover the wound, formal debridement in theatre within 24 hours. A locked nail is best unless there is heavy contamination or bone loss, when an external fixator is preferred (Apley).' }
      ],
      refs: ['apley10-ch30-shaft']
    },
    {
      kind: 'postop',
      quick: [
        { t: 'list', items: [
          'Full weight bearing as soon as the fixation allows (nail).',
          'Plates (MIPO) are weaker than nails: weight bearing may need to be limited.',
          'External fixator: up when comfortable, knee exercises, partial weight bearing guided by callus.'
        ], always: true }
      ],
      refs: ['apley10-ch30-shaft']
    },
    {
      kind: 'rehab',
      quick: [
        { t: 'p', text: 'After nailing, union is expected within about 20 weeks. Traction in adults means 10–14 weeks in bed, so it is now rarely used (Apley).', always: true }
      ],
      refs: ['apley10-ch30-shaft']
    },
    {
      kind: 'complications',
      quick: [
        { t: 'table', head: ['Complication', 'Notes (Apley)'], rows: [
          ['Haemorrhage and shock', 'Over a litre into the thigh'],
          ['Vascular injury', 'Excess bleeding, pallor, pulselessness. Do not accept “spasm” as the cause'],
          ['Fat embolism, ARDS', 'Higher with chest, head, abdominal and pelvic injuries'],
          ['Malunion', 'Malrotation is the most likely'],
          ['Delayed union', 'Often from over-distraction'],
          ['Pin-site infection, knee tethering', 'With external fixators']
        ], always: true }
      ],
      refs: ['apley10-ch30-shaft']
    },
    {
      kind: 'guidelines',
      quick: [
        { t: 'list', items: ['NICE NG38: Fractures (non-complex), 2016, updated June 2025 (analgesia, splinting, children).', 'See also Open Fracture Management and Primary Survey topics.'] }
      ],
      refs: ['nice-ng38']
    },
    { kind: 'references', quick: [] }
  ]
};
