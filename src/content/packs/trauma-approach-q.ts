import { HOPPENFELD_FIG as HOP } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, p, pack, quickFig, table, warn } from './kit';

const H10 = 'Courtesy: Hoppenfeld S, deBoer P, Buckley R. Surgical Exposures in Orthopaedics: The Anatomic Approach, 4th ed. (Lippincott Williams & Wilkins, 2009), chapter 10 (The Knee).';

export const traumaApproachQ = pack({
  id: 'trauma-approach-knee-more-guide', title: 'Approaches: Knee Portals, Meniscectomy, Medial Approach and ACL Window', place: 'traumaApproachQ', updated: '2026-12-25',
  summary: 'The knee exposures not on the main knee page: the two standard arthroscopic portals and the full diagnostic tour, the open approaches for medial and lateral meniscectomy, the medial approach to the supporting structures and posteromedial corner, and the lateral over-the-top approach to the distal femur used with the medial parapatellar approach for ACL surgery. Position, incision, plane, dangers, with the book figures.',
  aliases: ['knee arthroscopy portals', 'anterolateral portal', 'anteromedial portal', 'arthroscopic exploration knee', 'figure of eight position', 'medial meniscectomy approach', 'lateral meniscectomy approach', 'medial approach to the knee', 'posteromedial corner approach', 'medial collateral ligament repair approach', 'over the top approach', 'acl femoral approach', 'lateral approach distal femur acl', 'infrapatellar branch saphenous nerve', 'popliteal artery sandbag', 'knee open approaches'],
  badges: ['Approach', 'Operative'],
  basis: 'Hoppenfeld, deBoer and Buckley, Surgical Exposures in Orthopaedics, 4th ed., chapter 10 (single anatomical source)',
  tagline: 'Portals 1.5 cm above the joint line beside the patellar tendon, the sandbag under the thigh and never the popliteal fossa, and the infrapatellar nerve cut and buried.',
  stats: [
    ['Portals', 'Anterolateral and anteromedial, 8 mm stab incisions 1 to 1.5 cm above the joint line beside the patellar tendon', 'info', 'Hoppenfeld ch. 10, arthroscopic approaches.'],
    ['Sandbag', 'Under the thigh, never under the popliteal fossa: it pushes the popliteal artery against the capsule', 'warn', 'Hoppenfeld ch. 10, medial meniscectomy.'],
    ['Medial approach', 'Widest exposure of the medial supporting structures; the saphenous nerve and vein must be preserved', 'info', 'Hoppenfeld ch. 10, medial approach.'],
    ['Over the top', 'Used only with a medial parapatellar approach; ligate the lateral superior genicular artery', 'warn', 'Hoppenfeld ch. 10, lateral approach to the distal femur.']
  ],
  look: [
    'Is arthroscopy available? The open meniscectomy approaches survive mainly where it is not',
    'Medial or lateral side of the knee, front or back, and is a ligament repair or reconstruction also planned?',
    'Which nerves and vessels must be preserved: infrapatellar branch, saphenous nerve and vein, popliteal artery, common peroneal nerve'
  ],
  act: [
    'Portals: knee flexed 90 degrees, 8 mm stab 1 to 1.5 cm above the joint line beside the patellar tendon, lateral for the scope and medial for instruments',
    'Medial meniscectomy: supine with a sandbag under the thigh, end of table removed, incision from the inferomedial corner of the patella down and back to 1 cm below the joint line, open the synovium well above the joint line',
    'Medial approach: knee flexed to 60 degrees with the hip abducted and externally rotated, long curved incision from 2 cm above the adductor tubercle to 6 cm below the joint line'
  ],
  flags: [
    'Never push the scope against resistance: that is damaging the articular cartilage',
    'Do not extend the medial meniscectomy incision more than 1 cm below the joint line (infrapatellar nerve)',
    'Ligate the lateral superior genicular artery and keep the dissection subperiosteal on the femur (popliteal artery)'
  ],
  numbers: ['Portal stab incision 8 mm, 1 to 1.5 cm above the joint line', 'Medial approach 2 cm above the adductor tubercle to 6 cm below the joint line'],
  key: [
    ['Arthroscopic approaches: no internervous plane; they go through retinaculum and capsule with no major nerve nearby.', 'Hoppenfeld ch. 10, arthroscopic approaches.'],
    ['Medial meniscectomy: no internervous plane; the deep incision goes through the medial patellar retinaculum and capsule.', 'Hoppenfeld ch. 10, medial meniscectomy.'],
    ['Over the top: the plane is between vastus lateralis (femoral nerve) and biceps femoris (sciatic nerve).', 'Hoppenfeld ch. 10, lateral approach to the distal femur.']
  ],
  glance: [
    cards('Knee, more exposures', ['Arthroscopic portals', 'Anterolateral for the scope, anteromedial for instruments', 'Cartilage, meniscus at the joint line', 'info'], ['Meniscectomy, open', 'Medial and lateral, where arthroscopy is not available', 'Infrapatellar nerve, popliteal artery, collateral ligament', 'warn'], ['Medial approach', 'Superficial medial ligament, posteromedial corner', 'Saphenous nerve and vein, medial inferior genicular artery', 'warn']),
    cards('Femoral window for the ACL', ['Over the top', 'Lateral distal femur with a medial parapatellar approach', 'Lateral superior genicular artery, popliteal artery, peroneal nerve', 'warn']),
    dodont(['Make portal incisions well above the joint line', 'Put the sandbag under the thigh', 'Stay subperiosteal over the top of the lateral condyle'], ['Push the scope when it resists', 'Put anything under the popliteal fossa', 'Wander posterior to biceps femoris'])
  ],
  mistakes: [
    ['Portal too close to the joint line', 'The scalpel or scope can damage the meniscus, and more posterior blind portals can damage the medial femoral condyle cartilage.', 'Keep the stab 1 to 1.5 cm above the joint line and make any further posterior portal under arthroscopic control (Hoppenfeld ch. 10).'],
    ['Sandbag under the popliteal fossa', 'It holds the capsule against the artery so that it cannot fall away from the back of the joint, which raises the risk of injury during posterior meniscus excision.', 'Place it under the thigh and let the knee flex beyond a right angle (Hoppenfeld ch. 10).'],
    ['Straying behind biceps femoris on the lateral femoral window', 'The common peroneal nerve can be injured.', 'Keep the plane between vastus lateralis and biceps femoris and stay subperiosteal (Hoppenfeld ch. 10).']
  ],
  from: 'Hoppenfeld, deBoer and Buckley, Surgical Exposures in Orthopaedics, 4th ed. (2009), chapter 10, text and figures.',
  refs: ['hop4-ch10'],
  verify: [
    'ATLS is not among our sources.',
    'Single source: one anatomical atlas of approaches; no outcome comparison between arthroscopic and open treatment. The arthroscopy portals page (separate source set) covers further portals and technique.',
    'Not described here: the posterior approach to the knee and the lateral approach to the supporting structures beyond the lateral meniscectomy incision (main knee page).',
    'Not cross-checked against Rockwood, AO or Campbell.'
  ],
  parts: [
    { id: 'choose', title: 'Which one, and when', refs: ['hop4-ch10'], blocks: [
      ifthen('Knee', [
        ['Diagnostic exploration, meniscal resection or repair, loose bodies, cruciate reconstruction, debridement', 'Arthroscopic portals', 'Arthroscopic approaches have largely replaced open ones for these.'],
        ['Medial meniscus where arthroscopy is not available, or an open wound', 'Open medial meniscectomy approach', 'Posterior horn view is limited; add a second incision behind the superficial medial ligament.'],
        ['Superficial medial ligament or posteromedial corner repair, medial meniscus with ligament repair', 'Medial approach to the knee', 'Widest exposure of the medial supporting structures; anterior and posterior to the ligament.'],
        ['Lateral meniscus where arthroscopy is not available', 'Open lateral meniscectomy approach', 'All incisions enter anterior to the superficial lateral ligament.'],
        ['Femoral attachment or tunnels in ACL surgery via an open technique', 'Lateral approach to the distal femur (over the top)', 'Only with a medial parapatellar approach.']
      ], H10),
      table('Limits', ['Approach', 'Limit'], [
        ['Medial meniscectomy', 'Extension inferiorly can cut the infrapatellar nerve and is not recommended; posterior horn seen poorly'],
        ['Lateral meniscectomy', 'Cannot extend posteriorly because of the superficial lateral ligament; view is restricted'],
        ['Medial approach', 'The infrapatellar branch of saphenous nerve is sacrificed; the saphenous nerve and vein must not be']
      ], H10),
      p('Single source: no disagreement to show. Treatment choice between arthroscopic and open surgery is on the arthroscopy pages.'),
      link('/topic/trauma-approach-knee-guide', 'Approaches: knee (main page)'),
      link('/topic/scopy-portals-guide', 'Arthroscopy portals'),
      link('/topic/trauma-knee-dislocation-guide', 'Knee dislocation and ligament injuries')
    ] },
    { id: 'portals', title: 'Arthroscopic portals and exploration', refs: ['hop4-ch10'], blocks: [
      quickFig('tr-ap-ks-inc', 'Suprapatellar pouch, patellofemoral joint, lateral gutter and popliteus on the first four views.', HOP('10-3', '514')),
      facts(
        ['Supine with a thigh tourniquet and the end of the table removed so the knee can flex; an arthroscopic leg clamp allows valgus and external rotation but makes the figure-of-eight position harder.', 'Hoppenfeld ch. 10.'],
        ['Anterolateral portal: with the knee at 90 degrees, palpate the soft spot between the lateral border of the patellar tendon and the lateral joint space; 8 mm transverse stab 1 to 1.5 cm above the joint line, about 5 mm above the finger.', 'Hoppenfeld ch. 10.'],
        ['Anteromedial portal: same on the medial side, 1.5 cm above the joint line; the lateral stab sits slightly lower because the lateral plateau is lower than the medial.', 'Hoppenfeld ch. 10.'],
        ['Start irrigation before the light to avoid thermal damage to the synovium.', 'Hoppenfeld ch. 10.']
      ),
      fig('tr-ap-ks-pos', 'Position, with the end of the table removed.', HOP('10-1', '511')),
      fig('tr-ap-ks-land', 'Landmarks: patella, patellar tendon, joint line and the portal sites.', HOP('10-2', '512')),
      fig('tr-ap-ks-alp', 'Views 5 and 6: lateral meniscus and anterior attachment, medial gutter.', HOP('10-4', '515')),
      fig('tr-ap-ks-amp', 'View 7: medial compartment, cartilage of the medial femoral condyle and medial meniscus.', HOP('10-5', '516')),
      fig('tr-ap-ks-sup', 'View 8: valgus and external rotation to see the posterior horn of the medial meniscus.', HOP('10-6', '517')),
      fig('tr-ap-ks-med', 'View 9: the intercondylar notch with both cruciates.', HOP('10-7', '518')),
      fig('tr-ap-ks-lat', 'View 10: figure-of-eight position for the lateral compartment.', HOP('10-8', '519')),
      how(['Exploration order', 'Suprapatellar pouch, patellofemoral joint, lateral gutter and popliteus, anterior lateral meniscus, medial gutter, medial compartment, posterior horn of the medial meniscus (valgus and external rotation), intercondylar notch, then the lateral compartment in the figure-of-eight position; use a probe through the anteromedial portal to test the undersurface of the menisci and the cruciates.']),
      warn('Resistance means cartilage damage: stop. Ten seconds of careless use of an arthroscope in the knee can cause about ten years of wear to that joint (Hoppenfeld ch. 10). Remember the 30-degree telescope changes the view when rotated.')
    ] },
    { id: 'meniscectomy', title: 'Open meniscectomy approaches', refs: ['hop4-ch10'], blocks: [
      quickFig('tr-ap-km-mm-pos', 'Position for medial meniscectomy: sandbag under the thigh, not under the popliteal fossa.', HOP('10-15', '527')),
      facts(
        ['Medial: longitudinal or oblique incisions show other intra-articular structures; a transverse incision at the joint line limits the view but gives the best access to the meniscus.', 'Hoppenfeld ch. 10.'],
        ['Incision from the inferomedial corner of the patella, angled down and back to about 1 cm below the joint line.', 'Hoppenfeld ch. 10.'],
        ['Open the synovium and fat well above the joint line to protect the fat pad, the meniscus and the coronary ligament.', 'Hoppenfeld ch. 10.'],
        ['Lateral: oblique incision 5 cm from the inferolateral corner of the patella down and back, well anterior to the superficial lateral ligament; the crossed-leg figure-of-four position opens the lateral side.', 'Hoppenfeld ch. 10.']
      ),
      fig('tr-ap-km-mm-inc', 'Incision with the infrapatellar branch of the saphenous nerve below it.', HOP('10-16', '528')),
      fig('tr-ap-km-mm-cap', 'Capsule and medial patellar retinaculum.', HOP('10-17', '528')),
      fig('tr-ap-km-mm-fas', 'Capsule incised in line with the skin incision, presynovial fat.', HOP('10-18', '529')),
      fig('tr-ap-km-mm-syn', 'Synovium and extrasynovial fat opened.', HOP('10-19', '529')),
      fig('tr-ap-km-mm-men', 'Medial meniscus exposed.', HOP('10-21', '531')),
      fig('tr-ap-km-mm-pe', 'Finding the superficial medial ligament from inside, and applying an outward force.', HOP('10-22', '532')),
      fig('tr-ap-km-mm-pe2', 'Second posterior incision behind the superficial medial ligament, for the posterior horn.', HOP('10-23', '533')),
      fig('tr-ap-km-lm-pos1', 'Lateral meniscectomy: table-bent position, sandbag under the thigh.', HOP('10-41', '553')),
      fig('tr-ap-km-lm-pos2', 'Crossed-leg position for the lateral side.', HOP('10-42', '553')),
      fig('tr-ap-km-lm-inc', 'Lateral incision, capsule and fat pad layers.', HOP('10-43', '554')),
      fig('tr-ap-km-lm-open', 'Lateral meniscus exposed between the retractors.', HOP('10-44', '555')),
      warn('Medial: the infrapatellar branch of the saphenous nerve is cut if the incision passes more than 1 cm below the joint line; the popliteal artery is at risk if the sandbag is under the popliteal fossa; the coronary ligament and the superficial medial ligament are at risk with a joint-line incision or one too far back. Lateral: the lateral inferior genicular artery lies beside the periphery of the lateral meniscus and can bleed into a haemarthrosis if the capsule is torn off with the meniscus; protect the superficial lateral ligament.')
    ] },
    { id: 'medial', title: 'Medial approach to the knee', refs: ['hop4-ch10'], blocks: [
      quickFig('tr-ap-km-md-mcl', 'Superficial medial ligament between the medial patellar retinaculum and the posteromedial joint capsule, with the tibial insertion 6 to 7 cm below the joint line.', HOP('10-28', '538')),
      facts(
        ['Widest exposure of the medial ligamentous structures: superficial medial ligament, medial capsule, with meniscectomy or ACL repair as add-ons.', 'Hoppenfeld ch. 10.'],
        ['Supine, knee flexed to 60 degrees, hip abducted and externally rotated so the foot rests on the opposite shin; tourniquet.', 'Hoppenfeld ch. 10.'],
        ['Long curved incision from 2 cm above the adductor tubercle, curving anteroinferiorly to 6 cm below the joint line, its middle 3 cm medial to the patella.', 'Hoppenfeld ch. 10.'],
        ['No true internervous plane: the nerves lie behind the approach; only the saphenous nerve and its branches are at risk.', 'Hoppenfeld ch. 10.']
      ),
      fig('tr-ap-km-md-pos', 'Position for the medial approach.', HOP('10-24', '534')),
      fig('tr-ap-km-md-inc', 'Long curved incision over the adductor tubercle and the tibial tubercle.', HOP('10-25', '535')),
      fig('tr-ap-km-md-fas', 'Skin flaps raised; the infrapatellar branch of the saphenous nerve crosses the field.', HOP('10-26', '536')),
      fig('tr-ap-km-md-pes', 'Sartorius, semitendinosus and gracilis (pes anserinus) retracted posteriorly.', HOP('10-27', '537')),
      fig('tr-ap-km-md-ant', 'Medial parapatellar incision to the inside of the front of the knee.', HOP('10-29', '539')),
      fig('tr-ap-km-md-post', 'Posterior to the superficial medial ligament: the posteromedial capsule.', HOP('10-30', '540')),
      fig('tr-ap-km-md-pm', 'Posteromedial corner exposed with the medial femoral condyle.', HOP('10-31', '541')),
      fig('tr-ap-km-md-nerve', 'Layers of the medial side with the saphenous nerve and the infrapatellar branch.', HOP('10-32', '542')),
      how(['Deep', 'In front of the superficial medial ligament: incise the fascia along the front of sartorius, retract the three pes tendons posteriorly, and incise the capsule parapatellar, starting well above the joint line. Behind it: retract the pes tendons, separate the medial head of gastrocnemius from semimembranosus (a safe plane) and from the posterior capsule, then open the capsule behind the ligament.']),
      warn('Cut the infrapatellar branch of the saphenous nerve and bury the end in fat; preserve the saphenous nerve (between gracilis and sartorius) and the long saphenous vein; the medial inferior genicular artery can be torn when gastrocnemius is lifted and may bleed only after the tourniquet is released; the popliteal artery lies on the posterior capsule next to the medial gastrocnemius head.')
    ] },
    { id: 'acl', title: 'Lateral distal femur window for ACL surgery (over the top)', refs: ['hop4-ch10'], blocks: [
      quickFig('tr-ap-km-lf-top', 'A small clamp or Cobb passes subperiosteally behind the lateral femoral condyle and over the top.', HOP('10-68', '582')),
      facts(
        ['Used with the medial parapatellar approach to repair or reconstruct the ACL; it reaches the back of the intercondylar notch and the lateral condyle for femoral drill holes.', 'Hoppenfeld ch. 10.'],
        ['Supine with a bolster under the thigh so the knee rests in about 30 degrees of flexion; high tourniquet.', 'Hoppenfeld ch. 10.'],
        ['10 cm incision over the indentation between the biceps femoris and the iliotibial band, ending distally at the flare of the condyle.', 'Hoppenfeld ch. 10.'],
        ['Plane between vastus lateralis (femoral nerve) and biceps femoris (sciatic nerve); incise the iliotibial band just in front of the lateral intermuscular septum.', 'Hoppenfeld ch. 10.']
      ),
      fig('tr-ap-km-lf-pos', 'Position with the bolster.', HOP('10-63', '578')),
      fig('tr-ap-km-lf-inc', 'Lateral incision over the condylar flare.', HOP('10-64', '578')),
      fig('tr-ap-km-lf-itb', 'Iliotibial band and fascia over vastus lateralis.', HOP('10-65', '579')),
      fig('tr-ap-km-lf-art', 'Lateral superior genicular artery over the distal femur.', HOP('10-66', '580')),
      fig('tr-ap-km-lf-deep', 'Cauterise vessels and incise periosteum at the junction of shaft and flare.', HOP('10-67', '581')),
      fig('tr-ap-km-lf-notch', 'Clamp seen in the knee from the medial parapatellar incision.', HOP('10-69', '583')),
      warn('Common peroneal nerve: stay anterior to biceps femoris. Lateral superior genicular artery: ligate it, or a large haematoma follows. Popliteal artery: stay subperiosteal and flex the knee to 90 degrees as the notch is felt so the artery falls back with the capsule. The incision is very extensile proximally and distally.')
    ] }
  ]
});
