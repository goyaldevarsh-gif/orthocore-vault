import type { Topic } from '../types';
import { DRAFT } from '../review';

export const plateFixation: Topic = {
  id: 'plate-fixation',
  dept: 'implants',
  title: 'Plates Explained: Compression, Locking, Bridge, Buttress',
  summary: 'What each plate does, how it holds a fracture, how to choose, and the mistakes that cause failure.',
  aliases: ['plate', 'DCP', 'LCP', 'locking plate', 'compression plate', 'neutralisation plate', 'bridge plate', 'buttress plate', 'tension band plate', 'combi hole', 'working length', 'plate span ratio', 'screw density', 'absolute stability', 'relative stability', 'minimally invasive plating', 'MIPO'],
  tags: ['implants', 'plate', 'principles', 'OT'],
  order: 3,
  review: {
    ...DRAFT,
    checkpoints: [
      'General AO fixation principles taught in standard texts (absolute versus relative stability, working length, plate function). Cite the textbook your department uses before sign-off; specific span and hole counts are rules of thumb.',
      'Handbook of Fractures 6th edition (Egol) gives example plate lengths for femoral shaft fractures (4 to 5 holes either side) and distal femur/radius fixation principles in the relevant chapters.',
      'Product names and screw sizes change with manufacturers; confirm with your implant set.'
    ]
  },
  references: ['egol2020'],
  related: ['screw-fixation', 'interlocking-nailing', 'external-fixation', 'forearm-orif'],
  sections: [
    {
      id: 'concept',
      kind: 'concepts',
      title: 'The Idea: Two Ways to Heal a Fracture',
      quick: [
        { t: 'table', head: ['Stability', 'What you do', 'How it heals', 'Used for'], rows: [
          ['Absolute (rigid)', 'Anatomic reduction, interfragmentary compression with lag screw and plate', 'Direct (primary) bone healing, no callus', 'Joint surfaces, simple diaphyseal forearm fractures'],
          ['Relative (flexible)', 'Restore length, alignment and rotation; bridge the zone; allow small motion', 'Callus (secondary healing)', 'Comminuted shaft and metaphyseal fractures, nails, bridge plates, ex-fix']
        ] },
        { t: 'pearl', text: 'Do not mix the two at one fracture site: a lag screw (rigid) plus a long flexible plate construct can concentrate strain at a small gap and fail.' },
        { t: 'figure', asset: 'fig-implant-locking-plate' }
      ],
      refs: ['egol2020']
    },
    {
      id: 'types',
      kind: 'management',
      title: 'Plate Types and What Each One Does',
      quick: [
        { t: 'table', head: ['Plate function', 'How it works', 'Typical use', 'Watch out'], rows: [
          ['Compression', 'Eccentric screw in a DC hole (or tension plate on the tension side) compresses the fracture as the screw tightens', 'Simple transverse fractures of forearm or humerus', 'Plate must be contoured so the far cortex does not gap'],
          ['Neutralisation (protection)', 'Lag screws hold the fracture; plate protects them from bending and torsion', 'Oblique or spiral fractures', 'Do not compress through the plate after lagging'],
          ['Buttress (antiglide)', 'Placed against the apex of a shear fracture to stop sliding', 'Tibial plateau, volar Barton, distal tibia', 'Needs contouring; place screws to prevent the shear'],
          ['Bridge', 'Spans a comminuted zone without disturbing fragments; flexible construct', 'Comminuted shaft fractures (long plate, few screws)', 'Check length, alignment and rotation before fixing'],
          ['Tension band', 'Placed on the tension side so compression happens on the opposite cortex', 'Olecranon, proximal ulna, patella', 'Needs opposite cortex support'],
          ['Locking (fixed angle)', 'Screw head locks into plate; works like an internal fixator, does not rely on friction between plate and bone', 'Osteoporotic bone, periarticular fractures, bridge construct', 'Needs reduction first (locking screws do not pull bone to the plate)']
        ] },
        { t: 'list', items: [
          'Combi-hole (LCP): half dynamic compression slot, half threaded locking hole in one hole: you can compress with a standard screw or lock.',
          'Locked plates are stiffer: use fewer screws with good spread; a long working length keeps the construct flexible for callus.',
          'Plate-span ratio and screw density: in a bridge plate use a long plate (more than 2 to 3 times the fracture length) and leave some holes empty over the fracture; the Handbook suggests 4 to 5 holes of plate each side of a comminuted femoral shaft fracture.'
        ] }
      ],
      detailed: [
        { t: 'p', text: 'A plate holds the bone in two ways: friction (screws pull the plate onto the bone, a non-locking plate) or fixed angle (locking screws, plate behaves like an external fixator under the skin). Non-locking plates rely on the quality of reduction and bone; locking plates rely on the plate design and are better in osteopenic bone. Plates are load-bearing implants: fatigue failure happens if the fracture does not heal.' }
      ],
      refs: ['egol2020']
    },
    {
      id: 'choose',
      kind: 'pathway',
      title: 'Plate or Nail or Ex-Fix? A Quick Guide',
      quick: [
        { t: 'table', head: ['Situation', 'Leaning towards', 'Why'], rows: [
          ['Joint surface fracture', 'Screws plus plate', 'Needs anatomic reduction and compression'],
          ['Diaphysis of a long bone (femur, tibia)', 'Intramedullary nail', 'Load-sharing, less soft tissue damage, early weight bearing'],
          ['Forearm shaft in adults', 'Plate (both bones)', 'Rotation and the radial bow must be restored precisely'],
          ['Periarticular, short segment', 'Locking plate', 'Fixed angle holds the short fragment'],
          ['Severe soft tissue injury, contamination or unstable patient', 'External fixator (temporary or definitive)', 'Fast, spares tissue; convert later']
        ] }
      ],
      refs: ['egol2020']
    },
    {
      id: 'mistakes',
      kind: 'mistakes',
      title: 'Common Mistakes',
      quick: [
        { t: 'mistakes', items: [
          'Plate too short for a comminuted fracture, with all screws clustered near the fracture (stress riser).',
          'Locking screws used to pull an unreduced fragment to the plate.',
          'Plate placed on the compression side when a tension band was intended.',
          'Stripping periosteum with extensive exposure; ignoring soft-tissue handling.',
          'Screws left in the joint (check on the image intensifier in several views).'
        ] }
      ],
      refs: ['egol2020']
    },
    {
      id: 'practice',
      kind: 'detail',
      title: 'Test Yourself',
      detailed: [
        { t: 'quiz', items: [
          { q: 'A comminuted femoral shaft fracture must be plated (nail not possible). Which plate construct is appropriate?', options: ['Short plate with 6 screws close to the fracture', 'Long bridge plate with 4 to 5 holes on each side and an unfilled central zone', 'Compression plate with lag screws through each fragment', 'No plate'], answer: 1, explain: 'Comminution needs relative stability: a long plate bridging the zone with screws away from the fracture.' },
          { q: 'You fix a spiral tibial fracture with two lag screws. What is the plate called that protects them?', options: ['Buttress', 'Neutralisation (protection) plate', 'Bridge plate', 'Tension band'], answer: 1, explain: 'Lag screws give the compression; the plate neutralises bending and torsion.' },
          { q: 'Locking screws tightened to the plate leave a gap between the plate and a fragment. What was missed?', options: ['Reduce the fracture before locking; locking screws do not pull bone to the plate', 'Use a longer screw', 'Nothing', 'Use a larger drill'], answer: 0, explain: 'Locking plates do not reduce the fracture; reduce first, then lock.' }
        ] }
      ]
    }
  ]
};

export const screwFixation: Topic = {
  id: 'screw-fixation',
  dept: 'implants',
  title: 'Screws Explained: Cortical, Cancellous, Lag, Cannulated',
  summary: 'How a screw is built, what a lag screw does, cannulated screw patterns, and the technique errors that matter.',
  aliases: ['cortical screw', 'cancellous screw', 'lag screw', 'lag by design', 'cannulated screw', 'headless compression screw', 'Herbert', 'pitch', 'thread diameter', 'core diameter', 'locking screw', 'screw sizes', 'glide hole', 'inverted triangle', 'position screw'],
  tags: ['implants', 'screw', 'principles', 'OT'],
  order: 4,
  review: {
    ...DRAFT,
    checkpoints: [
      'Standard AO and textbook teaching on screw anatomy and lag technique; specific screw sizes and drill diameters differ between manufacturers: use the implant set instructions.',
      'Handbook of Fractures 6th edition (Egol): three parallel cannulated screws in an inverted triangle for femoral neck fractures; screws should not go distal to the lesser trochanter; scaphoid screws along the central axis.'
    ]
  },
  references: ['egol2020'],
  related: ['plate-fixation', 'interlocking-nailing'],
  sections: [
    {
      id: 'anatomy',
      kind: 'anatomy',
      title: 'Parts of a Screw',
      quick: [
        { t: 'list', items: [
          'Head (hex or star socket), shaft (smooth or threaded), thread (outer diameter, pitch), core (inner diameter), tip (self-tapping or not).',
          'Cortical screw: fine, shallow thread; for dense cortical bone. Cancellous screw: coarse, deep thread; for metaphysis and epiphysis; often partly threaded.',
          'Cannulated screw: hollow for a guide wire; for accurate placement in femoral neck, scaphoid, ankle, hindfoot.',
          'Locking screw: thread under the head locks into the plate hole.'
        ] },
        { t: 'figure', asset: 'fig-implant-screws' }
      ],
      refs: ['egol2020']
    },
    {
      id: 'lag',
      kind: 'concepts',
      title: 'Lag Screw: How It Compresses',
      quick: [
        { t: 'steps', title: 'Lag by technique', items: [
          { title: 'Drill the far cortex with a thread-sized hole (core diameter)', text: 'The screw threads grip this fragment.' },
          { title: 'Overdrill the near cortex to the glide hole (thread diameter)', text: 'The near fragment is free to slide on the screw.' },
          { title: 'Tap and insert', text: 'As the head seats, the fragments are pulled together.' },
          { title: 'Check compression and screw position on the image', text: 'Perpendicular to the fracture plane for maximum compression.' }
        ] },
        { t: 'pearl', text: 'A partially threaded cancellous screw is lag by design: the threads must lie entirely beyond the fracture line or it will not compress.' },
        { t: 'mistakes', items: [
          'Threads crossing the fracture on a partially threaded screw (no compression).',
          'Drilling a glide hole too small or in the wrong cortex.',
          'Screw not perpendicular to the fracture; fracture slides on tightening.'
        ] }
      ],
      refs: ['egol2020']
    },
    {
      id: 'patterns',
      kind: 'management',
      title: 'Screw Patterns You Will Use',
      quick: [
        { t: 'table', head: ['Where', 'Pattern', 'Key points'], rows: [
          ['Femoral neck', 'Three parallel cannulated screws, inverted triangle', 'One along the inferior neck, one posterior; threads cross the fracture; stay above the lesser trochanter'],
          ['Scaphoid', 'Headless compression screw on the central axis', 'Middle third of the bone on both views; volar or dorsal entry'],
          ['Medial malleolus', 'Two parallel partially threaded screws or tension band', 'Perpendicular to the fracture'],
          ['Tibial plateau', 'Raft screws under elevated articular fragments', 'Buttress plate for the shear component'],
          ['Syndesmosis', 'Position screw 1.5 to 2 cm above the plafond', 'Reduce the joint first; do not compress']
        ] }
      ],
      refs: ['egol2020']
    },
    {
      id: 'practice',
      kind: 'detail',
      title: 'Test Yourself',
      detailed: [
        { t: 'quiz', items: [
          { q: 'A partially threaded 4.0 mm cancellous screw is used for a medial malleolus fracture. Where must the threads lie?', options: ['Across the fracture line', 'Entirely in the far fragment, beyond the fracture', 'In the near cortex only', 'Anywhere'], answer: 1, explain: 'Otherwise the threads grip both fragments and no compression occurs.' },
          { q: 'In a displaced young femoral neck fracture you use cannulated screws. What pattern gives stability?', options: ['Single central screw', 'Three parallel screws in an inverted triangle', 'Crossed screws in the shaft', 'Four screws distal to the lesser trochanter'], answer: 1, explain: 'Three parallel screws; additional screws add no stability.' },
          { q: 'What is the purpose of the glide hole?', options: ['It lets the near fragment slide on the screw so tightening compresses the fracture', 'It increases friction', 'It makes the screw cannulated', 'It guides locking'], answer: 0, explain: 'The glide hole in the near cortex is what makes it a lag screw by technique.' }
        ] }
      ]
    }
  ]
};
