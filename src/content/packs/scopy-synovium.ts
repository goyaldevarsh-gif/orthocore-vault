import { AANA_KNEE_FIG, ATLAS_KNEE_FIG } from '../courtesy';
import { cards, dodont, facts, fig, how, link, p, pack, pearl, quickFig, sequence, table, warn } from './kit';

const A2 = (f: string, pg: string) => AANA_KNEE_FIG(2, 'Anavian J, Born T, Fadale P', f, pg);
const A10 = (f: string, pg: string) => AANA_KNEE_FIG(10, 'Koh JL, Dunleavy NC', f, pg);
const AT7 = (f: string, pg: string) => ATLAS_KNEE_FIG(7, 'Prejbeanu R, Vermesan D', f, pg);
const AT9 = (f: string, pg: string) => ATLAS_KNEE_FIG(9, 'Vermesan D, Crisan D', f, pg);

/* ------------------------------------------------------------------ K35 */
export const scopySynovium = pack({
  id: 'scopy-synovium-guide', title: 'Synovium, Plica, Fat Pad and Loose Bodies', place: 'scopyKneePatella', updated: '2026-12-23',
  summary: 'Plica syndrome, synovitis and synovectomy (PVNS, chondromatosis, haemophilia), the Hoffa fat pad in jumper’s knee, and removing loose bodies, with portals and safe zones',
  aliases: ['plica', 'medial plica', 'synovial plica syndrome', 'Hughson test', 'mediopatellar plica', 'synovectomy', 'PVNS', 'pigmented villonodular synovitis', 'synovial chondromatosis', 'osteochondromatosis', 'synovitis', 'haemophilia knee', 'hemarthrosis', 'Baker cyst', 'popliteal cyst', 'Hoffa fat pad', 'infrapatellar fat pad', 'jumper’s knee', 'patellar tendinopathy', 'loose body removal', 'posteromedial portal synovectomy', 'Gillquist'],
  badges: ['AANA Knee ch. 2, 10', 'Atlas ch. 7, 9'],
  basis: 'AANA Knee ch. 2 (Anavian, Born, Fadale) and ch. 10 (Koh, Dunleavy) · Atlas ch. 7 (Prejbeanu, Vermesan) and ch. 9 (Vermesan, Crisan)',
  tagline: 'Most plicae are normal and should be left alone. Operate only after failed non-operative care, and only when the diagnosis is firm. Synovectomy needs a diagnosis first, and the posterior knee needs safe portals.',
  stats: [
    ['6 weeks, then 6', 'Of physical therapy for a painful plica before surgery', 'op', 'Atlas ch. 9: about half improve in 6 weeks, most by 12 weeks.'],
    ['15–28 mm', 'Safe zone between the PCL and the popliteal vessels', 'info', 'AANA Knee ch. 2.'],
    ['3–6 months', 'Non-operative care before surgery for jumper’s knee', 'op', 'AANA Knee ch. 10.']
  ],
  look: [
    ['Plica: pain on the medial side or in front with a click, worse with quadriceps work. Hughson test. Rule out other causes.', 'Atlas ch. 9 and AANA Knee ch. 2: plica syndrome is a diagnosis of exclusion.'],
    ['Synovitis: aspirate, X-ray, MRI. Get a diagnosis before surgery.', 'AANA Knee ch. 2: an established diagnosis is essential.']
  ],
  act: [
    ['Plica: rest, anti-inflammatories, stretching, then arthroscopic resection if it fails.', 'Atlas ch. 9; AANA Knee ch. 2.'],
    ['Synovectomy: for a proven synovial disease that has failed 6 months of non-operative care.', 'AANA Knee ch. 2.'],
    ['Loose bodies: remove if they lock or hurt, and treat the cause.', 'Atlas ch. 7; AANA Knee ch. 2.']
  ],
  flags: [
    ['An asymptomatic plica found by chance: most authors leave it.', 'Atlas ch. 9.'],
    ['Posterior portals: aim anteriorly and keep the suction away from the capsule.', 'AANA Knee ch. 2.'],
    ['Resecting too much of a medial plica can injure the retinaculum or the medial geniculate artery.', 'Atlas ch. 9.']
  ],
  numbers: ['Medial plica is in about 1 in 3 or 4 knees at autopsy (Atlas ch. 9). Symptomatic plica syndrome is 3.5–5.8%.', 'Recurrence after total synovectomy for diffuse PVNS can be as low as 9% (AANA Knee ch. 2).', 'Jumper’s knee: satisfactory results in 92.4% after arthroscopy against 87.2% after open surgery (AANA Knee ch. 10).'],
  key: [
    ['The diagnosis comes first: plica, PVNS, chondromatosis, haemophilia and arthritis are different diseases with different surgery.', 'AANA Knee ch. 2.'],
    ['Plicae are normal remnants of the embryonic joint partitions. They cause trouble only when they are irritated and inflamed.', 'Atlas ch. 9.'],
    ['Synovectomy is complete or it recurs. The posterior knee is often involved, so plan the posterior portals.', 'AANA Knee ch. 2.']
  ],
  glance: [
    cards('Four problems', ['Search', 'Plica', 'Painful medial shelf, usually settles with therapy', 'info'], ['Droplet', 'Synovitis', 'PVNS, chondromatosis, haemophilia, arthritis', 'warn'], ['Layers', 'Fat pad', 'Hoffa pad in jumper’s knee', 'op'], ['Disc', 'Loose body', 'Locking and secondary damage', 'danger']),
    sequence('Synovectomy', 'Confirm the diagnosis (MRI, histology)', 'Standard portals and survey', 'Suprapatellar portals for the front', 'Knee at 70–90°, posterior portals under vision', 'Take a sample and resect to the shiny capsule'),
    dodont(['Treat an irritated plica with therapy first', 'Take a biopsy before you decide'], ['Remove every plica you see', 'Start a posterior portal without looking'])
  ],
  mistakes: [
    ['Removing a plica because it is there', 'Plicae are normal, and surgery for an unrelated problem should usually leave them.', 'Resect only a plica that matches the symptoms after failed therapy.'],
    ['Partial synovectomy for diffuse disease', 'Complete synovectomy has a lower recurrence than partial excision in diffuse PVNS.', 'Plan complete resection, including the posterior knee, or an open or combined approach.'],
    ['Blind posterior portals', 'The popliteal vessels, saphenous vein and peroneal nerve are close.', 'Make the portals under direct vision. Flex 70–90° and aim anteriorly.']
  ],
  from: 'Anavian J, Born T, Fadale P, AANA Knee ch. 2; Koh JL, Dunleavy NC, ch. 10; Prejbeanu R, Vermesan D, Atlas ch. 7; Vermesan D, Crisan D, Atlas ch. 9.',
  refs: ['aana-knee-ch2', 'aana-knee-ch10', 'atlas-knee-ch7', 'atlas-knee-ch9'],
  verify: [
    'How common the medial plica is: AANA ch. 2 says about 70% of patients; Atlas ch. 9 says 1 in 3 or 4 at autopsy, up to 80% in some groups and higher in Asian populations. Symptomatic plica syndrome is only 3.5–5.8% (Atlas ch. 9). We show all.',
    'Plica resection: Atlas ch. 9 says resect completely if you decide to operate. It says incising and de-tensioning is not advised, and most authors leave an unrelated plica in place, but some still advocate resection. AANA ch. 2 quotes a success rate over 80% in one study.',
    'PVNS surgery: ch. 2 says arthroscopic synovectomy is effective, especially for the local form. Atlas ch. 9 says open surgery is still the gold standard for diffuse disease, and that five-portal arthroscopic synovectomy can be as good in some studies. We show both. The recurrence rates are from small series.',
    'Jumper’s knee: the 92.4% against 87.2% figures come from one systematic review. ch. 10 says no randomised trial compares open and arthroscopic surgery, and the evidence is limited. We did not open the review.',
    'Rehab for fat pad and synovectomy comes from one chapter each. Return-to-sport times are the authors’.'
  ],
  parts: [
    { id: 'plica', title: 'Plica', blocks: [
      quickFig('scopy-pat-a9_2', 'Examples of suprapatellar, infrapatellar and mediopatellar plicae on the scope.', AT9('9.2', '182')),
      facts(
        ['Plicae are leftovers of the walls that divide the knee in the embryo. Four sites: superior and inferior (most common, 50–65%, rarely matter), lateral (1–3%) and medial. The medial plica is the one that matters.', 'Atlas ch. 9.'],
        ['The symptoms: a dull ache high on the medial side or below the patella, a click, pain with quadriceps work, and stair or slope trouble. It often follows a change of sport or a direct blow.', 'Atlas ch. 9; AANA Knee ch. 2.'],
        ['Hughson test: knee at 90°, tibia internally rotated, patella pushed medially, then extend. A sharp pain or click means the plica is caught.', 'Atlas ch. 9.'],
        ['MRI and ultrasound are limited. Arthroscopy is the most accurate test, but it is not advised only to confirm a plica.', 'Atlas ch. 9; AANA Knee ch. 2.'],
        ['Non-operative: rest from sport, anti-inflammatories or an injection, closed-chain quadriceps work, and hamstring stretches several times a day. About half improve in 6 weeks.', 'Atlas ch. 9.'],
        ['Surgery after failure, or when a plica is found with no other cause: resect fully up to the synovial junction, viewing from the anterolateral portal and working from the anteromedial portal. Do not over-resect.', 'Atlas ch. 9.'],
        ['After surgery, delay rehab about 2 weeks to limit scarring and synovitis. No immobilisation, full weight bearing as tolerated.', 'Atlas ch. 9.'],
        ['Recurrence usually means another problem was left untreated.', 'Atlas ch. 9.']
      ),
      fig('scopy-pat-a9_1', 'MRI of a mediopatellar synovial plica.', AT9('9.1', '182')),
      link('/topic/scopy-mri-patella-guide', 'The patella on imaging')
    ], more: [
      table('Plica types', ['Site', 'Types (Atlas ch. 9)'], [
        ['Medial (Munzinger)', 'I cord, II shelf not covering the condyle, III covers the condyle, IV double insertion'],
        ['Infrapatellar (ligamentum mucosum)', 'I separate from the ACL, II connected to the ACL, III septum dividing the front'],
        ['Suprapatellar (Wempfing)', 'I complete septum, II with a central opening, III lateral opening, IV lateral or medial perforation, V small medial']
      ], 'Source: Atlas ch. 9.'),
      pearl('The infrapatellar plica can look like an intact ACL on MRI in an ACL-deficient knee (Atlas ch. 9).')
    ] },
    { id: 'syn', title: 'Synovitis and synovectomy', blocks: [
      fig('scopy-pat-k2_1', 'Arthroscopic view of focal PVNS in the patellofemoral compartment of the anterior knee.', A2('2-1', '24')),
      facts(
        ['Indications: plica syndrome, PVNS, synovial chondromatosis, synovial haemangioma, popliteal cyst, haemophilia, inflammatory arthritis, infection and arthrofibrosis. The patient has been disabled for at least 6 months and has failed conservative care.', 'AANA Knee ch. 2.'],
        ['PVNS: a benign, locally invasive disease of the synovium with brown-red hemosiderin. Local (often at the anterior horn of the medial meniscus) or diffuse. Local recurrence is rare. After total synovectomy for diffuse disease it can be as low as 9%.', 'AANA Knee ch. 2.'],
        ['Diffuse PVNS: complete synovectomy gives better results than partial. The posterior knee is almost always involved. A combined open and arthroscopic approach had lower recurrence in one study. Radiation is an option with mixed results.', 'AANA Knee ch. 2; Atlas ch. 9.'],
        ['Synovial chondromatosis: cartilaginous bodies from the synovium, mostly in men in middle age, often in the knee. Arthroscopic synovectomy with removal of the bodies is safe and effective. Recurrence 0–31%.', 'AANA Knee ch. 2.'],
        ['Haemophilia: after 6 months of failed care, with factor cover planned with the haematologist, a drain and a compression dressing. It lowers the number of bleeds.', 'AANA Knee ch. 2.'],
        ['Baker cyst: usually conservative. Treat the underlying meniscus or joint problem first.', 'AANA Knee ch. 2.'],
        ['Not for malignant intra-articular disease. Severe arthritis with deformity is a total knee replacement problem.', 'AANA Knee ch. 2.']
      ),
      fig('scopy-pat-k2_3a', 'Arthroscopic view of synovial chondromatosis.', A2('2-3A', '26')),
      fig('scopy-pat-a9_4', 'Localized PVNS in the suprapatellar compartment on the scope, with a punch taking a biopsy.', AT9('9.4', '184')),
      fig('scopy-pat-a9_5', 'Hemorrhagic effusion in the synovial membrane in the notch.', AT9('9.5', '185')),
      fig('scopy-pat-a9_6', 'Diffuse PVNS: medial compartment (left), notch (middle) and suprapatellar compartment (right).', AT9('9.6', '185')),
      fig('scopy-pat-a9_7', 'Diffuse PVNS in the suprapatellar compartment, and a biopsy with a grasper.', AT9('9.7', '186')),
      fig('scopy-syn-k2_4', 'The six portals of a complete arthroscopic synovectomy: anterolateral and anteromedial (AL, AM), lateral and medial suprapatellar (LS, MS), and posterolateral and posteromedial (PL, PM). Several portals let you reach and see each area from a good angle, so no corner of the synovium is left behind (our reasoning). The small drawing is a cross-section through the knee with the posterior needles.', A2('2-4', '31')),
      fig('scopy-syn-k2_6', 'Making the posteromedial portal: a spinal needle goes into the posteromedial corner under direct sight and aims forward, away from the nerves and vessels behind the knee. The portal is then opened over the needle. The posterolateral portal is made the same way.', A2('2-6', '33'))
    ], more: [
      how(
        ['Set-up', 'Supine, thigh tourniquet, leg holder 4 finger-breadths above the patella, 30° and 70° scopes. Low pump pressure at first.'],
        ['Portals', 'Anterolateral and anteromedial, then lateral and medial suprapatellar portals about 1 cm above and 1 cm lateral or medial to the patella corner.'],
        ['Front', 'Shave the pouch, gutters and notch by triangulation. Resect to the shiny capsule.'],
        ['Back', 'Flex 70–90°. Use the modified Gillquist view under the PCL with the 70° scope, spinal needle, then posteromedial and posterolateral portals under vision.'],
        ['After', 'Drain for at least a day if bleeding, compression dressing, early motion. Most reach near-normal activity by week 4.']
      ),
      facts(
        ['The posteromedial portal is 16–35 mm from the saphenous vein. The posterolateral portal is 40–52 mm from the peroneal nerve. Beware drawing the capsule into the shaver.', 'AANA Knee ch. 2.'],
        ['Complications: hemarthrosis, stiffness, adhesions, nerve or vessel injury, CRPS, incomplete resection.', 'AANA Knee ch. 2.']
      )
    ] },
    { id: 'fat', title: 'The fat pad and jumper’s knee', blocks: [
      fig('scopy-pat-k10_4', 'The fat pad seen from the superior portal at the lower pole of the patella.', A10('10-4', '139')),
      fig('scopy-pat-k10_5', 'A spinal needle through the area of tenderness enters the joint through the patellar tendon and fat pad.', A10('10-5', '139')),
      fig('scopy-pat-k10_7', 'The fat pad is removed behind the tendon lesion.', A10('10-7', '140')),
      fig('scopy-pat-k10_9', 'The patellar tendon after debridement of the abnormal area.', A10('10-9', '141')),
      facts(
        ['Jumper’s knee is a degenerative problem of the proximal patellar tendon, common in volleyball and basketball (14.2% in 613 elite athletes). The painful tissue has new nerve and vessel growth, and Hoffa fat pad may contribute by impinging on a protruding lower pole of the patella.', 'AANA Knee ch. 10.'],
        ['Try at least 3–6 months of non-operative care first, with eccentric exercises.', 'AANA Knee ch. 10.'],
        ['Arthroscopic idea: take away the painful posterior fat pad, debride the degenerate tendon (about 8–10 mm wide), cauterise new vessels, and shave the lower patellar pole if needed. You do not need to remove the whole pad.', 'AANA Knee ch. 10.'],
        ['Plan from MRI or ultrasound, and mark the point of maximal tenderness. Superolateral viewing portal, a needle to the lesion, then a portal through the tendon.', 'AANA Knee ch. 10.'],
        ['Satisfactory results 92.4% after arthroscopy and 87.2% after open surgery in a systematic review. No randomised trial compares them. One trial found arthroscopy better than sclerosing injections.', 'AANA Knee ch. 10.'],
        ['After surgery: early motion and weight bearing, eccentric closed-chain work, running at about 5–6 weeks and return to sport at about 10–12 weeks. Too vigorous resection can rupture the tendon.', 'AANA Knee ch. 10.']
      ),
      warn('In arthrofibrosis surgery, release adhesions from the fat pad to the patella but keep the fat pad itself (AANA Knee ch. 5).')
    ] },
    { id: 'loose', title: 'Loose bodies', blocks: [
      fig('scopy-cart-a7_89', 'A loose body in the lateral recess with rounded edges (older), and a chronic chondral loose body in the medial compartment.', AT7('7.8 and 7.9', '153')),
      fig('scopy-cart-a7_10', 'A loose body with Outerbridge IV chondropathy (a), and the removal of the loose body (b).', AT7('7.10', '154')),
      facts(
        ['A loose body is a free piece of bone, cartilage or foreign material. The commonest cause is synovial osteochondromatosis. Others: a fracture fragment, a detached bone spur, a calcified meniscus, and osteochondritis dissecans.', 'Atlas ch. 7.'],
        ['They float, can grow in the joint fluid, and move to the lateral or medial recess, the suprapatellar pouch or the posterior compartment, where gravity takes them. They can lock the knee.', 'Atlas ch. 7.'],
        ['Old ones become rounded. Most cause secondary cartilage damage or meniscal injury, and chronic synovitis and arthritis follow.', 'Atlas ch. 7.'],
        ['Find them: X-ray only shows calcified ones. MR arthrography is the best test in a dry joint (Atlas ch. 7). CT helps only for calcified bodies (AANA Knee ch. 2).', 'Atlas ch. 7; AANA Knee ch. 2.'],
        ['Removing them can be hard, especially from the posterior compartment, where ordinary instruments reach badly. Use posterior portals and the 70° scope.', 'Atlas ch. 7; AANA Knee ch. 2.'],
        ['Treat the cause too: an OCD lesion, a cartilage defect or synovial disease.', 'Atlas ch. 7.']
      ),
      link('/topic/scopy-cartilage-restore-guide', 'Lost osteochondral fragment: restoration')
    ] },
{ id: 'aana-steps', title: 'The operation, step by step (AANA)', refs: ['aana-knee-book'], blocks: [
      p('Arthroscopic Synovectomy. Steps from AANA Knee ch. 2 (Courtesy: AANA Advanced Arthroscopic Surgical Techniques, The Knee, Ryu and Angelo eds, SLACK 2015).'),
      how([ 'Supine position, well-padded thigh tourniquet, thigh-holding device 4-finger breadths above the superior patella, well leg placed in well-leg holder' ],[ 'Operative leg prepped and draped in usual sterile fashion' ],[ 'Mark out bony landmarks for eventual portal placement' ],[ 'Inflate tourniquet' ],[ 'Establish anterolateral and anteromedial portals in routine fashion' ],[ 'Perform standard diagnostic arthroscopy' ],[ 'With camera in suprapatellar pouch, establish lateral suprapatellar and medial suprapatellar portals' ],[ 'Perform synovectomy as indicated, utilizing triangulation to gain access to the gutters, anterior compartment, and intercondylar notch' ],[ 'Visualize the posterior compartments with the knee flexed 70 to 90 degrees' ],[ 'Establish posteromedial and posterolateral portals under direct visualization' ],[ 'Utilize 70-degree arthroscope to perform synovectomies of the posteromedial and posterolateral compartments in systematic fashion Description of the Procedure After the anterolateral and anteromedial portals are established, a standard diagnostic arthroscopy is performed, visualizing and probing the suprapatellar pouch, medial and lateral gutters, trochlear groove, undersurface of the patella, medial and lateral compartments, including the mensci, intercondylar notch, and cruciate ligaments. Any concurrent intra-articular pathology seen during diagnostic arthroscopy, such as meniscal or chondral injury, can be addressed throughout the procedure. In cases in which a pathologic specimen is required, an arthroscopic biter may then be used through the anteromedial portal to obtain a synovial tissue sample from an area of significant pathology. Alternatively, an arthroscopic trap may be placed in the suction tubing of the shaver to obtain significant quantities of resected synovium. With the camera looking into the suprapatellar pouch, the lateral suprapatellar and medial suprapatellar portals are established under direct visualization approximately 1 cm above and 1 cm lateral (for lateral suprapatellar) or medial (for medial suprapatellar) to the corner of the patella. The 5.5- or 4.5-mm full-radius synovectomy blade can be used through these portals to resect the synovium in the suprapatellar pouch and the upper lateral and medial gutters and to access any portion of a hypertrophic anterior fat pad. Synovial resection is adequate when the shiny capsular layer that lies directly beneath is seen. The lower portions of the lateral and medial gutters can be accessed for resection by alternating the camera through the lateral and medial suprapatellar portals and using the shavers through the anterolateral and anteromedial portals. Next, synovectomy in the anterior compartment and intercondylar notch can be achieved by triangulation of the arthroscope and shaver through the anteromedial and anterolateral portals. The lower lateral and medial gutters can also be visualized and resected through these 2 portals. There is a 15- to 28-mm safe zone between the posterior cruciate ligament and the popliteal neurovascular bundle for safe arthroscopy of the posterior knee.30 By holding the knee flexed at 70 to 90 degrees, one can gain better access to the posterior compartment as the intercondylar notch is widened and the neurovascular bundle falls more posteriorly. A 70-degree arthroscope is then used for visualization of the posterior compartment. Furthermore, this allows the posterior neurovascular bundle to fall posteriorly. A modified Gillquist maneuver is performed with the arthroscope through the anterolateral portal and advanced under the posterior cruciate ligament in order to establish a posteromedial portal under direct visualization (Figure 2-5). Palpation of the posteromedial knee is performed under visualization to better localize portal placement. At this time, a spinal needle is introduced into the posteromedial corner of the knee joint aiming anteriorly (Figure 2-6). Dimming of the overhead and room lights and transillumination using the arthroscopy may also aid in introduction of the spinal needle. The posteromedial portal is the then established, and a blunt cannula is introduced via this portal. The cannula is best introduced over a switching stick to allow for easier and more accurate cannula placement. Caution must be exercised when introducing any instrument into the joint in this location with an emphasis on aiming slightly anteriorly to avoid iatrogenic injury to the posterior neurovascular bundle. The posteromedial portal is typically placed 16 to 35 mm from the saphenous vein.30 Synovectomy of the posteromedial knee is then performed through this portal with a 4.5-mm shaver systematically from the periphery to the center. One must be mindful of the suction during this part of the procedure to avoid drawing the posterior capsule into the shaver, thereby risking accidental iatrogenic injury to vital posterior structures. Lastly, the lateral portion of the posterior compartment is then accessed similarly by switching the arthroscope to the anteromedial portal. Holding the knee flexed at 90 degrees will allow the common peroneal nerve to fall further posteriorly behind the biceps femoris tendon. A spinal needle is introduced anterior to the biceps femoris tendon, 1 cm above the joint line and 1 cm posterior to the femoral condyle. The posterolateral portal is established and then cannulated like the posteromedial portal. The posterolateral portal is typically placed 40 to 52 mm from the peroneal nerve.30 Synovectomy of the posterolateral knee is then performed similar to the posteromedial side in a systematic fashion.' ]),
      p('Arthroscopic Treatment of Popliteal Cysts. Steps from AANA Knee ch. 3 (Courtesy: AANA Advanced Arthroscopic Surgical Techniques, The Knee, Ryu and Angelo eds, SLACK 2015).'),
      how([ 'After proper patient positioning, standard anteromedial and anterolateral portals are created.', 'These portals are positioned close to the patellar tendon to allow passage through the notch into the posteromedial aspect of the knee. Intra-articular pathology is addressed in the standard fashion. The arthroscope is then passed into the posteromedial aspect of the knee. This is most easily performed under direct visualization. The arthroscope is transferred into the anteromedial portal and the “trifurcation” of the medial tibial plateau, medial femoral condyle (MFC), and the posterior cruciate ligament (PCL) is noted (Figure 3-4). An arthroscopic sheath is then passed from the anterolateral portal to the trifurcation and then guided between the PCL and the MFC into the posteromedial aspect of the knee. Due to the varying shape of the femoral condyle, the surgeon must be familiar with alternative methods. If the sheath does not pass easily, the passage can also be attempted from the anteromedial portal, visualizing from the anterolateral portal. If notch osteophytes are present, a burr may be needed to take down a small portion of the medial aspect of the MFC to allow the sheath to proceed past the condyle. It is also recommended that inflow be placed on the arthroscopic sheath to allow better distension of the compartment directly ahead of the arthroscope.' ],[ 'Once the sheath has been passed, the arthroscope is then transferred into the sheath to allow visualization of the posteromedial aspect of the knee.', 'A spinal needle is used for localization of the posteromedial portal (Figure 3-5). The joint line is palpated, and the spinal needle is inserted percutaneously into the posteromedial knee under direct visualization (Figure 3-6). Transillumination can often be used to visualize and avoid the saphenous vein and the accompanying saphenous nerve. The spinal needle is also used for location of the valvular flap. This flap has been termed the posterior transverse synovial infold (PoTSI) lesion. It has been noted to be present on the majority of popliteal cysts (Figure 3-7). It is not always readily evident, and the spinal needle can be used to gently probe the posterior capsule to locate the PoTSI lesion. It is consistently located medial to the medial head of the gastrocnemius tendon at or just above the joint line. Upon moving the PoTSI lesion inferior, the opening into the cyst is often realized (Figure 3-8). The position of the spinal needle must be placed to allow resection of the flap with baskets and/or a shaver. If the PoTSI' ]),
      how([ 'Once the proper position for the posteromedial portal has been ascertained, a small longitudinal nick is created in the skin, and a cannula with a blunt trocar is passed under direct visualization into the posterior aspect of the knee.', 'The PoTSI lesion is taken down with baskets and/or a shaver at the medial edge of the tendon of the medial head of the gastrocnemius, further revealing the opening into the popliteal cyst (Figure 3-9). An 8- to 10-mm opening is created in the PoTSI lesion to allow free flow of synovial fluid out of the cyst into the knee (Figure 3-10). The arthroscope is then transferred into the posteromedial portal to allow visualization of the interior of the cyst. Cyst walls are identified and often noted to be incompletely septated (Figure 3-11). Chondral or bony loose bodies are frequently encountered (Figure 3-12). These can sometimes be irrigated out or occasionally require a transcystic portal for removal. To irrigate the cyst, the arthroscopic sheath originally placed in the anteromedial or anterolateral portal is left in place in the posteromedial compartment while the arthroscope remains in the popliteal cyst via the posteromedial portal, allowing free flow of fluid out of the cyst into the sheath and out of the knee. Suction can also be placed on the anterior cannula while visualizing through the posteromedial portal to assist in irrigating out loose bodies.' ],[ 'In order to remove larger loose bodies from the cyst or resect the popliteal cyst, it is necessary to gain a working portal into the cyst.', 'Prior to creating a transcystic portal, the MRI must be studied to assess the most subcutaneous location of the cyst (Figure 3-13). This is usually posterior, just medial to the midline, and below the joint line. The MRI will also be helpful to visualize any large subcutaneous veins that may lie between the cyst and the skin. Using transillumination from the arthroscope in the posteromedial portal, the planned location for the transcystic portal is first marked with a needle. Transillumination will often also outline any crossing veins. The needle is visualized in the cyst to ensure adequate access to the loose body or the cyst walls. A small nick is' ]),
      p('MFC are also visible.'),
      how([ 'Portals are closed with nonabsorbable sutures.', 'It is important to close the posteromedial and transcystic portals as these may lead to cutaneous fistulas if they do not properly heal. These portals also tend to gap open more than the standard anterior arthroscopic portals. A compression dressing is placed over the posteromedial knee, with care not to compromise the mid portion of the popliteal fossa, in addition to the standard arthroscopic dressing. If cyst excision is performed, the patient is placed in intermittent pneumatic compression socks for 2 weeks to add additional compression to the proximal calf.' ])
    ] }
  ]
});
