import type { Topic } from '../types';

const APLEY = (fig: string, page: string) => `Courtesy: Apley & Solomon’s System of Orthopaedics and Trauma, 10th ed. (CRC Press, 2018), Figure ${fig}, p. ${page}.`;

export const pelvicRing: Topic = {
  id: 'pelvic-ring-injury',
  title: 'Pelvic Ring Injury',
  area: 'trauma',
  category: 'pelvis',
  region: 'Pelvis',
  crumb: 'Trauma / Pelvis & Acetabulum / Pelvis',
  summary: 'Binder, bleeding control, Young–Burgess and Tile, urology, and timing of fixation',
  aliases: ['pelvic fracture', 'pelvic binder', 'open book', 'APC', 'lateral compression', 'vertical shear', 'Young Burgess', 'Tile', 'pre-peritoneal packing', 'pelvic packing', 'angioembolisation', 'SI joint', 'symphysis diastasis'],
  status: 'full',
  review: { status: 'draft' },
  verify: [
    'The figure is Apley Fig 29.16, captioned there as the Tile classification; it shows lateral compression (top row), anteroposterior compression (middle row) and vertical shear (bottom) patterns. Please confirm the caption reads correctly.',
    'APC grading uses symphysis widening measured without the binder (Apley).'
  ],
  updated: '2026-12-10',
  badges: ['Clinical pathway', 'BOAST'],
  quickCard: {
    basis: 'BOAST pelvic fractures 2018 · NICE NG39 · Apley 10e',
    look: [
      "Perineal, scrotal or vulval bruising, blood at the meatus, wounds of groin, perineum, rectum or vagina; record lumbosacral plexus neurology. Do not spring the pelvis.",
      "Suspected high-energy fracture: contrast CT head to pelvis with scanogram. Every polytrauma patient also needs a post-binder pelvic X-ray."
    ],
    act: [
      "Pelvic binder at the greater trochanters, ideally before hospital; IV tranexamic acid within an hour; massive transfusion protocol if unstable; unstable patients go to a major trauma centre.",
      "Still bleeding: exclude chest, abdomen and external sources, then pre-peritoneal packing or angioembolisation. External fixation if early definitive surgery is not possible.",
      "Stable (Tile A, lateral compression (LC) I): non-operative, weight bear as tolerated. Unstable ring: reconstruct within 72 hours of physiological stability."
    ],
    flags: [
      "Anteroposterior compression (APC) III, LC III, vertical shear and combined patterns bleed massively.",
      "Open wound of perineum, anus or rectum: urgent surgical assessment, possible defunctioning stoma."
    ],
    numbers: [
      "Binder off ideally within 24 hours of injury.",
      "APC I symphysis widening under 2.5 cm; APC II over 2.5 cm with posterior ligaments intact."
    ]
  },
  keyPoints: [
    'Suspected pelvic bleeding: binder at the level of the greater trochanters, ideally before hospital (BOAST, Apley).',
    'Tranexamic acid within an hour if possible; unstable patients get blood under the massive transfusion protocol (BOAST).',
    'Bleeding despite resuscitation: pre-peritoneal packing or angioembolisation by local protocol (BOAST).',
    'A binder can hide the injury: X-ray again after the binder is released, even if CT was normal (BOAST).',
    'Binder off within 24 hours; definitive reconstruction within 72 hours of physiological stability where possible (BOAST).'
  ],
  refs: ['boast-pelvic-2018', 'apley10-ch29', 'nice-ng39'],
  sections: [
    {
      kind: 'fundamentals',
      quick: [
        { t: 'why', text: 'The pelvis is a ring: like a polo mint, it rarely breaks in one place. An anterior injury (symphysis or rami) means a posterior one too (sacroiliac joint or sacrum) until proved otherwise. Bleeding is mostly from low-pressure pelvic veins and fracture surfaces, with a smaller arterial share, so reducing pelvic volume is the first step.', always: true },
        { t: 'list', items: [
          'Massive bleeding goes with APC III, LC III, vertical shear and combined patterns (Apley).',
          'The membranous urethra in men is the urogenital structure most often injured.',
          'Lumbosacral plexus injury is common with posterior disruption: examine and record neurology.'
        ] }
      ],
      refs: ['apley10-ch29']
    },
    {
      kind: 'evaluation',
      quick: [
        { t: 'rec', org: 'BOAST 2018', strength: 'Standard', text: 'If pelvic bleeding is suspected, apply a correctly positioned pelvic binder, ideally before hospital arrival. Patients with suspected pelvic fracture and haemodynamic instability go to a major trauma centre.', ref: 'boast-pelvic-2018', always: true },
        { t: 'rec', org: 'BOAST 2018', strength: 'Standard', text: 'Give IV tranexamic acid as soon as possible, ideally within an hour of injury. Resuscitate unstable patients with blood products under the massive transfusion protocol.', ref: 'boast-pelvic-2018', always: true },
        { t: 'list', items: [
          'Binder at the greater trochanters, not the iliac crests (Apley).',
          'Do not spring the pelvis: repeated testing dislodges clot.',
          'Look for perineal, scrotal or vulval bruising, blood at the meatus, and open wounds of the groin, perineum, rectum or vagina.',
          'Suspect bladder rupture if the patient does not void or no bladder is palpable after fluids.'
        ], always: true }
      ],
      refs: ['boast-pelvic-2018', 'apley10-ch29']
    },
    {
      kind: 'imaging',
      quick: [
        { t: 'rec', org: 'BOAST 2018', strength: 'Standard', text: 'High-energy suspected pelvic fracture: contrast CT of head, chest, abdomen and pelvis with a head-to-toe scanogram on admission.', ref: 'boast-pelvic-2018', always: true },
        { t: 'rec', org: 'BOAST 2018', strength: 'Standard', text: 'Every polytrauma patient needs a post-binder pelvic X-ray once resuscitated, even with a normal CT: a well-applied binder can reduce and hide a serious ring injury.', ref: 'boast-pelvic-2018', always: true },
        { t: 'list', items: [
          'AP pelvis: check sacroiliac joints and sacrum, ilium, teardrop, obturator foramina and rami, and the symphysis.',
          'Inlet and outlet views (about 30–40° caudal and cephalic) if CT is not available and for follow-up.',
          'Contrast CT also shows bladder and urethral injury; retrograde cystourethrogram if suspected.'
        ] }
      ],
      refs: ['boast-pelvic-2018', 'apley10-ch29']
    },
    {
      kind: 'classification',
      quick: [
        { t: 'figure', src: 'figures/apley-29-16-tile.webp', caption: 'Pelvic ring injury patterns by direction of force: lateral compression (top row, force from the side), anteroposterior compression (middle row, force from the front) and vertical shear (bottom).', credit: APLEY('29.16', '870'), always: true },
        { t: 'table', head: ['Young–Burgess', 'Injury'], rows: [
          ['APC I', 'Symphysis widening under 2.5 cm'],
          ['APC II', 'Symphysis over 2.5 cm, anterior sacroiliac joint widening; posterior ligaments intact'],
          ['APC III', 'Symphysis over 2.5 cm with sacroiliac joint dislocation'],
          ['LC I', 'Rami fracture with ipsilateral anterior sacral ala fracture'],
          ['LC II', 'Rami fracture with ipsilateral posterior iliac fracture-dislocation'],
          ['LC III', 'Ipsilateral LC with contralateral APC (windswept pelvis)'],
          ['VS', 'Vertical displacement of a hemipelvis, all posterior structures disrupted'],
          ['Combined', 'Mixture of the above']
        ], credit: 'Apley & Solomon 10e, ch. 29.', always: true },
        { t: 'table', head: ['Tile', 'Stability'], rows: [
          ['A', 'Stable (avulsions, iliac wing, isolated rami, transverse sacral)'],
          ['B', 'Rotationally unstable, vertically stable'],
          ['C', 'Rotationally and vertically unstable (complete posterior disruption)']
        ], credit: 'Apley & Solomon 10e, ch. 29.' },
        { t: 'pearl', text: 'Use Young–Burgess for mechanism and bleeding risk, Tile for whether it needs fixation (Apley).' }
      ],
      refs: ['apley10-ch29']
    },
    {
      kind: 'decision',
      quick: [
        { t: 'table', head: ['Situation', 'Action'], rows: [
          ['Bleeding despite binder and blood', 'Exclude chest, abdomen and external bleeding; then pre-peritoneal packing or angioembolisation by protocol'],
          ['Needs laparotomy', 'Pelvic imaging first; binder stays on until stable'],
          ['Early definitive surgery not possible', 'External fixation; traction for displaced vertical shear'],
          ['Stable pattern (Tile A, LC I)', 'Non-operative, early mobilisation weight bearing as tolerated'],
          ['Unstable ring', 'Reconstruct within 72 hours of physiological stability']
        ], credit: 'BOAST 2018 and Apley 10e, ch. 29.', always: true },
        { t: 'rec', org: 'BOAST 2018', strength: 'Standard', text: 'Each network needs a binder removal protocol; ideally remove the binder within 24 hours of injury.', ref: 'boast-pelvic-2018' },
        { t: 'rec', org: 'BOAST 2018', strength: 'Standard', text: 'Trauma units refer and transfer patients who need stabilisation to a specialist centre within 24 hours.', ref: 'boast-pelvic-2018' },
        { t: 'rec', org: 'BOAST 2018', strength: 'Standard', text: 'Displaced low-energy fragility fractures in patients who cannot mobilise because of pain: discuss with the specialist centre about stabilisation.', ref: 'boast-pelvic-2018' }
      ],
      refs: ['boast-pelvic-2018', 'apley10-ch29']
    },
    {
      kind: 'surgical',
      quick: [
        { t: 'list', items: [
          'Angioembolisation controls arterial bleeding only (internal iliac, superior gluteal); venous bleeding is not controlled. Non-selective embolisation can cause gluteal necrosis (Apley).',
          'Pre-peritoneal packing (Apley): apply an external fixator, open through a Stoppa (midline) approach, place three packs each side of the midline; site the frame to allow laparotomy.',
          'Definitive fixation converts an unstable ring to a stable one, on a radiolucent table with traction for reduction; symphysis diastasis is treated by open reduction and plate fixation (Apley).'
        ], always: true },
        { t: 'rec', org: 'BOAST 2018', strength: 'Standard', text: 'Open pelvic fractures with wounds of the perineum, anus or rectum need urgent general or colorectal surgical assessment and debridement; anorectal injury may need a defunctioning stoma.', ref: 'boast-pelvic-2018' }
      ],
      refs: ['apley10-ch29', 'boast-pelvic-2018']
    },
    {
      kind: 'postop',
      quick: [
        { t: 'rec', org: 'BOAST 2018', strength: 'Standard', text: 'Follow and document the unit’s written thromboprophylaxis policy for pelvic fractures.', ref: 'boast-pelvic-2018', always: true },
        { t: 'list', items: ['Check binder pressure areas if the binder stays on: release, inspect and reapply if the skin is intact (Apley).'] }
      ],
      refs: ['boast-pelvic-2018', 'apley10-ch29']
    },
    {
      kind: 'rehab',
      quick: [
        { t: 'list', items: [
          'Avoid prolonged bed rest or traction where possible: venous thromboembolism (VTE), chest infection and pressure sores (Apley).',
          'Stable injuries: walking aids, partial weight bearing as tolerated on the injured side (Apley).'
        ], always: true },
        { t: 'rec', org: 'BOAST 2018', strength: 'Standard', text: 'Follow up in a specialist pelvic or rehabilitation clinic for pain, physical, psychological and urological problems; give written advice on sexual dysfunction to patients who may be sexually active.', ref: 'boast-pelvic-2018' }
      ],
      refs: ['apley10-ch29', 'boast-pelvic-2018']
    },
    {
      kind: 'complications',
      quick: [
        { t: 'table', head: ['Complication', 'Notes'], rows: [
          ['Haemorrhagic shock', 'Highest with APC III, LC III, VS and combined patterns'],
          ['Urethral and bladder injury', 'Manage per the BOAST on urological trauma with pelvic fractures'],
          ['Lumbosacral plexus injury', 'Record neurology; reassess when conscious'],
          ['Binder pressure sores', 'Remove within 24 hours or check the skin'],
          ['Gluteal necrosis', 'After non-selective embolisation'],
          ['Chronic pain, sexual and urinary dysfunction', 'Specialist follow-up (BOAST)']
        ], credit: 'Apley & Solomon 10e, ch. 29; BOAST 2018.', always: true }
      ],
      refs: ['apley10-ch29', 'boast-pelvic-2018']
    },
    {
      kind: 'guidelines',
      quick: [
        { t: 'list', items: [
          'BOAST: The Management of Patients with Pelvic Fractures (BOA, January 2018).',
          'NICE NG39 Major trauma (pelvic binders, tranexamic acid).'
        ] }
      ],
      refs: ['boast-pelvic-2018', 'nice-ng39']
    },
    { kind: 'references', quick: [] }
  ]
};
