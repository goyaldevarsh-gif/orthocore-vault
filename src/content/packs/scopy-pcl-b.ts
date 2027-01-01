import { AANA_KNEE_FIG, ATLAS_KNEE_FIG } from '../courtesy';
import { cards, dodont, facts, fig, how, link, p, pack, pearl, quickFig, sequence, table, warn } from './kit';

const A32 = (f: string, pg: string) => AANA_KNEE_FIG(32, 'Johannsen AM, James EW, LaPrade RF', f, pg);
const A33 = (f: string, pg: string) => AANA_KNEE_FIG(33, 'Blackman AJ, Sousa PL, Levy BA', f, pg);
const AT5 = (f: string, pg: string) => ATLAS_KNEE_FIG(5, 'Vermesan D, Ramadani F', f, pg);

/* ------------------------------------------------------------------ K29 */
export const scopyCornersSurgery = pack({
  id: 'scopy-corners-surgery-guide', title: 'Posterolateral and Medial Corner Surgery', place: 'scopyKneeLigament', updated: '2026-12-23',
  summary: 'When to treat the lateral corner (PLC) and the medial corner (MCL and posteromedial), repair or reconstruct, the traps (varus knee, nerve, order of fixation) and rehabilitation',
  aliases: ['outer corner of knee', 'inner corner of knee', 'lateral corner', 'medial corner', 'PLC reconstruction', 'posterolateral corner', 'FCL', 'popliteus', 'popliteofibular ligament', 'LaPrade', 'MCL reconstruction', 'posteromedial corner', 'POL', 'Stener lesion of the knee', 'valgus stress x-ray', 'varus stress x-ray', 'dial test', 'reverse pivot shift', 'peroneal nerve neurolysis', 'genu varus osteotomy', 'anteromedial rotatory instability'],
  badges: ['AANA Knee ch. 32, 33', 'Atlas ch. 5', 'DeLee & Drez ch. 99', 'Kim ch. 15'],
  basis: 'AANA Knee ch. 32 (Johannsen, James, LaPrade) and ch. 33 (Blackman, Sousa, Levy) · Atlas ch. 5 · DeLee & Drez ch. 99',
  tagline: 'Grade I and II corner injuries heal in a brace. A complete (grade III) corner injury is reconstructed, and the corner must be fixed with the cruciates or they stretch.',
  stats: [
    ['70%', 'of lateral corner injuries are missed in the first days', 'danger', 'AANA Knee ch. 32: up to 70% missed acutely, which delays treatment.'],
    ['28%', 'higher failure for repair than for reconstruction of the lateral corner', 'warn', 'AANA Knee ch. 32 (Stannard and others).'],
    ['9.8 vs 3.1 mm', 'Valgus gap at 20° with MCL and POL cut, against MCL alone', 'info', 'AANA Knee ch. 33, from a cutting study.']
  ],
  look: [
    ['Lateral corner: varus stress at 0° and 30°, dial test at 30° and 90°, reverse pivot, recurvatum, posterolateral drawer.', 'AANA Knee ch. 32: no single test is enough, use them together.'],
    ['Medial corner: valgus stress at 0° and 30° and the anteromedial drawer. Stress X-rays help.', 'AANA Knee ch. 33.']
  ],
  act: [
    ['Complete lateral corner injury: reconstruct. Repair only if done in the first 1–2 weeks and the tissue is good.', 'AANA Knee ch. 32: scar forms by about 3 weeks.'],
    ['Varus alignment: correct it first, then recheck the laxity.', 'AANA Knee ch. 32: without correction the graft fails.'],
    ['Find and free the peroneal nerve before the graft work.', 'AANA Knee ch. 32.']
  ],
  flags: [
    ['A medial injury can give a false-positive dial test.', 'AANA Knee ch. 32.'],
    ['The medial corner reconstruction is not for a child with open growth plates.', 'AANA Knee ch. 33: the femoral physis is at risk.'],
    ['Order of fixing grafts matters in a combined case.', 'AANA Knee ch. 32: ACL last, PCL tibia after the corner grafts are anchored on the femur.']
  ],
  numbers: ['Varus opening more than 1 cm at 30° suggests a grade III lateral corner injury (AANA Knee ch. 32).', 'Valgus opening over 10° in full extension means the cruciates are probably torn too (AANA Knee ch. 33).', 'Return: 7 months for an isolated lateral corner, 9 for a combined case (AANA Knee ch. 32).'],
  key: [
    ['Lateral corner: FCL, popliteus tendon and popliteofibular ligament are the three main parts.', 'AANA Knee ch. 32 and Atlas ch. 5: the popliteus is called the "fifth ligament" of the knee.'],
    ['Medial corner: superficial MCL, posterior oblique ligament (POL) and the deep MCL.', 'Atlas ch. 5.'],
    ['In a combined injury, treat both corners with the cruciates.', 'AANA Knee ch. 29 and 34: a lax corner threatens the cruciate grafts.']
  ],
  glance: [
    cards('The two corners', ['Anchor', 'Outer (PLC)', 'FCL, popliteus tendon, popliteofibular ligament', 'op'], ['Link', 'Inner (MCL, POL)', 'Superficial MCL, posterior oblique, deep MCL', 'info']),
    sequence('Lateral corner plan', 'Long-leg film: varus?', 'Exam under anaesthesia', 'Peroneal nerve freed', 'Anatomic graft (FCL, popliteus, popliteofibular)', 'Order the fixation with the cruciates'),
    dodont(['Check alignment first', 'Free the peroneal nerve'], ['Repair after 3 weeks', 'Fix the ACL graft before the corner'])
  ],
  mistakes: [
    ['Missing the corner', 'Up to seven in ten lateral corner injuries are missed early, and the cruciate graft then stretches.', 'Examine the corners on every multiligament or cruciate knee.'],
    ['Reconstructing into a varus knee', 'The graft is overloaded and fails, and the osteotomy alone fixed the laxity in 38%.', 'Get long-leg films. If varus, osteotomy first, then recheck.'],
    ['Repairing late', 'After about 3 weeks scar makes repair poor, and repair failed 28% more than reconstruction.', 'Reconstruct anatomically unless repair is clearly possible in the first 1–2 weeks.']
  ],
  from: 'Johannsen AM, James EW, LaPrade RF, AANA Knee ch. 32; Blackman AJ, Sousa PL, Levy BA, ch. 33; Vermesan D, Ramadani F, Atlas ch. 5; Petrigliano FA et al, DeLee & Drez ch. 99.',
  refs: ['aana-knee-ch32', 'aana-knee-ch33', 'atlas-knee-ch5', 'delee-4e-ch99', 'kim-2021-ch15'],
  verify: [
    'Kim ch. 15 gives the dial-test sign as more than 10° side-to-side, more outward turn at 30° only for an isolated corner injury, and at both angles for a corner plus PCL. AANA ch. 32 says some authors operate on 15°, and ch. 34 says 10 to 15°. Close, with different edges. AANA first.',
    'Kim ch. 15 treats grade 1 and moderate grade 2 as conservative (Noyes found residual mild laxity after grade 2) and grade 3 as surgical. The author’s own preferred operation is the single fibular sling, not the full anatomic one in AANA ch. 32. Kim says whether a one-sling or a two-sling method is enough is debated.',
    'Dial test: ch. 32 says some authors operate on a 15° difference between legs; ch. 34 says a 10–15° difference at 30° means an isolated lateral corner injury and a difference at 90° means a combined PCL injury; DeLee ch. 99 calls over 10° abnormal. We show all.',
    'The 3 mm valgus cut-off for medial corner reconstruction is the authors’ rule. They state that it has not been validated clinically.',
    'Atlas ch. 5 (LaPrade) uses two grafts (16 cm for the superficial MCL and 12 cm for the POL); ch. 33 uses one Achilles allograft with a bone block for the MCL and repairs the other structures. Both are shown.',
    'Atlas ch. 5 says repair of a combined injury should be done between the 2nd and 3rd week; ch. 31 says within 2 weeks. Ch. 34 says early is under 4 weeks. We show these in the multiligament page.',
    'Results (IKDC 29 to 82; varus gap 6.2 to 0.1 mm) are one series reported in Atlas ch. 5. No registry data were found in the books we opened.'
  ],
  parts: [
    { id: 'plc', title: 'Lateral corner (PLC)', blocks: [
      quickFig('scopy-pcl-32_1', 'An anatomic reconstruction of the popliteofibular ligament (PFL), popliteus tendon (PLT) and fibular collateral ligament (FCL).', A32('32-1', '450')),
      facts(
        ['The PLC is hurt in 5–9% of knee injuries and up to 16% of ligament injuries. Isolated PLC injury is only 16–28% of PLC injuries. The rest come with the ACL or PCL.', 'AANA Knee ch. 32.'],
        ['Causes: a blow to the front inside of the knee, hyperextension, or a varus injury without contact.', 'AANA Knee ch. 32.'],
        ['Grade I and II: no surgery. Grade III: surgery. Chronic grade III: reconstruction.', 'AANA Knee ch. 32.'],
        ['Repair is possible only early, in the first 1–2 weeks. After about 3 weeks scar makes it hard. A torn popliteus muscle belly rules out repair.', 'AANA Knee ch. 32.'],
        ['Genu varus: in one study an osteotomy alone fixed chronic laxity in 38%. The authors correct alignment first, then reassess.', 'AANA Knee ch. 32.'],
        ['MRI diagnosed the PLC injury in 93% within 12 weeks, but it is worse in chronic injuries.', 'AANA Knee ch. 32.'],
        ['Technique: hockey-stick incision, free the common peroneal nerve, find the popliteus attachment, anatomic tunnels, a split Achilles allograft.', 'AANA Knee ch. 32.'],
        ['Graft order in a combined case: anchor the corner grafts on the femur, fix the PCL graft on the tibia, then fix the corner grafts on the tibia and fibula. Fix the ACL last.', 'AANA Knee ch. 32.']
      ),
      link('/topic/scopy-ligament-exam-guide', 'Dial test and varus stress, how to do them'),
      link('/topic/scopy-corners-guide', 'Corner anatomy on the scope')
    ], more: [
      table('Lateral corner exam', ['Test', 'What a positive result suggests'], [
        ['Varus stress at 0°', 'Severe lateral ligament injury'],
        ['Varus stress at 30°, over 1 cm', 'Grade III lateral corner injury'],
        ['Dial test at 30° only', 'Isolated lateral corner (10–15° more than the other side)'],
        ['Dial test at 30° and 90°', 'Lateral corner plus PCL'],
        ['External rotation recurvatum', 'Severe injury, often with the ACL'],
        ['Reverse pivot shift', 'Lateral corner; varies between normal knees, compare sides']
      ], 'Source: AANA Knee ch. 32 and 34; DeLee & Drez ch. 99.')
    ] },
    { id: 'kim-plc', title: 'Lateral corner: the Kim view', blocks: [
      table('Anatomic and single-sling reconstruction', ['Point', 'AANA ch. 32 first', 'Kim ch. 15 (Lee YS)'], [
        ['Who operates', 'Grade III injuries and the combined cases.', 'Grade 1 and moderate grade 2 treated without surgery. Grade 3 is best treated with surgery. Noyes found mild laxity left after treated grade 2.'],
        ['Anatomic method', 'Hockey-stick incision, free the peroneal nerve, find the popliteus attachment, anatomic tunnels, split Achilles allograft.', 'The same idea (LaPrade, 2004). Fibular head tunnel from the FCL point to the popliteofibular point, 7 mm. Tibial tunnel from the popliteal sulcus, 9 mm. Two femoral pins about 18.5 to 19 mm apart.'],
        ['Fixation angles', 'Not given in the part we used.', 'FCL graft screwed with the knee in 20° of flexion and a valgus force. Tibial graft at 60° of flexion with a forward force on the tibia.'],
        ['Single fibular sling', 'Not described.', 'The author’s choice. Two small incisions. Femoral pin 5 to 7 mm in front of and below the epicondyle. Isometry check: under 3 mm strain change. Grafts go under the IT band in a figure of eight. Preload about 20 cycles, then absorbable screws at neutral rotation and 70° of flexion.'],
        ['Rehab', 'See the After surgery part.', 'With a PCL reconstruction: full extension 2 weeks, crutches as tolerated. With ACL plus PLC: motion from day 3 to 4. Progressive motion from 3 to 6 weeks. Brace off at 12 weeks.'],
        ['Problems of a fibular tunnel', 'Peroneal nerve.', 'Fibular head fracture, peroneal nerve injury, infection, haematoma, stiffness, failure, hamstring weakness, hardware irritation. Reaming 6 mm or more needs care in a small fibular head.']
      ], 'Source: AANA Knee ch. 32; Kim ch. 15 (Lee YS).'),
      facts(
        ['Exam extras in Kim: posterior translation a little up at 30° but near normal at 90° points to a corner injury with an intact PCL. If both are clearly up, think PCL plus corner. Loss of a firm end point with forward translation on Lachman in an intact ACL (pseudo-Lachman) hints at PCL or corner injury.', 'Kim ch. 15.'],
        ['Reverse pivot shift: reduction of the subluxed lateral tibia at about 35 to 40°. Recurvatum test: measure heel height or hyperextension against the other side. Check the peroneal nerve first.', 'Kim ch. 15.']
      )
    ] },
    { id: 'mcl', title: 'Medial corner (MCL and posteromedial)', blocks: [
      fig('scopy-pcl-33_1', 'Fluoroscopy of a right knee under valgus stress: the medial joint space opens widely, a combined MCL and posteromedial corner injury.', A33('33-1', '463')),
      facts(
        ['Most MCL injuries are isolated and heal in a brace. Reconstruction is for the multiligament knee and for chronic valgus or anteromedial rotatory instability.', 'AANA Knee ch. 33.'],
        ['Isolated indications: symptoms despite proper bracing, an MCL trapped in the joint, or a Stener lesion of the knee (the pes anserine tendons caught under the torn distal MCL).', 'AANA Knee ch. 33.'],
        ['Valgus gap at 30°: 3–5 mm is 1+, 6–10 mm is 2+, over 10 mm is 3+. Opening at both 0° and 30° means the POL is also hurt.', 'AANA Knee ch. 33.'],
        ['Cutting study: MCL alone gave 3.1 mm extra opening at 20°. MCL plus POL gave 9.8 mm.', 'AANA Knee ch. 33.'],
        ['In a multiligament knee, decide on the medial corner after the cruciates are done, because the cruciates also hold the knee against valgus. The authors use more than 3 mm as the cut-off. They note this has not been validated.', 'AANA Knee ch. 33.'],
        ['Acute irreparable midsubstance tears are sometimes reconstructed, but the authors treat them in a brace first.', 'AANA Knee ch. 33.'],
        ['Atlas ch. 5 (LaPrade): grafts of 16 cm (superficial MCL) and 12 cm (POL). The POL is fixed at full extension and the MCL at 20°. Valgus gap fell from 6.2 to 1.3 mm.', 'Atlas ch. 5.']
      ),
      fig('scopy-pcl-33_4', 'Finding the femoral origin of the MCL on a fluoroscopy view: 8.6 mm anterior and 11 mm distal to the guide lines.', A33('33-4', '464'))
    ], more: [
      warn('Both corners often need an anatomic, not a "tighten it up", approach: the graft sits at the true attachment points, and the other structures (POL, capsule, semimembranosus, medial gastrocnemius, meniscotibial ligament) are repaired.')
    ] },
    { id: 'after', title: 'After surgery', blocks: [
      table('Rehabilitation', ['', 'Lateral corner (ch. 32)', 'Medial corner (ch. 33)'], [
        ['Weight', 'None for 6 weeks', 'Toe-touch with the brace locked, 6 weeks'],
        ['Motion', '0–90° from the start, passive, 4 times a day', 'From week 1, full motion and normal gait by 12 weeks'],
        ['Brace', 'Immobiliser at first', 'Hinged brace with a slight varus mould; a custom brace for the first year'],
        ['Back to sport', '7 months isolated; 9 combined, if cleared', 'Not before 1 year after a multiligament reconstruction']
      ], 'Source: AANA Knee ch. 32 and 33.'),
      facts(
        ['Avoid anything that stresses the graft early: external rotation and varus gapping for 6 weeks (lateral corner).', 'AANA Knee ch. 32.'],
        ['Varus stress X-rays at 6 months show whether the graft has stretched.', 'AANA Knee ch. 32.'],
        ['Lateral corner: failure or residual laxity in about 5%; one infection in 64 operations in the cited report; peroneal nerve injury is rare but serious.', 'AANA Knee ch. 32.'],
        ['Medial corner: saphenous nerve injury, persisting laxity, stiffness. Chemical clot prevention in all multiligament patients.', 'AANA Knee ch. 33.']
      ),
      pearl('Two checks before the operation: long-leg film for alignment, and a clear plan for the order of fixation.')
    ] },
{ id: 'aana-steps', title: 'The operation, step by step (AANA)', refs: ['aana-knee-book'], blocks: [
      p('Anatomic Reconstruction of the Posterolateral Corner of the Knee. Steps from AANA Knee ch. 32 (Courtesy: AANA Advanced Arthroscopic Surgical Techniques, The Knee, Ryu and Angelo eds, SLACK 2015).'),
      how([ 'After the patient is brought into the operating room, general, epidural, or spinal anesthesia may be used in accordance with surgeon and patient preference.', 'Prior to beginning the surgery, a thorough examination under anesthesia should be conducted, including the posterolateral drawer test, varus stress test at 0 and 30 degrees, external rotation recurvatum test, reverse pivot shift test, dial test, Lachman test, posterior drawer test, and assessment for other ligamentous injuries (Video). Upon confirmation of injury by physical examination, the patient may be prepped for surgery. The patient should be positioned supine with the surgical leg hanging from the lowered foot of the operating table. A tourniquet is placed on the proximal thigh. At this point, a time-out is performed to confirm patient identity, injury, and sidedness, and prophylactic antibiotics are given.' ],[ 'The fibular head, Gerdy’s tubercle, tibial tubercle, lateral epicondyle, and predicted path of the common peroneal nerve should be marked with a marking pen prior to the incision.', 'The superficial incision is a standard hockey stick incision beginning along the posterior midportion of the distal iliotibial band and extending distally across the knee to the anterior compartment (Video).28 The incision should cross the knee at the level of Gerdy’s tubercle. The incision is carried down through the subcutaneous tissue to the level of the iliotibial band. Next, meticulous dissection should occur posteriorly to identify the short and long heads of the biceps femoris. A common peroneal nerve neurolysis is critical to preserving neurologic function of the extremity, and neurolysis is necessary to gain access to the posteromedial fibular head and to prevent a postoperative foot drop due to postoperative swelling causing nerve compression (Figure 32-6). The common' ]),
      p('CPN, common pero-'),
      how([ 'Blunt dissection between the planes of the long head of the gastrocnemius and soleus is conducted to better expose the fibular head (Video).', 'Through this interval, the posteromedial aspect of the fibular head (where the popliteofibular ligament inserts) and the musculotendinous junction of popliteus muscle can be readily identified. Next, an incision through the anterior arm of the long head of the biceps femoris proximal to the fibular head is created and extended through the biceps bursa. Through this incision, the midsubstance of the FCL is identified, as well as its attachment to the fibular head. A traction stitch is placed in the distal midsubstance of the FCL to assist with identification of the proximal femoral attachment later in the surgery. The fibular attachment of the FCL is now subperiosteally dissected off of the fibular head. A saddle should be identified on the posteromedial aspect of the fibular head, which denotes the insertion of the popliteofibular ligament on the posteromedial aspect of the fibular head.' ],[ 'With necessary identification and exposure conducted, the fibular head tunnel may now be drilled.', 'The proper path of the tunnel should begin directly at the attachment of the FCL and continue through to the posteromedial downslope of the fibular styloid. Using a cruciate-aiming device, a guide pin is carefully directed along this path. A retractor should be inserted posterior and medial to the fibular head to prevent intrusion of the guide pin into the posterior neurovascular structures while drilling. After confirmation of proper guide pin placement, a 7-mm reamer is used to ream the fibular head tunnel. Finally, a passing suture is placed through the fibular tunnel to facilitate future graft passage.' ],[ 'The next portion of the procedure is aimed at reaming the tibial tunnel.', 'Meticulous dissection of the distal attachment of the superficial layer of the iliotibial band is conducted to identify Gerdy’s tubercle. Immediately distal and medial to Gerdy’s tubercle is a small flat area. This area is also adjacent to the lateral aspect of the tibial tubercle. Sharp dissection is carried to bone in this area, and a rongeur is used to free the area of soft tissue. The anterior aperture of the tibial tunnel will emerge through this site. After the anterior site is prepared, attention is again directed toward the posterior aspect of the tibia. Through the interval between the gastroc-soleus complex, the Figure 32-7. Intraoperative image of a left knee demonstrating the relationship between guide pins placed at the femoral attachments of the popliteus tendon and FCL. It is essential to confirm the correct positioning of the popliteus tendon and FCL guide pins at 18.5 mm apart. CPN, common peroneal nerve; FCL, fibular collateral ligament; PLT, popliteus tendon. musculotendinous junction of the popliteus tendon is identified. At this level, approximately 1 cm medial and 1 cm proximal to the fibular tunnel, the tibial tunnel should exit. An obturator from the arthroscopy set may be placed through the fibular tunnel to assist in identifying the posterior tibial site. An ACL-aiming device is used to direct a guide pin from the flat area on the anterior tibia to the site at the musculotendinous junction of the popliteus on the posterior tibia. A retractor should be used to protect the neurovascular structures of the posterior knee from overpenetration of the guide pin. After confirmation of proper placement, the tibial tunnel may be reamed using a 9-mm diameter reamer.' ],[ 'Attention is now directed toward the femoral attachments of the PLC.', 'Using traction on the suture placed in the FCL, the femoral attachment of the FCL may be palpated and identified. The superficial fibers of the iliotibial band are split in line with their fibers just anterior to the attachment of the FCL so that posterior traction on the fibers provides optimal exposure. The popliteus tendon inserts 18.5 mm anterior to the femoral FCL attachment.13 Direct palpation of the anterior aspect of the popliteus tendon attachment in the anterior fifth and proximal half of the popliteal sulcus is performed, and a vertical incision through the lateral capsule of the knee is conducted to visually confirm the femoral popliteus tendon attachment. If this attachment is not readily identifiable, one can follow the direction of the fibular shaft across the knee when the knee is in 70 degrees of flexion. At this angle, the FCL courses parallel to the popliteus tendon. By traveling approximately 2 cm anterior to the FCL attachment, the popliteus tendon insertion is located. The proper location of the popliteus tendon is on the anterior fifth of the popliteal hiatus, which is 18.5 mm anterior to the FCL attachment (Figure 32-7).13' ],[ 'After both femoral attachment sites are identified, these tunnels may be reamed.', 'First, a guide pin is passed through the FCL attachment anteromedially across the knee through the medial thigh. Care should be taken to direct the pin anteriorly so that the intercondylar notch, saphenous nerve, and any potential cruciate ligament femoral tunnels are avoided. A second guide pin is placed parallel to the FCL guide pin beginning at the anterior insertion of the popliteal tendon attachment.' ],[ 'After both guide pins have been passed, a critical step occurs in the procedure.', 'The distance between guide pins is measured and should be 18.5 mm apart. Any significant variation from this distance may indicate nonanatomic positioning or misidentification of femoral attachments. Once this is confirmed, the femoral tunnels may be reamed. A 9-mm reamer should be used to' ],[ 'Although the surgeon is performing the intra-articular portion of the surgery, an assistant should prepare the PLC reconstruction grafts.', 'The authors prefer to use a split Achilles tendon graft. The calcaneal portion is split down the middle, and 2 additional 9-by-25-mm bone plugs are harvested from the calcaneal bone graft for use in the femoral tunnels (Figure 32-8). The distal aspects of the Achilles tendon are tubularized for graft passing. Although the graft should be easily passable through a 7-mm tunnel, the initial 70-mm length of the FCL graft and 60 mm of the popliteus graft should remain thicker to best restore the strength of these ligaments and tendons, with only the portions passing through bone being slightly trimmed at the time of passing. Passing sutures are placed in the soft tissue end and bone plugs of the graft.' ],[ 'Once the graft is prepared, it may be passed in a femoral-to-tibial direction.', 'Similar to an endoscopic ACL passage, the femoral ends of the graft are placed into the femoral tunnels, and passing sutures from the bone plugs are placed in the looped passing sutures. The bone plug sutures are pulled through, and tension is placed on the graft. A tight fit of the graft and bone plugs is confirmed, and the bone plugs are secured with screw fixation. In this technique, a 7-by-20-mm cannulated titanium screw is fitted to a handheld drill chuck, with approximately 3 cm of guide pin protruding past the screw. The guide pin is positioned at the margin between the bone plug and tunnel edge so that the screw is placed optimally between the bone plug and tunnel wall. After the screw is tightly fixed, secure purchase of the graft is verified with a firm lateral tug.' ],[ 'After femoral fixation, the popliteus tendon graft is passed distally along the popliteal hiatus and exits the knee in the interval between the lateral gastrocnemius and the soleus.', 'The FCL graft is passed distally, medial (deep) to the superficial iliotibial band and lateral aponeurosis of the long head of the biceps femoris. The FCL graft is then passed through the fibular head tunnel and may be assisted with a suture or suture passer. If any further graft trimming is necessary to facilitate passage, this should occur now. If a PCL reconstruction is needed, the tibial graft fixation should occur prior to fibular or tibial fixation of the PLC grafts and should occur now.' ],[ 'To secure the FCL graft in the fibular tunnel, tension is applied to the graft end by pulling proximally, and a valgus force is applied to the knee in 20 degrees of knee flexion, with the knee in neutral rotation.', 'The graft is fixed with a 7-mm bioabsorbable screw. Following fixation, a physical examination should be performed to ensure correction of varus instability. The remaining graft ends, which reconstruct the popliteus tendon and the popliteofibular ligament, are passed from posterior to anterior through the tibia. Each graft must be cycled to ensure no residual laxity is present and proper tension is being applied. In addition, the posterior entry site of the grafts is palpated to confirm that there is no bunching of the grafts. With the knee flexed to 60 degrees in neutral rotation and sufficient tension being applied to the grafts individually, the grafts are fixed in the tibial tunnel with a 9-mm bioabsorbable screw. A thorough examination under anesthesia, including the posterolateral drawer and dial test, occurs to make certain that posterolateral instability has been corrected. A backup staple can be placed over the tibial graft for maximal fixation in patients with osteopenic bone. Now that the PLC has been corrected, fixation of an ACL graft to the tibia can occur, and any other procedures can be finished.' ],[ 'Subcutaneous tissues are repaired with absorbable sutures, and a running absorbable suture is used to close the skin.', 'Loose skin taping is a secondary measure to ensure adequate strength of closure. Prior to the termination of anesthesia, the patient’s incisions are sterilely dressed, and the knee is placed in a knee immobilizer. This minimizes the chance of stress on the reconstruction while the patient awakens.' ]),
      p('Chapter 33. Steps from AANA Knee ch. 33 (Courtesy: AANA Advanced Arthroscopic Surgical Techniques, The Knee, Ryu and Angelo eds, SLACK 2015).'),
      how([ 'The authors’ technique for medial-sided reconstruction includes allograft reconstruction of the MCL1 using 3 anatomic insertion points: femoral, proximal tibial (12 mm from the joint line), and distal tibial (60 mm from the joint line) points.9 This is combined with repair or imbrication of any other injured structures, including the POL/PMC, semimembranosus, medial head of the gastrocnemius, and meniscotibial ligaments.', 'An Achilles tendon allograft with a 9-by-20-mm calcaneal bone plug is used for the MCL reconstruction.' ],[ 'Exposure to the medial side of the knee is dependent upon the pathology needing treatment and the presence of other concomitant procedures.', 'Isolated MCL reconstruction can be accomplished through 2 small incisions over the femoral and tibial MCL insertions, tunneling the graft between the two, deep to the sartorial expansion (Figure 33-2).1 Cases with concomitant medial-sided pathology may require a full open approach to the medial knee with full-thickness skin flaps so that all pathology can be identified and treated (Figure 33-3). This incision can be combined with those needed to treat other concomitant knee pathology, such as cruciate ligament insufficiency, chondral/meniscal injuries, and malalignment.' ],[ 'Distal exposure is obtained first.', 'Dissection is carried down to the sartorial expansion, which is incised in line with and at the proximal border of the pes tendons. The expansion and the tendons are reflected distally to expose the underlying distal MCL tibial insertion, which is approximately 6 cm distal to the joint line.9 This insertion is marked for later identification.' ],[ 'Proximal exposure is obtained next.', 'Dissection is carried down to the crural fascia, at which point the femoral insertion of the superficial MCL is identified using fluoroscopic guidance (Figure 33-4).10,11 This insertion is, on average, 3.2 mm proximal and 4.8 mm posterior to the Anatomic Reconstruction of the Posteromedial Corner and Medial Collateral Ligament 465' ]),
      p('MCL reconstruction using a 1-incision'),
      how([ 'Disrupted or attenuated tissues are then repaired or imbricated, with the exception of the posteromedial capsule, which is imbricated after MCL reconstruction is complete.', 'Singleor doubleloaded threaded suture anchors are used for repair/imbrication. Meniscotibial ligament anchors are placed in the proximal tibia, just distal to the articular margin, and sutures are placed in a mattress configuration to repair the ligament and reduce the meniscus. Medial head of the gastrocnemius anchors are placed on the posteromedial distal femur, and semimembranosus anchors are placed on the posteromedial aspect of the tibial plateau.' ],[ 'Once any injured posteromedial knee structures have been repaired or imbricated, attention is turned to MCL reconstruction.', 'A longitudinal split is made in the crural fascia at the posterior border of the native MCL. This is taken down to the bone, dividing the crural fascia and joint capsule. The posterior flap created by this split contains the PMC and the POL. This tissue is commonly attenuated or redundant due to valgus instability and will later be imbricated and repaired.' ],[ 'Next, 2.4-mm guide pins are inserted at the femoral and distal tibial MCL insertions.', 'Isometry between the 2 points is examined by looping Mersilene tape between the 2 guide pins and cycling the knee in flexion and extension (Figure 33-5). The femoral insertion can be adjusted to achieve optimal isometry.' ],[ 'Next, a 9-by-25-mm socket is reamed over the femoral guide pin, and a bicortical 3.2-mm drill hole is made at the site of the distal tibial insertion.', 'Then, 2 suture anchors are placed on the proximal medial tibia 12 mm distal to the joint line along the proposed course of the reconstructed MCL. These sutures are set aside to later restore the proximal MCL tibial attachment.' ],[ 'At this point, femoral fixation is obtained by inserting the calcaneal bone plug into the femoral socket and fixing with a 7-by-20-mm interference screw.', 'Two suture anchors are placed on the posterior margin of the medial femoral condyle, just distal and anterior to the gastrocnemius tubercle at the femoral insertion of the POL/PMC.9 Mattress sutures are passed into the attenuated capsular tissue in preparation for capsular imbrication, which will be performed after final graft fixation.' ],[ 'The graft is then tunneled distally beneath the sartorial expansion to the distal tibial insertion using a large straight hemostat.', 'A 2-cm longitudinal split is made in the graft at the level of the distal MCL tibial insertion, and a #2 nonabsorbable suture is used to place a locking whip stitch up and down the graft, 2 to 3 cm proximal to this point. The graft is tensioned by pulling on the whip stitches with the knee held in varus at 20 degrees of flexion and is fixed at the distal tibial attachment site with a bicortical 4.5-mm screw and 18-mm spiked ligament washer (Figure 33-6). Anatomic Reconstruction of the Posteromedial Corner and Medial Collateral Ligament 467' ])
    ] }
  ]
});

/* ------------------------------------------------------------------ K30 */
export const scopyMultiligament = pack({
  id: 'scopy-multiligament-guide', title: 'The Multiligament Knee', place: 'scopyKneeLigament', updated: '2026-12-23',
  summary: 'Knee dislocation first: vessels and nerves, reduction, timing and staging, order of reconstruction, external hinge, and what can go wrong',
  aliases: ['multiligament knee', 'knee dislocation', 'bicruciate', 'ACL PCL', 'popliteal artery', 'ankle brachial index', 'ABI', 'staged reconstruction', 'external hinge', 'Compass hinge', 'repair vs reconstruction', 'timing of ligament surgery', 'dislocated knee', 'vascular injury knee', 'peroneal nerve injury knee dislocation', 'belt and suspenders'],
  badges: ['AANA Knee ch. 34', 'Atlas ch. 5', 'AANA Knee ch. 29–33'],
  basis: 'AANA Knee ch. 34 (Stannard, Nuelle) · Atlas ch. 5 (Vermesan, Ramadani) · AANA Knee ch. 29–33',
  tagline: 'Treat the leg first: check the artery and nerves. Then plan the order of the ligaments, because the same plan must work for the corners, the PCL and the ACL.',
  stats: [
    ['Under 0.9', 'Ankle-brachial index that needs an artery scan', 'danger', 'AANA Knee ch. 34: investigate with arterial ultrasound or CT angiography.'],
    ['Up to 25%', 'of dislocated knees have a tibial or peroneal nerve injury', 'warn', 'AANA Knee ch. 34.'],
    ['4.8% and 28%', 'Readmission within 90 days and unplanned repeat surgery, at most', 'info', 'AANA Knee ch. 34, from the cited report.']
  ],
  look: [
    ['Pulses in both feet. Ankle-brachial index if pulses, colour or warmth differ.', 'AANA Knee ch. 34: normal pulses alone do not rule out an artery injury (Atlas ch. 5).'],
    ['A full ligament exam: Lachman, posterior drawer, varus and valgus at 20–30°, dial test, anteromedial drawer.', 'AANA Knee ch. 34.']
  ],
  act: [
    ['Reduce a dislocation at once. Immobilise, check pulses and X-ray.', 'Atlas ch. 5.'],
    ['An abnormal vascular exam or bad skin: treat that first. Fix fractures first.', 'AANA Knee ch. 34.'],
    ['Plan the order of the surgery on paper, using MRI and stress X-rays.', 'AANA Knee ch. 34.']
  ],
  flags: [
    ['An irreducible, open or ischaemic knee needs surgery now.', 'Atlas ch. 5.'],
    ['Do not make long incisions on a badly swollen knee.', 'AANA Knee ch. 34: the wound can break down.'],
    ['Fluid in the leg can cause compartment syndrome.', 'AANA Knee ch. 31 and 34.']
  ],
  numbers: ['Multiligament means 2 or more of 4 ligament complexes (ACL, PCL, medial, lateral) (AANA Knee ch. 34).', 'A posterior dislocation is the most common (70%) and has the most vessel injuries (Atlas ch. 5).', 'Staged approach: PMC, PLC and PCL first, the ACL about 6 weeks later (AANA Knee ch. 34).'],
  key: [
    ['Reconstruct, do not repair, when 3 or 4 ligaments are torn, especially the corners.', 'AANA Knee ch. 34: studies favour reconstruction.'],
    ['Plan sockets and tunnels so they do not cross each other.', 'AANA Knee ch. 34: suspensory fixation and bone sockets save bone.'],
    ['Tension all the grafts together at the end, starting with the PCL.', 'AANA Knee ch. 34.']
  ],
  glance: [
    cards('First 24 hours', ['AlertTriangle', 'Artery', 'Pulses, ABI, scan if under 0.9', 'danger'], ['Activity', 'Nerve', 'Peroneal and tibial; up to 25%', 'warn'], ['Lock', 'Reduce and splint', 'X-ray; fix fractures; protect skin', 'op']),
    sequence('Surgery plan', 'Arthroscopy first, short and low fluid', 'PCL and femoral tunnels', 'Medial corner', 'Lateral corner', 'Tension all together, PCL first; ACL last or staged'),
    dodont(['Check the vessels twice', 'Plan sockets that do not cross'], ['Trust a pulse alone', 'Do everything in a swollen knee'])
  ],
  mistakes: [
    ['Relying on a normal pulse', 'A normal pulse, capillary refill or Doppler does not rule out an artery injury.', 'Measure the ankle-brachial index. Under 0.9: arterial ultrasound or CT angiography.'],
    ['Reconstructing the cruciates and leaving the corners', 'The cruciate grafts fail early.', 'Treat the corners that are lax. Tension everything together.'],
    ['One long operation in a swollen knee', 'Longer surgery raises infection and wound problems, and fluid can leak into the leg.', 'Consider two stages: corners and PCL first, the ACL about 6 weeks later.']
  ],
  from: 'Stannard JP, Nuelle CW, AANA Knee ch. 34; Vermesan D, Ramadani F, Atlas ch. 5; Fanelli GC, AANA Knee ch. 29; Johannsen AM et al, ch. 32; Blackman AJ et al, ch. 33.',
  refs: ['aana-knee-ch34', 'atlas-knee-ch5', 'aana-knee-ch29', 'aana-knee-ch32', 'aana-knee-ch33'],
  verify: [
    'Timing is not agreed. Ch. 34 prefers early surgery (under 4 weeks) for stability and less stiffness; ch. 31 says within 2 weeks for a PLC combined with a PCL injury; Atlas ch. 5 says between the 2nd and 3rd week, and otherwise waiting 3–6 weeks for MRI and clinical review. We show all three.',
    'Atlas ch. 5 says the MCL heals in 4–6 weeks in a stiff brace and the cruciate surgery can wait until then; ch. 33 uses an MCL cut-off based on a stress X-ray.',
    'Staged versus single-stage is the authors’ opinion. We found no trial in the books we opened.',
    'The external hinge in ch. 34 is a named product. We say "external hinge".',
    'Vascular injury after knee dislocation is a larger topic than these chapters cover (for example, who needs a CT angiogram). We use ch. 34 and Atlas ch. 5 only.'
  ],
  parts: [
    { id: 'first', title: 'First: the leg, then the ligaments', blocks: [
      quickFig('scopy-pcl-a5_2', 'MRI of a multiligament injury. Sagittal views: ACL torn at the femur (a) and PCL at the tibia (b). Coronal views: complete MCL tear with bone bruising (c, d).', AT5('5.2', '134')),
      facts(
        ['A knee that went out and came back may still count as a dislocation, if 3 or more ligaments are torn.', 'Atlas ch. 5.'],
        ['Posterior dislocations are most common (70%), then anterior (25%) and rotatory (5%). Posterior ones carry the most vessel injury.', 'Atlas ch. 5.'],
        ['Reduce at once with traction. X-ray, then a long-leg splint or traction.', 'Atlas ch. 5.'],
        ['Normal pulses, capillary refill and Doppler signal do not rule out a vessel injury.', 'Atlas ch. 5.'],
        ['Ankle-brachial index under 0.9: arterial ultrasound or CT angiography. A vascular repair comes before any ligament surgery.', 'AANA Knee ch. 34.'],
        ['Tibial or peroneal nerve injury is seen in up to 25% of dislocated knees.', 'AANA Knee ch. 34.'],
        ['Stress X-rays (varus, valgus, posterior) and a good MRI map the injury.', 'AANA Knee ch. 34.']
      ),
      fig('scopy-pcl-a5_5', 'Arthroscopic view before and after single-bundle ACL reconstruction in an obese adult, 6 months after a knee dislocation treated without surgery for the PCL and MCL.', AT5('5.5', '138'))
    ] },
    { id: 'plan', title: 'Timing and the order of surgery', blocks: [
      table('Timing: what the sources say', ['Source', 'Advice'], [
        ['AANA Knee ch. 34', 'Early (under 4 weeks) if skin and swelling allow. The authors’ own plan: PMC, PLC and PCL early, the ACL about 6 weeks later.'],
        ['AANA Knee ch. 31', 'PCL with a posterolateral injury: reconstruct within 2 weeks, before scar hides the anatomy.'],
        ['Atlas ch. 5', 'Wait 3–6 weeks for MRI and exam, unless the knee is irreducible, open or ischaemic. ACL + PCL + PLC: surgery between the 2nd and 3rd week.']
      ], 'Source: AANA Knee ch. 31, 34; Atlas ch. 5.'),
      facts(
        ['Three reasons to stage: long surgery raises infection risk; some stiffness will need a manipulation; and different rehab can suit different grafts.', 'AANA Knee ch. 34.'],
        ['Repair when the native tissue is clearly present, and add reconstruction on top ("belt and suspenders"). When tissue is bloody and undefined, reconstruct.', 'AANA Knee ch. 34.'],
        ['Allograft is common in the multiligament knee, to protect uninjured tissue. Autograft is also used.', 'AANA Knee ch. 34.'],
        ['The senior author’s choices: a modified loop graft for the medial corner, a modified two-tailed graft for the lateral corner, a double-bundle tibial inlay for the PCL, and a single-bundle quadrupled tendon with suspensory fixation for the ACL.', 'AANA Knee ch. 34.'],
        ['Use suspensory fixation and bone sockets so sockets do not cross. For corner work, flex the knee to keep the nerves and vessels away.', 'AANA Knee ch. 34.'],
        ['Do the arthroscopy first and keep it short, then open the corners. Fluid can leak through a torn capsule into the leg, so feel the thigh and leg pressure during the case.', 'AANA Knee ch. 34 and 31.']
      ),
      link('/topic/scopy-pcl-guide', 'PCL techniques'),
      link('/topic/scopy-corners-surgery-guide', 'Corner reconstruction'),
      link('/topic/scopy-acl-decide-guide', 'ACL surgery')
    ] },
    { id: 'after', title: 'After surgery and what goes wrong', blocks: [
      facts(
        ['Early motion: a continuous passive motion machine at 0–60° from day 1. Weight in a brace locked in extension, straight away.', 'AANA Knee ch. 34.'],
        ['An external hinge is locked in full extension and maximum tolerable flexion for 1 hour a day. At 6 weeks it comes off and the ACL is completed.', 'AANA Knee ch. 34.'],
        ['Complications: missed corner injuries leading to failure, wound breakdown, infection, saphenous nerve, tibial nerve and popliteal vessel injury, peroneal nerve injury (lateral corner), stiffness, laxity, pain.', 'AANA Knee ch. 34.'],
        ['Chemical clot prevention in every multiligament patient.', 'AANA Knee ch. 33.'],
        ['Back to sport not sooner than a year.', 'AANA Knee ch. 33.']
      ),
      pearl('Most failures start in the plan: a missed corner, a wrong order, or crossing sockets. Plan twice, drill once.')
    ] },
{ id: 'aana-steps', title: 'The operation, step by step (AANA)', refs: ['aana-knee-book'], blocks: [
      p('Treatment of Multiligament Knee Injuries. Steps from AANA Knee ch. 34 (Courtesy: AANA Advanced Arthroscopic Surgical Techniques, The Knee, Ryu and Angelo eds, SLACK 2015).'),
      how([ 'For a multiligament knee reconstruction, the senior author prefers a modified loop technique for the PMC; a modified 2-tailed technique for the PLC; a double-bundle tibial inlay technique for the PCL; and a single-bundle, quadrupled tendon, suspensory fixation technique for the ACL.25-28 The step-by-step details of each procedure have been described elsewhere and are not' ]),
      p('Knee Hinge.'),
      how([ 'Application of the Compass Knee Hinge is relatively straightforward, but there are some critical steps required to ensure the Compass Knee Hinge functions appropriately.', 'First, in the setting of a multiligament knee reconstruction including the PMC and/or the PLC that will also be combined with Compass Knee Hinge placement, it is necessary to place a centering wire for positioning of the Compass Knee Hinge and the femoral Schanz pins first prior to PMC or PLC reconstruction. The centering wire for the Compass Knee Hinge is placed through the isometric point in the femur where the reconstructions of the corners would also be placed (Figure 34-2). Positioning the wire frequently takes a number of passes to obtain the perfect position, so placing the wire after performing the PLC or PMC reconstructions is impossible and would damage the reconstructions. For this reason, application of the hinge must be completed in 2 phases.' ],[ 'The first step in the application requires finding the isometric point on the femur using fluoroscopy.', 'To accomplish this, a perfect lateral view of the knee is obtained, with the isometric point at the intersection of a line drawn along the anterior aspect of the posterior femoral cortex with Blumensaat’s line.29 A long, threaded 2.5-mm wire is then drilled through the cortex at this point, with the wire appearing as a single dot on the lateral fluoroscopic view (Figure 34-3). Fluoroscopy should be used throughout to ensure exact placement of the wire. When the wire is well seated and in line, it is then drilled across the femur, parallel to the joint line. This' ]),
      p('Knee Hinge, with the foot'),
      how([ 'After the appropriate reconstructions have been completed, the Compass Knee Hinge is then remounted on the femoral pins through the same holes as before.', 'Three-, 4-, or 5-hole Rancho Cubes are then placed on the distal aspect of the tibial ring in lateral, anterior, and anteromedial locations on the tibia, and the tibial pins are placed in a similar fashion as the femoral pins (Figure 34-5). Centering sleeves are placed over all the pins, and the femoral and tibial sleeves are all tightened to complete the application. The knee is then flexed to 90 degrees to ensure that there is no skin tension at the pin entry sites. If tension is present, the incisions may be extended to release the tension. The knee is then taken through a final ROM to ensure all pins and bolts are properly positioned and tightened and the ROM is adequate (Figure 34-6).' ])
    ] }
  ]
});
