import type { Topic } from '../types';

const MCRAE = (fig: string, page: string) => `Courtesy: White TO, Mackenzie SP. McRae’s Orthopaedic Trauma and Emergency Fracture Management, 4th ed. (Elsevier, 2024), Figure ${fig}, p. ${page}.`;

export const calcaneusFracture: Topic = {
  id: 'calcaneus-fracture',
  title: 'Calcaneus Fracture',
  area: 'trauma',
  category: 'lower-limb',
  region: 'Ankle & Foot',
  crumb: 'Trauma / Lower Limb / Ankle & Foot',
  summary: 'Fall from a height: measure Böhler and Gissane, use Sanders on CT, protect the heel skin, and choose between boot and surgery',
  aliases: ['heel fracture', 'calcaneal fracture', 'Bohler angle', 'Böhler angle', 'Gissane angle', 'crucial angle', 'Sanders classification', 'Essex-Lopresti', 'tongue type', 'joint depression', 'Harris view', 'double density sign', 'extended lateral approach', 'sinus tarsi approach', 'anterior process fracture', 'subtalar fusion'],
  status: 'full',
  review: { status: 'draft' },
  verify: [
    'No AAOS, AOFAS, OTA, BOA or NICE graded guideline was found for calcaneus fractures; content is McRae 4e (book only).',
    'All content is from one textbook chapter (McRae 4e, chapter 22, pp. 531–548). No AO, BOA or other guideline was opened.',
    'The book says indications for surgery remain somewhat controversial. No trial data are quoted. The surgical indication is shown as the book gives it.',
    'Bohler normal value: the text says more than 20°, the figure shows 20 to 40°. Both are shown.',
    'Sedation, antibiotic and thromboprophylaxis doses are not given.'
  ],
  updated: '2026-12-11',
  badges: ['McRae 4e'],
  quickCard: {
    basis: 'McRae’s Orthopaedic Trauma and Emergency Fracture Management, 4th ed. (2024), chapter 22',
    look: [
      'High-energy fall from a height. Look for other injuries: spine, hip, femur, tibial plateau, pilon. 10% are bilateral.',
      'Check heel skin (open fractures are usually medial burst injuries), plantar bruising, and for foot compartment syndrome.',
      'Lateral view: Böhler normal more than 20° (figure: 20 to 40°). Gissane normal less than 105°. Add a Harris view. CT for any displaced fracture.'
    ],
    act: [
      'No closed reduction. Below-knee backslab. Refer all displaced fractures.',
      'Undisplaced: non-weight-bearing boot and fracture clinic.',
      'Tuberosity avulsion or tongue-type fracture with the skin blanching: urgent surgery.',
      'Otherwise delay surgery 5 to 14 days until skin wrinkles appear. Young, healthy, non-smokers do best with surgery.'
    ],
    flags: [
      'Smoking, diabetes and vascular disease raise complication risk.',
      'Anterior process fractures are missed as ankle sprains.'
    ],
    numbers: [
      'Non-operative: non-weight-bearing until union at 6 to 10 weeks.'
    ]
  },
  keyPoints: [
    'A fall from a height. Always look for spine, hip, leg and pilon injuries.',
    'No closed reduction exists. Splint, elevate and refer.',
    'Skin is the main problem: urgent surgery when it is under pressure, otherwise wait for wrinkles.',
    'Böhler and Gissane angles show flattening. CT and Sanders plan the surgery.',
    'Complications: wound problems, post-traumatic subtalar arthritis, wide heel, peroneal impingement.'
  ],
  refs: ['mcrae4-ch22'],
  sections: [
    {
      kind: 'fundamentals',
      quick: [
        { t: 'list', items: [
          'Usually a fall from a height in a working-age man. An impaction fracture with a lot of soft-tissue injury.',
          'The talus drives down like an axe on the posterior facet. The primary fracture line (of Palmer) splits it into two pieces.',
          'Anteromedial fragment (the constant fragment): sustentaculum, anterior and middle facets and the medial part of the posterior facet. It stays in place under the talus.',
          'Posterolateral fragment: tuberosity and lateral part of the posterior facet. It shortens and moves outward.',
          'A secondary line then forms. Tongue type: the tuberosity splits and the upper piece carries the joint surface. Joint depression: the posterior facet is driven down into the calcaneus.'
        ], always: true },
        { t: 'figure', src: 'figures/mcrae-22-22-palmer.webp', caption: 'Primary fracture line of Palmer, with the anteromedial (constant) and posterolateral fragments.', credit: MCRAE('22.22', '541'), always: true }
      ],
      refs: ['mcrae4-ch22']
    },
    {
      kind: 'evaluation',
      quick: [
        { t: 'pathway', id: 'calcaneus-pathway', label: 'Heel injury: step-by-step', always: true },
        { t: 'list', items: [
          'Do the primary and secondary survey first. Common associated injuries: same-side tibia, femur, hip and spine fractures.',
          'Look at the skin for deformity, swelling and open wounds. Open fractures are usually medial burst injuries.',
          'Bruising of the sole is nearly pathognomonic but not diagnostic.',
          'Excessive pain and swelling of the foot may be foot compartment syndrome.',
          'Ask about diabetes, neuropathy and smoking.'
        ], always: true }
      ],
      refs: ['mcrae4-ch22']
    },
    {
      kind: 'imaging',
      quick: [
        { t: 'list', items: [
          'Lateral calcaneus: check the whole outline, including the anterior process (most often missed).',
          'Böhler’s angle: join the highest points of the anterior process, the posterior facet and the tuberosity. Normal is more than 20°. The book figure shows a range of 20 to 40°.',
          'Gissane’s crucial angle: where the posterior facet meets the anterior process. Normal is less than 105°.',
          'Double density sign: a denser area inside the calcaneus from a depressed posterior facet fragment.',
          'Harris axial view: patient supine, foot dorsiflexed, beam directed toward the head. It shows the medial column, lateral displacement and the posterior facet, and often shows more displacement than the lateral view.',
          'CT: invaluable for all displaced fractures. It is needed for the Sanders classification.'
        ], always: true },
        { t: 'figure', src: 'figures/mcrae-22-9-bohler-gissane.webp', caption: 'Böhler’s angle (top) and the crucial angle of Gissane (bottom) on a lateral hindfoot X-ray, with line drawings.', credit: MCRAE('22.9 and 22.10', '532'), always: true },
        { t: 'figure', src: 'figures/mcrae-22-28-double-density.webp', caption: 'Double density sign: a depressed posterior facet fragment (highlighted in B).', credit: MCRAE('22.28', '545'), always: true },
        { t: 'figure', src: 'figures/mcrae-22-29-calcaneus-views.webp', caption: 'Displaced intra-articular fracture: incongruent posterior facet with abnormal Böhler and Gissane angles (A), Harris view (B), and after fixation (C).', credit: MCRAE('22.29', '545'), always: true }
      ],
      refs: ['mcrae4-ch22']
    },
    {
      kind: 'classification',
      quick: [
        { t: 'table', head: ['Extra-articular (Essex-Lopresti)', 'Note'], rows: [
          ['Anterior process', 'Twisting fall. Often misdiagnosed as an ankle sprain. May involve the calcaneocuboid joint'],
          ['Tuberosity', 'Impaction after a fall. Usually stable'],
          ['Achilles avulsion', 'Osteoporotic bone, like a tongue-type fracture. Heel skin pressure: reduce as an emergency'],
          ['Sustentacular', 'May be mistaken for a medial ankle sprain']
        ], credit: 'McRae 4e, chapter 22, p. 540. Summarised.', always: true },
        { t: 'table', head: ['Sanders (CT, posterior facet)', 'Meaning'], rows: [
          ['I', 'All undisplaced fractures'],
          ['II (A, B, C)', 'Two fragments. One letter: A lateral, B middle, C medial (at the sustentaculum)'],
          ['III (AB, AC, BC)', 'Three fragments. Two letters'],
          ['IV', 'Comminuted']
        ], credit: 'McRae 4e, chapter 22, pp. 541–543 (Sanders).', always: true },
        { t: 'figure', src: 'figures/mcrae-22-24-sanders.webp', caption: 'Sanders classification of calcaneal fractures.', credit: MCRAE('22.24', '543'), always: true },
        { t: 'p', text: 'Sanders has largely replaced Essex-Lopresti for planning surgery. The tongue-type and joint-depression terms of Essex-Lopresti are still used.' },
        { t: 'list', items: [
          'Typical displacement: incongruent posterior facet, loss of height and length, wider heel, varus of the tuberosity, and subfibular impingement from the lateral wall fragment that traps the peroneal tendons.'
        ] }
      ],
      refs: ['mcrae4-ch22']
    },
    {
      kind: 'decision',
      quick: [
        { t: 'table', head: ['Situation', 'Plan'], rows: [
          ['Extra-articular, or undisplaced intra-articular', 'Non-operative. Boot and crutches, non-weight-bearing until union at 6 to 10 weeks'],
          ['Any displaced fracture', 'Refer to orthopaedics. Backslab. No closed reduction'],
          ['Tuberosity avulsion, or tongue-type with pressure on the heel skin (blanching or discoloration)', 'Urgent surgery. The skin may ulcerate and is very hard to rebuild'],
          ['Displaced intra-articular, young healthy non-smoker', 'Surgery likely to give a better result. Delay 5 to 14 days until skin wrinkles'],
          ['Smoker, diabetes, vascular disease', 'Higher complication risk. Weigh carefully'],
          ['Extensive posterior facet comminution', 'Rebuild height and width and consider primary fusion']
        ], credit: 'McRae 4e, chapter 22, pp. 544–547. Summarised.', always: true },
        { t: 'warn', text: 'Blanched or discoloured heel skin under a displaced fragment needs urgent surgery. Do not wait for swelling to settle.', always: true },
        { t: 'p', text: 'The book says the indications for surgery remain somewhat controversial.' }
      ],
      refs: ['mcrae4-ch22']
    },
    {
      kind: 'surgical',
      quick: [
        { t: 'list', items: [
          'Aims: restore the posterior facet, the length, width and height of the calcaneus, coronal alignment (avoid varus), and relieve lateral wall impingement.',
          'Soft tissue: lateral heel skin is supplied by a branch of the peroneal artery. Protect the sural nerve. Make the lower limb of the extended lateral incision at the junction of thick plantar skin and soft lateral skin, and raise one full-thickness flap.',
          'Tarsal sinus approach: smaller incision, good view of the subtalar joint, less access to the tuberosity.'
        ], always: true },
        { t: 'steps', items: [
          { title: 'Expose', text: 'Remove or lift the lateral wall. Lift the depressed lateral joint fragment to expose the constant fragment. Clear clot and loose bone.' },
          { title: 'Reduce the tuberosity', text: 'Use a lever and a heavy threaded guide wire. Lever the tuberosity down, inward and into neutral alignment. Push the wire into the constant fragment.' },
          { title: 'Rebuild the joint', text: 'Put the lateral joint fragment back. Hold with a lag screw under the posterior facet into the constant fragment.' },
          { title: 'Plate', text: 'Replace the lateral wall and add a low-profile plate. Screws into the tuberosity, anterior process and under the joint. The central void usually fills with bone.' }
        ], always: true }
      ],
      refs: ['mcrae4-ch22']
    },
    {
      kind: 'postop',
      quick: [
        { t: 'list', items: [
          'Non-operative: boot and crutches, non-weight-bearing until union at 6 to 10 weeks.',
          'Wound dehiscence and infection are the main early risks. Surgical timing and gentle soft-tissue handling reduce them.',
          'No post-operative weight-bearing schedule for calcaneal fixation was in the source.'
        ], always: true }
      ],
      refs: ['mcrae4-ch22']
    },
    {
      kind: 'rehab',
      quick: [
        { t: 'p', text: 'No rehabilitation protocol was found in the source beyond boot, crutches and non-weight-bearing to union.' }
      ],
      refs: ['mcrae4-ch22']
    },
    {
      kind: 'complications',
      quick: [
        { t: 'table', head: ['Complication', 'Note'], rows: [
          ['Wound dehiscence and infection', 'Main complications of surgery. Deep infection can cause osteomyelitis that is hard or impossible to salvage'],
          ['Post-traumatic osteoarthritis', 'Subtalar stiffness and lateral hindfoot pain are common. Subtalar fusion works'],
          ['Lateral subfibular impingement', 'Persistent lateral wall displacement traps the peroneal tendons under the fibula'],
          ['Wide heel', 'Common, especially after non-operative care'],
          ['Foot compartment syndrome', 'Excessive pain and swelling. Think of it early']
        ], credit: 'McRae 4e, chapter 22, pp. 543–548. Summarised.' }
      ],
      refs: ['mcrae4-ch22']
    },
    {
      kind: 'guidelines',
      quick: [
        { t: 'p', text: 'No guideline-body document for calcaneal fractures was opened. Content is from McRae 4e only.' },
        { t: 'link', to: '/topic/compartment-syndrome', label: 'Compartment syndrome', sub: 'If pain and swelling are out of proportion', always: true }
      ],
      refs: ['mcrae4-ch22']
    },
    { kind: 'references', quick: [] }
  ]
};
