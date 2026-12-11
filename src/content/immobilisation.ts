import type { Block } from './types';

/**
 * "Which splint, cast or brace?" finder.
 *
 * Every statement below comes from a source that was opened while writing it
 * (McRae 4e, Apley 10e, BOAST, NICE NG38, AAOS) or from an existing OrthoCore
 * topic that cites one. Anything a source does not say is left out and, where a
 * reader may expect it, listed in `flags` so it reaches the Review checklist.
 */

const MCRAE = (fig: string, page: string) =>
  `Courtesy: White TO, Mackenzie SP. McRae’s Orthopaedic Trauma and Emergency Fracture Management, 4th ed. (Elsevier, 2024), Figure ${fig}, p. ${page}.`;

export type Age = 'adult' | 'child';
export type Region = 'upper' | 'lower';

export interface Device {
  id: string;
  name: string;
  /** One line shown under the name. */
  what: string;
  /** Materials and sizing, shown as a short list. */
  materials?: string[];
  /** The application walkthrough, in the usual block types. */
  how: Block[];
  refs: string[];
}

export interface Injury {
  id: string;
  name: string;
  age: Age;
  region: Region;
  /** Group heading inside the region, e.g. "Elbow and forearm". */
  area: string;
  /** Short line for the list. */
  sub: string;
  /** Device ids, first is the main choice. May be empty when nothing rigid is needed. */
  use: string[];
  /** Other options and when to choose them. */
  alt?: { device: string; when: string }[];
  position: string;
  duration: string;
  watch: string[];
  review: string[];
  /** Existing OrthoCore topic with the full management. */
  topic?: string;
  refs: string[];
  /** Points for the Review checklist. */
  flags?: string[];
}

export const REGIONS: Record<Age, { id: Region; title: string; sub: string; icon: string }[]> = {
  adult: [
    { id: 'upper', title: 'Upper limb', sub: 'Collar bone to fingertips', icon: 'Hand' },
    { id: 'lower', title: 'Lower limb', sub: 'Thigh to toes', icon: 'Footprints' }
  ],
  child: [
    { id: 'upper', title: 'Upper limb', sub: 'Elbow, forearm and wrist', icon: 'Hand' }
  ]
};

/** Shown on every result: safety net for any slab or cast (McRae 4e ch. 4). */
export const SAFETY_NET: Block[] = [
  { t: 'warn', text: 'Check the check film. A repeat X-ray after every slab or cast is mandatory (McRae). If the position is not acceptable, repeat while the block still works.', always: true },
  { t: 'list', items: [
    'Before and after: colour, capillary refill, sensation in the named nerves, and movement of the free joints. Write it down.',
    'Elevate the limb. For a leg, the foot goes above the level of the heart.',
    'Give written advice: come back at once for pain that is getting worse, swelling, colour change, pins and needles or numbness.',
    'Keep the cast dry. Move every joint the cast leaves free several times a day. Push nothing down the cast to scratch.'
  ], always: true },
  { t: 'steps', items: [
    { title: 'Tight cast, mild swelling', text: 'High elevation, reassess after 15–20 minutes.' },
    { title: 'Not better, or severe pain', text: 'Split the cast or slab end to end and surface to skin, every layer of wool and dressing. Loss of position is a secondary concern.' },
    { title: 'Still not better', text: 'Urgent senior review. Think of compartment syndrome, vessel entrapment or arterial injury.' }
  ], always: true }
];

export const DEVICES: Device[] = [
  {
    id: 'broad-arm-sling', name: 'Broad arm sling', what: 'Triangular bandage supporting the arm from elbow to wrist',
    materials: ['Triangular bandage', 'Safety pin'],
    how: [
      { t: 'figure', src: 'figures/mcrae-4-21-broad-arm-sling.webp', caption: 'Applying a broad arm sling.', credit: MCRAE('4.21', '77') },
      { t: 'steps', items: [
        { title: 'Position', text: 'Hand across the abdomen, elbow bent to 90°.' },
        { title: 'Bandage under the arm', text: 'Triangular bandage under the forearm and over the shoulder, apex towards the elbow, long edge hanging vertically.' },
        { title: 'Bring it round', text: 'Lift the lower point up over the elbow and round the neck to meet the other corner. Tie a reef knot behind the neck.' },
        { title: 'Secure the apex', text: 'Pin the loose apex behind the point of the elbow.' }
      ] },
      { t: 'warn', text: 'Not for hand injuries. The hand hangs down and the sling constricts the wrist, so swelling gets worse. Use an elevation sling instead.' }
    ],
    refs: ['mcrae4-ch4']
  },
  {
    id: 'collar-and-cuff', name: 'Collar and cuff', what: 'Padded loop round the wrist and back of the neck',
    materials: ['Collar-and-cuff loop (or padded fabric)'],
    how: [
      { t: 'steps', items: [
        { title: 'Fit the loop', text: 'Place the padded loop round the wrist and round the back of the neck.' },
        { title: 'Set the height', text: 'Keep the hand and wrist above the level of the elbow. Avoid a dependent hand.' },
        { title: 'Know what it does', text: 'It does not support the elbow, so the weight of the arm pulls gently on the fracture. That is the point for a proximal humerus or humeral shaft fracture.' }
      ] },
      { t: 'warn', text: 'Not for clavicle fractures or ACJ injuries, where the pull of the arm causes discomfort (use a broad arm sling). Not for hand injuries.' }
    ],
    refs: ['mcrae4-ch4']
  },
  {
    id: 'elevation-sling', name: 'Elevation sling', what: 'Hand rests on the opposite shoulder',
    materials: ['Triangular bandage', 'Safety pin'],
    how: [
      { t: 'steps', items: [
        { title: 'Position', text: 'Hand on the opposite shoulder.' },
        { title: 'Bandage over the forearm', text: 'Triangular bandage over the forearm and shoulder, apex towards the elbow, long edge hanging vertically.' },
        { title: 'Bring it round', text: 'Lift the lower point under the elbow and across the back. Tie a reef knot just behind the shoulder, not over the fingers.' },
        { title: 'Secure the apex', text: 'Pin the apex behind the point of the elbow.' }
      ] },
      { t: 'p', text: 'Inpatients with a swollen hand, wrist or forearm: a Bradford sling (a pillowcase tied to a drip stand, the elbow resting in a corner) works well after casting and for swelling.' }
    ],
    refs: ['mcrae4-ch4']
  },
  {
    id: 'u-slab', name: 'U-slab', what: 'Plaster shell round the elbow, up both sides of the arm',
    materials: ['15 cm plaster slab, 8 layers', 'Soft wool roll', 'Crepe bandage', 'Tepid water', 'Collar-and-cuff or sling'],
    how: [
      { t: 'figure', src: 'figures/mcrae-4-8-u-slab.webp', caption: 'U-slab: wool, wet slab, apply from the top of the shoulder, bandage, support in a collar-and-cuff.', credit: MCRAE('4.8', '66') },
      { t: 'steps', items: [
        { title: 'Prepare', text: 'Remove rings. Seat the patient with their own wrist supported, elbow at 90°. Analgesia first.' },
        { title: 'Measure', text: 'Cut 8 layers of 15 cm slab to run from a hand’s breadth below the axilla, down the inside of the arm, round the elbow and back up over the point of the shoulder.' },
        { title: 'Wool', text: 'No stockinette. Two thicknesses round the limb, two extra turns over the elbow. Padding runs from the top of the shoulder, over the lateral clavicle, to a third of the way down the forearm.' },
        { title: 'Wet the slab', text: 'Concertina it, hold both ends, immerse in tepid water for 4 seconds, squeeze out the excess.' },
        { title: 'Apply', text: 'From the top of the shoulder, down the outside of the arm, under the elbow, up the inside to a hand’s breadth from the axilla. A slab that does not cross the shoulder slips down the arm.' },
        { title: 'Bandage', text: 'Crepe bandage firm enough to hold the slab, not tight. Gentle moulding can resist the main deforming force.' },
        { title: 'Safety checks', text: 'Support in a collar-and-cuff. No skin may touch plaster (burn). Pad the inner arm and chest wall. Check pulse, capillary refill and sensation. Any change means entrapment or a tight slab: remove it.' },
        { title: 'X-ray', text: 'Repeat radiographs are mandatory.' }
      ] }
    ],
    refs: ['mcrae4-ch4']
  },
  {
    id: 'above-elbow-backslab', name: 'Above-elbow backslab', what: 'Plaster shell down the back of the arm to the metacarpal necks',
    materials: ['15 cm plaster slab, 8 layers', 'Stockinette', 'Soft wool roll', 'Crepe bandage', 'Tepid water'],
    how: [
      { t: 'figure', src: 'figures/mcrae-4-9-above-elbow-backslab.webp', caption: 'Above-elbow backslab: stockinette, wool, wet the slab, apply, bandage.', credit: MCRAE('4.9', '67') },
      { t: 'steps', items: [
        { title: 'Prepare', text: 'Remove rings. Patient supports their wrist with the elbow at 90° and the forearm in mid-rotation (thumb up). Analgesia.' },
        { title: 'Measure', text: 'Cut 8 layers of 15 cm slab from mid-humerus to the metacarpal necks. Make a 5 cm transverse cut in each side where it curves round the elbow so it folds and does not crumple.' },
        { title: 'Stockinette', text: 'From axilla to fingers with spare length to fold back. Cut a hole for the thumb.' },
        { title: 'Wool', text: 'Two turns, two extra over the elbow prominences. Cover from mid-humerus to the metacarpal heads.' },
        { title: 'Wet and apply', text: 'Wet for 4 seconds in tepid water. The slab runs down the back of the arm from mid-humerus and ends on the ulnar side of the hand. Realign the limb gently if needed.' },
        { title: 'Bandage', text: 'Crepe bandage, firm but not constricting. Support the arm in a collar-and-cuff.' },
        { title: 'Safety checks', text: 'No skin touching plaster. Pad the medial arm and chest wall. Pulse, capillary refill, sensation. A change implies entrapment or a tight cast.' },
        { title: 'X-ray', text: 'Repeat radiographs are mandatory.' }
      ] }
    ],
    refs: ['mcrae4-ch4']
  },
  {
    id: 'wrist-backslab', name: 'Wrist (Colles) backslab', what: 'Dorsal plaster shell from the metacarpal heads to below the elbow',
    materials: ['8–10 cm plaster slab, 6–8 layers (McRae also lists 8 layers)', 'Stockinette', 'Soft wool roll', '8 cm bandage', 'Tepid water'],
    how: [
      { t: 'figure', src: 'figures/mcrae-4-11-wrist-backslab.webp', caption: 'Wrist backslab: stockinette, two layers of wool, wet the slab, lay it dorsoradially, then bandage.', credit: MCRAE('4.11', '69') },
      { t: 'steps', items: [
        { title: 'Prepare', text: 'Remove rings. Everything to hand: plaster sets within minutes of wetting.' },
        { title: 'Cut the slab', text: 'About 10 cm wide. From the metacarpal heads to three fingers’ breadth short of the elbow crease. Cut a V for the thumb and round the edges.' },
        { title: 'Stockinette', text: 'Elbow to fingertips with spare length, hole for the thumb, not tight.' },
        { title: 'Wool', text: 'Two layers, each turn covering half the last. Extra turn over the wrist prominences and both ends. A small pad round the base of the thumb, the commonest site of a plaster sore.' },
        { title: 'Wet', text: 'Concertina, 4 seconds in tepid water, squeeze out. Hot water speeds setting and burns.' },
        { title: 'Apply', text: 'Metacarpal heads just clear, V over the thumb base, up the back of the forearm slightly to the radial side. No plaster on bare skin.' },
        { title: 'Bandage', text: 'Fold back stockinette and wool for padded ends. Bandage snugly. Support the slab until it hardens.' },
        { title: 'Check', text: 'Elbow, fingers and thumb move to at least 90°. Colour, capillary refill. Sensation: index fingertip (median), dorsum of index MCP joint (radial), ulnar side of little finger (ulnar).' },
        { title: 'X-ray', text: 'Repeat radiographs are mandatory.' }
      ] },
      { t: 'warn', text: 'No marked wrist flexion (the "cotton loader" position). It is linked to acute carpal tunnel syndrome.' }
    ],
    refs: ['mcrae4-ch4']
  },
  {
    id: 'full-cast', name: 'Full cast (below-elbow or long-leg)', what: 'Plaster or synthetic wound all the way round the limb',
    materials: ['Rolls: 8–10 cm arm, 15 cm leg', 'Stockinette and wool', 'Tepid water', 'Gloves for synthetic'],
    how: [
      { t: 'figure', src: 'figures/mcrae-4-19-three-point.webp', caption: 'Three-point fixation for a dorsally displaced distal radius fracture: a volar fulcrum at the fracture (1) with dorsal pressure proximally (2) and distally (3).', credit: MCRAE('4.19', '75') },
      { t: 'steps', items: [
        { title: 'Pad', text: 'Stockinette and wool as for a backslab, with extra over bony points and both ends.' },
        { title: 'Start on the straight part', text: 'Begin at the straightest part of the limb. Unroll about 20 cm at a time with just enough tension to compress the wool to half its thickness. Make tucks with the thumb for a smooth fit.' },
        { title: 'Build up', text: 'Smooth each layer into the last. Two to three layers over the shaft, four to five to reinforce the wrist.' },
        { title: 'Mould', text: 'Heel of the hand and thenar eminence, never fingertips. Three points need three hands: the assistant uses a flat hand too.' },
        { title: 'Check', text: 'Pulse, capillary refill, sensation, free joints. Check X-ray: wool compressed at the three pressure points.' }
      ] },
      { t: 'warn', text: 'A burning pain under a cast means pressure over a small area. Cut a window or remove it at once.' },
      { t: 'p', text: 'Synthetic material moulds less well and has sharper edges. Where swelling is expected, McRae advises against it. Wear gloves.' }
    ],
    refs: ['mcrae4-ch4']
  },
  {
    id: 'volar-hand-slab', name: 'Volar hand slab', what: 'Palmar plaster slab holding the hand in the position of safety',
    materials: ['8–10 cm plaster slab, 8 layers', 'Soft wool roll or stockinette', '8 cm bandage', 'Tepid water'],
    how: [
      { t: 'figure', src: 'figures/mcrae-13-13-volar-hand-slab.webp', caption: 'Hand volar slab: prepare, wet, add a girder, apply, bandage, appraise.', credit: MCRAE('13.13', '273') },
      { t: 'p', text: 'Position of safety: MCP joints at 90° of flexion, IP joints fully extended, wrist in slight extension. It limits stiffness and contracture.' },
      { t: 'steps', items: [
        { title: 'Cut', text: 'Slab from the tip of the middle finger to the mid-forearm.' },
        { title: 'Wrap before wetting', text: 'Wrap the slab in wool or stockinette first, so plaster never touches skin and moulding and removal are easier.' },
        { title: 'Wet', text: '4 seconds in tepid water, squeeze firmly. The wool keeps the plaster in place.' },
        { title: 'Girder', text: 'Lay the wet slab flat and pinch up a ridge along it. This makes it much stronger.' },
        { title: 'Apply', text: 'On the palm, bend level with the distal palmar crease. MCP joints 90°, fingers straight, thumb free, wrist slightly extended.' },
        { title: 'Bandage', text: 'Fingertips visible.' },
        { title: 'Appraise', text: 'All of each finger supported. Rubbing is common in the first web space: trim or pad. Recheck rotation, capillary refill and sensation.' }
      ] },
      { t: 'p', text: 'An ulnar slab is a narrower strip on the ulnar side for little and ring finger or little metacarpal injuries, leaving index and middle free.' },
      { t: 'warn', text: 'High-elevation arm sling, not a broad arm sling or collar-and-cuff, for hand injuries.' }
    ],
    refs: ['mcrae4-ch13']
  },
  {
    id: 'malleable-splint', name: 'Malleable (Zimmer) splint', what: 'Padded metal strip bent to hold the fingers; leaves the wrist free',
    materials: ['Padded malleable splint', 'Zinc oxide tape'],
    how: [
      { t: 'steps', items: [
        { title: 'Shape', text: 'Size and shape it against the uninjured hand. The right-angled bend lies at the transverse palmar crease. Further distal holds the MCP joints partly extended.' },
        { title: 'Buddy-strap first', text: 'Strap the injured finger to its neighbour before placing them on the splint.' },
        { title: 'Apply', text: 'Splint on the palm, flex the fingers down on to it.' },
        { title: 'Tape', text: 'Two strips round the fingers and two round the hand.' }
      ] }
    ],
    refs: ['mcrae4-ch13']
  },
  {
    id: 'buddy-strapping', name: 'Buddy strapping', what: 'Injured finger taped to its neighbour',
    materials: ['Gauze swab, folded to finger length', 'Zinc oxide tape (not microporous)'],
    how: [
      { t: 'steps', items: [
        { title: 'Pad', text: 'Folded gauze between the injured finger and its neighbour. Not so bulky that it forces the fingers apart.' },
        { title: 'Tape', text: 'Zinc oxide tape above and below the interphalangeal joints, snug but not constricting.' }
      ] },
      { t: 'p', text: 'Suitable for simple stable fractures and IP joint dislocations. Check circulation after taping.' }
    ],
    refs: ['mcrae4-ch13']
  },
  {
    id: 'thumb-slab', name: 'Thumb slab (thumb spica backslab)', what: 'Radial plaster slab from the thumbnail base to mid-forearm',
    materials: ['8–10 cm plaster slab, 8 layers', 'Stockinette and finger stockinette', 'Soft wool roll', '8 cm bandage', 'Tepid water'],
    how: [
      { t: 'figure', src: 'figures/mcrae-13-14-thumb-slab.webp', caption: 'Application of a thumb slab.', credit: MCRAE('13.14', '274') },
      { t: 'steps', items: [
        { title: 'Position', text: 'Hand as if holding a glass, wrist in slight extension.' },
        { title: 'Stockinette', text: 'Finger stockinette over the thumb with a small slit at the base for the first web space. Then stockinette over the wrist as for a wrist backslab with a hole for the thumb.' },
        { title: 'Wool', text: 'Double layer from the mid-forearm to the tip of the thumb.' },
        { title: 'Wet', text: '4 seconds in tepid water, squeeze out.' },
        { title: 'Apply', text: 'From the base of the thumbnail along the radial side of the thumb and wrist, to mid-forearm.' },
        { title: 'Bandage', text: 'Fold back stockinette and wool, damp crepe bandage: firm enough not to slip, not tight.' }
      ] },
      { t: 'p', text: 'Some thumb injuries (gamekeeper’s thumb) are treated definitively in a Brunner cast: palm and thumb to the distal IP joint, wrist free, thumb neutral as if holding a glass.' }
    ],
    refs: ['mcrae4-ch13']
  },
  {
    id: 'below-knee-backslab', name: 'Below-knee backslab', what: 'Posterior plaster shell with a side stirrup, metatarsal heads to below the knee',
    materials: ['15 cm plaster slab, 8 layers', '10 cm slab, 4 layers (stirrup, twice the length of the backslab)', 'Stockinette, wool', '12 cm bandage', 'Tepid water'],
    how: [
      { t: 'figure', src: 'figures/mcrae-4-15-below-knee-backslab.webp', caption: 'Below-knee backslab with a stirrup. Rest the sole against your abdomen and push gently so the knee bends and the ankle sets in neutral.', credit: MCRAE('4.15', '71') },
      { t: 'steps', items: [
        { title: 'Measure', text: 'On the uninjured leg: metatarsal heads to just above the widest part of the calf. Stirrup twice that length.' },
        { title: 'Stockinette', text: 'Toes to patella, generous because it shortens as it stretches.' },
        { title: 'Wool', text: 'Two turns, more over the malleoli, fibular head, and the top and bottom of the slab.' },
        { title: 'Backslab', text: 'Wet, then apply from the metatarsal heads to the top of the calf. The assistant supports behind the knee and holds the great toe.' },
        { title: 'Stirrup', text: 'Quickly down the inside of the leg, under the heel and up the outside.' },
        { title: 'Bandage', text: 'Fold back padding so no plaster touches skin. Bandage, covering the folded ends.' },
        { title: 'Neutral ankle', text: 'Rest the sole against your abdomen and push gently, supporting both sides of the leg. The knee bends and the ankle sets plantigrade. Mould to hold any reduction.' },
        { title: 'Check', text: 'All toes visible. Capillary refill. Sensation: dorsum (superficial peroneal), first web space (deep peroneal), sole (tibial). Check X-ray.' }
      ] },
      { t: 'warn', text: 'Applied with the knee straight, the gastrocnemius pulls the foot into equinus. A plantigrade ankle is essential: it shows the ankle is reduced and gives readable X-rays.' }
    ],
    refs: ['mcrae4-ch4']
  },
  {
    id: 'above-knee-backslab', name: 'Above-knee backslab', what: 'Posterior plaster shell with a stirrup, up to three-quarters of the thigh',
    materials: ['15 cm plaster slab, 8 layers', '10 cm slab, 4 layers (stirrup)', 'Stockinette, wool', 'Bandage', 'Tepid water'],
    how: [
      { t: 'figure', src: 'figures/mcrae-4-17-z-shape.webp', caption: 'Above-knee slab: straight at the knee, the leg can still rotate (top). Knee at 30° with the ankle neutral, the Z-shape stops rotation of the tibia (bottom).', credit: MCRAE('4.17', '73') },
      { t: 'steps', items: [
        { title: 'Two assistants', text: 'One for the foot and fracture, one for the thigh. Align the patella with the first web space for rotation.' },
        { title: 'Length', text: 'Metatarsal heads to three-quarters of the way up the thigh, plus a stirrup.' },
        { title: 'Position', text: 'Knee at 30° of flexion, ankle neutral.' },
        { title: 'Pad and apply', text: 'As for a below-knee backslab. Pad the fibular head and malleoli.' },
        { title: 'Elevate', text: 'Pillows under the leg, one behind the knee.' }
      ] },
      { t: 'warn', text: 'Common errors: rough plaster left exposed behind the thigh, and metatarsal heads left unsupported.' }
    ],
    refs: ['mcrae4-ch4']
  },
  {
    id: 'knee-extension-splint', name: 'Knee extension splint / hinged brace', what: 'Removable splint or hinged brace keeping the knee straight or limiting its range',
    how: [
      { t: 'p', text: 'McRae uses a removable extension knee splint for a minimally displaced tibial plateau fracture and for a patellar fracture (with crutches), and a hinged knee brace for non-operative patellar fractures. The book does not give fitting steps, because they depend on the product.' },
      { t: 'steps', items: [
        { title: 'Choose the type', text: 'Extension splint: straight knee, removable. Hinged brace: range set by the hinge stops.' },
        { title: 'Fit', text: 'Follow the manufacturer’s sizing and fitting instructions. Check that the straps do not compress the popliteal fossa or the fibular head.' },
        { title: 'Teach', text: 'When it may come off, how to put it back, and crutch use.' }
      ] }
    ],
    refs: ['mcrae4-ch19', 'mcrae4-ch20']
  },
  {
    id: 'functional-brace', name: 'Functional (Sarmiento) humeral brace', what: 'Removable two-piece brace compressing the soft tissues round the humerus',
    how: [
      { t: 'p', text: 'McRae: preferred for most humeral shaft fractures. It was traditionally applied after two weeks in a U-slab or hanging cast, but can be fitted at presentation. It can be taken off for washing and the tightness adjusted as swelling subsides.' },
      { t: 'steps', items: [
        { title: 'When', text: 'At about 2 weeks after the U-slab, or at presentation if the arm is not too swollen.' },
        { title: 'Fit', text: 'Follow the product instructions for size and strap tension. Check the axilla and elbow for pressure.' },
        { title: 'Adjust', text: 'Re-tighten as swelling falls. Check neurovascular status and repeat X-rays after fitting.' },
        { title: 'Teach', text: 'Hand and wrist movement; pendular shoulder exercises from week 2.' }
      ] }
    ],
    refs: ['mcrae4-ch9']
  },
  {
    id: 'thomas-splint', name: 'Thomas splint with traction', what: 'Ring splint with traction for femoral shaft fractures',
    how: [
      { t: 'p', text: 'Traction and the Thomas splint are covered step by step, with figures, in the traction guide: padding the splint, applying skin traction, weights, and daily checks.' },
      { t: 'link', to: '/topic/traction-thomas-splint', label: 'Traction & Thomas Splint guide', sub: 'Skin traction, proximal tibial pin, application, aftercare' }
    ],
    refs: ['mcrae4-ch18', 'apley10-ch23']
  }
];

export const DEVICE_MAP: Record<string, Device> = Object.fromEntries(DEVICES.map((d) => [d.id, d]));

export const INJURIES: Injury[] = [
  // ---------------- Adult upper limb ----------------
  {
    id: 'clavicle-midshaft', name: 'Clavicle fracture, midshaft', age: 'adult', region: 'upper', area: 'Shoulder and arm',
    sub: 'Undisplaced or non-operative', use: ['broad-arm-sling'],
    position: 'Elbow at 90°, arm supported from elbow to wrist. No figure-of-eight bandage.',
    duration: 'Sling for comfort 1–3 weeks, then move as pain allows. Average union 6–8 weeks.',
    watch: ['Skin tenting over a sharp fragment, or an open wound.', 'Neurovascular status of the arm.', 'Shortening over 2 cm or a displaced lateral fracture: discuss fixation.'],
    review: ['Fracture clinic. McRae: X-ray at 8 weeks; discharge to physiotherapy if united clinically and on X-ray.'],
    topic: 'clavicle-fracture', refs: ['aaos-clavicle-2023', 'apley10-ch24-shaft', 'mcrae4-ch4']
  },
  {
    id: 'proximal-humerus', name: 'Proximal humerus fracture', age: 'adult', region: 'upper', area: 'Shoulder and arm',
    sub: 'Non-operative', use: ['collar-and-cuff'],
    position: 'Wrist supported in the cuff so the weight of the arm gives gentle traction. A shirt is worn over the arm for the first few weeks.',
    duration: 'No cast helps. Pendular exercises from the start; remove the wrist from the cuff several times a day. Average union about 8 weeks.',
    watch: ['Deep bruising tracking to the elbow is normal; warn the patient.', 'Skin puckering over the deltoid, or marked anterior swelling (possible vascular injury).', 'Neurovascular status before and after.'],
    review: ['Fracture clinic at 1 week (X-ray), 6 weeks (start active exercises once the tuberosities have united), 12 weeks.'],
    refs: ['mcrae4-ch9'],
    flags: ['McRae gives the collar-and-cuff plan; a sling is also used locally. Check which your unit prefers.']
  },
  {
    id: 'humeral-shaft', name: 'Humeral shaft fracture', age: 'adult', region: 'upper', area: 'Shoulder and arm',
    sub: 'Non-operative', use: ['u-slab', 'functional-brace'],
    alt: [{ device: 'collar-and-cuff', when: 'To support the arm in a U-slab or brace; a hanging cast is now rarely used.' }],
    position: 'Elbow at 90°, arm supported in a collar-and-cuff over the U-slab.',
    duration: 'U-slab for about 2 weeks, then a functional brace (or fit the brace at presentation). Average union 9 weeks; unrestricted movement at about 12 weeks.',
    watch: ['Test the radial nerve (wrist and finger extension, first web sensation) before and after splinting and write it down.', 'Plaster complications: a U-slab is heavy and awkward. Pad the inner arm and chest wall.', 'Acceptable alignment: up to 30° angulation and 3 cm shortening; beyond that or segmental, open, multiple trauma: consider surgery.'],
    review: ['Fracture clinic within a week. Week 2: neurovascular check, X-ray, change to a functional brace. Week 8: X-ray, start physiotherapy.'],
    topic: 'humeral-shaft-fracture', refs: ['mcrae4-ch9', 'mcrae4-ch4']
  },
  {
    id: 'elbow-dislocation', name: 'Elbow dislocation, simple (reduced)', age: 'adult', region: 'upper', area: 'Elbow and forearm',
    sub: 'Congruent joint, no fracture', use: ['above-elbow-backslab'],
    position: 'Elbow at 90°, forearm in mid-rotation (thumb up).',
    duration: 'Backslab 1–2 weeks, then early active movement without resistance. Discharge to physiotherapy at about 6 weeks if stable.',
    watch: ['Neurovascular status before and after reduction.', 'The joint must stay congruent on the check X-ray and at the 1-week film.', 'A fracture with the dislocation (radial head, coronoid) or redisplacement usually needs surgery.'],
    review: ['Week 1: neurovascular status, X-ray. Week 2: remove the backslab, check range and stability. Week 6: review.'],
    refs: ['mcrae4-ch10', 'mcrae4-ch4']
  },
  {
    id: 'radial-head-mason1', name: 'Radial head or neck fracture, Mason I', age: 'adult', region: 'upper', area: 'Elbow and forearm',
    sub: 'Undisplaced, stable', use: [],
    position: 'No rigid splint. Move the arm freely within the limits of comfort.',
    duration: 'Early movement to prevent stiffness. Warn that the last 5–10° of extension may not return.',
    watch: ['Examine the wrist: tenderness at the distal radio-ulnar joint suggests an Essex–Lopresti injury (needs surgery).', 'Check the ulna shaft (Monteggia) and for any sense that the elbow dislocated (terrible triad).', 'An occult fracture shows only as a positive sail sign on the lateral view.'],
    review: ['Mason I with no other injury can be discharged from the Emergency Department with advice. Mason II and III go to the trauma clinic.'],
    refs: ['mcrae4-ch10'],
    flags: ['McRae does not say whether a sling is used for comfort in Mason I. Check local practice before adding one.']
  },
  {
    id: 'forearm-both-bone-adult', name: 'Forearm fracture, both bones (adult)', age: 'adult', region: 'upper', area: 'Elbow and forearm',
    sub: 'Temporary splint before surgery', use: ['above-elbow-backslab'],
    position: 'Elbow at 90°, forearm in mid-rotation (thumb up).',
    duration: 'Temporary until fixation. Adults with displaced both-bone fractures are usually plated; after plating, AO describes a bulky padded splint for 10–14 days and no circular cast.',
    watch: ['Compartment syndrome: forearm pain out of proportion, pain on passive finger stretch.', 'Neurovascular status; open wounds.', 'Pad the elbow and wrist prominences.'],
    review: ['Refer for fixation. See the forearm topic for Monteggia and Galeazzi patterns.'],
    topic: 'forearm-shaft-fracture', refs: ['mcrae4-ch4', 'apley10-ch25-forearm'],
    flags: ['Table 4.1 lists the above-elbow backslab for forearm fractures; the adult duration comes from the existing forearm topic (AO plating protocol).']
  },
  {
    id: 'distal-radius-adult', name: 'Distal radius fracture (Colles type)', age: 'adult', region: 'upper', area: 'Wrist and hand',
    sub: 'Reduced or undisplaced', use: ['wrist-backslab'],
    alt: [{ device: 'full-cast', when: 'After about 2 weeks if the position is stable, or for an undisplaced fracture once swelling allows.' }],
    position: 'Wrist in neutral flexion with a three-point mould. Not forced palmar flexion. Fingers, thumb and elbow free.',
    duration: 'Average union 6 weeks. BOAST: consider removing the cast and mobilising at 4 weeks.',
    watch: ['Median nerve: acute carpal tunnel after manipulation or in marked flexion.', 'Fingers and thumb must move freely; start finger exercises at once.', 'Unstable pattern: repeat X-ray at 1–2 weeks.'],
    review: ['Not manipulated: light cast, review at 6 weeks. Manipulated: reinforce the backslab, review at 2 weeks and convert to a full cast, X-ray each time. Unsatisfactory position: consider surgery.'],
    topic: 'distal-radius-fracture', refs: ['boast-drf-2017', 'mcrae4-ch12', 'mcrae4-ch4']
  },
  {
    id: 'scaphoid', name: 'Scaphoid fracture, undisplaced waist (or suspected)', age: 'adult', region: 'upper', area: 'Wrist and hand',
    sub: 'Snuffbox tenderness', use: ['wrist-backslab', 'full-cast'],
    position: 'Forearm cast from the upper forearm to just short of the MCP joints, thumb not included (Apley).',
    duration: 'Waist 6–8 weeks; tubercle 4–6 weeks. About 90% of undisplaced waist fractures heal. Review of a waist fracture at 8 weeks, distal pole at 6.',
    watch: ['Missed fracture: with snuffbox tenderness and a normal X-ray, follow NICE NG38 (MRI first-line) or immobilise and repeat X-ray at 2 weeks.', 'Delayed union or non-union: still tender or a visible line at 6–8 weeks means 4 more weeks in cast.', 'Displaced fractures need reduction and a compression screw.'],
    review: ['McRae: full cast at week 1 with repeat scaphoid series; reassess suspected fractures at 2 weeks.'],
    topic: 'scaphoid-fracture', refs: ['apley10-ch26-scaphoid', 'nice-ng38', 'mcrae4-ch12', 'mcrae4-ch4'],
    flags: ['Wrist position and thumb inclusion: McRae shows a Colles cast and does not say, Apley excludes the thumb. Confirm local practice.']
  },
  {
    id: 'metacarpal-neck', name: 'Metacarpal neck fracture (boxer’s fracture)', age: 'adult', region: 'upper', area: 'Wrist and hand',
    sub: 'Little or ring finger', use: ['buddy-strapping', 'elevation-sling'],
    alt: [{ device: 'malleable-splint', when: 'After a reduction (metacarpal block): malleable splint or volar slab in the position of safety, 3 weeks.' }, { device: 'volar-hand-slab', when: 'As above, or if the patient is very uncomfortable.' }],
    position: 'Acceptable angulation: up to 20° in index and middle, up to 45° in ring and little. Early mobilisation with buddy strapping if no reduction was needed.',
    duration: 'Review at 1 week. If a reduction was needed, immobilise for 3 weeks then mobilise.',
    watch: ['Rotation: when the fingers are flexed each should point towards the scaphoid.', 'Angulation beyond the limits or rotation: orthopaedic review.'],
    review: ['Fracture clinic at 1 week.'],
    refs: ['mcrae4-ch13'],
    flags: ['Position of safety (MCP 90°, IP extended, wrist slightly extended) is from McRae; confirm local splint preference.']
  },
  {
    id: 'metacarpal-shaft', name: 'Metacarpal shaft fracture', age: 'adult', region: 'upper', area: 'Wrist and hand',
    sub: 'Transverse or spiral', use: ['buddy-strapping', 'elevation-sling'],
    alt: [{ device: 'volar-hand-slab', when: 'If the patient is very uncomfortable, or after a reduction.' }],
    position: 'Up to 20° dorsal angulation is acceptable (more in ring and little fingers and in non-manual workers). Mobilise as pain allows.',
    duration: 'No formal immobilisation if within limits. Fractures needing closed reduction are rested in a cast for 3 weeks.',
    watch: ['Spiral fractures: more liable to shorten and rotate. Index and little metacarpals rotate most.', 'Rotational deformity or a fist that will not close: reduction and fixation.', 'Residual angulation over 20°: orthopaedic review.'],
    review: ['Fracture clinic referral.'],
    refs: ['mcrae4-ch13']
  },
  {
    id: 'thumb-base', name: 'Thumb metacarpal base (Bennett’s), minimally displaced', age: 'adult', region: 'upper', area: 'Wrist and hand',
    sub: 'Also thumb MCP joint injury', use: ['thumb-slab', 'elevation-sling'],
    position: 'Thumb slab in the Emergency Department; Bennett’s cast or removable splint with thumb extension for definitive treatment.',
    duration: 'Minimally displaced: 6 weeks in a Bennett’s cast or removable splint. After K-wire fixation the thumb is immobilised for 3 weeks, then the wires are removed.',
    watch: ['Displaced Bennett’s or Rolando fractures are very hard to hold in a cast: refer for K-wires.', 'Marked displacement: orthopaedic service.'],
    review: ['Fracture clinic follow-up.'],
    refs: ['mcrae4-ch13', 'mcrae4-ch4'],
    flags: ['McRae names a Bennett’s cast but gives no application steps. The thumb slab is the Emergency Department splint.']
  },
  {
    id: 'phalanx', name: 'Finger phalanx fracture, undisplaced (proximal or middle)', age: 'adult', region: 'upper', area: 'Wrist and hand',
    sub: 'Shaft, extra-articular', use: ['buddy-strapping'],
    position: 'Buddy strapping to the neighbouring finger.',
    duration: 'Buddy strapping for 3 weeks, then early mobilisation.',
    watch: ['Rotational displacement or persistent angulation needs reduction and fixation.', 'Open fracture, joint involvement or a mallet or flexor injury: other pathways.'],
    review: ['Fracture clinic if there is any doubt.'],
    refs: ['mcrae4-ch13']
  },
  // ---------------- Adult lower limb ----------------
  {
    id: 'femoral-shaft', name: 'Femoral shaft fracture', age: 'adult', region: 'lower', area: 'Thigh and knee',
    sub: 'Before fixation', use: ['thomas-splint'],
    position: 'Limb splinted in traction before moving the patient (Apley). Pre-hospital: traction splint, or the other leg as a splint (NICE NG38).',
    duration: 'Temporary bridge to a reamed locked nail. Traction cannot hold a fracture still.',
    watch: ['Over a litre of blood can be lost into the thigh: resuscitate.', 'Look for a hip fracture on the same side.', 'Check the foot does not roll out (peroneal nerve) and skin, heel, groin and pin sites daily.'],
    review: ['Fixation per the femoral shaft topic.'],
    topic: 'femoral-shaft-fracture', refs: ['apley10-ch30-shaft', 'nice-ng38', 'mcrae4-ch18']
  },
  {
    id: 'patella-undisplaced', name: 'Patella fracture, undisplaced', age: 'adult', region: 'lower', area: 'Thigh and knee',
    sub: 'Extensor mechanism intact', use: ['knee-extension-splint'],
    position: 'Knee splinted in extension, weight-bearing with crutches.',
    duration: 'McRae: managed non-operatively in a hinged knee brace, fully weight-bearing, for 6 weeks. Review at 6 weeks; average union 6 weeks.',
    watch: ['Test straight-leg raise: failure means the extensor mechanism is disrupted and the fracture is not suitable for a brace.', 'Displacement or step-off at the joint: surgery.'],
    review: ['Fracture clinic. Week 6: X-ray, tenderness, range of movement.'],
    refs: ['mcrae4-ch19'],
    flags: ['McRae gives the splint and brace but not their fitting steps or the exact straight-leg-raise test; the extensor mechanism test is general teaching.']
  },
  {
    id: 'tibial-plateau', name: 'Tibial plateau fracture', age: 'adult', region: 'lower', area: 'Thigh and knee',
    sub: 'Before decision on surgery', use: ['above-knee-backslab'],
    alt: [{ device: 'knee-extension-splint', when: 'Minimally displaced fractures: a removable extension knee splint is often enough.' }],
    position: 'Gently realign a deformed limb before X-ray. Knee at 30°, ankle neutral if an above-knee slab is used.',
    duration: 'Non-weight-bearing. Most plateau fractures are displaced and operative; a few can be managed in a knee brace without weight-bearing.',
    watch: ['Compartment syndrome and vascular injury (high-energy patterns).', 'Reassess the neurovascular supply after any manoeuvre.'],
    review: ['Inpatient referral or fracture clinic by pattern (Schatzker).'],
    refs: ['mcrae4-ch20', 'mcrae4-ch4']
  },
  {
    id: 'tibial-shaft', name: 'Tibial shaft fracture, closed undisplaced', age: 'adult', region: 'lower', area: 'Leg and ankle',
    sub: 'Low-energy, neurovascularly intact', use: ['above-knee-backslab', 'full-cast'],
    position: 'Long-leg cast, knee slightly flexed, ankle at 90°. Alignment near-perfect, rotation perfect.',
    duration: 'Above-knee cast 4–6 weeks until callus, then a patellar tendon-bearing cast for about 6 weeks, then a below-knee cast for 4 weeks. Weight-bearing is allowed in the PTB and below-knee casts. Union about 16 weeks.',
    watch: ['Compartment syndrome: pain out of proportion, pain on passive toe stretch. Split the cast at once if suspected.', 'Fracture drifting: X-ray at 2 weeks; wedge small angulation.', 'Open or displaced fractures: nailing (see the tibial shaft topic).'],
    review: ['McRae: minimally displaced fractures (under 10° deformity in any plane, under 10 mm shortening) can be considered for cast. Check clinically and on X-ray throughout.'],
    topic: 'tibial-shaft-fracture', refs: ['mcrae4-ch20', 'mcrae4-ch4', 'apley10-ch31-tibia'],
    flags: ['Apley changes to a below-knee or Sarmiento cast at 4–6 weeks; McRae uses PTB then below-knee. Both are in the app.']
  },
  {
    id: 'ankle-stable', name: 'Ankle fracture, stable (e.g. isolated Weber B, congruent mortise)', age: 'adult', region: 'lower', area: 'Leg and ankle',
    sub: 'Non-operative', use: ['below-knee-backslab'],
    alt: [{ device: 'full-cast', when: 'Below-knee cast in neutral once swelling has settled.' }],
    position: 'Ankle plantigrade (neutral). Weight-bearing as tolerated for a stable fracture (BOAST).',
    duration: 'About 6 weeks in a cast or boot; a stable fracture can come out sooner. Wound check at about 2 weeks. (Common practice.)',
    watch: ['A deformed or dislocated ankle: reduce and splint at once, then recheck pulses and sensation.', 'Unstable mortise: not a cast pathway, plan fixation.', 'Diabetic or neuropathic feet: frequent skin checks.'],
    review: ['Stable fractures may not need fracture clinic follow-up (BOAST).'],
    topic: 'ankle-fracture', refs: ['boast-ankle-2016', 'mcrae4-ch4']
  },
  {
    id: 'foot-injury', name: 'Foot injury (metatarsal and other undisplaced foot fractures)', age: 'adult', region: 'lower', area: 'Leg and ankle',
    sub: 'Initial splint only', use: ['below-knee-backslab'],
    position: 'Ankle plantigrade.',
    duration: 'Initial splint, then review by pattern. McRae lists the below-knee backslab for foot injuries; it does not give durations in the section used here.',
    watch: ['Swelling: elevate with the foot above the heart.'],
    review: ['Fracture clinic or discharge per pattern.'],
    refs: ['mcrae4-ch4'],
    flags: ['Foot injuries are only listed in McRae Table 4.1. A fuller foot module (metatarsal, Jones, Lisfranc, calcaneus) is still to be built from Apley ch. 32.']
  },
  // ---------------- Children upper limb ----------------
  {
    id: 'supracondylar-i', name: 'Supracondylar humerus fracture, Gartland I', age: 'child', region: 'upper', area: 'Elbow and forearm',
    sub: 'Undisplaced', use: ['above-elbow-backslab'],
    position: 'Elbow at 90°, neutral rotation, with a sling. Splint a suspected fracture at about 30° of flexion before X-ray.',
    duration: 'Above-elbow padded cast or splint for 3 weeks. X-ray at about 1 week (5–7 days) to look for displacement.',
    watch: ['Check pulse, capillary refill and hand nerve function before and after splinting and write it down; repeat during the first 24 hours.', 'Gartland II and III: reduction under anaesthesia, not a slab.'],
    review: ['X-ray at 1 week; 3 weeks total.'],
    topic: 'supracondylar-humerus-child', refs: ['aaos-pshf-2011', 'boast-supracondylar-2020', 'mcrae4-ch4'],
    flags: ['Elbow flexion angle in the slab differs between sources (90° for type I here, about 30° for the pre-X-ray splint). Check the supracondylar topic.']
  },
  {
    id: 'torus-radius', name: 'Torus (buckle) fracture of the distal radius', age: 'child', region: 'upper', area: 'Wrist and hand',
    sub: 'Stable, single cortex', use: [],
    position: 'NICE NG38: no rigid cast. A splint is used for comfort (Apley).',
    duration: 'Discharge after the first assessment with advice; further review is not usually needed (NICE). Apley suggests removing the splint at 3–4 weeks.',
    watch: ['Confirm it is a torus: a greenstick or complete fracture needs a cast.'],
    review: ['Both NICE and Apley are shown in the paediatric forearm topic.'],
    topic: 'paeds-forearm-fracture', refs: ['nice-ng38', 'apley10-child-wrist'],
    flags: ['NICE says no rigid cast but not which splint. Product, length of wear and removal advice follow local practice.']
  },
  {
    id: 'paeds-forearm-cast', name: 'Greenstick or complete forearm fracture (child)', age: 'child', region: 'upper', area: 'Wrist and hand',
    sub: 'After reduction', use: ['full-cast'],
    alt: [{ device: 'above-elbow-backslab', when: 'First slab before the definitive cast.' }],
    position: 'Three-point moulded, full-length cast. Greenstick: wrist and forearm neutral. Complete distal radius: forearm supinated. Both bones: elbow 90°, supinated above pronator teres, neutral below.',
    duration: 'Greenstick: 6 weeks, X-ray at 1 week. Complete distal radius: 6 weeks, X-ray at 2 weeks. Both-bone shaft: 6–8 weeks, X-ray at 1 week. Physeal distal radius: 4 weeks.',
    watch: ['Greenstick fractures redisplace in the cast in about 10%: re-X-ray at 1 week.', 'Compartment syndrome: gentle reduction, split the cast, elevate.', 'Avoid contact sport for a few weeks after the cast.'],
    review: ['Follow the schedule in the paediatric forearm topic.'],
    topic: 'paeds-forearm-fracture', refs: ['apley10-child-wrist', 'nice-ng38', 'mcrae4-ch4']
  }
];

export const INJURY_MAP: Record<string, Injury> = Object.fromEntries(INJURIES.map((i) => [i.id, i]));

export const injuriesFor = (age: Age, region: Region) => INJURIES.filter((i) => i.age === age && i.region === region);
