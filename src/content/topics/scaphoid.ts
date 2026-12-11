import type { Topic } from '../types';

const APLEY = (fig: string, page: string) => `Courtesy: Apley & Solomon’s System of Orthopaedics and Trauma, 10th ed. (CRC Press, 2018), Figure ${fig}, p. ${page}.`;

export const scaphoid: Topic = {
  id: 'scaphoid-fracture',
  title: 'Scaphoid Fracture',
  area: 'trauma',
  category: 'upper-limb',
  region: 'Wrist & Hand',
  crumb: 'Trauma / Upper Limb / Wrist',
  summary: 'Suspect after a fall on the hand; MRI if X-rays are normal; protect the proximal pole',
  aliases: ['scaphoid', 'snuffbox tenderness', 'anatomical snuffbox', 'scaphoid waist', 'proximal pole', 'scaphoid non-union', 'humpback', 'DISI', 'Herbert screw', 'scaphoid series'],
  status: 'full',
  review: { status: 'draft' },
  verify: [
    'Imaging line follows NICE NG38 (MRI first-line for suspected fracture). Apley 10e describes the older pathway of immobilising and repeating X-rays at 2 weeks; both are shown.',
    'Cast details, union rates and non-union options are from Apley 10e ch. 26.'
  ],
  updated: '2026-12-10',
  badges: ['NICE NG38'],
  quickCard: {
    basis: 'NICE NG38 · Apley 10e',
    look: [
      "Snuffbox fullness and tenderness, scaphoid tubercle tenderness, pain on axial compression; the wrist may look normal.",
      "MRI first-line for a suspected scaphoid fracture (NICE). Otherwise scaphoid series, immobilise and repeat X-ray at 2 weeks; CT to confirm union."
    ],
    act: [
      "Undisplaced waist: cast from upper forearm to just short of the metacarpophalangeal (MCP) joints for 6–8 weeks, or a percutaneous screw for an earlier return to work or sport.",
      "Review at 6–8 weeks: non-tender and healed, free the wrist; still tender, 4 more weeks. Delayed union: bone graft and fixation.",
      "Displaced: reduce and fix with a compression screw. Proximal pole: consider early fixation."
    ],
    flags: [
      "Proximal pole: high risk of non-union and avascular necrosis; a dense proximal fragment at 2–3 months suggests AVN.",
      "Non-union signs: ring sign on PA and DISI on the lateral."
    ],
    numbers: [
      "Undisplaced waist: about 90% heal in plaster.",
      "Tubercle fractures heal with 4–6 weeks of cast."
    ]
  },
  keyPoints: [
    'About 75% of carpal fractures (Apley). The first X-ray is often normal.',
    'Examine: snuffbox fullness and tenderness, tubercle tenderness, pain on axial compression.',
    'Suspected fracture after examination: consider MRI first-line (NICE NG38).',
    'Undisplaced waist: cast 6–8 weeks, about 90% heal. Displaced: reduce and fix with a compression screw.',
    'Proximal pole: poor blood supply; consider early fixation.'
  ],
  refs: ['nice-ng38', 'apley10-ch26-scaphoid'],
  sections: [
    {
      kind: 'fundamentals',
      quick: [
        { t: 'list', items: [
          'Fall on the dorsiflexed hand: forced carpal movement plus compression.',
          'Sites: distal tubercle, waist (most common), proximal pole.',
          'Blood enters at the dorsal distal pole, so the proximal pole heals worst.',
          'Distal oblique and waist fractures can be unstable: risk of non-union or malunion.'
        ], always: true }
      ],
      refs: ['apley10-ch26-scaphoid']
    },
    {
      kind: 'evaluation',
      quick: [
        { t: 'list', items: [
          'The wrist may look normal.',
          'Fullness and tenderness in the anatomical snuffbox.',
          'Tenderness over the scaphoid tubercle.',
          'Pain on axial compression and on ulnar distraction.'
        ], always: true }
      ],
      refs: ['apley10-ch26-scaphoid']
    },
    {
      kind: 'imaging',
      quick: [
        { t: 'rec', org: 'NICE NG38', strength: 'Standard', text: 'After a thorough clinical examination, consider MRI as the first-line imaging for a suspected scaphoid fracture.', ref: 'nice-ng38', always: true },
        { t: 'figure', src: 'figures/apley-26-15-scaphoid.webp', caption: '(a) The first AP view often misses the fracture; (b) ask for a scaphoid series with two obliques; (c) CT shows configuration. Fracture sites: (d) proximal pole, (e) waist, (f) tubercle; (g) in a child.', credit: APLEY('26.15', '807'), always: true },
        { t: 'list', items: [
          'Scaphoid series: four views; often only the oblique shows a recent fracture.',
          'Look for instability: oblique or gapped line, angulated distal fragment, short scaphoid.',
          'Where MRI is not used: immobilise and repeat X-rays at 2 weeks (Apley).',
          'CT is the most reliable way to confirm union if in doubt.'
        ] }
      ],
      refs: ['nice-ng38', 'apley10-ch26-scaphoid']
    },
    {
      kind: 'classification',
      quick: [
        { t: 'table', head: ['Site', 'Behaviour (Apley)'], rows: [
          ['Tubercle', 'Usually heals; cast 4–6 weeks'],
          ['Waist, undisplaced', 'About 90% heal in plaster'],
          ['Waist, displaced', 'Unpredictable in plaster; fix'],
          ['Proximal pole', 'High risk of non-union and avascular necrosis']
        ], always: true }
      ],
      refs: ['apley10-ch26-scaphoid']
    },
    {
      kind: 'decision',
      quick: [
        { t: 'pathway', id: 'scaphoid-pathway', label: 'Suspected scaphoid fracture: step-by-step', always: true },
        { t: 'steps', items: [
          { title: 'Undisplaced waist', text: 'Forearm cast from upper forearm to just short of the MCP joints, thumb not included, 6–8 weeks. Or percutaneous screw for those who want to return to work or sport sooner.' },
          { title: 'Review at 6–8 weeks', text: 'Non-tender and healed on X-ray: free the wrist. Still tender or visible line: 4 more weeks in cast.' },
          { title: 'Delayed union at that point', text: 'Bone graft and internal fixation.' },
          { title: 'Displaced', text: 'Reduce (closed if possible) and fix with a compression screw.' },
          { title: 'Proximal pole', text: 'Consider early fixation through a small dorsal incision.' }
        ], always: true }
      ],
      refs: ['apley10-ch26-scaphoid']
    },
    {
      kind: 'surgical',
      quick: [
        { t: 'list', items: [
          'Percutaneous fixation: cannulated screw through a small incision over the tubercle; technical precision is essential.',
          'Small proximal pole: very small screw ± distal radius graft; a vascularised graft may help.'
        ], always: true }
      ],
      refs: ['apley10-ch26-scaphoid']
    },
    {
      kind: 'postop',
      quick: [
        { t: 'p', text: 'After percutaneous fixation, avoid impact and heavy loading of the wrist until the fracture has healed (Apley).', always: true }
      ],
      refs: ['apley10-ch26-scaphoid']
    },
    {
      kind: 'rehab',
      quick: [
        { t: 'p', text: 'Free the wrist only when it is non-tender and healing is confirmed clinically and on imaging.', always: true }
      ],
      refs: ['apley10-ch26-scaphoid']
    },
    {
      kind: 'complications',
      quick: [
        { t: 'table', head: ['Complication', 'Management (Apley)'], rows: [
          ['Avascular necrosis', 'Proximal fragment dense at 2–3 months. Small screw ± graft (vascularised); salvage by proximal row carpectomy or scaphoid excision and four-corner fusion'],
          ['Non-union, humpback', 'Anterior wedge iliac crest graft with screw or wires'],
          ['Non-union, no collapse', 'Inlay graft in a trough with screw or wires'],
          ['Old, painless non-union in low-demand patient', 'May be left after discussion; 3–4 weeks in plaster for a flare'],
          ['Osteoarthritis', 'Follows non-union or AVN']
        ], always: true },
        { t: 'p', text: 'Signs of non-union: ring sign on the PA view and a dorsally tilted lunate (DISI) on the lateral.' }
      ],
      refs: ['apley10-ch26-scaphoid']
    },
    {
      kind: 'guidelines',
      quick: [
        { t: 'list', items: ['NICE NG38: Fractures (non-complex), 2016, updated June 2025 (scaphoid imaging).'] }
      ],
      refs: ['nice-ng38']
    },
    { kind: 'references', quick: [] }
  ]
};
