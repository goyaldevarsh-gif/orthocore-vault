import type { Topic } from '../types';

const APLEY = (fig: string, page: string) => `Courtesy: Apley & Solomon’s System of Orthopaedics and Trauma, 10th ed. (CRC Press, 2018), Figure ${fig}, p. ${page}.`;

export const fractureFixationPrinciples: Topic = {
  id: 'fracture-fixation-principles',
  title: 'Principles of Fracture Fixation: Which Implant, Why',
  format: 'guide',
  area: 'trauma',
  category: 'essentials',
  region: 'Implants',
  crumb: 'Trauma / Practical Essentials',
  summary: 'How fractures heal, what each type of fixation does, and a step-by-step guide to choosing between plate, nail, screw, wire and external fixator',
  aliases: ['ORIF', 'internal fixation', 'lag screw', 'compression plate', 'bridge plate', 'neutralisation plate', 'buttress plate', 'tension band', 'absolute stability', 'relative stability', 'primary bone healing', 'secondary bone healing', 'callus', 'external fixator', 'K-wire', 'locking plate', 'implant failure', 'implant removal'],
  status: 'full',
  review: { status: 'draft' },
  verify: [
    'Priority-body re-check (AAOS, AO, OTA, BOA, ESSKA, IOA, ISAKOS, AOFAS): Principles from Apley only. AO principles (AO Surgery Reference) were not opened for this topic and no graded source was found.',
    'Content is from one textbook (Apley 10e, chapters 12 and 23). No AO Surgery Reference page was opened for this topic.',
    'Locking-plate indications and working-length rules are not covered. Only the one-line definition from Apley is given.',
    'No source was opened for plate screw numbers, screw density, or rules for how many cortices to fix.',
    'Timing of implant removal: Apley gives a minimum of 1 year and a safer 18 to 24 months. Check with your unit.'
  ],
  updated: '2026-12-11',
  badges: ['Apley ch. 12 & 23'],
  quickCard: {
    basis: 'Apley & Solomon’s System of Orthopaedics and Trauma, 10th ed. (2018), chapters 12 and 23',
    look: [
      'Fracture pattern, soft tissues, bone quality and the patient’s general state decide the fixation.',
      'Rigid fixation with compression heals without callus. Flexible fixation heals with callus.'
    ],
    act: [
      'Choose the implant for the job: lag screw to compress, plate for forearm, metaphysis and joints, interlocking nail for adult leg shafts, K-wire around elbow and wrist, tension band for olecranon and patella.',
      'Use an external fixator for open, contaminated or very swollen injuries, and for very sick patients.',
      'Protect the blood supply. Keep the periosteum and soft tissues.',
      'Allow protected weight-bearing until callus shows on X-ray.'
    ],
    flags: [
      'Infection is the biggest danger of internal fixation.',
      'Pain at the fracture site after fixation is a danger sign. Investigate.',
      'A rigid gap between the bone ends can cause non-union.'
    ],
    numbers: [
      'Soft callus: 2 to 3 weeks. Hard callus: up to 3 to 4 months.',
      'Leave implants in at least 1 year. 18 to 24 months is safer.'
    ]
  },
  keyPoints: [
    'The way the bone heals depends on how much it moves. No movement: direct healing, no callus. Some movement: callus.',
    'Pick the implant for the fracture and the soft tissues, not the other way round.',
    'A plate protects a fracture. It does not carry the load unless the bone ends touch.',
    'Gentle handling of tissue and blood supply matters as much as the implant.',
    'Infection and loss of fixation are the main complications.'
  ],
  refs: ['apley10-ch23', 'apley10-ch12'],
  sections: [
    {
      kind: 'guide', id: 'healing', title: 'How a fracture heals',
      quick: [
        { t: 'table', head: ['', 'Direct (primary) healing', 'Callus (secondary) healing'], rows: [
          ['When', 'The fracture is held absolutely still with the bone ends in contact, for example a compressed plate or an impacted cancellous fracture', 'There is a little movement: plaster, nail, bridge plate, ex-fix or no fixation'],
          ['What you see', 'No callus. New bone grows straight across the gap', 'Callus forms and grows stronger with load'],
          ['Good', 'Anatomical reduction', 'Strong early, stimulated by movement. The most common healing in long bones'],
          ['Risk', 'Long period when the bone depends on the metal. Stress shielding. Implant failure', 'Too much movement can lead to delayed or non-union']
        ], credit: 'Apley & Solomon 10e, chapter 23, pp. 713–714.', always: true },
        { t: 'steps', items: [
          { title: 'Haematoma', text: 'Bleeding at the time of injury.' },
          { title: 'Inflammation', text: 'Days 1 to 7. Dead bone ends are cleared away.' },
          { title: 'Soft callus', text: 'From about 2 to 3 weeks. The fracture can still angulate but is stable in length.' },
          { title: 'Hard callus', text: 'Until the fragments are firmly united, about 3 to 4 months.' },
          { title: 'Remodelling', text: 'Woven bone becomes lamellar bone. This takes months to years.' }
        ], always: true },
        { t: 'pearl', text: 'The periosteum is a source of stem cells that help repair. Keep it in place and alive wherever you can. Plates that press directly on the bone can damage it.', always: true }
      ],
      refs: ['apley10-ch23']
    },
    {
      kind: 'guide', id: 'choose', title: 'Choosing the fixation',
      quick: [
        { t: 'pathway', id: 'fixation-choice-pathway', label: 'Which fixation? Step-by-step', always: true },
        { t: 'figure', src: 'figures/apley-23-17-fixation-types.webp', caption: 'Methods of internal fixation: (a) lag screws, (b) plate and screws at the forearm, (c) flexible nails in a child, (d) interlocking nail, (e) dynamic compression screw and plate, (f) K-wires, (g) tension-band wiring.', credit: APLEY('23.17', '725'), always: true },
        { t: 'table', head: ['Implant', 'Use it for'], rows: [
          ['Lag screws', 'Compress a single fragment onto the shaft, or hold metaphyseal fragments together'],
          ['Plate and screws', 'Joint, metaphysis and shaft fractures (forearm shaft is the classic)'],
          ['Flexible intramedullary nails', 'Long bones in children, especially forearm and femur'],
          ['Interlocking nail', 'Adult long-bone shaft fractures, ideal for femur and tibia'],
          ['Dynamic compression screw and plate', 'Proximal and distal ends of the femur'],
          ['K-wires', 'Fractures around the elbow and wrist'],
          ['Tension-band wiring', 'Olecranon and patella fractures']
        ], credit: 'Apley & Solomon 10e, chapter 23, Figure 23.17.', always: true },
        { t: 'p', text: 'Indications for internal fixation. Fractures that cannot be reduced except by operation. Fractures that are unstable or likely to redisplace (for example forearm shaft, some ankle fractures). Fractures pulled apart by muscle (patella, olecranon). Pathological fractures. Multiple injuries, where early fixation lowers general complications. Patients who are hard to nurse, such as paraplegics and the very elderly.', always: true },
        { t: 'warn', text: 'The indications depend on skill and facilities. Where skill, sterile theatre, implants or staff are limited, use internal fixation only when the alternative is unacceptable, for example a femoral neck fracture.', always: true }
      ],
      refs: ['apley10-ch23']
    },
    {
      kind: 'guide', id: 'plates', title: 'Screws and plates: what each one does',
      quick: [
        { t: 'figure', src: 'figures/apley-12-9-lag-screw.webp', caption: 'Lag screw fixation: (a,b) ankle in a child, (c,d) lag screws with a plate at the distal femur, (e) a long bridging plate on the tibia.', credit: APLEY('12.9', '329'), always: true },
        { t: 'list', items: [
          'A lag screw squeezes two fragments together. The near fragment is over-drilled, or the screw is threaded only at its tip, so the head pulls the near fragment onto the far one.',
          'Place a lag screw at right angles to the fracture plane. For a long fracture line, use several screws, each at right angles at its own level.',
          'Screw holding is stronger with a larger thread diameter and more length in bone, with thicker and denser bone, and when both cortices are engaged.',
          'In cancellous, particularly osteoporotic, bone consider not tapping. Tapping removes bone that helps hold the screw.'
        ], always: true },
        { t: 'table', head: ['Plate type', 'What it does', 'Compresses?'], rows: [
          ['Compression plate', 'Compresses along the plate axis. For simple metaphyseal and diaphyseal fractures, for direct healing', 'Yes'],
          ['Neutralisation plate', 'Protects a fracture already compressed by a lag screw', 'No'],
          ['Buttress plate', 'Resists axial load against the direction of collapse, for example proximal tibial plateau', 'No'],
          ['Tension-band plate', 'On the tension side of the bone, it turns forces that pull the fracture apart into compression', 'Yes'],
          ['Bridge plate', 'Spans a comminuted zone to restore length, axis and rotation. The fracture haematoma and periosteum are left alone', 'No'],
          ['Locking plate', 'The screw locks to the plate. This makes a rigid frame and stops the screw toggling', 'Depends on use'],
          ['Low-profile plate', 'Smaller footprint to protect blood supply', 'Depends on use']
        ], credit: 'Apley & Solomon 10e, chapter 12, p. 330 and chapter 23, p. 724.', always: true },
        { t: 'why', text: 'A plate is an internal splint. It should not be the load-bearing part. Load control depends on how well the bone ends touch. Get contact first, usually by a lag screw or by compression through the plate.', always: true },
        { t: 'link', to: '/topic/intramedullary-nails', label: 'Intramedullary nails', sub: 'Types, locking and how they work', always: true }
      ],
      refs: ['apley10-ch12', 'apley10-ch23']
    },
    {
      kind: 'guide', id: 'exfix', title: 'External fixation',
      quick: [
        { t: 'list', items: [
          'Pins (Schanz screws) or tensioned wires go through the bone above and below the fracture. A frame of bars joins them.',
          'Use it for fractures with severe soft-tissue damage, open or contaminated fractures, and fractures that need repeated wound care or plastic surgery.',
          'Use a spanning fixator across a joint when swelling is too bad for safe plating. Plate later.',
          'Use it in severely injured patients, including bilateral femur fractures, bleeding pelvic fractures and chest or head injuries.',
          'It can also treat infected fractures and non-unions.',
          'Most frames let you adjust length and alignment after application.'
        ], always: true },
        { t: 'link', to: '/topic/pin-site-care', label: 'Pin site care', sub: 'Daily care of external fixator pins', always: true },
        { t: 'link', to: '/topic/open-fracture-management', label: 'Open fracture management', sub: 'When a fixator is the first step', always: true }
      ],
      refs: ['apley10-ch23']
    },
    {
      kind: 'guide', id: 'problems', title: 'What goes wrong',
      quick: [
        { t: 'table', head: ['Problem', 'Cause', 'What to do'], rows: [
          ['Infection', 'An implant lowers the number of bacteria needed to cause infection. Risk rises with devitalised tissue, a dirty wound, an unfit patient, a less experienced team and poor sterility', 'Careful technique and tissue handling. Aseptic routine'],
          ['Non-union', 'Rigid fixation with a gap. More likely when one leg or forearm bone is broken and the other is intact. Soft-tissue stripping and blood supply damage', 'Fix with bone ends in contact. Protect the blood supply'],
          ['Implant failure', 'Metal fatigues unless some bone union happens', 'Protected or partial weight-bearing until callus shows on X-ray. Investigate any pain at the fracture site'],
          ['Refracture', 'Implant removed too early', 'Keep implants for at least 1 year, safer 18 to 24 months. Protect the limb for some weeks after removal'],
          ['Poor fixation', 'Too little, too much or too weak', 'Match the implant to the fracture']
        ], credit: 'Apley & Solomon 10e, chapter 23, pp. 724–726.', always: true },
        { t: 'link', to: '/topic/septic-arthritis-osteomyelitis', label: 'Septic arthritis and osteomyelitis', sub: 'Infection treatment steps', always: true }
      ],
      refs: ['apley10-ch23']
    },
    { kind: 'references', quick: [] }
  ]
};
