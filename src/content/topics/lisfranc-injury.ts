import type { Topic } from '../types';

const MCRAE = (fig: string, page: string) => `Courtesy: White TO, Mackenzie SP. McRae’s Orthopaedic Trauma and Emergency Fracture Management, 4th ed. (Elsevier, 2024), Figure ${fig}, p. ${page}.`;

export const lisfrancInjury: Topic = {
  id: 'lisfranc-injury',
  title: 'Lisfranc (Tarsometatarsal) Injury',
  area: 'trauma',
  category: 'lower-limb',
  region: 'Ankle & Foot',
  crumb: 'Trauma / Lower Limb / Ankle & Foot',
  summary: 'The midfoot injury that is easy to miss: spot it, prove instability, reduce, and decide boot or surgery',
  aliases: ['Lisfranc', 'tarsometatarsal injury', 'TMT injury', 'midfoot sprain', 'midfoot injury', 'Quenu and Kuss', 'piano key sign', 'fleck sign', 'second metatarsal base fracture', 'nutcracker fracture', 'navicular fracture', 'cuboid fracture', 'stress views', 'medial column fusion'],
  status: 'full',
  review: { status: 'draft' },
  verify: [
    'No AAOS, AOFAS, OTA, BOA or NICE graded guideline was found for Lisfranc injury; content is McRae 4e (book only).',
    'All content is from one textbook chapter (McRae 4e, chapter 22, pp. 548–554). No AO, AOFAS or other guideline was opened.',
    'The book gives no measurements for X-ray diastasis (for example the gap between the first and second metatarsal). The thresholds some surgeons use are not included.',
    'Metatarsal fractures and fifth metatarsal base zones are not covered here.',
    'Sedation doses are not given.'
  ],
  updated: '2026-12-11',
  badges: ['McRae 4e'],
  quickCard: {
    basis: 'McRae’s Orthopaedic Trauma and Emergency Fracture Management, 4th ed. (2024), chapter 22',
    look: [
      'Twisting or plantar flexion injury. Painful, swollen midfoot, cannot weight-bear. Bruising of the sole suggests a significant injury.',
      'Prominent metatarsal bases that reduce with pressure: the “piano key” sign.',
      'X-ray: AP loss of alignment, dorsal displacement of the metatarsal bases on the lateral, a flake fracture at the second metatarsal base.'
    ],
    act: [
      'Clear displacement or instability: refer to orthopaedics.',
      'Not clear on X-ray but suspicious: stress view (stress the forefoot laterally, AP film), CT, or MRI for the Lisfranc ligament.',
      'Gross deformity: reduce under sedation (traction on the forefoot, pressure on the bases), backslab.',
      'Suspicious but undisplaced: non-weight-bearing boot and repeat X-rays.'
    ],
    flags: [
      'A missed injury leaves severe midfoot instability and deformity.',
      'Never discharge as a sprain without repeat X-rays if you are suspicious.'
    ],
    numbers: [
      'After surgery: non-weight-bearing or heel-only for 8 weeks. Lateral wires out at 4 to 6 weeks.'
    ]
  },
  keyPoints: [
    'Easy to miss and costly to miss.',
    'Sole bruising plus midfoot pain plus a fleck at the second metatarsal base: treat as Lisfranc until proved otherwise.',
    'Use stress views, CT or MRI when plain films look normal.',
    'Displaced: anatomical reduction and fixation of the medial column. Lateral column with wires.',
    'Late arthritis is treated with fusion.'
  ],
  refs: ['mcrae4-ch22'],
  sections: [
    {
      kind: 'fundamentals',
      quick: [
        { t: 'list', items: [
          'The tarsometatarsal (Lisfranc) joint is the junction of the midfoot and forefoot.',
          'Stability comes from the bones (osseous stability) and from the ligaments: the Lisfranc ligament, the tarsometatarsal ligaments and the intermetatarsal ligaments.',
          'Cause: a severe twisting or translating force. It can be as small as stumbling on a step. It is more often a stronger force, such as a run-over forefoot.',
          'The book calls these severe injuries that are famously easy to miss.'
        ], always: true }
      ],
      refs: ['mcrae4-ch22']
    },
    {
      kind: 'evaluation',
      quick: [
        { t: 'pathway', id: 'lisfranc-pathway', label: 'Midfoot injury: step-by-step', always: true },
        { t: 'list', items: [
          'History: twisting or plantar-flexion injury, or the forefoot trapped while the rest of the foot turns.',
          'Tenderness and swelling over the midfoot.',
          'Bruising of the sole is highly suggestive of a significant structural injury.',
          'Prominent metatarsal bases that reduce with pressure (the “piano key” sign).',
          'Pain when you stress the forefoot, and inability to weight-bear.',
          'Check the circulation and sensation of the toes. Excessive pain and swelling of the foot can mean compartment syndrome.'
        ], always: true }
      ],
      refs: ['mcrae4-ch22']
    },
    {
      kind: 'imaging',
      quick: [
        { t: 'list', items: [
          'Foot series: AP, oblique and lateral. Subtle signs betray the injury.',
          'AP view: loss of normal alignment at the tarsometatarsal joint.',
          'Lateral view: dorsal displacement of the metatarsal bases.',
          'A flake fracture at the base of the second metatarsal means avulsion of the Lisfranc ligament.',
          'Stress views: stress the forefoot laterally and take an AP film, in the ED or under anaesthesia (MUA), when the first films show no displacement but you suspect more than a sprain.',
          'CT: shows deformity and small flake fractures, especially at the plantar base of the metatarsals.',
          'MRI: assesses the integrity of the Lisfranc ligament.'
        ], always: true },
        { t: 'figure', src: 'figures/mcrae-22-37-lisfranc-ap.webp', caption: 'AP view of a Lisfranc injury.', credit: MCRAE('22.37', '552'), always: true },
        { t: 'figure', src: 'figures/mcrae-22-38-lisfranc-lateral.webp', caption: 'Lateral view of a Lisfranc injury: dorsal displacement of the metatarsal bases.', credit: MCRAE('22.38', '552'), always: true }
      ],
      refs: ['mcrae4-ch22']
    },
    {
      kind: 'classification',
      quick: [
        { t: 'table', head: ['Quenu and Kuss', 'Meaning'], rows: [
          ['Homolateral', 'All five rays displaced in the same direction (usually lateral)'],
          ['Isolated', 'One or two rays displaced, the others stable'],
          ['Divergent', 'Rays displaced in different directions']
        ], credit: 'McRae 4e, chapter 22, p. 550 (Quenu and Kuss).', always: true },
        { t: 'figure', src: 'figures/mcrae-22-36-quenu-kuss.webp', caption: 'Quenu and Kuss classification of tarsometatarsal (Lisfranc) injuries.', credit: MCRAE('22.36', '551'), always: true },
        { t: 'pearl', text: 'Related midfoot injury: the “nutcracker” fracture. A forceful lateral stress compresses the cuboid (lateral column) and avulses or dislocates the navicular (medial column). Check for a Lisfranc injury with it.' }
      ],
      refs: ['mcrae4-ch22']
    },
    {
      kind: 'decision',
      quick: [
        { t: 'table', head: ['Situation', 'Plan'], rows: [
          ['Midfoot sprain, no sign of displacement or instability', 'Symptomatic care in a boot. Return if pain persists'],
          ['Suspicious but not displaced (base fracture, sole bruising)', 'Non-weight-bearing boot with regular X-ray review, or MUA with stress views'],
          ['Confirmed instability or clear displacement (X-ray or stress film)', 'Refer to orthopaedics. Operative treatment'],
          ['Gross deformity', 'Reduce in the ED under sedation to protect the skin, backslab, refer']
        ], credit: 'McRae 4e, chapter 22, pp. 551–552. Summarised.', always: true },
        { t: 'warn', text: 'Do not discharge a suspicious midfoot injury as a sprain after one set of films. Re-examine, repeat X-rays and consider stress views, CT or MRI.', always: true }
      ],
      refs: ['mcrae4-ch22']
    },
    {
      kind: 'surgical',
      quick: [
        { t: 'steps', items: [
          { title: 'Reduce in the ED', text: 'Procedural sedation. Gentle traction on the forefoot, then pressure on the metatarsal bases to reverse the deformity. Backslab.' },
          { title: 'Open the first intermetatarsal space', text: 'Longitudinal incision. Find and protect the dorsalis pedis artery and the deep peroneal nerve.' },
          { title: 'Clear the joints', text: 'Remove trapped bone or soft tissue from the disrupted joints.' },
          { title: 'Reduce', text: 'Reduce the Lisfranc joint and the first and second metatarsal bases. Hold with clamps and k-wires.' },
          { title: 'Fix the medial column', text: 'Lag screws across each of the three joints in turn. Region-specific plates are sometimes used.' },
          { title: 'Check the lateral column', text: 'Medial reduction usually reduces the lateral column if the intermetatarsal ligaments are intact. If still subluxed on fluoroscopy, use a second incision over the fourth metatarsal. Fix it with percutaneous k-wires, not screws (it is more mobile).' },
          { title: 'Fusion', text: 'With extensive articular damage to the bases or cuneiforms, consider primary medial column fusion. Some surgeons fuse every case.' }
        ], always: true }
      ],
      refs: ['mcrae4-ch22']
    },
    {
      kind: 'postop',
      quick: [
        { t: 'list', items: [
          'Non-weight-bearing, or heel-only weight-bearing in an off-loading orthosis, for 8 weeks.',
          'Then progressive weight-bearing and physiotherapy.',
          'Lateral column k-wires: remove at 4 to 6 weeks.',
          'Medial column fixation stays unless it hurts or is prominent.'
        ], always: true }
      ],
      refs: ['mcrae4-ch22']
    },
    {
      kind: 'rehab',
      quick: [
        { t: 'p', text: 'After 8 weeks of protection: progressive weight-bearing and physiotherapy. No other protocol was found in the source.' }
      ],
      refs: ['mcrae4-ch22']
    },
    {
      kind: 'complications',
      quick: [
        { t: 'list', items: [
          'A neglected injury: severe and disabling midfoot instability and deformity.',
          'Late post-traumatic arthritis: treated by fusion.',
          'Skin and soft-tissue problems after a gross deformity (reduce early).',
          'Foot compartment syndrome in a very swollen foot.'
        ] }
      ],
      refs: ['mcrae4-ch22']
    },
    {
      kind: 'guidelines',
      quick: [
        { t: 'p', text: 'No guideline-body document for Lisfranc injuries was opened. Content is from McRae 4e only.' },
        { t: 'link', to: '/topic/compartment-syndrome', label: 'Compartment syndrome', sub: 'Pain out of proportion in a swollen foot', always: true }
      ],
      refs: ['mcrae4-ch22']
    },
    { kind: 'references', quick: [] }
  ]
};
