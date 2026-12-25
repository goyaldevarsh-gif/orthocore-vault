import { HOPPENFELD_FIG as HOP } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, p, pack, quickFig, table, warn } from './kit';

const H12 = 'Courtesy: Hoppenfeld S, deBoer P, Buckley R. Surgical Exposures in Orthopaedics: The Anatomic Approach, 4th ed. (Lippincott Williams & Wilkins, 2009), chapter 12 (The Foot and Ankle).';

export const traumaApproachH = pack({
  id: 'trauma-approach-ankle-guide', title: 'Approaches: Ankle and Hindfoot', place: 'traumaApproachH', updated: '2026-12-24',
  summary: 'Surgical exposures for ankle and calcaneal fractures: anterior ankle, anterior and posterior medial malleolus, lateral malleolus, posterolateral ankle for the posterior malleolus, and the extensile lateral approach to the calcaneus, with skin, nerve and tendon dangers.',
  aliases: ['anterior approach ankle', 'medial malleolus approach', 'lateral malleolus approach', 'posterolateral approach ankle', 'posterior malleolus approach', 'extensile lateral approach calcaneus', 'calcaneus orif approach', 'sural nerve injury', 'saphenous nerve ankle', 'ankle fracture approach'],
  badges: ['Approach', 'Operative'],
  basis: 'Hoppenfeld, deBoer and Buckley, Surgical Exposures in Orthopaedics, 4th ed., chapter 12 (single anatomical source)',
  tagline: 'The skin is the limit at the ankle and heel: wait for swelling, cut thick flaps, retract gently, protect the sural, saphenous and superficial peroneal nerves.',
  stats: [
    ['Wound healing', 'The commonest complication in foot and ankle surgery is poor wound healing: check circulation and sensation first', 'warn', 'Hoppenfeld ch. 12, introduction.'],
    ['Calcaneus', 'Delay ORIF until swelling has subsided; diabetes with neuropathy and smoking are relative contraindications', 'warn', 'Hoppenfeld ch. 12, lateral approach to the calcaneus.'],
    ['Sural nerve', 'Run with the short saphenous vein behind the lateral malleolus: keep them together', 'warn', 'Hoppenfeld ch. 12, lateral malleolus and posterolateral approaches.'],
    ['Saphenous', 'Long saphenous vein and nerve lie in front of the medial malleolus: do not cut across the tip', 'warn', 'Hoppenfeld ch. 12, medial malleolus approach.']
  ],
  look: [
    'Which bone: medial, lateral, posterior malleolus, or calcaneus?',
    'Skin: swollen, blistered, ischaemic, neuropathic, smoker, diabetic?',
    'Will two malleoli be fixed in one operation: which position allows it?'
  ],
  act: [
    'Lateral malleolus: supine with a sandbag under the buttock, posterior-border incision',
    'Medial malleolus: anterior incision just in front of the tip; posterior incision for the posterior margin',
    'Posterior malleolus: prone posterolateral approach, or through the fibular fracture site'
  ],
  flags: [
    'Never cross the tip of the medial malleolus with the incision',
    'Deflate the tourniquet before closing the lateral malleolus approach and drain'
  ],
  numbers: ['Anterior ankle: 15 cm', 'Medial and lateral malleolus: 10 to 15 cm', 'Calcaneus: distal limb from the base of the fifth metatarsal, proximal limb 6 to 8 cm above the heel'],
  key: [
    ['The commonest complication of foot and ankle surgery is poor wound healing; ischaemic and neuropathic feet heal poorly, and in diabetes both may coexist.', 'Hoppenfeld ch. 12, introduction.'],
    ['Cut skin flaps as thickly as possible and avoid forceful retraction; a longer incision needing less retraction is often safer than a short one.', 'Hoppenfeld ch. 12, introduction.'],
    ['Posterior malleolar fragments seen through the posterior medial approach cannot be fixed from there; separate anterior approaches are needed to lag them back.', 'Hoppenfeld ch. 12, approaches to the medial malleolus.']
  ],
  glance: [
    cards('Ankle approaches', ['Anterior', 'Anterior ankle, arthrodesis', 'Deep peroneal nerve and artery', 'warn'], ['Medial malleolus', 'Medial malleolar fracture', 'Saphenous vein and nerve', 'info'], ['Lateral malleolus', 'Distal fibula', 'Sural nerve, peroneal artery branches', 'info'], ['Posterolateral', 'Posterior malleolus, prone', 'Sural nerve, short saphenous vein', 'info']),
    cards('Heel', ['Lateral calcaneal', 'Calcaneal ORIF', 'Sural nerve, skin necrosis', 'warn']),
    dodont(['Wait for swelling to settle before calcaneal surgery', 'Cut full-thickness flaps and retract gently', 'Preserve the short saphenous vein and sural nerve as a unit'], ['Cross the tip of the medial malleolus with the incision', 'Strip the periosteum more than needed for the reduction', 'Operate through poor skin in a diabetic or smoker without assessing the circulation'])
  ],
  mistakes: [
    ['Operating on a swollen calcaneus too early', 'Skin dissected in an already traumatised area has a significant rate of wound breakdown.', 'Wait for the soft-tissue swelling to subside, assess the vascular status first and raise a full-thickness flap (Hoppenfeld ch. 12).'],
    ['Cutting the sural nerve or short saphenous vein', 'A cut nerve can give a painful neuroma and numbness of the lateral foot where the shoe presses; the nerve is also a valuable graft.', 'Keep the vein and nerve together as a unit behind the lateral malleolus (Hoppenfeld ch. 12).'],
    ['Stripping the distal fibula widely', 'The terminal branches of the peroneal artery lie against the medial surface of the fibula, and stripping reduces the bone blood supply; a haematoma forms when the tourniquet is released.', 'Dissect strictly subperiosteally, strip only enough for the reduction, deflate the tourniquet before closure and drain (Hoppenfeld ch. 12).']
  ],
  from: 'Hoppenfeld, deBoer and Buckley, Surgical Exposures in Orthopaedics, 4th ed. (2009), chapter 12, text and figures.',
  refs: ['hop4-ch12'],
  verify: [
    'ATLS is not among our sources.',
    'Single source: one anatomical atlas of approaches; no comparison of outcomes between approaches.',
    'The midfoot and forefoot approaches, the posteromedial approach, the medial approach with osteotomy, the anterolateral approach and the lateral and posterior talocalcaneal approaches are on their own pages (further hindfoot, midfoot and forefoot).',
    'Not cross-checked against Rockwood or AO surgical reference chapters.'
  ],
  parts: [
    { id: 'choose', title: 'Which one, and when', refs: ['hop4-ch12'], blocks: [
      ifthen('Ankle and heel', [
        ['Medial malleolar fracture', 'Anterior or posterior medial malleolus approach', 'Anterior shows the joint and talar dome; posterior shows the posterior tibial margin.'],
        ['Lateral malleolar fracture', 'Lateral malleolus approach', 'Also reaches the posterolateral tibia; position is supine with a sandbag.'],
        ['Bimalleolar fracture to fix in one position', 'Supine: lateral and medial approaches', 'Side-lying or prone positions reach the fibula but not the medial malleolus without repositioning.'],
        ['Posterior malleolar fragment, malleoli not both needing fixation', 'Posterolateral approach (prone)', 'Best view of the posterior tibia; not the choice when fibula and medial malleolus need fixing at the same time.'],
        ['Posterior malleolus with the fibula fractured', 'Lateral approach, then the posterolateral tibia through the fracture site', 'Poorer view of the bone but no change of position.'],
        ['Ankle arthrodesis, anterior ankle joint exposure', 'Anterior approach', 'Excellent exposure of the front of the ankle joint.'],
        ['Displaced calcaneal fracture', 'Lateral approach to the calcaneus', 'The main use; exposes lateral wall, subtalar and calcaneocuboid joints.']
      ], H12),
      table('Limits', ['Approach', 'Limit'], [
        ['Anterior ankle', 'No true internervous plane; extensor hallucis longus and extensor digitorum longus define the plane and the neurovascular bundle lies in it'],
        ['Medial malleolus', 'No true internervous plane; posterior incision cannot be used to fix the posterior fragments'],
        ['Posterolateral', 'Prone: does not allow the medial malleolus to be fixed in the same position'],
        ['Lateral calcaneal', 'No internervous plane; dissection straight to the subcutaneous bone; skin is the risk']
      ], H12),
      p('Single source: no disagreement to show. Fixation choice for each fracture is on its own page.'),
      link('/topic/trauma-ankle-fracture-guide', 'Ankle fractures'),
      link('/topic/trauma-calcaneus-guide', 'Calcaneus fractures'),
      link('/topic/trauma-talus-guide', 'Talus fractures'),
      link('/topic/trauma-pilon-fracture-guide', 'Pilon fractures'),
      link('/topic/trauma-approach-tibia-guide', 'Approaches: tibia and fibula'),
      link('/topic/trauma-approach-hindfoot-more-guide', 'Approaches: further hindfoot exposures'),
      link('/topic/trauma-approach-foot-guide', 'Approaches: midfoot and forefoot')
    ] },
    { id: 'anterior', title: 'Anterior approach to the ankle', refs: ['hop4-ch12'], blocks: [
      quickFig('tr-ap-an-ant-deep', 'Tibialis anterior retracted laterally to expose the anterior surface of the ankle joint when the retinaculum is opened on its medial side.', HOP('12-4', '628')),
      facts(
        ['A 15 cm longitudinal incision from 10 cm above the joint, crossing it midway between the malleoli to the dorsum of the foot: cut skin only because the anterior neurovascular bundle and superficial peroneal branches lie close to the line.', 'Hoppenfeld ch. 12.'],
        ['No true internervous plane: the plane between extensor hallucis longus and extensor digitorum longus is used, with the neurovascular bundle just medial to the hallucis tendon above the joint.', 'Hoppenfeld ch. 12.'],
        ['In fracture surgery preserve as many soft-tissue attachments to the bone as possible; careful planning allows smaller incisions.', 'Hoppenfeld ch. 12.']
      ),
      fig('tr-ap-an-ant-pos', 'Position for the anterior approach to the ankle.', HOP('12-1', '625')),
      fig('tr-ap-an-ant-inc', 'Longitudinal incision over the front of the ankle joint.', HOP('12-2', '626')),
      how(['Superficial', 'Open the deep fascia and extensor retinaculum in line; find the plane between extensor hallucis longus and extensor digitorum longus a few centimetres above the joint and identify the neurovascular bundle.']),
      how(['Deep', 'Retract hallucis longus with the bundle medially and digitorum longus laterally; incise the capsule longitudinally.']),
      warn('The deep peroneal nerve and anterior tibial artery are in greatest danger during the skin incision itself.')
    ] },
    { id: 'medial', title: 'Medial malleolus: anterior and posterior approaches', refs: ['hop4-ch12'], blocks: [
      quickFig('tr-ap-an-mm-deltoid', 'Deltoid ligament fibres split to allow internal fixation of the fractured malleolus.', HOP('12-9', '632')),
      facts(
        ['Used mainly for ORIF of medial malleolar fractures; excellent visualisation of the malleolus.', 'Hoppenfeld ch. 12.'],
        ['Anterior incision: 10 cm curved, midpoint just anterior to the tip of the malleolus, from 5 cm above to 5 cm anterior and distal; it must not cross the most prominent part of the malleolus. It also shows the anteromedial joint and talar dome.', 'Hoppenfeld ch. 12.'],
        ['Posterior incision: 10 cm from 5 cm above the ankle along the posterior border of the tibia and malleolus, curved forward to end 5 cm below it; it shows the posterior margin of the tibia.', 'Hoppenfeld ch. 12.']
      ),
      fig('tr-ap-an-mm-pos', 'Supine: the leg falls naturally into a few degrees of external rotation to expose the malleolus.', HOP('12-5', '629')),
      fig('tr-ap-an-mm-inc', 'Keep the incision just anterior to the tip of the medial malleolus.', HOP('12-6', '630')),
      fig('tr-ap-an-mm-flap', 'Widen the skin flaps; identify the long saphenous vein and its nerve.', HOP('12-7', '631')),
      fig('tr-ap-an-mm-cap', 'Small incision in the anterior capsule shows the articular surface of the talus.', HOP('12-8', '632')),
      fig('tr-ap-an-mm-post', 'The posterior incision follows the posterior border of the medial malleolus.', HOP('12-10', '633')),
      fig('tr-ap-an-mm-retin', 'Skin flaps retracted and the flexor retinaculum behind the malleolus opened.', HOP('12-11', '633')),
      how(['Position', 'Supine, tourniquet; sitting at the foot of the table makes it easier to angle drills.']),
      how(['Posterior fragments', 'The posterior approach lets you see and reduce some posterior fragments but not fix them; obtain an intra-operative film with a K-wire holding the reduction, and use separate anterior approaches to lag the fragments.']),
      warn('Keep the long saphenous vein and nerve safe in the flaps; preserve as much soft-tissue attachment of the malleolar fragment as possible.')
    ] },
    { id: 'lateral', title: 'Lateral malleolus approach', refs: ['hop4-ch12'], blocks: [
      quickFig('tr-ap-an-lm-inc', 'Incision along the posterior margin of the fibula, curved forward below the tip of the lateral malleolus; periosteum incised only as far as the fracture needs.', HOP('12-33', '651')),
      facts(
        ['Mainly for ORIF of lateral malleolar fractures; also gives access to the posterolateral tibia.', 'Hoppenfeld ch. 12.'],
        ['Supine with a sandbag under the buttock so the limb rotates medially; the alternative is prone or lateral with a sandbag under the pelvis, but the medial malleolus then cannot be reached without repositioning, which bimalleolar fixation needs.', 'Hoppenfeld ch. 12.'],
        ['Incision 10 to 15 cm along the posterior margin of the fibula to its distal end and 2 cm further, then curved forward under the tip.', 'Hoppenfeld ch. 12.']
      ),
      fig('tr-ap-an-lm-pos', 'Supine with a sandbag under the buttock; tilt the table away to increase internal rotation.', HOP('12-31', '650')),
      fig('tr-ap-an-lm-pos2', 'Alternative position, prone or on the side with a sandbag under the pelvis.', HOP('12-32', '650')),
      how(['Periosteum', 'Keep dissection strictly subperiosteal and strip only enough for an accurate reduction.']),
      how(['Extend', 'Proximally along the posterior border of the fibula into the plane between peroneal and flexor muscles; distally curve down the lateral foot, open the peroneal retinacula, and detach the sinus tarsi fat pad and extensor digitorum brevis to see the calcaneocuboid joint.']),
      warn('The sural nerve is vulnerable while mobilising the flaps; terminal branches of the peroneal artery lie against the medial surface of the distal fibula. Deflate the tourniquet before closure, check haemostasis and drain.')
    ] },
    { id: 'posterolateral', title: 'Posterolateral approach (posterior malleolus)', refs: ['hop4-ch12'], blocks: [
      quickFig('tr-ap-an-pl-tib', 'Flexor hallucis longus detached from the fibula and retracted medially: periosteum of the posterior tibia and the posterior ankle capsule in view.', HOP('12-30', '648')),
      facts(
        ['Used for conditions of the posterior distal tibia and ankle; well suited to ORIF of posterior malleolar fractures; also sequestra, benign tumours, subtalar posterior facet fusion.', 'Hoppenfeld ch. 12.'],
        ['Prone, so not the choice when the fibula and medial malleolus need fixing in the same operation: use a posteromedial or a lateral approach and reach the posterolateral tibia through the fibular fracture site.', 'Hoppenfeld ch. 12.'],
        ['Internervous plane between peroneus brevis (superficial peroneal nerve) and flexor hallucis longus (tibial nerve).', 'Hoppenfeld ch. 12.']
      ),
      fig('tr-ap-an-pl-pos', 'Prone with longitudinal pads under the pelvis and chest and a sandbag under the ankle.', HOP('12-24', '644')),
      fig('tr-ap-an-pl-inc', '10 cm longitudinal incision halfway between the back of the lateral malleolus and the lateral border of the Achilles tendon.', HOP('12-26', '645')),
      fig('tr-ap-an-pl-tend', 'Skin flaps mobilised; deep fascia incised; the two peroneal tendons identified.', HOP('12-27', '646')),
      fig('tr-ap-an-pl-ret', 'Peroneal retinaculum incised and the tendons retracted laterally and anteriorly; fascia over flexor hallucis longus opened.', HOP('12-28', '647')),
      fig('tr-ap-an-pl-fhl', 'Longitudinal incision through the lateral fibres of flexor hallucis longus along its origin from the fibula.', HOP('12-29', '648')),
      how(['Deep', 'Retract flexor hallucis longus medially, incise the periosteum on the back of the tibia; to enter the joint follow the tibia to the posterior capsule and incise it transversely.']),
      warn('The short saphenous vein and the sural nerve run close together behind the lateral malleolus: preserve them as a unit.')
    ] },
    { id: 'calcaneus', title: 'Lateral approach to the calcaneus', refs: ['hop4-ch12'], blocks: [
      quickFig('tr-ap-an-ca-subtalar', 'Full-thickness flap raised, peroneal tendons carried forward, calcaneofibular ligament divided to expose the subtalar joint and the body of the calcaneus.', HOP('12-53', '667')),
      facts(
        ['Mainly for ORIF of displaced calcaneal fractures, which are always accompanied by marked swelling: let it subside before operating.', 'Hoppenfeld ch. 12.'],
        ['Assess the vascular status accurately; diabetes (especially with neuropathy) and smoking are relative contraindications.', 'Hoppenfeld ch. 12.'],
        ['No internervous plane: direct dissection to subcutaneous bone, not elevating superficial flaps.', 'Hoppenfeld ch. 12.']
      ),
      fig('tr-ap-an-ca-inc', 'L-shaped incision: distal limb from the base of the fifth metatarsal along the junction of dorsal and plantar skin, proximal limb from 6 to 8 cm above the heel, halfway between the fibula and the Achilles tendon.', HOP('12-51', '666')),
      fig('tr-ap-an-ca-deep', 'Dissection straight down to the lateral calcaneus; subtalar capsule and peroneal tendons.', HOP('12-52', '666')),
      how(['Position', 'Lateral, injured leg posterior and the other anterior, bony prominences padded, tourniquet.']),
      how(['Flap', 'Full-thickness flap, because the skin draws its blood supply from the tissue below; do not undermine superficial layers.']),
      warn('The sural nerve is vulnerable if the proximal limb of the incision is too far back. Wound breakdown is common in this traumatised area; most surgery is delayed until the swelling has settled.')
    ] }
  ]
});
