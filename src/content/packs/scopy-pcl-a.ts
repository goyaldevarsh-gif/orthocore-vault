import { AANA_KNEE_FIG, ATLAS_KNEE_FIG, RANDELLI_FIG } from '../courtesy';
import { cards, dodont, facts, fig, link, pack, pearl, quickFig, sequence, table, warn } from './kit';

const A29 = (f: string, pg: string) => AANA_KNEE_FIG(29, 'Fanelli GC', f, pg);
const A30 = (f: string, pg: string) => AANA_KNEE_FIG(30, 'Jacobson N, Sikka R, Dunlay R, Boyd J', f, pg);
const R26 = (f: string, pg: string) => RANDELLI_FIG(26, 'Dean CS, LaPrade RF, Engebretsen L', f, pg);
const R27 = (f: string, pg: string) => RANDELLI_FIG(27, 'Denti M, Randelli PS, Mangini L, Cucchi D', f, pg);
const AT5 = (f: string, pg: string) => ATLAS_KNEE_FIG(5, 'Vermesan D, Ramadani F', f, pg);

export const scopyPcl = pack({
  id: 'scopy-pcl-guide', title: 'PCL Injury: Treat or Reconstruct, and How', place: 'scopyKneeLigament', updated: '2026-12-23',
  summary: 'Grading the posterior drawer, who is treated without surgery, who needs reconstruction, the three techniques (transtibial, inlay, all-inside), single or double bundle, rehabilitation and complications',
  aliases: ['PCL', 'posterior cruciate ligament', 'PCL reconstruction', 'PCL tear', 'posterior drawer', 'killer turn', 'tibial inlay', 'transtibial PCL', 'all-inside PCL', 'PCL double bundle', 'posterior sag', 'quadriceps active test', 'dashboard injury', 'PCL grade', 'PCL stress x-ray', 'PCL brace', 'PCL rehab'],
  badges: ['AANA Knee ch. 29, 30, 31', 'DeLee & Drez ch. 99', 'Atlas ch. 5', 'Randelli, Basic to Advanced ch. 26, 27'],
  basis: 'AANA Knee ch. 29 (Fanelli), ch. 30 (Jacobson et al), ch. 31 (Crow et al) · DeLee & Drez ch. 99 (Petrigliano et al) · Atlas ch. 5 (Vermesan, Ramadani) · Randelli et al (eds), Arthroscopy: Basic to Advanced (ESSKA, 2016) ch. 26 (Dean, LaPrade, Engebretsen) and ch. 27 (Denti et al)',
  tagline: 'The PCL stops the shin sliding backwards. Isolated grade I and II tears are treated without surgery. Reconstruct grade III with symptoms, and any PCL that is part of a multiligament injury.',
  stats: [
    ['90% / 99%', 'Posterior drawer: sensitivity and specificity', 'ok', 'DeLee & Drez ch. 99 and AANA Knee ch. 31. It is the best clinical test for the PCL.'],
    ['> 10 mm', 'Posterior drawer shift is grade III', 'warn', 'DeLee & Drez ch. 99: 0–5 mm grade I, 6–10 mm grade II, over 10 mm grade III.'],
    ['20.1%', 'Complication rate of PCL reconstruction in one US board database', 'danger', 'AANA Knee ch. 31: the highest of the arthroscopic procedures reviewed (2003–2009). Infection was the commonest.']
  ],
  look: [
    ['Posterior drawer at 90°, after first lifting the sagged shin forward.', 'DeLee & Drez ch. 99: the shin sags back in a PCL tear, so you must reduce it before you push.'],
    ['Always check the corners (varus, dial test) and the other ligaments.', 'AANA Knee ch. 29: missed corner laxity is a leading reason for failure.']
  ],
  act: [
    ['Grade I or II, isolated: physical therapy and quadriceps strengthening, no surgery.', 'DeLee & Drez ch. 99 and AANA Knee ch. 31.'],
    ['Grade III with symptoms after failed non-operative care, or any multiligament injury: reconstruct.', 'AANA Knee ch. 30 and 31.'],
    ['A bony avulsion from the tibia: fix it early.', 'DeLee & Drez ch. 99: early repair gives better results than late reconstruction.']
  ],
  flags: [
    ['A varus knee with chronic laxity may need an osteotomy first.', 'DeLee & Drez ch. 99: it lowers the load on the lateral structures.'],
    ['The artery and nerves lie just behind the capsule.', 'AANA Knee ch. 29, 30, 31: the most feared complication.'],
    ['Fluid can leak into the leg and cause compartment syndrome.', 'AANA Knee ch. 31: feel the thigh and leg during the case.']
  ],
  numbers: ['Stress X-ray: 8 mm of shift means a complete PCL tear. Over 12 mm means the corner is also torn (AANA Knee ch. 30).', 'Return to sport: 6 to 12 months, and the sources disagree (see Rehabilitation).', 'Isolated PCL tears are uncommon: 96.5% of PCL injuries in one acute-hemarthrosis series were part of a multiligament injury (DeLee & Drez ch. 99).'],
  key: [
    ['Reconstruction restores some laxity control but never makes the knee like new.', 'Atlas ch. 5: patients must know it cannot remove all the posterior laxity.'],
    ['Single or double bundle: no proven winner.', 'DeLee & Drez ch. 99 and Atlas ch. 5: strong clinical evidence is lacking.'],
    ['Treat the corners before or with the PCL.', 'AANA Knee ch. 29 and Atlas ch. 5: untreated corners make the graft fail.']
  ],
  glance: [
    cards('Who needs what', ['Activity', 'Isolated, grade I or II', 'No surgery: brace, strengthen', 'ok'], ['Scissors', 'Isolated, grade III', 'Operate if symptoms stay after rehab', 'warn'], ['Layers', 'Part of a multiligament injury', 'Reconstruct, with the corners', 'op']),
    sequence('PCL decision', 'Examine: drawer, sag, quadriceps test, corners', 'Stress X-ray and MRI', 'Isolated grade I or II: rehab', 'Grade III or combined: plan reconstruction', 'Fix alignment and corners first or with it'),
    dodont(['Lift the sagged shin before the drawer', 'Check the corners and alignment'], ['Treat a grade III as a grade I', 'Ignore the popliteal vessels'])
  ],
  mistakes: [
    ['Pushing the drawer on a sagged shin', 'The shin is already pushed backwards, so the test reads wrong and the step-off is missed.', 'First reduce the sag by pulling the tibia forward, then measure.'],
    ['Reconstructing the PCL and ignoring the corners', 'The graft stretches because the corner stays lax.', 'Examine the dial test, varus and valgus, and treat what is lax.'],
    ['Overstating what the operation gives', 'Posterior laxity is not fully removed and no technique has proved better.', 'Say so before surgery and aim for stability and function.']
  ],
  from: 'Fanelli GC, AANA Knee ch. 29; Jacobson N et al, ch. 30; Crow A et al, ch. 31; Petrigliano FA et al, DeLee & Drez ch. 99; Vermesan D, Ramadani F, Atlas ch. 5.',
  refs: ['aana-knee-ch29', 'aana-knee-ch30', 'aana-knee-ch31', 'delee-4e-ch99', 'atlas-knee-ch5', 'randelli-2016-ch26', 'randelli-2016-ch27'],
  verify: [
    'Grade II isolated tears: AANA, DeLee and Atlas treat grade I and II without surgery. Randelli ch. 27 splits grade II by the end point at the step-off: firm end (IIA) is treated without surgery, soft end (IIB) and grade III go to reconstruction. AANA first, Randelli beside it.',
    'Stress X-ray numbers: AANA ch. 30 gives 8 mm for a complete tear and over 12 mm for a combined corner injury. Randelli ch. 26 gives under 8 mm partial, 8 to 12 mm complete, over 12 mm combined. These agree. Randelli adds the techniques and the varus and valgus cut-offs, quoted from LaPrade and others. We did not open those papers.',
    'Immobilisation after a conservative grade I or II: DeLee says 4 weeks in extension, Randelli 4 to 6 weeks. The acute-chronic cut-off in Randelli is 3 weeks.',
    'Grade I is 0–5 mm in DeLee ch. 99, ch. 30 and Atlas ch. 5. Ch. 31 says "5 mm" for grade I, and Atlas gives 5–10 mm for grade II, so 5 mm sits in both. We use 0–5, 6–10 and over 10 mm from DeLee.',
    'Femoral tunnels: Fanelli (ch. 29) drills at 90–110° of flexion; Atlas ch. 5 says 130° for the anterolateral and 110° for the posteromedial. We show both.',
    'Return to sport: ch. 29 says 9–12 months; ch. 31 says 6–9 months; ch. 30 says about 6 months for non-contact and 8 months for contact sport; DeLee says about 9 months. No trial compares these. We show them in a table.',
    'Double bundle: ch. 29 (Fanelli) lists severe hyperextension and revision as indications for it, while DeLee and Atlas find no proven advantage. The authors’ results use their own allografts and devices.',
    'The transtibial versus inlay evidence is mostly from cadavers (DeLee ch. 99). Clinical studies found no difference in laxity or scores. We did not open those studies.',
    'The chapters describe the authors’ own instruments. We use plain device names and leave brands out.'
  ],
  parts: [
    { id: 'decide', title: 'Who is treated how', blocks: [
      quickFig('scopy-pcl-29_4', 'The femoral tunnels seen from the monitor. A: a single tunnel in the anterolateral bundle area. B: two tunnels for a double-bundle reconstruction.', A29('29-4', '410')),
      facts(
        ['The PCL has two bundles. The anterolateral is larger and tight in flexion. The posteromedial is tight in extension. It inserts on the central back of the tibia 1.0–1.5 cm below the joint line.', 'AANA Knee ch. 31; DeLee & Drez ch. 99.'],
        ['Typical injury: a blow to the front of the bent knee (dashboard) or a fall on the knee with the foot pointing down. A fall with the foot up (dorsiflexed) spares the PCL.', 'DeLee & Drez ch. 99.'],
        ['No "pop" and the athlete can often keep playing. Later the patient has back-of-knee pain, trouble on stairs and kneeling.', 'DeLee & Drez ch. 99.'],
        ['PCL tears are 5–37% of ligament injuries, 3% in a general population. Most come with other ligament injuries.', 'Atlas ch. 5; DeLee & Drez ch. 99.'],
        ['Isolated grade I and II tears, acute or chronic: no surgery. Four weeks in extension, then quadriceps strengthening, avoid hamstring work for 3 months.', 'DeLee & Drez ch. 99 (algorithm).'],
        ['Chronic isolated grade III with pain or instability after proper rehab: reconstruct, and check alignment first.', 'DeLee & Drez ch. 99; AANA Knee ch. 31.'],
        ['Acute isolated grade III is argued both ways. Fanelli calls it controversial. DeLee says some surgeons reconstruct and some do not.', 'AANA Knee ch. 29; DeLee & Drez ch. 99.']
      ),
      fig('scopy-pcl-a5_3', 'Stress X-rays of both knees in a man with a positive posterior drawer: the shin slides back on the right (R).', AT5('5.3', '136')),
      link('/topic/scopy-ligament-exam-guide', 'How to do the posterior drawer, sag and dial tests'),
      link('/topic/scopy-mri-ligament-guide', 'PCL on MRI')
    ], more: [
      table('How the sources grade the posterior drawer', ['Grade', 'Posterior shift'], [
        ['I', '0 to 5 mm; the step-off is kept'],
        ['II', '6 to 10 mm; the plateau is flush with the condyle'],
        ['III', 'Over 10 mm; the plateau goes behind the condyle. May also mean a corner injury.']
      ], 'Source: DeLee & Drez ch. 99; AANA Knee ch. 30 and 31.')
    ] },
    { id: 'tech', title: 'The three ways to reconstruct', blocks: [
      table('Technique at a glance', ['Technique', 'Idea', 'Strength', 'Watch for'], [
        ['Transtibial tunnel', 'Tunnel through the tibia, graft bends at the back', 'Most used, all arthroscopic', 'The sharp "killer turn"; vessels behind'],
        ['Tibial inlay', 'Bone block set into a trough on the back of the tibia', 'No sharp turn', 'Prone position, open back approach'],
        ['All-inside', 'Sockets, not tunnels, graft held by buttons', 'Smaller incisions, view from the back portal', 'Needs the posteromedial portal; evidence is short-term']
      ], 'Source: AANA Knee ch. 29–31; DeLee & Drez ch. 99.'),
      facts(
        ['Killer turn: the graft turns sharply at the back edge of the tibial tunnel. This is blamed for thinning and failure.', 'AANA Knee ch. 31; DeLee & Drez ch. 99.'],
        ['In a cadaver test, 10 of 31 transtibial grafts failed at the turn before 2000 cycles. All 31 inlay grafts survived. In patients, studies found no difference in scores or laxity.', 'DeLee & Drez ch. 99 (Markolf and others).'],
        ['Transtibial (Fanelli): make a small incision at the back of the tibia and protect the nerves and vessels with a finger. The guide sits at the lower outer part of the footprint so the graft turns two smooth 45° angles.', 'AANA Knee ch. 29.'],
        ['Femoral tunnel inside-out through a low outer portal, with at least a 5 mm bridge between two tunnels in a double bundle.', 'AANA Knee ch. 29.'],
        ['Tension the graft with the knee fully extended, so the tibia is pushed forward and the step-off is restored. Cycle the knee. Fix the tibial side at 70–90° of flexion.', 'AANA Knee ch. 29.'],
        ['Inlay: lie prone, make a curved incision, work between the gastrocnemius and semimembranosus, set the bone block in a trough. Tension at 90° with a forward push on the shin.', 'AANA Knee ch. 31; DeLee & Drez ch. 99.'],
        ['All-inside: view the footprint through the back portal. Palpate the two bumps on the back of the tibia and put the guide between them. A retrograde cutter makes a socket at least 20 mm deep. Tension at 90° and hold the foot so gravity does not pull the shin back.', 'AANA Knee ch. 30.']
      ),
      fig('scopy-pcl-30_3', 'The PCL footprint cleared of remaining tissue (A) and checked with an instrument (B), seen from the back portal.', A30('30-3', '421')),
      fig('scopy-pcl-30_45', 'The tibial guide on the back of the tibia, between the two bumps, and the marking hook that sets the angle for the tibial socket.', A30('30-4 and 30-5', '422')),
      fig('scopy-pcl-30_8', 'The cutter in the centre of the PCL footprint before drilling (A, B).', A30('30-8', '425')),
      fig('scopy-pcl-30_10cd', 'The femoral footprint, with the socket guide in place (C) and the button seated on the femur (D).', A30('30-10', '426'))
    ], more: [
      fig('scopy-pcl-30_14', 'Tensioning the graft at 90° of flexion (A–D). The foot is supported so that gravity does not pull the shin back.', A30('30-14', '429')),
      fig('scopy-pcl-29_7', 'The finished reconstruction seen from the monitor: single bundle (A) and double bundle (B).', A29('29-7', '412')),
      warn('Put the safety incision in before you drill the tibia. The finger on the back of the tibia is how you know the guide wire is where you think it is.')
    ] },
    { id: 'choice', title: 'One bundle or two, and the graft', blocks: [
      facts(
        ['Double bundle copies the anatomy more closely in the lab. Some cadaver studies show it lowers rotation and laxity; others show no benefit, or too much constraint at 30°.', 'DeLee & Drez ch. 99; AANA Knee ch. 30.'],
        ['In patients, single and double bundle gave similar scores in several studies. DeLee: evidence is lacking for routine double bundle.', 'DeLee & Drez ch. 99; Atlas ch. 5.'],
        ['Fanelli prefers an Achilles allograft for a single bundle, and Achilles plus tibialis anterior for a double bundle. He reserves double bundle for severe hyperextension and revisions.', 'AANA Knee ch. 29.'],
        ['All-inside reports used a folded soft tissue graft. Lysholm scores in the studies listed were 81 to 94. Results are short- to mid-term.', 'AANA Knee ch. 30 (table 30-1).'],
        ['Other grafts: patellar tendon (bone-to-bone healing), hamstring, quadriceps tendon (weakens the PCL’s helper), and allografts such as Achilles and tibialis tendons.', 'DeLee & Drez ch. 99.'],
        ['Chronic PCL and corner laxity with a varus knee: first correct the alignment. A medial opening wedge also raises the tibial slope, which pulls the resting shin forward. A closing wedge on the outside may lower the slope and is not suited.', 'DeLee & Drez ch. 99.']
      ),
      pearl('Ask what the extra bundle changes for this patient. For many, a well-placed single bundle with the corners treated is enough.')
    ] },
    { id: 'esske', title: 'Stress X-rays and the ESSKA view', blocks: [
      quickFig('scopy-rand26_6', 'Single-leg kneeling posterior stress X-rays of the same patient. (a) The left leg: no measured translation. (b) The right leg: a clear side-to-side difference. The shift is measured from the posterior tibial cortex line, 15 cm below the joint, to the back of Blumensaat’s line.', R26('26.6', '315')),
      table('Posterior stress X-ray: how, and what the numbers mean', ['Item', 'What the chapter says'], [
        ['Kneeling method', 'Knee kneels on a bench at 90°, supported only to the tibial tubercle, so the femoral condyle and patella are free. Cheaper and quicker than the Telos device.'],
        ['Telos method', 'Side-lying, knee at 90°, a 150 N backward force on the front of the tibia 10 cm below the joint line.'],
        ['Other methods', 'Active hamstring contraction, or gravity with hip and knee at 90°.'],
        ['Under 8 mm', 'Partial PCL tear.'],
        ['8 to 12 mm', 'Complete PCL tear.'],
        ['Over 12 mm', 'Complete PCL tear with a combined injury, most often the posterolateral corner.']
      ], 'Source: Randelli ch. 26 (Dean, LaPrade, Engebretsen). AANA Knee ch. 30 gives the same 8 mm and 12 mm lines.'),
      fig('scopy-rand26_7', 'Varus stress X-rays: a lateral gap of 12.2 mm on the right knee against 16.6 mm on the left, a side-to-side difference of 4.4 mm, which suggests a grade III posterolateral corner injury.', R26('26.7', '316')),
      facts(
        ['Varus stress: gapping over 2.7 mm more than the other side means a complete FCL tear. Over 4 mm means a grade III posterolateral corner injury. About 7.8 mm means a grade III corner plus PCL and ACL tears.', 'Randelli ch. 26, quoting LaPrade.'],
        ['Valgus stress at 20°: medial gapping over 3.2 mm more than the other side means a grade III MCL injury.', 'Randelli ch. 26, quoting LaPrade.'],
        ['MRI: sensitivity 100% and specificity 97 to 100% for acute tears. A normal PCL is a continuous low-signal band, up to 6 mm thick in the front-to-back direction on sagittal T2.', 'Randelli ch. 26.'],
        ['Ultrasound from behind: a torn PCL is thicker than 10 mm and patchy. It can only see the back part. It needs more validation.', 'Randelli ch. 26.'],
        ['Posterior stress X-rays were better than the posterior drawer and arthrometer in one study (Hewett).', 'Randelli ch. 26.']
      ),
      fig('scopy-rand26_8', 'MRI of PCL tears. (a) Sagittal T2: a complete tear at the femoral attachment. (b) Sagittal T1: a partial mid-substance tear.', R26('26.8', '317')),
      fig('scopy-rand26_5', 'Lateral X-ray with a tibial avulsion of the PCL (arrow).', R26('26.5', '314')),
      fig('scopy-rand27_1', 'ESSKA algorithm for acute PCL tears. Isolated grade I and IIA: 4 to 6 weeks in extension, then physical therapy. Grade IIB and III: surgical reconstruction. Combined injuries: reconstruct the PCL with the ACL or the posterolateral corner as needed.', R27('27.1', '326')),
      table('Who says what', ['Question', 'AANA first', 'Randelli ch. 27'], [
        ['Isolated grade II', 'No surgery (DeLee ch. 99, AANA ch. 31).', 'Firm end (IIA): no surgery. Soft end (IIB): surgery.'],
        ['Isolated grade III', 'Operate if symptoms stay after proper rehab (ch. 30, 31); acute grade III argued both ways (ch. 29).', 'Surgery for grade IIB and III, acute or chronic with symptoms and laxity over 8 mm.'],
        ['Timing', 'Atlas ch. 5: repair a combined injury in the 2nd to 3rd week. AANA ch. 31: within 2 weeks. AANA ch. 34: early means under 4 weeks (see the multiligament page).', 'Cut-off between acute and chronic: 3 weeks. Better results when done within 2 to 3 weeks, unless swelling or a vessel or compartment problem dictates otherwise.'],
        ['Alignment', 'Check varus first (DeLee).', 'Correct malalignment with osteotomy, in the same sitting or staged. A biplanar osteotomy also raises the posterior slope.']
      ], 'Sources as named. The sources agree in direction.')
    ] },
    { id: 'rehab', title: 'Rehabilitation and complications', blocks: [
      table('What the chapters advise', ['Source', 'First weeks', 'Return'], [
        ['Fanelli, transtibial (ch. 29)', 'Full extension and no weight for 3–5 weeks; motion from week 3–5; closed-chain work from week 12', 'Sport and heavy work after 9–12 months'],
        ['Inlay (ch. 31)', 'Brace locked in extension 2 weeks; half weight 4–6 weeks; motion 0–90° only prone; no hamstring strengthening until 3 months', 'Jog at 10–12 weeks; no running for 4–6 months; sport at 6–9 months'],
        ['All-inside (ch. 30)', 'Physio at once for swelling and motion; quadriceps work at 6–8 weeks', 'Non-contact about 6 months; contact about 8 months, if over 80% of the other leg'],
        ['DeLee (ch. 99)', 'Protect the graft, avoid hamstring pull, limit motion, build up weight', 'About 9 months; no consensus']
      ], 'Source: AANA Knee ch. 29–31; DeLee & Drez ch. 99.'),
      facts(
        ['The aim of all protocols: quadriceps strength and motion while avoiding the shin sliding backwards.', 'DeLee & Drez ch. 99.'],
        ['Open-chain hamstring work pushes the shin back and is avoided early. Both open- and closed-chain work are used later.', 'DeLee & Drez ch. 99.'],
        ['Complications: nerve or vessel injury, cartilage damage by tunnels, stiffness, laxity returning, infection, thrombosis, compartment syndrome, fracture, avascular necrosis.', 'AANA Knee ch. 29, 31.'],
        ['Stiffness early: manipulation or release. Late laxity has several causes.', 'AANA Knee ch. 31.']
      ),
      link('/topic/scopy-multiligament-guide', 'When the PCL is part of a multiligament injury')
    ] }
  ]
});
