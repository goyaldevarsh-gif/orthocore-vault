import { HOPPENFELD_FIG as HOP } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, p, pack, quickFig, table, warn } from './kit';

const H10 = 'Courtesy: Hoppenfeld S, deBoer P, Buckley R. Surgical Exposures in Orthopaedics: The Anatomic Approach, 4th ed. (Lippincott Williams & Wilkins, 2009), chapter 10 (The Knee).';

export const traumaApproachG = pack({
  id: 'trauma-approach-knee-guide', title: 'Approaches: Knee', place: 'traumaApproachG', updated: '2026-12-24',
  summary: 'Open exposures of the knee for trauma: the medial parapatellar approach (workhorse, extends to the femur and tibia), the lateral approach to the supporting structures, and the posterior approach for popliteal vessels and PCL avulsions, with the nerves and vessels at risk.',
  aliases: ['medial parapatellar approach', 'lateral approach to knee', 'posterior approach to knee', 'popliteal fossa approach', 'posterolateral corner approach', 'common peroneal nerve knee', 'knee arthrotomy', 'patella eversion', 'infrapatellar branch saphenous nerve', 'pcl avulsion approach'],
  badges: ['Approach', 'Operative'],
  basis: 'Hoppenfeld, deBoer and Buckley, Surgical Exposures in Orthopaedics, 4th ed., chapter 10 (single anatomical source)',
  tagline: 'Medial parapatellar is the workhorse and extends to both bones. Lateral is for the outer supporting structures and the common peroneal nerve. Posterior is a rare neurovascular approach with the patient prone.',
  stats: [
    ['Infrapatellar nerve', 'Infrapatellar branch of the saphenous nerve is often cut in the medial parapatellar approach: resect and bury the end, do not repair', 'warn', 'Hoppenfeld ch. 10, medial parapatellar approach.'],
    ['Peroneal nerve', 'Common peroneal nerve lies on the back of the biceps tendon: find it early in the lateral approach and protect it', 'warn', 'Hoppenfeld ch. 10, lateral approach.'],
    ['Patellar tendon', 'Avoid avulsing the patellar ligament when the patella is dislocated; reattaching it is difficult', 'warn', 'Hoppenfeld ch. 10, medial parapatellar approach.'],
    ['Prone', 'Posterior approach is done prone; tourniquet for every use except vascular repair', 'info', 'Hoppenfeld ch. 10, posterior approach.']
  ],
  look: [
    'Joint surface or soft-tissue structure: medial, lateral or back of the knee?',
    'A distal femoral or patellar fracture that needs extension up or down the limb?',
    'Neurovascular injury behind the knee, or a bony PCL avulsion?'
  ],
  act: [
    'Distal femur with a medial plate, patella, complex intra-articular fracture: medial parapatellar',
    'Lateral ligament complex, outer structures: lateral approach between the iliotibial band and biceps femoris',
    'Popliteal vessels or nerves, PCL tibial avulsion: posterior approach, prone'
  ],
  flags: [
    'Do not extend the proximal part of the medial parapatellar above the distal third of the thigh: femoral nerve branches',
    'Take the tourniquet off before closing the lateral approach: the lateral superior genicular artery can bleed'
  ],
  numbers: ['Position: knee flexed to 90 degrees for deep dissection', 'Posterior: curved incision across the popliteal fossa', 'Lateral: long curved incision, 3 cm lateral to the patella'],
  key: [
    ['The medial parapatellar approach is the workhorse approach to the knee: extended to its full length it gives unrivalled exposure of the whole joint and can be extended up and down the limb.', 'Hoppenfeld ch. 10, introduction and medial parapatellar approach.'],
    ['Open approaches matter in trauma of the knee with open wounds and where arthroscopy is not available.', 'Hoppenfeld ch. 10, introduction.'],
    ['The posterior approach is performed rarely, usually to repair neurovascular structures; the medial and lateral approaches each reach half of the posterior capsule.', 'Hoppenfeld ch. 10, posterior approach.']
  ],
  glance: [
    cards('Knee approaches', ['Medial parapatellar', 'Whole joint, patella, distal femur', 'Saphenous branch, patellar ligament', 'info'], ['Lateral', 'Outer supporting structures', 'Common peroneal nerve, popliteus', 'warn'], ['Posterior', 'Popliteal vessels, PCL avulsion', 'Tibial and peroneal nerves, vein, artery', 'warn']),
    dodont(['Find the common peroneal nerve early in the lateral approach', 'Flex the knee to 90 degrees for deep dissection in the medial parapatellar approach', 'Remove the tourniquet before closing the lateral approach'], ['Pull the patella out so hard that the patellar ligament avulses', 'Extend the medial approach above the distal third of the thigh', 'Repair a cut infrapatellar nerve branch'])
  ],
  mistakes: [
    ['Avulsing the patellar ligament while everting the patella', 'The ligament is hard to reattach once it is torn from the tibia.', 'If the patella will not dislocate, extend the incision up between rectus femoris and vastus medialis, or take the ligament with a block of bone (Hoppenfeld ch. 10).'],
    ['Losing the common peroneal nerve in the lateral approach', 'It lies on the posterior border of the biceps tendon and is easy to damage once the lateral structures are dissected.', 'Find it early, identify it above any damage and trace it into the injured area (Hoppenfeld ch. 10).'],
    ['Going too proximal with the medial parapatellar extension', 'Higher up, the branches of the femoral nerve may be involved, giving partial denervation.', 'Stay in the distal third of the thigh when splitting the vastus intermedius (Hoppenfeld ch. 10).']
  ],
  from: 'Hoppenfeld, deBoer and Buckley, Surgical Exposures in Orthopaedics, 4th ed. (2009), chapter 10, text and figures.',
  refs: ['hop4-ch10'],
  verify: [
    'ATLS is not among our sources.',
    'Single source: one anatomical atlas of approaches; no comparison of outcomes.',
    'The arthroscopic portals, the medial approach, the meniscectomy approaches and the lateral approach to the distal femur for ACL surgery are on the further knee page.',
    'The posterior approach text was read only up to the deep dissection of the capsule; details of closure and of vascular repair are not included.',
    'Not cross-checked against Rockwood or AO surgical reference chapters.'
  ],
  parts: [
    { id: 'choose', title: 'Which one, and when', refs: ['hop4-ch10'], blocks: [
      ifthen('Knee', [
        ['Distal femur fracture with a medial plate; patella; complex intra-articular fracture of the knee; synovectomy, drainage, arthroplasty', 'Medial parapatellar approach', 'Most common knee incision; full exposure; extends up the femur and down the tibia.'],
        ['Lateral supporting structures, ligament assessment, lateral meniscus', 'Lateral approach', 'Plane between iliotibial band and biceps femoris; gives access to the whole lateral side.'],
        ['Popliteal vessel or nerve injury; PCL avulsion off the tibia; contracture releases', 'Posterior approach (prone)', 'Primarily a neurovascular approach; rarely needed otherwise.']
      ], H10),
      table('Limits', ['Approach', 'Limit'], [
        ['Medial parapatellar', 'No internervous plane; the femoral nerve supply enters well above, so the plane is safe for knee surgery'],
        ['Lateral', 'Gives a complete view of the lateral structures; cannot usefully be improved or extended'],
        ['Posterior', 'No true internervous plane; muscles forming the borders of the popliteal fossa are pulled apart']
      ], H10),
      p('Single source: no disagreement to show. Fixation choice for each fracture is on its own page.'),
      link('/topic/trauma-distal-femur-guide', 'Distal femur fractures'),
      link('/topic/trauma-patella-guide', 'Patella fractures'),
      link('/topic/trauma-tibial-plateau-guide', 'Tibial plateau fractures'),
      link('/topic/trauma-knee-dislocation-guide', 'Knee dislocation'),
      link('/topic/trauma-approach-tibia-guide', 'Approaches: tibia and fibula'),
      link('/topic/trauma-approach-hip-femur-guide', 'Approaches: hip and femur'),
      link('/topic/trauma-approach-knee-more-guide', 'Approaches: knee portals, meniscectomy, medial approach, ACL window')
    ] },
    { id: 'medial', title: 'Medial parapatellar approach', refs: ['hop4-ch10'], blocks: [
      quickFig('tr-ap-kn-mp-evert', 'Patella dislocated laterally with the knee flexed: the widest possible exposure of the entire knee joint.', HOP('10-13', '525')),
      facts(
        ['Uses include synovectomy, loose bodies, ligament reconstruction, patellectomy, drainage of sepsis, arthroplasty, and ORIF of distal femoral fractures when a medial plate is to be used.', 'Hoppenfeld ch. 10.'],
        ['No internervous plane: the quadriceps are supplied by the femoral nerve well proximal to this dissection, which leaves the plane safe.', 'Hoppenfeld ch. 10.'],
        ['The approach can be done with or without a tourniquet; remove the tourniquet before closing to get haemostasis.', 'Hoppenfeld ch. 10.']
      ),
      fig('tr-ap-kn-mp-pos', 'Supine with the knee flexed over the table edge and a support under the heel.', HOP('10-9', '521')),
      fig('tr-ap-kn-mp-inc', 'Straight midline longitudinal skin incision; the length depends on the pathology.', HOP('10-10', '522')),
      fig('tr-ap-kn-mp-cap', 'Medial parapatellar capsular incision, leaving a cuff of tissue beside the patella.', HOP('10-11', '523')),
      fig('tr-ap-kn-mp-joint', 'Incision continued through the capsule, along the patellar ligament and quadriceps tendon, into the joint.', HOP('10-12', '524')),
      fig('tr-ap-kn-mp-bone', 'If the patella will not dislocate, detach the patellar ligament with an underlying block of bone.', HOP('10-14', '526')),
      how(['Position', 'Supine; a sandbag on the table to support the heel when the knee is flexed to 90 degrees; a table support on the outer thigh to stop abduction.']),
      how(['Capsule', 'Medial skin flap, then cut the capsule from the medial side of the patella, leaving a cuff for closure, divide the quadriceps tendon in the midline and finish medial to the patellar tendon. Do not damage the anterior insertion of the medial meniscus unless it is a joint replacement.']),
      how(['Superior extension', 'Between rectus femoris and vastus medialis, then split vastus intermedius to expose the distal two thirds of the femur. Stay in the distal third of the thigh.']),
      how(['Inferior extension', 'Mobilise the upper attachment of the patellar ligament to the tibia, or remove it with a block of bone; useful for complex intra-articular fractures of the knee.']),
      warn('The infrapatellar branch of the saphenous nerve is often cut. The area of numbness is usually not troublesome: resect the nerve and bury its end in fat to lower the chance of a painful neuroma.')
    ] },
    { id: 'lateral', title: 'Lateral approach', refs: ['hop4-ch10'], blocks: [
      quickFig('tr-ap-kn-lat-fascia', 'Fascia incised between the iliotibial band and biceps femoris; the superficial lateral (fibular collateral) ligament and the posterolateral corner come into view.', HOP('10-47', '559')),
      facts(
        ['Gives access to all the supporting structures on the lateral side of the knee; its major use is in the assessment of ligament damage.', 'Hoppenfeld ch. 10.'],
        ['The plane lies between the iliotibial band (superior gluteal nerve) and biceps femoris (sciatic nerve): considered internervous because the band has a muscular origin.', 'Hoppenfeld ch. 10.'],
        ['The common peroneal nerve is the structure most at risk: it is on the posterior border of the biceps tendon and must be found early.', 'Hoppenfeld ch. 10.']
      ),
      fig('tr-ap-kn-lat-inc', 'Long curved incision, with the knee flexed, from the middle of the patella 3 cm lateral to it, over Gerdy tubercle and 4 to 5 cm below the joint line, curving up along the femur.', HOP('10-45', '557')),
      fig('tr-ap-kn-lat-plane', 'Internervous plane between the iliotibial band and the biceps femoris.', HOP('10-46', '558')),
      fig('tr-ap-kn-lat-deep', 'Capsule opened in front of or behind the superficial lateral ligament.', HOP('10-48', '560')),
      fig('tr-ap-kn-lat-nerve', 'Common peroneal nerve behind the biceps tendon: identify it above any damage and trace it into the damaged area.', HOP('10-49', '562')),
      how(['Position', 'Supine, sandbag under the same-side buttock to rotate the leg inwards; knee flexed to 90 degrees; tourniquet.']),
      how(['Arthrotomy', 'Anterior to the ligament to see the whole lateral meniscus, starting 2 cm above the joint line; posterior to it, between the lateral gastrocnemius and the posterolateral capsule, to see the posterior horn.']),
      warn('The popliteus tendon lies inside the capsule; the lateral superior genicular artery lies between gastrocnemius and the capsule and needs ligation, so remove the tourniquet before closing.')
    ] },
    { id: 'posterior', title: 'Posterior approach', refs: ['hop4-ch10'], blocks: [
      quickFig('tr-ap-kn-po-vessel', 'Popliteal vessels and nerves in the fossa between the semimembranosus, biceps femoris and the two heads of gastrocnemius.', HOP('10-57', '570')),
      facts(
        ['Primarily a neurovascular approach: repair of vessels and nerves behind the knee in trauma, repair of avulsion fractures of the PCL tibial attachment, gastrocnemius recession, hamstring lengthening, popliteal cyst excision, access to the posterior capsule.', 'Hoppenfeld ch. 10.'],
        ['Rarely needed in orthopaedics because the medial and lateral approaches each reach half of the posterior capsule.', 'Hoppenfeld ch. 10.'],
        ['Prone; use a tourniquet for all procedures except vascular repairs.', 'Hoppenfeld ch. 10.']
      ),
      fig('tr-ap-kn-po-pos', 'Prone on the operating table with supports under the chest and the legs.', HOP('10-52', '565')),
      fig('tr-ap-kn-po-inc', 'Gently curved incision: from over biceps femoris obliquely across the popliteal fossa, then down over the medial head of gastrocnemius.', HOP('10-53', '566')),
      fig('tr-ap-kn-po-fascia', 'Skin flaps reflected; small saphenous vein in the midline of the calf with the medial sural cutaneous nerve beside it.', HOP('10-54', '567')),
      fig('tr-ap-kn-po-nerve', 'Common peroneal nerve dissected proximally to distally along the posterior border of biceps femoris.', HOP('10-56', '569')),
      fig('tr-ap-kn-po-deep', 'Origin of a gastrocnemius head detached to reach the posteromedial or posterolateral corner of the capsule.', HOP('10-58', '571')),
      how(['Guide', 'The small saphenous vein leads to the medial sural cutaneous nerve, which leads to the tibial nerve; follow the tibial nerve up the fossa.']),
      how(['Vessels', 'The popliteal artery and vein lie deep and medial to the tibial nerve; the vein lies medial to the artery as it enters from below, then directly behind it in the fossa.']),
      how(['Corners', 'Detach the origin of the medial gastrocnemius head to reach the posteromedial corner; detach the lateral head to reach the posterolateral corner.']),
      warn('No true internervous plane: the common peroneal nerve separates from the tibial nerve near the apex of the fossa and must be traced, not guessed.')
    ] }
  ]
});
