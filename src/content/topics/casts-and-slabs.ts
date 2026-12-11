import type { Topic } from '../types';

const MCRAE = (fig: string, page: string) => `Courtesy: White TO, Mackenzie SP. McRae’s Orthopaedic Trauma and Emergency Fracture Management, 4th ed. (Elsevier, 2024), Figure ${fig}, p. ${page}.`;

export const castsAndSlabs: Topic = {
  id: 'casts-and-slabs',
  title: 'Backslabs, Casts & Slings',
  format: 'guide',
  area: 'trauma',
  category: 'essentials',
  region: 'Casts & Splints',
  crumb: 'Trauma / Practical Essentials / Casts & Splints',
  summary: 'Which slab for which injury, how to apply it step by step, safety checks and cast problems',
  aliases: ['plaster', 'POP', 'plaster of Paris', 'backslab', 'back slab', 'below knee slab', 'BK slab', 'AK slab', 'above knee slab', 'Colles slab', 'U slab', 'cast', 'fibreglass', 'collar and cuff', 'broad arm sling', 'Bradford sling', 'tight cast', 'cast saw'],
  status: 'full',
  review: { status: 'draft' },
  verify: [
    'Priority-body re-check (AAOS, AO, OTA, BOA, ESSKA, IOA, ISAKOS, AOFAS): Practical guide; no body guideline with grades was found for casting technique.',
    'Slab lengths, padding layers and positions follow McRae 4e ch. 4; adjust to local plaster room practice.'
  ],
  updated: '2026-12-10',
  badges: ['Practical guide', 'Step by step'],
  quickCard: {
    look: [
      "Before: check the X-ray, side and neurovascular status and write them down; remove rings; analgesia; lay out everything because plaster sets within minutes; measure the slab on the uninjured limb.",
      "After: colour, capillary refill and sensation in each nerve territory, all joints free that should move, and a check X-ray after every slab or cast."
    ],
    act: [
      "Backslab for acute injury when swelling is expected; full cast once swelling settles. Reduce, hold, move: include only the joints the fracture needs.",
      "Wet the slab for about 4 seconds in tepid water; no plaster on bare skin; pad the thumb base, malleoli and fibular head; mould with the heel of the hand over three points.",
      "Give written advice: return at once for pain, swelling, colour change, pins and needles or numbness; elevate."
    ],
    flags: [
      "Pain after a cast: high elevation and reassess in 15–20 minutes; if not better, split the slab or cast end to end through every layer, then urgent senior review for compartment syndrome.",
      "No marked wrist flexion (cotton loader position: acute carpal tunnel). Burning pain under a cast: window or remove it at once. Avoid an equinus backslab."
    ],
    numbers: [
      "Slab widths and layers: 15 cm and 8 layers for U-slab, above-elbow and lower limb; about 10 cm and 6–8 layers for the wrist.",
      "Knee at 30° and ankle neutral for an above-knee slab; plaster saw: oscillates, cut straight down, lift out, move 2 cm."
    ]
  },
  keyPoints: [
    'Fresh injury: backslab, not a full cast. Full casts are not for acute use in the emergency department.',
    'Tepid water, about 4 seconds. Hot water sets plaster faster and can burn.',
    'Mould with the flat of the hand, never the fingertips. Three-point pressure holds a reduction.',
    'Below-knee slab: bend the knee so the ankle sits plantigrade. Above-knee slab: knee at 30°.',
    'Tight cast that elevation does not fix: split it end to end and surface to skin, then call a senior if pain persists.'
  ],
  refs: ['mcrae4-ch4', 'apley10-ch23'],
  sections: [
    {
      kind: 'guide', id: 'principles', title: 'Principles: slab or cast',
      quick: [
        { t: 'link', to: '/finder', label: 'Which splint, cast or brace?', sub: 'Pick the injury and get the right support with step-by-step application', always: true },
        { t: 'p', text: 'Every fracture follows the sequence reduce, hold, move. A slab or cast is the "hold" for closed treatment.', always: true },
        { t: 'table', head: ['', 'Backslab', 'Full cast'], rows: [
          ['What it is', 'A shell of plaster on one side of the limb, held with a bandage', 'Plaster wound all the way round the limb'],
          ['When', 'Acute injury, swelling expected, before surgery', 'Definitive treatment once swelling settles'],
          ['Holds a reduction?', 'Partly; it cannot give true three-point fixation', 'Yes, with three-point moulding'],
          ['If the limb swells', 'Cut the bandage with scissors and ease the shell open', 'Must be split with a saw or shears']
        ] },
        { t: 'warn', text: 'The bandage over a backslab does not reliably "allow for swelling". Elevate, check the circulation and give written warning advice every time.', always: true },
        { t: 'table', head: ['Material', 'Strengths', 'Drawbacks'], rows: [
          ['Plaster of Paris (calcium sulphate)', 'Cheap, moulds very well, easy to cut off', 'Heavy, weak when wet, gives off heat as it sets'],
          ['Synthetic (fibreglass, polypropylene)', 'Light, strong, tolerates water; usual in fracture clinic', 'Moulds less well, sharper edges, harder to remove. Avoid when swelling is expected. Wear gloves.']
        ] }
      ],
      detailed: [
        { t: 'why', text: 'A cast holds a fracture by keeping the intact soft-tissue hinge (usually the periosteum on the concave side) under tension. That is why the position of your hands matters more than the thickness of the plaster.' },
        { t: 'p', text: 'Cast immobilisation stiffens joints ("fracture disease"). Include only what the fracture needs, keep uninvolved joints moving, and switch to an orthosis when the injury allows.' }
      ],
      refs: ['mcrae4-ch4', 'apley10-ch23']
    },
    {
      kind: 'guide', id: 'which-slab', title: 'Which slab for which injury',
      quick: [
        { t: 'table', head: ['Slab', 'Common indications'], rows: [
          ['U-slab', 'Humeral shaft fracture'],
          ['Above-elbow backslab', 'Distal humerus fracture, elbow dislocation, forearm fracture'],
          ['Wrist (Colles) backslab', 'Distal radius fracture, scaphoid fracture'],
          ['Volar hand slab', 'Metacarpal and phalangeal fractures'],
          ['Thumb spica', 'Fracture at the base of the thumb, thumb MCP joint injury'],
          ['Above-knee backslab', 'Tibial plateau fracture, tibial shaft fracture, knee dislocation'],
          ['Below-knee backslab', 'Ankle fracture, foot injury']
        ], credit: 'Adapted from McRae’s Orthopaedic Trauma, 4th ed., Table 4.1.', always: true }
      ],
      refs: ['mcrae4-ch4']
    },
    {
      kind: 'guide', id: 'prepare', title: 'Before you start',
      quick: [
        { t: 'list', items: [
          'Check the X-ray, the side and the neurovascular status, and write them down.',
          'Remove rings now, before the fingers swell.',
          'Give analgesia. Brief your assistant on the position they will hold.',
          'Lay out stockinette, wool roll, the cut slab, crepe bandage, scissors and a bucket of tepid water. Plaster sets within minutes of wetting, so everything must be ready.',
          'Measure the slab on the uninjured limb.'
        ] },
        { t: 'table', head: ['Slab', 'Plaster', 'Length'], rows: [
          ['U-slab', '15 cm wide, 8 layers', 'A hand’s breadth below the axilla, down the inner arm, round the elbow, up over the point of the shoulder'],
          ['Above-elbow', '15 cm wide, 8 layers', 'Mid-humerus to the metacarpal necks; 5 cm side cuts at the elbow so it folds without crumpling'],
          ['Wrist (Colles)', 'About 10 cm wide, 6–8 layers', 'Metacarpal heads to three fingers’ breadth short of the elbow crease; V cut-out for the thumb'],
          ['Below-knee', '15 cm, 8 layers, plus a 10 cm, 4-layer stirrup', 'Metatarsal heads to just above the widest part of the calf. Stirrup is twice the slab length.'],
          ['Above-knee', '15 cm, 8 layers, plus a 10 cm, 4-layer stirrup', 'Metatarsal heads to three-quarters of the way up the thigh']
        ], credit: 'Dimensions from McRae’s Orthopaedic Trauma, 4th ed., pp. 66–72.' }
      ],
      refs: ['mcrae4-ch4']
    },
    {
      kind: 'guide', id: 'wrist-backslab', title: 'Wrist (Colles) backslab',
      quick: [
        { t: 'figure', src: 'figures/mcrae-4-11-wrist-backslab.webp', caption: 'Wrist backslab: stockinette, two layers of wool, wet the slab, lay it dorsoradially, then bandage.', credit: MCRAE('4.11', '69') },
        { t: 'steps', items: [
          { title: 'Stockinette', text: 'Elbow to fingertips with extra length; cut a hole for the thumb without making it tight.' },
          { title: 'Wool', text: 'Two layers, each turn covering half of the last. Add a turn over the wrist prominences and at both ends, and a small pad around the base of the thumb, the commonest site of a plaster sore.' },
          { title: 'Wet', text: 'Concertina the slab, hold both ends and immerse it in tepid water for about 4 seconds, then squeeze out the excess.' },
          { title: 'Apply', text: 'Metacarpal heads just clear, the V over the thumb base, and the slab running up the dorsum slightly to the radial side. No plaster on bare skin, because it burns as it sets.' },
          { title: 'Bandage', text: 'Fold back the stockinette and wool for padded ends, bandage snugly without constricting, and support the slab until it hardens.' },
          { title: 'Check', text: 'Elbow, fingers and thumb free to move to 90°. Colour and capillary refill. Sensation at the index fingertip (median), dorsum of the index MCP joint (radial) and the ulnar side of the little finger (ulnar).' },
          { title: 'X-ray', text: 'A check film after every slab or cast is mandatory. Re-manipulate while the block is still working if the position is not acceptable.' }
        ], always: true },
        { t: 'warn', text: 'Do not hold the wrist in marked flexion (the "cotton loader" position). It is linked to acute carpal tunnel syndrome. Use slight flexion and ulnar deviation with gentle traction only.' }
      ],
      refs: ['mcrae4-ch4']
    },
    {
      kind: 'guide', id: 'lower-limb', title: 'Below-knee and above-knee backslab',
      quick: [
        { t: 'figure', src: 'figures/mcrae-4-15-below-knee-backslab.webp', caption: 'Below-knee backslab with a stirrup. Rest the sole against your abdomen and push gently so the knee bends and the ankle sets in neutral.', credit: MCRAE('4.15', '71') },
        { t: 'steps', items: [
          { title: 'Position', text: 'An assistant supports behind the knee and holds the great toe; a thigh support helps.' },
          { title: 'Stockinette and wool', text: 'Toes to patella. Two turns of wool, extra over the malleoli, the fibular head and both ends of the slab.' },
          { title: 'Slab and stirrup', text: 'Backslab from the metatarsal heads to the top of the calf. Then the stirrup down the inner leg, under the heel and up the outer side.' },
          { title: 'Bandage and hold', text: 'Fold the padding back, bandage, and hold the ankle plantigrade with the knee bent until it sets.' },
          { title: 'Check', text: 'All toes visible (the little toe is often buried), capillary refill, sensation on the dorsum (superficial peroneal), first web space (deep peroneal) and sole (tibial). Check X-ray.' }
        ], always: true },
        { t: 'pearl', text: 'An equinus backslab is the classic error. It comes from applying the slab with the knee straight, so gastrocnemius pulls the foot down. A plantigrade ankle also tells you the ankle is reduced and gives readable X-rays.' },
        { t: 'figure', src: 'figures/mcrae-4-17-z-shape.webp', caption: 'Above-knee slab: straight at the knee, the leg can still rotate (top). With the knee at 30° and the ankle neutral, the Z-shape stops rotation of the tibia (bottom).', credit: MCRAE('4.17', '73') },
        { t: 'list', items: [
          'Above-knee backslab: needs two assistants, one for the foot and fracture, one for the thigh. Align the patella with the first web space for rotation.',
          'Set the knee at 30° of flexion and the ankle at neutral; elevate on pillows with one behind the knee.',
          'Commonest errors: rough plaster left exposed behind the thigh, and metatarsal heads left unsupported.'
        ] }
      ],
      detailed: [
        { t: 'p', text: 'Backslabs fail at the ankle and knee. Strengthen them by adding depth: a stirrup at the ankle, side slabs at the knee and thigh, or in the upper limb by pinching up a ridge of slab to act as a girder.' }
      ],
      refs: ['mcrae4-ch4']
    },
    {
      kind: 'guide', id: 'full-cast', title: 'Full cast and three-point moulding',
      quick: [
        { t: 'figure', src: 'figures/mcrae-4-19-three-point.webp', caption: 'Three-point fixation for a dorsally displaced distal radius fracture: a volar fulcrum at the fracture (1) and dorsal pressure proximally (2) and distally (3) keep the intact dorsal periosteum tight.', credit: MCRAE('4.19', '75') },
        { t: 'list', items: [
          'Rolls: 8–10 cm for the upper limb, 15 cm for the lower limb. Start at the straightest part of the limb.',
          'Unroll about 20 cm at a time with just enough tension to compress the wool to half its thickness. Make tucks with the thumb for a smooth fit.',
          'Smooth each layer into the last. Two to three layers over the shaft, four to five to reinforce the wrist.',
          'Mould with the heel of the hand and thenar eminence. Three points need three hands, so the assistant uses a flat hand too.',
          'A bent cast keeps a straight bone. A perfectly smooth cast usually means no moulding.'
        ], always: true },
        { t: 'warn', text: 'Pressure over a small area under plaster causes skin necrosis. If the patient reports a burning pain under the cast, cut a window or remove it at once.' }
      ],
      detailed: [
        { t: 'p', text: 'Check the moulding on the X-ray: the wool should be compressed at the three pressure points.' }
      ],
      refs: ['mcrae4-ch4', 'apley10-ch23']
    },
    {
      kind: 'guide', id: 'elevation', title: 'Elevation and slings',
      quick: [
        { t: 'table', head: ['Support', 'Use for', 'Key point'], rows: [
          ['Collar-and-cuff', 'Proximal humerus fracture (the arm’s weight gives gentle traction)', 'Keep the hand above the elbow; avoid a dependent hand'],
          ['Broad arm sling', 'Clavicle fracture, ACJ injury', 'Supports the elbow; reef knot behind the neck'],
          ['Elevation sling', 'Hand injuries', 'Hand rests on the opposite shoulder'],
          ['Bradford sling', 'Inpatients with hand, wrist or forearm swelling', 'A pillowcase tied to a drip stand'],
          ['Pillows or Braun frame', 'Lower limb injuries', 'Foot above the level of the heart, in bed or chair']
        ], always: true },
        { t: 'warn', text: 'Do not use a broad arm sling or a collar-and-cuff for a hand injury. The hand hangs down and the sling constricts the wrist, so swelling gets worse.' }
      ],
      refs: ['mcrae4-ch4']
    },
    {
      kind: 'guide', id: 'aftercare', title: 'Aftercare, tight casts and removal',
      quick: [
        { t: 'list', items: [
          'Give verbal and written advice: return at once for pain, swelling, colour change, pins and needles or numbness.',
          'Move the free joints through their full range several times a day.',
          'Keep the cast dry, keep the limb elevated, and push nothing down the cast to scratch.'
        ], always: true },
        { t: 'steps', items: [
          { title: 'Mild swelling, moderate pain', text: 'High elevation and reassess after 15–20 minutes. Continue if it improves.' },
          { title: 'Not better, or severe', text: 'Split the slab or cast from end to end and from surface to skin, including every layer of wool and dressing. Loss of position is a secondary concern.' },
          { title: 'Still not better after splitting', text: 'Urgent senior review. Think of compartment syndrome, vessel entrapment or arterial injury. Delay threatens the limb.' }
        ], always: true },
        { t: 'list', items: [
          'Backslab removal: cut the bandage, wool and stockinette down to skin with bandage scissors, then ease the shell open.',
          'Plaster saw: it oscillates, it does not spin. Cut straight down until resistance gives, lift out, move 2 cm and repeat. Never slide it along the skin. Choose a well-padded line away from bone, such as the volar forearm or over the anterior compartment.',
          'Spread the cast and cut all padding to skin along the whole length.'
        ] },
        { t: 'pearl', text: 'At every clinic visit ask three questions. Is the cast comfortable? Is it loose? Does it let the next joints move? A loose cast no longer holds the fracture and rubs the skin.' }
      ],
      refs: ['mcrae4-ch4']
    },
    { kind: 'references', quick: [] }
  ]
};
