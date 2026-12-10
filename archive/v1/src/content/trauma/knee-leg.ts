import { fractureTopic } from './factory';

export const patellaFracture = fractureTopic({
  id: 'patella-fracture',
  title: 'Patella Fractures & Extensor Mechanism',
  summary: 'The key test is active knee extension: if it is lost or the joint is out of line, fix it with a tension band or plate; otherwise a cylinder cast.',
  aliases: ['kneecap', 'patellar fracture', 'tension band patella', 'quadriceps tendon', 'patellar tendon rupture', 'patellectomy', 'bipartite patella', 'extensor lag', 'patella dislocation'],
  region: 'Thigh & knee', order: 3, chapter: 'Ch. 35 Patella Fractures, Dislocations and Extensor Mechanism Injuries',
  glance: [
    'Patella increases quadriceps leverage and protects the femoral condyles. Blood supply is a ring of geniculate vessels.',
    'Most are indirect: a forceful eccentric quadriceps pull with the knee semi-flexed (transverse fracture, often loss of active extension). Direct blows cause stellate or comminuted patterns, with the retinaculum often intact.',
    'Bipartite patella (about 8%) is superolateral with smooth edges and is bilateral in half: do not call it a fracture.'
  ],
  assess: [
    'Pain, haemarthrosis, palpable gap. Active straight-leg raise or active extension: lost means the retinaculum is torn.',
    'Aspirate the haemarthrosis and inject lidocaine to test extension if pain prevents it.',
    'Open fracture: surgical urgency. A CT showing air in the knee joint proves a joint communication.',
    'Check the ipsilateral hip, femur, tibia and ankle in high-energy injury.',
    'X-ray: AP and lateral (sunrise view for marginal fractures); CT for complex patterns.'
  ],
  classify: { name: 'Descriptive (and OTA)', key: 'Open or closed, displaced or not, pattern: transverse, stellate, comminuted, vertical marginal, polar, osteochondral.' },
  manage: {
    head: ['Situation', 'Usual treatment'],
    rows: [
      ['Undisplaced or under 2 to 3 mm fragment gap, under 1 to 2 mm joint step-off, active extension intact', 'Cylinder cast or knee immobiliser in extension 4 to 6 weeks; early weight bearing in extension; straight-leg raise and isometrics within days; brace locked in extension then progressive motion once healed.'],
      ['Lost active extension or extensor lag, joint incongruity over 2 mm, fragment gap over 3 mm, or open fracture', 'ORIF: tension band with parallel K-wires or cannulated screws, or plate for comminution; repair retinaculum.'],
      ['Severely comminuted', 'Partial patellectomy with tendon advancement (retains the largest fragment); total patellectomy as a last resort (quadriceps torque drops 50%) with retinacular repair.'],
      ['Open fracture', 'Urgent washout and fixation; follow the casualty pathway.']
    ]
  },
  technique: [
    'Modified tension band: two parallel wires or screws plus a figure-of-eight wire over the anterior surface converts tension to compression at the joint when the knee flexes.',
    'Check joint congruity directly or by palpation of the underside through the torn retinaculum.',
    'After partial or total patellectomy: long leg cast at about 10 degrees flexion for 3 to 6 weeks.'
  ],
  aftercare: [
    'Early straight-leg raise and quadriceps isometrics; progressive range of motion once healing is seen.',
    'Warn about prominent hardware and possible removal.'
  ],
  complications: [
    'Fixation failure (osteoporotic bone or no compression), refracture 1 to 5%, nonunion 2%.',
    'Post-traumatic arthritis in over half of long-term series; patellofemoral pain.',
    'Stiffness, extensor lag (about 5 degrees is usual), painful hardware, infection, osteonecrosis of the proximal fragment (observe).'
  ],
  pitfalls: [
    'Casting a patient who cannot actively extend the knee.',
    'Mistaking a bipartite patella for a fracture (smooth margins, superolateral, bilateral).',
    'Excising the whole patella when part of it can be saved.'
  ],
  quiz: [
    { q: 'A man falls; X-ray shows a transverse patella fracture with a 12 mm gap and he cannot lift his heel off the bed. Plan?', options: ['Knee immobiliser 6 weeks', 'ORIF: extensor mechanism is disrupted (tension band or plate)', 'Total patellectomy', 'Physiotherapy only'], answer: 1, explain: 'Loss of active extension and a gap over 3 mm are surgical indications.' },
    { q: 'An older patient has an oblong fragment at the superolateral patella, smooth borders, and the other knee looks the same. What is it likely?', options: ['Acute transverse fracture', 'Bipartite patella', 'Tumour', 'Dislocation'], answer: 1, explain: 'Bipartite patella: about 8% of people, bilateral in 50%.' },
    { q: 'Which test tells you the retinacula are intact?', options: ['Lachman', 'Active straight-leg raise or knee extension (after aspirating or lidocaine)', 'McMurray', 'Thompson'], answer: 1, explain: 'Active extension preserved means the retinacular expansions are intact.' }
  ]
});

export const tibialPlateauFracture = fractureTopic({
  id: 'tibial-plateau-fracture',
  title: 'Tibial Plateau Fractures',
  summary: 'Schatzker I to VI: respect the soft tissues, restore the joint and the alignment, and stay alert for compartment syndrome and vascular injury.',
  aliases: ['plateau', 'Schatzker', 'bicondylar tibial', 'split depression', 'posteromedial plateau', 'knee fracture', 'ex-fix knee', 'periarticular plate', 'knee dislocation fracture'],
  region: 'Thigh & knee', order: 4, chapter: 'Ch. 36 Tibial Plateau Fractures',
  glance: [
    'Lateral plateau fractures are most common (a valgus or axial force), medial plateau fractures imply more energy. Bicondylar types mean high energy.',
    'Meniscus and ligament injuries are common; the lateral meniscus is often damaged or trapped; arterial injury is rare but critical (act within 6 to 8 hours).',
    'Soft tissue swelling decides timing: operating through bad skin is a classic cause of infection.'
  ],
  assess: [
    'Swollen tense knee, haemarthrosis (fat globules in aspirate suggest fracture). Examine the skin (fracture blisters).',
    'Compartment syndrome: pain out of proportion, serial neurovascular exams especially in the obtunded; low threshold to measure pressure and do four-compartment fasciotomy.',
    'Popliteal artery and peroneal nerve; knee ligaments (varus/valgus laxity over 10 degrees in extension compared to the opposite side is a surgical sign).',
    'X-ray: AP, lateral, 10 to 15 degree caudal tilt AP, and obliques. CT with reconstructions is standard for planning; look for a posteromedial fragment.'
  ],
  classify: { name: 'Schatzker (AO/OTA 41)', key: 'I split lateral; II split-depression lateral; III pure depression lateral; IV medial plateau (high energy, look for vascular injury); V bicondylar; VI bicondylar with metaphyseal-diaphyseal dissociation.' },
  manage: {
    head: ['Situation', 'Usual treatment'],
    rows: [
      ['Undisplaced, or advanced osteoporosis and low demand', 'Hinged knee brace, early knee motion, non- to partial weight bearing for 8 to 12 weeks then progress.'],
      ['Indications for surgery', 'Open fracture, compartment syndrome, vascular injury; articular step-off over about 2 mm (some accept up to 1 cm in low demand); instability over 10 degrees.'],
      ['Schatzker I to IV', 'Percutaneous screws or a buttress/periarticular plate; elevate depressed fragments with a bone tamp and fill the defect (graft or substitute). Open reduction if step-off cannot be reduced under 1 mm closed.'],
      ['Schatzker V and VI', 'Locked plates (double plating less often needed), ring or hybrid fixator, or both; posteromedial incision for a posteromedial fragment.'],
      ['High-energy, swollen, or soft tissue injury', 'Staged: spanning external fixator across the knee first, definitive fixation when the skin allows.']
    ]
  },
  technique: [
    'Reconstruct the articular surface first, then restore alignment (mechanical axis). Never excise the meniscus to gain exposure; repair it.',
    'Arthroscopy assists in evaluating the joint, meniscus and cruciates, but has limited use in complex fractures.',
    'Avulsed ACL with a large bone fragment can be repaired; delay reconstruction otherwise. Instability is usually not a problem after plateau fractures.'
  ],
  aftercare: [
    'Early active knee motion (CPM is not proven). Weight bearing at 8 to 12 weeks.',
    'Check wound and skin at every visit.'
  ],
  complications: [
    'Arthrofibrosis (common), infection, compartment syndrome.',
    'Malunion or nonunion (commonest in Schatzker VI at the metaphyseal-diaphyseal junction).',
    'Post-traumatic osteoarthritis (residual step-off or malaligned axis).',
    'Peroneal nerve injury (near the fibular head); popliteal artery injury (rare, limb-threatening).'
  ],
  pitfalls: [
    'Operating through swollen blistered skin on day one.',
    'Missing the posteromedial fragment.',
    'Not checking for compartment syndrome and vascular injury in a bicondylar or medial plateau fracture (Schatzker IV).'
  ],
  quiz: [
    { q: 'A man with a high-energy Schatzker VI fracture has a swollen leg, tense skin and blisters. What is the usual approach?', options: ['Immediate extensive plating', 'Spanning external fixator, then definitive fixation when soft tissues allow', 'Cast for 12 weeks', 'Fusion'], answer: 1, explain: 'Staged treatment protects the soft tissues and reduces infection.' },
    { q: 'Which Schatzker type implies a medial plateau fracture and a need to examine for vascular injury and knee dislocation?', options: ['I', 'II', 'IV', 'III'], answer: 2, explain: 'Medial plateau fractures are usually higher energy.' },
    { q: 'Which finding makes tibial plateau surgery a priority regardless of step-off?', options: ['Open fracture, compartment syndrome or vascular injury', 'Mild pain', 'Bruising', 'Age 40'], answer: 0, explain: 'These are accepted surgical indications.' }
  ]
});

export const tibialShaftFracture = fractureTopic({
  id: 'tibial-shaft-fracture',
  title: 'Tibia & Fibula Shaft Fractures',
  summary: 'The commonest long bone fracture and the one with the most nonunions: reamed nail for most, cast for stable low-energy fractures, and never miss the compartment syndrome.',
  aliases: ['tibia', 'tibial shaft', 'tibia fibula', 'tibial nail', 'suprapatellar nail', 'Tscherne', 'fibula fracture', 'stress fracture tibia'],
  region: 'Leg & ankle', order: 1, chapter: 'Ch. 37 Tibia and Fibula Shaft Fractures',
  related: ['open-fractures', 'compartment-syndrome', 'interlocking-nailing'],
  glance: [
    'Commonest long bone fracture; peak in young men (about age 15 to 19) and very old women. Highest nonunion rate of any long bone.',
    'Subcutaneous anteromedial border: open fractures are common. Four tight compartments: compartment syndrome risk is high.',
    'Anterior tibial artery passes through the interosseous membrane and is easily injured; a present dorsalis pedis pulse can still hide an occluded posterior tibial artery.'
  ],
  assess: [
    'Open or closed? Gustilo grade; Tscherne grade for closed injuries (0 to III). If open, follow the Open Fractures pathway at once.',
    'Compartment syndrome check on arrival and repeat: pain on passive toe stretch, tense calf, paraesthesia. Document the neurovascular status.',
    'Examine knee and ankle; ipsilateral femoral injury ("floating knee").',
    'X-ray: full-length AP and lateral including knee and ankle. Look for a posterior malleolus or tibial plafond extension (spiral fractures).'
  ],
  classify: { name: 'AO/OTA 42, Gustilo, Tscherne', key: 'Describe location, pattern, comminution, fibula, open or closed. Tscherne closed grade 0 negligible soft tissue injury, I superficial, II deep contusion with compartment syndrome risk, III crushing with degloving or compartment syndrome.' },
  manage: {
    head: ['Situation', 'Usual treatment'],
    rows: [
      ['Isolated, closed, low-energy, minimal displacement', 'Reduce and apply a long leg cast, knee 0 to 15 degrees, weight bearing as tolerated; patellar-bearing cast or brace at 3 to 6 weeks; main drawback is ankle and hindfoot stiffness.'],
      ['Acceptable alignment (cast)', 'Under 5 degrees varus/valgus, under 10 degrees sagittal (under 5 preferred), under 10 degrees rotation, under 1 cm shortening, over 50% cortical contact.'],
      ['Most displaced, comminuted, unstable, open', 'Reamed locked intramedullary nail (supra- or infrapatellar entry). Suprapatellar semi-extended eases proximal fractures.'],
      ['Severe open (IIIB/C), compartment syndrome, head injury or burns', 'External fixation (temporary or definitive) with soft tissue cover; early plastic involvement.'],
      ['Metaphyseal/epiphyseal extension', 'Plate (percutaneous) or nail with blocking screws and fibula plating.'],
      ['Isolated fibula shaft', 'Weight bearing as tolerated, short immobilisation for pain.']
    ]
  },
  technique: [
    'Reamed nails give excellent splinting and bigger locking bolts; unreamed nails were thought to preserve blood supply in open fractures.',
    'Proximal tibial fractures malalign into valgus and apex anterior: use a lateral starting point, blocking (Poller) screws, unicortical plates or a suprapatellar start with the leg semi-extended.',
    'Distal tibia: fibula plating or blocking screws help prevent malalignment.',
    'Locking screws can be removed later to dynamise.'
  ],
  aftercare: [
    'Elevation, repeat compartment checks in the first 48 hours.',
    'Mobilise weight bearing as the fracture and fixation allow; average union about 16 plus or minus 4 weeks, delayed union over 20 weeks.'
  ],
  complications: [
    'Compartment syndrome: needs four-compartment fasciotomy.',
    'Nonunion (look for infection), malunion, anterior knee pain after nailing, infection after open fracture.',
    'Pin tract infection with external fixation (10 to 15%).'
  ],
  pitfalls: [
    'Normal foot pulses in a swollen leg is not reassurance against compartment syndrome.',
    'Accepting varus or procurvatum in a proximal fracture nailed carelessly.',
    'Casting a high-energy fracture with major soft tissue injury.'
  ],
  quiz: [
    { q: 'A 24-year-old has a closed spiral tibial shaft fracture after football, minimally displaced; reduced and in a long leg cast. Which result is acceptable?', options: ['10 degrees varus', 'Under 5 degrees varus/valgus, under 1 cm shortening', '20 degrees rotation', '2 cm shortening'], answer: 1, explain: 'Acceptable parameters: under 5 degrees coronal, under 10 sagittal, under 10 rotation, under 1 cm shortening.' },
    { q: 'A proximal third tibial shaft fracture is nailed and ends in valgus and apex anterior. What helps next time?', options: ['Nail in full extension from below', 'Suprapatellar start with a semi-extended knee, blocking screws, lateral starting point', 'Cast', 'Smaller nail'], answer: 1, explain: 'Proximal fractures malalign easily; these techniques help.' },
    { q: 'After tibial nailing, the patient has increasing calf pain and pain on passive toe flexion despite a palpable dorsalis pedis. What do you do?', options: ['Reassure: pulses are present', 'Suspect compartment syndrome and escalate for pressure measurement or fasciotomy', 'Increase opioids and wait', 'Apply a tight bandage'], answer: 1, explain: 'Pulses are often present in compartment syndrome; pain and stretch pain are the early signs.' }
  ]
});
