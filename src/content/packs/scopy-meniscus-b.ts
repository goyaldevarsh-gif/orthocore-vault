import { AANA_KNEE_FIG, KIM_FIG } from '../courtesy';
import { cards, dodont, facts, fig, how, link, p, pack, pearl, quickFig, sequence, table, warn } from './kit';

const A8 = (f: string, pg: string) => AANA_KNEE_FIG(8, 'Weller AL, Harner CD', f, pg);
const A9 = (f: string, pg: string) => AANA_KNEE_FIG(9, 'Carter T', f, pg);
const FAM = (n: string) => `Courtesy: Familiari FM, Palco M, Russo R, Moatshe G, Simonetta R. Arthroscopic repair of posterior root tears of the lateral meniscus with all-suture anchor. Arthrosc Tech 2022;11(5):e781–e787, Fig. ${n} (CC BY 4.0).`;
const K17 = (f: string, pg: string) => KIM_FIG(17, 'Ahn JH, Lee SH', f, pg);
const K21 = (f: string, pg: string) => KIM_FIG(21, 'Bin S-I', f, pg);
const K22 = (f: string, pg: string) => KIM_FIG(22, 'Lee DW, Lee JI, Kim JG', f, pg);
const K20 = (f: string, pg: string) => KIM_FIG(20, 'Chung KS', f, pg);
const K18 = (f: string, pg: string) => KIM_FIG(18, 'Seil R, Mouton C', f, pg);
const RAMP_TAN = (n: string) => `Courtesy: Taneja AK, Miranda FC, Rosemberg LA, Santos DCB. Meniscal ramp lesions: an illustrated review. Insights Imaging 2021;12, Fig. ${n} (CC BY 4.0).`;

/* ------------------------------------------------------------------ K17 */
export const scopyMeniscusRoot = pack({
  id: 'scopy-meniscus-root-guide', title: 'Meniscal Root Tears', place: 'scopyKneeMeniscus', updated: '2026-12-23',
  summary: 'Medial and lateral posterior root tears: how to suspect them, the LaPrade and Forkel types, transtibial pull-out and anchor repair step by step, with images, and the different rehabilitation plans',
  aliases: ['meniscal root tear', 'medial meniscus posterior root', 'lateral meniscus posterior root', 'root avulsion', 'transtibial pull-out', 'ghost sign', 'meniscal extrusion', 'LaPrade classification', 'Forkel Petersen', 'Krych', 'centralization stitch', 'root repair', 'reverse notchplasty', 'Gillquist view', 'all-suture anchor root'],
  badges: ['AANA Knee ch. 8', 'Familiari 2022', 'Mameri 2023', 'ESSKA 2019', 'Kim 2021 ch. 19–20'],
  basis: 'AANA Knee ch. 8 (Weller, Harner) · Familiari et al, Arthrosc Tech 2022 (CC BY) · Mameri et al, Arthrosc Tech 2023 (text only) · ESSKA 2019 meniscus consensus · Kim (ed), Knee Arthroscopy 2021, ch. 19 and 20',
  tagline: 'A root tear removes the hoop. The meniscus then pushes out like a torn tyre. Think of it when pain is deep in the posterior knee, and repair the root back to bone.',
  stats: [
    ['87%', 'Clinical failure of unrepaired medial root tears, and about 1 in 3 need a knee replacement within 5 years', 'danger', 'Mameri 2023 (text only).'],
    ['> 3 mm', 'Extrusion that suggests a root tear on MRI', 'warn', 'AANA Knee ch. 8 and Mameri 2023 (extrusion 3 mm or more).'],
    ['120 N / 50 N / 360 N', 'Anchor repair / transtibial repair / native root, load to failure', 'info', 'Familiari 2022.'],
    ['4 months', 'Return to full activity after medial root repair', 'ok', 'AANA Knee ch. 8.']
  ],
  look: [
    ['Deep posteromedial pain in deep flexion, often with no clear injury.', 'AANA Knee ch. 8. Mameri 2023: over 70% cannot recall an injury and under 15% have mechanical symptoms.'],
    ['MRI: ghost sign, a vertical or radial linear defect, extrusion of more than 3 mm.', 'AANA Knee ch. 8.']
  ],
  act: [
    ['Check the root on every scope. Use the Gillquist view and a probe through a posteromedial portal.', 'AANA Knee ch. 8.'],
    ['Repair if the cartilage is good and the tissue is repairable. Avoid it at Kellgren-Lawrence grade 3 or more.', 'AANA Knee ch. 8 lists grade 3 or more, poor tissue and irreducible tears as contraindications.'],
    ['Needle the MCL, make a bleeding bone bed, and fix the root back to its footprint.', 'AANA Knee ch. 8; Mameri 2023.']
  ],
  flags: [
    ['A root tear is a silent injury and is missed on routine scopes.', 'Mameri 2023: “silent epidemic”. ESSKA 2019 also advises repair.'],
    ['Do not repair a knee with advanced arthritis.', 'AANA Knee ch. 8; ESSKA 2019: results are worse with more osteoarthritis.'],
    ['Rehab differs between sources, so follow your surgeon’s plan.', 'AANA Knee ch. 8, Mameri 2023 and Familiari 2022 give different weight-bearing times.']
  ],
  numbers: ['Medial root footprint: about 9.6 mm behind and 0.8 mm outside the medial tibial eminence apex (Mameri 2023).', 'Tunnel angle: 55°, or 65° with other cruciate surgery (Mameri 2023).', 'Root tears are 10–21% of meniscal tears (Familiari 2022).'],
  key: [
    ['Repair medial root tears (grade C) and posterolateral root tears.', 'ESSKA 2019: lateral root repair is advised especially when the meniscofemoral ligament is absent or injured. The Lysholm and IKDC scores did not differ.'],
    ['Two simple stitches hold better than one.', 'AANA Knee ch. 8: two loop stitches were better. Mameri 2023 also uses two simple stitches.'],
    ['In an ACL knee, repair the lateral root before you tension the graft.', 'AANA Knee ch. 8 and Familiari 2022.']
  ],
  glance: [
    cards('Medial or lateral', ['Anchor', 'Medial root', 'Transtibial pull-out, tied over a button or screw', 'op'], ['Anchor', 'Lateral root', 'Anchor or transtibial; do it before the ACL graft is tensioned', 'op'], ['Ban', 'Avoid', 'Advanced arthritis, poor tissue', 'danger']),
    sequence('Medial root repair', 'Find it: Gillquist view and probe', 'Needle the MCL', 'Make a bleeding bone bed', 'Pass two stitches', 'Drill tunnel to the footprint', 'Tie at 30° flexion'),
    dodont(['Check the root every time', 'Make a bleeding footprint'], ['Repair a knee with grade 3 arthritis', 'Forget the MCL needling'])
  ],
  mistakes: [
    ['Missing the root on the scope', 'It is a silent injury, and a standard anterior view hides it.', 'View the posterior knee and probe the root on every case.'],
    ['Operating on a knee that is already arthritic', 'Results are worse with more osteoarthritis, and grade 3 or more is a contraindication.', 'Check the cartilage on the scope and the X-ray first.'],
    ['Copying one rehab plan for every root', 'Our sources give different weight-bearing times for medial and lateral repairs.', 'Follow the surgeon’s plan for the technique used. The rehab table shows the differences.']
  ],
  from: 'AANA Knee ch. 8 (Weller, Harner); Familiari F et al, Arthrosc Tech 2022 (CC BY); Mameri ES et al, Arthrosc Tech 2023 (text only); Kopf S et al, ESSKA 2019.',
  refs: ['aana-knee-ch8', 'familiari-root-2022', 'mameri-root-2023', 'esska-meniscus-2019', 'delee-4e-ch96', 'kim-2021-ch19', 'kim-2021-ch20', 'kim-2021-ch31'],
  verify: [
    'Rehabilitation differs: AANA ch. 8 (medial): brace locked at 20°, non-weight-bearing, full weight over 8 weeks, motion 0–90°. Mameri 2023: non-weight-bearing 6 weeks, motion up to 90° for 2 weeks, running at 12 weeks. Familiari 2022 (lateral): non-weight-bearing 4 weeks, motion 0–90° for 2 weeks, no deep squats beyond 70° for 4 months. We show all three and do not choose.',
    'The Mameri paper is NC-ND, so we use its text and link to its video. We reproduce no figure from it.',
    'About 32% of medial root repairs showed lax healing in the Mameri text. We did not trace the primary study.',
    'ESSKA 2019 gives medial root repair grade C. This is a weak recommendation.',
    'Kim ch. 20 gives different MRI healing rates for the same tunnel-versus-anchor study in its text (50% and 52% complete) and in its Table 1 (65% and 85%). We quote neither, only the extrusion change, which agrees.',
    'Kim ch. 19 and 20 place the root footprint “just medial” and “just lateral” to the PCL in different sentences, so we say only “next to the PCL and behind the medial eminence”.',
    'The Kim root results are from case series and small comparisons (levels III and IV).'
  ],
  parts: [
    { id: 'suspect', title: 'Suspect it, and classify it', blocks: [
      quickFig('scopy-k-8_2', 'The Gillquist view of a medial root tear, with a probe through the posteromedial portal.', A8('8-2', '106')),
      facts(
        ['Pain deep in the posterior knee in deep flexion points to the posteromedial root.', 'AANA Knee ch. 8.'],
        ['MRI signs: ghost sign, vertical linear defect, radial linear defect and extrusion over 3 mm.', 'AANA Knee ch. 8.'],
        ['MRI sensitivity and specificity are over 80%, and the negative predictive value is 98%.', 'Mameri 2023 (text only).'],
        ['Root tears are 10–21% of meniscal tears. The posterolateral root is torn in 8–10% of ACL tears.', 'Familiari 2022.']
      ),
      table('LaPrade types, medial root', ['Type', 'What it is'], [
        ['I', 'Partial and stable'],
        ['II', 'Complete radial tear near the root attachment. This is the most common. Subtypes: under 3 mm, 3 to under 6 mm, 6–9 mm from the attachment centre.'],
        ['III', 'Complete tear with a bucket handle'],
        ['IV', 'Oblique tear running into the attachment'],
        ['V', 'Bony avulsion']
      ], 'Source: Mameri 2023 (text only), after LaPrade.'),
      table('Forkel and Petersen, lateral root', ['Type', 'What it is'], [
        ['1', 'Root avulsion, meniscofemoral ligament intact'],
        ['2', 'Radial tear of the posterior horn, meniscofemoral ligament intact'],
        ['3', 'Complete posterior horn injury, meniscofemoral ligament torn']
      ], 'Source: Familiari 2022.'),
      link('/topic/scopy-mri-meniscus-guide', 'Root tears on MRI')
    ] },
    { id: 'medial', title: 'Medial root: transtibial pull-out', blocks: [
      fig('scopy-k-8_1', 'Incisions marked for medial root repair.', A8('8-1', '105')),
      fig('scopy-k-8_3', 'A suture shuttle pierces the medial root.', A8('8-3', '107')),
      fig('scopy-k-8_4', 'A loop stitch through the medial root.', A8('8-4', '108')),
      fig('scopy-k-8_5', 'A suture passer brings the suture ends through the tibial tunnel.', A8('8-5', '108')),
      fig('scopy-k-8_6', 'The sutures are tensioned and the meniscus is reduced.', A8('8-6', '109')),
      facts(
        ['Make the posteromedial portal about 1 cm above the joint line and 5 mm behind the medial femoral condyle.', 'AANA Knee ch. 8.'],
        ['A reverse notchplasty of 3–5 mm makes room if the notch is tight.', 'AANA Knee ch. 8.'],
        ['Freshen the footprint with a rasp or shaver until it bleeds.', 'AANA Knee ch. 8.'],
        ['Pass two loop stitches with a shuttle device. Two stitches are better than one.', 'AANA Knee ch. 8.'],
        ['Drill through an anterolateral-flare tibial incision. Tie over a 4.5-mm screw and washer with the knee at 30° flexion.', 'AANA Knee ch. 8.'],
        ['The footprint lies about 9.6 mm behind and 0.8 mm outside the medial eminence apex. Drill at 55° (65° with cruciate surgery), and a second tunnel 5 mm in front.', 'Mameri 2023.'],
        ['Always needle the MCL. Add a centralization stitch if extrusion is more than 3 mm.', 'Mameri 2023.']
      ),
      link('/videos', 'Video: medial root repair, ten pearls', 'Mameri 2023, free to watch')
    ] },
    { id: 'lateral', title: 'Lateral root: anchor or tunnel', blocks: [
      fig('scopy-k-8_7', 'The lateral root insertion rasped to a bleeding bone bed.', A8('8-7', '110')),
      fig('scopy-k-8_8', 'An ACL tip drill guide at the lateral root insertion.', A8('8-8', '110')),
      fig('scopy-k-8_9', 'A lateral root avulsion repaired with two loop stitches, ends through the tibial tunnel.', A8('8-9', '111')),
      fig('scopy-lroot-1', 'Room set-up with the monitor and the knee position for the anchor technique.', FAM('1')),
      fig('scopy-lroot-2', 'The torn lateral root (red arrow) and its attachment (white arrow) after burr debridement.', FAM('2')),
      fig('scopy-lroot-3', 'A high accessory anteromedial portal found with a needle, knee hyperflexed. (A) outside the joint, (B) inside.', FAM('3')),
      fig('scopy-lroot-4', 'A curved guide placed at the footprint.', FAM('4')),
      fig('scopy-lroot-5', 'An all-suture anchor placed through its guide.', FAM('5')),
      fig('scopy-lroot-6', 'The suture caught in the passer in the figure-4 position with varus.', FAM('6')),
      fig('scopy-lroot-7', 'The suture tightened (A) and cut (B).', FAM('7')),
      facts(
        ['Repair the lateral root after you harvest the ACL graft and before you tension it.', 'AANA Knee ch. 8.'],
        ['The anchor repair uses a high accessory anteromedial portal and a hyperflexed knee. Repair the root before the ACL graft is fixed.', 'Familiari 2022.'],
        ['Do not use the anchor repair when cartilage is Outerbridge grade 3–4.', 'Familiari 2022.']
      ),
      link('/videos', 'Video: lateral root repair with an all-suture anchor', 'Familiari 2022, free to watch')
    ], more: [
      table('Rehabilitation in the sources', ['Source', 'Weight-bearing and motion'], [
        ['AANA Knee ch. 8 (medial)', 'Brace locked at 20°, non-weight-bearing, full weight over 8 weeks, motion 0–90°, full activity at about 4 months'],
        ['Mameri 2023 (medial)', 'Non-weight-bearing 6 weeks, motion up to 90° for 2 weeks, running at 12 weeks'],
        ['Familiari 2022 (lateral)', 'Non-weight-bearing 4 weeks, motion 0–90° for 2 weeks, no deep squats over 70° for 4 months']
      ], 'Source: as shown. The three differ, so we list them all.')
    ] },
    { id: 'extrusion', title: 'Extrusion: what it means, and when to repair', blocks: [
      fig('kim31-7-centralization-anchors', 'Centralization: (a) anchor at the edge of the tibial plateau, as far back as possible; (b) suture lasso makes a mattress stitch at the meniscus–capsule margin; (c) second anchor 1 cm in front; (d) the extruded meniscus is pulled back onto the rim.', KIM_FIG(31, 'Koga H, Katagiri H', '7', '369')),
      facts(
        ['Extrusion means the meniscus body is pushed out beyond the rim of the tibial plateau. Look for it on the coronal MRI. More than 3 mm suggests a root tear or radial tear.', 'AANA Knee ch. 8; Kim ch. 31. The meniscus spreads load by hoop tension, so when the ring is cut at the root it squeezes out like a torn tyre.'],
        ['A posterior root tear raises peak contact pressure by about 25%, like a total meniscectomy. Repair brings it back to normal.', 'Kim ch. 19 (Min, Park).'],
        ['Extrusion also follows radial tears and partial meniscectomy, and it is an independent risk factor for osteoarthritis and knee pain.', 'Kim ch. 31 (Koga, Katagiri).'],
        ['In the probe test the midbody is pushed out over the rim to confirm extrusion at arthroscopy.', 'Kim ch. 31. It shows that the meniscus is free to move out, so the ring is not holding.'],
        ['Repair often fixes the root but not the extrusion. In one study extrusion fell from 4.3 to 2.1 mm after pull-out repair and from 4.1 to 2.2 mm after anchor repair, in another from 3.9 to 3.5 mm.', 'Kim ch. 20 (Chung).'],
        ['It matters whether extrusion falls. Knees in which it fell at 1 year did better than knees in which it rose: Lysholm 88 vs 81, arthritis progression 50% vs 87%.', 'Kim ch. 20. Extrusion that stays tells you the meniscus still does not carry load.'],
        ['Three ways to reduce it: repair the root at its true footprint, use a locking Mason-Allen stitch, and add centralization. A bed placed too far back raises extrusion.', 'Kim ch. 20, ch. 31. The true footprint restores the ring length, and a locking stitch holds the edge with more contact area.']
      ),
      table('Which one, and when', ['Situation', 'Choose', 'Why'], [
        ['Acute or good-tissue root tear, cartilage under grade 3', 'Root repair at the true footprint', 'It restores the ring and the load sharing.'],
        ['Root repair, but the meniscus stays out after the stitch is pulled', 'Add centralization (anchor stitches to the tibial rim)', 'The anchor stitches share the load with the pull-out stitches, so the repair is less likely to fail.'],
        ['Varus knee with extrusion, weight bearing line under 40%', 'HTO plus centralization, with or without root repair', 'Repair alone would fail in a loaded varus knee. Moving the load off the compartment protects the repair.'],
        ['Chronic root tear with grade 3 to 4 cartilage', 'Partial meniscectomy if non-operative care has failed', 'Repairing tissue in an arthritic compartment is unlikely to help.']
      ], 'Source: Kim 2021 ch. 19, 20 and 31. Centralization has no specific clinical results in root repair and may limit meniscus motion (Kim ch. 20). The last row is from Kim ch. 19.'),
      how(
        ['Confirm extrusion', 'Push the midbody out over the rim with a probe.', 'It proves the ring is not holding and shows how far it must come back.'],
        ['Mobilise the meniscus', 'Release the meniscotibial capsule from the tibial plateau with a rasp, through a midmedial portal 1 cm above the meniscus and just in front of the medial femoral condyle.', 'A meniscus tied down to capsule cannot be brought in. Releasing it lets the root and body go back to the footprint.'],
        ['First anchor', 'All-suture anchor on the tibial plateau edge, as far back as possible. Pass a mattress stitch through the meniscus–capsule margin.', 'A mattress stitch pulls the meniscus inward and down and does not just hold its edge.'],
        ['Second anchor', 'Another anchor 1 cm in front of the first, same stitch. Tie with a self-locking sliding knot.', 'Two points spread the pull along the body so it does not tilt.'],
        ['Check', 'The body should sit on the rim.', 'Extrusion gone means the ring is working again.']
      ),
      warn('Centralization has no specific clinical results in root repair yet, and it may limit normal meniscus motion in flexion and extension (Kim ch. 20).')
    ] },
    { id: 'kim', title: 'A textbook view: Kim 2021 (ch. 19 and 20), beside AANA', blocks: [
      p('Kim has two chapters on root tears: ch. 19 (Min and Park) on how common they are and why they happen, and ch. 20 (Chung) on repair and results. AANA ch. 8 comes first on this page. Kim agrees on the big points and adds the points below.'),
      table('AANA ch. 8 and the papers above, and Kim beside them', ['Question', 'AANA ch. 8 and the papers above', 'Kim 2021 (ch. 19 and 20)'], [
        ['How common', 'Root tears are 10–21% of meniscal tears (Familiari). Lateral root torn in 8–10% of ACL tears (Familiari).', '10–21% of meniscus procedures, mostly the medial posterior root. Lateral root 3–7% of arthroscopies, up to 15% in ACL-deficient knees.'],
        ['Why it matters', 'Loss of the hoop; extrusion.', 'A posterior root tear raises peak contact pressure by 25%, like a total meniscectomy. Repair brings it back to normal.'],
        ['Two kinds of tear', 'Not split out.', 'Acute: deep flexion or squatting, or a multiligament injury. Degenerative: age, female sex, high BMI, varus. Degenerative roots show fibrocartilage change like a degenerative cuff, so the torn edge may not hold sutures.'],
        ['Who to repair', 'Repair if the cartilage is good. Avoid at Kellgren-Lawrence grade 3 or more.', 'Repair acute tears, or chronic ones with cartilage under grade 3. Partial meniscectomy for chronic tears with grade 3–4 cartilage that fail non-operative care.'],
        ['Repair or trim?', 'ESSKA 2019 advises repair (grade C).', 'Both improve scores. In a 58-patient comparison, repair showed less progression of arthritis at 4 years. After partial meniscectomy (67 patients, 56.7 months), arthritis progressed.'],
        ['Stitch', 'Two simple loop stitches (AANA, Mameri).', 'Kim prefers a modified Mason-Allen stitch (a locking, crossed stitch). In the lab it gave more contact area. In a 25-patient comparison, extrusion fell 0.6 mm with it and rose 1 mm with simple stitches, and arthritis grade progressed only in the simple group.'],
        ['Room to work', 'Needle the MCL (Mameri).', 'Release the superficial MCL through a 3-cm incision, or use a posterior transseptal portal instead.'],
        ['Bone bed', 'Freshen the footprint until it bleeds.', 'Make a large bone bed at the true root site, next to the PCL and behind the medial eminence. A bed placed too far back (non-anatomic) raises extrusion.'],
        ['Tunnel or anchor', 'Anchor 120 N and tunnel 50 N in the lab (Familiari).', 'No difference between tunnel and anchor in one comparison at 26 months: scores up, extrusion down from about 4 mm to about 2 mm in both.'],
        ['Suture material', 'Not covered.', 'In the lab, a braided non-absorbable No. 2 suture held most, and PDS held least. Second-look arthroscopy after a PDS repair: 69.7% stable healing.'],
        ['Results', 'Scores improve.', 'Lysholm about 48–57 to 81–93. Arthritis grade still progressed in 5–30% early, and 68% at 5.6 years in one study. Knees whose extrusion fell by 1 year did better than those where it rose (Lysholm 88 vs 81).']
      ], 'Source: AANA Knee ch. 8; Kim JG (ed), Knee Arthroscopy 2021, ch. 19 (Min, Park) and ch. 20 (Chung).'),
      fig('scopy-kim20_7', 'The modified Mason-Allen stitch: two vertical stitches cross the horizontal loop.', K20('7', '239')),
      fig('scopy-kim20_9', 'The root reduced and held after the sutures are pulled through the tibial tunnel.', K20('9', '239')),
      pearl('A locking (Mason-Allen) stitch and a bed at the true footprint are Kim’s two ways to keep the meniscus from pushing out.')
    ] },
    { id: 'rehab', title: 'After a root repair: the rehab steps', blocks: [
      table('Root repair rehab (Kim ch. 20, Chung)', ['When', 'What is allowed', 'Why'], [
        ['Day 0 to 3 weeks', 'Toe-touch only with crutches. Brace locked in full extension. Range-of-motion exercises start at 3 weeks.', 'Bending loads the back of the meniscus and can pull the repair off the bone bed; a straight knee keeps the root at its footprint (our reasoning).'],
        ['3 to 6 weeks', 'Progressive partial weight-bearing. Bend progresses, up to 90° at 6 weeks.', 'The bond to bone is still weak, so the load and the bend go up slowly.'],
        ['6 weeks', 'Full weight-bearing. Closed-chain strengthening (foot on the ground) starts.', 'Closed-chain work loads the knee together with the muscles, which is gentler on the repair than open-chain work (our reasoning).'],
        ['3 months', 'Light running.', 'By now the root has had time to heal to bone.'],
        ['6 months', 'Sport.', 'Listed by Kim as the earliest time for sports.']
      ], 'Source: Kim JG (ed), Knee Arthroscopy: An Up-to-Date Guide (Springer, 2021), ch. 20 (Chung KS), Postoperative Rehabilitation, p. 239–240. Every patient: avoid deep knee bend for life (same chapter).'),
      warn('These are one author’s dates. The surgeon’s plan, the stitch used and whether the meniscus extruded before can change them. Deep knee bending is to be avoided by all patients (Kim ch. 20).')
    ] },
    { id: 'whennot', title: 'When not to repair a root: the list', blocks: [
      facts(
        ['Cartilage worn to Kellgren-Lawrence grade 3 or more.', 'AANA Knee ch. 8. Worn cartilage is the bigger problem, and a repair will not stop the arthritis.'],
        ['A chronic tear with cartilage worse than grade 2 to 3 that fails non-operative care: partial meniscectomy is the alternative.', 'Kim ch. 19 and 20.'],
        ['Anchor technique with Outerbridge grade 3 or 4 cartilage: do not use it.', 'AANA Knee ch. 8.'],
        ['A degenerative root whose torn edge will not hold a stitch.', 'Kim ch. 19: degenerative roots show fibrocartilage change, so the edge may not hold sutures.'],
        ['Malalignment or a tight compartment: fix the alignment or release the MCL first, or the repair is loaded too hard.', 'Our reasoning, from Kim ch. 20 (release of the superficial MCL to reach the root) and the AANA text on load. The books do not list malalignment as a formal contraindication.']
      ),
      pearl('AANA Knee ch. 8 (p. 131) gives the official list: cartilage grade 3 or more, poor root tissue that cannot hold a suture, or a root that cannot be reduced to its site (debridement may help for a time). The other lines are from Kim and our reasoning, as labelled.')
    ] },
{ id: 'aana-steps', title: 'The operation, step by step (AANA)', refs: ['aana-knee-book'], blocks: [
      p('Arthroscopic Repair of Meniscal Root Avulsions. Steps from AANA Knee ch. 8 (Courtesy: AANA Advanced Arthroscopic Surgical Techniques, The Knee, Ryu and Angelo eds, SLACK 2015).'),
      p('Posterior Medial Meniscus Root Avulsion Repair'),
      how([ 'The repair begins by establishing the anterolateral and anteromedial portals after identifying the following important landmarks: the inferior pole of the patella, patellar tendon, and medial and lateral joint lines.', 'A superolateral outflow portal is also used. The arthroscope is introduced into the anterolateral portal, and a diagnostic arthroscopy is performed. All 3 compartments of the knee are thoroughly evaluated in regard to chondral integrity. Any other associated injuries are identified. The medial meniscus can be evaluated by applying a valgus force to the extended knee and externally rotating the foot. The root of the medial meniscus is better visualized by positioning the arthroscope along the lateral aspect of the medial femoral condyle and under the posteromedial bundle of the posterior cruciate ligament, known as the Gillquist maneuver (Figure 8-2). At this juncture, the root can be probed and visualized to determine whether the tear is repairable or not.' ],[ 'After deciding to repair the root, a posteromedial portal can be established to aid in the repair.', 'The knee is placed in 90 degrees of flexion, and the posteromedial capsule is visualized using the Gillquist view. An 18-gauge spinal needle is used for localization and placed approximately 1 cm proximal to the medial joint line and 5 mm posterior to the posterior edge of the medial femoral condyle. Once the needle is in the appropriate position confirmed under direct visualization, it is removed, and a #11 blade scalpel is used to incise the skin and soft tissues, also entering the capsule under direct visualization. The arthroscope can then be placed in the portal using a switching stick so that the anterolateral portal can be used for instrumentation.' ],[ 'A reverse notchplasty is performed for better exposure and visualization of the root.', 'This is done using a 4.5-mm full-radius resector to remove 3 to 5 mm of articular cartilage from the posteroinferior aspect of the medial femoral condyle. This allows for more room to access the native insertion site of the root for preparation and tunnel placement. A meniscal rasp or curved shaver is then used to create a bleeding bone bed at the anatomic insertion site to promote healing of the repair.' ],[ 'An 8-mm clear cannula is placed in the anterolateral portal in preparation for suture passage.', 'With the scope in the posteromedial portal, a suture shuttle device is used through the anterolateral portal to pierce the meniscal root in an inferior to superior direction (Figure 8-3). The monofilament loop is then passed and retrieved through the anterolateral portal. A braided suture loop is shuttled through the meniscus and out of the anterolateral portal so the free ends of the suture can be pulled through the loop, creating a loop stitch around the meniscus once the suture is cinched down through the anterolateral portal (Figure 8-4). This can be done by using an arthroscopic knot pusher. A second loop stitch should be attempted if possible for added strength.' ],[ 'To establish the tunnel for the sutures, an ACL drill tip guide is inserted through the anterolateral portal through the intercondylar notch and placed at the anatomic root insertion site.', 'The drill sleeve is used to localize an incision site over the anterolateral tibia. This is a 3- to 4-cm oblique incision typically located at the anterolateral flare of the proximal tibia, distal to Gerdy’s tubercle but overlying the very proximal extent of the tibialis anterior. The fascia of the tibialis anterior is incised and the muscle is gently elevated off the bone using a lap sponge and elevator or osteotome. The drill sleeve is then placed onto the tibia once the tip position is confirmed to be on the root insertion site. A 3/32-in guide pin is then drilled just to the tip of the ACL drill guide but not completely through the posterior cortex of the tibia. The tunnel is completed by gently tapping the pin through the posterior cortex with a mallet under direct visualization to avoid injury to the popliteal neurovascular bundle. The guide pin is then removed, and a Hewson suture passer is inserted into the tunnel in its place. The Hewson loop is removed through the anterolateral portal, and the suture ends are passed through the loop (Figure 8-5). The suture is then shuttled down through the tunnel. Suture passage is facilitated by using the ice tongs to create a pulley at the tunnel apex, thereby improving the angle of suture entry into the tunnel. The sutures are tied over a 4.5-mm cancellous screw with washer inserted into the anterolateral tibia. The sutures are tensioned with the knee in 30 degrees of flexion, and reduction of the root is visualized arthroscopically (Figure 8-6). After the sutures are secured, the tibialis anterior fascia is repaired using a 0-Vicryl suture, and the skin is closed in a layered fashion using 2-0 Vicryl and 4-0 Caprosyn sutures.' ]),
      p('Posterior Lateral Meniscus Root Repair'),
      how([ 'This repair is performed in a similar manner as a medial-sided repair; however, a lateral root tear is typically encountered in conjunction with an ACL tear.', 'The repair is therefore done after graft harvest and debridement of the torn ACL. This allows much easier visualization of the lateral root compared to the medial root.' ],[ 'The leg is placed in a figure-4 position to allow access to the lateral compartment with the arthroscope in the anterolateral portal.', 'The anatomic root insertion site is identified and prepared using a shaver and meniscal rasp to create a bleeding bone bed (Figure 8-7). An ACL tip guide is introduced through the anteromedial portal and positioned at the insertion site (Figure 8-8). The drill sleeve is used to localize the skin incision typically made medial to the tibial tubercle. The incision starts just proximal to the level of the patellar tendon insertion and extends distally approximately 4 cm. A 3/32-in guide pin is then inserted using the same technique as for a medial repair. This tunnel is usually placed posterior and lateral to the tunnel for the ACL reconstruction. With the guide pin left in place, an 8-mm clear cannula can be inserted into the anteromedial portal, and a suture shuttle device is used to pierce the lateral meniscus for passage of a loop stitch using the same technique as previously described. Similarly, 2 loop stitches should be attempted for a stronger repair (Figure 8-9). The guide pin is then removed, and a Hewson suture passer is placed in the tunnel. The free ends of the suture are passed through the tunnel and pulled out of the anteromedial proximal tibia.' ],[ 'The sutures are secured over a 4.5-mm cancellous screw and washer with the knee positioned in 30 degrees of flexion.', 'This is done after ACL graft passage but before ACL graft tensioning. Alternatively, the meniscal sutures for medial or lateral suture repair can be tied over a button on the tibial cortex.' ])
    ] }
  ]
});

/* ------------------------------------------------------------------ K18 */
export const scopyMeniscusRamp = pack({
  id: 'scopy-meniscus-ramp-guide', title: 'Ramp Lesions', place: 'scopyKneeMeniscus', updated: '2026-12-23',
  summary: 'The tear at the back of the medial meniscus that hides in ACL knees: what it is, how to find it, the Thaunat types, and the two ways to repair it, with images and videos',
  aliases: ['ramp lesion', 'ramp tear', 'meniscocapsular', 'meniscotibial', 'posteromedial portal', 'Thaunat classification', 'Greif classification', 'hidden lesion ACL', 'Gillquist', 'trans-notch view', 'posterior horn medial meniscus peripheral tear', 'ramp repair', 'all-inside ramp'],
  badges: ['Taneja 2021', 'Bumberger 2020', 'DePhillipo 2017', 'Siboni 2022', 'Kim 2021 ch. 18'],
  basis: 'Taneja et al, Insights Imaging 2021 (CC BY) · Bumberger et al, KSSTA 2020 (CC BY, systematic review) · DePhillipo et al, Arthrosc Tech 2017 and Siboni et al, Arthrosc Tech 2022 (text only) · Kim (ed), Knee Arthroscopy 2021, ch. 18 (Seil and Mouton)',
  tagline: 'A ramp lesion is a tear of the rim at the back of the medial meniscus, found with an ACL tear. It hides from the anterior view, so look from behind.',
  stats: [
    ['9–42%', 'of ACL-deficient knees have one, depending on the paper', 'warn', 'Papers disagree. Bumberger 2020: 9–24%. Taneja 2021: 15% and 20–42% in reconstructions. DePhillipo 2017: 9–17% (abstract) or 9–19%. Siboni 2022: 16–40%.'],
    ['0–38%', 'Sensitivity of a standard anterior arthroscopy view', 'danger', 'Bumberger 2020.'],
    ['48–86%', 'MRI sensitivity (specificity 79–99%)', 'warn', 'Taneja 2021 and Bumberger 2020.']
  ],
  look: [
    ['ACL tear, young, male, chronic, steep medial slope, varus over 3°, a bone bruise on the back of the medial tibia.', 'Taneja 2021 lists these risk factors.'],
    ['Look from behind: the trans-notch (Gillquist) view or a posteromedial portal.', 'Bumberger 2020: the posteromedial portal is the gold standard for diagnosis.']
  ],
  act: [
    ['Open the posteromedial portal and probe the back of the medial meniscus.', 'Bumberger 2020; DePhillipo 2017: probe over and under the posterior horn.'],
    ['Repair unstable lesions. Types 1–2 are stable, 3–5 are unstable.', 'Taneja 2021 (Thaunat and Greif types).'],
    ['Do not rely on a normal MRI.', 'Taneja 2021: exploration is advised even when MRI is unclear.']
  ],
  flags: [
    ['A ramp lesion is frequently missed.', 'Bumberger 2020 (title and review).'],
    ['The definition is not agreed.', 'Bumberger 2020, Table 1. They suggest counting only meniscocapsular and meniscotibial lesions.'],
    ['An anterior subluxation of the meniscus in the notch suggests a lesion.', 'DePhillipo 2017.']
  ],
  numbers: ['Mediolateral size under 2.0 cm (Taneja 2021 definition).', 'Posteromedial incision about 4 cm behind the MCL, knee 70–90° (DePhillipo 2017).', 'ACLR plus ALL reconstruction: secondary meniscectomy 6.7% vs 14.8% (Bumberger 2020, quoting Sonnery-Cottet).'],
  key: [
    ['Ramp repair improves scores, whichever technique is used.', 'Bumberger 2020 (level IV systematic review).'],
    ['Stable lesions may be treated by trephination or abrasion, which did as well as repair in the studies quoted.', 'Bumberger 2020 (one RCT, 73 patients, and another study).'],
    ['The ramp was not counted as a true meniscus tear in the ESSKA consensus.', 'ESSKA 2019. This is why the ramp has its own page here.']
  ],
  glance: [
    cards('Types (Thaunat)', ['Activity', 'Types 1–2', 'Stable', 'ok'], ['AlertTriangle', 'Types 3–5', 'Unstable. Repair.', 'warn']),
    sequence('Find and fix', 'ACL tear in the knee', 'Look from behind, probe the back of the meniscus', 'Classify: stable or unstable', 'Repair the unstable ones', 'Reconstruct the ACL'),
    dodont(['Open the posteromedial portal if MRI is unsure', 'Probe over and under the horn'], ['Trust the anterior view alone', 'Quote one prevalence as the truth'])
  ],
  mistakes: [
    ['Looking only from the front', 'Standard anterior arthroscopy finds 0–38% of ramp lesions.', 'Look through the notch and the posteromedial portal.'],
    ['Quoting one prevalence', 'The papers range from 9% to 42%, with different definitions.', 'Say “about one in five, depending on definition” and show the range.'],
    ['Trusting a clear MRI', 'MRI sensitivity is 48–86%, so it misses lesions.', 'Explore from behind when the ACL is torn, especially in the risk groups.']
  ],
  from: 'Taneja AK et al, Insights Imaging 2021; Bumberger A et al, KSSTA 2020; DePhillipo NN et al, Arthrosc Tech 2017; Siboni R et al, Arthrosc Tech 2022; ESSKA 2019.',
  refs: ['taneja-ramp-2021', 'bumberger-ramp-2020', 'depillipo-ramp-2017', 'siboni-ramp-2022', 'esska-meniscus-2019', 'kim-2021-ch18'],
  verify: [
    'Prevalence is not agreed: 9–24% (Bumberger), 15% and 20–42% (Taneja), 9–17% or 9–19% (DePhillipo), and 16–40% (Siboni). We show all of them.',
    'The definition is not agreed (Bumberger 2020, Table 1).',
    'Bumberger 2020 is a systematic review of level IV studies. Its conclusions are weak.',
    'DePhillipo 2017 and Siboni 2022 are NC-ND. We use their text and the video link only, with no figures.',
    'The first time the term appeared was in Strobel 1988, as quoted in Bumberger 2020.',
    'No ramp section was found in the AANA Knee chapters read for this track, so there is no AANA view to show first. The Kim 2021 chapter (Seil and Mouton) is shown beside the papers above, and the two disagree on when to repair: Types 3–5 here, a tear over 10 mm or a gap that opens in flexion or extension in Kim.',
    'Kim ch. 18 states that no clear guideline can be made, because the outcome papers are few and mostly case series.'
  ],
  parts: [
    { id: 'what', title: 'What it is, and where it hides', blocks: [
      quickFig('scopy-ramp-anatomy', 'Anatomy of the back of the medial meniscus: the meniscocapsular and meniscotibial ligaments, and the MRI appearance.', RAMP_TAN('1')),
      p('A ramp lesion is a vertical or oblique tear at the rim of the back of the medial meniscus, under 2.0 cm long. The meniscus has lost its link to the capsule (meniscocapsular) or the tibia (meniscotibial). It is seen with ACL tears (Taneja 2021).'),
      fig('scopy-ramp-thaunat', 'Zones and the five ramp types after Thaunat.', 'Courtesy: Bumberger A, Koller U, Hofbauer M, Tiefenboeck TM, Hajdu S, Windhager R, Waldstein W. Ramp lesions are frequently missed in ACL-deficient knees and should be repaired in case of instability. Knee Surg Sports Traumatol Arthrosc 2020;28(3):840–854, Fig. 1 (CC BY 4.0).'),
      facts(
        ['Risk factors: bone bruise of the posteromedial tibia, chronic ACL tear, steep medial slope, varus over 3°, male, under 30 years.', 'Taneja 2021.'],
        ['A lateral twin, the “zip lesion”, is described.', 'Taneja 2021.'],
        ['Thaunat types 1–5 and Greif 3A/3B/4A/4B are used. Types 1–2 are stable, 3–5 unstable.', 'Taneja 2021.']
      ),
      link('/topic/scopy-mri-meniscus-guide', 'The ramp on MRI')
    ] },
    { id: 'find', title: 'Finding it at arthroscopy', blocks: [
      facts(
        ['The standard anterior view finds only 0–38%. The posteromedial portal is the gold standard.', 'Bumberger 2020.'],
        ['Inside-out set-up: a 4 cm incision behind the MCL, two-thirds below the joint line, knee at 70–90°. Probe over and under the posterior horn.', 'DePhillipo 2017.'],
        ['Two-portal technique: the viewing portal above the medial femoral condyle behind the posterior femoral cortex and above the posteromedial synovial fold. The working portal is 3–4 cm lower at joint-line height.', 'Siboni 2022.']
      ),
      fig('scopy-ramp-arthro', 'A type 4 ramp lesion seen through the posteromedial portal, an all-inside repair, and the final suture.', 'Courtesy: Taneja AK, Miranda FC, Rosemberg LA, Santos DCB. Meniscal ramp lesions: an illustrated review. Insights Imaging 2021;12, Fig. 16 (CC BY 4.0). Arthroscopic cases courtesy of Dr Luis E P Tirico.'),
      link('/topic/scopy-portals-guide', 'Posteromedial portals')
    ] },
    { id: 'fix', title: 'Repair', blocks: [
      facts(
        ['Two-portal repair used 2–4 sutures of 0 PDS.', 'Siboni 2022.'],
        ['Repair improves outcome whatever the technique, in level IV studies.', 'Bumberger 2020.'],
        ['Adding an ALL reconstruction to the ACL reconstruction halved the failure of the repair in a series of 769 patients (secondary meniscectomy 6.7% vs 14.8%).', 'Bumberger 2020, quoting Sonnery-Cottet.']
      ),
      link('/videos', 'Videos: two-portal ramp repair; inside-out ramp repair', 'Siboni 2022; DePhillipo 2017')
    ], more: [
      table('Prevalence in the papers', ['Paper', 'Reported'], [
        ['Bumberger 2020', '9–24% of ACL-deficient knees'],
        ['Taneja 2021', '15%; 20–42% in ACL reconstruction'],
        ['DePhillipo 2017', '9–17% (abstract) or 9–19% (text)'],
        ['Siboni 2022', '16–40% in an ACL-deficient knee']
      ], 'Source: as shown.')
    ] },
    { id: 'rehab', title: 'After a ramp repair: what to protect', blocks: [
      table('Ramp repair rehab (Chahla 2016)', ['What', 'Rule in the paper', 'Why'], [
        ['Bending', 'Limit passive bending to 90° for the first 2 weeks. No active bending (no hamstring pull).', 'Bending and the hamstrings pull on the back of the medial meniscus, exactly where the ramp repair sits (our reasoning).'],
        ['Twisting', 'Avoid rotation of the knee for the first 3 weeks.', 'Twisting stresses the posteromedial meniscus attachments.'],
        ['Weight', 'Weight-bearing as tolerated when the repair is done together with an ACL reconstruction.', 'The ACL protocol is the governing plan. The paper gives no separate rule for an isolated repair.'],
        ['Pivot, contact, deep squat and heavy lifting in deep bend', 'Not before 4 to 6 months.', 'The repaired rim needs months to heal before it takes a twisting or crushing load.']
      ], 'Source: Chahla J, Dean CS, Moatshe G, Mitchell JJ, Cram TR, Yacuzzi C, LaPrade RF. Meniscal ramp lesions: anatomy, incidence, diagnosis, and treatment. Orthop J Sports Med 2016;4(7). Read from the open-access article (PMC4963625). Not from a book we hold.'),
      warn('This is one paper’s advice, not a standard. Follow the ACL protocol and add these limits. No book in our set gives a ramp-specific protocol.')
    ] },
    { id: 'kim', title: 'A textbook view: Kim 2021 (Seil and Mouton)', blocks: [
      p('Kim chapter 18 is a textbook chapter on the same lesion. It agrees on the main idea (look from behind) and gives its own rules for when to repair. Where it differs from the papers above, both are shown.'),
      fig('scopy-kim18_1', 'The same ramp lesion in flexion (a) and extension (b). In extension the gap between the meniscal wall and the ramp tissue shows clearly, like a soft-tissue Bankart lesion in the shoulder.', K18('1', '219')),
      table('Papers on this page, and Kim ch. 18 beside them', ['Question', 'Papers above', 'Kim 2021 (ch. 18)'], [
        ['Definition', 'Not agreed (Bumberger). Under 2.0 cm (Taneja).', 'A traumatic tear at the back of the medial meniscus where it joins the capsule and the meniscotibial ligament, in red-red zone 0. Use only the name “ramp lesion”.'],
        ['How common', '9–42%, depending on the paper', 'About 1 in 4 ACL knees (20–30% in recent studies). Registry: 24% of 3214 ACL reconstructions. About half of all medial meniscus tears in ACL knees.'],
        ['Types', 'Thaunat 1–5', 'Thaunat 1–5, plus Seil: complete or partial (central or medial), and stable or dehiscent (a gap in flexion or extension).'],
        ['Examination', 'Not covered', 'A clinical test cannot find it. Of 91 patients with a grade III pivot shift, 23 (33%) had one, so the predictive value is only 25%.'],
        ['MRI', 'Sensitivity 48–86%', 'None of 17 seen in 2010. An irregular posterior edge plus fluid filling the gap: sensitivity 100%, specificity 75%, but one sign alone predicts only 28%. MRI rules a ramp out better than it rules one in. Plateau oedema (positive predictive value 55%) can fade if the scan is late.'],
        ['Arthroscopy', 'Posteromedial portal is the gold standard', 'Three steps: the usual look, then the view through the notch under the PCL at 90°, then a 21-G needle through a posteromedial approach. A 70° scope, foot in internal rotation or a posteromedial portal help. In 125 medial lesions: 40% were ramp, 23% found through the notch, 17% only by probing from behind.'],
        ['Repair or leave?', 'Repair unstable types 3–5', 'No agreement. Repair a tear longer than 10 mm, or one that opens in flexion or extension. Small stable ones may heal. In one trial of stable tears under 1.5 cm, all-inside repair and trephination alone did the same.'],
        ['How', '2–4 sutures of 0 PDS (Siboni)', 'Curved needle through the posteromedial portal, shave the junction, 0 PDS tied every 5 mm. Closer than that weakens the meniscus. If the tear runs into the middle, add an all-inside or outside-in repair in front.'],
        ['After repair', 'Not covered', 'Brace in extension 6 weeks. Weight-bearing as tolerated from day 1. Flexion to 90° for 6 weeks. No deep squat for 4–6 months.'],
        ['Results', 'Level IV studies, score gain', 'Lysholm from 57–69 to 88–94 (8 studies, 855 knees, mostly case series). Secondary meniscectomy 10.8% of 769 repairs; twice less with an ALL reconstruction added. Failure 7%, more in tears that reached the middle.']
      ], 'Source: Kim JG (ed), Knee Arthroscopy 2021, ch. 18; the papers named on this page.'),
      fig('scopy-kim18_3', 'Looking through the notch at the posteromedial corner of a left knee at 90°. The needle tip lifts the ramp tissue off the meniscal wall, which shows the lesion better.', K18('3', '222')),
      fig('scopy-kim18_5', 'Repair in a 14-year-old: (a) a large gap behind the reduced meniscus, seen from behind; (b) the ramp tissue grasped with a curved device; (c) after repair, the tissue lies against the meniscal wall.', K18('5', '224')),
      pearl('Two numbers to remember from Kim: repair when the tear is over 10 mm, and tie sutures every 5 mm (Kim 2021, ch. 18).')
    ] }
  ]
});

/* ------------------------------------------------------------------ K19 */
export const scopyMeniscusDiscoid = pack({
  id: 'scopy-meniscus-discoid-guide', title: 'Discoid Meniscus', place: 'scopyKneeMeniscus', updated: '2026-12-23',
  summary: 'The thick, disc-shaped lateral meniscus: Watanabe types, the snapping knee, MRI signs, and saucerisation with a stable rim',
  aliases: ['discoid meniscus', 'discoid lateral meniscus', 'saucerization', 'saucerisation', 'Watanabe', 'Wrisberg variant', 'snapping knee', 'bow-tie sign', 'child meniscus', 'pediatric meniscus'],
  badges: ['DeLee & Drez ch. 135', 'DeLee & Drez ch. 96', 'AANA Knee ch. 6', 'Kim 2021 ch. 17'],
  basis: 'DeLee & Drez, ch. 135 (knee injuries in skeletally immature athletes) and ch. 96 · AANA Knee ch. 6 · Kim (ed), Knee Arthroscopy 2021, ch. 17',
  tagline: 'Most discoid menisci cause no trouble and are left alone. If they hurt, snap or tear, shape them back to a normal meniscus and keep a stable rim.',
  stats: [
    ['about 15%', 'of Asians have a discoid meniscus (3–5% in the US)', 'info', 'DeLee & Drez ch. 135. Ch. 96 gives about 5%, higher in Asians.'],
    ['6–8 mm', 'Rim to keep when you saucerise', 'op', 'DeLee & Drez ch. 135.'],
    ['28.1%', 'of discoid menisci had an unstable rim', 'warn', 'Klingele series in DeLee & Drez ch. 135: 128 menisci.']
  ],
  look: [
    ['Snapping or clicking, a lateral joint-line bulge, or lack of the last degrees of extension, often in a child.', 'DeLee & Drez ch. 135.'],
    ['Almost always lateral. About 20% are on both sides.', 'DeLee & Drez ch. 135.']
  ],
  act: [
    ['No symptoms: observe.', 'DeLee & Drez ch. 135.'],
    ['Symptoms: saucerise to a normal shape and leave a rim of 6–8 mm. Repair the rim if it is unstable.', 'DeLee & Drez ch. 135. AANA Knee ch. 6 says not to resect an uncomplicated discoid, and to contour to near normal when you do.'],
    ['Avoid total meniscectomy.', 'DeLee & Drez ch. 135 and ch. 96: early arthritis follows.']
  ],
  flags: [
    ['Type III (Wrisberg) is unstable and snaps.', 'DeLee & Drez ch. 135.'],
    ['MRI misses many in children.', 'DeLee & Drez ch. 135: MRI sensitivity 38.9% against 88.9% for examination.'],
    ['The joint is tight, so cartilage injury is easy.', 'DeLee & Drez ch. 96.']
  ],
  numbers: ['MRI: width over 15 mm, or over 20% of the tibial width, or no bow-tie on 3 or more 5-mm slices.', 'Complete 62.1%, incomplete 37.9% (Klingele).', 'Rim instability: anterior horn 47.2%, posterior 38.9%, middle 11.1%.'],
  key: [
    ['Three types: I complete and stable, II incomplete and stable, III Wrisberg and unstable.', 'DeLee & Drez ch. 135 and ch. 96 (Watanabe).'],
    ['A repaired rim: brace 0–90° for 6 weeks, sport at 3–4 months.', 'DeLee & Drez ch. 135.'],
    ['Inside-out repair suits the unstable type III.', 'DeLee & Drez ch. 96.']
  ],
  glance: [
    cards('Watanabe types', ['Disc', 'I complete', 'Covers the plateau, stable', 'info'], ['Disc', 'II incomplete', 'Covers up to 80%, stable', 'info'], ['AlertTriangle', 'III Wrisberg', 'No back attachment, unstable', 'danger']),
    sequence('Symptomatic discoid', 'Probe: stable or not?', 'Saucerise to a normal shape', 'Keep a rim of 6–8 mm', 'Repair the rim if loose', 'Brace and rehab'),
    dodont(['Leave a stable, painless one', 'Save the rim'], ['Take the whole meniscus', 'Cut a stable meniscus without symptoms'])
  ],
  mistakes: [
    ['Removing all of it', 'Total meniscectomy leads to early arthritis. In one series 10 of 17 knees had it at about 20 years.', 'Saucerise and repair the rim.'],
    ['Taking too much rim', 'A thin rim tears again.', 'Keep 6–8 mm and contour it.'],
    ['Trusting MRI in a child', 'MRI found only 38.9% against 88.9% for the examination.', 'Examine carefully and confirm at arthroscopy.']
  ],
  from: 'DeLee & Drez ch. 135 (knee injuries in skeletally immature athletes, pp. 1644–1646) and ch. 96; AANA Knee ch. 6.',
  refs: ['delee-4e-peds', 'delee-4e-ch96', 'aana-knee-ch6', 'kim-2021-ch17'],
  verify: [
    'Both knees: DeLee says about 20%; Kim says up to 20% but 73–85% when the other knee is scanned. Both are shown in the Kim part. The Kim chapter is a single-group Korean experience.',
    'Kim ch. 17 gives a rim of at least 6 mm and a medial-midbody rule (9–10 mm in its cases). DeLee gives 6–8 mm. The medial-midbody rule rests on one MRI study by the same group.',
    'The text of ch. 96 prints the rim as “6- to 8-cm”. Ch. 135 gives 6–8 mm. We use 6–8 mm, which is the only size that makes sense for a rim.',
    'Prevalence: ch. 135 about 15% in Asians and 3–5% in the US. Ch. 96 about 5%. We show both.',
    'The Wyatt-type long-term arthritis data and the transplant series after total meniscectomy (14 patients, Lysholm 71.4 to 91.4) are from ch. 135 and not traced to the original papers.'
  ],
  parts: [
    { id: 'types', title: 'Types and symptoms', blocks: [
      quickFig('scopy-delee-watanabe', 'Watanabe classification of the discoid lateral meniscus: types I to III.', 'Courtesy: DeLee JC, Drez D Jr, Miller MD (eds). DeLee & Drez’s Orthopaedic Sports Medicine, 4th ed (Elsevier, 2015), chapter 135, Fig. 135-7, p. 1644. Original: Scott WN (ed), Insall and Scott Surgery of the Knee, 5th ed (Elsevier, 2012).'),
      facts(
        ['It was first described by Young in 1887. It is almost always lateral.', 'DeLee & Drez ch. 135.'],
        ['In 128 discoid menisci: 62.1% were complete and 37.9% incomplete. The rim was unstable in 28.1%, mostly at the anterior horn (47.2%). Instability is commoner in younger children (mean age 8.2) and in complete types.', 'DeLee & Drez ch. 135 (Klingele).'],
        ['Check for a snapping knee, lack of final extension and a lateral bulge.', 'DeLee & Drez ch. 135.']
      ),
      table('Watanabe', ['Type', 'Shape', 'Stability'], [
        ['I', 'Complete, covers the lateral plateau', 'Stable. Most common.'],
        ['II', 'Incomplete (covers up to 80%)', 'Stable'],
        ['III', 'Wrisberg: no normal back attachment, held by the ligament of Wrisberg', 'Unstable, snapping knee']
      ], 'Source: DeLee & Drez ch. 96 and ch. 135.')
    ] },
    { id: 'imaging', title: 'Imaging', blocks: [
      facts(
        ['X-ray may show a wide lateral joint space, a flat lateral femoral condyle, a hypoplastic tibial spine, or an osteochondritis dissecans.', 'DeLee & Drez ch. 96.'],
        ['MRI diagnosis: transverse width over 15 mm, or over 20% of the tibial width, or continuity of the horns on 3 or more consecutive 5-mm slices. The “bow-tie” is missing.', 'DeLee & Drez ch. 135 and ch. 96.'],
        ['Type III may only be seen as missing small peripheral attachments.', 'DeLee & Drez ch. 96.']
      )
    ] },
    { id: 'treat', title: 'Treatment', blocks: [
      facts(
        ['Symptomatic type I or II: saucerisation, then contour to a normal shape. Leave a rim of 6–8 mm.', 'DeLee & Drez ch. 135.'],
        ['Unstable or large peripheral tear: repair. The DeLee authors choose inside-out for type III in young patients.', 'DeLee & Drez ch. 96.'],
        ['After saucerisation: walk at once and work on extension. After a repair: brace 0–90° for 6 weeks and sport at 3–4 months.', 'DeLee & Drez ch. 135.'],
        ['Be careful with the cartilage because the space is tight.', 'DeLee & Drez ch. 96.'],
        ['After a total meniscectomy, watch for early arthritis and think of a transplant.', 'DeLee & Drez ch. 96.']
      ),
      link('/topic/scopy-meniscus-decide-guide', 'The trimming technique'),
      link('/topic/scopy-meniscus-transplant-guide', 'Meniscal transplant')
    ] },
    { id: 'kim', title: 'A textbook view: Kim 2021 (ch. 17), beside DeLee and AANA', blocks: [
      p('Kim chapter 17 (Ahn and Lee) is written by a group from Korea, where discoid menisci are common. DeLee and AANA come first on this page. Kim agrees on the plan: watch if it is silent, saucerise to a stable rim if it hurts, and repair the rim if it is loose. It adds the points below.'),
      table('DeLee ch. 135 and AANA ch. 6, and Kim beside them', ['Question', 'DeLee and AANA (above)', 'Kim 2021 (ch. 17)'], [
        ['How common', 'About 15% of Asians, 3–5% in the US (DeLee ch. 135); about 5% (DeLee ch. 96).', 'About 5% overall, 0.4–16.6% across series, higher in Asia. A medial discoid is rare.'],
        ['Both knees', 'About 20% on both sides (DeLee).', 'Estimated up to 20%, but studies that scan the other knee find 73–85%. In a prospective MRI study, 97% had a discoid meniscus in the other knee, with the same shape in 88%. 17–23% of patients later need surgery on the other knee, mostly in the first 2 years.'],
        ['Types', 'Watanabe I, II, III', 'The same three Watanabe types. Type III (Wrisberg) has no back attachment and only the meniscofemoral ligament holds it.'],
        ['Symptoms', 'Snapping, joint-line bulge, extension lag', 'Pain and an extension block were the commonest findings in 39 children. A loud click means think of a rim tear. Horizontal and under-surface tears are common and easy to miss on the scope.'],
        ['X-ray', 'Not covered', 'Wide lateral joint space, flat lateral femoral condyle, hollow tibial plateau, a high fibular head, small tibial spine. Look for an osteochondritis lesion of the lateral femoral condyle.'],
        ['MRI', 'Over 15 mm wide, or no bow-tie on 3 or more 5-mm slices', 'The same no-bow-tie rule. MRI misses an unstable type III. A rim tear can look normal if it is reduced during the scan.'],
        ['How much to leave', 'A rim of 6–8 mm (DeLee ch. 135).', 'A rim of at least 6 mm. New in Kim: make the rim about as wide as the midbody of the medial meniscus, measured with a probe on the same knee. In the cases shown the rim was 9–10 mm.'],
        ['Total removal', 'Avoid (DeLee).', 'No longer appropriate. Keep it for knees where the meniscus cannot be saved. Watch these patients, since a transplant may be needed later.'],
        ['Unstable rim', 'Repair; inside-out for type III (DeLee ch. 96).', 'Saucerise, then repair the rim with several sutures about 3–4 mm apart. Anterior rim: outside-in. Back horn: all-inside through one posterolateral portal. If more than 1 cm of the back corner is lost, do a subtotal meniscectomy.'],
        ['Seeing the back', 'Not covered', 'The thick meniscus hides the back. View from the anteromedial portal through the notch, use a 70° scope, or a posterolateral portal.']
      ], 'Source: DeLee & Drez ch. 135 and ch. 96; AANA Knee ch. 6; Kim JG (ed), Knee Arthroscopy 2021, ch. 17.'),
      fig('scopy-kim17_5', 'A complete discoid lateral meniscus with a horizontal tear (MRI above). The width of the medial meniscus is measured with a probe, to decide how much rim to leave.', K17('5', '207')),
      fig('scopy-kim17_6', 'Saucerisation: (a) iris scissors cut the central part; (b) a horizontal tear; (c) the rim is left as wide as the medial midbody; (d) MRI at 6 months shows the repair healed.', K17('6', '208')),
      pearl('Use the medial meniscus of the same knee as your ruler: leave a lateral rim about as wide as its midbody, and never less than 6 mm (Kim 2021, ch. 17).')
    ] },
  ]
});

/* ------------------------------------------------------------------ K20 */
export const scopyMeniscusTransplant = pack({
  id: 'scopy-meniscus-transplant-guide', title: 'Meniscal Transplant, and When a Repair Fails', place: 'scopyKneeMeniscus', updated: '2026-12-23',
  summary: 'Who gets a meniscal allograft, sizing, bone plug and dovetail techniques with images, rehabilitation and results, and what our sources say about a failed repair',
  aliases: ['meniscal allograft', 'meniscus transplant', 'meniscal transplantation', 'allograft sizing', 'Pollard sizing', 'bone plug', 'dovetail', 'bone bridge', 'meniscal substitution', 'failed meniscus repair', 'revision meniscus', 'post-meniscectomy syndrome'],
  badges: ['AANA Knee ch. 9', 'Atlas ch. 2', 'ESSKA 2019', 'DeLee & Drez ch. 96', 'Kim 2021 ch. 21–22'],
  basis: 'AANA Knee ch. 9 (Carter) · Atlas of Knee Arthroscopy ch. 2 · ESSKA 2019 · DeLee & Drez ch. 96 · Kim (ed), Knee Arthroscopy 2021, ch. 21 and 22',
  tagline: 'A transplant is for a knee that has lost most of its meniscus, still hurts in that side, and has little arthritis. It is not a first choice.',
  stats: [
    ['74.2% / 69.8%', '10-year survival, medial / lateral graft', 'info', 'AANA Knee ch. 9.'],
    ['21.3%', 'Overall complications in a meta-analysis (graft tear 8.2%)', 'warn', 'AANA Knee ch. 9.'],
    ['80% / 70%', 'Graft length for the medial / lateral plateau', 'op', 'AANA Knee ch. 9, from the plateau length.']
  ],
  look: [
    ['Most of the meniscus removed, pain in that compartment, cartilage no worse than grade III, stable and well aligned, usually under 55.', 'AANA Knee ch. 9.'],
    'Controversial: laxity, malalignment, a full-thickness cartilage defect, age over 55'
  ],
  act: [
    ['Stop if there is advanced arthritis, past infection, inflammatory arthritis, synovial disease or morbid obesity.', 'AANA Knee ch. 9 contraindications.'],
    ['Size by X-ray (Pollard method) and go a little bigger, because grafts shrink by about 7%.', 'AANA Knee ch. 9.'],
    ['Do not transplant at the first partial meniscectomy. Consider it after failed meniscus surgery.', 'ESSKA 2019: partial substitution, grade A, for failed surgery.']
  ],
  flags: [
    ['Fresh-frozen grafts from a certified tissue bank, donor under 45. Lyophilisation is not advised.', 'AANA Knee ch. 9.'],
    ['Immune reaction about 1%. Arthrofibrosis can occur.', 'AANA Knee ch. 9.'],
    ['Other procedures often go with it: ACL, osteotomy or cartilage repair.', 'AANA Knee ch. 9.']
  ],
  numbers: ['Rehab: non-weight-bearing 4 weeks, motion up to 90° in a brace, full weight at 4 weeks, jogging about 4 months, release at 6 months (AANA Knee ch. 9).', 'Sutures: 8–10 (AANA Knee ch. 9).', 'Early series up to 50% complications (AANA Knee ch. 9).'],
  key: [
    ['Bone fixation is advised by AANA ch. 9. Atlas ch. 2 found no difference between soft-tissue and bone fixation.', 'The two sources disagree, and both are shown.'],
    ['Lateral: dovetail or bone bridge. Medial: two bone plugs.', 'AANA Knee ch. 9.'],
    ['Sutures: inside-out at the back and middle, outside-in at the front.', 'AANA Knee ch. 9.']
  ],
  glance: [
    cards('Who', ['Activity', 'Yes', 'Pain, little meniscus, stable, grade III or less', 'ok'], ['Ban', 'No', 'Advanced arthritis, infection, synovial disease', 'danger']),
    sequence('Operation', 'Size the graft', 'Prepare the bone bed', 'Pass the graft', 'Fix bone, then suture the rim', 'Brace and rehab'),
    dodont(['Choose a slightly larger graft', 'Treat laxity or malalignment at the same time'], ['Transplant at the first meniscectomy', 'Use a lyophilised graft'])
  ],
  mistakes: [
    ['Offering a transplant too early', 'ESSKA 2019 says not at the first partial meniscectomy.', 'Consider it for a painful, meniscus-deficient knee after failed surgery.'],
    ['Ignoring laxity or alignment', 'Both are controversial or need correction.', 'Address them at the same time, as AANA ch. 9 describes.'],
    ['A graft that is too small', 'About 7% shrinkage is expected.', 'Size by the plateau length and go slightly larger.']
  ],
  from: 'AANA Knee ch. 9 (Carter); Atlas ch. 2; ESSKA 2019; DeLee & Drez ch. 96.',
  refs: ['aana-knee-ch9', 'atlas-knee-ch2', 'esska-meniscus-2019', 'delee-4e-ch96', 'kim-2021-ch21', 'kim-2021-ch22'],
  verify: [
    'AANA ch. 9 (cartilage no worse than grade III, under 55) is more permissive than Kim ch. 21 (grade II or less, ideal under 50). Both are shown in the Kim part. Complications are 21.3% in AANA (a meta-analysis) and 13.9% in Kim (a different review).',
    'The delayed rehab in Kim ch. 22 comes from the authors’ own comparison (one group, not a trial). The 10- and 15-year survival figures (73.5% and 60.3%) are quoted second-hand in ch. 22.',
    'AANA ch. 9 advises bone fixation. Atlas ch. 2 found no difference between soft-tissue and bone fixation. Both are shown.',
    'Failed repair: no source we opened describes a revision repair technique. AANA ch. 7 says an infected repair can be washed out with implants left in place (higher failure). AANA ch. 6 lists a previously failed repair as an indication for partial meniscectomy. ESSKA 2019 says partial meniscectomy if a radial repair retears. This is a gap.',
    'The Atlas text mentions cryopreserved and fresh-frozen options. We show the AANA preference for fresh-frozen.'
  ],
  parts: [
    { id: 'who', title: 'Who, and what graft', blocks: [
      quickFig('scopy-k-9_1', 'A fresh-frozen lateral meniscal allograft from a tissue bank.', A9('9-1', '116')),
      fig('scopy-k-9_2', 'A meniscus-deficient lateral compartment.', A9('9-2', '120')),
      facts(
        ['Indications: most of the meniscus excised, pain in that compartment, cartilage no worse than grade III, no laxity, usually under 55.', 'AANA Knee ch. 9.'],
        ['Fresh-frozen is the commonest. Lyophilisation is not advised. Use AATB-certified banks and a donor under 45.', 'AANA Knee ch. 9.'],
        ['Sizing: Pollard X-ray method. A 5% difference is acceptable.', 'AANA Knee ch. 9.']
      ),
      link('/topic/scopy-meniscus-decide-guide', 'Repair, trim or leave')
    ] },
    { id: 'technique', title: 'Technique', blocks: [
      fig('scopy-k-9_3', '(A) A dovetail drill guide on an osteotome. (B) The arthroscopic view of the first channel being drilled.', A9('9-3', '121')),
      fig('scopy-k-9_4', 'A rasp completes the tibial preparation.', A9('9-4', '122')),
      fig('scopy-k-9_5', 'The channel is finished and ready for the graft.', A9('9-5', '122')),
      fig('scopy-k-9_8', 'The graft in a sizing block, with a press-fit check.', A9('9-8', '125')),
      fig('scopy-k-9_9', 'The reduced graft with a reduction suture.', A9('9-9', '125')),
      fig('scopy-k-9_10', 'A completed double bone plug for a medial allograft.', A9('9-10', '127')),
      fig('scopy-k-9_11', 'The tibial plateau with bone plugs and the first fixation of a medial graft.', A9('9-11', '128')),
      facts(
        ['Lateral: a dovetail bone-bridge technique.', 'AANA Knee ch. 9.'],
        ['Medial: a double bone plug. 60° pin, 7-mm tunnel, plug trimmed to 6×8 mm (back) and 8×10 mm (front).', 'AANA Knee ch. 9.'],
        ['Suture the back and middle inside-out and the front outside-in, with 8–10 sutures.', 'AANA Knee ch. 9.'],
        ['With an ACL reconstruction, prepare the bone first and graft the meniscus first if they overlap.', 'AANA Knee ch. 9.']
      )
    ] },
    { id: 'after', title: 'After, and results', blocks: [
      facts(
        ['Non-weight-bearing for 4 weeks, a brace with motion up to 90°, full weight at 4 weeks, jogging at about 4 months, release at 6 months.', 'AANA Knee ch. 9.'],
        ['Meta-analysis: complications 21.3%, graft tear 8.2%. Early series reached 50%. Immune reaction about 1%.', 'AANA Knee ch. 9.'],
        ['10-year survival: medial 74.2%, lateral 69.8%.', 'AANA Knee ch. 9.']
      )
    ], more: [
      pearl('Transplant is a salvage operation. The better answer is to save the meniscus in the first place.')
    ] },
    { id: 'failed', title: 'When a repair fails', blocks: [
      warn('This is a gap. None of our sources describes how to revise a failed repair.'),
      facts(
        ['After a failed radial repair with a retear, partial meniscectomy is advised.', 'ESSKA 2019.'],
        ['Consider partial meniscus substitution after failed meniscus surgery (grade A).', 'ESSKA 2019.'],
        ['A previous failed repair is an indication for partial meniscectomy.', 'AANA Knee ch. 6.'],
        ['After an infected repair, wash out urgently and leave the implants. The failure rate is higher.', 'AANA Knee ch. 7.']
      )
    ] },
    { id: 'kim', title: 'A textbook view: Kim 2021 (ch. 21 and 22), beside AANA', blocks: [
      p('Kim chapter 21 (Bin) covers who, which graft and results. Chapter 22 (Lee, Lee, Kim) covers a slower rehab plan meant to stop the graft pushing out. AANA ch. 9 comes first on this page. Where Kim is stricter or different, both are shown.'),
      table('AANA ch. 9 and Atlas (above), and Kim beside them', ['Question', 'AANA ch. 9 and above', 'Kim 2021 (ch. 21 and 22)'], [
        ['Age', 'Usually under 55', 'Ideal: active, under 50. The upper limit is 50–55, and age alone is not an absolute bar.'],
        ['Cartilage', 'No worse than grade III', 'Ideal: Outerbridge grade II or less. Grade III–IV was a bar in the past. Some recent series did well with a cartilage procedure done at the same time, but survival is worse. Treat it as a salvage for young patients with no other option.'],
        ['Joint space', 'Not covered', 'At least 2 mm on a standing AP film and a 45° flexed PA film (Rosenberg view).'],
        ['Alignment', 'Treat malalignment at the same time', 'Do not do a lateral transplant in a valgus knee or a medial one in a varus knee. If the weight-bearing line falls in the affected compartment, correct to neutral or a little over, before or at the same time.'],
        ['Other surgery done with it', 'ACL, osteotomy or cartilage repair often go with it.', 'In one review, over half had another procedure: cartilage 45%, ACL 37%, osteotomy 13%. Fix instability first or at the same time.'],
        ['Absolute bars', 'Advanced arthritis, infection, inflammatory arthritis, synovial disease, obesity', 'Inflammatory arthritis, past infection of the knee, and skeletal immaturity.'],
        ['No symptoms', 'Not covered', 'No routine prophylactic transplant. Check cartilage by imaging and follow up, since mild symptoms do not prove good cartilage.'],
        ['Graft size', 'Pollard X-ray method, go slightly larger. Medial 80% and lateral 70% of plateau length.', 'The same Pollard method and percentages. A 5–10% size difference is well tolerated. Oversize rather than undersize. MRI or CT sizing is more exact, and the other knee can be scanned if the rim is gone.'],
        ['Graft type', 'Fresh-frozen from a certified bank. Lyophilised not advised.', 'Agrees: fresh-frozen, non-irradiated is the commonest. Freeze-dried grafts shrank and failed more, and needed irradiation. Cryopreserved: only 4–54% of cells live. Fresh (viable) grafts must go in within 14 days.'],
        ['Fixation', 'Bone fixation advised (AANA); no difference in the Atlas.', 'No proven difference. Bone fixation has slightly better lab properties and fewer problems, and is used more widely.'],
        ['Results', '10-year survival 74.2% medial, 69.8% lateral. Complications 21.3%.', '35 studies, 1332 patients, 5.1 years: Lysholm 55.7 to 81.3, IKDC 47.0 to 70.0, Tegner 3.1 to 4.7. Failure 10.6% at 4.8 years and complications 13.9%. Survival 73.5% at 10 years and 60.3% at 15 years (a review quoted in ch. 22). Scores drift down over time.'],
        ['Graft check', 'Not covered', 'Scores do not show the state of the graft. Use MRI or second-look arthroscopy. In 110 knees with bone fixation: satisfactory 81.8%, fair 7.3%, poor 10.9%.']
      ], 'Source: AANA Knee ch. 9; Atlas ch. 2; Kim JG (ed), Knee Arthroscopy 2021, ch. 21 (Bin) and ch. 22 (Lee).'),
      fig('scopy-kim21_4', 'Pollard sizing: the meniscal width is measured on the AP film (peak of the tibial eminence to the edge of each plateau), and the length on the true lateral film from the plateau length.', K21('4', '256')),
      p('Graft extrusion is when the graft sits outside the edge of the plateau on a mid-coronal MRI. Kim ch. 22 calls it pathological above 3 mm. A meta-analysis it quotes found a mean of 3.2 mm with bone fixation, and above 3 mm in about half of all transplants. The chapter argues that a slower rehab protects the graft.'),
      table('Rehab in the two sources', ['', 'AANA ch. 9', 'Kim ch. 22: usual plan', 'Kim ch. 22: delayed plan'], [
        ['Immobilised', 'Brace, motion up to 90°', 'Long-leg splint 1 week, then a hinged brace to 7 weeks', 'Long-leg cast in extension for 3 weeks, then an unloading brace for 9 weeks'],
        ['Weight', 'Non-weight-bearing 4 weeks', 'Partial weight for 6 weeks', 'Toe-touch for 3 weeks, then partial; full weight by week 6'],
        ['Full motion', 'Up to 90° early', 'At 6 weeks', 'At 12 weeks: 120° for lateral, full for medial'],
        ['Running', 'Jogging about 4 months', 'Light running at 12 weeks', '4–5 months'],
        ['Sport', 'Release at 6 months', 'At 6 months', '7–9 months']
      ], 'Source: AANA Knee ch. 9; Kim ch. 22 (Table 1). The delayed plan is the authors’ own.'),
      fig('scopy-kim22_3', 'Delayed rehab: (a) no extrusion just after a lateral transplant; (b) none at 26 months.', K22('3', '268')),
      fig('scopy-kim22_4', 'Usual rehab: (a) no extrusion at first; (b) the graft has pushed out (arrow) at 24 months.', K22('4', '268')),
      pearl('Kim’s extra rule: no open-chain hamstring curls beyond 90° under load until 12 weeks, because the hamstring and popliteus pull the graft backward (Kim 2021, ch. 22).')
    ] },
{ id: 'aana-steps', title: 'The operation, step by step (AANA)', refs: ['aana-knee-book'], blocks: [
      p('Arthroscopically Assisted Meniscal Transplantation. Steps from AANA Knee ch. 9 (Courtesy: AANA Advanced Arthroscopic Surgical Techniques, The Knee, Ryu and Angelo eds, SLACK 2015).'),
      p('Portals, Incisions, and Arthroscopic Preparation'),
      how([ 'Once the patient is prepped and draped, the arthroscopic portal opposite of the involved compartment should be made first.', 'A spinal needle is used to make certain that the working portal is directly in line with the horn attachments and ease in making the channel straight rather than have some obliquity. The arthrotomy will incorporate this portal in the later stages of the procedure. Diagnostic arthroscopy is then performed to evaluate the status of the articular cartilage, cruciate ligaments, and confirm meniscal deficiency (Figure 9-2). The meniscal allograft should not be opened until the patient is confirmed to be an appropriate candidate. Any meniscus remaining should be debrided to an outer rim of 1 to 2 mm, leaving a vascular source for healing and a reference for graft position. If possible, the anterior and posterior horn attachments should be preserved to serve as guides for the drilling of the tunnels/channel. A limited notchplasty should be performed if there is any difficulty with visualization of the posterior attachment.' ],[ 'For passage of the graft, a mini-arthrotomy is performed adjacent to the patellar tendon on the affected side and in line with the insertion sites of the anterior and posterior horns.', 'An additional posteromedial or posterolateral incision is necessary for retrieval of sutures.' ],[ 'Lateral: Dovetail Technique Recipient Bed Preparation' ],[ 'The dovetail technique is preferred for lateral meniscus transplantation.', 'Initial preparation is the same whether medial or lateral as well as dovetail or bone plug. Complete visualization of the meniscal remnant and horn attachments are necessary, and a small notchplasty may be needed to see the entire posterior root. Anatomic placement of the bony bridge is imperative to prevent extrusion of the meniscal allograft. 22 Once the attachments are identified, a 4-mm burr' ]),
      p('Allograft Preparation'),
      how([ 'The meniscal allograft is typically sent by the tissue bank as a hemitibial plateau with the meniscus.', 'It is imperative to see the entire horn attachments for proper bone cuts; thus, any excess soft tissue should be removed. The allograft bone should then be cut in an AP plane to the ends of the attachments. The end of the channel rasp is used to mark an outline of the desired dovetail design onto the ends of the bone as a reference for placing the graft in an upside-down position in the holding device (Figure 9-6). Three cutting jigs and an oscillating saw are used to complete the graft preparation. The first is a vertical cut on the medial aspect of the graft (Figure 9-7A). Often, this is already precut during the meniscal allograft processing. Next, the inferior cut is made in orientation to match the depth of the slot (Figure 9-7B). Finally, the third cutting guide is used to' ],[ 'A' ]),
      how([ 'B' ],[ 'C' ]),
      p('Meniscus Implantation'),
      how([ 'The reduction suture is passed out through the posterolateral incision for application of gentle traction once the graft is inserted into the tibial channel.', 'If needed, a bone tamp can be used to gently push the bone block further into the knee until contact with the posterior wall of the tibia (Figure 9-9). At this point, the anterior arthrotomy is closed to prevent fluid extravasation, and the rest of the meniscus sutured. Various techniques can be used, but the surgeon’s preference for repairing a bucket handle meniscus tear is common. If only all-inside technique is used, special attention needs to be made to ensure that the graft is not extruded outward when tightening the fixation device. The author’s preference is inside-out sutures for the posterior and middle horns and outside-in for the anterior horn. All-inside sutures will be used at the most posterior aspect if additional fixation near the root is needed. Absorbable and nonabsorbable sutures can be used, as second-look arthroscopies have shown that healing of the graft has not been a common problem. Usually, 8 to 10 sutures are required to completely secure the graft.' ],[ 'Medial: Double Bone Plug Technique (Video) Recipient Bed Preparation' ],[ 'An ACL guide set at 60 degrees is used to place a guide pin into the anatomic posterior horn insertion of the old meniscus.', 'A steep angle is selected to assist in reducing the plug, similar in reason to the tibial tunnel during posterior cruciate ligament surgery. The tibial tunnel is then drilled to a diameter of 7 mm, with the 1-mm difference allowing easy placement of the bone plug. A shuttle suture is passed up the tibial tunnel, retrieved, and brought out of the knee. Although the suture can be removed through the scope portal, the author has found it easy to make the anterior arthrotomy prior to bringing the suture out. Often, soft tissue can be entrapped between the suture and a subsequent arthrotomy incision, which may impede bringing the graft into the knee. A posteromedial incision is then made and dissected down to the capsule in the same manner as one would for a medial meniscus repair using inside-out sutures. Allograft Preparation' ],[ 'Initial graft preparation is similar to that of the lateral side, with any remaining capsular tissue attached to the meniscus removed to ensure complete visualization of the horn attachments.', 'They are then marked for size and planned orientation. Typically, an 8-mm coring reamer will encompass the horn attachment. The posterior bone plug is performed first, with a 0.062-in K-wire passed to enter the center of the attachment at a roughly a 60-degree angle to mimic the angle of the tibial tunnel. A collared pin is placed into the pilot hole, and the 8-mm coring reamer is used to create a bone plug. The bone plug end is then trimmed to be 6 mm in diameter and 8 mm in length. The size has been found to sufficiently secure the attachment but not be too large to impede reduction of the plug. Although a 6-mm coring reamer can be used, the author has found it easier to use the slightly larger corer to ensure fully encompassing the attachment and that it is less likely to damage the plug during harvest. The anterior horn is obtained in a similar fashion, but the plug is maintained at an 8-mm diameter and 10-mm length because reduction is not difficult. To insert and secure the posterior bone plug, a 2-0 nonabsorbable suture is passed up through the bone plug, sutured through the meniscal horn attachment, and brought back down the plug. It is imperative to include the edge of the meniscus during the suturing to add additional strength to the suture because the bone plug can be disrupted if pulled forcefully by itself. The anterior bone plug can be secured using the same suturing technique or placed in press-fit means, which are described later. As with the dovetail technique, a polydioxanone suture is placed through the meniscus to function as a reduction suture (Figure 9-10). Meniscus Implantation' ],[ 'The meniscus reduction sutures are passed into the knee and retrieved through the posteromedial incision using open-ended needles and inside-out technique.', 'The posterior bone plug suture is placed through the tibial tunnel suture and subsequently brings the bone plug suture out the tibial tunnel entrance. The surgeon applies gently on the bone plug suture and uses his or her index finger to carefully reduce the plug and bring the meniscus into the knee. At the same time, an assistant uses light tension on the reduction suture to help bring the meniscus into the knee, which also prevents the graft from flipping over.' ],[ 'Although the anterior plug can be placed right after the posterior plug, it is the author’s preference to place a posterior then medial suture for initial fixation before securing the anterior horn.', 'The author has found that by suturing the graft in this manner, the graft position is more adaptable to any differences between the graft and host (Figure 9-11). For example, if the anterior plug is secured first and the placement is incorrect, the difference needs to be made when suturing the remaining meniscus. It can thus result in a graft that is extruded outward or one in which there may be excess tension on the repair. If the preliminary fixation is done posterior then middle, it is much easier to make adjustments for the anterior bone plug placement.' ],[ 'Once the anterior bone plug site is determined, a guide pin is placed and overreamed with an 8-mm drill to a depth of 1 cm.', 'The anterior bone plug can be secured with a suture or can be press-fit. Until experience is gained, it is wise to use a suture because ensuring a secure press-fit has a learning curve. If the graft is to be secured with a bone plug stitch, a small hole to accommodate a suture-passing device is made in the anterior tibia and the plug sutures brought down reducing the plug into the socket. The sutures from the 2 plugs are then tied to one another for fixation. With the press-fit method, the tibia socket is made 1 to 2 mm less deep, and a tamp is used to compress the plug into the socket. The suture for the posterior plug is tied down at tibia opening once it has been reduced. The author has found that a simple, inexpensive polyethylene button serves just as well as a more expensive fixation device. Subsequent suturing of the meniscus is the same as previously described for the dovetail method.' ]),
      p('Concomitant Procedures'),
      how([ 'Combined Anterior Cruciate Ligament Reconstruction and' ],[ 'Meniscal Transplantation' ],[ 'The main concern when reconstructing an ACL in conjunction with a meniscal allograft is the tibial tunnels/channel preparation.', 'If a bone bridge technique is used on the medial side, there can be a small area of overlap with the channel and the tibial ACL tunnel. Therefore, all bone preparation should be completed prior to either graft placement. If there is any overlap, the' ],[ 'If the double bone plug technique is used in conjunction with an ACL, overlap of tunnels should not occur if proper technique is used.', 'Some tips can help to further limit the risk. If the tibia is small, then the meniscus tunnel is drilled more midline and the ACL slightly more medial than usual to enable more cortical bone between the drill holes. If the ACL tunnel appears to be in close proximity to the anterior horn attachment, the plug socket can be drilled at a slight lateral angle to have it directed away from the tibia tunnel.' ],[ 'For lateral meniscal allografts, overlap of the ACL tunnel of bone channel should not occur if placed properly.', 'In the event an error occurs, it should be addressed in the same manner as noted for a bone bridge graft placed on the medial side. High Tibial Osteotomy and Meniscal Transplantation' ],[ 'Osteotomies are typically performed when the mechanical alignment is toward the involved compartment by more than a few degrees greater than the contralateral knee.', 'All aspects of the meniscal portion of the procedure, except placement of the graft, are completed prior to the osteotomy and its fixation. When performing a bone bridge allograft, if the osteotomy is made as inferior on the tibia as possible, the plate and screws should be distal enough to not have overlap with the channel. If the bone plug technique is used, the posterior tunnel should be drilled as steep of an angle on the tibia as possible. It helps keep the tunnel more posterior and decreases the risk of overlap with the osteotomy screws. If there is a concern of overlap, keep the drill for the meniscus inserted in the bone tunnel to identify its location when the osteotomy screws are placed.' ],[ 'Articular Cartilage Repair and Meniscal Transplantation' ],[ 'As noted under Indications, if there is an isolated defect that can be addressed with a cartilage repair/restoration procedure, the patient may still be a candidate for a meniscal allograft.', 'Typically, they are performed in conjunction with one another. Because many of the cartilage techniques have fixation methods that are not initially durable and are thus at risk for disruption, the meniscal allograft is commonly completed first.' ])
    ] }
  ]
});
