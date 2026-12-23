import { AANA_KNEE_FIG, ATLAS_KNEE_FIG } from '../courtesy';
import { cards, dodont, facts, fig, how, link, pack, pearl, quickFig, sequence, table, warn } from './kit';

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
  tagline: 'Most plicae are normal and should be left alone. Operate only after failed non-operative care, and only when the diagnosis is firm. Synovectomy needs a diagnosis first, and the back of the knee needs safe portals.',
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
    ['Synovectomy is complete or it recurs. The back of the knee is often involved, so plan the posterior portals.', 'AANA Knee ch. 2.']
  ],
  glance: [
    cards('Four problems', ['Search', 'Plica', 'Painful medial shelf, usually settles with therapy', 'info'], ['Droplet', 'Synovitis', 'PVNS, chondromatosis, haemophilia, arthritis', 'warn'], ['Layers', 'Fat pad', 'Hoffa pad in jumper’s knee', 'op'], ['Disc', 'Loose body', 'Locking and secondary damage', 'danger']),
    sequence('Synovectomy', 'Confirm the diagnosis (MRI, histology)', 'Standard portals and survey', 'Suprapatellar portals for the front', 'Knee at 70–90°, posterior portals under vision', 'Take a sample and resect to the shiny capsule'),
    dodont(['Treat an irritated plica with therapy first', 'Take a biopsy before you decide'], ['Remove every plica you see', 'Start a posterior portal without looking'])
  ],
  mistakes: [
    ['Removing a plica because it is there', 'Plicae are normal, and surgery for an unrelated problem should usually leave them.', 'Resect only a plica that matches the symptoms after failed therapy.'],
    ['Partial synovectomy for diffuse disease', 'Complete synovectomy has a lower recurrence than partial excision in diffuse PVNS.', 'Plan complete resection, including the back of the knee, or an open or combined approach.'],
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
      link('/topic/scopy-mri-patella-guide', 'The kneecap on imaging')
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
        ['Diffuse PVNS: complete synovectomy gives better results than partial. The back of the knee is almost always involved. A combined open and arthroscopic approach had lower recurrence in one study. Radiation is an option with mixed results.', 'AANA Knee ch. 2; Atlas ch. 9.'],
        ['Synovial chondromatosis: cartilaginous bodies from the synovium, mostly in men in middle age, often in the knee. Arthroscopic synovectomy with removal of the bodies is safe and effective. Recurrence 0–31%.', 'AANA Knee ch. 2.'],
        ['Haemophilia: after 6 months of failed care, with factor cover planned with the haematologist, a drain and a compression dressing. It lowers the number of bleeds.', 'AANA Knee ch. 2.'],
        ['Baker cyst: usually conservative. Treat the underlying meniscus or joint problem first.', 'AANA Knee ch. 2.'],
        ['Not for malignant intra-articular disease. Severe arthritis with deformity is a total knee replacement problem.', 'AANA Knee ch. 2.']
      ),
      fig('scopy-pat-k2_3a', 'Arthroscopic view of synovial chondromatosis.', A2('2-3A', '26')),
      fig('scopy-pat-a9_4', 'Localized PVNS in the suprapatellar compartment on the scope, with a punch taking a biopsy.', AT9('9.4', '184')),
      fig('scopy-pat-a9_5', 'Hemorrhagic effusion in the synovial membrane in the notch.', AT9('9.5', '185')),
      fig('scopy-pat-a9_6', 'Diffuse PVNS: medial compartment (left), notch (middle) and suprapatellar compartment (right).', AT9('9.6', '185')),
      fig('scopy-pat-a9_7', 'Diffuse PVNS in the suprapatellar compartment, and a biopsy with a grasper.', AT9('9.7', '186'))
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
    ] }
  ]
});
