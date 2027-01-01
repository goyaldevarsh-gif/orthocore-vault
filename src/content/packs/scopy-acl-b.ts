import { AANA_KNEE_FIG, ATLAS_KNEE_FIG, KIM_FIG, RANDELLI_FIG } from '../courtesy';
import { cards, dodont, facts, fig, how, link, p, pack, pearl, quickFig, sequence, table, warn } from './kit';

const K11 = (f: string, pg: string) => KIM_FIG(11, 'Park J-Y, Yoon KH', f, pg);
const A3 = (f: string, pg: string) => ATLAS_KNEE_FIG(3, 'Prejbeanu R, Vermesan D', f, pg);
const A27 = (f: string, pg: string) => AANA_KNEE_FIG(27, 'Smith PA', f, pg);
const A28 = (f: string, pg: string) => AANA_KNEE_FIG(28, 'Metzler AV, Brunkhorst J, Johnson DL', f, pg);
const DEL = (f: string, pg: string, orig: string) => `Courtesy: DeLee JC, Drez D Jr, Miller MD (eds). DeLee & Drez’s Orthopaedic Sports Medicine, 4th ed (Elsevier, 2015), chapter 135, Fig. ${f}, p. ${pg}. Original: ${orig}`;
const R24 = (f: string, pg: string) => RANDELLI_FIG(24, 'Seil R, Coquay J, Hoffmann A, Chotel F', f, pg);
const MIL = 'Milewski MD, Beck NA, Lawrence JT, et al. Clin Sports Med 2011;30(4):801–810.';

/* ------------------------------------------------------------------ K25 */
export const scopyAclAllInside = pack({
  id: 'scopy-acl-allinside-guide', title: 'All-Inside ACL Reconstruction and ACL Repair', place: 'scopyKneeAcl', updated: '2026-12-23',
  summary: 'The sockets-not-tunnels operation with a closed graft loop, its length rule and bail-outs, and primary repair of a proximal tear with augmentation',
  aliases: ['internal brace', 'ACL augmentation', 'ACL primary repair', 'suture tape augmentation', 'all inside ACL', 'ACL sockets', 'retrograde reamer', 'suspensory button femur tibia', 'graft length rule', 'bottoming out', 'ACL repair', 'proximal ACL tear repair', 'off the wall tear', 'ACL suture repair', 'ACL repair with augmentation', 'closed loop graft', 'GraftLink'],
  badges: ['AANA Knee ch. 27', 'AANA Knee ch. 23'],
  basis: 'AANA Knee ch. 27 (Smith) and ch. 23 (Shelton, Mathis). Devices described by the authors are named in neutral terms here.',
  tagline: 'All-inside means two sockets and a graft that never leaves the bone. The rule to remember: socket depths plus the space between them must be at least 5 mm longer than the graft.',
  stats: [
    ['5 mm', 'Spare length needed: sockets + joint gap must exceed the graft by this much', 'danger', 'AANA Knee ch. 27, pearl 1. If not, the graft bottoms out and stays slack.'],
    ['7 mm', 'Depth stop on the retrograde cutter protects the tibial cortex', 'op', 'AANA Knee ch. 27.'],
    ['3 months', 'Running. Sport not before 6 months', 'ok', 'AANA Knee ch. 27.']
  ],
  look: [
    ['Is the graft long enough for the two sockets and the gap?', 'AANA Knee ch. 27: measure the socket depths and the distance between them first.'],
    ['Any age may be suitable. An all-epiphyseal version spares the growth plates.', 'AANA Knee ch. 27, indications.']
  ],
  act: [
    ['Use a cannula in the medial portal when you pass sutures and graft.', 'AANA Knee ch. 27: the fat pad traps sutures and makes passage hard.'],
    ['Cycle the knee after fixing each side, and retension.', 'AANA Knee ch. 27 pearl 5.'],
    ['Do the final tibial fixation with the knee in full extension.', 'AANA Knee ch. 27: to avoid a permanent loss of extension.']
  ],
  flags: [
    ['A socket that breaks through the cortex needs a bigger button.', 'AANA Knee ch. 27: use an extender button on the femur, or a larger round button on the tibia.'],
    ['Graft too long: it cannot be tensioned.', 'AANA Knee ch. 27: bail out by removing the tibial button and making a full tibial tunnel.'],
    ['Suture repair of the ACL is for the proximal tear with good tissue only.', 'AANA Knee ch. 23.']
  ],
  numbers: ['Femoral socket centre about 43% of the distance from the proximal over-the-top cartilage edge (AANA Knee ch. 27).', 'ACL repair: use 4 or 5 sutures in the ligament (AANA Knee ch. 23).', 'ACL repair rehab: full weight at 6 weeks, straight running at 3 months, cutting at 6 months (AANA Knee ch. 23).'],
  key: [
    ['It is the most minimally invasive route if pain is an issue.', 'AANA Knee ch. 27, indications.'],
    ['It suits revision, because the buttons fix both ends away from old tunnels.', 'AANA Knee ch. 27, indications.'],
    ['Repair, not reconstruction, only for proximal tears with good tissue.', 'AANA Knee ch. 23: midsubstance tears and distal avulsions are controversial.']
  ],
  glance: [
    cards('Two techniques', ['Anchor', 'All-inside', 'Sockets, closed graft loop, buttons', 'op'], ['Link', 'Primary repair', 'Proximal tear, good tissue, suture plus augmentation', 'info']),
    sequence('All-inside', 'Plan the length', 'Femoral socket (outside-in or medial portal)', 'Tibial socket (retrograde cutter)', 'Pass graft with a cannula', 'Fix and cycle the femur', 'Fix the tibia in extension'),
    dodont(['Check the 5-mm rule', 'Use a portal cannula'], ['Tension the tibial side with the knee bent', 'Leave the sutures tangled in the fat pad'])
  ],
  mistakes: [
    ['Forgetting the length rule', 'A graft longer than the space leaves it slack and impossible to tension.', 'Add the socket depths and the joint gap, and keep at least 5 mm spare.'],
    ['Passing the graft without a cannula', 'The fat pad traps the sutures and blocks passage.', 'Put a cannula in the medial portal before you pass.'],
    ['Fixing the tibia with the knee flexed', 'The graft ends up too tight and extension is lost for good.', 'Cycle the knee and make the final tibial fixation in full extension.']
  ],
  from: 'Smith PA, AANA Knee ch. 27; Shelton W, Mathis T, AANA Knee ch. 23.',
  refs: ['aana-knee-ch27', 'aana-knee-ch23'],
  verify: [
    'The chapter describes the author’s own devices (a retrograde cutter, a self-flipping femoral button and a tibial button). We describe them in plain terms and leave out brand names.',
    'The femoral socket centre at 43% is the author’s method, based on a published cartilage-landmark study, which we did not open.',
    'Only one author’s results appear in these chapters. We found no head-to-head trial in what we opened.',
    'ACL repair (ch. 23) is the author’s technique with augmentation. It is not a widely accepted routine. We have not found data on its failure rate.'
  ],
  parts: [
    { id: 'allinside', title: 'The all-inside technique', blocks: [
      quickFig('scopy-k-27_7', 'The femoral guide on the footprint, seen through the anteromedial portal. The central ring is the socket size, the outer sleeve is larger.', A27('27-7', '380')),
      facts(
        ['Indications: ACL tears with instability in active people, any age, soft tissue autograft or allograft, revisions, and when pain matters most.', 'AANA Knee ch. 27.'],
        ['Position: supine, foot on a bed, lateral post, no tourniquet needed. Fluid by a pump at 40 mm Hg.', 'AANA Knee ch. 27.'],
        ['The femoral socket centre is about 43% of the distance from the proximal over-the-top cartilage edge to the distal articular margin, and 2 mm from the posterior margin.', 'AANA Knee ch. 27.'],
        ['Drill the tibial socket depth with a stop, leaving a bone bridge of 7 mm.', 'AANA Knee ch. 27.']
      ),
      fig('scopy-k-27_8', 'The femoral guide on a right knee at 90° of flexion: 20° from the transepicondylar axis (A) and 60° in the coronal plane (B).', A27('27-8', '381'))
    ] },
    { id: 'tension', title: 'Length, bail-outs and fixation', blocks: [
      warn('Add the femoral socket depth, the tibial socket depth and the joint gap. This must be at least 5 mm more than the graft, or the graft will bottom out.'),
      facts(
        ['Passing suture: put a cannula in the medial portal first.', 'AANA Knee ch. 27.'],
        ['Mark the shortening sutures with the measured socket distance to help the femoral button flip and sit flat on the bone.', 'AANA Knee ch. 27.'],
        ['Cycle the knee after the femoral fixation, retension, then fix the tibial side with the knee in full extension.', 'AANA Knee ch. 27.'],
        ['Bail-outs: graft too long, remove the tibial button and make a full tunnel. Cortex broken, use an extender button on the femur or a larger button on the tibia.', 'AANA Knee ch. 27.'],
        ['DVT: patients at higher risk are given aspirin until fully weight bearing.', 'AANA Knee ch. 27.']
      )
    ], more: [
      table('Rehabilitation (AANA Knee ch. 27)', ['When', 'What'], [
        ['Recovery room', 'Continuous passive motion starts. Next day: physical therapy and quadriceps sets.'],
        ['10–14 days', 'Bicycle'],
        ['About 2 weeks', 'Off crutches once leg control is good. Longer after a difficult meniscal repair.'],
        ['3–4 weeks', 'Closed-chain exercises'],
        ['3 months', 'Running'],
        ['6 months or later', 'Sport after functional tests']
      ], 'Source: AANA Knee ch. 27.')
    ] },
    { id: 'repair', title: 'Primary repair of a proximal tear', blocks: [
      facts(
        ['Indication: a proximal (“off-the-wall”) tear with good-quality tissue.', 'AANA Knee ch. 23.'],
        ['Controversial: midsubstance tears and distal avulsions.', 'AANA Knee ch. 23.'],
        ['Use 4 or 5 sutures through the ligament. Pass them through a front cannula so they do not cross or drag capsule in.', 'AANA Knee ch. 23.'],
        ['Drill tunnels outside-in so the intact fibres are not damaged. Use an absorbable interference screw, because a metal one cuts the sutures.', 'AANA Knee ch. 23.'],
        ['Rehabilitation as for a standard ACL. Early weight bearing and motion are safe. Full weight at 6 weeks, running at 3 months, cutting at 6 months.', 'AANA Knee ch. 23.'],
        ['Risks: sutures pulling out, failure of the augmentation graft, no healing to bone, and donor-site problems.', 'AANA Knee ch. 23.']
      ),
      pearl('Repair keeps the ACL, but only the right tear is suited. When in doubt, reconstruct.')
    ] },
{ id: 'aana-steps', title: 'The operation, step by step (AANA)', refs: ['aana-knee-book'], blocks: [
      p('Arthroscopic Anterior Cruciate Ligament Repair. Steps from AANA Knee ch. 23 (Courtesy: AANA Advanced Arthroscopic Surgical Techniques, The Knee, Ryu and Angelo eds, SLACK 2015).'),
      how([ 'After careful examination under anesthesia, routine arthroscopy is performed through standard portals.', 'The ACL is visualized and probed to assess its potential for repair (Figure 23-5). Only tears in the proximal portion of the ligament should be considered for repair. All other pathology should be corrected prior to proceeding with the ACL repair. The authors prefer a 7-mm quadriceps tendon graft, which is harvested after confirmatory arthroscopy. Four or 5 simple sutures are then placed in the ligament with an intra-articular suture device. The ends of each suture are held in 2 groups that will be passed separately (Figure 23-6). An accessory incision is made on the posterolateral aspect of the knee, and a rear-entry ACL guide is placed into the knee from the over-the-top position approximately 8 mm anterior to the back of the notch in the femoral footprint of the ACL. A guide pin is placed into the joint from outside-in and is over-reamed with a 7-mm reamer into the femoral footprint of the ACL. The rear-entry hook is then passed through the anterolateral portal into the knee and over the top of the lateral femoral condyle. A loop suture is passed into the joint with this hook and is used to pull the sutures exiting the posterior portion of the ligament over the top of the lateral femoral condyle. The anterior sutures are then pulled' ]),
      p('Arthroscopic All-Inside Anterior Cruciate Ligament Reconstruction. Steps from AANA Knee ch. 27 (Courtesy: AANA Advanced Arthroscopic Surgical Techniques, The Knee, Ryu and Angelo eds, SLACK 2015).'),
      p('Femur and Tibia'),
      how([ 'The illustrated case is a right knee done with a sterile, prefabricated soft tissue Allograft GraftLink (LifeNet Health) 70 mm in length and 10.5 mm in diameter.', 'The Allograft GraftLink is assembled on the back table, placing a TightRope RT on the femoral side and a No Button Loop on the tibial side. There are 2 free suture ends in the tibial side of the graft that are left in place to use on the tibial side for backup fixation. The femoral socket is localized by use of a CaliBlator device, which allows for distance measurement from the proximal articular cartilage margin near the over-the-top position to the distal articular surface margin using accepted referencing based on a 90-degree knee flexion arthroscopic view (Figure 27-6). This device is calibrated in 2-mm increments, and the author uses data from the meta-analysis done by Piefer et al 26 to localize the femoral socket center point approximately 43% of the distance from the proximal articular cartilage landmark at the over-the-top position. In addition, the author strives for the posterior socket margin to be 2 mm from the posterior lateral femoral articular surface as the CaliBlator has a 7-mm bend for this purpose. The CaliBlator is also a radiofrequency device that allows for simple marking of this determined point. There are different aiming guides that can be used to drill the FlipCutter from the lateral femur to this centering point in the joint, but the author prefers the 6-9 guide. The inner diameter of this guide positioned on the femur from the anterolateral portal represents a 6-mm-diameter socket, and the outer guide is 9 mm, which allows for a good visual reference as to where the femoral socket will be located (Figure 27-7). In terms of orientation for drilling with the FlipCutter, the guide is positioned 60 degrees perpendicular to the femoral anatomic axis and 20 degrees relative to the transepicondylar axis (Figure 27-8).27' ],[ 'An inherent advantage of the FlipCutter technique is that the femoral socket can easily be lengthened by changing the guide sleeve angle to be more vertical in the coronal plane, which cannot be done with anteromedial portal drilling of the femoral socket.', 'Prior to drilling, the femoral intraosseous distance can be measured off the guide sleeve. It is helpful to predrill with a stiffer 3.5-mm pin to prevent migration of the FlipCutter; then, the guide sleeve is tapped in the lateral cortex 7 mm, followed by drilling with the FlipCutter. As noted previously, the author’s preferred femoral socket position is slightly proximal to the center position, referring to the point A B C D' ]),
      how([ 'Prior to creating the tibial socket, the intra-articular distance for the ACL graft is measured with the intra-articular measuring device.', 'This distance is then added to the depth of the femoral socket created and referenced to the length of the GraftLink construct to determine the desired depth of the tibial socket. The next step is reaming the tibial socket. Again, the FlipCutter is used with the tibial aiming device. The author’s preferred position is just anteromedial to the normal ACL center. In most cases, there are native ACL fibers from the tibial footprint here still present that can be used for orientation. The one constant landmark to reference is the anterior horn of the lateral meniscus, and the author strives for approximately three-quarters of the tibial socket to be anterior to the posterior margin of the anterior horn attachment point, representing more of an anteromedial bundle attachment location on the tibia. The CaliBlator can also be used to mark the desired centering point for the tibial socket to facilitate positioning the tibial aiming device. Just as with the femur, the tibial intraosseous distance is measured to know the limit of tibial socket depth. The guide pin is predrilled with the stiffer 3.5-mm pin, and then the guide sleeve is tapped in 7 mm through the tibial cortex. The FlipCutter pin is drilled in to the joint and flipped to retroream the tibial socket, always leaving a 7-mm bone bridge on the tibial cortex to ensure suspensory cortical fixation with the TightRope. This tibial socket depth is generally at least 5 mm greater than the desired graft length in the tibia, which allows for graft tensioning so that the graft does not bottom out. Final tibial socket position is still well within the tibial footprint, even with this slightly more anteromedial position (Figure 27-10).' ],[ 'On the tibial side, a #2 TigerStick suture in its red sheath is passed into the joint.', 'Prior to retrieving this tibial socket suture, the author always places a PassPort cannula in the anteromedial portal to prevent a soft tissue bridge during graft passage, which can be disruptive to the flow of the procedure if it were to occur.' ],[ 'Graft passage is straightforward.', 'The FiberStick suture—“F” for femur—is pulled out of the PassPort cannula, followed by the TigerStick suture—“T” for tibia. First, the TightRope RT' ],[ 'On the tibial side, when using the No Button TightRope, which the author finds easier than the TightRope RT here, it is important to protect the loop during passage.', 'A simple luggage tag– type suture with a 0 FiberWire is placed at the base of the loop. Then, this suture and the 2 free suture ends from the tibial side of the GraftLink construct are passed through the TigerWire loop and pulled out of the small anterior tibial incision. This of course is through the PassPort cannula also passing the graft into the tibial socket. Now, the shortening strands are delivered out with the No Button loop, and the 0 FiberWire suture is removed from the loop. The ABS button (12-by-8 mm) is assembled to the No Button loop to create a regular TightRope, and the shortening sutures are pulled in an alternating fashion down toward the tibia. Before final seating of the button down to the bone, the sutures in the tibial end of the graft are passed in the slots of the button, and the knee is brought to full extension to avoid overconstraining the joint, and the shortening sutures are secured to the button. The knee is cycled again to eliminate any potential cyclic displacement with the TightRope, and then the shortening sutures are retightened in full' ]),
      p('Anteromedial Portal'),
      how([ 'This case is a right knee GraftLink ACL reconstruction done with a quadrupled semitendinosus autograft harvested from a single posterior incision.', 'Given the flexibility of the allinside technique, drilling the femur through the anteromedial portal works well and is a known and comfortable approach for many surgeons. This is facilitated by use of low-profile reamers (Arthrex) to avoid iatrogenic injury to the medial femoral condyle. Furthermore, the author has found it unnecessary to create an accessory anteromedial portal because a low anteromedial portal allows for full accessibility of the femoral ACL footprint. Also, as mentioned previously with the FlipCutter technique, the author rarely performs femoral notchplasty.' ],[ 'The author’s optimal femoral socket location is slightly proximal to the center of the native anteromedial and posterolateral bundles, which favors a bit toward the anteromedial bundle attachment.', 'This is consistent with the Piefer meta-analysis study and a center point 43% of the distance from the proximal femoral articular margin landmark to the distal lateral femoral articular margin.26 This can easily be determined with a ruler measuring technique, and the CaliBlator radiofrequency device works well to find this point. The author’s goal is for the most posterior margin of the femoral socket to be 2 mm from the posterior femoral articular surface margin. An' ],[ 'To create the femoral socket for the GraftLink construct with TightRope suspensory fixation, it is necessary to measure the femoral intraosseous distance.', 'After determining the femoral socket centering position as outlined previously, a special spade tip measuring pin (Arthrex) that also acts like a depth gauge is drilled from the anteromedial portal, usually at approximately 120 degrees of flexion to allow for easy determination of the femoral intraosseous distance. The low-profile reamer matching the graft diameter is then passed carefully in a vertical orientation through the anteromedial portal, avoiding the medial femoral condyle articular surface, and the femoral socket is reamed to the appropriate depth. This depth is based on the intraosseous distance and the desired amount of graft in the femoral socket given the length of the GraftLink construct, with the key being preserving the lateral femoral cortex for the TightRope fixation. Generally, the author does not have less than 20 mm of graft in the femoral socket with this technique. A #2 FiberStick suture is then docked here to pull the graft up into the femur later.' ],[ 'The next step is measuring the intra-articular distance from the femoral socket margin to the proposed tibial socket aperture with the special intra-articular measuring device.', 'Usually, this distance is in the range of 23 to 26 mm. Now, with the known depth of the created femoral socket, the intra-articular distance, and the length of the graft, the desired length of the tibial socket is determined. As with the femur, the tibial intraosseous is measured so as to know the limit of the tibial socket depth that can be drilled while preserving the tibial cortex for the TightRope fixation. As described with the FlipCutter technique, the tibial socket depth is generally created 5 mm longer than the expected graft length in the socket to allow room for graft tensioning.' ],[ 'The author prefers using the RetroCutter to create the tibial socket because it is so accurate visually to place the RetroCutter matching the graft diameter right where you want the tibial socket to be, although the FlipCutter also works well.', 'Through a small tibial incision, the RetroCutter guide sleeve is placed down to the bone, and the cannulated RetroCutter pin is drilled forward into the joint, capturing the RetroCutter that is reverse threaded on the guide. In forward drilling mode, the RetroCutter reams the tibial socket to the desired depth. It is then brought back in the joint and, when reengaging the guide, is switched to reverse to deliver the RetroCutter back onto the guide for removal. At this time, the small pin within the RetroCutter pin is removed to open the cannulation, and a passing wire is easily passed into the joint. A PassPort cannula is placed in the anteromedial portal to retrieve this wire, and then a #2 TigerStick suture is folded in half and a simple loop knot is created, and one end of this suture is passed out of the small tibial incision. This suture will be used to shuttle the tibial end of the graft and the No Button TightRope loop, which the author prefers over the TightRope RT for fixation on the tibial side into the tibial socket.' ],[ 'The graft is first passed into the femur by retrieving the FiberStick docking suture through the PassPort cannula.', 'The TightRope RT blue passing and white shortening sutures are passed through this FiberStick loop and are shuttled out the small lateral pin incision. The shortening sutures have been marked with the femoral intraosseous distance to facilitate the expected flipping of the button on the lateral femoral cortex, which can usually be felt. Pulling on the graft outside the PassPort cannula confirms button flippage with no pullback. Next, the graft is hoisted in the femoral socket by alternating pulling on the white TightRope shortening sutures. The expected graft depth in the femoral socket is marked with methylene blue as a guide. After the graft is seated fully in the femur, the knee is always cycled 20 times at this point to make sure there is no slippage or creep with the femoral TightRope fixation; if necessary, the femoral shortening sutures can be retensioned.' ],[ 'To facilitate shuttling of the No Button TightRope loop out the small tibial incision, as described with the FlipCutter technique, a 0 FiberWire luggage tag–type suture is placed at the base of the loop.', 'This suture, along with the sutures in the tibial end of the GraftLink construct, are then passed through the PassPort cannula via the #2 TigerStick with the loop into the tibial socket pulling the graft in the socket in the process. The No Button loop and shortening sutures are delivered now out the small tibial incision. The 0 FiberWire suture is removed from the No Button loop, and the ABS button is attached to convert to a regular TightRope. The 2 sutures in the tibial end of the graft are passed through the slots in the button, and then the white shortening sutures are pulled in an alternating fashion to the button for fixation bringing the knee into full extension so as not to overconstrain the joint. As on the femoral side, the knee is cycled 20 times to eliminate any potential creep with the tibial fixation, and then the shortening sutures are pulled taut again and tied to the ABS button and the sutures in the tibial end of the graft are tied to the button for backup fixation.' ])
    ] }
  ]
});

/* ------------------------------------------------------------------ K26 */
export const scopyAclRevision = pack({
  id: 'scopy-acl-revision-guide', title: 'Revision ACL Reconstruction', place: 'scopyKneeAcl', updated: '2026-12-23',
  summary: 'Why the first ACL failed, the work-up, hardware and tunnels, bone grafting and staging, the outside-in method, rehabilitation and the results to expect',
  aliases: ['revision ACL', 'failed ACL reconstruction', 'ACL graft failure', 'ACL re-rupture', 'tunnel widening', 'staged revision', 'bone grafting tunnel', 'hardware removal', 'outside-in ACL', 'tunnel convergence', 'retear ACL', 'ACL failure causes'],
  badges: ['AANA Knee ch. 28', 'DeLee & Drez ch. 98', 'Atlas ch. 3', 'Kim 2021 ch. 11'],
  basis: 'AANA Knee ch. 28 (Metzler, Brunkhorst, Johnson) · DeLee & Drez ch. 98 · Atlas ch. 3 · Kim, Knee Arthroscopy ch. 11 (Park, Yoon)',
  tagline: 'Find out why the first operation failed before you plan the second. Results are worse than the first time, so set the patient’s hopes honestly.',
  stats: [
    ['32%', 'of failures are a new injury, now the main cause', 'info', 'DeLee & Drez ch. 98. Past failures were mostly technical.'],
    ['16–17 mm', 'Tunnel widening beyond which you bone graft and stage', 'warn', 'AANA Knee ch. 28.'],
    ['About 60%', 'Return to play after revision', 'warn', 'AANA Knee ch. 28.']
  ],
  look: [
    ['Read the previous operation note. Look at the old X-rays for hardware, tunnel place and width.', 'AANA Knee ch. 28 (pearl 3 and the imaging section).'],
    ['Examine under anaesthesia: Lachman, drawer, posterior drawer, varus, valgus and rotation.', 'AANA Knee ch. 28: the best test is the examination under anaesthesia.']
  ],
  act: [
    ['Find the cause: biologic, technical or a new injury.', 'DeLee & Drez ch. 98.'],
    ['Treat the other lax structures (corners, MCL), or the new graft will fail too.', 'AANA Knee ch. 28 pearl 4.'],
    ['Leave screws that do not block the new tunnels.', 'AANA Knee ch. 28 pearl 1: removing them leaves a bone hole.']
  ],
  flags: [
    ['Tunnel merging and converging tunnels can fracture the condyle or give poor fixation.', 'AANA Knee ch. 28 complications.'],
    ['Outside-in reaming can disrupt the LCL origin.', 'AANA Knee ch. 28 complications.'],
    ['Revision for pain alone, or in an arthritic knee, is controversial.', 'AANA Knee ch. 28.']
  ],
  numbers: ['More than 50% have early arthritis on X-ray by 5 years after the primary (AANA Knee ch. 28).', 'Brace locked 1 month. No jogging for 4 months, no running for 5 (AANA Knee ch. 28).', 'Return to sport at 9–12 months (AANA Knee ch. 28).'],
  key: [
    ['Wrong femoral tunnel place is the leading cause of failure in revised knees.', 'Atlas ch. 3.'],
    ['Missed laxity of the secondary stabilisers is a main reason the first graft fails.', 'AANA Knee ch. 28: the authors blame non-anatomic technique and missed pathology.'],
    ['Results are worse, and cartilage in the lateral and patellofemoral compartments is more often damaged.', 'DeLee & Drez ch. 98.']
  ],
  glance: [
    cards('Why it failed', ['Hand', 'Biologic', 'Graft did not heal', 'info'], ['Ruler', 'Technical', 'Wrong tunnel, fixation, tension, missed laxity', 'warn'], ['Zap', 'New injury', 'The commonest cause today', 'op']),
    sequence('Plan', 'Read the old operation note', 'X-rays, MRI, 3D CT for tunnels', 'Examine under anaesthesia', 'Bone graft and stage if tunnel over 16–17 mm', 'Revise and treat the other laxity'),
    dodont(['Use the old note', 'Ream up in small steps through a biocomposite screw'], ['Revise for pain alone', 'Ignore the corners'])
  ],
  mistakes: [
    ['Revising without knowing why the first one failed', 'Failure falls into biologic, technical or traumatic groups, and each needs a different answer.', 'Study the old operation note, X-rays and CT before you decide.'],
    ['Leaving a lax corner or MCL', 'AANA ch. 28 says untreated secondary stabilisers are why the new graft retears.', 'Examine under anaesthesia and treat what is lax.'],
    ['Overpromising', 'Return to play is about 60%, and results are worse than a first reconstruction.', 'Tell the patient before surgery. For some, a goal of daily-life stability is a success.']
  ],
  from: 'Metzler AV, Brunkhorst J, Johnson DL, AANA Knee ch. 28; Niska JA et al, DeLee & Drez ch. 98; Atlas ch. 3.',
  refs: ['aana-knee-ch28', 'delee-4e-ch98', 'atlas-knee-ch3', 'kim-2021-ch11'],
  verify: [
    'The 16–17 mm tunnel limit, and one-stage versus two-stage bone grafting, are from AANA ch. 28 and are the authors’ rule. We found no other source.',
    'The failure causes are listed in two different ways: DeLee ch. 98 (biologic, technical, traumatic) and AANA ch. 28 (mostly non-anatomic technique and missed laxity). We show both.',
    'The senior author of ch. 28 uses the outside-in method for most revisions. Other methods are acceptable.',
    'We did not open a source with a revision ACL failure rate from a registry. This is a gap.',
    'Kim ch. 11 gives a different tunnel rule from AANA ch. 28 (14 mm against 16 to 17 mm) and cites a newer study that favours one stage under 12 mm. All three numbers are shown in the Kim part. The Kim chapter quotes the MARS group for its failure groups and the 2.78 times higher re-rupture with allograft; we did not open MARS itself.'
  ],
  parts: [
    { id: 'why', title: 'Why did it fail', blocks: [
      quickFig('scopy-k-28_1', 'The standard arthroscopic set-up for a primary or revision ACL: left leg in a leg holder, the other leg in a well-leg holder.', A28('28-1', '394')),
      facts(
        ['Failure is biologic, technical or traumatic. In the past most were technical. Today a new injury is the main cause, in 32%.', 'DeLee & Drez ch. 98.'],
        ['Technical causes: wrong graft place, an inadequate notchplasty, poor fixation, wrong tension, a weak graft, and other instability left uncorrected.', 'DeLee & Drez ch. 98.'],
        ['Reasons patients present: loss of motion, chronic pain and recurrent laxity.', 'AANA Knee ch. 28.'],
        ['The authors think non-anatomic technique and missed laxity cause most primary failures.', 'AANA Knee ch. 28.'],
        ['Femoral tunnel place is the leading cause of failure in revisions.', 'Atlas ch. 3.']
      ),
      link('/topic/scopy-acl-single-bundle-guide', 'Where the tunnels should be')
    ] },
    { id: 'plan', title: 'Plan the operation', blocks: [
      facts(
        ['X-rays: standing AP, PA 45°, lateral, skyline and long alignment films. Look at the hardware and the tunnels.', 'AANA Knee ch. 28.'],
        ['MRI and 3D CT show tunnel loss and position. CT is best for planning.', 'AANA Knee ch. 28.'],
        ['Metal screws that do not interfere should stay, to avoid a bone void.', 'AANA Knee ch. 28.'],
        ['Tunnels wider than 16–17 mm: bone graft and return in about 6 months.', 'AANA Knee ch. 28.'],
        ['When reaming through biocomposite screws, ream up from small sizes so the reamer does not deflect.', 'AANA Knee ch. 28 pearl 5.'],
        ['Graft: individualised. For athletes under 22 the authors use autograft. Allograft is useful in revision for its size and shorter surgery.', 'AANA Knee ch. 28.']
      ),
      fig('scopy-k-28_2', 'Portals for revision: a high and tight anterolateral (red), a central medial (yellow) and an accessory anteromedial (blue).', A28('28-2', '394'))
    ] },
    { id: 'kim', title: 'A fourth book: Kim 2021, side by side', refs: ['kim-2021-ch11'], blocks: [
      p('Kim, Knee Arthroscopy (2021) ch. 11 agrees with the other books on the main plan: find the cause first, look at the tunnels on CT, and stage if the bone is lost. It differs on some numbers.'),
      fig('scopy-kim11_2', '3D CT of the femur. (a) Very malpositioned tunnels: the femoral tunnel is too anterior (the tibial tunnel too posterior). (b) A new, divergent tunnel made to bypass the old ones.', K11('2', '128')),
      table('Where the books differ', ['Point', 'AANA Knee ch. 28', 'Kim ch. 11'], [
        ['One stage or two, by tunnel width', 'Bone graft and stage when the tunnel is wider than 16 to 17 mm', 'Usually one stage under 14 mm, two stages over 14 mm. A newer study (Yoon 2018, quoted by Kim) found better one-stage results when the tunnel was under 12 mm. The authors note the experts disagree.'],
        ['Time to the second stage', 'About 6 months', '4 to 6 months, and check fusion on X-ray or CT first'],
        ['Graft', 'Individual. Autograft for athletes under 22. Allograft is useful for its size.', 'Prefer autograft in young and active patients. In the MARS cohort re-rupture was 2.78 times higher with allograft. Avoid re-using the same graft type that failed.'],
        ['Fixation', 'Ream up in small steps through biocomposite screws', 'Use stronger fixation than the first time. If the graft is only 2 to 3 mm smaller than the tunnel, add a big bone plug or an extra screw.'],
        ['Well-placed old tunnel', 'Leave screws that do not block the new tunnels', 'Reuse it. If it is badly placed, drill a new divergent tunnel (outside-in or an accessory anteromedial portal). In between, choose a new tunnel with a bigger graft, or stage.'],
        ['Other laxity', 'Treat the corners and the MCL', 'Also check alignment (consider high tibial osteotomy), a steep lateral posterior tibial slope, a deficient medial meniscus (repair, or consider a transplant) and the anterolateral complex (lateral tenodesis or ALL reconstruction can add rotational stability).']
      ], 'AANA Knee ch. 28 (Metzler, Brunkhorst, Johnson); Kim, Knee Arthroscopy ch. 11 (Park, Yoon).'),
      facts(
        ['Failure groups from the MARS study as Kim quotes it: traumatic, technical and biologic. A too-front femoral tunnel is the most common technical problem. It is tight in flexion and loose in extension.', 'Kim ch. 11.'],
        ['A tibial tunnel too far forward can hit the notch roof. One too far back gives a vertical graft.', 'Kim ch. 11.'],
        ['Imaging: standing AP, lateral at 30 degrees, PA at 45 degrees, skyline, stress views and long films. 3D CT is the best way to measure the tunnel. MRI shows the graft, menisci and cartilage.', 'Kim ch. 11.'],
        ['Kim ch. 11 uses flexible reamers in all revisions, to avoid hyperflexing the knee when preparing the femur.', 'Kim ch. 11 (one senior author).']
      ),
      fig('scopy-kim11_3', 'CT of tunnel widening. (a) Femoral tunnel. (b) Tibial tunnel.', K11('3', '129')),
      pearl('If an old tunnel is well placed, use it. If it is far off, drill a new one beside it. The hard case is the old tunnel that is nearly right.')
    ] },
    { id: 'after', title: 'After surgery and results', blocks: [
      facts(
        ['Telescoping brace locked in extension for 1 month. Full motion from day 1.', 'AANA Knee ch. 28.'],
        ['Physical therapy from day 3–5. At 1 month the brace is unlocked and mini-squats start. At 2 months a sleeve. A functional brace for contact sport for a year.', 'AANA Knee ch. 28.'],
        ['No jogging for 4 months, no running for 5. Sport drills at 6 months. Return at 9–12 months, depending on quadriceps strength.', 'AANA Knee ch. 28.'],
        ['About 60% return to play. More than 50% have early arthritis by 5 years after the primary operation.', 'AANA Knee ch. 28.'],
        ['Complications: stiffness, re-rupture, no return to sport, LCL origin injury, condyle fracture, poor fixation, chronic pain, broken or stuck hardware.', 'AANA Knee ch. 28.']
      )
    ], more: [
      pearl('Counsel the patient before surgery. A stable, comfortable knee for daily life is a good result for many revisions.')
    ] },
{ id: 'aana-steps', title: 'The operation, step by step (AANA)', refs: ['aana-knee-book'], blocks: [
      p('Revision Anterior Cruciate Ligament Reconstruction. Steps from AANA Knee ch. 28 (Courtesy: AANA Advanced Arthroscopic Surgical Techniques, The Knee, Ryu and Angelo eds, SLACK 2015).'),
      p('Bone Grafting'),
      how([ 'Before the start of the case, the surgeon should determine whether bone grafting needs to be performed.', 'If significant tunnel osteolysis is noted on preoperative imaging, bone grafting and staging is performed as discussed in the following section.' ],[ 'Bone Grafting Case Example' ],[ 'Figures 28-4 and 28-5 show significant femoral and tibial tunnel osteolysis after ACL reconstruction with the allograft and femoral cross transfixation pin.', 'Tibial tunnel lysis measured 20 mm in diameter. The femoral tunnel lysis was 22 mm in size. Due to significant tunnel widening, a staged revision involving bone grafting of the femoral and tibial tunnels with femoral head allograft was recommended. Intraoperatively, the femoral tunnel was prepared with curettes and a shaver until bleeding bone was exposed. The femoral tunnel was measured and filled with femoral head allograft dowels that were subsequently tamped in place (Figures 28-6 through 28-8). The tibial tunnel was prepared with reamers, curettes, and a shaver. Bleeding bone was visualized, and the tunnel was filled with femoral head allograft. Figure 28-9 shows an x-ray of a separate patient who had bone grafting of his vertical, nonanatomic tunnel; the x-ray shows full incorporation of the grafted tunnel and revision hamstring ACL reconstruction. The senior author prefers to contour the bone block out of frozen femoral head allograft. An alternative option is precontoured bone dows that are commercially available.' ]),
      p('Outside-In (Two-Incision) Technique'),
      how([ 'Once adequate visualization has been obtained with the previously described portals placed, a full diagnostic evaluation of the knee is performed.', 'A full evaluation of the cartilage and meniscus must be performed. The menisci should be repaired if possible due to their importance as' ],[ 'The trochar is removed once the skin is marked, and a 2- to 3-cm skin incision is made in line with the iliotibial band.', 'Skin retractors are placed, the trochar is reinserted, the iliotibial band is incised in line with its fibers, and the trochar is advanced through the guide handle abutting the lateral femoral condyle. While the guide is held firmly in place, a Beath pin is slowly advanced through the trochar and visualized with the scope, passing a few millimeters into the intercondylar notch (Figure 28-10). The guide is removed, and retractors are placed deep to the iliotibial band on each side of the Beath pin to prevent the reamer from injuring the iliotibial band. The Beath pin is grabbed with a pituitary grabber via the low anteromedial portal. The appropriately sized, fully f luted reamer is drilled in an outside-in manner while an assistant holds the Beath pin to prevent advancement. The pin and reamer are removed, the tunnel is debrided, and a plug is placed into the tunnel to prevent f luid extravasation (Figures 28-11 through 28-13). Drilling outside-in allows for a new virgin tunnel to be drilled, with tunnel convergence at the notch.' ],[ 'The tibial tunnel is drilled in a standard fashion.', 'If the previously used screw can be avoided, the screw is left in place. In some cases, the screw is removed, and the tunnel is rereamed to allow for good bleeding bone. In addition, in some cases, if biocomposite screws were used in the original case, they are drilled through. It is important to start reaming with small reamers and progress up in size because previously placed screws can cause def lection of the reamers and cause nonanatomic tunnels. To pass the graft, a passing suture is looped and grabbed with a' ]),
      p('ACL footprint. The reamer has been advanced'),
      how([ 'If a hamstring tendon graft is used, the graft is passed in a similar manner; however, a 10-mm EndoButton (Smith & Nephew) with an Xtendobutton (Smith & Nephew) attachment is used for femoral fixation.', 'A biocomposite screw and a staple or a screw with a spiked washer are used for tibial fixation (Figure 28-16).' ])
    ] }
  ]
});

/* ------------------------------------------------------------------ K27 */
export const scopyAclChild = pack({
  id: 'scopy-acl-child-guide', title: 'ACL Tear in the Growing Child', place: 'scopyKneeAcl', updated: '2026-12-23',
  summary: 'Why surgery is now often advised, how to judge growth, the techniques by skeletal age, growth risks, and a rehabilitation programme',
  aliases: ['ACL child', 'pediatric ACL', 'paediatric ACL', 'skeletally immature ACL', 'open physis ACL', 'transphyseal ACL', 'all-epiphyseal ACL', 'physeal sparing ACL', 'Tanner stage ACL', 'bone age ACL', 'growth disturbance ACL', 'tibial spine fracture', 'iliotibial band reconstruction', 'adolescent ACL'],
  badges: ['DeLee & Drez ch. 135', 'Atlas ch. 3', 'Randelli ch. 24'],
  basis: 'DeLee & Drez ch. 135 (knee injuries in skeletally immature athletes) · Atlas ch. 3 · algorithm from Milewski et al, Clin Sports Med 2011, as shown in DeLee & Drez',
  tagline: 'Delay costs menisci and cartilage, and surgery has a small risk to the growth plate. Choose the operation by skeletal age, and protect the plate.',
  stats: [
    ['26–65%', 'of children with a knee haemarthrosis have an ACL rupture', 'info', 'DeLee & Drez ch. 135.'],
    ['1.8%', 'Overall growth disturbance after ACL reconstruction (meta-analysis)', 'ok', 'DeLee & Drez ch. 135. Atlas ch. 3 (Frosch) gave leg-length or axis problems 1.8% and re-rupture 4.8%.'],
    ['< 5%', 'of the physis is affected by careful drill holes', 'ok', 'DeLee & Drez ch. 135; Atlas ch. 3.']
  ],
  look: [
    ['Judge growth: Tanner stage, family height, and a hand X-ray for bone age if surgery is planned.', 'DeLee & Drez ch. 135: bone age by the Greulich and Pyle atlas.'],
    ['Look for a tibial spine fracture, a Segond fracture and patellar instability, which can mimic an ACL tear.', 'DeLee & Drez ch. 135.']
  ],
  act: [
    ['The authors aim to operate within 3–5 weeks, with the swelling gone and full movement back.', 'DeLee & Drez ch. 135, authors’ preferred technique.'],
    ['Pick the technique by skeletal age (see the figure).', 'DeLee & Drez ch. 135, after Milewski.'],
    ['Use intraoperative fluoroscopy or CT to keep out of the physis.', 'DeLee & Drez ch. 135.']
  ],
  flags: [
    ['Bone plugs, hardware across the plate and extra-articular tenodesis are risk factors for growth problems.', 'DeLee & Drez ch. 135.'],
    ['Do not tension a soft tissue graft across an open plate.', 'DeLee & Drez ch. 135: animal studies showed arrest with tension and none without.'],
    ['Anatomic tunnels cross the plate more than vertical ones.', 'DeLee & Drez ch. 135 (Nelson and Miller): the anatomic femoral tunnel crosses the plate obliquely and eccentrically.']
  ],
  numbers: ['Delay over 12 weeks: more irreparable medial meniscal tears and lateral chondral injury, odds ratio 11.3 (Atlas ch. 3).', 'Over 150 days after injury: medial meniscal tears odds ratio 1.8 (Atlas ch. 3).', 'Return to sport about 6–12 months (DeLee & Drez ch. 135).'],
  key: [
    ['Surgery is now often the first choice, because waiting harms the knee.', 'Atlas ch. 3 and DeLee & Drez ch. 135: more meniscal and cartilage injury with delay.'],
    ['Evidence is weak and there is no consensus.', 'Atlas ch. 3 (Moksnes review): the published studies are of poor quality.'],
    ['Hamstring grafts are preferred. Bone plugs may cause plate closure.', 'Atlas ch. 3, from animal studies.']
  ],
  glance: [
    cards('By skeletal age', ['Layers', 'About 6 years', 'Combined intra- and extra-articular, iliotibial band', 'op'], ['Layers', '8–10 years', 'All-epiphyseal', 'op'], ['Layers', 'About 12 years', 'Hybrid: epiphyseal femur, transphyseal tibia', 'op'], ['Layers', '14 and over', 'Transphyseal, soft tissue only', 'op']),
    sequence('Plan', 'Judge growth: Tanner, bone age', 'Settle swelling, full movement', 'Choose the technique by age', 'Image-guided drilling', 'Rehab by criteria, not dates'),
    dodont(['Judge skeletal age', 'Use fluoroscopy or CT'], ['Tension a soft graft across the plate', 'Wait until maturity just because of age'])
  ],
  mistakes: [
    ['Waiting for skeletal maturity by default', 'Delay raises meniscal and cartilage injury, and these may be irreparable.', 'Weigh the risks and plan early surgery unless a clear reason to wait.'],
    ['Using adult tunnels in an immature knee', 'Anatomic tunnels cross more physis and bone plugs may close the plate.', 'Use the technique that matches skeletal age.'],
    ['Skipping the bone age', 'The choice of operation depends on it.', 'Use Tanner stage, family height and a hand X-ray.']
  ],
  from: 'DeLee & Drez ch. 135 (pp. 1636–1641, Anderson and colleagues’ algorithm after Milewski); Atlas ch. 3.',
  refs: ['delee-4e-peds', 'atlas-knee-ch3', 'randelli-2016-ch24'],
  verify: [
    'AANA Knee has no chapter on the immature knee. DeLee and Atlas are shown first, Randelli ch. 24 beside them in the ESSKA part.',
    'Where growth ends: Randelli ch. 24 gives the adult phase from 14 in girls and 16 in boys, and a surgical indication after growth ends at 13.5 (girls) and 15.5 (boys). DeLee’s chart puts transphyseal surgery at 13 in girls and 13 to 14 in boys. These are close but not the same. Both are shown.',
    'Randelli ch. 24 also describes a non-operative path (3 to 6 months of structured rehab, brace for pivoting) quoting Moksnes and others, while DeLee and Atlas favour early surgery. We show both and call neither a guideline.',
    'Skeletal-age cutoffs (6, 8–10, 12, 14 years) are from Milewski’s algorithm as printed in DeLee ch. 135. The text there says 7–12 years for all-epiphyseal and the chart shows ages 6, 8, 10, 12 and 14. We show the chart.',
    'Growth disturbance figures differ: DeLee ch. 135 says 1.8% overall. Atlas ch. 3 (Frosch) reports 1.8% leg-length or axis problems, 4.8% re-rupture, and found transphyseal fewer growth problems (1.9% vs 5.8%) but more re-ruptures (4.2% vs 1.4%).',
    'Evidence for all these techniques is level IV. The consensus is limited.'
  ],
  parts: [
    { id: 'choose', title: 'Operate or wait', blocks: [
      quickFig('scopy-delee-acl-algorithm', 'Treatment algorithm for a child with an ACL tear, by skeletal age: from combined intra- and extra-articular, to all-epiphyseal, to hybrid, to transphyseal.', DEL('135-2', '1638', 'Milewski et al. ' + MIL)),
      facts(
        ['ACL rupture in a child was once thought rare. In a knee with haemarthrosis it is found in 26–65%.', 'DeLee & Drez ch. 135.'],
        ['In a child with open physes the rate of ACL rupture may exceed that of a tibial spine fracture.', 'DeLee & Drez ch. 135.'],
        ['Surgery was once delayed until maturity. Delay raises meniscal and chondral injuries. Surgical stabilisation is now considered first line.', 'Atlas ch. 3; DeLee & Drez ch. 135.'],
        ['Delay of more than 12 weeks: odds 11.3 for irreparable medial meniscal tears and lateral compartment cartilage injury. If there was a sense of instability the odds were 11.4.', 'Atlas ch. 3 (Lawrence).'],
        ['A conservative course is for a partial tear without instability, or medical and personal reasons.', 'DeLee & Drez ch. 135.']
      ),
      fig('scopy-delee-acl-bone-age', 'Five children at bone ages 6 to 14 years, with the operation chosen for each: (A) Micheli–Kocher; (B) modified Anderson; (C) Ganley–Lawrence all-epiphyseal; (D) hybrid; (E) transphyseal.', DEL('135-1', '1638', 'Milewski et al. ' + MIL))
    ] },
    { id: 'tech', title: 'Techniques and growth risk', blocks: [
      facts(
        ['Before about 7 years: physeal-sparing combined intra- and extra-articular reconstruction with the iliotibial band.', 'DeLee & Drez ch. 135.'],
        ['7–12 years: all-epiphyseal reconstruction with a hamstring graft and cortical buttons. The tibial epiphyseal tunnel should be at least 20 mm.', 'DeLee & Drez ch. 135.'],
        ['13-year-old girls and 13–14-year-old boys: transphyseal reconstruction with a quadrupled hamstring graft.', 'DeLee & Drez ch. 135.'],
        ['A hybrid technique (epiphyseal femur, transphyseal tibia) may be used if much growth remains.', 'DeLee & Drez ch. 135.'],
        ['Transphyseal drill holes can be done with under 5% of the plate affected. With a careful start (more medial, distal, steeper) less tibial physis is violated.', 'DeLee & Drez ch. 135; Atlas ch. 3.'],
        ['Fixation far from the joint line did better than close fixation (re-rupture 1.4% vs 3.2%).', 'Atlas ch. 3 (Frosch).'],
        ['Arthrofibrosis 8.3% in a series of 933 knees (age 15). Risk: female, age 16–18, patellar tendon graft, meniscal repair at the same time.', 'Atlas ch. 3.']
      ),
      fig('scopy-delee-acl-ittb', 'The iliotibial band graft passes over the top of the lateral femoral condyle, through the knee, under the intermeniscal ligament and into the groove in the proximal tibia.', DEL('135-3A', '1639', 'Scott WN (ed), Insall and Scott Surgery of the Knee, 5th ed, Elsevier, 2012.')),
      fig('scopy-atlas-a3_7', 'Femoral tunnel of two cases: arthroscopic view of transphyseal ACL reconstruction.', A3('3.7', '58')),
      fig('scopy-atlas-a3_8', 'Lateral portal views of a 16-year-old with an anatomic single-bundle transphyseal reconstruction with a hamstring autograft.', A3('3.8', '58')),
      fig('scopy-atlas-a3_14', 'A healed, integrated vertical graft seen in a later scope.', A3('3.14', '64'))
    ], more: [
      table('Growth outcomes in Atlas ch. 3', ['Question', 'Result'], [
        ['Leg length or axis problems', '1.8% overall; transphyseal 1.9% vs physeal-sparing 5.8%'],
        ['Re-rupture', '4.8% overall; transphyseal 4.2% vs physeal-sparing 1.4%'],
        ['Good or excellent function', '84.2% of knees']
      ], 'Source: Atlas ch. 3, summarising Frosch et al. Level IV evidence.')
    ] },
    { id: 'esske', title: 'Growth phases and the ESSKA view', blocks: [
      quickFig('scopy-rand24_5', 'Three ways to reconstruct the ACL in a growing knee. Left: transphyseal, the graft crosses the growth plates. Middle and right: physeal-sparing, either extraphyseal (around the plates) or epiphyseal (tunnels stay inside the bone ends).', R24('24.5', '275')),
      table('Growth phases, as the chapter sets them out', ['Phase', 'Age', 'What it means'], [
        ['Prepubertal', 'Up to 13 in girls, up to 15 in boys', 'Large growth left at the lower femur and upper tibia. Paediatric (physeal-sparing) techniques are a must.'],
        ['Pubertal', 'About 1 year: 13 to 14 in girls, 15 to 16 in boys', 'Growth is slowing. Paediatric techniques are still advised, because plate injury can still cause deformity.'],
        ['Adult', 'From 14 in girls and 16 in boys', 'Plates closed at the lower femur and upper tibia. Adult techniques can be used.']
      ], 'Source: Randelli ch. 24 (Seil et al), growth chart after Gicquel. DeLee’s chart is on the first part.'),
      fig('scopy-rand24_3', 'Three charts side by side against age: growth speed of the leg falls from 14 in girls and 16 in boys; knee laxity falls to its adult level; ACL operations in Sweden rise after growth ends.', R24('24.3', '273')),
      facts(
        ['Tanner stage alone is not reliable for judging maturity. Use skeletal age rather than age in years.', 'Randelli ch. 24.'],
        ['Growth plate cartilage does not regrow after a drill injury. A central lesion above about 7 to 9% of the plate, or a peripheral lesion above about 3 to 5% of its circumference, may cause deformity. Oblique drilling makes the injury bigger. Risk falls as remaining growth falls.', 'Randelli ch. 24, from Seil et al’s list of principles.'],
        ['Excess graft tension may fuse the plate. Permanent hardware across the plate can cause deformity. Synthetic grafts should not stay in a growing knee.', 'Randelli ch. 24.'],
        ['Kocher method: iliotibial band, physeal sparing, for Tanner 1 and 2 with much growth left. Transphyseal hamstring with fixation away from the plate for Tanner 3.', 'Randelli ch. 24, quoting Kocher.'],
        ['The authors’ routine: graft 6 to 8 mm. Under 10 years, drill the femoral tunnel through the tibial tunnel, which is more perpendicular to the plate. Over 10 years with growth left, drill through the medial portal in deep flexion, with a 5 to 7 mm offset guide to avoid blowing out the posterior femur. Start the tibial tunnel more medial to spare the tibial tubercle apophysis, which prevents recurvatum.', 'Randelli ch. 24, authors’ technique.'],
        ['Natural history: initial meniscal injury in 36 to 100% of midsubstance tears, and secondary meniscal injury in 75% in the first year. In one non-operative follow-up 32% went on to reconstruction and 19.5% had new meniscal injury over about 4 years. In Streich’s group 58% needed surgery.', 'Randelli ch. 24, quoting several series.'],
        ['The non-operative path proposed: 3 to 6 months structured rehab, normal activity, brace for pivoting sport, tight follow-up. Operate for secondary meniscal lesions, repeated giving way, or once growth is complete (13.5 years in girls, 15.5 in boys).', 'Randelli ch. 24, quoting Moksnes. DeLee and Atlas favour early surgery.']
      )
    ] },
    { id: 'rehab', title: 'Rehabilitation and return', blocks: [
      facts(
        ['Rehabilitation is like that for adults, in phases with set goals.', 'DeLee & Drez ch. 135.'],
        ['Phase 1: less pain and swelling, full extension, 90° flexion, patella mobility, quadriceps activation. Phase 2: full flexion, normal gait, proprioception, strength. Phase 3: running and plyometrics.', 'DeLee & Drez ch. 135.'],
        ['Closed-chain strengthening in 0–60° of flexion, and hip and core strength as well.', 'DeLee & Drez ch. 135.'],
        ['Return to sport depends on range, proprioception, strength and stability, usually 6 to 12 months.', 'DeLee & Drez ch. 135.']
      ),
      link('/topic/scopy-acl-decide-guide', 'Operate or not, and when (adults)')
    ] }
  ]
});
