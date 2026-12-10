import { fractureTopic } from './factory';

export const ankleFracture = fractureTopic({
  id: 'ankle-fracture',
  title: 'Ankle Fractures',
  summary: 'Reduce a dislocated ankle at once, read the mortise, decide stable or unstable (fibula level, medial clear space, syndesmosis, posterior malleolus), and time surgery to the soft tissues.',
  aliases: ['malleolus', 'Weber', 'Danis-Weber', 'Lauge-Hansen', 'bimalleolar', 'trimalleolar', 'syndesmosis', 'Maisonneuve', 'posterior malleolus', 'medial clear space', 'talar tilt', 'ankle dislocation', 'ankle splint'],
  region: 'Leg & ankle', order: 2, chapter: 'Ch. 38 Ankle Fractures',
  related: ['slabs-and-casts'],
  glance: [
    'The ankle is a congruent mortise: a 1 mm lateral talar shift cuts contact area by about 40%, so anatomic reduction matters.',
    'Supination-external rotation is the commonest pattern (40 to 75% of malleolar fractures).',
    'The higher the fibular fracture, the more likely the syndesmosis is torn.'
  ],
  assess: [
    'Document pulses, sensation and the skin (blisters, open wounds) before and after reduction. Palpate the whole fibula up to the knee (Maisonneuve) and do the squeeze test about 5 cm above the ankle.',
    'A clinically dislocated ankle is reduced and splinted at once, before X-ray, to protect the skin, vessels and talar dome.',
    'X-ray: AP, lateral and mortise (foot 15 to 20 degrees internally rotated). Abnormal: medial clear space over 4 to 5 mm, tibiofibular overlap under 10 mm (AP) or 1 cm (mortise), clear space over 5 mm, talar tilt over 2 mm, shortened fibula.',
    'Stress views (external rotation or gravity) for an isolated fibula fracture with suspected deltoid injury; CT for plafond or posterior malleolus fragments; MRI for occult ligament or cartilage injury.'
  ],
  classify: { name: 'Danis-Weber (and Lauge-Hansen)', key: 'Weber A: fibula below the syndesmosis. B: at the syndesmosis (50% have anterior syndesmotic ligament disruption). C: above, with syndesmosis disruption and medial injury (includes Maisonneuve). Lauge-Hansen names foot position and force: SAD, SER, PAB, PER.' },
  manage: {
    head: ['Situation', 'Usual treatment'],
    rows: [
      ['Acute care for any displaced fracture or dislocation', 'Reduce early with the lower leg hanging off the bed, hindfoot pulled distally and anteriorly (no forced dorsiflexion, which pushes the talus back), then well-padded posterior slab with a U-shaped stirrup. Elevate; post-reduction X-ray.'],
      ['Stable undisplaced, intact syndesmosis', 'Short leg cast or boot; weight bearing as tolerated.'],
      ['Displaced but stable after closed reduction with intact mortise', 'Splint for swelling, then long leg cast for rotational control with serial X-rays; high risk of slip, so many surgeons fix.'],
      ['Unstable, talar shift or wide mortise, cannot hold reduction, medial clear space persistently widened', 'ORIF once swelling settles (usually 5 to 10 days): lateral malleolus lag screw or plate (length and rotation of the fibula), medial malleolus screws or tension band, posterior malleolus if over 25% of the joint or over 2 mm displaced or persistent subluxation.'],
      ['Syndesmotic instability after fixing both malleoli', 'Reduce the tibiofibular joint (clamp) and fix with one or two trans-syndesmotic screws 1.5 to 2 cm above the plafond, or suture-button; check fibular length and rotation first.'],
      ['Open fracture, or severe swelling and soft tissue damage', 'Urgent theatre debridement per the open fracture pathway; external fixation to hold alignment until the soft tissues allow definitive fixation.']
    ]
  },
  technique: [
    'Fibula distal to the syndesmosis: lag screw, intramedullary screw, or K-wires with tension band. At or above the syndesmosis: lag screw plus plate (or nail).',
    'Posterior malleolar fixation can restore syndesmotic stability (the PITFL stays attached), done by an anterior-to-posterior screw or posterior plate.',
    'Test the syndesmosis with a lateral hook pull or external rotation stress under the image intensifier.',
    'Avoid a tourniquet where possible; it adds swelling and reperfusion injury.'
  ],
  aftercare: [
    'Bulky dressing with a plaster splint after surgery; weight bearing guided by fracture pattern, stability and compliance.',
    'Syndesmotic screws: discuss the weight-bearing timing and screw removal or breakage with the consultant.'
  ],
  complications: [
    'Wound problems: skin necrosis about 3%; operating through blisters more than doubles complications.',
    'Malunion: shortened or malrotated fibula, widened medial clear space or large posterior malleolar fragment predict poor outcome.',
    'Nonunion is rare (medial malleolus), post-traumatic arthritis, stiffness, syndesmotic malreduction.'
  ],
  pitfalls: [
    'Missing a Maisonneuve injury because the knee and proximal fibula were not examined.',
    'Accepting a lateral talar shift: even 1 mm matters.',
    'Operating on blistered swollen skin on day one.',
    'Forced dorsiflexion during reduction.'
  ],
  quiz: [
    { q: 'A woman twists her ankle and has medial ankle pain, a normal-looking fibula at the ankle, but tenderness at the proximal fibula. What injury must you suspect?', options: ['Weber A', 'Maisonneuve (high fibula fracture with syndesmosis and medial injury)', 'Stress fracture', 'Calcaneal fracture'], answer: 1, explain: 'Maisonneuve is a pronation-external rotation injury with a proximal fibula fracture.' },
    { q: 'Which finding on the mortise view indicates lateral talar shift?', options: ['Medial clear space over 4 to 5 mm', 'Medial clear space of 2 mm', 'Talocrural angle 12 degrees', 'Tibiofibular overlap of 12 mm'], answer: 0, explain: 'A widened medial clear space means the talus has shifted laterally and the deltoid or medial malleolus has failed.' },
    { q: 'A dislocated ankle with a pale foot arrives in the ED. What first?', options: ['Wait for the X-ray', 'Reduce and splint at once, then recheck pulses and X-ray', 'Cast', 'Elevate only'], answer: 1, explain: 'Clinically dislocated ankles are reduced before X-ray to protect skin, vessels and cartilage.' }
  ]
});

export const pilonFracture = fractureTopic({
  id: 'pilon-fracture',
  title: 'Tibial Pilon Fractures',
  summary: 'High-energy distal tibial articular fractures: stage them. Span and fix the fibula first, wait for the soft tissue, then reconstruct the joint with low-profile implants.',
  aliases: ['pilon', 'plafond', 'distal tibia intra-articular', 'Ruedi Allgower', 'spanning external fixator', 'staged fixation', 'distal tibia fracture', 'AO 43'],
  region: 'Leg & ankle', order: 3, chapter: 'Ch. 38 Ankle Fractures (Pilon section)',
  glance: [
    'Axial load drives the talus into the tibial plafond: articular comminution, metaphyseal impaction and a poor skin envelope.',
    'Soft tissue condition decides timing, not the fracture. Fixing too early through swollen skin gives wound breakdown and infection.',
    'Fibular length and tibial articular reconstruction are the two goals; the metaphysis is bridged and grafted.'
  ],
  assess: [
    'Look for open wounds, blisters, tense swelling, compartment syndrome and neurovascular injury. Check the spine and calcaneus in falls from height.',
    'X-ray: ankle series and tibia full length. CT after spanning external fixation (ligamentotaxis makes the fragments easier to read) for planning.'
  ],
  classify: { name: 'Rüedi-Allgöwer and AO/OTA 43', key: 'Rüedi I nondisplaced cleavage, II displaced with minimal impaction, III displaced with significant articular comminution and metaphyseal impaction. The AO/OTA 43 grouping is used more now.' },
  manage: {
    head: ['Situation', 'Usual treatment'],
    rows: [
      ['Nondisplaced, or severely debilitated patient', 'Long leg cast about 6 weeks then brace and motion. Manipulation of intra-articular fragments seldom works; reduction loss is common and soft tissue cannot be watched in a cast.'],
      ['High-energy displaced', 'Stage 1: spanning external fixator (restores length, partially reduces) with fibula fixation if the soft tissue allows. Stage 2 after about 7 to 21 days when the skin wrinkles return: definitive fixation.'],
      ['Definitive options', 'Articular reduction by limited approaches and forceps, then plate (low-profile, pre-contoured, mini-fragment screws, avoid anteromedial incisions, percutaneous insertion) or ring or hybrid fixator; graft metaphyseal defects.'],
      ['Open fracture or severe soft tissue injury', 'Urgent debridement per the open fracture pathway, joint-spanning external fixation, early soft tissue cover.']
    ]
  },
  technique: [
    'Maintain fibular length and stability to reduce the lateral tibial column, then rebuild the joint from posterior to anterior.',
    'Use indirect reduction and minimal soft tissue stripping.',
    'Grafting of metaphyseal defects with an osteoconductive material is indicated.'
  ],
  aftercare: [
    'Elevation, early ankle motion once wounds allow, non-weight-bearing until healing signs.',
    'Look for wound edge necrosis at every dressing change.'
  ],
  complications: [
    'Wound breakdown and deep infection: the classic problem.',
    'Malunion or nonunion, post-traumatic ankle arthritis (very common), stiffness.',
    'Compartment syndrome, nerve or vessel injury.'
  ],
  pitfalls: [
    'Definitive plating on day 1 through blistered, swollen skin.',
    'Not fixing the fibula or leaving it short, which drives varus.',
    'Missing associated calcaneus or spinal injury after a fall from height.'
  ],
  quiz: [
    { q: 'A 40-year-old falls from a ladder: displaced comminuted pilon fracture with a swollen blistered ankle. What is the standard plan?', options: ['Immediate ORIF with anteromedial plate', 'Spanning external fixator now, definitive fixation in 1 to 3 weeks when the soft tissues allow', 'Cast for 12 weeks', 'Primary fusion'], answer: 1, explain: 'Staged treatment protects the soft tissue envelope.' },
    { q: 'Which clue tells you soft tissues are ready for definitive surgery?', options: ['Skin wrinkles reappear and blisters resolve', 'The patient asks', 'A fixed number of days only', 'Elevated CRP'], answer: 0, explain: 'The wrinkle sign shows swelling has settled.' }
  ]
});

export const calcaneusFracture = fractureTopic({
  id: 'calcaneus-fracture',
  title: 'Calcaneus Fractures',
  summary: 'Axial-load injury: check the Böhler angle and look for the spine and the other heel; fix displaced posterior-facet fractures within 3 weeks once the wrinkle sign appears.',
  aliases: ['os calcis', 'heel fracture', 'Bohler angle', 'Gissane angle', 'Sanders', 'Essex-Lopresti calcaneus', 'sinus tarsi approach', 'extended lateral approach', 'tongue type', 'joint depression', 'anterior process'],
  region: 'Foot', order: 1, chapter: 'Ch. 39 Calcaneus Fractures',
  glance: [
    'The most common tarsal fracture, usually a fall from height. 25 to 30% are extra-articular.',
    'Intra-articular fractures split the calcaneus through the posterior facet into a sustentacular (anteromedial) fragment and a tuberosity fragment that goes into varus.',
    'Outcomes are guarded: even after good treatment, chronic pain and disability can persist. Treatment remains controversial.'
  ],
  assess: [
    'Heel swelling, widening and bruising, blisters; check the skin carefully and for compartment syndrome of the foot (pain on passive toe extension).',
    'Look for associated injuries: other calcaneus, lumbar spine, tibial plateau, pilon.',
    'X-ray: lateral, axial (Harris) and Broden views; the lateral shows flattening of the Böhler angle (normal about 20 to 40 degrees) and the critical angle of Gissane. CT with coronal, sagittal and axial cuts is standard for intra-articular fractures.'
  ],
  classify: { name: 'Extra-articular versus intra-articular (Essex-Lopresti, Sanders CT)', key: 'Extra-articular: anterior process, medial process, sustentaculum, body, tuberosity avulsion. Intra-articular: joint depression versus tongue type (Essex-Lopresti); Sanders types I to IV on the coronal CT by number of posterior facet fragments.' },
  manage: {
    head: ['Situation', 'Usual treatment'],
    rows: [
      ['Nondisplaced or minimally displaced', 'Bulky Jones dressing, then supportive boot locked in neutral to avoid equinus; compression stocking; early subtalar and ankle motion; non-weight-bearing for about 10 to 12 weeks.'],
      ['Anterior process under 25% of the calcaneocuboid joint', 'Non-operative.'],
      ['Poor surgical candidate (severe PVD, insulin-dependent diabetes, comorbidity), or massive swelling and blisters', 'Non-operative until the soft tissue allows or the patient is fit.'],
      ['Displaced posterior facet, anterior process over 25% of the calcaneocuboid joint, displaced tuberosity with skin threat, fracture-dislocation, open fracture', 'Surgery within about 3 weeks once swelling is down (skin wrinkles back). Extended lateral L-incision or sinus tarsi approach (3 to 4 cm from the fibula tip toward the fourth metatarsal base) with ORIF.'],
      ['Tuberosity avulsion with skin threat', 'Urgent reduction and fixation to protect the skin.']
    ]
  },
  technique: [
    'Reduce the tuberosity out of varus, restore height and width, then rebuild the posterior facet and fix with a plate or screws.',
    'The extended lateral approach is based on the lateral calcaneal artery: raise a full-thickness flap (no-touch technique) and protect the sural nerve and peroneals. The sinus tarsi approach lowers wound complications.'
  ],
  aftercare: [
    'Early subtalar and ankle motion. Non-weight-bearing for about 10 to 12 weeks.',
    'Counsel the patient early: recovery is long and some pain and swelling may persist.'
  ],
  complications: [
    'Wound edge necrosis and deep infection after an extended lateral approach.',
    'Subtalar arthritis, heel widening with peroneal impingement, malunion with varus, sural nerve injury, chronic pain.',
    'Compartment syndrome of the foot (rare; claw toes if missed).'
  ],
  pitfalls: [
    'Dismissing "ankle sprain" when the anterior process or sustentaculum is fractured.',
    'Missing associated lumbar spine fractures.',
    'Operating before the wrinkle sign returns.'
  ],
  quiz: [
    { q: 'A man falls from 3 m onto his heels and has bilateral heel pain. Which examination is essential?', options: ['Only the foot', 'Spine (lumbar) and the other limbs as well as both heels', 'Elbow', 'Nothing more'], answer: 1, explain: 'Axial loading injuries are associated with spinal and lower limb injuries.' },
    { q: 'When is surgery on a displaced intra-articular calcaneus fracture ideally done?', options: ['Within 3 weeks, once swelling has dissipated and skin wrinkles reappear', 'On day 1 always', 'After 3 months', 'Never'], answer: 0, explain: 'Delay for swelling, but before early consolidation.' },
    { q: 'What happens to the Böhler angle in a depression-type calcaneus fracture?', options: ['Increases', 'Flattens or reverses', 'Unchanged', 'Doubles'], answer: 1, explain: 'Loss of height flattens the Böhler angle.' }
  ]
});

export const talusFracture = fractureTopic({
  id: 'talus-fracture',
  title: 'Talus Fractures & Subtalar Dislocation',
  summary: 'Talar neck (Hawkins) and body, lateral and posterior process, and head fractures; the blood supply makes osteonecrosis the major worry.',
  aliases: ['talar neck', 'Hawkins', 'osteonecrosis talus', 'Hawkins sign', 'snowboarder fracture', 'lateral process', 'peritalar dislocation', 'subtalar dislocation', 'talar body', 'extruded talus'],
  region: 'Foot', order: 2, chapter: 'Ch. 40 Talus Fractures',
  glance: [
    'High-energy axial and dorsiflexion injuries; about 15 to 25% are open. Most of the talus is covered by cartilage, so there is poor blood supply and little room for error.',
    'Hawkins type: I undisplaced; II subtalar subluxation or dislocation; III talar body dislocated from ankle and subtalar; IV also talonavicular dislocated.',
    'Lateral process fracture ("snowboarder\'s") is often misdiagnosed as an ankle sprain.'
  ],
  assess: [
    'Pain, swelling, deformity; check skin for tenting over a dislocated body and neurovascular status. Foot compartment syndrome: pain on passive toe extension.',
    'X-ray: ankle series and a Canale view for the neck; CT is needed to define comminution, step-off and the subtalar joint.'
  ],
  classify: { name: 'Hawkins (neck) with CT for body', key: 'Hawkins I to IV by the number of dislocated joints. Body fractures are shear or crush injuries. Lateral process and posterior process (os trigonum confusion) need CT.' },
  manage: {
    head: ['Situation', 'Usual treatment'],
    rows: [
      ['Hawkins I (truly nondisplaced, confirmed on CT)', 'Short leg cast or boot 8 to 12 weeks; non-weight-bearing 6 weeks until healing is seen.'],
      ['Hawkins II to IV, displaced neck or body', 'Immediate closed reduction (plantar flexion) then early ORIF for open, irreducible or not anatomically reduced fractures. If CT confirms an anatomic reduction, splint and delay fixation. Approaches: anteromedial, posterolateral, anterolateral or a combination, with medial malleolar osteotomy for the body.'],
      ['Lateral process', 'Under 2 mm displaced: short leg cast or boot 6 weeks, non-weight-bearing 4 weeks. Over 2 mm: lag screws. Comminuted unreconstructable: excise.'],
      ['Posterior process', 'Undisplaced: cast 6 weeks, non-weight-bearing 4 weeks. Large displaced: ORIF; small: excise.'],
      ['Open fracture', 'Copious irrigation and debridement; infection risk 35 to 40%.']
    ]
  },
  technique: [
    'Protect the deltoid branch of the posterior tibial artery in the medial approach and the artery of the tarsal canal in the lateral approach.',
    'Long flexor tendon interposition can block closed reduction.'
  ],
  aftercare: [
    'Non-weight-bearing until radiographic and clinical healing. Hawkins sign (subchondral lucency on the mortise at 6 to 8 weeks) is encouraging but not proof of viability.'
  ],
  complications: [
    'Osteonecrosis: Hawkins I 0 to 50%, II 20 to 50%, III 50 to 100%, IV up to 100%.',
    'Post-traumatic arthritis of the ankle or subtalar joint (40 to 90%); malunion (varus after neck fractures); delayed union and nonunion; skin slough; infection.'
  ],
  pitfalls: [
    'Missing a lateral process fracture labelled as a sprain.',
    'Accepting a "nondisplaced" talar neck fracture without CT.',
    'Delaying reduction of a dislocated body that is tenting the skin.'
  ],
  quiz: [
    { q: 'A snowboarder lands badly and has lateral ankle pain that does not settle as a sprain. Which fracture is commonly missed?', options: ['Lateral process of the talus', 'Scaphoid', 'Fibular shaft', 'Calcaneal tuberosity'], answer: 0, explain: 'The lateral process fracture mimics a severe ankle sprain; CT is often needed.' },
    { q: 'Which Hawkins type has the highest rate of osteonecrosis?', options: ['I', 'II', 'IV (up to 100%)', 'None differ'], answer: 2, explain: 'Risk rises with displacement: IV approaches 100%.' }
  ]
});

export const midfootInjury = fractureTopic({
  id: 'midfoot-lisfranc-injury',
  title: 'Midfoot: Lisfranc, Navicular & Cuboid Injuries',
  summary: 'The easily missed midfoot injury: weight-bearing films, the second metatarsal alignment lines, and fixation when the joint is displaced over 2 mm.',
  aliases: ['Lisfranc', 'tarsometatarsal', 'TMT', 'navicular fracture', 'cuboid fracture', 'nutcracker', 'Myerson', 'midfoot sprain', 'Chopart', 'plantar ecchymosis', 'cuneiform'],
  region: 'Foot', order: 3, chapter: 'Ch. 41 Midfoot and Forefoot Fractures and Dislocations',
  glance: [
    'About 20% of Lisfranc injuries are missed at first. The second metatarsal base is the keystone, held by the Lisfranc ligament (medial cuneiform to second metatarsal base).',
    'There is no ligament between the first and second metatarsal bases; the plantar ligaments are strong and the dorsal side is weak, so dorsal displacement is typical.',
    'Cuboid fractures (nutcracker) often occur together with Lisfranc injuries: the lateral column is crushed between calcaneus and the lateral metatarsals.'
  ],
  assess: [
    'Midfoot swelling, pain with weight bearing, pain on passive forefoot abduction and pronation. Plantar ecchymosis is nearly pathognomonic.',
    'Dorsalis pedis artery dives between the first and second metatarsals at the joint: check the pulses and foot compartments.',
    'X-ray: weight-bearing AP, lateral and 30-degree oblique (or stress views if unable to bear weight). Look for alignment: medial border of the second metatarsal in line with the medial cuneiform; medial border of the fourth in line with the cuboid on the oblique; a "fleck" at the second metatarsal base; dorsal displacement on the lateral. CT or MRI for subtle injuries.'
  ],
  classify: { name: 'Hardcastle/Myerson (hub)', key: 'Homolateral (all five metatarsals the same way), isolated (one or two), divergent (sagittal and coronal). Myerson groups A total incongruity, B partial (medial or lateral), C divergent.' },
  manage: {
    head: ['Situation', 'Usual treatment'],
    rows: [
      ['Painful but stable, under 2 mm displacement on weight-bearing films', 'Well-molded short leg cast or boot, non-weight-bearing for several weeks then progressive; confirm stability with repeat weight-bearing X-rays.'],
      ['Displaced over 2 mm (any displacement of the Lisfranc joint)', 'ORIF (screws or plates; K-wires for the lateral column) via two longitudinal dorsal incisions, between metatarsals 1 and 2 and over the fourth. The key is reducing the second metatarsal base. Non-weight-bearing 6 to 8 weeks.'],
      ['Navicular body or cuboid fractures with loss of length or joint displacement over 2 mm', 'ORIF; severe comminution may need calcaneocuboid or talonavicular fusion. Isolated undisplaced: non-weight-bearing 4 to 6 weeks.'],
      ['Open or neurovascular compromise', 'Urgent reduction and debridement per the usual pathway; watch for foot compartment syndrome.']
    ]
  },
  technique: [
    'Reduce the second metatarsal base into its mortise first; lateral metatarsals usually follow the medial column and are pinned.',
    'Stiffness is not a problem because tarsometatarsal motion is small already.'
  ],
  aftercare: [
    'Protect the foot (non-weight-bearing) 6 to 8 weeks, then progressive weight bearing; implant removal timing is a consultant decision.'
  ],
  complications: [
    'Post-traumatic midfoot arthritis, chronic pain, loss of arch (flatfoot), compartment syndrome, dorsalis pedis injury, infection.'
  ],
  pitfalls: [
    'Calling it a midfoot sprain on non-weight-bearing X-rays.',
    'Missing associated metatarsal, cuboid or cuneiform fractures.',
    'Not looking for the second metatarsal base alignment.'
  ],
  quiz: [
    { q: 'A footballer stepped in a hole and has midfoot pain, plantar bruising and normal non-weight-bearing X-rays. What next?', options: ['Discharge as sprain', 'Weight-bearing or stress films, and CT or MRI if still suspicious', 'Cast for 12 weeks', 'Ultrasound only'], answer: 1, explain: 'Lisfranc injuries are missed in up to 20%; weight-bearing views reveal the displacement.' },
    { q: 'At the Lisfranc joint, which structure is the keystone?', options: ['Base of the second metatarsal', 'Cuboid', 'First MTP joint', 'Navicular tuberosity'], answer: 0, explain: 'The second metatarsal base is recessed between the cuneiforms and anchors the joint.' }
  ]
});

export const forefootFracture = fractureTopic({
  id: 'metatarsal-forefoot-fracture',
  title: 'Metatarsal & Toe Fractures',
  summary: 'Fifth metatarsal zones (tuberosity avulsion, Jones, proximal diaphyseal stress), central metatarsals, first ray and toes: what is a boot and what needs fixing.',
  aliases: ['fifth metatarsal', 'Jones fracture', 'pseudo-Jones', 'avulsion fifth metatarsal', 'march fracture', 'metatarsal stress fracture', 'dancer fracture', 'sesamoid', 'toe fracture', 'turf toe', 'metatarsalgia', 'metatarsal shaft'],
  region: 'Foot', order: 4, chapter: 'Ch. 41 Midfoot and Forefoot Fractures and Dislocations',
  glance: [
    'Metatarsals share load: shortening or dorsal angulation of a head changes weight distribution and gives metatarsalgia and plantar keratoses.',
    'Most forefoot fractures are managed with a hard-soled shoe or short cast. Fix: displaced or sagittal malalignment, first ray, unstable multiple fractures, nonunion-prone Jones and stress fractures in athletes.',
    'Stress fractures are typical at the second and third metatarsal necks and the proximal fifth metatarsal.'
  ],
  assess: [
    'Pain, swelling, point tenderness, ability to bear weight; skin and neurovascular status.',
    'Weight-bearing AP and lateral films if possible; MRI for occult stress fractures. Look for associated Lisfranc injury.'
  ],
  classify: { name: 'Fifth metatarsal zones (Lawrence-Botte) and site', key: 'Zone 1: tuberosity avulsion (peroneus brevis/plantar fascia pull, "pseudo-Jones"). Zone 2: metaphyseal-diaphyseal junction (Jones; tension on the lateral border). Zone 3: proximal diaphyseal stress fracture (within 1.5 cm). Distal spiral "dancer\'s" fractures.' },
  manage: {
    head: ['Injury', 'Usual treatment'],
    rows: [
      ['Fifth metatarsal zone 1 (pseudo-Jones)', 'Symptomatic: hard-soled shoe or boot, weight bearing as tolerated; healing is usually uneventful.'],
      ['Zone 2 (Jones)', 'Controversial: cast non-weight-bearing or weight-bearing, or ORIF (intramedullary screw), especially in athletes; union concerns distally.'],
      ['Zone 3 stress fracture', 'Prone to nonunion: casted non-weight-bearing up to 3 months, or surgery with graft and compression in athletes.'],
      ['Distal spiral fifth metatarsal', 'Hard-soled shoe, symptomatic.'],
      ['Central metatarsals (2 to 4), minimally displaced', 'Hard-soled shoe or short cast with progressive weight bearing. Fix (K-wires, plates, screws) if sagittal displacement, multiple fractures or loss of length.'],
      ['First metatarsal', 'Larger and stronger; displaced fractures are fixed (screws or plate) because it bears most load.'],
      ['Toes', 'Buddy taping and stiff-soled shoe; reduce displaced fractures; big toe and MTP joint injuries need attention to save motion.']
    ]
  },
  technique: [
    'Restore the plantar plane so the metatarsal heads share weight. Percutaneous K-wires are common for central metatarsals.',
    'Salvage MTP motion: mobility of the first MTP joint is essential for gait.'
  ],
  aftercare: [
    'Hard-soled shoe or boot, elevation, early mobilisation as pain allows. Review X-ray at 2 to 4 weeks for displacement.'
  ],
  complications: [
    'Malunion, nonunion (zone 2 and 3 fifth metatarsal), transfer metatarsalgia, first MTP and TMT arthritis, painful hardware.'
  ],
  pitfalls: [
    'Calling a Jones fracture a tuberosity avulsion (they differ in healing).',
    'Ignoring a prodrome of pain in an athlete (stress fracture).',
    'Missing Lisfranc injury with a base of metatarsal fracture.'
  ],
  quiz: [
    { q: 'A fit sprinter has 3 weeks of lateral foot pain; X-ray shows a sclerotic line in the proximal fifth metatarsal diaphysis. What is the main risk?', options: ['Nonunion (zone 3 stress fracture)', 'Cuboid fracture', 'Lisfranc', 'None'], answer: 0, explain: 'Proximal diaphyseal stress fractures have a tendency to nonunion; athletes may need fixation.' },
    { q: 'An avulsion fracture at the tip of the fifth metatarsal tuberosity after inversion is usually treated with:', options: ['Hard-soled shoe or boot, symptomatic', 'ORIF', 'Long leg cast', 'Amputation'], answer: 0, explain: 'Zone 1 avulsion (pseudo-Jones) heals uneventfully with symptomatic care.' }
  ]
});
