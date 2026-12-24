import { HOPPENFELD_FIG as HOP } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, p, pack, quickFig, table, warn } from './kit';

const H11 = 'Courtesy: Hoppenfeld S, deBoer P, Buckley R. Surgical Exposures in Orthopaedics: The Anatomic Approach, 4th ed. (Lippincott Williams & Wilkins, 2009), chapter 11 (The Tibia and Fibula).';

export const traumaApproachF = pack({
  id: 'trauma-approach-tibia-guide', title: 'Approaches: Tibia and Fibula', place: 'traumaApproachF', updated: '2026-12-24',
  summary: 'Surgical exposures for tibial plateau, shaft, distal tibia and fibular fractures: anterolateral and posteromedial plateau approaches, minimal-access windows, the anterior and posterolateral tibial approaches, the fibula approach and the entry incision for tibial nailing, with the nerves and vessels at risk.',
  aliases: ['anterolateral approach tibial plateau', 'posteromedial approach proximal tibia', 'anterior approach tibia', 'posterolateral approach tibia', 'approach to fibula', 'tibial nail entry', 'minimal access distal tibia', 'mipo tibia', 'fasciotomy incisions leg', 'common peroneal nerve fibula approach'],
  badges: ['Approach', 'Operative'],
  basis: 'Hoppenfeld, deBoer and Buckley, Surgical Exposures in Orthopaedics, 4th ed., chapter 11 (single anatomical source)',
  tagline: 'Plateau: choose the side of the fragment, lateral or posteromedial, and wait for the skin. Shaft: anterior is the usual route; posterolateral saves a limb when the front skin has failed. Nail: small incision beside the patellar tendon.',
  stats: [
    ['Wait for skin', 'Plateau and distal tibia swell and blister: do not open through bad skin; a delay before definitive surgery is common', 'warn', 'Hoppenfeld ch. 11, plateau and distal tibia sections.'],
    ['Periosteum', 'Distal tibia windows stay outside the periosteum, which is the main blood supply of the bone: epi-periosteal, not subperiosteal', 'warn', 'Hoppenfeld ch. 11, minimal access to the distal tibia.'],
    ['Saphenous', 'Long saphenous vein and saphenous nerve lie just in front of the posteromedial approach and on the medial tibia: find and keep them', 'warn', 'Hoppenfeld ch. 11, posteromedial and anterior approaches.'],
    ['Peroneal nerve', 'Common peroneal nerve is subcutaneous over the fibular neck: a bold incision can cut it', 'warn', 'Hoppenfeld ch. 11, approach to the fibula.']
  ],
  look: [
    'Which part: lateral plateau, medial or posteromedial plateau, shaft, distal tibia, fibula?',
    'How is the skin: swollen, blistered, scarred or draining over the front of the tibia?',
    'Is a nail enough (small entry) or is open reduction and a plate needed?'
  ],
  act: [
    'Lateral plateau fragment: anterolateral approach, or two small windows for a percutaneous plate',
    'Large posteromedial fragment: posteromedial approach, plate on the compression side',
    'Shaft with good skin: anterior approach; failed front skin: posterolateral approach'
  ],
  flags: [
    'No formal exposure through blisters or massive swelling: wait',
    'Nail entry too far back damages the ACL insertion; too far down splits the anterior cortex'
  ],
  numbers: ['Nail incision about 5 cm', 'Distal tibia windows 3 to 4 cm and proximal longitudinal', 'Knee flexed past 90 degrees for the nail'],
  key: [
    ['The anterior approach is the preferred approach to the tibial shaft except where the skin is scarred or has draining sinuses; the posterolateral approach is rarely used but can save the limb when anterior skin has broken down.', 'Hoppenfeld ch. 11, introduction.'],
    ['The anterolateral and posteromedial plateau approaches are often used together for complex proximal tibial fractures, one for the lateral and one for the posteromedial fragment.', 'Hoppenfeld ch. 11, introduction.'],
    ['Longitudinal incisions over the tibia heal well; transverse and irregular wounds heal poorly, especially over the lower third where the skin is thin.', 'Hoppenfeld ch. 11, anterior approach.']
  ],
  glance: [
    cards('Plateau and shaft', ['Anterolateral', 'Lateral plateau', 'Superficial peroneal n., lateral meniscus', 'info'], ['Posteromedial', 'Posteromedial fragment', 'Saphenous vein and nerve', 'warn'], ['Anterior', 'Shaft, plate on the medial side', 'Saphenous vein, thin skin below', 'info'], ['Posterolateral', 'Back-up when front skin fails', 'Peroneal artery branches', 'info']),
    cards('Distal tibia, fibula, nail', ['Distal windows', 'Percutaneous plate', 'Keep the periosteum', 'info'], ['Fibula', 'Plate, graft, resection', 'Common peroneal nerve', 'warn'], ['Nail entry', 'About 5 cm, medial to the tendon', 'Saphenous infrapatellar branch', 'info']),
    dodont(['Wait for blisters and swelling to settle before a plateau or distal tibia approach', 'Keep the periosteum on the distal tibia: work on top of it', 'Confirm the nail entry on AP and lateral images'], ['Strip an isolated fragment of its periosteum', 'Use transverse or irregular incisions over the lower tibia', 'Put the thigh support in the popliteal fossa'])
  ],
  mistakes: [
    ['Opening the plateau or distal tibia through swollen, blistered skin', 'The soft tissue over both is thin; early formal surgery risks wound breakdown over the implant.', 'Delay definitive surgery until swelling and blisters settle, or use the small-window routes only when soft tissues are good (Hoppenfeld ch. 11).'],
    ['Stripping the periosteum on the distal tibia', 'The periosteum carries significant blood supply to the bone; subperiosteal dissection devascularises it.', 'Slide a blunt elevator epi-periosteally between the two small windows (Hoppenfeld ch. 11).'],
    ['Taking the nail entry too far back or too far down', 'Too far back damages the tibial insertion of the ACL and the anterior horn of the medial meniscus; too far down splits the anterior cortex.', 'Template on the AP film, then confirm the entry on AP and lateral images before entering the bone (Hoppenfeld ch. 11).']
  ],
  from: 'Hoppenfeld, deBoer and Buckley, Surgical Exposures in Orthopaedics, 4th ed. (2009), chapter 11, text and figures.',
  refs: ['hop4-ch11'],
  verify: [
    'ATLS is not among our sources.',
    'Single source: one anatomical atlas of approaches; which approach gives better results for a given fracture is not compared there.',
    'The knee approaches (medial parapatellar, lateral, posterior) are on a separate page; the proximal and distal extensions of the posterolateral tibial approach were not all read.',
    'Fasciotomy incisions are described only as the exposure; the indication and timing are on the compartment syndrome page.',
    'Not cross-checked against Rockwood or AO surgical reference chapters.'
  ],
  parts: [
    { id: 'choose', title: 'Which one, and when', refs: ['hop4-ch11'], blocks: [
      ifthen('Tibia and fibula', [
        ['Lateral plateau fracture needing joint exposure, graft or osteotomy', 'Anterolateral approach', 'Skin does not lie over the bone; meniscus lifted to see the joint surface.'],
        ['Lateral plateau fracture that does not need the joint opened', 'Minimal-access anterolateral (two windows)', 'Pre-contoured plate slid under tibialis anterior; image intensifier needed.'],
        ['Large posteromedial fragment in a complex proximal fracture', 'Posteromedial approach', 'Plate on the compression side stops varus; skin usually free of blisters.'],
        ['Shaft: plate, graft, osteomyelitis, tumour, with good anterior skin', 'Anterior approach', 'Preferred approach; safe and easy; plate on the medial side.'],
        ['Shaft when the front skin is scarred, infected or has sinuses', 'Posterolateral approach', 'Technically demanding; can save the limb; also for grafting nonunion.'],
        ['Distal metaphyseal fracture, soft tissue in good condition', 'Distal tibia windows', 'Small incisions over the subcutaneous surface; keep periosteum.'],
        ['Shaft fracture, pathological fracture, delayed union or nonunion for a nail', 'Nail entry incision', 'About 5 cm beside the patellar tendon; entry set by imaging.'],
        ['Plate or graft on the fibula, resection, fibular strut graft', 'Fibula approach', 'Common peroneal nerve at the top; lower fourth is subcutaneous.']
      ], H11),
      table('Limits', ['Approach', 'Limit'], [
        ['Anterolateral plateau', 'No internervous plane; epi-periosteal; extends up to the distal femur and down the tibia'],
        ['Posteromedial', 'No internervous plane; plane between bone and gastrocnemius; extends to the popliteal vessels and down to the compartments'],
        ['Anterior', 'No internervous plane; extends up to the knee and down to the foot'],
        ['Nail entry', 'Excellent view of the entry point but cannot usefully be enlarged']
      ], H11),
      p('Single source: no disagreement to show. Fixation choice for each fracture is on its own page.'),
      link('/topic/trauma-tibial-plateau-guide', 'Tibial plateau fractures'),
      link('/topic/trauma-tibial-shaft-guide', 'Tibial shaft fractures'),
      link('/topic/trauma-pilon-fracture-guide', 'Pilon fractures'),
      link('/topic/trauma-ankle-fracture-guide', 'Ankle fractures')
    ] },
    { id: 'plateau', title: 'Lateral plateau: anterolateral approach', refs: ['hop4-ch11'], blocks: [
      quickFig('tr-ap-ti-menisc', 'Joint capsule and lateral meniscus reflected up on stay sutures to expose the articular surface of the lateral tibial plateau; tibialis anterior elevated below.', HOP('11-4', '589')),
      facts(
        ['Uses: ORIF of lateral plateau fractures, grafting, osteomyelitis, tumour, osteotomy. Preferred to a direct anterior approach because the skin does not overlie the bone.', 'Hoppenfeld ch. 11.'],
        ['The soft tissue is thin: delay surgery until swelling and blisters have settled.', 'Hoppenfeld ch. 11.'],
        ['No internervous plane: the dissection is epi-periosteal and does not disturb the nerves of the extensor compartment.', 'Hoppenfeld ch. 11.']
      ),
      fig('tr-ap-ti-pos60', 'Supine on a radiolucent table with a firm wedge under the knee, flexing it to about 60 degrees.', HOP('11-1', '587')),
      fig('tr-ap-ti-inc-lat', 'S-shaped incision from 3 to 5 cm above the joint line, just lateral to the patellar tendon, curving over Gerdy tubercle and down about 1 cm lateral to the anterior tibial border.', HOP('11-2', '587')),
      fig('tr-ap-ti-capsule', 'Capsule incised longitudinally down to the superior border of the lateral meniscus; the tibialis anterior origin lies below.', HOP('11-3', '588')),
      how(['Skin', 'S-shaped incision as in the figure; deepen to the capsule and to the fascia over tibialis anterior.']),
      how(['Joint', 'Incise the capsule down to the superior border of the lateral meniscus without dividing the meniscus; detach it from its soft-tissue attachments on stay sutures, keeping its anterior attachment, and develop the plane under the meniscus.']),
      how(['Shaft', 'Incise the fascia over tibialis anterior and mobilise the muscle off the lateral tibia.']),
      how(['Extend', 'Proximally to the lateral distal femur; distally along the tibia, splitting or detaching tibialis anterior, toward the ankle.']),
      warn('The superficial peroneal nerve is variable but is usually well posterior; the lateral meniscus is the other structure at risk.'),
      quickFig('tr-ap-ti-tunnel', 'Minimal-access route: two small windows joined by an epi-periosteal tunnel along the lateral tibia for a pre-contoured plate.', HOP('11-7', '591')),
      fig('tr-ap-ti-dist-win', 'Proximal window just lateral to Gerdy tubercle and a distal window beside the tibial crest, the plate to be slid between them.', HOP('11-5', '590')),
      p('Minimal access: proximal incision 5 to 6 cm just proximal and lateral to Gerdy tubercle, curved; distal incision 5 to 6 cm, about 2 cm lateral to the tibial crest. Use only when the joint need not be opened, check position on the image intensifier, and delay if swelling or blisters are massive.')
    ] },
    { id: 'posteromedial', title: 'Posteromedial approach to the proximal tibia', refs: ['hop4-ch11'], blocks: [
      quickFig('tr-ap-ti-pm-deep', 'Posteromedial tibia exposed between the pes anserinus muscles and the medial head of gastrocnemius.', HOP('11-11', '595')),
      facts(
        ['For a large posteromedial fragment in a complex proximal tibial fracture; a plate here resists varus because it is on the compression side. Uses: medial plateau ORIF, bicondylar fractures, osteotomy.', 'Hoppenfeld ch. 11.'],
        ['The skin is usually free of blisters; delay if it is poor.', 'Hoppenfeld ch. 11.'],
        ['No internervous plane: the plane between the bone and the gastrocnemius is used.', 'Hoppenfeld ch. 11.']
      ),
      fig('tr-ap-ti-pm-pos', 'Supine with the opposite hip raised on a sandbag, the surgeon on the opposite side.', HOP('11-8', '592')),
      fig('tr-ap-ti-pm-inc', 'Longitudinal incision of about 6 cm over the posteromedial border of the proximal tibia.', HOP('11-9', '593')),
      fig('tr-ap-ti-pes', 'Pes anserinus (sartorius, gracilis, semitendinosus) divided or partly resected and reflected posteriorly.', HOP('11-10', '594')),
      how(['Superficial', 'Deepen through fat; the long saphenous vein and saphenous nerve are just in front: find and keep them.']),
      how(['Deep', 'Divide the pes anserinus along the incision, or resect part of it from the tibia and reflect it back; develop the epi-periosteal plane to the posteromedial border.']),
      how(['Extend', 'Proximally to the posteromedial corner and the popliteal vessels; distally to release the superficial and deep posterior compartments.']),
      warn('Stay on bone behind the pes: the popliteal vessels lie behind the posteromedial corner.')
    ] },
    { id: 'anterior', title: 'Shaft: anterior approach', refs: ['hop4-ch11'], blocks: [
      quickFig('tr-ap-ti-ant-lat', 'Tibialis anterior lifted from the lateral surface of the tibia and the periosteum incised over the fracture.', HOP('11-15', '599')),
      facts(
        ['Safe, easy access to the medial subcutaneous and lateral extensor surfaces; uses include ORIF, grafting, osteomyelitis and tumours.', 'Hoppenfeld ch. 11.'],
        ['Plates on the subcutaneous (medial, tension) side are placed correctly biomechanically and are easier to contour; some surgeons prefer the lateral side.', 'Hoppenfeld ch. 11.'],
        ['Preferred approach except where skin is scarred or draining; no internervous plane.', 'Hoppenfeld ch. 11.']
      ),
      fig('tr-ap-ti-ant-pos', 'Supine; a tourniquet is optional.', HOP('11-12', '596')),
      fig('tr-ap-ti-ant-inc', 'Longitudinal incision parallel to and about 1 cm lateral to the anterior border of the tibia.', HOP('11-13', '597')),
      fig('tr-ap-ti-ant-flap', 'Skin flaps raised; deep fascia incised over the medial border of tibialis anterior to reach the lateral surface.', HOP('11-14', '598')),
      how(['Incision', 'Longer incision rather than forcible retraction; periosteal stripping at a minimum; never strip an isolated fragment.']),
      how(['Lateral surface', 'Reflect tibialis anterior, the only muscle arising from the lateral surface, and retract it laterally.']),
      how(['Extend', 'Proximally along the medial patella to the knee; distally over the medial side of the hindfoot.']),
      warn('The long saphenous vein runs up the medial calf and is easily injured; keep it for future vascular procedures. Close the flaps meticulously: skin over the lower third is thin.')
    ] },
    { id: 'distal', title: 'Distal tibia: minimal-access windows', refs: ['hop4-ch11'], blocks: [
      quickFig('tr-ap-ti-mipo-b', 'Blunt elevator passed epi-periosteally between the distal and proximal skin incisions.', HOP('11-18', '601')),
      facts(
        ['Uses: ORIF of distal tibial fractures, especially multifragmentary metaphyseal fractures; biopsy of tumour; corrective osteotomy; malunion.', 'Hoppenfeld ch. 11.'],
        ['Use only when the soft tissue is in good condition; a delay before definitive surgery is not uncommon.', 'Hoppenfeld ch. 11.'],
        ['The periosteum supplies significant blood to the bone and is not removed: the plane lies between the periosteum and subcutaneous tissue.', 'Hoppenfeld ch. 11.']
      ),
      fig('tr-ap-ti-mipo-inc', 'Distal incision 3 to 4 cm from just below the medial malleolus; proximal longitudinal incision halfway between the anterior and posterior borders, its place set under the image intensifier.', HOP('11-16', '600')),
      fig('tr-ap-ti-mipo-a', 'Both incisions deepened to the periosteum over the subcutaneous surface.', HOP('11-17', '601')),
      how(['Position', 'Supine on a radiolucent table; a small sandbag under the same-side buttock; kneecap facing forward so rotation can be judged; tourniquet.']),
      how(['Connect', 'Pass the elevator between the windows without stripping the bone. The two incisions can be joined, preserving soft-tissue attachments to the skin to avoid necrosis.'])
    ] },
    { id: 'posterolateral', title: 'Shaft: posterolateral approach', refs: ['hop4-ch11'], blocks: [
      quickFig('tr-ap-ti-pl-plane', 'The internervous plane: gastrocnemius, soleus and flexor hallucis longus (tibial nerve) behind, the peroneal muscles (superficial peroneal nerve) in front.', HOP('11-21', '603')),
      facts(
        ['Exposes the middle two thirds of the tibia when the skin over the subcutaneous surface is badly scarred or infected; technically demanding.', 'Hoppenfeld ch. 11.'],
        ['Uses: internal fixation of fractures; delayed union or nonunion, including bone grafting; it also exposes the middle of the posterior fibula.', 'Hoppenfeld ch. 11.'],
        ['The posterior tibial artery and tibial nerve are safe as long as the dissection stays on the interosseous membrane and does not go behind flexor hallucis longus and tibialis posterior.', 'Hoppenfeld ch. 11.']
      ),
      fig('tr-ap-ti-pl-pos', 'Lateral position, affected leg uppermost; the lower leg padded; tourniquet after elevation for 5 minutes.', HOP('11-19', '602')),
      fig('tr-ap-ti-pl-inc', 'Longitudinal incision over the lateral border of the gastrocnemius.', HOP('11-20', '602')),
      fig('tr-ap-ti-pl-musc', 'Fascia incised; plane found between lateral gastrocnemius and soleus behind, and the peroneal muscles in front.', HOP('11-22', '603')),
      fig('tr-ap-ti-pl-d1', 'Soleus and flexor hallucis longus detached from the fibula and retracted posteriorly and medially.', HOP('11-23', '604')),
      fig('tr-ap-ti-pl-x1', 'Cross section: dissection stays on the posterior surface of the fibula and then on the interosseous membrane.', HOP('11-24', '605')),
      fig('tr-ap-ti-pl-x2', 'Muscles from the posterior tibia stripped subperiosteally; the detached tibialis posterior protects the neurovascular bundle.', HOP('11-26', '607')),
      how(['Skin', 'Reflect flaps without damaging the short saphenous vein, which can be ligated if needed.']),
      how(['Plane', 'Between lateral head of gastrocnemius and soleus behind, peroneus longus and brevis in front.']),
      how(['Deep', 'Detach the lower soleus origin and flexor hallucis longus from the fibula; cross the interosseous membrane; strip the posterior tibial muscles subperiosteally.']),
      warn('Branches of the peroneal artery cross the plane between gastrocnemius and peroneus brevis: ligate or coagulate to reduce bleeding.')
    ] },
    { id: 'fibula', title: 'Fibula approach', refs: ['hop4-ch11'], blocks: [
      quickFig('tr-ap-ti-fib-nerve', 'Common peroneal nerve found behind the biceps femoris tendon and followed round the fibular neck.', HOP('11-28', '609')),
      facts(
        ['Uses: partial resection with tibial osteotomy or nonunion, resection for decompression of all four compartments, tumour, osteomyelitis, ORIF, and strut graft harvest.', 'Hoppenfeld ch. 11.'],
        ['Internervous plane: peroneal muscles (superficial peroneal nerve) in front, flexors (tibial nerve) behind.', 'Hoppenfeld ch. 11.'],
        ['The lower fourth of the fibula is subcutaneous; the head is palpable 2 to 3 cm below the lateral femoral condyle.', 'Hoppenfeld ch. 11.']
      ),
      fig('tr-ap-ti-fib-inc', 'Incision just behind the fibula from the lateral malleolus to the fibular head, then up and back in line with biceps femoris.', HOP('11-27', '608')),
      fig('tr-ap-ti-fib-a', 'Peroneal nerve retracted forwards; fascia between peroneal muscles and soleus incised.', HOP('11-29', '610')),
      fig('tr-ap-ti-fib-b', 'Intermuscular plane developed along the lateral edge of the fibula; flexor muscles stripped from distal to proximal.', HOP('11-30', '610')),
      how(['Nerve first', 'At the top of the wound find the posterior border of the biceps tendon, isolate the common peroneal nerve, follow it round the neck, mobilise it with a drain and keep every branch.']),
      how(['Bone', 'Incise the periosteum in the plane between peroneal muscles and soleus; strip muscle distal to proximal because their fibres run toward the foot.']),
      warn('The common peroneal nerve runs subcutaneously over the fibular neck and can be cut if the skin incision is too bold.')
    ] },
    { id: 'nail', title: 'Tibial nail: entry incision', refs: ['hop4-ch11'], blocks: [
      quickFig('tr-ap-ti-nail-bursa', 'Patellar tendon retracted laterally to show the deep infrapatellar bursa and the tibial entry area.', HOP('11-40', '619')),
      facts(
        ['For fresh and pathological tibial shaft fractures, delayed union and nonunion; all tibial nails are angled at the top to enter from the front and are straight on the AP view.', 'Hoppenfeld ch. 11.'],
        ['The entry lies at the very proximal tibia at the junction of the anterior and superior surfaces, outside the joint lining; confirm it on AP and lateral images before entering the bone.', 'Hoppenfeld ch. 11.'],
        ['The approach shows the entry point well but cannot usefully be enlarged.', 'Hoppenfeld ch. 11.']
      ),
      fig('tr-ap-ti-nail-pos', 'Traction table: hip flexed 60 degrees, knee 100 to 120 degrees, foot strapped in a boot; the opposite leg in a support.', HOP('11-36', '616')),
      fig('tr-ap-ti-nail-free', 'Free leg position: table end removed so the knee can flex over the end; allows more flexion.', HOP('11-37', '617')),
      fig('tr-ap-ti-nail-inc', 'About 5 cm incision from the lower pole of the patella to just above the tibial tubercle, over the medial edge of the patellar tendon.', HOP('11-38', '618')),
      fig('tr-ap-ti-nail-ten', 'Subcutaneous tissue and fascia incised along the medial edge of the patellar tendon.', HOP('11-39', '618')),
      fig('tr-ap-ti-nail-entry', 'Proper entry area on the top of the tibia: in front of the ACL insertion and outside the medial meniscus anterior horn.', HOP('11-41', '619')),
      how(['Position', 'Traction table gives fracture control and easier distal locking; free leg gives more knee flexion. No tourniquet, to avoid thermal necrosis during reaming.']),
      how(['Support', 'Keep the thigh support out of the popliteal fossa: it compresses the popliteal vein and raises DVT risk.']),
      warn('The infrapatellar branch of the saphenous nerve is often damaged: warn the patient about an area of numbness. Knee flexion beyond 90 degrees is needed or the nail presses on the patella.'),
      table('Entry errors', ['Error', 'Result'], [
        ['Too far back', 'Damage to the tibial ACL insertion and anterior horn of the medial meniscus'],
        ['Too far down on the front', 'Split of the anterior tibial cortex on nail insertion'],
        ['Too far medial', 'Valgus at a proximal fracture'],
        ['Too far lateral', 'Varus at a proximal fracture']
      ], H11)
    ] },
    { id: 'fasciotomy', title: 'Leg fasciotomy incisions', refs: ['hop4-ch11'], blocks: [
      quickFig('tr-ap-ti-fasc-a', 'Anterolateral incision and fascial incisions over the anterior and lateral compartments, with a cross section of the compartments.', HOP('11-34', '614')),
      fig('tr-ap-ti-fasc-b', 'Posteromedial incision for the superficial and deep flexor compartments, with a cross section.', HOP('11-35', '615')),
      facts(
        ['Anterior and lateral compartments: longitudinal anterolateral incision from the level of the tibial tubercle to 6 cm above the ankle; incise the fascia in line.', 'Hoppenfeld ch. 11, Fig. 11-34.'],
        ['Superficial and deep flexor compartments: longitudinal posteromedial incision from the tibial tubercle level to 6 cm above the ankle.', 'Hoppenfeld ch. 11, Fig. 11-35.'],
        ['The deep flexor compartment may need the soleus lifted off the septum and the septum divided under direct vision, avoiding the posterior neurovascular bundle.', 'Hoppenfeld ch. 11.']
      ),
      link('/topic/trauma-compartment-guide', 'Compartment syndrome: when to cut')
    ] }
  ]
});
