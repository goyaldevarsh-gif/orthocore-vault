import { fractureTopic } from './factory';

export const paediatricFractureBasics = fractureTopic({
  id: 'paediatric-fracture-principles',
  title: 'Paediatric Fractures: Principles & Salter-Harris',
  summary: 'Children remodel, but not rotation and not at the physis: Salter-Harris types, acceptable deformity by age, buckle and greenstick fractures, and the signs of child abuse you must not miss.',
  aliases: ['children fracture', 'paediatric', 'pediatric', 'Salter-Harris', 'physeal injury', 'growth plate', 'greenstick', 'buckle', 'torus', 'remodelling', 'non-accidental injury', 'child abuse', 'growth arrest', 'plastic deformation'],
  region: 'Children', order: 2, chapter: 'Ch. 42 Pediatric Orthopaedic Surgery: General Principles; Ch. 43 Pediatric Shoulder; Ch. 45 Pediatric Forearm',
  related: ['supracondylar-humerus-child', 'femur-shaft-child'],
  glance: [
    'The younger the child, the greater the remodelling potential, so absolute anatomical reduction matters less than in adults. Rotation does not remodel. Angulation near a physis remodels best.',
    'Physeal injuries are 15 to 30% of childhood fractures; the hypertrophic zone is the weak point. Ligaments are stronger than the physis, so a "sprain" in a child is often a physeal fracture.',
    'Always think of non-accidental injury when the story does not fit the fracture.'
  ],
  assess: [
    'Children cannot localise: examine the whole limb and the joints above and below. Explain to the child, stop when they ask.',
    'Neurovascular exam before and after any manipulation. Look for compartment syndrome in the irritable, non-verbal child with a crush injury (increasing analgesia need, agitation).',
    'X-rays: orthogonal views including the joint above and below; comparison views only if in doubt. Posterior fat pad at the elbow is a "soft sign" of an occult fracture.',
    'Child abuse red flags: transverse femur fracture under 1 year, transverse humerus under 3 years, metaphyseal corner fractures, history inconsistent with the injury, unwitnessed injury, multiple fractures at different healing stages, bruises of different ages. Admit and involve social services/safeguarding; do not discharge.'
  ],
  classify: { name: 'Salter-Harris (physeal)', key: 'I: separation through the physis. II: through the physis with a metaphyseal fragment (commonest). III: through the physis and epiphysis (intra-articular). IV: through the epiphysis, physis and metaphysis. V: crush of the physis (often diagnosed in retrospect). Types III and IV need anatomic reduction.' },
  manage: {
    head: ['Fracture type', 'Usual approach'],
    rows: [
      ['Torus (buckle)', 'Stable, impacted. Removable splint or short cast 3 to 4 weeks, no manipulation needed.'],
      ['Greenstick', 'Reduce if angulated. Mould a well-padded cast; completing the fracture in a controlled way reduces recurrence of deformity.'],
      ['Plastic deformation', 'Under 4 years or under 20 degrees: often remodels (long arm cast 4 to 6 weeks). Correct if it blocks reduction, blocks rotation over 4 years, or over 20 degrees (anaesthesia needed).'],
      ['Salter-Harris I and II, undisplaced', 'Cast; warn of growth disturbance risk and review to detect growth arrest.'],
      ['Salter-Harris III and IV displaced', 'Anatomic reduction (often open or percutaneous) and smooth pin or screw fixation not crossing the physis where possible.'],
      ['Proximal humerus (example of age-based tolerance)', 'Acceptable angulation about 70 degrees at 1 to 4 years, 40 to 45 degrees at 5 to 12, 15 to 20 degrees at 12 to maturity.'],
      ['Forearm shaft or distal third', 'Closed reduction and well-moulded long arm cast (oval, interosseous mould), bivalved if swelling; cast 4 to 8 weeks. Acceptable: bayonet up to 1 cm if under 8 to 10 years, no rotational deformity; 10 degrees of malreduction in the middle third costs 20 to 30 degrees of rotation. Fix if unstable, open, floating elbow, over 10 years with residual angulation.']
    ]
  },
  aftercare: [
    'Review at 1 week for loss of reduction in manipulated fractures; physeal injuries need follow-up for 6 to 12 months for arrest.',
    'Always bivalve a cast after reduction to protect against compartment syndrome.'
  ],
  complications: [
    'Growth arrest or bar (crush, displaced physeal injury), limb length inequality, angular deformity.',
    'Refracture (about 5% after forearm fractures), malunion, synostosis (rare), compartment syndrome, nerve injury (median, ulnar, PIN).',
    'Ipsilateral supracondylar fracture with forearm fracture ("floating elbow") raises compartment syndrome risk.'
  ],
  pitfalls: [
    'Attributing a limp or arm pain to "sprain" without X-ray.',
    'Missing safeguarding red flags.',
    'Accepting rotational deformity "because children remodel".',
    'Forgetting to bivalve the cast.'
  ],
  quiz: [
    { q: 'A 10-month-old has a transverse femoral shaft fracture and the parents give a vague story. What do you do?', options: ['Cast and discharge', 'Treat the fracture and consider non-accidental injury: admit, safeguarding referral, skeletal survey', 'Reassure', 'Skip X-ray'], answer: 1, explain: 'A transverse femur fracture under 1 year is a red flag for abuse.' },
    { q: 'A 12-year-old falls from a trampoline, ankle tender over the distal tibia physis, X-ray looks normal. Likely diagnosis?', options: ['Sprain only', 'Salter-Harris I fracture of the physis: immobilise and review', 'Torus', 'Osteomyelitis'], answer: 1, explain: 'Ligaments are stronger than the physis, so physeal injuries often have normal early X-rays.' },
    { q: 'Which Salter-Harris types need anatomic reduction because they cross the joint surface?', options: ['I and II', 'III and IV', 'Only V', 'None'], answer: 1, explain: 'III and IV cross the articular surface and physis.' }
  ]
});
