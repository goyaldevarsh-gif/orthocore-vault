import { fractureTopic } from './factory';

export const distalHumerusFracture = fractureTopic({
  id: 'distal-humerus-fracture',
  title: 'Distal Humerus Fractures',
  summary: 'Supracondylar, intercondylar (T/Y) and condylar patterns: when a splint is enough, when to use two plates, and when to think of elbow replacement.',
  aliases: ['supracondylar adult', 'intercondylar', 'T fracture', 'Y fracture', 'bicolumn', 'dual plating', 'elbow fracture', 'capitellum', 'olecranon osteotomy', 'total elbow'],
  region: 'Elbow & forearm', order: 1, chapter: 'Ch. 17 Distal Humerus Fractures',
  glance: [
    'Extra-articular supracondylar is the commonest pattern; intercondylar (T or Y) is second and is usually comminuted.',
    'Intercondylar fractures follow a blow to the back of a flexed elbow: the ulna drives into the trochlea and splits the columns.',
    'Muscle pull at the flexor and extensor origins rotates the articular fragments, so closed reduction rarely holds.'
  ],
  assess: [
    'Swollen, deformed elbow. Check skin carefully for an open wound (posterior skin is thin).',
    'Neurovascular exam before any splint: ulnar, radial, median and anterior interosseous function, radial pulse, capillary refill.',
    'X-ray: AP and lateral of the elbow, plus the whole humerus and forearm. Traction views or CT with 3D reconstruction help planning in intra-articular patterns.',
    'Ask about age, bone quality, hand dominance and function before choosing treatment.'
  ],
  classify: { name: 'OTA/AO and descriptive', key: 'Describe it as extra-articular (supracondylar), partial articular (condylar, capitellum, trochlea) or complete articular (intercondylar, bicolumn). Look for a metaphyseal split and count the articular fragments.' },
  manage: {
    head: ['Situation', 'Usual treatment'],
    rows: [
      ['Undisplaced or minimally displaced supracondylar', 'Posterior long-arm splint at 90 degrees or more with forearm neutral; hinged brace and motion from 1 to 2 weeks; stop protection at about 6 weeks when healing is seen. Check X-ray often for lost reduction.'],
      ['Displaced supracondylar, vascular injury, open fracture, or reduction cannot be held', 'Surgery: usually plate fixation of the columns.'],
      ['Intercondylar or bicolumn, reconstructible', 'ORIF aimed at restoring the joint surface and fixing it to the shaft: screws plus two plates (medial and posterolateral at 90 degrees to each other, or two on either column). Start early motion unless fixation is poor.'],
      ['Elderly, osteoporotic, very comminuted', 'Consider total elbow replacement (cemented, semiconstrained) or non-operative "bag of bones": collar and cuff for a painless pseudarthrosis that allows motion.'],
      ['Condylar fracture (rare in adults)', 'Displaced ones need ORIF to restore the joint surface.']
    ]
  },
  technique: [
    'Position: supine with arm across the chest (needs an assistant), lateral, or prone (arm free on a support, good posterior access).',
    'Always find and protect the ulnar nerve. Triceps-splitting and paratricipital approaches give limited joint view and suit extra-articular fractures; olecranon osteotomy or triceps-reflecting (TRAP) exposures give the joint for intra-articular fractures.',
    'Goals: restore articular congruity, then secure the joint block to the shaft with stable column fixation.',
    'Non-operative cast treatment of displaced intercondylar fractures is the "worst of both worlds": poor reduction and long stiffness.'
  ],
  aftercare: [
    'Early elbow motion once fixation allows; long immobilisation gives stiffness.',
    'Check wound and ulnar nerve at each visit; repeat X-rays to confirm the reduction has not slipped.'
  ],
  complications: [
    'Post-traumatic arthritis from the original joint injury or incomplete reduction.',
    'Fixation failure related to comminution and weak construct; nonunion of an osteotomy (5 to 15%).',
    'Stiffness (loss of extension), heterotopic bone, infection.',
    'Nerve injury up to 15%; the ulnar nerve is the one most often hurt during exposure.'
  ],
  pitfalls: [
    'Skipping the ulnar nerve exam before surgery, then being blamed for a palsy.',
    'Too little fixation in the metaphysis and too long in plaster.',
    'Treating a comminuted osteoporotic fracture as if it must be anatomically fixed when replacement would give a quicker functional elbow.'
  ],
  quiz: [
    { q: 'A 28-year-old falls on a flexed elbow. X-ray shows a T-shaped intercondylar fracture. Which plan best matches the goals of treatment?', options: ['Long arm cast for 6 weeks', 'ORIF with two plates to restore the joint surface and secure the columns, then early motion', 'Bag-of-bones collar and cuff', 'Excision of the fragments'], answer: 1, explain: 'In a young adult with a reconstructible fracture the aim is joint restoration plus stable column fixation, with early motion.' },
    { q: 'Which nerve is most often injured during surgical exposure of the distal humerus?', options: ['Median', 'Radial', 'Ulnar', 'Musculocutaneous'], answer: 2, explain: 'The ulnar nerve lies behind the medial epicondyle and is the one to identify and protect.' },
    { q: 'A 82-year-old with osteoporosis has a comminuted intercondylar fracture. What option is reasonable besides ORIF?', options: ['Total elbow replacement or non-operative management', 'Hemiarthroplasty of the shoulder', 'Fusion in all cases', 'Ignore it'], answer: 0, explain: 'In elderly osteoporotic comminuted fractures, elbow replacement or a bag-of-bones approach are accepted choices; discuss with the on-call orthopaedic consultant.' }
  ]
});

export const elbowDislocation = fractureTopic({
  id: 'elbow-dislocation',
  title: 'Elbow Dislocation & Terrible Triad',
  summary: 'Reduce, check stability through the arc, and spot the fracture-dislocation patterns (terrible triad, varus posteromedial, Monteggia-type) that need surgery.',
  aliases: ['elbow dislocated', 'posterior elbow dislocation', 'terrible triad', 'coronoid fracture', 'Regan Morrey', 'LCL', 'posterolateral rotatory instability', 'Hori circle', 'hinged brace'],
  region: 'Elbow & forearm', order: 2, chapter: 'Ch. 18 Elbow Fractures and Dislocations',
  glance: [
    'Usually a fall on the outstretched hand, giving a posterior dislocation with injury of the capsule and ligaments from lateral to medial (Hori circle).',
    'Simple dislocation has no fracture. Fracture-dislocation (radial head, coronoid, olecranon) is unstable and usually needs surgery.',
    'Terrible triad = posterior dislocation + radial head fracture + coronoid fracture. Even a small coronoid piece raises instability sharply.'
  ],
  assess: [
    'Neurovascular exam before and after reduction: brachial artery and median or ulnar nerve are the usual victims. Record it.',
    'Absent radial pulse with a warm pink hand may be spasm; a poorly perfused hand after reduction needs urgent vascular help and angiography in theatre without delay.',
    'Massive swelling: serial exams for compartment syndrome.',
    'X-ray before and after reduction. Look for small bone flecks (coronoid, radial head, epicondyles). CT if a fracture is suspected.',
    'Check the wrist and the DRUJ: a radial head fracture with forearm pain may be an Essex-Lopresti injury.'
  ],
  classify: { name: 'Direction + Regan-Morrey (coronoid)', key: 'Regan-Morrey: type I tip avulsion, type II up to 50% of the coronoid, type III over 50%. Patterns: posterolateral rotatory, varus posteromedial (anteromedial facet fracture), and transolecranon fracture-dislocation.' },
  manage: {
    head: ['Situation', 'Usual treatment'],
    rows: [
      ['Simple dislocation', 'Reduce with sedation: correct medial or lateral shift, then longitudinal traction and flexion. Recheck nerves and pulse. Test stability through the arc. Stable: splint at 90 degrees, then a hinged brace after 3 to 5 days with protected motion.'],
      ['Unstable only in the last 30 degrees of extension', 'Pronate the forearm and test again. If pronation holds it, splint at 90 degrees in pronation, then a hinged brace that keeps pronation.'],
      ['Unstable beyond 30 degrees of flexion, re-dislocates, or has an unstable fracture', 'Surgery: repair the lateral ligament (LCL) first, reassess, then MCL or hinged external fixator if still unstable.'],
      ['Terrible triad', 'Surgery in most: fix the coronoid or repair the anterior capsule, fix or replace the radial head, repair the LCL. Add MCL repair or hinged fixator if still unstable. Radial head excision alone is contraindicated.'],
      ['Varus posteromedial or olecranon fracture-dislocation', 'Surgery: restore the trochlear notch (coronoid and olecranon) with plates; fix the radial head if present.']
    ]
  },
  aftercare: [
    'Do not immobilise beyond about 2 weeks: stiffness is the rule.',
    'Hinged brace for 6 weeks with progressive extension and rotation as stability permits; then stretching. Motion and strength can take 3 to 6 months.',
    'Check X-rays closely in the first weeks for a subtle subluxation.'
  ],
  complications: [
    'Stiffness (very common), heterotopic ossification, recurrent instability.',
    'Ulnar nerve injury (commonest nerve); exploration if function worsens or severe pain, or no recovery by 3 months after EMG.',
    'Brachial artery injury; compartment syndrome and Volkmann contracture.',
    'Post-traumatic arthritis, especially after fracture-dislocation.'
  ],
  pitfalls: [
    'Not rechecking the pulse and nerves after reduction.',
    'Accepting a reduction that is not concentric on the lateral X-ray; a small flake may be a coronoid fracture.',
    'Excising the radial head alone in a fracture-dislocation: it leads to recurrent instability.',
    'Long plaster immobilisation (stiffness).'
  ],
  quiz: [
    { q: 'A posterior elbow dislocation is reduced and the X-ray shows a small coronoid tip fragment plus a comminuted radial head fracture. What is this?', options: ['Simple dislocation', 'Terrible triad injury', 'Monteggia', 'Essex-Lopresti'], answer: 1, explain: 'Dislocation + radial head + coronoid fracture is the terrible triad and is usually unstable.' },
    { q: 'After closed reduction, the elbow redislocates when extended past 40 degrees of flexion. What does that suggest?', options: ['Continue the cast', 'Instability beyond 30 degrees of flexion: consider surgery (LCL repair, fixator)', 'Excise the radial head', 'Stop motion for 6 weeks'], answer: 1, explain: 'Elbows unstable beyond 30 degrees flexion should be considered for operative management.' },
    { q: 'How long should a stable simple dislocation stay immobilised before motion starts?', options: ['6 weeks', '3 to 5 days in a splint then hinged brace with protected motion', '3 months', 'Never'], answer: 1, explain: 'Early protected motion avoids stiffness; immobilisation should not go much beyond 2 weeks.' }
  ]
});

export const olecranonFracture = fractureTopic({
  id: 'olecranon-fracture',
  title: 'Olecranon Fractures',
  summary: 'The extensor mechanism fracture: when to splint, when tension band wiring is enough, and when to use a plate.',
  aliases: ['olecranon', 'tension band', 'proximal ulna', 'triceps avulsion', 'Mayo olecranon', 'Schatzker olecranon', 'transolecranon'],
  region: 'Elbow & forearm', order: 3, chapter: 'Ch. 19 Olecranon Fractures',
  glance: [
    'The olecranon is subcutaneous; fractures are often from a fall on the elbow or a violent triceps pull.',
    'Any displaced fracture disrupts the extensor mechanism: the patient cannot extend against gravity.',
    'The key question: simple transverse fracture (tension band) or fracture-dislocation or distal extension (plate)?'
  ],
  assess: [
    'Look for an open wound (thin skin), a palpable gap, and inability to extend the elbow against gravity.',
    'Ulnar nerve exam. Check for a radial head or coronoid injury and an elbow dislocation.',
    'X-ray: true lateral is the key view. CT if comminuted or an associated fracture-dislocation is suspected.'
  ],
  classify: { name: 'Mayo / Schatzker', key: 'Mayo: displaced or not, comminuted or not, and stable or not. Schatzker: transverse, transverse-impacted, oblique, comminuted, oblique-distal, fracture-dislocation. Distal to the coronoid or unstable = plate.' },
  manage: {
    head: ['Fracture', 'Usual treatment'],
    rows: [
      ['Undisplaced / low demand older patient', 'Posterior splint or long arm cast at 45 to 90 degrees; X-ray at 5 to 7 days; protected motion from about 3 weeks, avoiding resisted extension past 90 degrees.'],
      ['Displaced simple transverse fracture proximal to coronoid', 'Tension band wiring with two parallel K-wires (preferably into the anterior cortex), or an intramedullary lag screw with or without tension band.'],
      ['Comminuted, oblique, fracture extending past the coronoid, or Monteggia pattern', 'Contoured proximal ulna plate (locking helps).'],
      ['Transolecranon fracture-dislocation', 'Plate fixation and restore the coronoid and the elbow stability.']
    ]
  },
  technique: [
    'Position: supine with arm across chest, lateral or prone. Direct posterior incision.',
    'Tension band converts tensile forces to compression and works only for non-comminuted fractures proximal to the coronoid. Wires in the anterior cortex resist back-out, but too long they block forearm rotation and can irritate the anterior interosseous nerve.',
    'IM screw: must be long enough to engage the canal; beware ulnar bow shifting the fracture.'
  ],
  aftercare: [
    'Start elbow motion early (about 1 week after fixation if stable).',
    'Hardware prominence is common; warn the patient about possible implant removal.'
  ],
  complications: [
    'Prominent or painful hardware and wire migration.',
    'Stiffness, ulnar neuropathy, nonunion, post-traumatic arthritis.'
  ],
  pitfalls: [
    'Using a tension band for a comminuted fracture or one that extends distal to the coronoid.',
    'Missing an associated radial head fracture or dislocation.',
    'Wires too long (rotation block).'
  ],
  quiz: [
    { q: 'A man cannot extend his elbow against gravity after falling on it. X-ray shows a 1 cm gap in a simple transverse olecranon fracture. What is the principle?', options: ['Splint 6 weeks', 'Disrupted extensor mechanism: fix, usually with tension band wiring or a plate', 'Excise and ignore', 'Hinged brace only'], answer: 1, explain: 'Any displaced olecranon fracture with loss of extension needs fixation to restore the mechanism.' },
    { q: 'Which pattern needs a plate rather than a tension band?', options: ['Simple transverse proximal to the coronoid', 'Comminuted fracture or one that extends distal to the coronoid', 'Undisplaced', 'Avulsion of the tip'], answer: 1, explain: 'Tension band fails when comminuted or when distal to the coronoid; use a plate.' }
  ]
});

export const radialHeadFracture = fractureTopic({
  id: 'radial-head-fracture',
  title: 'Radial Head & Neck Fractures',
  summary: 'Mason types, the aspiration test for a block to motion, and when to fix, replace or leave alone.',
  aliases: ['radial head', 'radial neck', 'Mason', 'Greenspan view', 'Essex-Lopresti', 'fat pad sign', 'radial head replacement', 'safe zone'],
  region: 'Elbow & forearm', order: 4, chapter: 'Ch. 20 Radial Head and Neck Fractures',
  glance: [
    'Fall on the outstretched hand; the radial head hits the capitellum. Often part of a bigger elbow injury.',
    'Isolated nondisplaced and many displaced fractures without a block to motion do well with early motion.',
    'Always look for Essex-Lopresti (wrist or DRUJ pain) and elbow instability.'
  ],
  assess: [
    'Lateral elbow tenderness, effusion, pain on forearm rotation.',
    'Examine wrist and DRUJ: tenderness suggests an interosseous ligament injury (Essex-Lopresti).',
    'Test MCL stability when the head is badly broken.',
    'Aspirate the haemarthrosis and inject lidocaine to test for a mechanical block to rotation.',
    'X-ray: AP, lateral, and Greenspan (45 degrees cephalad). A raised posterior fat pad suggests an occult fracture.'
  ],
  classify: { name: 'Mason (modified)', key: 'I nondisplaced; II marginal fracture with displacement; III comminuted whole head; IV with elbow dislocation.' },
  manage: {
    head: ['Mason type', 'Usual treatment'],
    rows: [
      ['I, and II without a block to motion', 'Sling and early motion within 24 to 48 hours as pain allows. Consider aspiration for pain relief.'],
      ['II with a block to rotation, or fragment over 2 mm displaced and over 25% of the head', 'ORIF with one or two small screws within the safe zone (the 90 degree arc between radial styloid and Lister tubercle).'],
      ['III in an unstable elbow or forearm, or comminuted', 'Prosthetic radial head replacement. ORIF only if two simple fragments.'],
      ['IV (with dislocation)', 'Treat as fracture-dislocation of the elbow: head fixation or replacement plus LCL repair; never excision alone.']
    ]
  },
  technique: [
    'Kocher or Kaplan lateral exposure, protect the LCL complex.',
    'Hardware only in the safe zone so it does not impinge in the DRUJ.',
    'Metallic implants are preferred over silicone spacers.'
  ],
  complications: [
    'Stiffness and loss of rotation; post-traumatic arthritis.',
    'Proximal migration of the radius if the head is excised and the interosseous ligament is disrupted.',
    'Painful hardware, nonunion, instability.'
  ],
  pitfalls: [
    'Missing the Essex-Lopresti injury because the wrist is not examined.',
    'Excising the head in a fracture-dislocation.',
    'Not testing for a block with lidocaine before deciding operative versus conservative.'
  ],
  quiz: [
    { q: 'A woman has a Mason II radial head fracture. After lidocaine injection she can fully rotate her forearm. What is the usual plan?', options: ['Surgery', 'Sling and early motion', 'Excision', 'Long arm cast for 6 weeks'], answer: 1, explain: 'No block to motion means non-operative treatment with early range of motion.' },
    { q: 'What is the commonly cited safe zone for plates on the radial head?', options: ['Anterior', 'The 90 degree arc between radial styloid and Lister tubercle', 'Medial', 'Anywhere'], answer: 1, explain: 'Hardware elsewhere impinges on the proximal radioulnar joint.' },
    { q: 'Forearm pain at the DRUJ after a radial head fracture suggests:', options: ['Nothing', 'Essex-Lopresti lesion', 'Colles fracture', 'Mason I'], answer: 1, explain: 'Radial head fracture plus interosseous ligament and DRUJ disruption.' }
  ]
});
