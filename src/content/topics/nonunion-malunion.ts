import type { Topic } from '../types';

const APLEY = (fig: string, page: string) => `Courtesy: Apley & Solomon’s System of Orthopaedics and Trauma, 10th ed. (CRC Press, 2018), Figure ${fig}, p. ${page}.`;

export const nonunionMalunion: Topic = {
  id: 'nonunion-malunion',
  title: 'Delayed Union, Non-union and Malunion',
  format: 'guide',
  area: 'trauma',
  category: 'complications',
  region: 'Complications',
  crumb: 'Trauma / Complications',
  summary: 'How to tell delayed union from non-union, why fractures fail to heal, how to treat hypertrophic and atrophic non-union, and when to correct a malunion',
  aliases: ['nonunion', 'delayed union', 'malunion', 'pseudarthrosis', 'hypertrophic nonunion', 'atrophic nonunion', 'bone graft', 'Ilizarov', 'bone transport', 'CASS', 'fracture not healing', 'rotational deformity', 'osteotomy', 'shortening', 'ultrasound bone healing'],
  status: 'full',
  review: { status: 'draft' },
  verify: [
    'Priority-body re-check (AAOS, AO, OTA, BOA, ESSKA, IOA, ISAKOS, AOFAS): Apley only. No AAOS, AO, OTA or BOA graded guideline was read for nonunion.',
    'All content comes from one textbook (Apley 10e, chapter 23, pp. 713 and 738–741). No fracture-union guideline (for example AAOS, NICE or an FRI consensus) was opened.',
    'Union time is a rough guide only. The book says so too.',
    'The non-union definition (9 months, and no progress in the last 3 months) is the book’s; other definitions exist.',
    'Doses, bone-graft options, biologics and the electromagnetic or ultrasound settings are not covered.'
  ],
  updated: '2026-12-11',
  badges: ['Apley ch. 23'],
  quickCard: {
    basis: 'Apley & Solomon’s System of Orthopaedics and Trauma, 10th ed. (2018), chapter 23',
    look: [
      'Delayed union: slower than expected, but healing is still possible. Local swelling, and pain on movement or partial weight-bearing.',
      'Non-union: not healed at 9 months after surgery and no progress in the last 3 months. X-ray: lucent line. Hypertrophic (exuberant callus) or atrophic (no callus, tapered ends).'
    ],
    act: [
      'Ask the four CASS questions: Contact, Alignment, Stability, Stimulation. Then look for infection, poor blood supply and patient factors.',
      'Hypertrophic and no deformity: more rigid fixation alone may unite it.',
      'Atrophic: fixation plus bone graft. Excise fibrous tissue and sclerotic bone ends.',
      'If delayed union lasts more than 6 months with no callus: fix and graft.'
    ],
    flags: [
      'Always think of infection in a non-union. Septic non-union follows infected fixation.',
      'Rotation errors are easily missed. Compare with the other limb.'
    ],
    numbers: [
      'Rough union times: spiral fracture upper limb 6 to 8 weeks, lower limb twice that. Add 25% for non-spiral or femur.',
      'Malunion: more than 10 to 15° in a long bone may need correction. Leg shortening over 2 cm is seldom acceptable.'
    ]
  },
  keyPoints: [
    'Union means painless on palpation and weight-bearing, with bridging callus on X-ray.',
    'Non-union is a failure of contact, alignment, stability or stimulation, or of biology.',
    'Hypertrophic non-union needs stability. Atrophic non-union needs stability and biology.',
    'Over-rigid fixation delays rather than speeds union.',
    'Treat malunion by looking at the patient, the deformity and the plane of the nearby joint.'
  ],
  refs: ['apley10-ch23'],
  sections: [
    {
      kind: 'guide', id: 'define', title: 'Union, delayed union and non-union',
      quick: [
        { t: 'table', head: ['Term', 'Meaning', 'Clinical and X-ray'], rows: [
          ['Union', 'Bone repair is complete. Further protection is unnecessary', 'Painless on palpation and weight-bearing. X-ray: bridging callus, fracture line almost gone, trabeculae cross it'],
          ['Delayed union', 'Healing is slower than expected but still possible', 'Tender fracture, local swelling, pain on movement or partial weight-bearing. X-ray: line still visible, little callus, ends not sclerosed or atrophic'],
          ['Non-union', 'The fracture will not heal without intervention. Usually defined as not healed 9 months after surgery, with no visible progress in the last 3 months (unless there is bone loss)', 'Movement may be felt and pain may fade. A mobile, painless one may feel like a false joint (pseudarthrosis)']
        ], credit: 'Apley & Solomon 10e, chapter 23, pp. 713 and 738–739.', always: true },
        { t: 'p', text: 'How long should it take? A spiral fracture takes 6 to 8 weeks in the upper limb and about twice that in the lower limb. Add 25% if the fracture is not spiral or if it involves the femur. Children heal faster. These are rough numbers only. Do not allow full stress without a splint until there is clinical and X-ray evidence of consolidation.', always: true },
        { t: 'figure', src: 'figures/apley-23-33-nonunion-xrays.webp', caption: 'Non-union X-rays. (b) Typical hypertrophic non-union of the humerus. (c, d) Examples of atrophic non-union of the tibia and fibula.', credit: APLEY('23.33 (panels b to d)', '739'), always: true },
        { t: 'table', head: ['', 'Hypertrophic', 'Atrophic'], rows: [
          ['Bone ends', 'Enlarged, exuberant callus that fails to bridge', 'Tapered or rounded, no new bone'],
          ['Biology', 'Bone-forming activity is still present but not enough', 'Bone-forming activity has stopped'],
          ['Usual cause', 'Not enough stability', 'Biology (blood supply, tissue damage) as well as stability']
        ], credit: 'Apley & Solomon 10e, chapter 23, p. 739.', always: true }
      ],
      refs: ['apley10-ch23']
    },
    {
      kind: 'guide', id: 'why', title: 'Why did it not heal? CASS and other causes',
      quick: [
        { t: 'table', head: ['Question', 'Ask'], rows: [
          ['Contact', 'Did the bone ends touch enough?'],
          ['Alignment', 'Was the fracture aligned well enough to limit shear?'],
          ['Stability', 'Was it held stable enough?'],
          ['Stimulation', 'Was there enough stimulus to heal?']
        ], credit: 'Apley & Solomon 10e, chapter 23, p. 739.', always: true },
        { t: 'table', head: ['Type', 'Causes'], rows: [
          ['Biological', 'Poor blood supply after a poorly reduced fracture (torn periosteum and marrow supply, dead edges). Severe soft-tissue damage (less muscle splinting, less blood supply, fewer stem cells). Too much periosteal stripping during surgery.'],
          ['Mechanical', 'Too little stability. Also over-rigid fixation: completely rigid fixation delays union. It only looks like union because the device holds the fragments so well. A single broken bone held apart by an intact fellow bone (forearm and leg).'],
          ['Infection', 'Bone dies and pus forms. The implants loosen. Septic non-union follows infected fixation.'],
          ['Patient', 'Local infection, drugs that affect healing (anti-inflammatory or cytotoxic or immunosuppressive medicines), drug abuse, not following advice']
        ], credit: 'Apley & Solomon 10e, chapter 23, pp. 738–740.', always: true },
        { t: 'link', to: '/topic/fracture-related-infection', label: 'Fracture-related infection', sub: 'If infection is possible', always: true },
        { t: 'link', to: '/topic/fracture-fixation-principles', label: 'Principles of fracture fixation', sub: 'Healing, stability and implants', always: true }
      ],
      refs: ['apley10-ch23']
    },
    {
      kind: 'guide', id: 'treat', title: 'Treatment of non-union',
      quick: [
        { t: 'pathway', id: 'nonunion-pathway', label: 'Non-union: what next? Step-by-step', always: true },
        { t: 'list', items: [
          'Delayed union, non-operative: remove the cause. Give enough immobilisation to stop shear. Add loading with muscle exercise and at least partial weight-bearing in the cast or brace. Be patient, but not forever.',
          'Delayed union for more than 6 months with no callus: internal fixation and bone graft. Plan the operation to damage the soft tissue as little as possible.',
          'Non-union can be symptom-free and need no treatment, or only a removable splint.',
          'Hypertrophic non-union: functional bracing may be enough, with prolonged splinting. Electromagnetic fields and low-frequency pulsed ultrasound can also be used.'
        ], always: true },
        { t: 'figure', src: 'figures/apley-23-34-nonunion-treatment.webp', caption: 'Treatment of non-union. (a, b) Hypertrophic tibial non-union healed after more rigid fixation without graft. (c to e) Atrophic non-union that needed fixation and bone graft.', credit: APLEY('23.34', '740'), always: true },
        { t: 'warn', text: 'Fixation alone does not unite an atrophic non-union. Remove the fibrous tissue and hard sclerotic bone ends and pack bone graft around the fracture. If there is a large die-back, a longer resection leaves a gap that needs bone transport by the Ilizarov method.', always: true }
      ],
      refs: ['apley10-ch23']
    },
    {
      kind: 'guide', id: 'malunion', title: 'Malunion',
      quick: [
        { t: 'p', text: 'Malunion means the bone has joined in a poor position: unacceptable angulation, rotation or shortening. Causes: reduction not good enough, reduction not held, or later collapse of comminuted or osteoporotic bone.', always: true },
        { t: 'list', items: [
          'Check for it clinically. Rotation of the femur, tibia, humerus or forearm is easily missed unless you compare with the other limb.',
          'Metacarpal rotation: ask the patient to flatten the fingers onto the palm. The fingers should fan out normally.',
          'X-ray the fracture while it unites, especially in the first 2 to 3 weeks, when position can change without warning.'
        ], always: true },
        { t: 'table', head: ['Rule', 'Guide'], rows: [
          ['Adult long bone', 'Reduce as close to anatomical as possible. More than 10 to 15° of angulation, or a noticeable rotation, may need re-manipulation or osteotomy and fixation'],
          ['Plane of the nearby joint', 'Deformity in the plane in which the nearby joint moves is better tolerated'],
          ['Child', 'Angular deformity near a bone end, in the plane of the joint’s movement, usually remodels. Rotation does not'],
          ['Leg shortening', 'More than 2 cm is seldom acceptable. Consider a limb-length procedure'],
          ['Joint wear', 'Malalignment over 15° in any plane may overload the joint above or below, and lead to osteoarthritis (large weight-bearing joints especially)'],
          ['Patient', 'Their expectations and cosmesis count. Talk early and show them the X-rays']
        ], credit: 'Apley & Solomon 10e, chapter 23, pp. 740–741.', always: true }
      ],
      refs: ['apley10-ch23']
    },
    { kind: 'references', quick: [] }
  ]
};
