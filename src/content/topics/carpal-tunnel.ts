import type { Topic } from '../types';

const APLEY = (fig: string, page: string) => `Courtesy: Apley & Solomon’s System of Orthopaedics and Trauma, 10th ed. (CRC Press, 2018), Figure ${fig}, p. ${page}.`;

export const carpalTunnel: Topic = {
  id: 'carpal-tunnel',
  title: 'Carpal Tunnel Syndrome',
  area: 'cold',
  category: 'hand-wrist',
  region: 'Hand & Wrist',
  crumb: 'Cold Orthopaedics / Hand & Wrist / Hand & Wrist',
  summary: 'Median nerve compression at the wrist: diagnose with CTS-6, splint or inject, release',
  aliases: ['CTS', 'median nerve compression', 'carpal tunnel release', 'CTR', 'Phalen', 'Tinel', 'Durkan', 'thenar wasting', 'night numbness', 'CTS-6', 'nerve conduction study'],
  status: 'full',
  review: { status: 'draft' },
  verify: [
    'Mild, moderate and severe grouping is clinical teaching, not an AAOS grading.',
    'Incision line in line with the ring finger, ulnar to the thenar crease.',
    'Endoscopic release has a higher complication rate per Apley; AAOS 2024 found equal patient-reported outcomes.'
  ],
  updated: '2026-12-10',
  badges: ['Clinical pathway', 'AAOS 2024'],
  quickCard: {
    basis: 'AAOS carpal tunnel guideline 2024 · CTS-6 (Graham 2006) · Apley 10e',
    look: [
      "Thumb, index, middle and radial ring finger numbness, night waking, relief by shaking; late weak thumb abduction and thenar wasting. Palm spared. Tinel and Phalen. Rule out cervical radiculopathy and pronator syndrome.",
      "Use the CTS-6 (12 or more makes CTS likely) instead of routine ultrasound or nerve studies. No MRI. Nerve studies for atypical cases or recurrence."
    ],
    act: [
      "Mild: night splint (neutral wrist), steroid injection; injection relief is often temporary.",
      "Persistent symptoms, constant numbness, wasting or weakness: carpal tunnel release; mini-open and endoscopic give the same outcomes, local anaesthetic is enough.",
      "After release: move the fingers at once, no splint, no routine therapy; non-steroidal anti-inflammatory drug (NSAID) or paracetamol."
    ],
    flags: [
      "Thenar wasting or constant numbness: severe, recovery may be incomplete.",
      "Incomplete release (distal ligament) and palmar cutaneous or motor branch injury: incise ulnar to the thenar crease."
    ],
    numbers: [
      "CTS-6 points: nocturnal numbness 4, thenar weakness 5, Phalen 5, reduced two-point discrimination 4.5, Tinel 4, median territory numbness 3.5.",
      "Corticosteroid and PRP injections give no long-term improvement (AAOS 2024)."
    ]
  },
  keyPoints: [
    'The history makes the diagnosis: night numbness in the thumb, index and middle fingers that wakes the patient and is shaken off.',
    'CTS-6 can diagnose CTS without routine nerve studies or ultrasound (AAOS 2024, strong).',
    'Night splint or steroid injection for mild cases; injection helps short term only.',
    'Thenar wasting or constant numbness: release sooner, recovery may be incomplete.',
    'Open (mini-open) and endoscopic release give the same patient outcomes; local anaesthetic alone is enough (AAOS 2024).'
  ],
  refs: ['aaos-cts-2024', 'graham-cts6-2006', 'apley10-ch11'],
  sections: [
    {
      kind: 'fundamentals',
      quick: [
        { t: 'why', text: 'The carpal tunnel has barely enough room for nine flexor tendons and the median nerve. Anything that adds volume (synovitis, fluid, fracture callus, a mass) compresses and starves the nerve, first at night when the wrist flexes.', always: true },
        { t: 'list', items: [
          'Most common in women aged 40–50.',
          'Associations: pregnancy, menopause, hypothyroidism, rheumatoid arthritis, diabetes, chronic renal failure, gout.',
          'Usually no cause is found.'
        ] }
      ],
      refs: ['apley10-ch11']
    },
    {
      kind: 'evaluation',
      quick: [
        { t: 'figure', src: 'figures/apley-11-27-thenar-wasting.webp', caption: 'Median nerve compression: (a) thenar wasting in the right hand; (b) sensory loss in the median territory.', credit: APLEY('11.27', '303'), always: true },
        { t: 'list', items: [
          'Pain, tingling and numbness in the thumb, index, middle and radial half of the ring finger; woken at night, relieved by shaking the hand.',
          'Late: clumsiness with buttons, weak thumb abduction, thenar wasting.',
          'Tinel sign over the carpal tunnel; Phalen test (wrist fully flexed for up to 60 seconds).',
          'The palm is spared: the palmar cutaneous branch leaves before the tunnel. Numbness in the palm suggests a more proximal lesion.'
        ], always: true },
        { t: 'pearl', text: 'Score it with the CTS-6 in Clinical Tools. 12 or more makes CTS likely.', always: true },
        { t: 'warn', text: 'Rule out cervical radiculopathy (neck pain, C6/C7 pattern, reflex change), pronator syndrome (forearm pain, no night symptoms) and peripheral neuropathy. They can coexist with CTS.' }
      ],
      refs: ['apley10-ch11', 'graham-cts6-2006']
    },
    {
      kind: 'imaging',
      quick: [
        { t: 'rec', org: 'AAOS 2024', strength: 'Strong', text: 'The CTS-6 can be used to diagnose carpal tunnel syndrome instead of routine ultrasound or nerve conduction studies and electromyography (EMG).', ref: 'aaos-cts-2024', always: true },
        { t: 'rec', org: 'AAOS 2024', strength: 'Moderate', text: 'Do not use MRI or upper limb neurodynamic testing to diagnose carpal tunnel syndrome.', ref: 'aaos-cts-2024', always: true },
        { t: 'list', items: [
          'Nerve conduction studies: atypical symptoms, a low CTS-6 with high suspicion, suspected other neuropathy, or recurrence after surgery.',
          'Check thyroid function and glucose when the history suggests them.'
        ] }
      ],
      refs: ['aaos-cts-2024', 'apley10-ch11']
    },
    {
      kind: 'classification',
      quick: [
        { t: 'table', head: ['CTS-6 finding', 'Points'], rows: [
          ['Numbness mainly in the median nerve territory', '3.5'],
          ['Nocturnal numbness', '4'],
          ['Thenar atrophy or weakness', '5'],
          ['Positive Phalen test', '5'],
          ['Loss of two-point discrimination (over 5 mm)', '4.5'],
          ['Positive Tinel sign', '4'],
          ['Total (12 or more: CTS likely)', 'out of 26']
        ], credit: 'Graham et al., J Hand Surg Am 2006.', always: true },
        { t: 'table', head: ['Severity (clinical)', 'Features', 'Usual plan'], rows: [
          ['Mild', 'Intermittent, mainly night symptoms', 'Splint, injection'],
          ['Moderate', 'Daytime symptoms, positive provocative tests', 'Injection or release'],
          ['Severe', 'Constant numbness, thenar wasting or weakness', 'Release']
        ] }
      ],
      refs: ['graham-cts6-2006', 'apley10-ch11']
    },
    {
      kind: 'decision',
      quick: [
        { t: 'table', head: ['Option', 'What to expect'], rows: [
          ['Night splint (wrist neutral)', 'Useful for night symptoms and in pregnancy'],
          ['Steroid injection into the tunnel', 'Relief often temporary; also a diagnostic test; good in late pregnancy as symptoms usually resolve after delivery'],
          ['Carpal tunnel release', 'Persistent symptoms, constant numbness, wasting or weakness']
        ], credit: 'Apley & Solomon 10e, ch. 11.', always: true },
        { t: 'rec', org: 'AAOS 2024', strength: 'Strong', text: 'Corticosteroid injection does not give long-term improvement.', ref: 'aaos-cts-2024', always: true },
        { t: 'rec', org: 'AAOS 2024', strength: 'Strong', text: 'Platelet-rich plasma injection (leukocyte-rich or leukocyte-poor) does not give long-term benefit.', ref: 'aaos-cts-2024' }
      ],
      refs: ['aaos-cts-2024', 'apley10-ch11']
    },
    {
      kind: 'surgical',
      quick: [
        { t: 'rec', org: 'AAOS 2024', strength: 'Strong', text: 'Mini-open and endoscopic release give the same patient-reported outcomes. Local anaesthetic alone can be used.', ref: 'aaos-cts-2024', always: true },
        { t: 'steps', items: [
          { title: 'Incision', text: 'In line with the radial border of the ring finger, on the ulnar side of the thenar crease, to protect the palmar cutaneous and thenar motor branches.' },
          { title: 'Divide', text: 'Palmar fascia, then the transverse carpal ligament completely under direct vision, distal edge included.' },
          { title: 'Check', text: 'The nerve is free proximally and distally. No internal neurolysis.' }
        ], always: true }
      ],
      refs: ['aaos-cts-2024', 'apley10-ch11']
    },
    {
      kind: 'postop',
      quick: [
        { t: 'rec', org: 'AAOS 2024', strength: 'Strong', text: 'Use NSAIDs and/or paracetamol for pain after release.', ref: 'aaos-cts-2024', always: true },
        { t: 'rec', org: 'AAOS 2024', strength: 'Moderate', text: 'Do not immobilise in a splint, brace or sling after release.', ref: 'aaos-cts-2024', always: true },
        { t: 'list', items: ['Move the fingers at once; elevate for the first days; wound check and suture removal per local practice.'] }
      ],
      refs: ['aaos-cts-2024']
    },
    {
      kind: 'rehab',
      quick: [
        { t: 'rec', org: 'AAOS 2024', strength: 'Moderate', text: 'Do not routinely prescribe supervised therapy after release.', ref: 'aaos-cts-2024', always: true },
        { t: 'list', items: [
          'Night symptoms usually go quickly; numbness and grip take longer.',
          'In long-standing cases with wasting, recovery may be incomplete.'
        ] }
      ],
      refs: ['aaos-cts-2024', 'apley10-ch11']
    },
    {
      kind: 'complications',
      quick: [
        { t: 'table', head: ['Complication', 'Notes'], rows: [
          ['Incomplete release', 'Usually the distal ligament; symptoms persist'],
          ['Palmar cutaneous or thenar motor branch injury', 'Avoided by staying ulnar to the thenar crease'],
          ['Pillar pain, scar tenderness', 'Common, settles over months'],
          ['Incomplete recovery', 'Severe, long-standing compression with wasting'],
          ['Higher complication rate with endoscopic release', 'Per Apley; outcomes otherwise similar']
        ], always: true }
      ],
      refs: ['apley10-ch11']
    },
    {
      kind: 'guidelines',
      quick: [
        { t: 'list', items: [
          'AAOS Management of Carpal Tunnel Syndrome clinical practice guideline (May 2024).',
          'Graham et al. (2006): CTS-6 diagnostic criteria.'
        ] }
      ],
      refs: ['aaos-cts-2024', 'graham-cts6-2006']
    },
    { kind: 'references', quick: [] }
  ]
};
