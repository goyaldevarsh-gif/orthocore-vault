import { fractureTopic } from './factory';

export const forearmShaftFracture = fractureTopic({
  id: 'forearm-shaft-fracture',
  title: 'Forearm Fractures: Both Bones, Monteggia, Galeazzi',
  summary: 'Adult forearm fractures are joint injuries in disguise: fix both bones and always check the elbow and the DRUJ.',
  aliases: ['both bone forearm', 'BBFA', 'radius ulna shaft', 'Monteggia', 'Galeazzi', 'Bado', 'nightstick', 'fracture of necessity', 'forearm compartment syndrome', 'radioulnar synostosis'],
  region: 'Elbow & forearm', order: 5, chapter: 'Ch. 21 Radius and Ulna Shaft Fractures',
  related: ['forearm-orif'],
  glance: [
    'The forearm works as a ring: radius and ulna must keep length, bow and rotation to preserve pronation and supination.',
    'Monteggia = ulna fracture + radial head dislocation. Galeazzi = radial shaft fracture (middle-distal third) + DRUJ disruption. Always look at the elbow and wrist on the X-ray.',
    'Almost all displaced adult forearm fractures are plated. Missed compartment syndrome is the disaster to avoid.'
  ],
  assess: [
    'Pain, deformity, crepitus; check for an open wound (small wounds can expose bone).',
    'Excruciating or unremitting pain, tense compartments or pain on passive finger stretch means compartment syndrome until proven otherwise: see compartment syndrome and call for urgent fasciotomy.',
    'Nerve exam: radial and posterior interosseous nerves (Monteggia), median/anterior interosseous.',
    'X-ray: AP and lateral of the whole forearm including wrist and elbow. The radial head line must point at the capitellum on every view.'
  ],
  classify: { name: 'Descriptive + Bado (Monteggia)', key: 'Describe open or closed, location, comminution, rotation. Bado: I anterior head dislocation with anterior ulna angulation, II posterior, III lateral with ulnar metaphyseal fracture, IV with both-bone fracture.' },
  manage: {
    head: ['Injury', 'Usual treatment'],
    rows: [
      ['Isolated undisplaced ulna shaft (nightstick)', 'Short functional brace or cast and early motion.'],
      ['Displaced both-bone fracture', 'ORIF with plates (3.5 mm compression plates); restore length, alignment and rotation. Separate incisions help avoid synostosis.'],
      ['Monteggia', 'Plate the ulna anatomically; the radial head then reduces in over 90%. Plate on the tension side (dorsal) in Bado II. Casting alone is for children only.'],
      ['Galeazzi', 'ORIF of the radius ("fracture of necessity"); then test the DRUJ: if unstable, pin or repair. Closed treatment loses reduction because of the weight of the hand and muscle pull.'],
      ['Open fracture, bone loss, segmental or failed plate', 'Debridement with consultant decision; locked nail is a described alternative in selected cases.']
    ]
  },
  technique: [
    'Radius: volar Henry approach for most; dorsal (Thompson) for proximal radius. Ulna: along the subcutaneous border.',
    'After plating always test DRUJ stability and the radial head reduction under X-ray.',
    'If the radial head does not reduce after ulna fixation, suspect an inaccurate ulna reduction first; then an interposed annular ligament or entrapped nerve.'
  ],
  aftercare: [
    'Posterior elbow splint 5 to 7 days after Monteggia fixation, then early motion if stable.',
    'Repeat neurovascular checks in the first 24 hours; elevation.'
  ],
  complications: [
    'Compartment syndrome and Volkmann contracture (missed).',
    'Malunion and nonunion: usually infection or technical error. Nonunion is commonest in Bado II.',
    'Nerve injury (radial or posterior interosseous in Bado II/III); explore if no recovery after 3 months.',
    'Post-traumatic radioulnar synostosis (3 to 9%), higher after crush or head injury.'
  ],
  pitfalls: [
    'Treating an isolated radius or ulna fracture without looking at the elbow and wrist: Monteggia and Galeazzi are missed this way.',
    'Casting an adult Monteggia or Galeazzi.',
    'Passing a single large incision over both bones (risk of synostosis).'
  ],
  quiz: [
    { q: 'An adult has an isolated ulna shaft fracture with an angulated ulna. What must be excluded on the X-ray?', options: ['Wrist sprain', 'Radial head dislocation (Monteggia)', 'Scaphoid fracture', 'Clavicle fracture'], answer: 1, explain: 'A proximal ulna fracture with a radial head out of line with the capitellum is a Monteggia lesion.' },
    { q: 'A radial shaft fracture at the junction of middle and distal thirds with a widened DRUJ is:', options: ['Monteggia', 'Galeazzi', 'Colles', 'Essex-Lopresti'], answer: 1, explain: 'Galeazzi: radial shaft + DRUJ disruption; ORIF is needed.' },
    { q: 'After a both-bone plating the forearm pain is increasing and she cannot tolerate passive finger stretch. What is first?', options: ['More analgesia and discharge', 'Suspect compartment syndrome, loosen dressings, measure pressure or go to fasciotomy urgently', 'X-ray in the morning', 'Cast'], answer: 1, explain: 'Pain out of proportion with pain on passive stretch is the key early sign.' }
  ]
});

export const distalRadiusFracture = fractureTopic({
  id: 'distal-radius-fracture',
  title: 'Distal Radius Fractures',
  summary: 'The commonest adult fracture you will reduce: acceptable parameters, closed reduction and splint, and who needs a volar plate.',
  aliases: ['Colles', 'Smith', 'Barton', 'Chauffeur', 'wrist fracture', 'volar locking plate', 'DRUJ', 'sugar tong', 'dinner fork', 'radial inclination', 'volar tilt', 'carpal tunnel'],
  region: 'Wrist & hand', order: 1, chapter: 'Ch. 22 Distal Radius and Ulna Fractures',
  related: ['radiograph-measurements'],
  glance: [
    'Over 90% are Colles-pattern: dorsal angulation, dorsal shift, radial shift and shortening after a fall on a dorsiflexed wrist.',
    'Smith (volar angulation, "garden spade") and volar Barton (rim shear) are unstable and usually need plating.',
    'Intra-articular fractures are common in younger patients after high-energy injury; look for carpal, nerve and DRUJ injuries.'
  ],
  assess: [
    'Dinner-fork deformity, swelling. Median nerve first: sensation in the index and middle fingertips, thenar function; tense or numb hand needs urgent action.',
    'Check the skin (open fracture), the elbow, the DRUJ and the scaphoid.',
    'X-ray: PA and lateral. Measure radial length, radial inclination, volar tilt and articular step-off; look at carpal alignment on the lateral (a line through the radial shaft and a line through the capitate should cross within the carpus).',
    'CT if the joint surface is complex.'
  ],
  classify: { name: 'Eponyms + OTA/AO', key: 'Colles, Smith, Barton, Chauffeur (radial styloid) fractures; AO: extra-articular, partial articular, complete articular. Fragment-specific description (styloid, dorsal ulnar, volar rim, central).' },
  manage: {
    head: ['Situation', 'Usual treatment'],
    rows: [
      ['Undisplaced or stable pattern within acceptable limits', 'Cast or splint (short arm is as good as sugar-tong for many); about 6 weeks; start finger motion at once.'],
      ['Displaced, closed reduction possible', 'Haematoma block or sedation, traction, correct the distal fragment into flexion/ulnar translation, mould a sugar-tong or volar/dorsal slab with MCP joints free, wrist neutral to slight flexion. Recheck X-rays.'],
      ['Acceptable healing in an active healthy adult', 'Radial length within 2 to 3 mm of the opposite wrist; neutral palmar tilt; step-off under 2 mm; radial inclination loss under 5 degrees.'],
      ['Unstable or failed reduction, articular step-off, high energy, DRUJ incongruity, open, associated carpal injury', 'Surgery: usually volar locking plate; K-wires for simple patterns; external fixator or dorsal plate for selected fractures.'],
      ['Low-demand elderly', 'Accept some malunion; cast and early finger/elbow movement.']
    ]
  },
  technique: [
    'Volar (Henry/FCR) approach: through the floor of the FCR sheath, elevate pronator quadratus. Release the carpal tunnel if there is median nerve compression.',
    'Dorsal approach for dorsal fragments (third compartment); radial approach (between first and second compartments) for the styloid.',
    'Avoid placing the volar plate distal to the watershed line and avoid long screws through the dorsal cortex (flexor and extensor tendon rupture). Use a dorsal tangential view to check screw length.',
    'After fixation test DRUJ stability and compare with the opposite side.'
  ],
  aftercare: [
    'Elevate, move fingers, elbow and shoulder from day one.',
    'Cast or splint until union; supervised hand therapy if stiff.',
    'Repeat X-rays at 1 and 2 weeks if treated closed to catch loss of reduction.'
  ],
  complications: [
    'Median nerve dysfunction: loosen the splint and position the wrist neutral; if no improvement, explore and decompress the carpal tunnel.',
    'Extensor pollicis longus rupture (also after non-operative treatment), tendon irritation from plates.',
    'Malunion, nonunion, post-traumatic arthritis, finger and wrist stiffness, complex regional pain syndrome, midcarpal instability.'
  ],
  pitfalls: [
    'Immobilising in extreme flexion (carpal canal pressure and stiff fingers).',
    'Not checking the median nerve before and after reduction.',
    'Missing a scaphoid fracture or a perilunate injury (scapholunate widening).',
    'Casting past the MCP joints (finger stiffness).'
  ],
  quiz: [
    { q: 'A 55-year-old active woman has a displaced Colles fracture. Closed reduction is done, but 1 week later the X-ray shows dorsal tilt again and radial shortening of 6 mm. What now?', options: ['Re-manipulate', 'The fracture is unstable: discuss fixation (volar locking plate)', 'Continue cast', 'Remove the cast'], answer: 1, explain: 'Displacement after closed treatment predicts instability and repeat manipulation seldom works.' },
    { q: 'What position must you avoid when splinting a distal radius fracture?', options: ['Slight flexion', 'Extreme wrist flexion (high carpal canal pressure, stiff fingers)', 'Neutral', 'Free MCP joints'], answer: 1, explain: 'Fractures needing extreme flexion to hold the reduction need fixation instead.' },
    { q: 'Most common tendon complication after distal radius fracture?', options: ['Biceps', 'Extensor pollicis longus rupture', 'Flexor carpi radialis', 'Supraspinatus'], answer: 1, explain: 'EPL rupture can follow non-operative as well as operative treatment.' }
  ]
});

export const scaphoidFracture = fractureTopic({
  id: 'scaphoid-fracture',
  title: 'Scaphoid Fractures',
  summary: 'The wrist fracture that is easy to miss and expensive to lose: snuffbox tenderness, immobilise if suspected, MRI or repeat X-ray, and fix proximal or displaced fractures.',
  aliases: ['snuffbox', 'scaphoid waist', 'proximal pole', 'avascular necrosis', 'scaphoid nonunion', 'thumb spica', 'Herbert', 'occult scaphoid', 'scapholunate'],
  region: 'Wrist & hand', order: 2, chapter: 'Ch. 23 Wrist Fractures (Scaphoid)',
  glance: [
    'Scaphoid is the commonest carpal fracture (about two thirds): 80% waist, 10 to 20% proximal pole, 5% distal pole and tuberosity.',
    'Blood enters distally and dorsally, so waist and proximal fractures depend on union to be revascularised: nonunion and osteonecrosis risk rises the more proximal the fracture.',
    'Initial X-rays can be normal in up to 25%.'
  ],
  assess: [
    'Wrist pain after a fall on the outstretched hand. Tenderness in the anatomical snuffbox or over the volar tubercle; pain on axial thumb compression.',
    'X-ray series: PA in ulnar deviation, lateral, supinated and pronated obliques.',
    'Clinical suspicion and normal films: thumb spica for 1 to 2 weeks, repeat films; if still suspicious, MRI (best) or CT.',
    'Look at the scapholunate angle and the displacement on CT to decide stability.'
  ],
  classify: { name: 'Location + stability', key: 'Location: tuberosity/distal, waist (middle third), proximal pole. Unstable if over 1 mm displacement, over 10 degrees angulation, comminution, scapholunate angle over 60, or intrascaphoid angle over 35 degrees.' },
  manage: {
    head: ['Situation', 'Usual treatment'],
    rows: [
      ['Suspected, normal films', 'Thumb spica 1 to 2 weeks, repeat X-ray; MRI if pain persists.'],
      ['Undisplaced tuberosity or distal third', 'Cast; union expected in 6 to 8 weeks (about 100%).'],
      ['Undisplaced waist', 'Thumb spica cast; union in 8 to 12 weeks (80 to 90%). Many surgeons offer screw fixation for faster return.'],
      ['Proximal pole or unstable or displaced', 'Screw fixation (consultant decision); union takes 12 to 24 weeks; nonunion risk 30 to 40% with casting.'],
      ['Nonunion', 'Open fixation with bone graft.']
    ]
  },
  technique: [
    'Headless compression screw along the central axis of the scaphoid (middle third on both views) gives the best stability and union.',
    'Volar approach between the FCR and radial artery is least damaging to the proximal pole blood supply; percutaneous for minimally displaced fractures.'
  ],
  aftercare: [
    'Short arm thumb spica until union (CT confirms in doubtful cases).',
    'Sport return at about 3 months at the earliest.'
  ],
  complications: [
    'Nonunion, delayed union, malunion (humpback deformity).',
    'Osteonecrosis, especially proximal pole.',
    'Wrist arthritis (SNAC) in long-standing nonunion.',
    'Dorsal radial sensory or palmar cutaneous median nerve injury from surgery.'
  ],
  pitfalls: [
    'Discharging with a "sprain" and no follow-up when snuffbox tenderness is present.',
    'Not warning the patient about nonunion and giving no review plan.',
    'Missing associated perilunate or scapholunate injuries.'
  ],
  quiz: [
    { q: 'A 22-year-old footballer has snuffbox tenderness after a fall; X-rays are normal. What is the right plan?', options: ['Reassure and discharge', 'Thumb spica, review and repeat X-ray at 1 to 2 weeks, MRI if still painful', 'Short arm cast for 6 weeks without review', 'Corticosteroid injection'], answer: 1, explain: 'Initial films miss up to a quarter; immobilise and re-image.' },
    { q: 'Which scaphoid fracture has the highest risk of nonunion and osteonecrosis?', options: ['Distal pole', 'Tuberosity', 'Proximal pole', 'Waist is equal'], answer: 2, explain: 'The more proximal the fracture, the worse the blood supply.' },
    { q: 'A displaced scaphoid waist fracture with an intrascaphoid angle of 40 degrees is:', options: ['Stable', 'Unstable: consider fixation', 'Always united by 6 weeks', 'Distal pole'], answer: 1, explain: 'Intrascaphoid angle over 35 degrees marks an unstable fracture (humpback tendency).' }
  ]
});

export const perilunateInjury = fractureTopic({
  id: 'perilunate-injury',
  title: 'Perilunate & Lunate Dislocations',
  summary: 'High-energy carpal injuries: missed in up to a quarter. Look for the broken Gilula arcs and the scapholunate gap on a PA wrist film; reduce and fix early.',
  aliases: ['perilunate', 'lunate dislocation', 'scapholunate dissociation', 'Mayfield', 'greater arc', 'lesser arc', 'Gilula', 'transscaphoid perilunate', 'carpal dislocation', 'DISI', 'capitate fracture'],
  region: 'Wrist & hand', order: 4, chapter: 'Ch. 23 Wrist Fractures (Carpal instability)',
  related: ['scaphoid-fracture', 'distal-radius-fracture'],
  glance: [
    'The lunate is the keystone of the carpus. Axial load on the extended wrist progressively tears ligaments around the lunate (Mayfield stages), ending in lunate dislocation.',
    'Greater arc injuries go through bone (scaphoid, capitate, triquetrum, radial styloid); lesser arc injuries go through ligaments only. The commonest is a transscaphoid perilunate fracture-dislocation.',
    'Scapholunate gap over 3 mm, or a "wedge-shaped" lunate (spilled teacup sign on lateral), is the clue.'
  ],
  assess: [
    'Painful swollen wrist with tenderness just distal to Lister tubercle; median nerve symptoms (acute carpal tunnel) are common: check and document.',
    'X-ray PA, lateral and oblique: look at Gilula arcs, scapholunate interval over 3 mm, carpal height, triangular lunate on PA, lunate tilt and capitolunate alignment on the lateral. CT for fractures; MRI for ligaments.',
    'Search for associated fractures: scaphoid, capitate, radial styloid, distal radius.'
  ],
  classify: { name: 'Mayfield stages and greater/lesser arc', key: 'Mayfield I scapholunate dissociation, II lunocapitate disruption, III lunotriquetral disruption (perilunate dislocation), IV lunate volar dislocation. Add the fractures for greater arc patterns.' },
  manage: {
    head: ['Situation', 'Usual treatment'],
    rows: [
      ['Acute perilunate or lunate dislocation', 'Urgent closed reduction under anaesthesia (traction, then manipulation) to relieve median nerve pressure, followed by surgery within days: open reduction, repair or fixation of scaphoid and ligaments with pins or screws (hand surgeon).'],
      ['Acute carpal tunnel symptoms', 'Reduce urgently; carpal tunnel release at surgery if symptoms persist.'],
      ['Isolated scapholunate injury (DISI pattern)', 'Specialist assessment; early repair gives the best results; splint meanwhile.']
    ]
  },
  aftercare: [
    'Long-term wrist protection after surgery, supervised hand therapy; counsel about stiffness and arthritis.'
  ],
  complications: [
    'Post-traumatic arthritis (SLAC wrist), carpal instability, scaphoid nonunion or osteonecrosis, median nerve dysfunction, stiffness.'
  ],
  pitfalls: [
    'Missing the injury on lateral film in a swollen wrist.',
    'Treating as "wrist sprain" and delaying referral for weeks.'
  ],
  quiz: [
    { q: 'A motorcyclist has a swollen wrist; the PA film shows a triangular lunate and broken Gilula lines. Diagnosis?', options: ['Perilunate/lunate dislocation', 'Colles fracture', 'Normal', 'Boxer fracture'], answer: 0, explain: 'A triangular lunate and disrupted carpal arcs signal lunate or perilunate dislocation.' },
    { q: 'The commonest perilunate pattern is:', options: ['Transscaphoid perilunate fracture-dislocation', 'Isolated triquetral fracture', 'Hamate hook fracture', 'Pisiform fracture'], answer: 0, explain: 'A greater-arc injury through the scaphoid is the most common pattern.' }
  ]
});
