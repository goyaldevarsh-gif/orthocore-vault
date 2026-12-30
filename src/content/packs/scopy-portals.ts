import { AANA_KNEE_FIG, AANA_SHOULDER_FIG } from '../courtesy';
import { cards, dodont, facts, fig, how, link, p, pack, pearl, quickFig, sequence, table, warn } from './kit';

const DL94 = (fg: string, page: string) => `Courtesy: DeLee JC, Drez D Jr, Miller MD (eds). DeLee & Drez’s Orthopaedic Sports Medicine, 4th ed. (Elsevier, 2015), chapter 94, Basics of Knee Arthroscopy (Griffin JW, Hart JA, Thompson SR, Miller MD), Figure ${fg}, p. ${page}. From Miller MD, Chhabra AB, Safran MR: Primer of Arthroscopy (Elsevier, 2010).`;
const KNEE = (fg: string, page: string) => AANA_KNEE_FIG(1, 'Goradia VK', fg, page);

export const scopyPortals = pack({
  id: 'scopy-portals-guide', title: 'Portals and the Systematic Survey: Knee and Shoulder', place: 'scopyBasics', updated: '2026-12-23',
  summary: 'Where to make the portals, which angle of flexion is safe for the posterior knee, and the order of looking so nothing is missed',
  aliases: ['portal', 'anterolateral portal', 'anteromedial portal', 'high anterolateral', 'posteromedial portal', 'posterolateral portal', 'superolateral portal', 'superomedial portal', 'transpatellar portal', 'accessory portal', 'standard posterior portal shoulder', 'anterosuperior portal', 'anteroinferior portal', '5 oclock portal', '7 oclock portal', 'Neviaser portal', 'Wilmington portal', 'diagnostic arthroscopy', 'diagnostic arthroscopy knee', 'diagnostic arthroscopy shoulder', 'two circle approach', '14 point survey', 'figure of four', 'Gillquist', 'spinal needle', 'outside-in'],
  badges: ['AANA Knee ch. 1', 'Atlas ch. 1', 'AANA Shoulder', 'Crimmins 2019'],
  basis: 'AANA The Knee ch. 1 (Goradia) · Atlas of Knee Arthroscopy ch. 1 · AANA The Shoulder ch. 2, 3 · Crimmins et al, Arthrosc Tech 2019 (open access)',
  tagline: 'Look at the whole joint before you treat the expected lesion. Use a spinal needle for every working portal. Flex the knee to the safe angle for the back portals.',
  stats: [
    ['90–120°', 'Safe knee flexion for the posteromedial portal', 'ok', 'AANA Knee ch. 1, citing a cadaver study (Makridis 2013): 90 to 120° is safe and 30° is not recommended.'],
    ['90°', 'Safe knee flexion for the posterolateral portal. 120° risks the peroneal nerve.', 'warn', 'AANA Knee ch. 1, citing the same cadaver study.'],
    ['14', 'Positions in the shoulder survey: 9 glenoid, 4 humeral, 1 subacromial', 'op', 'Crimmins 2019: a two-circle approach, from the SCOI 15-point system.'],
    ['2', 'Standard knee portals: high anterolateral and anteromedial', 'info', 'AANA Knee ch. 1 and Atlas ch. 1.']
  ],
  look: [
    ['Look at the whole joint first, then make the working portal.', 'AANA Knee ch. 1: the place of the working portal depends on what you find.'],
    'Check the preoperative lateral X-ray for patella alta or baja before the first knee portal'
  ],
  act: [
    ['Use a spinal needle to place every working portal before you cut.', 'AANA Knee ch. 1, and Crimmins 2019 for the shoulder: the needle shows the angle and the right site.'],
    ['Make the knee posterior portals only after you have seen the capsule from inside, with the knee at the safe angle.', 'AANA Knee ch. 1: enter with a spinal needle for the site and a blunt obturator, and watch the capsule from inside.'],
    ['Examine the posterior compartments of the knee in every case.', 'AANA Knee ch. 1: the author looks behind the cruciates in all knee arthroscopies to avoid missing a loose body or a flipped meniscal piece. He notes that others think it unnecessary.']
  ],
  flags: [
    ['Going straight to the lesion you expect.', 'AANA Knee ch. 1 lists this as a pitfall: unexpected pathology is missed.'],
    ['Posterior portal with the knee extended.', 'AANA Knee ch. 1: 30° is not recommended for the posteromedial portal.'],
    ['Posterolateral portal behind the biceps tendon.', 'AANA Knee ch. 1: stay in front of the biceps femoris, to avoid the common peroneal nerve.']
  ],
  numbers: ['Superomedial and superolateral portals: 3 to 4 cm above the upper pole of the patella.', 'Knee posterior portals: 2 cm above the epicondyle (AANA) or 1 cm above the joint line (Atlas). Both shown.', 'Shoulder posterior portal: 2 cm down and 2 cm in from the acromial corner (Crimmins).'],
  key: [
    ['The high anterolateral portal is the usual first portal in the knee.', 'AANA Knee ch. 1 and Atlas ch. 1 both say it is the standard viewing portal.'],
    ['Two portals are enough for a basic knee operation. A third portal adds inflow.', 'AANA Knee ch. 1: one study found faster recovery with two portals than with three.'],
    ['In the shoulder, look at the glenoid side first, then the humeral side, then the subacromial space.', 'Crimmins 2019: a fixed order so nothing is missed.']
  ],
  glance: [
    cards('Knee portals at a glance', ['Search', 'High anterolateral', 'First portal. Look from here', 'op'], ['Scissors', 'Anteromedial', 'Working portal made by needle', 'info'], ['ArrowUp', 'Superior', 'Inflow or viewing the patella', 'ok'], ['AlertTriangle', 'Posterior', 'Knee bent to 90°. Mind the nerves.', 'warn']),
    sequence('Knee survey (AANA author)', 'Suprapatellar pouch, lateral gutter, patellofemoral joint, medial gutter', 'Medial compartment with valgus stress', 'Notch: ACL and PCL', 'Figure-4: lateral compartment', 'Working portal, probe', 'Look behind the cruciates', 'Check again for loose bodies'),
    dodont(['Probe every structure', 'Look from more than one portal', 'Inspect all compartments before treating'], ['Treat the lesion you expected and stop', 'Cut a posterior portal with the knee straight', 'Use a skin knife without a spinal needle first'])
  ],
  mistakes: [
    ['Treating the expected lesion and leaving', 'You can miss a loose body, a flipped meniscal piece or another lesion.', 'Do a full survey first, then treat. Go back if the first look was limited by synovitis or a thick fat pad.'],
    ['Cutting a working portal without a spinal needle', 'The portal ends up too high, too low or at the wrong angle, and you damage cartilage or a meniscus.', 'Put a spinal needle in under direct vision, check the line to the target, and then cut.'],
    ['Making a posterior knee portal in the wrong position', 'The popliteal vessels, the saphenous nerve or the peroneal nerve can be injured.', 'Flex to 90°, use the needle and a blunt cannula under direct vision, and keep the posterolateral portal in front of the biceps tendon.']
  ],
  from: 'AANA The Knee ch. 1; Atlas of Knee Arthroscopy ch. 1; AANA The Shoulder ch. 2 and 3; Crimmins et al, Arthrosc Tech 2019.',
  refs: ['aana-knee-ch1', 'atlas-knee-ch1', 'delee-4e-ch94', 'aana-shoulder-book', 'crimmins-2019'],
  verify: [
    'DeLee & Drez ch. 94 says to inject local anaesthetic into the skin only at the end, while AANA Knee ch. 1 injects into the joint. It also says nonabsorbable portal sutures come out at 10 to 14 days, and that some centres leave portals open. Both are shown in the DeLee part.',
    'Portal positions differ between our sources. AANA Knee puts the posteromedial portal 2 cm above and 1 cm behind the medial epicondyle. The Atlas puts it 1 cm above the joint line behind the MCL. Both are shown, not merged.',
    'Safe flexion angles for the posterior portals come from one cadaver study, as cited in AANA Knee ch. 1. We could not open that study.',
    'Shoulder portal distances differ between authors (2 cm, 1.5 to 3 cm for the posterior portal). They are given as ranges from named sources. Adjust to the patient’s size.',
    'We left out lateral decubitus portals in detail, and the arthroscopic rotator cuff and subacromial portals, until the shoulder pages are written.'
  ],
  parts: [
    { id: 'knee-portals', title: 'Knee: the anterior portals', refs: ['aana-knee-ch1', 'atlas-knee-ch1'], blocks: [
      p('Most knee operations are done through two portals, one on each side of the patellar tendon. A third portal above the patella can bring fluid in.'),
      quickFig('scopy-anterior-portals', 'Anterior portals of a right knee: (A) high anterolateral, (B) patellofemoral axillary, (C) standard anteromedial, (D) accessory low anterolateral, (E) transpatellar tendon, (F) accessory low anteromedial.', KNEE('1-13', '14')),
      table('Anterior and superior portals', ['Portal', 'Where', 'Use', 'Source'], [
        ['High anterolateral', 'Above the lateral joint line, beside the lateral border of the patellar tendon. The lower pole of the patella with the knee at 60° of flexion marks its lower edge.', 'First viewing portal. Sees the medial, lateral and patellofemoral compartments and the notch. Can carry inflow.', 'AANA Knee ch. 1'],
        ['Anteromedial', 'Set by the pathology. For the back of the medial meniscus, just above the front horn of the medial meniscus. For the lateral side, high enough to clear the tibial spines.', 'Main working portal. Placed with a spinal needle.', 'AANA Knee ch. 1'],
        ['Patellofemoral axillary', 'Where the lateral edge of the patella meets the front of the lateral femoral condyle. More lateral and higher than the standard portal.', 'When the lateral compartment is the problem: popliteal hiatus and lateral gutter', 'AANA Knee ch. 1'],
        ['Low anterolateral', 'Just above the front horn of the lateral meniscus', 'Back of the lateral meniscus when the anteromedial portal cannot reach it', 'AANA Knee ch. 1'],
        ['Transpatellar tendon (central)', 'At the lower pole of the patella, in line with the tendon fibres, so the tendon is split and not cut across', 'Extra viewing or working portal. The Atlas warns of knee pain and tendon shortening afterwards.', 'AANA Knee ch. 1; Atlas ch. 1'],
        ['Superomedial', '3 to 4 cm above the upper pole of the patella, in line with the medial patellar border or just behind it. Aim for the suprapatellar pouch posterior to the patellar cartilage.', 'Inflow, and a view of patellar tracking or lateral release. It goes through the vastus medialis obliquus, which can affect recovery.', 'AANA Knee ch. 1'],
        ['Superolateral', '3 to 4 cm above the upper pole of the patella, in line with the lateral patellar border', 'Inflow, and a view of patellar tracking', 'AANA Knee ch. 1']
      ], 'Atlas ch. 1 describes the same two standard portals at the level of the lower pole of the patella, on both sides of the tendon, with the knee at about 70° flexion.'),
      facts(
        ['Make the portal skin cut horizontal or vertical as you prefer. A vertical cut gives more room to extend upwards or downwards.', 'AANA Knee ch. 1: this is a matter of surgeon preference.'],
        ['In a high or low-riding patella, move the portal. Check the lateral X-ray first.', 'AANA Knee ch. 1 and Atlas ch. 1.'],
        ['Avoid the menisci, the cartilage and the infrapatellar branch of the saphenous nerve with accessory anterior portals.', 'AANA Knee ch. 1.'],
        ['With a scalpel, go all the way through the capsule when you make the working portal.', 'AANA Knee ch. 1: it makes it easier to pass instruments in and out.']
      )
    ], more: [
      table('Two-portal and three-portal technique', ['Technique', 'Fluid in', 'Note'], [
        ['Two portals', 'Through the arthroscope sheath', 'One randomised study (Stetson 2002, cited in AANA Knee ch. 1) found faster return to activity and quadriceps strength than with three portals.'],
        ['Three portals', 'Through a separate superior portal, usually superolateral', 'Gives steady inflow independent of the scope.']
      ], 'AANA Knee ch. 1.'),
      fig('scopy-superolateral-portal-site', 'Superolateral portal (A) enters the suprapatellar space (B). The posterolateral portal is also marked.', KNEE('1-15', '16')),
      link('/topic/scopy-fluid-guide', 'Fluid, pump and inflow')
    ] },
    { id: 'knee-posterior', title: 'Knee: the back portals', refs: ['aana-knee-ch1', 'atlas-knee-ch1'], blocks: [
      p('Every arthroscopic knee surgeon should be able to get into the posterior compartments. Practise in the laboratory before you try it in theatre (AANA Knee ch. 1).'),
      fig('scopy-posteromedial-portal-steps', 'Making a posteromedial portal: (A) the scope passes between the medial femoral condyle and the PCL, (B) the needle goes in above the medial condyle, (C) the needle is seen in the posteromedial compartment.', KNEE('1-16', '17')),
      how(
        ['Go through the notch', 'With the scope in the high anterolateral portal, go between the medial femoral condyle and the PCL. Swap the camera for a blunt trocar, and push the sheath into the posteromedial compartment with the knee at 45 to 60° of flexion.', 'AANA Knee ch. 1.'],
        ['Find the place with your finger and a needle', 'Feel the posteromedial knee. Put in a spinal needle with the knee at 90° of flexion, aimed at the back of the notch, where the scope is.', 'AANA Knee ch. 1: aim anteriorly to avoid the posterior neurovascular bundle.'],
        ['Cut the skin and spread with a hemostat', 'A small skin cut, then blunt separation.', 'AANA Knee ch. 1: this protects the saphenous nerve and its branches.'],
        ['Cannula in along the needle track', 'A blunt obturator and a cannula, in the same direction as the needle. Watch the capsule being entered.', 'AANA Knee ch. 1: a switching stick helps. Use a sharp obturator only if blunt attempts fail and you are confident of the direction.']
      ),
      table('Safe knee flexion for the back portals', ['Portal', 'Safe', 'Not safe'], [
        ['Posteromedial', '90° to 120°', '30° (not recommended)'],
        ['Posterolateral', '90°', '120° risks the common peroneal nerve']
      ], 'AANA Knee ch. 1, citing one cadaver study (Makridis 2013). Atlas ch. 1 cites an MRI study at 90° flexion and says the popliteal artery is avoided by going through the posterior septum from lateral to medial.'),
      warn('Posterolateral portal: in front of the biceps femoris, never behind it. This keeps clear of the common peroneal nerve (AANA Knee ch. 1).')
    ], more: [
      table('Where the back portals are, by source', ['Portal', 'AANA Knee ch. 1', 'Atlas ch. 1'], [
        ['Posteromedial', 'About 2 cm above the medial femoral epicondyle and 1 cm behind it. The AANA chapter notes it lies about 16 to 35 mm from the saphenous vein.', '1 cm above the joint line, behind the medial collateral ligament'],
        ['Posterolateral', '2 cm above the lateral femoral epicondyle and in front of the biceps femoris', '1 cm above the joint line, between the lateral collateral ligament and the biceps tendon']
      ], 'The two sources use different landmarks. Use the one you can palpate, and always confirm with a needle under vision.'),
      fig('scopy-posteromedial-portal-site', 'Anteromedial view of a right knee: the superomedial portal (A) goes to the suprapatellar space (B). The posteromedial portal is just above and behind the medial femoral epicondyle.', KNEE('1-14', '15')),
      fig('scopy-posterolateral-portal', 'Posterolateral portal: (B) the needle enters above the lateral epicondyle, (C) the needle is seen in the posterolateral compartment.', KNEE('1-17 (B, C)', '19')),
      pearl('If the sheath will not pass through the notch (spurs or a narrow notch), a limited inferior medial notchplasty may be needed. Protect the PCL (AANA Knee ch. 1).')
    ] },
    { id: 'knee-survey', title: 'Knee: look in this order', refs: ['aana-knee-ch1', 'atlas-knee-ch1'], blocks: [
      p('Use the same order each time, so that nothing is skipped. This is one author’s routine. The Atlas gives a similar order. Both say the order should be a routine that works for you.'),
      how(
        ['Pouch and gutters', 'The suprapatellar pouch, the lateral gutter, the patellofemoral joint, then the medial gutter. Flex and extend the knee to see the patellofemoral joint.', 'AANA Knee ch. 1: loose bodies, plicae and synovitis are found here. Atlas ch. 1 turns the light cord 180° to look at the patellofemoral joint.'],
        ['Medial compartment', 'Flex the knee with a gentle valgus stress. Turn the scope to see the back, middle and front of the medial meniscus. Flex and extend to see all of the medial femoral condyle cartilage.', 'AANA Knee ch. 1.'],
        ['The notch', 'Pull the scope back slightly. If a thick ligamentum mucosum hides the ACL, pass the camera over it.', 'AANA Knee ch. 1.'],
        ['Figure-4 for the lateral side', 'Put the knee in the figure-4 position, resting on your thigh. This gives a good view of the back of the lateral meniscus. Extend slowly to see the body and front horn.', 'AANA Knee ch. 1. Atlas ch. 1 defines figure-4 as 90° flexion, adduction and maximum external rotation.'],
        ['Working portal and probe', 'Make the anteromedial portal under vision with a spinal needle. Probe the menisci and the cruciates.', 'AANA Knee ch. 1: palpation tells you tension as well as anatomy.'],
        ['Behind the cruciates', 'Look at the posteromedial and posterolateral compartments through the notch. A 70° scope helps, but it is rarely needed.', 'AANA Knee ch. 1. Atlas ch. 1 calls the 70° view through the notch a modified Gillquist view.'],
        ['At the end', 'Irrigate well. Check that there are no loose pieces left. Atlas ch. 1 also opens the tourniquet to look for bleeding before closing.', 'Atlas ch. 1.']
      ),
      link('/checklists/scopy-knee-survey', 'Knee survey: tick-off list'),
      warn('Do not go straight to the lesion you expect. Do the full survey first. If the first look was limited by synovitis, a thick ligamentum or a large fat pad, go back and clear it (AANA Knee ch. 1).')
    ], more: [
      table('Where the two knee sources differ', ['Point', 'AANA Knee ch. 1', 'Atlas ch. 1'], [
        ['Order', 'Suprapatellar pouch, lateral gutter, patellofemoral joint, medial gutter, medial compartment, notch, lateral compartment', 'Medial meniscus first (valgus and external rotation), then medial gutter and suprapatellar pouch, patellofemoral joint, lateral gutter, lateral compartment, flex to 90° for the medial compartment, then the notch and the back corner with a 70° scope, and last the figure-4 position for the lateral compartment'],
        ['Looking at the posterior knee', 'Always, in the author’s routine, though the chapter notes that others think it unnecessary and that it can add time and morbidity', 'Notes the posterior knee through the notch with a 70° scope'],
        ['Closing', 'Irrigate and suction. Close portals. Inject local anaesthetic into the joint.', 'Check for loose bodies. Release the tourniquet to look for active bleeding.']
      ], 'Both orders work. Pick one and use it every time.')
    ] },
    { id: 'knee-delee', title: 'Knee: a third book, DeLee & Drez ch. 94', refs: ['delee-4e-ch94'], blocks: [
      p('DeLee & Drez gives the same basic plan in one short chapter. It agrees with the two books above on the main points, and adds a few practical details.'),
      fig('scopy-dl94-portals', 'Knee portals. Anterior view and the lateral and medial side views. Note the peroneal nerve behind the posterolateral portal and the saphenous vein and nerve beside the posteromedial portal.', DL94('94-3', '1103')),
      table('What this chapter adds', ['Step', 'What it says'], [
        ['Position', 'Supine with a lateral post for counter-traction, or the leg in a holder. The other leg is padded so the peroneal nerve is not compressed.'],
        ['Cuts', 'Vertical, about 1 cm, with a No. 11 blade and the knee flexed. Mark the lower pole of the patella and the joint line first. A spinal needle shows the anteromedial portal before you cut.'],
        ['First entry', 'Cut the inferolateral portal with the knee at 60 to 90 degrees and point toward the notch. Extend the knee to slide into the suprapatellar pouch.'],
        ['Inflow and outflow', 'Superior portals are now optional with newer fluid control systems.'],
        ['Look at', 'Pouch, patellofemoral joint, both gutters, both compartments, the notch. The patella should engage fully by 40 degrees.'],
        ['Medial side', 'Valgus stress and extension, with an assistant or your hip under the ankle. Rotate the foot out if it helps.'],
        ['Lateral side', 'Figure-of-four position.'],
        ['Instruments', 'A 30 degree scope in most cases, 70 degree for the back corners. Upward-angled biters for the medial side, straight ones for the lateral side.']
      ], 'DeLee & Drez ch. 94 (Griffin, Hart, Thompson, Miller).'),
      facts(
        ['Posterolateral portal: it must lie in front of the biceps tendon to protect the peroneal nerve.', 'DeLee & Drez ch. 94.'],
        ['Proximal superomedial portal: 4 cm above and in line with the medial edge of the patella, for watching patellar tracking.', 'DeLee & Drez ch. 94.'],
        ['Posteromedial portal: pass the cannula from front to back on the notch side of the medial femoral condyle, then use a spinal needle, a skin-only cut and blunt spreading to the capsule. Avoid the saphenous nerve and vein.', 'DeLee & Drez ch. 94.']
      ),
      p('At the end: drain the fluid. Close the portals with nonabsorbable stitches, taken out at 10 to 14 days, or leave them open (some centres think open portals reduce swelling and pain). Local anaesthetic goes into the skin only (DeLee & Drez ch. 94). AANA Knee ch. 1 injects into the joint, so the books differ.')
    ] },
    { id: 'shoulder', title: 'Shoulder: portals and the 14-point survey', refs: ['crimmins-2019', 'aana-shoulder-book'], blocks: [
      p('In the shoulder, one posterior portal is usually the viewing portal, and the anterior portals are made by needle from inside. The 14-point survey looks at the glenoid side, then the humeral side, then the subacromial space.'),
      quickFig('scopy-shoulder-bankart-portals', 'Portals commonly used for arthroscopic Bankart repair. AI, anteroinferior. AP, accessory posterior. AS, anterosuperior. P, posterior.', AANA_SHOULDER_FIG(2, 'Song FS, Abrams JS', '2-1', '17')),
      table('Common shoulder portals', ['Portal', 'Where', 'Source'], [
        ['Standard posterior', 'The soft spot between infraspinatus and teres minor. About 2 cm below and 2 cm in from the posterolateral edge of the acromion. May change with the size of the patient. Enter with a blunt trocar aimed at the coracoid.', 'Crimmins 2019'],
        ['Standard posterior, another description', '1.5 to 3 cm below, and in line with, the lateral edge of the acromion.', 'AANA Shoulder ch. 3'],
        ['Anterosuperior', 'Just behind the biceps at the top of the rotator interval, below the acromioclavicular joint. Viewing, and passing sutures.', 'AANA Shoulder ch. 2; Crimmins 2019'],
        ['Anteroinferior', 'About 2 cm lateral to the coracoid. It enters above the top of the subscapularis tendon. Best angle for anchors on the front-lower glenoid.', 'AANA Shoulder ch. 2'],
        ['5 o’clock', 'About 1 cm lower and 2 to 3 cm lateral to the anterior portal, through the lateral subscapularis', 'AANA Shoulder ch. 3 (HAGL repair); Crimmins 2019'],
        ['7 o’clock (posteroinferior)', 'Made with a needle while viewing from the front. About 4 cm lateral to the back corner of the acromion in one description. Posterior labral repair and loose body removal.', 'AANA Shoulder ch. 3; Crimmins 2019'],
        ['Neviaser', 'Above the shoulder, behind the AC joint. Suture passing in SLAP and cuff repair.', 'Crimmins 2019'],
        ['Wilmington', '1 cm lateral to the back-lateral edge of the acromion. Anchors for SLAP and cuff repair.', 'Crimmins 2019']
      ], 'The sources give different distances. They depend on the size of the shoulder. Use these as a first guide and confirm with a spinal needle.'),
      warn('Mark the bony landmarks and portal sites before the joint is filled. The shape of the shoulder changes after fluid goes in (Crimmins 2019).')
    ], more: [
      table('The 14-point survey (two circles)', ['Position', 'Look at', 'Note'], [
        ['1', 'Rotator interval, superior labrum, biceps anchor', 'SLAP lesions, instability of the biceps anchor'],
        ['2', 'Long head of biceps', 'Pull it into the joint with a probe'],
        ['3', 'Superior glenohumeral ligament', 'Often runs with the biceps'],
        ['4', 'Middle glenohumeral ligament', 'A cord-like ligament that joins the biceps (Buford complex) is a variant. The ligament may also be absent.'],
        ['5', 'Subscapularis tendon', 'Rotate the arm. A gentle push on the humerus backwards tensions it.'],
        ['6', 'Anteroinferior labrum', 'Bankart lesion. Anterior labral sleeve avulsion (ALPSA) can look like an absent labrum.'],
        ['7', 'Inferior glenohumeral ligament and axillary recess', 'The posterior recess is a common place for loose bodies'],
        ['8', 'Posterior labrum', 'Bennett lesion, reverse Bankart, reverse HAGL'],
        ['9', 'Posterior superior labrum', 'Take the arm out of traction and abduct and externally rotate to look for a peel-back lesion'],
        ['10', 'Supraspinatus attachment to the greater tuberosity', 'Partial undersurface tears'],
        ['11', 'Infraspinatus attachment', 'Fraying or tears'],
        ['12', 'Humeral head surface and bare area', 'Do not mistake the normal bare area for a Hill-Sachs lesion'],
        ['13', 'Capsule and its humeral attachment', 'Adhesive capsulitis. Rule out HAGL lesions.'],
        ['14', 'Subacromial space', 'Enter with the trocar under the acromion toward the front-lateral edge and the coracoid']
      ], 'Crimmins et al, Arthrosc Tech 2019;8(5). Positions 1 to 9 are the glenoid circle, 10 to 13 the humeral circle. The method is from the SCOI 15-point system.'),
      fig('scopy-lateral-decubitus-portals', 'Lateral decubitus position with the portals mapped. AI, anteroinferior. AL, anterolateral (viewing). AM, anteromedial. AS, anterosuperior. B, biceps. C, coracoid. L, lateral. P, standard posterior.', AANA_SHOULDER_FIG(19, 'Ryu RKN, Provencher MT', '19-3', '237')),
      link('/checklists/scopy-shoulder-survey', 'Shoulder 14-point survey: tick-off list'),
      link('/topic/scopy-positioning-guide', 'Positioning: beach chair and lateral')
    ] }
  ]
});
