import { AANA_KNEE_FIG, ATLAS_KNEE_FIG } from '../courtesy';
import { cards, dodont, facts, fig, link, pack, pearl, quickFig, sequence, table, warn } from './kit';

const A32 = (f: string, pg: string) => AANA_KNEE_FIG(32, 'Johannsen AM, James EW, LaPrade RF', f, pg);
const A33 = (f: string, pg: string) => AANA_KNEE_FIG(33, 'Blackman AJ, Sousa PL, Levy BA', f, pg);
const AT5 = (f: string, pg: string) => ATLAS_KNEE_FIG(5, 'Vermesan D, Ramadani F', f, pg);

/* ------------------------------------------------------------------ K29 */
export const scopyCornersSurgery = pack({
  id: 'scopy-corners-surgery-guide', title: 'Posterolateral and Medial Corner Surgery', place: 'scopyKneeLigament', updated: '2026-12-23',
  summary: 'When to treat the outer corner (PLC) and the inner corner (MCL and posteromedial), repair or reconstruct, the traps (varus knee, nerve, order of fixation) and rehabilitation',
  aliases: ['PLC reconstruction', 'posterolateral corner', 'FCL', 'popliteus', 'popliteofibular ligament', 'LaPrade', 'MCL reconstruction', 'posteromedial corner', 'POL', 'Stener lesion of the knee', 'valgus stress x-ray', 'varus stress x-ray', 'dial test', 'reverse pivot shift', 'peroneal nerve neurolysis', 'genu varus osteotomy', 'anteromedial rotatory instability'],
  badges: ['AANA Knee ch. 32, 33', 'Atlas ch. 5', 'DeLee & Drez ch. 99', 'Kim ch. 15'],
  basis: 'AANA Knee ch. 32 (Johannsen, James, LaPrade) and ch. 33 (Blackman, Sousa, Levy) · Atlas ch. 5 · DeLee & Drez ch. 99',
  tagline: 'Grade I and II corner injuries heal in a brace. A complete (grade III) corner injury is reconstructed, and the corner must be fixed with the cruciates or they stretch.',
  stats: [
    ['70%', 'of outer corner injuries are missed in the first days', 'danger', 'AANA Knee ch. 32: up to 70% missed acutely, which delays treatment.'],
    ['28%', 'higher failure for repair than for reconstruction of the outer corner', 'warn', 'AANA Knee ch. 32 (Stannard and others).'],
    ['9.8 vs 3.1 mm', 'Valgus gap at 20° with MCL and POL cut, against MCL alone', 'info', 'AANA Knee ch. 33, from a cutting study.']
  ],
  look: [
    ['Outer corner: varus stress at 0° and 30°, dial test at 30° and 90°, reverse pivot, recurvatum, posterolateral drawer.', 'AANA Knee ch. 32: no single test is enough, use them together.'],
    ['Inner corner: valgus stress at 0° and 30° and the anteromedial drawer. Stress X-rays help.', 'AANA Knee ch. 33.']
  ],
  act: [
    ['Complete outer corner injury: reconstruct. Repair only if done in the first 1–2 weeks and the tissue is good.', 'AANA Knee ch. 32: scar forms by about 3 weeks.'],
    ['Varus alignment: correct it first, then recheck the laxity.', 'AANA Knee ch. 32: without correction the graft fails.'],
    ['Find and free the peroneal nerve before the graft work.', 'AANA Knee ch. 32.']
  ],
  flags: [
    ['A medial injury can give a false-positive dial test.', 'AANA Knee ch. 32.'],
    ['The inner corner reconstruction is not for a child with open growth plates.', 'AANA Knee ch. 33: the femoral physis is at risk.'],
    ['Order of fixing grafts matters in a combined case.', 'AANA Knee ch. 32: ACL last, PCL tibia after the corner grafts are anchored on the femur.']
  ],
  numbers: ['Varus opening more than 1 cm at 30° suggests a grade III outer corner injury (AANA Knee ch. 32).', 'Valgus opening over 10° in full extension means the cruciates are probably torn too (AANA Knee ch. 33).', 'Return: 7 months for an isolated outer corner, 9 for a combined case (AANA Knee ch. 32).'],
  key: [
    ['Outer corner: FCL, popliteus tendon and popliteofibular ligament are the three main parts.', 'AANA Knee ch. 32 and Atlas ch. 5: the popliteus is called the "fifth ligament" of the knee.'],
    ['Inner corner: superficial MCL, posterior oblique ligament (POL) and the deep MCL.', 'Atlas ch. 5.'],
    ['In a combined injury, treat both corners with the cruciates.', 'AANA Knee ch. 29 and 34: a lax corner threatens the cruciate grafts.']
  ],
  glance: [
    cards('The two corners', ['Anchor', 'Outer (PLC)', 'FCL, popliteus tendon, popliteofibular ligament', 'op'], ['Link', 'Inner (MCL, POL)', 'Superficial MCL, posterior oblique, deep MCL', 'info']),
    sequence('Outer corner plan', 'Long-leg film: varus?', 'Exam under anaesthesia', 'Peroneal nerve freed', 'Anatomic graft (FCL, popliteus, popliteofibular)', 'Order the fixation with the cruciates'),
    dodont(['Check alignment first', 'Free the peroneal nerve'], ['Repair after 3 weeks', 'Fix the ACL graft before the corner'])
  ],
  mistakes: [
    ['Missing the corner', 'Up to seven in ten outer corner injuries are missed early, and the cruciate graft then stretches.', 'Examine the corners on every multiligament or cruciate knee.'],
    ['Reconstructing into a varus knee', 'The graft is overloaded and fails, and the osteotomy alone fixed the laxity in 38%.', 'Get long-leg films. If varus, osteotomy first, then recheck.'],
    ['Repairing late', 'After about 3 weeks scar makes repair poor, and repair failed 28% more than reconstruction.', 'Reconstruct anatomically unless repair is clearly possible in the first 1–2 weeks.']
  ],
  from: 'Johannsen AM, James EW, LaPrade RF, AANA Knee ch. 32; Blackman AJ, Sousa PL, Levy BA, ch. 33; Vermesan D, Ramadani F, Atlas ch. 5; Petrigliano FA et al, DeLee & Drez ch. 99.',
  refs: ['aana-knee-ch32', 'aana-knee-ch33', 'atlas-knee-ch5', 'delee-4e-ch99', 'kim-2021-ch15'],
  verify: [
    'Kim ch. 15 gives the dial-test sign as more than 10° side-to-side, more outward turn at 30° only for an isolated corner injury, and at both angles for a corner plus PCL. AANA ch. 32 says some authors operate on 15°, and ch. 34 says 10 to 15°. Close, with different edges. AANA first.',
    'Kim ch. 15 treats grade 1 and moderate grade 2 as conservative (Noyes found residual mild laxity after grade 2) and grade 3 as surgical. The author’s own preferred operation is the single fibular sling, not the full anatomic one in AANA ch. 32. Kim says whether a one-sling or a two-sling method is enough is debated.',
    'Dial test: ch. 32 says some authors operate on a 15° difference between legs; ch. 34 says a 10–15° difference at 30° means an isolated outer corner injury and a difference at 90° means a combined PCL injury; DeLee ch. 99 calls over 10° abnormal. We show all.',
    'The 3 mm valgus cut-off for inner corner reconstruction is the authors’ rule. They state that it has not been validated clinically.',
    'Atlas ch. 5 (LaPrade) uses two grafts (16 cm for the superficial MCL and 12 cm for the POL); ch. 33 uses one Achilles allograft with a bone block for the MCL and repairs the other structures. Both are shown.',
    'Atlas ch. 5 says repair of a combined injury should be done between the 2nd and 3rd week; ch. 31 says within 2 weeks. Ch. 34 says early is under 4 weeks. We show these in the multiligament page.',
    'Results (IKDC 29 to 82; varus gap 6.2 to 0.1 mm) are one series reported in Atlas ch. 5. No registry data were found in the books we opened.'
  ],
  parts: [
    { id: 'plc', title: 'Outer corner (PLC)', blocks: [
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
      table('Outer corner exam', ['Test', 'What a positive result suggests'], [
        ['Varus stress at 0°', 'Severe outer ligament injury'],
        ['Varus stress at 30°, over 1 cm', 'Grade III outer corner injury'],
        ['Dial test at 30° only', 'Isolated outer corner (10–15° more than the other side)'],
        ['Dial test at 30° and 90°', 'Outer corner plus PCL'],
        ['External rotation recurvatum', 'Severe injury, often with the ACL'],
        ['Reverse pivot shift', 'Outer corner; varies between normal knees, compare sides']
      ], 'Source: AANA Knee ch. 32 and 34; DeLee & Drez ch. 99.')
    ] },
    { id: 'kim-plc', title: 'Outer corner: the Kim view', blocks: [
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
    { id: 'mcl', title: 'Inner corner (MCL and posteromedial)', blocks: [
      fig('scopy-pcl-33_1', 'Fluoroscopy of a right knee under valgus stress: the inner joint space opens widely, a combined MCL and posteromedial corner injury.', A33('33-1', '463')),
      facts(
        ['Most MCL injuries are isolated and heal in a brace. Reconstruction is for the multiligament knee and for chronic valgus or anteromedial rotatory instability.', 'AANA Knee ch. 33.'],
        ['Isolated indications: symptoms despite proper bracing, an MCL trapped in the joint, or a Stener lesion of the knee (the pes anserine tendons caught under the torn distal MCL).', 'AANA Knee ch. 33.'],
        ['Valgus gap at 30°: 3–5 mm is 1+, 6–10 mm is 2+, over 10 mm is 3+. Opening at both 0° and 30° means the POL is also hurt.', 'AANA Knee ch. 33.'],
        ['Cutting study: MCL alone gave 3.1 mm extra opening at 20°. MCL plus POL gave 9.8 mm.', 'AANA Knee ch. 33.'],
        ['In a multiligament knee, decide on the inner corner after the cruciates are done, because the cruciates also hold the knee against valgus. The authors use more than 3 mm as the cut-off. They note this has not been validated.', 'AANA Knee ch. 33.'],
        ['Acute irreparable midsubstance tears are sometimes reconstructed, but the authors treat them in a brace first.', 'AANA Knee ch. 33.'],
        ['Atlas ch. 5 (LaPrade): grafts of 16 cm (superficial MCL) and 12 cm (POL). The POL is fixed at full extension and the MCL at 20°. Valgus gap fell from 6.2 to 1.3 mm.', 'Atlas ch. 5.']
      ),
      fig('scopy-pcl-33_4', 'Finding the femoral origin of the MCL on a fluoroscopy view: 8.6 mm anterior and 11 mm distal to the guide lines.', A33('33-4', '464'))
    ], more: [
      warn('Both corners often need an anatomic, not a "tighten it up", approach: the graft sits at the true attachment points, and the other structures (POL, capsule, semimembranosus, medial gastrocnemius, meniscotibial ligament) are repaired.')
    ] },
    { id: 'after', title: 'After surgery', blocks: [
      table('Rehabilitation', ['', 'Outer corner (ch. 32)', 'Inner corner (ch. 33)'], [
        ['Weight', 'None for 6 weeks', 'Toe-touch with the brace locked, 6 weeks'],
        ['Motion', '0–90° from the start, passive, 4 times a day', 'From week 1, full motion and normal gait by 12 weeks'],
        ['Brace', 'Immobiliser at first', 'Hinged brace with a slight varus mould; a custom brace for the first year'],
        ['Back to sport', '7 months isolated; 9 combined, if cleared', 'Not before 1 year after a multiligament reconstruction']
      ], 'Source: AANA Knee ch. 32 and 33.'),
      facts(
        ['Avoid anything that stresses the graft early: external rotation and varus gapping for 6 weeks (outer corner).', 'AANA Knee ch. 32.'],
        ['Varus stress X-rays at 6 months show whether the graft has stretched.', 'AANA Knee ch. 32.'],
        ['Outer corner: failure or residual laxity in about 5%; one infection in 64 operations in the cited report; peroneal nerve injury is rare but serious.', 'AANA Knee ch. 32.'],
        ['Inner corner: saphenous nerve injury, persisting laxity, stiffness. Chemical clot prevention in all multiligament patients.', 'AANA Knee ch. 33.']
      ),
      pearl('Two checks before the operation: long-leg film for alignment, and a clear plan for the order of fixation.')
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
    sequence('Surgery plan', 'Arthroscopy first, short and low fluid', 'PCL and femoral tunnels', 'Inner corner', 'Outer corner', 'Tension all together, PCL first; ACL last or staged'),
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
        ['The senior author’s choices: a modified loop graft for the inner corner, a modified two-tailed graft for the outer corner, a double-bundle tibial inlay for the PCL, and a single-bundle quadrupled tendon with suspensory fixation for the ACL.', 'AANA Knee ch. 34.'],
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
        ['Complications: missed corner injuries leading to failure, wound breakdown, infection, saphenous nerve, tibial nerve and popliteal vessel injury, peroneal nerve injury (outer corner), stiffness, laxity, pain.', 'AANA Knee ch. 34.'],
        ['Chemical clot prevention in every multiligament patient.', 'AANA Knee ch. 33.'],
        ['Back to sport not sooner than a year.', 'AANA Knee ch. 33.']
      ),
      pearl('Most failures start in the plan: a missed corner, a wrong order, or crossing sockets. Plan twice, drill once.')
    ] }
  ]
});
