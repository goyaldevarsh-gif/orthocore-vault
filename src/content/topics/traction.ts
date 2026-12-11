import type { Topic } from '../types';

const MCRAE = (fig: string, page: string) => `Courtesy: White TO, Mackenzie SP. McRae’s Orthopaedic Trauma and Emergency Fracture Management, 4th ed. (Elsevier, 2024), Figure ${fig}, p. ${page}.`;

export const traction: Topic = {
  id: 'traction-thomas-splint',
  title: 'Traction & Thomas Splint',
  format: 'guide',
  area: 'trauma',
  category: 'essentials',
  region: 'Traction',
  crumb: 'Trauma / Practical Essentials / Traction',
  summary: 'Skin and skeletal traction, the proximal tibial pin, applying a Thomas splint, and caring for a patient in traction',
  aliases: ['skin traction', 'skeletal traction', 'Buck traction', 'Bucks', 'Thomas splint', 'tibial pin', 'Steinmann pin', 'Denham pin', 'Hamilton Russell', 'balanced traction', 'fixed traction', 'gallows traction', 'Bryant traction', 'femur fracture traction'],
  status: 'full',
  review: { status: 'draft' },
  verify: [
    'Priority-body re-check (AAOS, AO, OTA, BOA, ESSKA, IOA, ISAKOS, AOFAS): Practical guide; no body guideline with grades was found for traction technique.',
    'Traction weights and pin sites follow Apley ch. 23 and McRae ch. 18; confirm against local protocol.'
  ],
  updated: '2026-12-10',
  badges: ['Practical guide', 'Step by step'],
  quickCard: {
    look: [
      "Traction pulls a long bone straight and out to length; it cannot hold a fracture still. Main uses: femoral shaft fractures awaiting fixation, children’s femoral fractures, hip dislocation after reduction awaiting surgery.",
      "Every check: weights hang free, pulses, capillary refill, sensation and toe movement; skin at the ring, tapes, fibular neck and heel; pin sites clean and dry."
    ],
    act: [
      "Skin traction: tapes on both sides, spreader bar about 10 cm beyond the heel, pad the malleoli; short term only. Skeletal traction for more than a few days or heavier weights.",
      "Tibial pin: 2 cm posterior to the tibial tuberosity, lateral side, drive lateral to medial; keep the supporting hand away from the exit.",
      "Thomas splint: size to the uninjured thigh plus 5 cm, seat the ring at the ischial tuberosity, medial cord under and lateral cord over the bar."
    ],
    flags: [
      "Foot drop and numb first web space: common peroneal nerve; do not let the limb roll into external rotation.",
      "Never use gallows traction over 12 kg body weight; do not use skin traction on broken skin."
    ],
    numbers: [
      "Skin traction maximum 4–5 kg; adult femur skeletal 8–10 kg; Thomas splint on the ward about 3 kg; infant gallows no more than 2 kg."
    ]
  },
  keyPoints: [
    'Today traction is mostly a bridge to fixation: it eases pain and bleeding and holds length, but cannot hold a fracture still.',
    'Skin traction takes no more than 4–5 kg. Heavier pull, or traction for more than a few days, needs a skeletal pin.',
    'Proximal tibial pin: 2 cm behind the tibial tuberosity, from lateral to medial.',
    'Thomas splint ring sits on the ischial tuberosity. Add about 3 kg to the end of the splint or perineal sores develop quickly.',
    'Check daily: the weights hang free, the foot does not roll out (peroneal nerve), and the skin, heel, groin and pin sites are healthy.'
  ],
  refs: ['mcrae4-ch18', 'apley10-ch23', 'apley10-ch30'],
  sections: [
    {
      kind: 'guide', id: 'why', title: 'What traction does',
      quick: [
        { t: 'p', text: 'A longitudinal pull counters the strong quadriceps and hamstrings that shorten a femoral fracture. Restoring length reduces pain and bleeding, protects the skin, and straightens kinks in the femoral artery. Anatomical reduction is not the aim.', always: true },
        { t: 'list', items: [
          'Main uses now: temporary splintage of femoral shaft fractures awaiting fixation, a dislocated hip after reduction while awaiting surgery, children’s femoral fractures, and settings where fixation is not available.',
          'Traction cannot hold a fracture still. It pulls a long bone straight and out to length while the patient moves the joints.'
        ] },
        { t: 'figure', src: 'figures/apley-23-13-methods-of-traction.webp', caption: 'Methods of traction: (a) by gravity; skin traction (b) fixed, (c) balanced, (d) Russell; (e) skeletal traction with a splint and a knee-flexion piece.', credit: 'Courtesy: Apley & Solomon’s System of Orthopaedics and Trauma, 10th ed. (CRC Press, 2018), Figure 23.13, p. 721.' }
      ],
      refs: ['mcrae4-ch18', 'apley10-ch23', 'apley10-ch30']
    },
    {
      kind: 'guide', id: 'types', title: 'Types at a glance',
      quick: [
        { t: 'table', head: ['Type', 'How it works', 'Use and limits'], rows: [
          ['Gravity', 'Weight of the arm in a wrist sling', 'Humeral shaft, often with a U-slab or brace'],
          ['Skin traction', 'Tapes stuck to the skin either side of the limb', 'ED or ward, no anaesthetic. Maximum 4–5 kg. Short term only.'],
          ['Skeletal traction', 'Pin through bone: proximal tibia (usual), distal femur or calcaneum', 'Traction for more than a few days, heavier weights, or skin compromised. Adult femur: 8–10 kg.'],
          ['Fixed', 'Pull against the splint ring at the ischium (Thomas splint)', 'Transport and temporary hold. Groin sores if left on ring pressure alone.'],
          ['Balanced', 'Weights over pulleys with the bed tilted, body weight as counter-traction', 'Longer periods; allows knee movement with a flexion piece']
        ], always: true }
      ],
      refs: ['mcrae4-ch18', 'apley10-ch23', 'apley10-ch30']
    },
    {
      kind: 'guide', id: 'skin-traction', title: 'Applying skin traction',
      quick: [
        { t: 'figure', src: 'figures/mcrae-18-6-skin-traction.webp', caption: 'Skin traction: (A) tapes on the medial and lateral sides of the limb, (B) crepe bandage, (C) completed.', credit: MCRAE('18.6', '393') },
        { t: 'steps', items: [
          { title: 'Analgesia', text: 'Give adequate analgesia (a femoral nerve or fascia iliaca block helps). Shave the skin if needed.' },
          { title: 'Spreader', text: 'Position the spreader bar about 10 cm beyond the heel with the cords towards the end of the bed.' },
          { title: 'Tapes', text: 'Apply the tapes along the medial and lateral sides, as far up the limb as possible to spread the shear. Pad the malleoli.' },
          { title: 'Bandage and weight', text: 'Secure with a crepe bandage. Hang the weight, usually with a Thomas splint for extra support.' }
        ], always: true },
        { t: 'warn', text: 'Skin traction relies on friction on the skin. Do not use it over broken skin, and do not exceed 4–5 kg. Ankle-strap devices from pre-hospital care must be changed to skin or skeletal traction if the delay will be more than a few hours, or the skin under the strap will necrose.' }
      ],
      refs: ['mcrae4-ch18', 'apley10-ch23']
    },
    {
      kind: 'guide', id: 'tibial-pin', title: 'Proximal tibial traction pin',
      quick: [
        { t: 'figure', src: 'figures/mcrae-18-7-skeletal-traction-pin.webp', caption: 'Skeletal traction through the proximal tibia: (1) entry point, (2) local anaesthetic laterally, (3) stab incision, (4) pin through the lateral cortex, (5) anaesthetic medially, (6) pin out through a stab over the tenting skin, (7) stirrup and weight.', credit: MCRAE('18.7', '393') },
        { t: 'steps', items: [
          { title: 'Asepsis', text: 'Skin preparation, drapes, full aseptic technique.' },
          { title: 'Entry point', text: 'Palpate the proximal tibia and mark a point 2 cm posterior to the tibial tuberosity, on the lateral side.' },
          { title: 'Anaesthetic', text: 'Infiltrate local anaesthetic on the lateral side from skin down to periosteum.' },
          { title: 'Drive the pin', text: 'Small stab incision. Drive the pin on a chuck handle with gentle turning, through the lateral cortex and canal, until it meets the medial cortex.' },
          { title: 'Exit', text: 'Infiltrate the medial side along the expected line, advance through the medial cortex, and make a stab incision over the tenting skin.' },
          { title: 'Finish', text: 'Dress both sites, attach a stirrup or Tulloch Brown loop, and cap the sharp ends.' }
        ], always: true },
        { t: 'warn', text: 'Keep your supporting hand away from the exit point. The pin is sharp and can jump forward as it leaves the bone.', always: true },
        { t: 'pearl', text: 'Going from lateral to medial keeps you in control on the side of the common peroneal nerve. A Denham pin has a threaded middle section that grips soft or osteoporotic bone better than a smooth pin.' }
      ],
      detailed: [
        { t: 'p', text: 'The distal femur and the calcaneum are the alternative sites. Calcaneal traction is used for tibial fractures. Pin sites must be kept clean and checked daily.' }
      ],
      refs: ['mcrae4-ch18', 'apley10-ch23']
    },
    {
      kind: 'guide', id: 'thomas-splint', title: 'Applying a Thomas splint',
      quick: [
        { t: 'steps', items: [
          { title: 'Size', text: 'For a fixed-ring splint, measure the circumference of the uninjured thigh at the groin and add 5 cm for swelling.' },
          { title: 'Slings', text: 'Furnish the splint with slings: tube stockinette, or separate bandage slings pinned to the bars.' },
          { title: 'Seat the ring', text: 'While an assistant pulls in line, slide the splint up the leg until the ring sits against the ischial tuberosity.' },
          { title: 'Tie the cords', text: 'Tie the traction cords to the end of the splint: medial cord under the bar, lateral cord over the bar to resist external rotation. A windlass can add tension.' },
          { title: 'Pad and support', text: 'Pads behind the fracture (to stop posterior sag) and behind the knee (slight flexion). Rest the end of the splint on a pillow to keep pressure off the heel.' },
          { title: 'Recheck', text: 'Pulses, capillary refill, sensation and toe movement, then check X-rays.' }
        ], always: true },
        { t: 'figure', src: 'figures/mcrae-18-9-thomas-splint-application.webp', caption: 'Thomas splint: (A) push the splint up until the ring reaches the ischial tuberosity; (B) the medial cord runs under the bar and the lateral cord over it.', credit: MCRAE('18.9', '394') },
        { t: 'figure', src: 'figures/mcrae-18-10-thomas-splint-padding.webp', caption: 'Pads behind the fracture and the knee; the end of the splint rests on a pillow.', credit: MCRAE('18.10', '395') }
      ],
      refs: ['mcrae4-ch18']
    },
    {
      kind: 'guide', id: 'weights', title: 'Weights and fixed traction',
      quick: [
        { t: 'table', head: ['Situation', 'Weight'], rows: [
          ['Skin traction (maximum)', '4–5 kg'],
          ['Thomas splint on the ward', 'About 3 kg on the end of the splint to take pressure off the ischium and perineum'],
          ['Adult femoral shaft, skeletal traction', '8–10 kg over pulleys at the foot of the bed'],
          ['Infant under 12 kg, gallows traction', 'No more than 2 kg; check the feet often. Never use gallows traction over 12 kg body weight.']
        ], credit: 'Values from McRae 4th ed., ch. 18, and Apley 10th ed., ch. 23 and 30.', always: true },
        { t: 'figure', src: 'figures/mcrae-18-11-fixed-traction.webp', caption: 'Fixed traction with a Thomas splint: ring pressure on the ischium and perineum (a) is relieved by a weight on the end of the splint (b).', credit: MCRAE('18.11', '395') },
        { t: 'pearl', text: 'The weight slowly pulls the patient down the bed until the splint rests on the pulley or the weight touches the floor, and traction is lost. Raise the foot of the bed slightly and check at every round.' }
      ],
      refs: ['mcrae4-ch18', 'apley10-ch23', 'apley10-ch30']
    },
    {
      kind: 'guide', id: 'care', title: 'Looking after a patient in traction',
      quick: [
        { t: 'list', items: [
          'Weights hang free and the cords run on their pulleys.',
          'Pulses, capillary refill, sensation and toe movement are checked and recorded.',
          'The limb does not roll into external rotation, which presses the common peroneal nerve at the fibular neck and can cause foot drop.',
          'Skin is checked at the ring (perineum, back of the upper thigh), around the tapes, at the fibular neck and at the heel.',
          'Pin sites are clean, dry and not loose.',
          'Chest, calves (DVT prophylaxis per protocol), pressure areas and bowels are looked after during bed rest.'
        ], always: true },
        { t: 'table', head: ['Complication', 'Watch for'], rows: [
          ['Circulatory compromise', 'Tight tapes or bandages, especially in children'],
          ['Common peroneal nerve palsy', 'Foot drop, numb first web space; more likely in older patients'],
          ['Pressure sores', 'Groin and iliac crest under the ring, heel, malleoli'],
          ['Pin site infection', 'Redness, discharge, loosening']
        ] }
      ],
      refs: ['mcrae4-ch18', 'apley10-ch23']
    },
    { kind: 'references', quick: [] }
  ]
};
