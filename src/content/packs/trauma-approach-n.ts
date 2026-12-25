import { HOPPENFELD_FIG as HOP } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, p, pack, quickFig, table, warn } from './kit';

const H12 = 'Courtesy: Hoppenfeld S, deBoer P, Buckley R. Surgical Exposures in Orthopaedics: The Anatomic Approach, 4th ed. (Lippincott Williams & Wilkins, 2009), chapter 12 (The Foot and Ankle).';

export const traumaApproachN = pack({
  id: 'trauma-approach-hindfoot-more-guide', title: 'Approaches: Talus, Subtalar and Medial Ankle (further exposures)', place: 'traumaApproachN', updated: '2026-12-25',
  summary: 'Further exposures of the ankle and hindfoot: the medial approach with medial malleolar osteotomy, the posteromedial approach, the anterolateral approach (ankle, talus, triple fusion), the lateral approach to the hindfoot, and the lateral approach to the posterior talocalcaneal joint. Position, incision, plane, dangers, with the book figures.',
  aliases: ['medial malleolar osteotomy', 'talar dome osteochondral lesion approach', 'posteromedial approach ankle', 'clubfoot posteromedial release', 'anterolateral approach ankle', 'ankle arthrodesis approach', 'triple arthrodesis approach', 'talus excision', 'lateral approach hindfoot', 'ollier approach', 'subtalar arthrodesis approach', 'posterior facet talocalcaneal approach', 'talus approach'],
  badges: ['Approach', 'Operative'],
  basis: 'Hoppenfeld, deBoer and Buckley, Surgical Exposures in Orthopaedics, 4th ed., chapter 12 (single anatomical source)',
  tagline: 'For the talar dome use the medial malleolar osteotomy, for fusions and talar work use the anterolateral or lateral hindfoot incisions, and in every case keep flaps thick: skin necrosis is the main risk.',
  stats: [
    ['Medial osteotomy', 'Shows the talar dome by everting the foot; use two K-wires plus a screw to stop rotation when fixing it', 'info', 'Hoppenfeld ch. 12, approach to the medial side of the ankle.'],
    ['Anterolateral', 'Exposes ankle, talonavicular, calcaneocuboid and talocalcaneal joints; used for ankle fusion and triple arthrodesis', 'info', 'Hoppenfeld ch. 12.'],
    ['Skin', 'Exposures here are notorious for flap necrosis: thick flaps, minimal retraction, no sharp curves', 'warn', 'Hoppenfeld ch. 12, lateral approach to the hindpart of the foot.'],
    ['Posteromedial', 'Gives limited exposure of the posterior malleolus and is technically demanding for fracture fixation', 'warn', 'Hoppenfeld ch. 12.']
  ],
  look: [
    'What joint: talar dome medially, posterior malleolus, tibiotalar, subtalar, talonavicular, calcaneocuboid?',
    'Skin and circulation: diabetic, smoker, swollen, previous scars?',
    'Which position: supine with a sandbag (lateral routes), figure of four (posteromedial), prone (posterolateral: see the ankle page)'
  ],
  act: [
    'Medial: 10 cm incision on the tip of the malleolus curved forward onto the foot; save the saphenous vein and nerve; release tibialis posterior; score the bone; osteotomise',
    'Anterolateral: 15 cm curved incision 2 cm anterior to the fibula; plane between peroneals and extensors; detach extensor digitorum brevis',
    'Lateral hindfoot: curved incision from below the lateral malleolus over the sinus tarsi to the talonavicular joint; do not undermine the skin'
  ],
  flags: [
    'Keep the long saphenous vein and nerve together on the medial side',
    'Preserve the dorsal cutaneous branches of the superficial peroneal nerve in the anterolateral approach',
    'Deflate the tourniquet and check haemostasis: the lateral tarsal artery branches bleed under the tourniquet'
  ],
  numbers: ['Medial approach incision 10 cm', 'Posteromedial incision 8 to 10 cm'],
  key: [
    ['Medial approach: no internervous plane but safe because the tibia is subcutaneous and all dissection stays on bone.', 'Hoppenfeld ch. 12.'],
    ['Anterolateral: the internervous plane is between peroneal muscles (superficial peroneal nerve) and extensors (deep peroneal nerve).', 'Hoppenfeld ch. 12.'],
    ['Lateral hindfoot: plane between peroneus tertius (deep peroneal nerve) and the peroneal tendons (superficial peroneal nerve).', 'Hoppenfeld ch. 12.']
  ],
  glance: [
    cards('Further hindfoot exposures', ['Medial with osteotomy', 'Talar dome, osteochondral fragment, loose body', 'Saphenous nerve and vein, tibialis posterior', 'info'], ['Posteromedial', 'Clubfoot release, posterior malleolus (limited)', 'Posterior tibial artery and tibial nerve', 'warn'], ['Anterolateral', 'Ankle and triple fusion, talus excision', 'Deep peroneal nerve, superficial peroneal branches', 'warn']),
    cards('Hindfoot joints', ['Lateral hindfoot', 'Triple arthrodesis: three joints', 'Skin necrosis, peroneal tendons', 'warn'], ['Posterior talocalcaneal', 'Posterior subtalar fusion', 'Sural nerve, short saphenous vein', 'warn']),
    dodont(['Score the medial malleolus before the osteotomy', 'Use K-wires plus screw for the osteotomy', 'Thick flaps and gentle retraction'], ['Retract hard on the tibial nerve', 'Cut the saphenous nerve or the sural nerve', 'Make sharp curves in the skin incision'])
  ],
  mistakes: [
    ['Medial malleolar osteotomy fixed with a screw alone', 'There is no interdigitation of fracture ends, so the fragment rotates as the screw tightens.', 'Add two K-wires, remove them after the screw is in; or tension band; realign the score marks (Hoppenfeld ch. 12).'],
    ['Tibialis posterior damaged by the osteotomy', 'The tendon runs immediately behind the medial malleolus, grooving the bone.', 'Release and retract it before cutting (Hoppenfeld ch. 12).'],
    ['Skin flap necrosis', 'Exposure in this area is notorious for it.', 'Thick flaps, minimal stripping and retraction, avoid sharp curves (Hoppenfeld ch. 12).']
  ],
  from: 'Hoppenfeld, deBoer and Buckley, Surgical Exposures in Orthopaedics, 4th ed. (2009), chapter 12, text and figures.',
  refs: ['hop4-ch12'],
  verify: [
    'ATLS is not among our sources.',
    'Single source: one anatomical atlas; no outcome comparison; no fixation or fusion technique.',
    'The sinus tarsi approach and the extensile (Ollier-type) approaches beyond this chapter are not described here.',
    'Not cross-checked against Rockwood, AO or a foot and ankle text.'
  ],
  parts: [
    { id: 'choose', title: 'Which one, and when', refs: ['hop4-ch12'], blocks: [
      ifthen('Ankle and hindfoot (beyond the basic fracture approaches)', [
        ['Talar dome osteochondral lesion, loose body, medial talus fragment', 'Medial approach with medial malleolar osteotomy', 'Evert the foot with the osteotomised malleolus turned down to show the dome.'],
        ['Soft tissue release behind the medial malleolus, clubfoot, limited posterior malleolus', 'Posteromedial approach', 'Soft-tissue use mainly; the posterior malleolar fixation is better from other approaches.'],
        ['Ankle arthrodesis, triple or pantalar fusion, talus excision or reduction', 'Anterolateral approach', 'Shows ankle, talonavicular, calcaneocuboid and talocalcaneal joints.'],
        ['Triple arthrodesis (three joints)', 'Lateral approach to the hindfoot', 'Excellent exposure of the three joints; skin is the hazard.'],
        ['Posterior facet of the subtalar joint only', 'Lateral approach to the posterior talocalcaneal joint', 'More exposure of the posterior facet than the anterolateral approach.']
      ], H12),
      table('Limits', ['Approach', 'Limit'], [
        ['Medial with osteotomy', 'Eversion limited by the intact fibula; not usually enlarged'],
        ['Posteromedial', 'Posterior tibial vessels and tibial nerve in the way; extend distally to the talonavicular joint'],
        ['Anterolateral', 'Extends proximally to the anterior compartment and distally to the tarsometatarsal joint'],
        ['Lateral hindfoot', 'Extends proximally behind the fibula (rarely needed)']
      ], H12),
      p('Single source: no disagreement to show. The standard ankle and calcaneal approaches are on the ankle and hindfoot page.'),
      link('/topic/trauma-approach-ankle-guide', 'Approaches: ankle and hindfoot'),
      link('/topic/trauma-talus-guide', 'Talus fractures'),
      link('/topic/trauma-approach-foot-guide', 'Approaches: midfoot and forefoot')
    ] },
    { id: 'medial', title: 'Medial approach with medial malleolar osteotomy', refs: ['hop4-ch12'], blocks: [
      quickFig('tr-ap-hf-ms-evert', 'Malleolus with the deltoid turned down; foot everted: the dome of the talus and the tibial surface in view.', HOP('12-17', '638')),
      facts(
        ['Uses: the medial side of the ankle joint, osteochondral fragments of the talus, loose bodies.', 'Hoppenfeld ch. 12.'],
        ['Supine, limb exsanguinated by elevation for 5 minutes or a soft rubber bandage, tourniquet; natural external rotation shows the malleolus.', 'Hoppenfeld ch. 12.'],
        ['10 cm longitudinal incision centred on the malleolar tip, from the tibial surface, curving forward onto the medial midfoot below.', 'Hoppenfeld ch. 12.']
      ),
      fig('tr-ap-hf-ms-inc', 'Incision with the long saphenous vein and nerve in front of the malleolus.', HOP('12-13', '635')),
      fig('tr-ap-hf-ms-flap', 'Flaps raised; capsule incision in front and retinaculum behind over tibialis posterior.', HOP('12-14', '636')),
      fig('tr-ap-hf-ms-score', 'Tibialis posterior retracted back; drill and tap the malleolus, score the line of the cut.', HOP('12-16', '637')),
      fig('tr-ap-hf-ms-osteo', 'Oblique osteotomy cut from above downward.', HOP('12-15', '637')),
      how(['Deep', 'Small longitudinal incision into the front of the capsule at the junction of malleolus and tibia; divide the flexor retinaculum; retract tibialis posterior back; drill, tap and score first; osteotomise obliquely; turn the malleolus with the deltoid downward and evert the foot.']),
      warn('Saphenous nerve and long saphenous vein are kept together to avoid a neuroma. Tibialis posterior is in particular danger. Fix with a screw plus two K-wires (or a tension band) because there is no interdigitation to prevent rotation.')
    ] },
    { id: 'posteromedial', title: 'Posteromedial approach', refs: ['hop4-ch12'], blocks: [
      quickFig('tr-ap-hf-pm-bundle', 'Flexor hallucis longus tunnel opened; tibialis posterior, flexor digitorum longus, posterior tibial artery and tibial nerve.', HOP('12-22', '642')),
      facts(
        ['Routinely used to explore the soft tissue behind the medial malleolus and in clubfoot release; gives only limited, demanding exposure of the posterior malleolus, so fixation is usually through other approaches.', 'Hoppenfeld ch. 12.'],
        ['Supine with the knee and hip flexed and the lateral ankle on the other knee, or lateral position with the affected leg down.', 'Hoppenfeld ch. 12.'],
        ['8 to 10 cm longitudinal incision midway between the medial malleolus and the Achilles tendon.', 'Hoppenfeld ch. 12.']
      ),
      fig('tr-ap-hf-pm-pos', 'Figure-of-four position with the hip externally rotated.', HOP('12-18', '639')),
      fig('tr-ap-hf-pm-inc', 'Incision midway between malleolus and Achilles tendon.', HOP('12-19', '640')),
      fig('tr-ap-hf-pm-deep', 'Deep fascia over the Achilles and the medial structures.', HOP('12-20', '641')),
      warn('The posterior neurovascular bundle is vulnerable: no forceful retraction of the tibial nerve (neurapraxia). The tibial nerve is large in young children and the flexor digitorum longus tendon is very small: identify every structure positively before dividing tendons. Extending to the talonavicular joint risks flap necrosis.')
    ] },
    { id: 'anterolateral', title: 'Anterolateral approach to the ankle and hindfoot', refs: ['hop4-ch12'], blocks: [
      quickFig('tr-ap-hf-al-joints', 'Extensor digitorum brevis reflected: the ankle, talonavicular, calcaneocuboid and talocalcaneal joints seen.', HOP('12-38', '656')),
      facts(
        ['Commonly used for ankle fusion; also triple and pantalar arthrodesis, excision of the entire talus, or reduction of a dislocated talus.', 'Hoppenfeld ch. 12.'],
        ['Supine, large sandbag under the buttock to bring the lateral malleolus forward.', 'Hoppenfeld ch. 12.'],
        ['15 cm gently curved incision from 5 cm above the joint, 2 cm in front of the fibula, crossing the joint 2 cm medial to the malleolar tip and ending 2 cm medial to the base of the fifth metatarsal.', 'Hoppenfeld ch. 12.']
      ),
      fig('tr-ap-hf-al-inc', 'Incision, with the distal tibia, malleolus and fifth metatarsal styloid.', HOP('12-34', '653')),
      fig('tr-ap-hf-al-fascia', 'Retinacula cut, no skin flaps; extensor tendons and peroneus tertius identified.', HOP('12-35', '654')),
      fig('tr-ap-hf-al-edb', 'Extensor digitorum brevis detached; sinus tarsi fat pad kept.', HOP('12-37', '655')),
      how(['Plane', 'Between the peroneal muscles (superficial peroneal nerve) and extensor muscles (deep peroneal nerve); retract the extensors medially.']),
      how(['Deep', 'Detach extensor digitorum brevis by sharp dissection, cauterise lateral tarsal artery branches; reflect with the fascia, fat and skin as one flap; expose talonavicular and calcaneocuboid capsules; clear or turn down the sinus tarsi fat pad for the talocalcaneal joint. Preserving the pad prevents an ugly dimple and helps healing.']),
      warn('The deep peroneal nerve and anterior tibial artery cross the front of the ankle: stay on bone. Preserve dorsal cutaneous branches of the superficial peroneal nerve.')
    ] },
    { id: 'lateral', title: 'Lateral approaches to the hindfoot and posterior subtalar joint', refs: ['hop4-ch12'], blocks: [
      quickFig('tr-ap-hf-lh-capsule', 'Extensor digitorum brevis reflected: talonavicular and calcaneocuboid capsules, sinus tarsi fat pad, bifurcate and cervical ligaments.', HOP('12-43', '660')),
      facts(
        ['Lateral approach to the hindfoot exposes the talocalcaneonavicular, posterior talocalcaneal and calcaneocuboid joints: the triple arthrodesis approach.', 'Hoppenfeld ch. 12.'],
        ['Supine with a sandbag under the buttock, table tilted away. Curved incision from just distal and posterior to the malleolar tip over the sinus tarsi and then medially to the talonavicular joint.', 'Hoppenfeld ch. 12.'],
        ['Plane between peroneus tertius (deep peroneal nerve) and the peroneal tendons (superficial peroneal nerve).', 'Hoppenfeld ch. 12.']
      ),
      fig('tr-ap-hf-lh-inc', 'Curved incision over the sinus tarsi to the talonavicular joint.', HOP('12-39', '657')),
      fig('tr-ap-hf-lh-fascia', 'Deep fascia opened; extensor tendons retracted medially.', HOP('12-40', '658')),
      fig('tr-ap-hf-lh-pad', 'Sinus tarsi fat pad kept with the flap; extensor digitorum brevis origin.', HOP('12-42', '659')),
      fig('tr-ap-hf-lh-post', 'Peroneal retinacula opened, peroneal tendons reflected forward: posterior talocalcaneal capsule.', HOP('12-45', '661')),
      how(['Inversion', 'Both the talocalcaneonavicular joint and the posterior subtalar joint must be incised before inversion opens either one.']),
      warn('Skin flap necrosis is the notorious complication: do not mobilise flaps widely, cut them thick, avoid sharp curves.'),
    ] },
    { id: 'subtalar', title: 'Lateral approach to the posterior talocalcaneal joint', refs: ['hop4-ch12'], blocks: [
      quickFig('tr-ap-hf-pt-tend', 'Posterior talocalcaneal approach: peroneal tendon sheaths and retinacula under the curved incision.', HOP('12-47', '663')),
      fig('tr-ap-hf-pt-inc', 'Curved 10 to 13 cm incision from 4 cm above the malleolar tip along the back of the fibula and over the peroneal tubercle; short saphenous vein and sural nerve nearby.', HOP('12-46', '662')),
      fig('tr-ap-hf-pt-joint', 'Peroneals retracted forward, the posterior joint capsule incised.', HOP('12-49', '664')),
      facts(
        ['Mainly for arthrodesis of the posterior talocalcaneal joint; exposes the posterior facet more extensively than the anterolateral approach.', 'Hoppenfeld ch. 12.'],
        ['Supine with a buttock sandbag, support under the opposite iliac crest, table tilted 20 to 30 degrees away.', 'Hoppenfeld ch. 12.'],
        ['No internervous plane: the peroneal tendons share the superficial peroneal nerve, which supplies them well proximal to the approach.', 'Hoppenfeld ch. 12.']
      )
    ] }
  ]
});
