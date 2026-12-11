import type { Topic } from '../types';

export const fractureRehabWeightBearing: Topic = {
  id: 'fracture-rehab-weight-bearing',
  title: 'After Fracture Surgery: Movement, Weight-bearing and Follow-up',
  format: 'guide',
  area: 'trauma',
  category: 'ward',
  region: 'Ward',
  crumb: 'Trauma / Ward & Perioperative Care',
  summary: 'The general rules for early movement, when weight-bearing is safe, how to follow healing on X-ray, and when to remove implants',
  aliases: ['post-op rehab', 'weight bearing', 'partial weight bearing', 'protected weight bearing', 'fracture disease', 'physiotherapy after fracture', 'when to start walking', 'implant removal', 'hardware removal', 'fracture follow up', 'check X-ray', 'reduce hold exercise', 'functional bracing'],
  status: 'full',
  review: { status: 'draft' },
  verify: [
    'Priority-body re-check (AAOS, AO, OTA, BOA, ESSKA, IOA, ISAKOS, AOFAS): Apley only. No AAOS, OTA or BOA graded guideline on weight-bearing after fracture was found.',
    'Source is one textbook (Apley 10e, chapter 23, pp. 713–726 and 738). It gives general rules only. It does not give a weight-bearing schedule for each fracture or implant.',
    'No physiotherapy protocol, no named exercise programme and no weeks-to-full-weight-bearing table was opened. The surgeon’s plan for each operation comes first.',
    'Implant removal timing (minimum 1 year, safer 18 to 24 months) is the book’s statement. Check with your unit.'
  ],
  updated: '2026-12-11',
  badges: ['Apley ch. 23'],
  quickCard: {
    basis: 'Apley & Solomon’s System of Orthopaedics and Trauma, 10th ed. (2018), chapter 23',
    look: [
      'The three aims: reduce, hold, exercise. Healing is helped by loading the bone with muscle work and early partial or full weight-bearing.',
      'Pain at the fracture site, after fixation, is a danger sign.'
    ],
    act: [
      'Start movement of free joints and muscle exercise early. A stiff, swollen limb (fracture disease) is the price of long immobilisation.',
      'Follow the surgeon’s weight-bearing plan. If the implant cannot carry the full load, use protected or partial weight-bearing until callus shows on X-ray.',
      'Check X-rays for position in the first 2 to 3 weeks and any time a cast is changed.',
      'Allow full stress without splint only when there is clinical and X-ray evidence of consolidation.'
    ],
    flags: [
      'A tight cast, pressure sores and nerve palsy are early dangers. Check often.',
      'Remove metal too early and the bone can refracture.'
    ],
    numbers: [
      'Implants stay in at least 1 year. 18 to 24 months is safer.',
      'Rough union time: upper limb spiral fracture 6 to 8 weeks, lower limb twice that. Add 25% for non-spiral or femur.'
    ]
  },
  keyPoints: [
    'Reduce, hold, exercise. Keep the limb moving as soon as the fixation allows.',
    'Weight-bearing depends on the implant, the fracture and the X-ray, not on the calendar alone.',
    'Pain at the fracture site is a warning of failure or non-union. Investigate it.',
    'Protect the bone for some weeks after removing an implant.'
  ],
  refs: ['apley10-ch23'],
  sections: [
    {
      kind: 'guide', id: 'aims', title: 'The aims: reduce, hold, exercise',
      quick: [
        { t: 'list', items: [
          'Reduce the fracture: adequate contact and normal alignment. Joint surfaces need near-perfect reduction.',
          'Hold the reduction. The aim is to stop displacement, not always complete stillness. Some restriction helps soft tissues heal.',
          'Exercise: keep the unaffected parts and the muscles working, and load the bone where it is safe.',
          'Splint the fracture, not the whole limb.'
        ], always: true },
        { t: 'table', head: ['Method of holding', 'Remember'], rows: [
          ['Continuous traction', 'Holds length but not fine position. The patient can move joints and exercise muscles. Mostly a temporary method before definitive treatment.'],
          ['Cast', 'Safe if tight casts and pressure sores are prevented. Joints stiffen: this is fracture disease. Include the joints above and below a shaft fracture to control rotation. Do not stop splintage until the fracture has consolidated.'],
          ['Functional bracing', 'Hinged segments over the bone shafts leave the joints free. Usually used from 3 to 6 weeks, once the fracture is beginning to unite.'],
          ['Internal fixation', 'Allows movement at once. The danger is infection.'],
          ['External fixation', 'For severe soft-tissue injury and for temporary stability.']
        ], credit: 'Apley & Solomon 10e, chapter 23, pp. 719–726.', always: true },
        { t: 'link', to: '/topic/casts-and-slabs', label: 'Casts and slabs', sub: 'Application and checks', always: true },
        { t: 'link', to: '/topic/traction-thomas-splint', label: 'Traction and Thomas splint', sub: 'Temporary holding', always: true },
        { t: 'link', to: '/topic/fracture-fixation-principles', label: 'Principles of fracture fixation', sub: 'Choosing the implant', always: true }
      ],
      refs: ['apley10-ch23']
    },
    {
      kind: 'guide', id: 'wb', title: 'Weight-bearing: can the patient walk on it?',
      quick: [
        { t: 'pathway', id: 'weight-bearing-pathway', label: 'Weight-bearing: step-by-step', always: true },
        { t: 'pearl', text: 'Callus forms in response to movement at the fracture. Fully rigid fixation delays rather than speeds union, so early loading and muscle work are not a risk to be avoided. Follow the surgeon’s plan for each implant.', always: true },
        { t: 'warn', text: 'Metal fatigues. If the implant cannot carry the full load of normal activity, protected or partial weight-bearing is needed until callus or another X-ray sign of healing is seen. Pain at the fracture site is a danger signal and must be investigated.', always: true }
      ],
      refs: ['apley10-ch23']
    },
    {
      kind: 'guide', id: 'follow', title: 'Follow-up and X-rays',
      quick: [
        { t: 'list', items: [
          'X-ray to check position while the fracture unites, especially in the first 2 to 3 weeks, when the position can change without warning.',
          'If a cast is changed, take a check X-ray.',
          'Union: painless on palpation and weight-bearing, and bridging callus on X-ray. Then protection is no longer needed.',
          'Rough union times: a spiral fracture of the upper limb 6 to 8 weeks; lower limb twice as long; add 25% if not spiral or if it is the femur. Children heal faster.',
          'If healing is slow, look for the cause. See delayed union and non-union.'
        ], always: true },
        { t: 'link', to: '/topic/nonunion-malunion', label: 'Delayed union, non-union and malunion', sub: 'When it is not healing', always: true }
      ],
      refs: ['apley10-ch23']
    },
    {
      kind: 'guide', id: 'removal', title: 'Removing implants',
      quick: [
        { t: 'list', items: [
          'Do not remove metal too early, or the bone may refracture.',
          'A year is the minimum. 18 to 24 months is safer.',
          'For several weeks after removal the bone is still weak: care or protection is needed.'
        ], always: true }
      ],
      refs: ['apley10-ch23']
    },
    { kind: 'references', quick: [] }
  ]
};
