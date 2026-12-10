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

export const paediatricElbowFractures = fractureTopic({
  id: 'paediatric-elbow-fractures',
  title: 'Paediatric Elbow: Lateral Condyle, Medial Epicondyle, Radial Neck, Pulled Elbow',
  summary: 'The elbow injuries that are not supracondylar: lateral condyle (unstable, easily missed), medial epicondyle and condyle, radial neck, and the nursemaid\'s elbow.',
  aliases: ['lateral condyle child', 'Milch', 'Jakob', 'medial epicondyle child', 'radial neck child', 'nursemaids elbow', 'pulled elbow', 'radial head subluxation', 'fishtail deformity', 'cubitus valgus', 'O\'Brien', 'child elbow dislocation', 'fat pad sign'],
  region: 'Children', order: 3, chapter: 'Ch. 44 Pediatric Elbow',
  related: ['supracondylar-humerus-child', 'paediatric-fracture-principles', 'elbow-dislocation'],
  glance: [
    'Elbow ossification centres appear in a fixed order, so an X-ray of a young child may hide a physeal fracture; use the fat pad sign, the relationship of the radius to the capitellum and, if needed, an arthrogram or MRI.',
    'Lateral condyle fractures are intra-articular physeal injuries; displaced ones are unstable and need fixation. Late treatment risks nonunion and osteonecrosis.',
    'Pulled elbow (age 6 months to 6 years, peak 2 to 3) is an annular ligament subluxation of the radial head after a longitudinal pull: no fracture.'
  ],
  assess: [
    'Swelling over the lateral (condyle) or medial (epicondyle or condyle) side, painful range of motion, pain on resisted wrist extension or flexion; look at the whole arm and wrist (radial neck can refer pain to the wrist).',
    'Neurovascular exam, especially the ulnar nerve in medial injuries.',
    'X-ray: AP, lateral and obliques. A positive posterior fat pad suggests an intra-articular fracture; a medial epicondyle fracture alone is extra-articular with no fat pad. Varus stress view or arthrogram for doubtful cases.'
  ],
  classify: { name: 'Milch/Jakob (lateral condyle), O\'Brien/Wilkins (radial neck)', key: 'Lateral condyle: Milch I (through the capitulotrochlear groove, stable trochlea) and II (into the trochlear apex, unstable, commoner); Jakob stage I undisplaced, II moderate, III complete displacement with rotation and instability. Radial neck: O\'Brien I under 30 degrees, II 30 to 60, III over 60 degrees.' },
  manage: {
    head: ['Injury', 'Usual treatment'],
    rows: [
      ['Lateral condyle, Jakob I (under 2 mm)', 'Posterior splint or long arm cast, elbow at 90 degrees, forearm neutral, 3 weeks, with close X-ray follow-up in the first week to catch displacement.'],
      ['Lateral condyle, stage II', 'Closed reduction (varus force, supination, extension) with percutaneous pinning, confirmed by arthrogram, or open reduction.'],
      ['Lateral condyle, stage III or unstable', 'Open reduction and fixation (two crossed or divergent smooth K-wires); long arm cast 3 to 6 weeks until pin removal. Smooth pins across the physis rarely cause arrest.'],
      ['Lateral condyle presenting late (over 3 to 6 weeks)', 'Consider non-operative care regardless of displacement (high osteonecrosis and stiffness risk with late open reduction).'],
      ['Medial condyle fracture (rare, 8 to 14 years)', 'Salter-Harris IV: anatomic reduction and fixation; often misdiagnosed as an isolated epicondyle fracture in young children.'],
      ['Medial epicondyle', 'Undisplaced or minimal: cast for a short period with early motion. Displaced, trapped in the joint after dislocation, or ulnar nerve symptoms: consultant decision for fixation.'],
      ['Radial neck, O\'Brien I (under 30 degrees)', 'Simple immobilisation; higher angulation needs reduction (closed manipulation, percutaneous or open) by the paediatric team.'],
      ['Pulled elbow (clinical diagnosis, no trauma history of a fall)', 'Reduction by supination and flexion or hyperpronation; the child usually uses the arm again within minutes. No X-ray needed if the story is classic.']
    ]
  },
  aftercare: [
    'Watch for loss of reduction early and for late deformity: cubitus valgus, fishtail deformity, lateral spur, tardy ulnar nerve palsy.',
    'Pin care and removal at 3 to 6 weeks, then active motion.'
  ],
  complications: [
    'Lateral condyle: nonunion or delayed union (over 12 weeks), cubitus valgus with tardy ulnar palsy, lateral overgrowth (cubitus pseudovarus), osteonecrosis with fishtail deformity.',
    'Medial injuries: elbow instability, ulnar nerve entrapment, stiffness.',
    'Radial neck: loss of rotation, radioulnar synostosis (higher with associated injuries), growth disturbance.'
  ],
  pitfalls: [
    'Treating a lateral condyle fracture as a harmless "small chip" and discharging without review.',
    'Calling a medial condyle physeal fracture an epicondyle fracture.',
    'Doing a pulled-elbow reduction when there is a history of a fall and a swollen elbow (X-ray first).'
  ],
  quiz: [
    { q: 'A 6-year-old has a lateral condyle fracture displaced 3 mm. Which is the usual principle?', options: ['Cast and review in 6 weeks', 'Displaced lateral condyle fractures are unstable and need reduction and fixation', 'Excision', 'Figure-of-eight bandage'], answer: 1, explain: 'Displaced lateral condyle fractures (Jakob II and III) are intra-articular and unstable.' },
    { q: 'A 2-year-old cries after being pulled by the hand and holds the arm still and pronated, no swelling. Likely diagnosis?', options: ['Supracondylar fracture', 'Pulled elbow (radial head subluxation)', 'Monteggia', 'Septic arthritis'], answer: 1, explain: 'Longitudinal traction in the 6 month to 6 year age group subluxes the radial head under the annular ligament.' },
    { q: 'A child has a medial elbow injury with a visible positive posterior fat pad and a medial epicondyle fragment only. What should you suspect?', options: ['Medial condyle physeal fracture (intra-articular)', 'Normal', 'Pulled elbow', 'Clavicle fracture'], answer: 0, explain: 'A fat pad sign means an intra-articular fracture; a medial epicondyle fracture alone is extra-articular.' }
  ]
});
