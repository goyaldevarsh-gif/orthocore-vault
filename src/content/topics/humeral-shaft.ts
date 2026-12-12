import type { Topic } from '../types';

export const humeralShaft: Topic = {
  id: 'humeral-shaft-fracture',
  title: 'Humeral Shaft Fracture',
  area: 'trauma',
  category: 'upper-limb',
  region: 'Shoulder & Arm',
  crumb: 'Trauma / Upper Limb / Shoulder & Arm',
  summary: 'Most heal in a hanging cast or brace; test the radial nerve before and after',
  aliases: ['humerus fracture', 'shaft of humerus', 'radial nerve palsy', 'wrist drop', 'Holstein-Lewis', 'hanging cast', 'functional brace', 'Sarmiento brace', 'U-slab'],
  status: 'full',
  review: { status: 'draft' },
  verify: [
    'No AAOS, OTA, BOA or NICE graded guideline was found for humeral shaft fractures; AO Surgery Reference is a technique source and gives no evidence grades. Add evidence levels if one is found.',
    'No NICE, BOAST or AAOS guideline exists for humeral shaft fractures. Content is from Apley 10e, cross-checked against the AO Surgery Reference; the two agree.',
    'Exploring a radial nerve palsy that is present from injury (not after manipulation) varies between surgeons; Apley advises exploration if no recovery by 12 weeks.'
  ],
  updated: '2026-12-10',
  badges: ['AO Surgery Reference'],
  quickCard: {
    look: [
      "Painful, bruised, swollen arm. Test the radial nerve by active MCP extension (wrist extension can mislead); check the brachial artery if perfusion is poor.",
      "X-ray site, line and displacement; in an older patient think of a metastasis. Holstein–Lewis (middle–distal third oblique) goes with radial palsy."
    ],
    act: [
      "Non-operative treatment is the default: U-slab or hanging cast, then a short cast or functional brace at 2–3 weeks for about 6 more weeks.",
      "Fix if multiple injuries, open, segmental, intra-articular extension, pathological, floating elbow, radial palsy after manipulation or non-union.",
      "Wrist and fingers from day one; pendulum exercises within a week; no active abduction until united."
    ],
    flags: [
      "Radial palsy after manipulation: assume the nerve is trapped and explore.",
      "Brachial artery injury is an emergency: angiography, repair or graft, fixation."
    ],
    numbers: [
      "Acceptable: angulation and malrotation 20–30°, shortening up to 3 cm (AO).",
      "Explore the nerve if no recovery by 12 weeks; not united by 3 months usually means fixation."
    ]
  },
  keyPoints: [
    'Most humeral shaft fractures unite without surgery (Apley).',
    'Test radial nerve function before and after any treatment: active MCP joint extension.',
    'Hanging cast, then a short cast or functional brace for about 6 more weeks.',
    'New palsy after manipulation: explore. Palsy from injury with no recovery by 12 weeks: explore.',
    'Child under 3 with a humeral fracture: consider abuse.'
  ],
  refs: ['apley10-ch24-shaft', 'ao-humeral-shaft-nonop'],
  sections: [
    {
      kind: 'fundamentals',
      quick: [
        { t: 'list', items: [
          'Fall on the hand: spiral. Fall on the elbow: oblique or transverse. Direct blow: transverse or comminuted.',
          'In an older patient, think of a metastasis.',
          'Above the deltoid insertion, pectoralis major adducts the proximal fragment; below it, deltoid abducts it.'
        ], always: true }
      ],
      refs: ['apley10-ch24-shaft']
    },
    {
      kind: 'evaluation',
      quick: [
        { t: 'list', items: [
          'Painful, bruised, swollen arm.',
          'Radial nerve: test active extension of the MCP joints. Wrist extension can mislead, because extensor carpi radialis longus may be supplied above the injury.',
          'Check the brachial artery if there are signs of poor perfusion.'
        ], always: true }
      ],
      refs: ['apley10-ch24-shaft']
    },
    {
      kind: 'imaging',
      quick: [
        { t: 'p', text: 'X-rays show the site, line (transverse, spiral, comminuted) and displacement. Remember the possibility of a pathological fracture.', always: true }
      ],
      refs: ['apley10-ch24-shaft']
    },
    {
      kind: 'classification',
      quick: [
        { t: 'p', text: 'Describe by level (relative to the deltoid insertion), pattern, displacement, open or closed, and nerve status. Holstein–Lewis: oblique fracture at the junction of the middle and distal thirds, linked with radial nerve palsy.', always: true }
      ],
      refs: ['apley10-ch24-shaft']
    },
    {
      kind: 'decision',
      quick: [
        { t: 'p', text: 'Non-operative is the default. Internal fixation has a high complication rate and no proven better union rate (Apley).', always: true },
        { t: 'list', items: [
          'Severe multiple injuries',
          'Open fracture',
          'Segmental fracture',
          'Displaced intra-articular extension',
          'Pathological fracture',
          'Floating elbow (unstable humeral and forearm fractures)',
          'Radial nerve palsy after manipulation',
          'Non-union',
          'Nursing problems in a dependent person'
        ], always: true }
      ],
      refs: ['apley10-ch24-shaft']
    },
    {
      kind: 'surgical',
      quick: [
        { t: 'table', head: ['Method', 'Points (Apley)'], rows: [
          ['Compression plate', 'Excellent reduction, spares shoulder and elbow; wide exposure, protect the radial nerve'],
          ['Antegrade locked nail', 'Minimal dissection; rotator cuff problems in 5–40%; can distract the fracture'],
          ['Retrograde locked nail', 'Some middle-third fractures; flexible rods are not fully stable'],
          ['External fixator', 'High-energy segmental and open fractures; radial nerve at risk from pins']
        ], always: true }
      ],
      refs: ['apley10-ch24-shaft']
    },
    {
      kind: 'postop',
      quick: [
        { t: 'steps', items: [
          { title: 'Hanging cast', text: 'Shoulder to wrist, elbow at 90°, forearm slung from the neck. It must not be too heavy.' },
          { title: 'At 2–3 weeks', text: 'Change to a short (shoulder-to-elbow) cast or functional brace for about 6 more weeks.' },
          { title: 'Watch', text: 'Supervise for excessive angulation; upper-third fractures tend to angulate at the top of a short cast.' }
        ], always: true },
        { t: 'table', head: ['AO Surgery Reference', 'Detail'], rows: [
          ['Acceptable', 'Angulation and malrotation 20–30°, shortening up to 3 cm'],
          ['Start', 'Padded U-slab, arm to chest; brace once swelling settles'],
          ['Not for bracing', 'Proximal or distal shaft fractures'],
          ['X-rays', 'At 3 and 6 weeks, then monthly'],
          ['Stop brace', 'Pain-free active abduction to 90° and no movement at the fracture'],
          ['Not united by 3 months', 'Usually operative fixation ± graft']
        ], credit: 'AO Surgery Reference, humeral shaft nonoperative treatment.' }
      ],
      refs: ['apley10-ch24-shaft', 'ao-humeral-shaft-nonop']
    },
    {
      kind: 'rehab',
      quick: [
        { t: 'list', items: [
          'Wrist and fingers from day one.',
          'Pendulum shoulder exercises within a week.',
          'No active abduction until united: about 6 weeks for spiral fractures, often twice that for others.'
        ], always: true }
      ],
      refs: ['apley10-ch24-shaft']
    },
    {
      kind: 'complications',
      quick: [
        { t: 'table', head: ['Complication', 'Action (Apley)'], rows: [
          ['Radial nerve palsy from injury', 'Usually recovers. Keep wrist and fingers moving passively. Explore if no recovery by 12 weeks'],
          ['Radial nerve palsy after manipulation', 'Assume nerve is trapped: explore'],
          ['Brachial artery injury', 'Emergency: angiography, repair or graft, internal fixation'],
          ['Non-union', 'Under 3% in low-energy fractures treated non-operatively; graft plus nail or plate'],
          ['Joint stiffness', 'Common; early activity']
        ], always: true }
      ],
      refs: ['apley10-ch24-shaft']
    },
    {
      kind: 'guidelines',
      quick: [
        { t: 'p', text: 'No NICE, BOAST or AAOS guideline exists for humeral shaft fractures. Content follows Apley 10e and the AO Surgery Reference.' },
        { t: 'list', items: ['Children: collar and cuff for 3–4 weeks usually suffices; under 3 years, examine tactfully for other injuries (Apley).'] }
      ],
      refs: ['apley10-ch24-shaft']
    },
    { kind: 'references', quick: [] }
  ]
};
