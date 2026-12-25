import { HOPPENFELD_FIG as HOP } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, p, pack, quickFig, table, warn } from './kit';

const H12 = 'Courtesy: Hoppenfeld S, deBoer P, Buckley R. Surgical Exposures in Orthopaedics: The Anatomic Approach, 4th ed. (Lippincott Williams & Wilkins, 2009), chapter 12 (The Foot and Ankle).';

export const traumaApproachO = pack({
  id: 'trauma-approach-foot-guide', title: 'Approaches: Midfoot and Forefoot', place: 'traumaApproachO', updated: '2026-12-25',
  summary: 'Surgical exposures of the midfoot and forefoot: dorsomedial and dorsolateral midfoot (Lisfranc, tarsal fusion, tendon insertions), the dorsal and dorsomedial approach to the great toe metatarsophalangeal joint (bunion, hallux rigidus, fusion), the dorsal approach to the lesser MTP joints, and the dorsal web space approach (Morton neuroma). Incision, nerves, dangers, with the book figures.',
  aliases: ['lisfranc approach', 'midfoot approach', 'dorsal approach to midfoot', 'bunion surgery approach', 'hallux valgus approach', 'hallux rigidus approach', 'first mtp fusion approach', 'dorsomedial approach great toe', 'lesser toe mtp approach', 'metatarsal head excision approach', 'morton neuroma approach', 'web space foot approach', 'interdigital neuroma excision', 'forefoot approach'],
  badges: ['Approach', 'Operative'],
  basis: 'Hoppenfeld, deBoer and Buckley, Surgical Exposures in Orthopaedics, 4th ed., chapter 12 (single anatomical source)',
  tagline: 'Dorsal incisions parallel to the extensor tendons, thick flaps, and nothing on the plantar weight-bearing skin; keep the dorsal digital nerves and the flexor hallucis longus safe.',
  stats: [
    ['Midfoot', 'No internervous plane; longitudinal incisions avoid cutaneous nerves; use two incisions for Lisfranc fractures', 'info', 'Hoppenfeld ch. 12, dorsal approaches to the middle part of the foot.'],
    ['Great toe', 'Dorsomedial is by far the commonest incision; the dorsal digital nerve runs along it', 'info', 'Hoppenfeld ch. 12.'],
    ['Metatarsal head', 'Stripping all soft tissue off the metatarsal before a distal osteotomy makes the head avascular', 'warn', 'Hoppenfeld ch. 12.'],
    ['Plantar', 'Plantar approaches scar the weight-bearing skin: avoided', 'warn', 'Hoppenfeld ch. 12.']
  ],
  look: [
    'Which structure: Lisfranc, talonavicular, cuneiforms, base of fifth metatarsal, first MTP, lesser MTP, web space?',
    'Landmarks palpable: navicular tubercle, first MT base, fifth MT styloid, metatarsal heads (thumb plantar, finger dorsal)',
    'Is the pathology a bunion with an inflamed bursa? The medial skin there is thin'
  ],
  act: [
    'Midfoot: longitudinal incision directly over the area; separate incisions medial and lateral; transverse only for wedge tarsectomy',
    'Great toe: dorsomedial incision just proximal to the IP joint curving over the MTP, medial to extensor hallucis longus',
    'Lesser MTP: 2 to 3 cm longitudinal incision dorsolateral to the extensor tendon; web space: dorsal longitudinal incision 2 to 3 cm'
  ],
  flags: [
    'Do not cut the extensor hallucis longus tendon, which bowstrings laterally in a bunion',
    'The flexor hallucis longus lies in a groove on the plantar surface of the proximal phalanx: do not damage it stripping the base',
    'In web space surgery on adjacent clefts, do not divide both digital arteries to one toe'
  ],
  numbers: ['Great toe dorsal incision ends 2 to 3 cm proximal to the MTP joint', 'Lesser MTP incision 2 to 3 cm'],
  key: [
    ['Midfoot approaches: all structures are subcutaneous; take care to avoid damaging the insertions of tibialis anterior, peroneus longus, peroneus brevis and tibialis posterior.', 'Hoppenfeld ch. 12.'],
    ['Great toe: no internervous plane; the toe is framed by branches of the saphenous nerve medially and the deep peroneal nerve laterally.', 'Hoppenfeld ch. 12.'],
    ['Lesser MTP: the plantar nerves and vessels lie between the heads beneath the deep transverse metatarsal ligament and are safe while the dissection stays dorsal.', 'Hoppenfeld ch. 12.']
  ],
  glance: [
    cards('Midfoot and forefoot', ['Dorsomedial midfoot', 'Talonavicular, navicular-cuneiform, first TMT; tibialis anterior and posterior insertions', 'Cutaneous nerves', 'info'], ['Dorsolateral midfoot', 'Calcaneocuboid, base of fifth metatarsal', 'Peroneus brevis insertion', 'info'], ['Great toe MTP', 'Bunion, hallux rigidus, fusion, osteotomy', 'Dorsal digital nerve, EHL, FHL', 'warn']),
    cards('Lesser toes', ['Lesser MTP', 'Metatarsal head excision, osteotomy, phalangectomy', 'Dorsal digital nerves; plantar nerves safe', 'info'], ['Web space', 'Morton neuroma, web infection, first web adductor tenotomy', 'Digital artery pairs', 'warn']),
    dodont(['Longitudinal incisions over what you need', 'Use a Z-lengthening if the extensor is to be divided', 'Strip only a minimum of periosteum'], ['Use plantar incisions on the weight-bearing skin', 'Strip all soft tissue from the first metatarsal before a distal osteotomy', 'Cut across the nerve running next to the incision'])
  ],
  mistakes: [
    ['Over-stripping the first metatarsal', 'The metatarsal head is rendered avascular if all soft-tissue attachments are removed before a distal osteotomy.', 'Strip only a minimum of periosteum and keep the attachments (Hoppenfeld ch. 12).'],
    ['Cutting the dorsal digital nerve', 'A branch of the medial cutaneous nerve runs along the dorsomedial incision and can form a painful neuroma.', 'Retract it laterally with the skin flap (Hoppenfeld ch. 12).'],
    ['Dividing both digital arteries of one toe', 'One digital artery can be cut without ischaemia, but incision of the second artery in the next web space can cause it.', 'Plan which clefts are explored and avoid disrupting the supply (Hoppenfeld ch. 12).']
  ],
  from: 'Hoppenfeld, deBoer and Buckley, Surgical Exposures in Orthopaedics, 4th ed. (2009), chapter 12, text and figures.',
  refs: ['hop4-ch12'],
  verify: [
    'ATLS is not among our sources.',
    'Single source: one anatomical atlas; no outcome comparison and no bunion or arthrodesis technique (the book says details of technique are beyond its scope).',
    'Plantar and medial approaches to the midfoot, and the approaches to the sesamoids, are not described here.',
    'Not cross-checked against Rockwood, AO or a foot and ankle text.'
  ],
  parts: [
    { id: 'choose', title: 'Which one, and when', refs: ['hop4-ch12'], blocks: [
      ifthen('Midfoot and forefoot', [
        ['Talonavicular, navicular-cuneiform, first TMT, tendon insertions of tibialis anterior and posterior', 'Dorsomedial midfoot approach', 'Longitudinal over the joint to be exposed.'],
        ['Calcaneocuboid, base of the fifth metatarsal', 'Dorsolateral midfoot approach', 'Peroneus brevis inserts at the styloid process.'],
        ['Lisfranc fracture-dislocation', 'Two separate longitudinal incisions', 'Nearly always needed for open reduction.'],
        ['Bunion, hallux rigidus, first MTP fusion, distal metatarsal osteotomy', 'Dorsomedial (commonest) or dorsal approach to the great toe MTP', 'Dorsal: just medial to extensor hallucis longus, straight.'],
        ['Lesser MTP: metatarsal head, osteotomy, phalangectomy, capsulotomy', 'Dorsal approach, dorsolateral to the extensor tendon', 'Between adjacent joints if two are needed.'],
        ['Morton neuroma, web space infection, first web adductor tenotomy', 'Dorsal web space approach', 'Most used for the third and fourth cleft.']
      ], H12),
      table('Limits', ['Approach', 'Limit'], [
        ['Midfoot', 'Extend proximally: laterally up behind the fibula, medially up behind the malleolus (the posteromedial approach, controversial for safety)'],
        ['Great toe MTP', 'Cannot usefully be extended to other joints; extend proximally for the metatarsal shaft'],
        ['Web space', 'Single cleft; more clefts need care about the arterial supply']
      ], H12),
      p('Single source: no disagreement to show. The book states that indications and operative technique for these operations are beyond its scope.'),
      link('/topic/trauma-midfoot-lisfranc-guide', 'Midfoot and Lisfranc injuries'),
      link('/topic/trauma-forefoot-guide', 'Forefoot injuries'),
      link('/topic/trauma-approach-ankle-guide', 'Approaches: ankle and hindfoot'),
      link('/topic/trauma-approach-hindfoot-more-guide', 'Approaches: talus, subtalar and medial ankle')
    ] },
    { id: 'midfoot', title: 'Dorsal approaches to the midfoot', refs: ['hop4-ch12'], blocks: [
      quickFig('tr-ap-ff-mid-dm-deep', 'Dorsomedial exposure: talonavicular, navicular-cuneiform and first metatarsocuneiform joints; tibialis anterior and posterior insertions.', HOP('12-68', '681')),
      facts(
        ['Midfoot runs from the talonavicular and calcaneocuboid joints to the Lisfranc joints; the bones are superficial. Uses: tendon insertion work for muscle imbalance and flatfoot, accessory navicular, Lisfranc fractures, local tarsal fusion.', 'Hoppenfeld ch. 12.'],
        ['Supine; dorsomedial approaches in natural slight external rotation, dorsolateral approaches with a sandbag under the buttock; tourniquet.', 'Hoppenfeld ch. 12.'],
        ['Landmarks: head of talus just behind the navicular tubercle (palpable motion on inversion), first MT base, fifth MT styloid.', 'Hoppenfeld ch. 12.']
      ),
      fig('tr-ap-ff-mid-inc', 'Osteology: tibia, talus, navicular, cuneiforms, cuboid and the peroneal tubercle.', HOP('12-66', '679')),
      fig('tr-ap-ff-mid-dm', 'Dorsomedial incision for the talonavicular, navicular-medial cuneiform and first metatarsocuneiform joints.', HOP('12-67', '680')),
      fig('tr-ap-ff-mid-dl', 'Dorsolateral incision to the calcaneocuboid joint and the base of the fifth metatarsal.', HOP('12-69', '681')),
      fig('tr-ap-ff-mid-tend', 'Dorsolateral exposure: peroneus brevis inserting into the styloid, the calcaneocuboid capsule.', HOP('12-70', '682')),
      how(['Technique', 'Longitudinal incision directly over the structure; cut straight to it with thick flaps and little retraction; if both sides are needed, use two separate incisions, centred on each.']),
      warn('The four tendons controlling inversion and eversion (tibialis anterior, peroneus longus, peroneus brevis, tibialis posterior) insert here: do not damage the insertions. Transverse incisions for wedge tarsectomy cut cutaneous nerves and leave dorsal numbness.')
    ] },
    { id: 'great-toe', title: 'Great toe MTP joint (dorsomedial and dorsal)', refs: ['hop4-ch12'], blocks: [
      quickFig('tr-ap-ff-gt-nerve', 'Joint capsule flap with the dorsal digital nerve retracted laterally with the skin flap.', HOP('12-72', '684')),
      facts(
        ['Uses: excision of the metatarsal head or the base of the proximal phalanx, bunionectomy, distal metatarsal osteotomy, soft-tissue correction of hallux valgus, arthrodesis, joint replacement, wedge osteotomy of the proximal phalanx.', 'Hoppenfeld ch. 12.'],
        ['Supine, thigh tourniquet, or a soft rubber bandage at the ankle.', 'Hoppenfeld ch. 12.'],
        ['Dorsomedial incision: from just proximal to the IP joint, over the MTP joint medial to extensor hallucis longus, and along the medial first metatarsal ending 2 to 3 cm from the joint. Dorsal incision: straight, just medial to the EHL, ending 2 to 3 cm proximal to the MTP.', 'Hoppenfeld ch. 12.']
      ),
      fig('tr-ap-ff-gt-dm', 'Dorsomedial incision over the first metatarsal head (area of the bunion); the dorsal digital nerve above it.', HOP('12-71', '684')),
      fig('tr-ap-ff-gt-cap', 'U-shaped capsular incision based on the proximal phalanx, bunion and joint capsule flap.', HOP('12-73', '684')),
      fig('tr-ap-ff-gt-dorsal', 'Dorsal versus dorsomedial incisions with the saphenous and deep peroneal nerves.', HOP('12-74', '685')),
      fig('tr-ap-ff-gt-open', 'Dorsal capsule incised and the joint entered.', HOP('12-75', '686')),
      warn('The medial skin is thinner than the dorsum and may not heal as well. The tendon of extensor hallucis longus lies at the lateral edge: do not cut it. Flexor hallucis longus lies in a groove under the proximal phalanx base: protect it while stripping. The dorsal digital nerve must be seen and protected.')
    ] },
    { id: 'lesser', title: 'Lesser toes: MTP joints and web space', refs: ['hop4-ch12'], blocks: [
      quickFig('tr-ap-ff-lt-inc', 'Dorsal incision beside the extensor tendon; branches of the superficial peroneal, deep peroneal and saphenous nerves on the dorsum.', HOP('12-78', '688')),
      facts(
        ['Dorsal approach avoids plantar skin, the weight-bearing surface; uses: metatarsal head excision, distal osteotomy, partial phalangectomy, rare MTP fusion, capsulotomy.', 'Hoppenfeld ch. 12.'],
        ['Supine, bolster under the thigh so the sole lies flat; 2 to 3 cm longitudinal incision just lateral to the long extensor tendon over the joint, or transverse, or between two adjacent joints.', 'Hoppenfeld ch. 12.'],
        ['Web space: 2 to 3 cm dorsal longitudinal incision centred on the cleft; open the deep transverse metatarsal ligament with scissors in a longitudinal plane to see the neurovascular bundle; the neuroma often bulges into the wound.', 'Hoppenfeld ch. 12.']
      ),
      fig('tr-ap-ff-lt-pos', 'Bolster under the thigh, sole flat on the table.', HOP('12-77', '687')),
      fig('tr-ap-ff-lt-cap', 'Extensor retracted, dorsal capsule of the MTP joint incised longitudinally.', HOP('12-80', '689')),
      fig('tr-ap-ff-web-open', 'Dorsal incisions over the web spaces with the dorsal cutaneous nerves.', HOP('12-82', '690')),
      fig('tr-ap-ff-web-anat', 'Deep transverse metatarsal ligament and the neuroma in the nerve to the third web space.', HOP('12-84', '691')),
      warn('Plantar nerves and vessels lie between the heads beneath the deep transverse ligament: safe while you stay dorsal. Do not cut dorsal cutaneous nerves under the incision. Cutting one digital artery does not make a toe ischaemic, but cutting the second artery of the same toe in the next web space may.')
    ] }
  ]
});
