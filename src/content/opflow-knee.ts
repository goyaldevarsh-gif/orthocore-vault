/** Operation flows for knee arthroscopy (data only). See opflow.ts for the rules. */
import type { OpFlow } from './opflow';

const MR = 'scopy-meniscus-repair-guide';
const MA = 'scopy-meniscus-access-guide';
const RT = 'scopy-meniscus-root-guide';
const RP = 'scopy-meniscus-ramp-guide';
const TR = 'scopy-meniscus-transplant-guide';
const PC = 'scopy-pcl-guide';
const RV = 'scopy-acl-revision-guide';
const SBG = 'scopy-acl-single-bundle-guide';
const PS = 'scopy-patella-surgery-guide';
const CC = 'scopy-cartilage-choose-guide';
const CR = 'scopy-cartilage-restore-guide';
const KF = 'scopy-knee-fracture-guide';
const SY = 'scopy-synovium-guide';

export const KNEE_FLOWS: OpFlow[] = [
  {
    id: 'meniscus-repair', title: 'Meniscus repair', sub: 'Save the meniscus: inside-out, outside-in or all-inside', group: 'Knee arthroscopy',
    pages: [MR, MA, 'scopy-meniscus-decide-guide', 'scopy-meniscus-tears-guide'],
    aka: ['meniscal repair', 'meniscus suture', 'inside-out meniscus repair', 'all-inside meniscus repair', 'bucket handle repair', 'meniscus repair steps', 'meniscus op note'],
    stages: [
      { id: 'select', title: 'Patient selection', sub: 'Repair, trim or leave', icon: 'Users', rows: [
        { id: 'scopy-meniscus-decide-guide', s: 'decide', note: 'Repair, trim or leave: the rules' },
        { id: 'scopy-meniscus-tears-guide', s: 'stable', note: 'Stable or unstable, traumatic or degenerative' },
        { id: 'scopy-meniscus-anatomy-guide', s: 'fibres-blood', note: 'Zones and blood supply: what can heal' },
        { id: 'scopy-meniscus-decide-guide', s: 'avoid', note: 'When not to operate' },
        { id: RT, note: 'Root tears: a different repair' },
        { id: RP, note: 'Ramp lesions: a different repair' }
      ] },
      { id: 'plan', title: 'Pre-op planning', sub: 'Examine, image, name the tear', icon: 'Stethoscope', rows: [
        { id: 'scopy-meniscus-pf-exam-guide', s: 'palpation', note: 'Examine the meniscus' },
        { id: 'scopy-mri-meniscus-guide', note: 'The tear on MRI' },
        { id: 'scopy-meniscus-tears-guide', s: 'describe', note: 'Name the tear: shape, zone, place' },
        { id: MR, s: 'choose', note: 'Choose inside-out, outside-in or all-inside' },
        { id: 'scopy-acl-decide-guide', s: 'partial', note: 'An ACL tear with it? Plan both' }
      ] },
      { id: 'ot', title: 'OT preparation', sub: 'Position, valgus, incisions, devices', icon: 'Wrench', rows: [
        { id: MA, s: 'position', note: 'Leg holder, valgus or figure-4' },
        { id: MA, s: 'release', note: 'Needling the MCL to open the space' },
        { id: MA, s: 'incisions', note: 'Posteromedial and posterolateral incisions' },
        { id: 'scopy-instrument-set-guide', note: 'Instruments one by one' },
        { id: 'scopy-sutures-anchors-guide', note: 'Sutures, anchors and knots' },
        { k: 'chk', id: 'scopy-setup', note: 'Checklist: before the first incision' }
      ] },
      { id: 'steps', title: 'Surgical steps', sub: 'Eight steps, one picture each', icon: 'Scissors', rows: [
        { id: MR, s: 'repair-steps', note: 'The step-by-step text' },
        { id: 'scopy-meniscus-decide-guide', s: 'aana-steps', note: 'AANA: tear patterns and resection' }
      ], steps: [
        { title: 'Position and open the compartment', fig: 'scopy-k-6_4', figPage: MA, tray: ['Leg holder or lateral post', 'Curved 4.5 mm shaver (curved 3.5 mm in a tight knee)'],
          text: 'Medial work: use valgus to open the compartment. Lateral work: the figure-4 position. Use only the valgus you need, because too much injures the MCL.',
          bail: 'Medial space too tight: needle the MCL (pie-crusting) under valgus with multiple perforations above the meniscus, never through it.', op: 'The knee was positioned in a leg holder and the portals were made.',
          video: 'eats-pme-needle', go: { id: MA, s: 'position', note: 'Position and release' } },
        { title: 'Survey and probe the tear', fig: 'scopy-atlas-m2_20', figPage: 'scopy-meniscus-tears-guide', tray: ['30° scope', 'Probe'],
          text: 'Probe both surfaces and lift the fragment. The probe, not the scan, tells you whether it moves. A tear is unstable if it engages or displaces about 5 mm or more.',
          pearl: 'Check what you see against the signs: a tear on the monitor is not by itself a reason to cut or repair.', op: 'Diagnostic arthroscopy was done. The meniscal tear was probed and found unstable.',
          video: 'eats-meniscus-allinside', go: { id: 'scopy-meniscus-tears-guide', s: 'stable', note: 'Stable or unstable' } },
        { title: 'Prepare the tear', fig: 'scopy-k-7_6', figPage: MR, tray: ['Rasp', '18 or 20 gauge needle for trephination', 'Shaver'],
          text: 'Rasp both surfaces and trephinate with an 18 or 20 gauge needle, so that bleeding and new vessels reach the tear.',
          pearl: 'A Mulberry knot can help reduce the tear.', op: 'The tear was rasped on both surfaces and trephinated.', video: 'eats-meniscus-allinside', go: { id: MR, s: 'steps', note: 'Repair technique' } },
        { title: 'Make the safety incision (inside-out)', fig: 'scopy-k-7_5', figPage: MA, tray: ['Popliteal retractor (lateral)', 'Long needles with 2-0 double-limbed sutures'],
          text: 'Posteromedial: knee at 20 to 30°, a 4 to 6 cm incision behind the MCL. Posterolateral: knee at 90°, behind the LCL and in front of the biceps, with a popliteal retractor. The incision protects the nerves and artery.',
          bail: 'You cannot see the needle meet the retractor: the incision is usually too high, so move the retractor lower. Nerve irritation was 9% after inside-out and 2% after all-inside repair.',
          op: 'A posteromedial safety incision was made and the capsule exposed.', noVideo: 'No video of the incision alone has been checked yet.', go: { id: MA, s: 'incisions', note: 'Incisions' } },
        { title: 'Pass the sutures', fig: 'scopy-atlas-m2_21', figPage: MR, tray: ['Cannula at right angles to the tear', 'Double-limbed 2-0 sutures'],
          text: 'Inside-out: pass sutures 3 to 5 mm apart, above and below the tear, scoping from the same-side portal with the cannula in the opposite portal so the needle does not point straight back. Vertical mattress holds best.',
          pearl: 'Vertical mattress sutures hold better than other patterns.', op: 'Vertical mattress sutures were passed across the tear, 3 to 5 mm apart.', video: 'eats-meniscus-outsidein', go: { id: MR, s: 'repair-steps', note: 'Inside-out steps' } },
        { title: 'Or repair all-inside or outside-in', fig: 'scopy-atlas-m2_23', figPage: MR, tray: ['All-inside device with skid, sheath or cannula', 'Knot pusher', '18-gauge spinal needle (outside-in)'],
          text: 'Check the portal gives a right-angle approach. Centre the device on the tear, reduce it and place vertical mattress sutures 4 to 5 mm apart. Outside-in: pass the needle through the capsule, rim and torn piece, then shuttle a suture.',
          bail: 'The commonest problem is the implant itself: all-inside devices can misfire or scratch the cartilage. Choose the device and the angle before you fire it.', op: 'The tear was repaired with an all-inside device.', video: 'eats-meniscus-allinside', go: { id: MR, s: 'choose', note: 'Which technique' } },
        { title: 'Tie and check the repair', fig: 'scopy-k-7_7', figPage: MR, tray: ['Knot pusher'],
          text: 'Tie the sutures on the capsule while you watch the tear close from inside. Tighten, but do not over-tighten: puckering of the meniscus means the suture is too tight.',
          bail: 'Puckering: you tied too tight. Loosen and retie so the edges meet without gathering.', op: 'The sutures were tied over the capsule and the repair was reduced and stable.', video: 'eats-meniscus-outsidein', go: { id: MR, s: 'steps', note: 'Tying and tension' } },
        { title: 'Add healing help if you want it', fig: 'scopy-k-7_8', figPage: MR, tray: ['Awl or pick for notch microfracture'],
          text: 'Notch microfracture, a fibrin clot or PRFM are optional. A good reduction and a stable repair matter more than any additive.',
          pearl: 'Augmentation is optional. Rasping and needling are unclear or unsupported; PRP and cells are not recommended.', op: 'Notch microfracture was done to help healing.', noVideo: 'No video of augmentation has been checked yet.', go: { id: MR, s: 'help', note: 'Healing aids and the evidence' } }
      ] },
      { id: 'checks', title: 'Intra-op checks', sub: 'Closed tear, no pucker, safe nerves', icon: 'CircleCheck', rows: [
        { id: MR, s: 'repair-steps', note: 'The steps and their checks' },
        { id: MR, s: 'steps', note: 'Technique details and pitfalls' }
      ], checks: [
        { t: 'The tear closes as you tie, seen from inside.', src: 'Repair page, inside-out steps' },
        { t: 'Vertical mattress sutures, not over-tightened: no puckering.', src: 'Repair page, AANA ch. 7' },
        { t: 'Sutures 3 to 5 mm apart (inside-out), 4 to 5 mm (all-inside).', src: 'Repair page' },
        { t: 'Posterior incision low enough that you saw the needle meet the retractor; saphenous or peroneal nerve and popliteal artery protected.', src: 'Repair page' },
        { t: 'Lateral fascicle repair: popliteus tendon not trapped.', src: 'Repair page' }
      ] },
      { id: 'post', title: 'Post-op', sub: 'Brace, weight, return, complications', icon: 'Heart', rows: [
        { id: MR, s: 'after', note: 'Brace, weight bearing, return to pivoting' },
        { id: RT, s: 'rehab', note: 'Root repair rehab, week by week' },
        { id: 'scopy-rehab-meniscus-guide', note: 'Rehab after meniscus surgery' },
        { id: 'scopy-complications-nerve-vessel-guide', s: 'meniscus', note: 'Meniscus and nerve complications in full' },
        { id: 'scopy-meniscus-transplant-guide', s: 'failed', note: 'When a repair fails' }
      ], risks: [
        { name: 'Repair fails', spot: 'Pain, catching or locking again at the joint line.', prevent: 'Good reduction, vertical mattress, a stable repair and the right case: repairs fail more often than resections (16.5% against 1.4% early revision) yet about 85% succeed clinically.', fix: 'After a failed radial repair with a retear, partial meniscectomy is advised.', go: { id: 'scopy-meniscus-decide-guide', s: 'decide', note: 'Repair or trim' } },
        { name: 'Nerve irritation', spot: 'Numb or burning patch at the incision side.', prevent: 'Protect the saphenous and peroneal nerves and the popliteal artery; put the incision at the right level. All-inside has less (2% against 9%).', fix: 'Described on the complications page.', go: { id: 'scopy-complications-nerve-vessel-guide', s: 'nerves', note: 'Nerves and portals' } },
        { name: 'Infected repair', spot: 'Hot, swollen, painful knee.', prevent: 'Usual theatre asepsis.', fix: 'Urgent washout, leave the implants in; the failure rate is higher.', go: { id: MR, s: 'after', note: 'After surgery' } },
        { name: 'Implant problem', spot: 'Cartilage scratch or a misfired device.', prevent: 'Right-angle approach, centre the device, know your device.', fix: 'Take the device out and redo the suture; see the repair page.', go: { id: MR, s: 'repair-steps', note: 'All-inside steps' } }
      ] }
    ]
  }
  ,{
    id: 'meniscus-root', title: 'Meniscal root repair', sub: 'Transtibial pull-out of a medial or lateral root', group: 'Knee arthroscopy',
    pages: [RT],
    aka: ['root repair', 'meniscal root tear repair', 'medial root repair', 'lateral root repair', 'transtibial pullout meniscus', 'posterior horn root', 'root tear op note'],
    stages: [
      { id: 'select', title: 'Patient selection', sub: 'Suspect it, then prove it', icon: 'Users', contra: [
          { t: 'Cartilage changes of grade 3 or more.', src: 'AANA Knee ch. 8 (Weller, Harner)' },
          { t: 'Poor root tissue, so that it cannot hold a suture.', src: 'AANA Knee ch. 8' },
          { t: 'A root that cannot be brought back (reduced) to its insertion site. In these knees debridement may give temporary benefit.', src: 'AANA Knee ch. 8' }
        ], rows: [
        { id: RT, s: 'suspect', note: 'When to suspect a root tear' },
        { id: 'scopy-meniscus-decide-guide', s: 'decide', note: 'Repair, trim or leave' },
        { id: RT, s: 'whennot', note: 'When not to repair: the list' },
        { id: 'scopy-acl-decide-guide', s: 'partial', note: 'An ACL tear: the lateral root is often torn with it' }
      ], gaps: ['Malalignment or a tight compartment are not listed as formal contraindications in AANA; they appear on the page as our reasoning.'] },
      { id: 'plan', title: 'Pre-op planning', sub: 'MRI signs, extrusion, alignment', icon: 'Stethoscope', rows: [
        { id: 'scopy-mri-meniscus-guide', s: 'roots-long', note: 'Roots on MRI: ghost sign, extrusion' },
        { id: RT, s: 'suspect', note: 'MRI signs and the numbers' },
        { id: 'scopy-meniscus-pf-exam-guide', s: 'palpation', note: 'Examine the meniscus' },
        { id: RT, s: 'medial', note: 'Medial technique' },
        { id: RT, s: 'lateral', note: 'Lateral technique' }
      ] },
      { id: 'ot', title: 'OT preparation', sub: 'Posteromedial portal, MCL, tunnel guide', icon: 'Wrench', rows: [
        { id: MA, s: 'position', note: 'Position: valgus or figure-4' },
        { id: MA, s: 'release', note: 'Needle the MCL: always in medial root repair' },
        { id: 'scopy-acl-instruments-guide', s: 'aim', note: 'The tip guide and the tunnel set' },
        { id: 'scopy-sutures-anchors-guide', note: 'Sutures, anchors and knots' },
        { k: 'chk', id: 'scopy-setup', note: 'Checklist: before the first incision' }
      ] },
      { id: 'steps', title: 'Surgical steps', sub: 'Medial root, then the lateral variant', icon: 'Scissors', rows: [
        { id: RT, s: 'kim', note: 'Kim: locking stitch and the true footprint' },
        { id: RT, s: 'aana-steps', note: 'AANA step-by-step text' }
      ], steps: [
        { title: 'Posteromedial view and portal', fig: 'scopy-k-8_2', figPage: RT, tray: ['30° scope', 'Probe', 'Needle to find the portal'],
          text: 'Make the posteromedial portal about 1 cm above the joint line and 5 mm behind the medial femoral condyle. The Gillquist view shows the root tear, and a probe through the portal moves it.',
          bail: 'Medial space too tight: needle the MCL. In medial root repair it is always needled.', op: 'A posteromedial portal was made and the medial meniscal root tear was seen and probed.', noVideo: 'The medial-root video below covers the whole technique, not this step alone.', go: { id: RT, s: 'medial', note: 'Medial root steps' } },
        { title: 'Mark the incisions', fig: 'scopy-k-8_1', figPage: RT, tray: ['Marker'],
          text: 'Mark the portals and the tibial incision before you start, so that the drill guide and the suture path line up.',
          noVideo: 'No video of the marking has been checked yet.', op: 'The portals and the tibial incision were marked.', go: { id: RT, s: 'medial', note: 'Medial root steps' } },
        { title: 'Make room and freshen the footprint', fig: 'scopy-k-8_7', figPage: RT, tray: ['Rasp or shaver', 'Burr'],
          text: 'A reverse notchplasty of 3 to 5 mm makes room if the notch is tight. Freshen the footprint with a rasp or shaver until it bleeds, so that the root heals to bone. The picture shows the lateral root; the idea is the same.',
          bail: 'Notch too tight to see the root: reverse notchplasty of 3 to 5 mm.', op: 'A reverse notchplasty was done and the root footprint was freshened to a bleeding bone bed.', noVideo: 'No footprint-only video checked yet.', go: { id: RT, s: 'medial', note: 'Medial root steps' } },
        { title: 'Pass two loop stitches', fig: 'scopy-k-8_3', figPage: RT, tray: ['Suture shuttle device', 'Suture passer', 'Clear 8 mm cannula (anterolateral portal)'],
          text: 'Pass two loop stitches through the root with a shuttle device. Two stitches are better than one. Kim uses a modified Mason-Allen locking stitch so the meniscus does not push out.',
          pearl: 'A locking (Mason-Allen) stitch and a bed at the true footprint are Kim’s two ways to keep the meniscus from pushing out.', op: 'Two loop stitches were passed through the meniscal root.', noVideo: 'The medial-root video below covers the whole technique, not this step alone.', go: { id: RT, s: 'kim', note: 'Kim: the locking stitch' } },
        { title: 'Tibial tunnel and suture passage', fig: 'scopy-k-8_5', figPage: RT, video: 'eats-root-medial', tray: ['ACL tip drill guide (through the anterolateral portal)', 'Guide pin and drill', 'Suture passer'],
          text: 'Put the drill guide on the footprint, about 9.6 mm behind and 0.8 mm outside the apex of the medial eminence. Drill at 55° (65° with cruciate surgery) through an anterolateral-flare tibial incision, then bring the suture ends out through the tunnel.',
          bail: 'Tunnel in the wrong place: the root will be held in the wrong place. Check the guide on the footprint before you drill.', op: 'A tibial tunnel was drilled from the anteromedial tibia to the root footprint and the sutures were brought through it.', go: { id: RT, s: 'medial', note: 'Medial root steps' } },
        { title: 'Tension and fix', fig: 'scopy-k-8_6', figPage: RT, tray: ['4.5 mm cancellous screw and washer'],
          text: 'Tie the sutures over a 4.5 mm screw and washer with the knee at 30° flexion. Watch the meniscus reduce to its root.',
          op: 'The sutures were tensioned and tied over a screw and washer with the knee at 30°; the root was reduced.', noVideo: 'The medial-root video above covers the whole technique, not this step alone.', go: { id: RT, s: 'medial', note: 'Medial root steps' } },
        { title: 'Centralise if it extrudes', fig: 'scopy-kim20_9', figPage: RT, tray: ['Suture anchor for a centralisation stitch'],
          text: 'Add a centralisation stitch if extrusion on MRI was more than 3 mm. The picture shows the root reduced and held after the sutures are pulled through the tunnel.',
          noVideo: 'No centralisation-only video checked yet.', op: 'A centralisation stitch was added for extrusion.', go: { id: RT, s: 'kim', note: 'Kim' } },
        { title: 'Lateral root: anchor variant', fig: 'scopy-lroot-5', figPage: RT, video: 'eats-root-lateral', tray: ['All-suture anchor with curved guide', 'High accessory anteromedial portal', 'Suture passer (figure-4 with varus)'],
          text: 'In an ACL case repair the lateral root after you harvest the graft and before you tension it. The anchor repair uses a high accessory anteromedial portal and a hyperflexed knee.',
          bail: 'Outerbridge grade 3 or 4 cartilage: do not use the anchor repair.', op: 'The lateral root was repaired with an all-suture anchor.', go: { id: RT, s: 'lateral', note: 'Lateral root' } }
      ] },
      { id: 'checks', title: 'Intra-op checks', sub: 'Reduced, held, footprint at bone', icon: 'CircleCheck', rows: [
        { id: RT, s: 'medial', note: 'Medial root: the whole list' },
        { id: RT, s: 'kim', note: 'Kim: what keeps the meniscus from pushing out' }
      ], checks: [
        { t: 'The root is reduced to its footprint and held after the sutures are tensioned.', src: 'Root page, medial steps' },
        { t: 'Two stitches, not one.', src: 'Root page' },
        { t: 'Footprint freshened until it bled; tunnel at the true footprint.', src: 'Root page, Kim' },
        { t: 'MCL needled (always in medial root repair).', src: 'Root page' },
        { t: 'Fixed over the screw and washer with the knee at 30°.', src: 'Root page' },
        { t: 'Extrusion over 3 mm: centralisation stitch added.', src: 'Root page' }
      ] },
      { id: 'post', title: 'Post-op', sub: 'Protect the repair, then return', icon: 'Heart', rows: [
        { id: 'scopy-rehab-meniscus-guide', note: 'Rehab after meniscus surgery' },
        { id: 'scopy-complications-nerve-vessel-guide', s: 'meniscus', note: 'Meniscus and nerve complications' },
        { id: 'scopy-meniscus-transplant-guide', s: 'failed', note: 'When a repair fails' }
      ], risks: [
        { name: 'The meniscus still extrudes', spot: 'Extrusion over 3 mm on MRI.', prevent: 'Locking stitch, true footprint, and a centralisation stitch if it extruded before.', fix: 'Described on the root page.', go: { id: RT, s: 'kim', note: 'Kim' } },
        { name: 'Cartilage worse than thought', spot: 'Outerbridge grade 3 or 4 at the scope.', prevent: 'Do not choose the anchor technique in these knees.', fix: 'See the decision page.', go: { id: 'scopy-meniscus-decide-guide', s: 'decide', note: 'Repair, trim or leave' } },
        { name: 'Repair failure', spot: 'Pain in deep flexion again, catching.', prevent: 'Good bed, two stitches, protect the repair in rehab.', fix: 'Repair failure pathway is a gap for roots in our sources; see the general page.', go: { id: 'scopy-meniscus-transplant-guide', s: 'failed', note: 'When a repair fails' } }
      ] }
    ]
  }
  ,{
    id: 'ramp-lesion', title: 'Ramp lesion repair', sub: 'Posteromedial meniscocapsular tear, found and fixed from behind', group: 'Knee arthroscopy',
    pages: [RP],
    aka: ['ramp repair', 'ramp lesion', 'posteromedial meniscocapsular repair', 'posterior horn medial meniscus ramp', 'ramp lesion op note'],
    stages: [
      { id: 'select', title: 'Patient selection', sub: 'Who has a ramp, and who needs it fixed', icon: 'Users', rows: [
        { id: RP, s: 'what', note: 'What it is and the risk factors' },
        { id: 'scopy-acl-decide-guide', s: 'partial', note: 'It travels with an ACL tear: plan both' },
        { id: 'scopy-acl-pivot-guide', note: 'High-grade pivot shift: what else is torn' }
      ] },
      { id: 'plan', title: 'Pre-op planning', sub: 'Suspect it, because the front view misses it', icon: 'Stethoscope', rows: [
        { id: RP, s: 'what', note: 'Thaunat types 1 to 5: stable or unstable' },
        { id: 'scopy-mri-meniscus-guide', note: 'The meniscus on MRI' },
        { id: RP, s: 'find', note: 'How to find it at arthroscopy' },
        { id: 'scopy-acl-all-guide', note: 'Adding an ALL reconstruction' }
      ], gaps: ['MRI sensitivity for ramp lesions is not given in our page; the page stresses that the standard front view finds only 0 to 38% and the posteromedial portal is the gold standard.'] },
      { id: 'ot', title: 'OT preparation', sub: 'Posteromedial portal or incision, suture set', icon: 'Wrench', rows: [
        { id: RP, s: 'find', note: 'Inside-out set-up and the two-portal set-up' },
        { id: MA, s: 'incisions', note: 'Posteromedial incision' },
        { id: 'scopy-sutures-anchors-guide', note: 'Sutures, anchors and knots' },
        { id: 'scopy-acl-instruments-guide', note: 'ACL tray (you usually do both)' },
        { k: 'chk', id: 'scopy-setup', note: 'Checklist: before the first incision' }
      ] },
      { id: 'steps', title: 'Surgical steps', sub: 'Seven steps, two techniques', icon: 'Scissors', rows: [
        { id: RP, s: 'fix', note: 'Repair: sutures and the ALL' },
        { id: RP, s: 'kim', note: 'Kim: the repair in pictures' }
      ], steps: [
        { title: 'Know the anatomy you are fixing', fig: 'scopy-ramp-anatomy', figPage: RP,
          text: 'The ramp is the back of the medial meniscus with its meniscocapsular and meniscotibial attachments. A tear here lets the posterior horn move, which is why it goes with ACL laxity.',
          op: 'A ramp lesion of the medial meniscus was suspected.', noVideo: 'No anatomy video checked.', go: { id: RP, s: 'what', note: 'What it is' } },
        { title: 'Look from the notch', fig: 'scopy-kim18_3', figPage: RP, tray: ['30° scope', 'Probe'],
          text: 'Pass the scope through the notch to see the posteromedial corner, flex the knee to about 90° and probe the back of the meniscus. The standard anterior view finds only 0 to 38% of ramp tears.',
          pearl: 'Always look through the notch in an ACL knee. A ramp is easy to miss from the front.', op: 'The posteromedial corner was inspected through the notch and a ramp lesion was found.', noVideo: 'The videos below cover the whole repair, not this step alone.', go: { id: RP, s: 'find', note: 'Finding the lesion' } },
        { title: 'Open the posteromedial portal', fig: 'scopy-ramp-arthro', figPage: RP, video: 'eats-ramp-2portal', tray: ['Viewing portal above the medial femoral condyle behind the posterior cortex', 'Working portal above the posteromedial tibia'],
          text: 'The posteromedial portal is the gold standard for seeing and repairing the ramp. The picture shows a type 4 ramp and the all-inside repair.',
          bail: 'Cannot see it from the front: that is expected, because the standard anterior view finds only 0 to 38%. Go behind, through the notch or the posteromedial portal.', op: 'Posteromedial portals were made and the ramp lesion was visualised.', go: { id: RP, s: 'find', note: 'Two-portal technique' } },
        { title: 'Decide: repair or leave', fig: 'scopy-kim18_1', figPage: RP, tray: ['Probe'],
          text: 'Compare the knee in flexion and extension: in extension the gap between the meniscus and the capsule opens. Kim repairs a tear over 10 mm. Types 1 and 2 are stable; types 3 to 5 are unstable.',
          pearl: 'Two numbers to remember from Kim: repair when the tear is over 10 mm, and tie sutures every 5 mm.', op: 'The ramp lesion was over 10 mm and unstable, and was repaired.', noVideo: 'No video of the decision alone.', go: { id: RP, s: 'kim', note: 'Kim' } },
        { title: 'Repair through two posteromedial portals', fig: 'scopy-kim18_5', figPage: RP, video: 'eats-ramp-2portal', tray: ['Suture hook or passer', '0 PDS suture', 'Knot pusher'],
          text: 'The two-portal repair used 2 to 4 sutures of 0 PDS. The picture shows a 14-year-old: a large gap behind the reduced meniscus and the repair.',
          bail: 'Poor reduction: freshen both surfaces first and bring the meniscus to the capsule before you tie.', op: 'The ramp was repaired with sutures through two posteromedial portals.', go: { id: RP, s: 'fix', note: 'Sutures and results' } },
        { title: 'Or repair inside-out', fig: 'scopy-ramp-arthro', figPage: RP, video: 'eats-ramp-insideout', tray: ['4 cm incision behind the MCL', 'Long needles and sutures'],
          text: 'A 4 cm incision behind the MCL, two-thirds of it below the joint line, with the knee at 70 to 90°. Probe over and under the posterior horn and pass the sutures from the incision side.',
          bail: 'Nerve or vessel risk behind the knee: keep the incision behind the MCL and protect the structures with a retractor.', op: 'The ramp was repaired inside-out through a posteromedial incision.', go: { id: RP, s: 'find', note: 'Inside-out set-up' } },
        { title: 'Add an ALL if it is indicated', fig: 'scopy-kim10_8', figPage: 'scopy-acl-all-guide', tray: ['ALL reconstruction set'],
          text: 'Adding an ALL reconstruction to the ACL reconstruction halved the failure of the ramp repair in a series of 769 patients.',
          noVideo: 'No ALL video checked.', op: 'An anterolateral ligament reconstruction was added.', go: { id: 'scopy-acl-all-guide', s: 'technique', note: 'ALL technique' } }
      ] },
      { id: 'checks', title: 'Intra-op checks', sub: 'Closed gap, stable ramp, ACL done after', icon: 'CircleCheck', rows: [
        { id: RP, s: 'fix', note: 'Repair and what it improves' }
      ], checks: [
        { t: 'The gap behind the meniscus is closed in extension.', src: 'Ramp page, Kim' },
        { t: 'Sutures about every 5 mm.', src: 'Ramp page, Kim 2021 ch. 18' },
        { t: 'Repair done for a tear over 10 mm.', src: 'Ramp page, Kim' },
      ] },
      { id: 'post', title: 'Post-op', sub: 'Follow the ACL protocol, protect the meniscus', icon: 'Heart', rows: [
        { id: RP, s: 'rehab', note: 'Ramp repair: what to protect (one paper)' },
        { id: 'scopy-rehab-acl-guide', note: 'Rehab after ACL reconstruction' },
        { id: 'scopy-rehab-meniscus-guide', note: 'Rehab after meniscus surgery' },
        { id: 'scopy-complications-ligament-guide', note: 'Complications of ligament surgery' }
      ], risks: [
        { name: 'Repair fails or the knee stays loose', spot: 'Anterior laxity or pain at the posteromedial joint line.', prevent: 'Repair the ramp, and add an ALL when indicated: failure halved.', fix: 'See the ACL revision page.', go: { id: 'scopy-acl-revision-guide', note: 'Revision ACL' } },
        { name: 'Stiff knee', spot: 'Will not straighten.', prevent: 'Follow the ACL protocol: full extension early.', fix: 'Described on the complications page.', go: { id: 'scopy-complications-ligament-guide', s: 'stiff', note: 'The stiff knee' } }
      ] }
    ]
  }
  ,{
    id: 'meniscus-transplant', implant: 'meniscal allograft', title: 'Meniscal transplant', sub: 'Allograft for a meniscus-deficient compartment with pain', group: 'Knee arthroscopy',
    pages: ['scopy-meniscus-transplant-guide'],
    aka: ['meniscal allograft', 'meniscus transplantation', 'meniscus allograft transplant', 'dovetail technique', 'double bone plug meniscus', 'meniscal transplant op note'],
    stages: [
      { id: 'select', title: 'Patient selection', sub: 'Pain in a deficient compartment, stable knee, good cartilage', icon: 'Users', rows: [
        { id: TR, s: 'who', note: 'Indications and the graft to use' },
        { id: 'scopy-meniscus-decide-guide', s: 'decide', note: 'First: can the meniscus be saved?' },
        { id: TR, s: 'failed', note: 'After a failed repair' }
      ], gaps: ['Contraindications are given as the indications inverted (cartilage worse than grade III, laxity, older than about 55). Our sources do not give a separate contraindication list.'] },
      { id: 'plan', title: 'Pre-op planning', sub: 'Size the graft, check alignment, ACL, cartilage', icon: 'Stethoscope', rows: [
        { id: TR, s: 'kim', note: 'Pollard sizing on the AP and lateral films' },
        { id: 'rad-knee-xray-guide', note: 'The knee film and alignment' },
        { id: 'scopy-acl-single-bundle-guide', note: 'Combined ACL reconstruction' },
        { id: 'scopy-cartilage-choose-guide', note: 'Cartilage: combined restoration' }
      ] },
      { id: 'ot', title: 'OT preparation', sub: 'Graft from a certified bank, position, tray', icon: 'Wrench', rows: [
        { id: TR, s: 'who', note: 'Fresh-frozen, AATB-certified, donor under 45' },
        { id: MA, s: 'position', note: 'Position: valgus or figure-4' },
        { id: 'scopy-acl-instruments-guide', note: 'Guides and reamers (the medial technique uses an ACL guide)' },
        { id: 'scopy-sutures-anchors-guide', note: 'Sutures and knots' },
        { k: 'chk', id: 'scopy-setup', note: 'Checklist: before the first incision' }
      ] },
      { id: 'steps', title: 'Surgical steps', sub: 'Lateral dovetail, medial double plug', icon: 'Scissors', rows: [
        { id: TR, s: 'technique', note: 'Technique in brief' },
        { id: TR, s: 'aana-steps', note: 'AANA step-by-step text' }
      ], steps: [
        { title: 'Check the graft and its size', fig: 'scopy-k-9_1', figPage: TR, tray: ['Fresh-frozen graft from an AATB-certified bank', 'Pollard measurement on the film'],
          text: 'Fresh-frozen is the commonest graft; lyophilisation is not advised. Size by the Pollard X-ray method. A 5% difference is acceptable.',
          bail: 'Graft more than 5% from the measured size: do not force it in; ask the bank for another.', op: 'A fresh-frozen {graft} was checked and sized.', noVideo: 'The transplant video below covers the whole operation, not this step alone.', go: { id: TR, s: 'who', note: 'Graft and sizing' } },
        { title: 'Make the opposite portal first, then prepare the compartment', fig: 'scopy-k-9_2', figPage: TR, tray: ['Scope', 'Shaver'],
          text: 'Make the arthroscopic portal opposite the involved compartment first. Remove the meniscal remnant but keep a rim for suturing, and look at the cartilage.',
          op: 'The remaining meniscus was debrided to a stable rim.', video: 'eats-meniscus-transplant-socket', go: { id: TR, s: 'technique', note: 'Technique' } },
        { title: 'Lateral: cut the dovetail channel', fig: 'scopy-k-9_3', figPage: TR, tray: ['Dovetail drill guide on an osteotome', 'Rasp'],
          text: 'For the lateral meniscus the dovetail bone-bridge technique is preferred. The drill guide on the osteotome cuts the first channel under scope view.',
          op: 'A dovetail channel was prepared for the lateral bone bridge.', noVideo: 'No video checked.', go: { id: TR, s: 'aana-steps', note: 'Lateral dovetail steps' } },
        { title: 'Finish the tibial bed', fig: 'scopy-k-9_5', figPage: TR, tray: ['Rasp'],
          text: 'A rasp completes the tibial preparation. The channel must be finished and ready before the graft goes in.',
          video: 'eats-meniscus-transplant-socket', op: 'The tibial bed was rasped and the channel was finished.', go: { id: TR, s: 'technique', note: 'Technique' } },
        { title: 'Prepare and size-check the graft', fig: 'scopy-k-9_8', figPage: TR, tray: ['Sizing block', 'Sutures for reduction'],
          text: 'Trim the graft in a sizing block and check the press-fit before it goes in the knee.',
          bail: 'The block does not fit the channel: trim the bone, not the meniscus.', op: 'The graft was trimmed in a sizing block and checked for a press-fit.', video: 'eats-meniscus-transplant-socket', go: { id: TR, s: 'technique', note: 'Technique' } },
        { title: 'Medial: double bone plug', fig: 'scopy-k-9_10', figPage: TR, tray: ['ACL guide set at 60°', '7 mm tunnel and 8 mm drill', 'Plugs trimmed to 6 x 8 mm (back) and 8 x 10 mm (front)'],
          text: 'For the medial meniscus use a double bone plug. An ACL guide at 60° puts a pin at the posterior horn insertion; make a 7 mm tunnel and trim the plugs to 6 x 8 mm at the back and 8 x 10 mm at the front.',
          pearl: 'With an ACL reconstruction, prepare the bone first and graft the meniscus first if the tunnels overlap.', op: 'The medial double bone plug technique was used and the plugs were seated.', video: 'eats-meniscus-transplant-socket', go: { id: TR, s: 'aana-steps', note: 'Medial double plug' } },
        { title: 'Pass, reduce and fix the first plug', fig: 'scopy-k-9_11', figPage: TR, tray: ['Reduction suture out through the posterior incision'],
          text: 'Bring in the graft through a mini-arthrotomy beside the patellar tendon, place the posterior plug, then the anterior plug. Gentle traction on the reduction suture seats the graft.',
          video: 'eats-meniscus-transplant-socket', op: 'The graft was passed through a mini-arthrotomy and reduced under traction on the reduction suture.', go: { id: TR, s: 'technique', note: 'Technique' } },
        { title: 'Suture the meniscus', fig: 'scopy-k-9_9', figPage: TR, tray: ['Inside-out sutures (back and middle)', 'Outside-in sutures (front)'],
          text: 'Suture the back and middle inside-out and the front outside-in, with 8 to 10 sutures in all. Look at the reduced graft and the reduction suture.',
          bail: 'Graft extrudes after sutures: check the sizing and that the plugs are fully seated.', op: 'The meniscal allograft was sutured with 8 to 10 sutures, inside-out posteriorly and outside-in anteriorly.', video: 'eats-meniscus-transplant-socket', go: { id: TR, s: 'technique', note: 'Technique' } }
      ] },
      { id: 'checks', title: 'Intra-op checks', sub: 'Press-fit, reduction, tunnels, alignment', icon: 'CircleCheck', rows: [
        { id: TR, s: 'technique', note: 'The technique points' }
      ], checks: [
        { t: 'Press-fit in the channel or plug tunnel.', src: 'Transplant page, graft in sizing block' },
        { t: 'The graft sits reduced under the reduction suture, with no visible extrusion.', src: 'Transplant page' },
        { t: '8 to 10 sutures: back and middle inside-out, front outside-in.', src: 'Transplant page' },
        { t: 'With an ACL reconstruction: no overlap of the ACL tunnel and the meniscal bone channel.', src: 'AANA, on the transplant page' },
        { t: 'Alignment: an osteotomy is considered when the mechanical axis loads the involved compartment more than a few degrees.', src: 'AANA, on the transplant page' }
      ] },
      { id: 'post', title: 'Post-op', sub: 'Protect for weeks, return at about 6 months', icon: 'Heart', rows: [
        { id: TR, s: 'after', note: 'Weight bearing, brace, return, results' },
        { id: TR, s: 'kim', note: 'Kim: rehab rules and extrusion' },
        { id: 'scopy-rehab-meniscus-guide', note: 'Rehab after meniscus surgery' },
        { id: TR, s: 'failed', note: 'If it fails' }
      ], risks: [
        { name: 'Complications overall', spot: 'Pain, effusion, loss of motion.', prevent: 'Right patient and the right graft; salvage, not first line.', fix: 'Meta-analysis: complications 21.3%, graft tear 8.2%, immune reaction about 1%. See the page.', go: { id: TR, s: 'after', note: 'Results' } },
        { name: 'Graft tear', spot: 'Catching or locking again.', prevent: 'Protect: no weight for 4 weeks, brace to 90°, no loaded open-chain hamstring curls beyond 90° until 12 weeks (Kim).', fix: 'Described on the page.', go: { id: TR, s: 'kim', note: 'Kim' } },
        { name: 'Extrusion of the graft', spot: 'Graft pushed out on MRI.', prevent: 'Correct sizing, plugs fully seated, delayed rather than usual rehab in the Kim pictures.', fix: 'Described on the page.', go: { id: TR, s: 'kim', note: 'Kim' } }
      ] }
    ]
  }
  ,{
    id: 'pcl', title: 'PCL reconstruction', sub: 'Transtibial or inlay, single or double bundle', group: 'Knee arthroscopy',
    pages: ['scopy-pcl-guide'],
    aka: ['PCL surgery', 'posterior cruciate ligament reconstruction', 'PCL tibial inlay', 'transtibial PCL', 'killer turn', 'PCL double bundle', 'PCL op note'],
    stages: [
      { id: 'select', title: 'Patient selection', sub: 'Treat, or reconstruct', icon: 'Users', contra: [
          { t: 'Tibial inlay technique: a past vascular operation in that limb, because the anatomy behind the knee becomes distorted and unpredictable.', src: 'AANA Knee ch. 31 (Crow, Starman et al.)' },
          { t: 'After a knee dislocation: wait for the vascular and skin problems to settle, and fix fractures first. Medically unfit patients and active infection are contraindications (multiligament chapter).', src: 'AANA Knee ch. 34 (Stannard, Nuelle)' }
        ], rows: [
        { id: PC, s: 'decide', note: 'Who needs surgery and who does not' },
        { id: 'scopy-multiligament-guide', s: 'first', note: 'A PCL with other ligaments torn' },
        { id: 'scopy-corners-surgery-guide', note: 'Corners: treat them too' }
      ] },
      { id: 'plan', title: 'Pre-op planning', sub: 'Examine, stress X-rays, MRI, alignment', icon: 'Stethoscope', rows: [
        { id: 'scopy-ligament-exam-guide', s: 'pcl', note: 'Posterior drawer and the PCL tests' },
        { id: PC, s: 'esske', note: 'Stress X-rays and MRI: the numbers' },
        { id: 'scopy-mri-ligament-guide', s: 'pcl', note: 'The PCL on MRI' },
        { id: PC, s: 'choice', note: 'Single or double bundle, which graft' }
      ] },
      { id: 'ot', title: 'OT preparation', sub: 'Posteromedial safety incision, guide, graft', icon: 'Wrench', rows: [
        { id: PC, s: 'tech', note: 'Transtibial, inlay and all-inside techniques' },
        { id: 'scopy-positioning-guide', note: 'Position, tourniquet, anaesthesia' },
        { id: 'scopy-acl-instruments-guide', s: 'aim', note: 'Guides and the tip guide' },
        { id: 'scopy-sutures-anchors-guide', note: 'Sutures, anchors and knots' },
        { k: 'chk', id: 'scopy-setup', note: 'Checklist: before the first incision' }
      ] },
      { id: 'steps', title: 'Surgical steps', sub: 'Eight steps, one picture each', icon: 'Scissors', rows: [
        { id: PC, s: 'tech', note: 'Technique page part' },
        { id: PC, s: 'aana-steps', note: 'AANA step-by-step text' }
      ], steps: [
        { title: 'Plan the whole knee', fig: 'scopy-pcl-a5_3', figPage: PC, tray: ['Stress X-rays of both knees'],
          text: 'Identify and treat all the pathology: the principle of PCL reconstruction is to address every injured structure, and to check alignment in a chronic case.',
          pearl: 'Chronic PCL and corner laxity with a varus knee: correct the alignment first.', op: 'Examination under anaesthesia confirmed posterior laxity.', noVideo: 'The PCL videos below cover the whole operation, not this step alone.', go: { id: PC, s: 'esske', note: 'The numbers' } },
        { title: 'Clear the PCL footprint', fig: 'scopy-pcl-30_3', figPage: PC, video: 'eats-pcl-double', tray: ['Gravity inflow through the superolateral portal', 'Shaver and curved over-the-top instruments'],
          text: 'Clear the remaining tissue from the tibial footprint and check it with an instrument, viewing from behind through the back portal. Feel the two bumps on the back of the tibia: the guide sits between them. Clearing lets you see the true footprint, so the tunnel does not start off target.',
          op: 'The PCL footprint was cleared.', go: { id: PC, s: 'tech', note: 'All-inside and transtibial views' } },
        { title: 'Safety incision, then the tibial guide', fig: 'scopy-pcl-30_45', figPage: PC, tray: ['Extracapsular posteromedial safety incision (1.5 to 2 cm)', 'PCL/ACL guide through the inferior medial portal', 'Marking hook'],
          text: 'Make the small posteromedial incision and put a finger on the posterior tibia to protect the nerves and vessels. Place the guide between the two bumps on the posterior tibia.',
          bail: 'Put the safety incision in before you drill the tibia. The finger on the posterior tibia is how you know the guide wire is where you think it is.', op: 'A posteromedial safety incision was made and the tibial guide was placed.', noVideo: 'Whole-operation videos only.', go: { id: PC, s: 'tech', note: 'Safety incision and guide' } },
        { title: 'Drill the tibial tunnel', fig: 'scopy-pcl-30_8', figPage: PC, video: 'eats-pcl-double', tray: ['Standard cannulated reamer, sized to the graft', 'Cutter in the footprint'],
          text: 'Check the cutter or guide wire in the centre of the PCL footprint before drilling, then ream. In a transtibial tunnel a finger at the back of the tibia protects nerves and vessels; placing the guide low and lateral on the footprint lets the graft turn two smooth 45° angles and avoids the sharp killer turn.',
          pearl: 'Killer turn: the graft turns sharply at the posterior edge of the tibial tunnel; this is blamed for thinning and failure. Inlay avoids it.', op: 'The tibial tunnel was drilled with a cannulated reamer.', go: { id: PC, s: 'tech', note: 'Killer turn and inlay' } },
        { title: 'Femoral tunnel, inside-out', fig: 'scopy-pcl-29_4', figPage: PC, video: 'eats-pcl-quad', tray: ['Double-bundle aimers or an endoscopic reamer', 'Low outer portal'],
          text: 'Make the femoral tunnel inside-out through a low outer portal. In a double bundle leave at least a 5 mm bridge between the two tunnels.',
          op: 'The femoral tunnel was drilled inside-out.', go: { id: PC, s: 'tech', note: 'Femoral tunnel' } },
        { title: 'Pass the graft', fig: 'scopy-pcl-30_10cd', figPage: PC, tray: ['Suture retriever through the tibial tunnel', 'Graft: Achilles allograft (single bundle), or hamstring, patellar, quadriceps tendon'],
          text: 'Pass the graft around the corner into the femoral tunnel and seat the button on the femur. Tension at 90° of flexion and hold the foot up so gravity does not pull the shin back (AANA ch. 30): a shin sagging backwards fixes the graft too loose.',
          noVideo: 'Whole-operation videos only.', op: 'The graft was passed and fixed on the femoral side.', go: { id: PC, s: 'choice', note: 'Grafts' } },
        { title: 'Tension and fix', fig: 'scopy-pcl-30_14', figPage: PC, tray: ['Graft tensioning boot (cyclic method)', 'Foot support so gravity does not sag the tibia'],
          text: 'Cycle the knee and tension the graft with the tibia reduced forward. Fanelli tensions with the knee fully extended so the step-off is restored; the all-inside picture shows tensioning at 90° with the foot supported. The sources differ, so follow your plan.',
          bail: 'Tibia left sagging back when you fix: the graft heals slack. Reduce the tibia and support the foot before you fix.', op: 'The graft was cycled and tensioned with the tibia reduced and fixed on the tibial side.', noVideo: 'Whole-operation videos only.', go: { id: PC, s: 'tech', note: 'Tensioning' } },
        { title: 'Or the tibial inlay', fig: 'scopy-pcl-29_7', figPage: PC, tray: ['Prone position', 'Curved incision between gastrocnemius and semimembranosus', 'Bone block in a trough'],
          text: 'Inlay: prone, a curved incision, work between the gastrocnemius and semimembranosus, and set the bone block in a trough. It avoids the killer turn.',
          video: 'eats-pcl-inlay-transmedial', op: 'A tibial inlay technique was used.', go: { id: PC, s: 'tech', note: 'Inlay' } }
      ] },
      { id: 'checks', title: 'Intra-op checks', sub: 'Step-off restored, nerves safe, motion', icon: 'CircleCheck', rows: [
        { id: PC, s: 'tech', note: 'Technique points' },
        { id: PC, s: 'esske', note: 'Stress X-ray numbers' }
      ], checks: [
        { t: 'Posterior step-off is restored with the tibia reduced forward.', src: 'PCL page' },
        { t: 'The graft was cycled before final fixation.', src: 'PCL page' },
        { t: 'The guide wire sat where you meant it: finger on the posterior tibia, safety incision in.', src: 'PCL page' },
        { t: 'At least a 5 mm bridge between two femoral tunnels.', src: 'PCL page' },
        { t: 'Other ligaments and the corners are addressed, and alignment was considered.', src: 'PCL page' }
      ] },
      { id: 'post', title: 'Post-op', sub: 'Protect the tibia, then build the quadriceps', icon: 'Heart', rows: [
        { id: PC, s: 'rehab', note: 'Rehab aims and complications' },
        { id: 'scopy-rehab-other-guide', note: 'Rehab after PCL, multiligament and cartilage surgery' },
        { id: 'scopy-complications-ligament-guide', note: 'Complications of ligament surgery' }
      ], risks: [
        { name: 'Nerve or vessel injury', spot: 'Cold or pale foot, numb foot, swelling behind the knee.', prevent: 'Safety incision and a finger on the posterior tibia before you drill.', fix: 'The complications page.', go: { id: 'scopy-complications-nerve-vessel-guide', s: 'vessel', note: 'The artery' } },
        { name: 'Stiffness', spot: 'Will not straighten or bend.', prevent: 'Motion and quadriceps work; avoid the tibia sliding back.', fix: 'Early manipulation or release.', go: { id: PC, s: 'rehab', note: 'Rehab and complications' } },
        { name: 'Laxity returns', spot: 'Posterior sag again.', prevent: 'Treat the corners, correct alignment, avoid loaded open-chain hamstring work early.', fix: 'Several causes; see the page.', go: { id: PC, s: 'rehab', note: 'Rehab' } },
        { name: 'Infection or clot', spot: 'Hot knee; painful swollen calf.', prevent: 'Standard prevention.', fix: 'The page lists infection, thrombosis and compartment syndrome.', go: { id: PC, s: 'rehab', note: 'Complications' } }
      ] }
    ]
  }
  ,{
    id: 'acl-revision', title: 'Revision ACL reconstruction', sub: 'Find out why it failed, then plan tunnels, graft and stages', group: 'Knee arthroscopy', implant: 'allograft', fixation: '',
    pages: ['scopy-acl-revision-guide'],
    aka: ['revision ACL', 'ACL revision', 'failed ACL reconstruction', 're-rupture ACL', 'revision ACLR', 'two stage ACL revision', 'revision ACL op note'],
    stages: [
      { id: 'select', title: 'Patient selection', sub: 'Why it failed and what the patient expects', icon: 'Users', rows: [
        { id: RV, s: 'why', note: 'Why ACL grafts fail: biologic, technical, traumatic' },
        { id: 'scopy-failed-knee-guide', note: 'Still symptomatic: which problem is it?' },
        { id: RV, s: 'after', note: 'Counsel first: about 60% return to play' },
        { id: 'scopy-complications-ligament-guide', note: 'Stiffness and other problems first' }
      ] },
      { id: 'plan', title: 'Pre-op planning', sub: 'Films, CT, tunnels, graft, one or two stages', icon: 'Stethoscope', rows: [
        { id: RV, s: 'plan', note: 'X-rays, MRI, CT and the graft' },
        { id: RV, s: 'kim', note: 'Kim: reading tunnels on 3D CT' },
        { id: 'scopy-mri-ligament-guide', s: 'acl', note: 'The graft on MRI' },
        { id: 'scopy-ligament-exam-guide', s: 'acl', note: 'Examine: Lachman, pivot shift, other ligaments' },
        { id: 'scopy-acl-graft-guide', s: 'which', note: 'Which graft' }
      ] },
      { id: 'ot', title: 'OT preparation', sub: 'Set-up, extra portals, flexible reamers, implant removal set', icon: 'Wrench', rows: [
        { id: RV, s: 'plan', note: 'Portals for revision: high and tight, central medial' },
        { id: 'scopy-acl-instruments-guide', note: 'The ACL tray, with flexible reamers' },
        { id: 'scopy-acl-fixation-guide', note: 'Fixation: have more than one type ready' },
        { id: 'scopy-positioning-guide', note: 'Position, tourniquet, anaesthesia' },
        { k: 'chk', id: 'scopy-setup', note: 'Checklist: before the first incision' }
      ] },
      { id: 'steps', title: 'Surgical steps', sub: 'Eight steps, one picture each', icon: 'Scissors', rows: [
        { id: RV, s: 'aana-steps', note: 'AANA step-by-step text' },
        { id: SBG, s: 'pass', note: 'Passage, tension and fixation (same as primary)' }
      ], steps: [
        { title: 'Work out why it failed', fig: 'scopy-kim11_2', figPage: RV,
          text: 'A too-front femoral tunnel is the most common technical error; a new injury is the main cause today (32%). A tibial tunnel too far forward can hit the roof, and one too far back gives a vertical graft. Look at the CT before you scrub.',
          pearl: 'Femoral tunnel place is the leading cause of failure in revisions.', op: 'The cause of failure of the previous ACL reconstruction was assessed from the imaging.', noVideo: 'The revision video covers bone grafting of the tunnels, not this step alone.', go: { id: RV, s: 'why', note: 'Causes' } },
        { title: 'Plan tunnels, bone and stages', fig: 'scopy-kim11_3', figPage: RV,
          text: 'Tunnels wider than 16 to 17 mm: bone graft first and return in about 6 months. Otherwise one stage. Metal screws that do not interfere should stay, to avoid a bone void.',
          bail: 'Tunnel too wide for a new graft: stage it. Bone graft now, graft the ligament later.', op: 'The tunnels were assessed on CT and the operation was planned as a one-stage or two-stage reconstruction.', video: 'eats-acl-revision-bonegraft', go: { id: RV, s: 'plan', note: 'Plan' } },
        { title: 'Set up', fig: 'scopy-k-28_1', figPage: RV, tray: ['Leg holder', 'Flexible reamers (Kim uses them in all revisions)'],
          text: 'Use the standard set-up with the leg in a holder. Flexible reamers avoid hyperflexing the knee when you prepare the femur.',
          op: 'The patient was positioned in a leg holder and the knee was examined under anaesthesia.', noVideo: 'No video checked.', go: { id: RV, s: 'why', note: 'Set-up' } },
        { title: 'Make the portals', fig: 'scopy-k-28_2', figPage: RV, tray: ['High and tight anterolateral portal', 'Central medial portal'],
          text: 'The revision portals are a high and tight anterolateral, a central medial and an accessory anteromedial, so that you can see and reach old and new tunnels.',
          op: 'Portals were made for the revision.', noVideo: 'No video checked.', go: { id: RV, s: 'plan', note: 'Portals' } },
        { title: 'Remove hardware only if it interferes', noFig: 'No sourced picture of hardware removal has been found for this step.', tray: ['Removal set for your implant'],
          text: 'Metal screws that do not interfere should stay. When you ream through biocomposite screws, ream up from small sizes so the reamer does not deflect.',
          bail: 'Reamer deflects off a screw: use a smaller reamer first and work up in steps.', op: 'Hardware that interfered with the new tunnels was removed.', video: 'eats-acl-revision-bonegraft', go: { id: RV, s: 'plan', note: 'Plan' } },
        { title: 'Tunnels: reuse, or drill a new one', fig: 'scopy-kim11_2', figPage: RV, tray: ['Flexible reamers', 'Guide wire'],
          text: 'If an old tunnel is well placed, use it. If it is far off, drill a new one beside it. The hard case is the old tunnel that is nearly right.',
          pearl: 'The hard case is the old tunnel that is nearly right: it pulls you back to the same wrong place.', op: 'Femoral and tibial tunnels were prepared, reusing or redrilling as planned.', video: 'eats-acl-transtibial', go: { id: RV, s: 'kim', note: 'Kim: tunnels' } },
        { title: 'Pass and fix the graft', fig: 'scopy-atlas-acl-fix-endobutton-xray', figPage: 'scopy-acl-fixation-guide', tray: ['Fixation set'],
          text: 'Passage, tension and fixation follow the primary operation. Cycle the knee and check the tension after the femoral side.',
          op: 'The graft was passed, tensioned and fixed ({fix}).', video: 'eats-acl-btb', go: { id: SBG, s: 'pass', note: 'Passage, tension and fixation' } },
        { title: 'Treat what else is loose', fig: 'scopy-kim10_8', figPage: 'scopy-acl-all-guide', tray: ['ALL reconstruction set'],
          text: 'Missed instability is a common reason for a first failure. Treat the corners and consider lateral procedures with the ACL.',
          noVideo: 'No video checked.', op: 'Associated laxity was addressed.', go: { id: 'scopy-acl-all-guide', s: 'who', note: 'Lateral procedures' } }
      ] },
      { id: 'checks', title: 'Intra-op checks', sub: 'Tunnel place, tension, motion, other laxity', icon: 'CircleCheck', rows: [
        { id: SBG, s: 'checks', note: 'The primary checks (same list)' },
        { id: RV, s: 'kim', note: 'Tunnel place: front or back errors' }
      ], checks: [
        { t: 'The new femoral tunnel is not too far forward (the commonest technical cause).', src: 'Revision page, Kim' },
        { t: 'The tibial tunnel is not so far forward that the graft meets the roof, nor so far back that the graft is vertical.', src: 'Revision page, Kim' },
        { t: 'Full range of motion and laxity are checked after fixation.', src: 'Single-bundle page' },
        { t: 'Other instability has been looked for and treated.', src: 'Revision page' }
      ] },
      { id: 'post', title: 'Post-op', sub: 'Brace a month, then build; return at 9 to 12 months', icon: 'Heart', rows: [
        { id: RV, s: 'after', note: 'Brace, rehab, return, results' },
        { id: 'scopy-rehab-acl-guide', note: 'Rehab after ACL reconstruction' },
        { id: 'scopy-complications-ligament-guide', note: 'Complications in full' },
        { id: 'scopy-return-sport-guide', note: 'Return to running and sport' }
      ], risks: [
        { name: 'Stiffness', spot: 'Will not straighten or bend.', prevent: 'Full motion from day 1 in the revision protocol.', fix: 'Extension first, then flexion.', go: { id: 'scopy-complications-ligament-guide', s: 'stiff', note: 'The stiff knee' } },
        { name: 'Re-rupture', spot: 'New giving way.', prevent: 'Right tunnels, other laxity treated, counselling.', fix: 'Another revision: see this page.', go: { id: RV, s: 'why', note: 'Causes' } },
        { name: 'Condyle fracture or LCL origin injury', spot: 'Pain and swelling early, instability.', prevent: 'Careful reaming near the lateral condyle.', fix: 'Listed on the page.', go: { id: RV, s: 'after', note: 'Complications' } },
        { name: 'No return to sport', spot: 'Quadriceps weak, low confidence.', prevent: 'Counsel before surgery; about 60% return to play.', fix: 'Rehab and realistic goals.', go: { id: RV, s: 'after', note: 'Results' } }
      ] }
    ]
  }
  ,{
    id: 'mpfl', title: 'MPFL reconstruction', sub: 'Graft from the patella to the femoral saddle point', group: 'Knee arthroscopy', implant: 'hamstring graft', fixation: 'patella: anchors; femur: interference screw',
    pages: ['scopy-patella-surgery-guide'],
    aka: ['MPFL', 'medial patellofemoral ligament reconstruction', 'patellar instability surgery', 'patella dislocation surgery', 'MPFL reconstruction steps', 'MPFL op note', 'Schottle point'],
    stages: [
      { id: 'select', title: 'Patient selection', sub: 'Who needs it, and what else is wrong', icon: 'Users', rows: [
        { id: PS, s: 'who', note: 'Who: recurrent instability, exam, and first dislocations' },
        { id: PS, s: 'which', note: 'Which operation for which knee' },
        { id: PS, s: 'release', note: 'Lateral release: why it is not enough alone' },
        { id: 'scopy-patella-classify-guide', note: 'Classify the patella' }
      ] },
      { id: 'plan', title: 'Pre-op planning', sub: 'Exam, MRI, trochlea, TT-TG, graft', icon: 'Stethoscope', rows: [
        { id: 'scopy-meniscus-pf-exam-guide', s: 'patella', note: 'Examine the patella: glide, tilt, apprehension' },
        { id: 'scopy-mri-patella-guide', note: 'The patella on MRI: trochlea and TT-TG' },
        { id: PS, s: 'mpfl', note: 'Graft and technique' },
        { id: PS, s: 'combo', note: 'Tubercle transfer or trochleoplasty as well?' }
      ] },
      { id: 'ot', title: 'OT preparation', sub: 'Position, fluoroscopy, graft harvest, anchors', icon: 'Wrench', rows: [
        { id: 'scopy-positioning-guide', note: 'Position, tourniquet, anaesthesia' },
        { id: 'scopy-acl-graft-guide', s: 'hamstring', note: 'Hamstring harvest' },
        { id: 'scopy-sutures-anchors-guide', s: 'anchors', note: 'Anchors' },
        { id: 'rad-carm-guide', note: 'C-arm in theatre: a true lateral of the femur' },
        { k: 'chk', id: 'scopy-setup', note: 'Checklist: before the first incision' }
      ] },
      { id: 'steps', title: 'Surgical steps', sub: 'Eight steps, one picture each', icon: 'Scissors', rows: [
        { id: PS, s: 'mpfl', note: 'Technique, the page part' },
        { id: PS, s: 'aana-steps', note: 'AANA step-by-step text' }
      ], steps: [
        { title: 'Exam and scope first', fig: 'scopy-pat-k11_5', figPage: PS, tray: ['30° scope', 'Probe'],
          text: 'Check tilt and lateral translation on the scope before you realign anything, and look for loose bodies and cartilage damage.',
          op: 'Examination under anaesthesia and diagnostic arthroscopy were done and the patellar tilt and translation were confirmed.', video: 'eats-mpfl-anchors', go: { id: PS, s: 'reef', note: 'Exam and scope' } },
        { title: 'Harvest the graft', fig: 'scopy-k-24_5', figPage: 'scopy-acl-graft-guide', tray: ['Your harvest set', 'Sutures for the graft ends'],
          text: 'The hamstring tendon is the preferred graft in most patients (semitendinosus; gracilis if it is short). Allograft is mainly for revision.',
          bail: 'Short graft: have an allograft ready in the room.', op: 'A {graft} was harvested.', noVideo: 'The MPFL videos below cover the whole operation, not this step alone.', go: { id: PS, s: 'mpfl', note: 'Graft' } },
        { title: 'Patellar side: two anchors or tunnels', fig: 'scopy-pat-a8_4', figPage: PS, video: 'eats-mpfl-anchors', tray: ['Two anchors or tunnels about 1 cm apart', 'All-suture anchors (video)'],
          text: 'Place two tunnels or anchors near the articular margin, about 1 cm apart and to a depth of about 1 cm. Avoid drilling through the anterior cortex of the patella.',
          bail: 'Bone bridge breaks between the tunnels: patellar fracture risk. Use anchors or keep the bridge.', op: 'The graft was fixed to the patella with two anchors near the articular margin.', go: { id: PS, s: 'mpfl', note: 'Patella' } },
        { title: 'Find the femoral point', fig: 'scopy-pat-a8_5', figPage: PS, tray: ['Guide pin', 'C-arm, true lateral'],
          text: 'The femoral attachment is in the saddle between the medial epicondyle and the adductor tubercle. Check the pin on a true lateral view with the condyles overlapping (Schöttle).',
          bail: 'Wrong femoral point is a listed complication: check the pin on a true lateral before you drill.', op: 'The femoral point was located and checked on fluoroscopy.', video: 'eats-mpfl-allograft', go: { id: PS, s: 'mpfl', note: 'Femur' } },
        { title: 'Confirm the pin on fluoroscopy', fig: 'scopy-pat-k12_5', figPage: PS, tray: ['C-arm'],
          text: 'Lateral fluoroscopy of the distal femur with the guide pin on the femoral MPFL point: measure against the landmarks on the picture.',
          video: 'eats-mpfl-allograft', op: 'The guide pin position was confirmed on lateral fluoroscopy.', go: { id: PS, s: 'mpfl', note: 'Femur' } },
        { title: 'Check isometry', fig: 'scopy-pat-k12_6', figPage: PS, tray: ['Suture loop around the pin'],
          text: 'Loop a suture around the pin and flex the knee. If it lengthens in flexion, move the point distal; if it lengthens in extension, move it proximal.',
          pearl: 'Check the isometry before you drill: it is much easier to move a pin than a tunnel.', op: 'Isometry of the femoral point was checked with a suture.', noVideo: 'The MPFL videos cover the whole operation.', go: { id: PS, s: 'mpfl', note: 'Isometry' } },
        { title: 'Pass between layers and tension', fig: 'scopy-pat-a8_6', figPage: PS, video: 'eats-mpfl-allograft', tray: ['Interference screw or anchor on the femur'],
          text: 'Pass the graft between layers 2 and 3, outside the joint, so it does not rub and the native MPFL can be sewn to it. Leave the graft lax through the whole range: it should only tighten when the patella is pushed laterally.',
          bail: 'Overtightened graft: it overconstrains the patella and loads the medial facet. Loosen it and fix it lax.', op: 'The graft was passed between layers 2 and 3, tensioned lax and fixed on the femur ({fix}).', go: { id: PS, s: 'mpfl', note: 'Tension' } },
        { title: 'Decide what else is needed', fig: 'insall-65-59-algorithm', figPage: PS, tray: ['Tubercle osteotomy set if needed'],
          text: 'Fix every abnormal factor with its own procedure. Isolated MPFL reconstruction is an excellent choice for mild instability with no major abnormality. If you move the tubercle, do that before the MPFL.',
          pearl: 'A ligament that is always tight to hold the patella will probably fail later, so unload it by fixing the underlying problem.', noVideo: 'No video checked.', op: 'No additional realignment procedure was needed.', go: { id: PS, s: 'which', note: 'Which one, and when' } }
      ] },
      { id: 'checks', title: 'Intra-op checks', sub: 'Lax graft, centred patella, safe patella', icon: 'CircleCheck', rows: [
        { id: PS, s: 'mpfl', note: 'Tension and complications' },
        { id: PS, s: 'which', note: 'Other factors to fix' }
      ], checks: [
        { t: 'The graft is lax through the whole range and tightens only when the patella is pushed laterally.', src: 'MPFL page' },
        { t: 'The femoral pin was on the saddle point on a true lateral fluoroscopic view.', src: 'MPFL page, Schöttle' },
        { t: 'Isometry was tested with a suture before drilling.', src: 'MPFL page' },
        { t: 'The graft lies between layers 2 and 3, outside the joint.', src: 'MPFL page' },
        { t: 'No tunnel through the anterior patellar cortex; the bridge between tunnels is intact.', src: 'MPFL page' },
        { t: 'The patella tracks centred in the groove through the range.', src: 'Patella page (realignment pictures)' }
      ] },
      { id: 'post', title: 'Post-op', sub: 'Motion early, push flexion, watch for stiffness', icon: 'Heart', rows: [
        { id: PS, s: 'after', note: 'Rehab and stiffness' },
        { id: 'scopy-rehab-other-guide', note: 'Rehab pages' },
        { id: 'scopy-complications-nerve-vessel-guide', note: 'Complications' }
      ], risks: [
        { name: 'Stiffness', spot: 'Flexion under 90° at 6 weeks.', prevent: 'Early motion.', fix: 'Step up the therapy; manipulation may be needed at 9 to 12 weeks.', go: { id: PS, s: 'after', note: 'After surgery' } },
        { name: 'Patellar fracture', spot: 'Pain after a fall, swelling of the patella.', prevent: 'Keep the bone bridge; use anchors if the bone is thin.', fix: 'Complication listed on the page.', go: { id: PS, s: 'mpfl', note: 'Complications' } },
        { name: 'Overtightening or wrong point', spot: 'Medial facet pain, tight patella, stiffness.', prevent: 'Check isometry and leave the graft lax.', fix: 'Revise the graft or the tunnel.', go: { id: PS, s: 'mpfl', note: 'Tension and the femoral point' } },
        { name: 'Complications overall', spot: 'Reported in up to 26%.', prevent: 'Follow the checks.', fix: 'See the page.', go: { id: PS, s: 'mpfl', note: 'Complications list' } }
      ] }
    ]
  }
  ,{
    id: 'cartilage', title: 'Cartilage repair: microfracture, plugs, cells', sub: 'Choose by size and depth, then do marrow stimulation or transfer', group: 'Knee arthroscopy', implant: 'none', fixation: '',
    pages: ['scopy-cartilage-choose-guide', 'scopy-cartilage-restore-guide'],
    aka: ['microfracture', 'OATS', 'osteochondral autograft transfer', 'mosaicplasty', 'ACI', 'autologous chondrocyte implantation', 'cartilage restoration', 'cartilage defect surgery', 'osteochondral allograft', 'cartilage op note'],
    stages: [
      { id: 'select', title: 'Patient selection', sub: 'Symptomatic grade 3 to 4, after non-operative care', icon: 'Users', contra: [
          { t: 'Marrow stimulation (ch. 16): generalised degenerative change, uncontained chondral lesions, axial malalignment over 5° (for condyle lesions), patellar maltracking or instability (for patellofemoral lesions).', src: 'AANA Knee ch. 16 (Kellum, Lin, Mithoefer)' },
          { t: 'Also: high-grade ligament laxity (translation over 10 mm) needing stabilisation, tumour, infection, inflammatory arthropathy, a systemic cartilage disorder, poor compliance.', src: 'AANA Knee ch. 16' },
          { t: 'Debated, not absolute: symptoms for over 12 months, BMI over 30, meniscal deficiency, defect over 4 cm², age over 60.', src: 'AANA Knee ch. 16' },
          { t: 'Cell-based repair (ch. 21): bipolar lesion, marked bone-marrow oedema under the defect, more than 5 mm of untreated bone loss, an unaddressed meniscectomy or malalignment.', src: 'AANA Knee ch. 21 (Yanke, Merkow et al.)' },
          { t: 'Patellofemoral defects (ch. 19): pain that is atypical (complex regional pain) or not explained by the cartilage, or a patient unwilling to follow the rehab.', src: 'AANA Knee ch. 19 (Mascarenhas, Nho, Farr)' }
        ], rows: [
        { id: CC, s: 'when', note: 'Who: after 3 to 6 months, and what to correct first' },
        { id: CC, s: 'chondro', note: 'Debridement and lavage: who benefits' },
        { id: CR, s: 'pf', note: 'Patellofemoral lesions: tracking first' },
        { id: 'scopy-ocd-guide', note: 'Osteochondritis dissecans' }
      ] },
      { id: 'plan', title: 'Pre-op planning', sub: 'Size, depth, alignment, choose the procedure', icon: 'Stethoscope', rows: [
        { id: 'scopy-mri-cartilage-guide', note: 'Cartilage and bone on MRI' },
        { id: CC, s: 'grades', note: 'Grades on the monitor' },
        { id: CC, s: 'micro', note: 'Microfracture: indications and limits' },
        { id: CR, s: 'oats', note: 'Plugs: who' },
        { id: CR, s: 'aci', note: 'Cells: two operations' },
        { id: CR, s: 'oca', note: 'Fresh allograft: logistics' }
      ] },
      { id: 'ot', title: 'OT preparation', sub: 'Set-up, awl or plug set, donor check', icon: 'Wrench', rows: [
        { id: 'scopy-positioning-guide', note: 'Position, tourniquet, anaesthesia' },
        { id: 'scopy-instrument-set-guide', note: 'Instruments one by one' },
        { id: CR, s: 'oca', note: 'Allograft: check donor, side and size before the day' },
        { k: 'chk', id: 'scopy-setup', note: 'Checklist: before the first incision' }
      ] },
      { id: 'steps', title: 'Surgical steps', sub: 'Microfracture first, then plugs and cells', icon: 'Scissors', rows: [
        { id: CC, s: 'micro', note: 'Microfracture steps' },
        { id: CR, s: 'aana-steps', note: 'AANA text for plugs, allograft and cells' }
      ], steps: [
        { title: 'Look at the whole joint first, then grade', fig: 'scopy-cart-a7_4', figPage: CC, tray: ['30° scope', 'Probe'],
          text: 'Look at the whole joint before you treat the lesion, and probe every defect: the probe tells you the depth, the edge and whether the cartilage is soft or stable.',
          pearl: 'Most cartilage lesions found at arthroscopy cause no symptoms. Treat the lesion that explains the symptoms.', op: 'Diagnostic arthroscopy was done and the chondral lesion was graded and probed.', video: 'eats-knee-survey', go: { id: CC, s: 'when', note: 'Selection' } },
        { title: 'Debride to stable shoulders', fig: 'scopy-cart-a7_11', figPage: CC, tray: ['Shaver', 'Curette'],
          text: 'Debride and measure the defect. Remove loose flaps and unstable edges so the defect has a sharp, vertical border against healthy cartilage.',
          bail: 'An unstable edge left in place is a listed complication. Cut back to healthy cartilage.', op: 'The defect was debrided to stable shoulders and measured.', noVideo: 'No video of debridement alone has been checked.', go: { id: CC, s: 'micro', note: 'Steps' } },
        { title: 'Remove the calcified layer', fig: 'scopy-cart-k19_4', figPage: CC, tray: ['Curette'],
          text: 'Take off the calcified layer so that marrow cells can reach the defect, but keep the subchondral plate.',
          bail: 'Too aggressive removal raises bone overgrowth, seen in 25 to 49% of defects, and can break the plate.', op: 'The calcified layer was removed.', noVideo: 'The microfracture video is on the next step.', go: { id: CC, s: 'micro', note: 'Steps' } },
        { title: 'Make the holes', fig: 'scopy-cart-a7_13', figPage: CC, video: 'eats-microfracture', tray: ['Awl or microfracture pick'],
          text: 'Make holes about 4 mm deep and 3 to 4 mm apart. Keep bone bridges so the subchondral plate stays strong. Fibrocartilage fills the defect, so it suits small lesions in patients under 35.',
          bail: 'Holes too close together, or skiving: the bone plate breaks. Keep the bridges.', op: 'Microfracture was done with holes about 4 mm deep and 3 to 4 mm apart.', go: { id: CC, s: 'micro', note: 'Microfracture' } },
        { title: 'Check the holes, or use a scaffold', fig: 'scopy-cart-k16_7', figPage: CC, tray: ['Scaffold or membrane (optional)'],
          text: 'Check the depth of the holes. Scaffold-augmented marrow stimulation uses the same indications. No technique has proven clinical superiority.',
          video: 'eats-microfracture', op: 'The depth of the holes was checked.', go: { id: CC, s: 'micro', note: 'Scaffold' } },
        { title: 'Plugs: measure the defect', fig: 'scopy-cart-k17_3', figPage: CR, video: 'eats-oats', tray: ['Calibrated ruler', 'Plug harvesting set'],
          text: 'Plug transfer (OATS) suits a focal grade III to IV defect 10 to 25 mm across, age under 50, a stable knee and no major arthritis or malalignment. Measure the defect on the scope first.',
          op: 'The defect was measured for plug transfer.', go: { id: CR, s: 'oats', note: 'Plugs' } },
        { title: 'Harvest from a low-load area', fig: 'scopy-cart-k17_4', figPage: CR, video: 'eats-oats', tray: ['Harvester at right angles to the surface'],
          text: 'Harvest from the far medial or lateral edge of the trochlear flare (the preferred site) or the intercondylar notch, at right angles. Make the socket 1 mm smaller than the plug for a press fit.',
          bail: 'Harvest-site pain is about 5%. A cleft between plugs or death of cells at the edges are the known problems.', op: 'Osteochondral plugs were harvested and press-fitted into the socket.', go: { id: CR, s: 'oats', note: 'Technique' } },
        { title: 'Or cells: biopsy, then patch', fig: 'scopy-cart-k20_1', figPage: CR, tray: ['Periosteal or collagen patch', 'Fibrin glue', 'Syringe for cells'],
          text: 'ACI is two operations: a biopsy of healthy cartilage (300 to 400 mg), then cells grown over 3 to 4 weeks, then the implant under a sewn, sealed patch. It is second-line after failed marrow stimulation, debridement or plug transfer.',
          bail: 'Patch overgrowth, partial detachment and adhesions in the first 4 to 6 months: these are the known early problems.', noVideo: 'No cell implant video checked.', op: 'Autologous chondrocyte implantation was done.', go: { id: CR, s: 'aci', note: 'Cells' } }
      ] },
      { id: 'checks', title: 'Intra-op checks', sub: 'Stable edges, plate intact, press-fit, tracking', icon: 'CircleCheck', rows: [
        { id: CC, s: 'after', note: 'Complications to avoid' },
        { id: CC, s: 'when', note: 'What overloads the lesion' }
      ], checks: [
        { t: 'The edge of the defect is stable and vertical.', src: 'Cartilage choose page' },
        { t: 'Holes are 4 mm deep, 3 to 4 mm apart, with bone bridges kept.', src: 'Cartilage choose page' },
        { t: 'The calcified layer is off, but the plate is not broken.', src: 'Cartilage choose page' },
        { t: 'Plugs sit press-fit in a socket 1 mm smaller than the plug.', src: 'Cartilage restore page' },
        { t: 'For patellofemoral defects: tracking was corrected first (TT-TG under 15 mm is normal).', src: 'Cartilage restore page' },
        { t: 'Malalignment, laxity and missing meniscus that overload the lesion were addressed.', src: 'Cartilage choose page' }
      ] },
      { id: 'post', title: 'Post-op', sub: 'Protect the repair; weight bearing depends on the procedure', icon: 'Heart', rows: [
        { id: CC, s: 'after', note: 'Complications to avoid and rehab' },
        { id: 'scopy-rehab-other-guide', s: 'cart', note: 'Rehab after cartilage surgery' },
        { id: CR, s: 'oca', note: 'Allograft rehab: toe-touch for 6 weeks' },
        { id: CR, s: 'pf', note: 'Patellofemoral rehab: extension for 4 to 6 weeks' }
      ], risks: [
        { name: 'Bone overgrowth in the defect', spot: 'Pain, catching; seen in 25 to 49% after marrow stimulation.', prevent: 'Do not remove the calcified layer too aggressively.', fix: 'See the page.', go: { id: CC, s: 'micro', note: 'Microfracture' } },
        { name: 'Broken bone plate', spot: 'Pain, subchondral collapse.', prevent: 'Holes not too close together; keep the bridges.', fix: 'See the page.', go: { id: CC, s: 'after', note: 'Complications' } },
        { name: 'Harvest-site pain or fracture', spot: 'Pain about 5% at the donor site.', prevent: 'Harvest from a low-load area at right angles.', fix: 'See the plug page.', go: { id: CR, s: 'oats', note: 'Problems' } },
        { name: 'Patch problems (ACI)', spot: 'Overgrowth, detachment, adhesions in 4 to 6 months.', prevent: 'Watertight patch, saline test.', fix: 'See the page.', go: { id: CR, s: 'aci', note: 'Cells' } }
      ] }
    ]
  }
  ,{
    id: 'knee-fracture-scopy', title: 'Arthroscopy for tibial plateau and eminence fractures', sub: 'See the joint, raise the surface, fix it', group: 'Knee arthroscopy', implant: 'cannulated screws', fixation: '',
    pages: ['scopy-knee-fracture-guide'],
    aka: ['arthroscopic reduction internal fixation knee', 'ARIF plateau', 'tibial eminence fracture fixation', 'Schatzker type III arthroscopy', 'tibial spine avulsion fixation', 'arthroscopic fracture knee', 'tibial plateau arthroscopic assisted'],
    stages: [
      { id: 'select', title: 'Patient selection', sub: 'Which fractures suit the scope', icon: 'Users', rows: [
        { id: KF, s: 'what', note: 'Why the scope helps, and the classifications' },
        { id: 'trauma-tibial-plateau-guide', note: 'The tibial plateau fracture page (open and nailing options)' },
        { id: 'scopy-acl-child-guide', note: 'Eminence fracture in a child: see the ACL child page' }
      ] },
      { id: 'plan', title: 'Pre-op planning', sub: 'X-ray, CT, classify', icon: 'Stethoscope', rows: [
        { id: KF, s: 'what', note: 'Schatzker and Meyers-McKeever pictures' },
        { id: 'trauma-classification-library-guide', note: 'Classifications by region' },
        { k: 'chk', id: 'scopy-setup', note: 'Checklist: before the first incision' }
      ] },
      { id: 'ot', title: 'OT preparation', sub: 'Leg holder, C-arm, fluid control', icon: 'Wrench', rows: [
        { id: KF, s: 'plateau', note: 'Set-up: leg holder, tourniquet, C-arm inverted' },
        { id: 'rad-carm-guide', note: 'C-arm in theatre' },
        { id: 'scopy-fluid-guide', note: 'Fluid, pumps and pressure' },
        { id: 'scopy-acl-instruments-guide', note: 'ACL guide and tips (eminence tunnels)' }
      ] },
      { id: 'steps', title: 'Surgical steps', sub: 'Eight steps, one picture each', icon: 'Scissors', rows: [
        { id: KF, s: 'plateau', note: 'The plateau steps' },
        { id: KF, s: 'eminence', note: 'The eminence steps' },
        { id: KF, s: 'aana-steps', note: 'AANA text' }
      ], steps: [
        { title: 'Classify the fracture', fig: 'scopy-aana-k4_1', figPage: KF,
          text: 'Use Schatzker for the plateau and Meyers and McKeever for an eminence avulsion. The type decides whether arthroscopy helps: for types V and VI, reduce the big splits first and finish with a plate.',
          op: 'The fracture was classified on imaging.', noVideo: 'The fracture videos cover the fixation, not the classification.', go: { id: KF, s: 'what', note: 'Why the scope helps' } },
        { title: 'Set up', noFig: 'No sourced picture of the set-up for this operation.', tray: ['Circumferential leg holder', 'Tourniquet', 'C-arm, inverted so its plate is the table'],
          text: 'Supine with the knee at 90° over the end of the table. If you plan open plating, dissect first so the fluid drains out through the wound.',
          bail: 'Compartment syndrome from fluid is a listed risk (AANA). If you plan plating, dissect first so the fluid drains out through the wound.', op: 'The patient was positioned supine with a leg holder and C-arm.', video: 'eats-plateau-arif', go: { id: KF, s: 'plateau', note: 'Set-up' } },
        { title: 'Wash out and look', fig: 'scopy-aana-k4_5', figPage: KF, tray: ['Accessory lateral portal at joint-line level'],
          text: 'Wash out the haemarthrosis, look at the fracture, then survey the menisci and ligaments. An accessory lateral portal helps to retract the meniscus and see the front of the plateau.',
          pearl: 'The lateral plateau is convex and 2 to 3 mm higher than the medial: do not raise a depressed lateral fragment only to the medial level.', op: 'The haemarthrosis was washed out and the fracture and associated injuries were assessed.', video: 'eats-plateau-arif', go: { id: KF, s: 'plateau', note: 'Look' } },
        { title: 'Depression: guide pin and tamp', fig: 'scopy-rand31_7', figPage: KF, tray: ['Aiming guide', 'Coring reamer', 'Cannulated tamp'],
          text: 'Aim the pin at the middle of the depressed fragment, open a small cortical window with a coring reamer, and raise the surface with the tamp under the scope. The bone from the window is your graft. Raise a little high, then flex the knee so the femoral condyle moulds the surface.',
          bail: 'Widening of the plateau not closed: it gives abnormal contact with the femoral condyles. Close the width.', op: 'The depressed fragment was elevated with a cannulated tamp and grafted.', video: 'eats-plateau-arif', go: { id: KF, s: 'plateau', note: 'Steps' } },
        { title: 'Fix', fig: 'scopy-rand31_9', figPage: KF, tray: ['Cannulated lag screws with washers', 'Bioabsorbable interference screw', 'Buttress screw or plate'],
          text: 'Type I split: reduce, hold with wires about 1 cm below the surface, then percutaneous lag screws with washers. Depression: AANA uses a large bioabsorbable interference screw through the window; Randelli uses two or three large cannulated screws with washers. Types V and VI need a plate.',
          bail: 'First screw too long and prominent: replace it.', op: 'The fracture was fixed with percutaneous {graft} ({fix}).', video: 'eats-plateau-arif', go: { id: KF, s: 'plateau', note: 'Fixation and the two books' } },
        { title: 'Eminence: look and clear', fig: 'scopy-aana-k4_2', figPage: KF, tray: ['Probe or hook', 'Temporary stitch to hold the meniscus away'],
          text: 'Clear callus, clot and trapped meniscus from the bed. The front horn or the intermeniscal ligament is often trapped. Not fully reducing the fragment changes the ACL length and leaves the knee unstable.',
          op: 'The eminence fracture bed was cleared of clot and trapped meniscus.', video: 'eats-tibial-eminence-bridge', go: { id: KF, s: 'eminence', note: 'Eminence steps' } },
        { title: 'Eminence: suture fixation', fig: 'scopy-aana-k4_8', figPage: KF, tray: ['90° suture hook', 'Heavy high-strength suture', 'ACL guide for two tunnels'],
          text: 'Pass a heavy suture through the ACL fibres close to the fragment, make two tunnels medial and lateral to the fragment, pull the sutures down to reduce and tie them over the tibial tubercle while the assistant pushes the tibia back.',
          pearl: 'Clear the bed, reduce, and tie under tension while the assistant pushes the tibia back.', op: 'The eminence fragment was reduced and fixed with sutures through tibial tunnels.', video: 'eats-tibial-eminence-bridge', go: { id: KF, s: 'eminence', note: 'Suture fixation' } },
        { title: 'Finish and check for impingement', noFig: 'No sourced picture of the final check.', tray: ['Scope'],
          text: 'Check the full range of motion for impingement before you close. A screw may be removed at 8 to 12 weeks. For a growing child keep tunnels and screws away from the growth plate.',
          op: 'Full range of motion was checked without impingement.', video: 'eats-plateau-arif', go: { id: KF, s: 'eminence', note: 'Finish' } }
      ] },
      { id: 'checks', title: 'Intra-op checks', sub: 'Surface level, width, reduction, motion', icon: 'CircleCheck', rows: [
        { id: KF, s: 'what', note: 'Why the surface height and width matter' },
        { id: KF, s: 'after', note: 'Risks in the two books' }
      ], checks: [
        { t: 'Surface raised to the right height, not to the medial level for a lateral fragment.', src: 'Knee fracture page, AANA ch. 4' },
        { t: 'Width of the plateau closed.', src: 'Knee fracture page' },
        { t: 'Eminence fragment fully reduced and the tibia pushed back while tying.', src: 'Knee fracture page' },
        { t: 'Screw not prominent, and not wider than a third of an eminence fragment.', src: 'Knee fracture page, Randelli ch. 31' },
        { t: 'Full motion without impingement.', src: 'Knee fracture page' },
        { t: 'Compartments soft: fluid did not run into the leg.', src: 'Knee fracture page' }
      ] },
      { id: 'post', title: 'Post-op', sub: 'Protect weight bearing, early motion', icon: 'Heart', rows: [
        { id: KF, s: 'after', note: 'Rehab and risks in both books' },
        { id: 'trauma-tibial-plateau-guide', note: 'Plateau aftercare in the trauma page' },
        { id: 'scopy-complications-ligament-guide', note: 'Stiffness and ligament complications' }
      ], risks: [
        { name: 'Compartment syndrome', spot: 'Tense, painful leg out of proportion.', prevent: 'Let the fluid drain (dissect first if plating).', fix: 'See the compartment syndrome page.', go: { id: 'trauma-compartment-guide', note: 'Compartment syndrome' } },
        { name: 'Hidden fracture lines displace', spot: 'Loss of reduction on follow-up films.', prevent: 'Look for hidden lines and fix them.', fix: 'Return to theatre.', go: { id: KF, s: 'after', note: 'Risks' } },
        { name: 'Laxity, screw pain, extension loss (eminence)', spot: 'Loose knee, pain over the screw, cannot straighten.', prevent: 'Fully reduce the fragment; check impingement.', fix: 'Screw removal at 8 to 12 weeks; see the page.', go: { id: KF, s: 'after', note: 'Risks' } },
        { name: 'DVT and infection', spot: 'Calf swelling; hot knee.', prevent: 'Thromboprophylaxis until weight-bearing.', fix: 'Standard treatment.', go: { id: KF, s: 'after', note: 'Risks' } }
      ] }
    ]
  }
  ,{
    id: 'synovectomy', title: 'Knee synovectomy and plica resection', sub: 'Front first, then the back; to the shiny capsule', group: 'Knee arthroscopy', implant: 'none', fixation: '',
    pages: [SY],
    aka: ['synovectomy', 'plica', 'plica syndrome', 'PVNS', 'pigmented villonodular synovitis', 'synovial chondromatosis', 'haemophilia knee', 'loose body removal', 'arthroscopic synovectomy'],
    stages: [
      { id: 'select', title: 'Patient selection', sub: 'Plica, PVNS, chondromatosis, haemophilia', icon: 'Users', contra: [
          { t: 'Absolute: a malignant disease inside the joint (for example synovial sarcoma). Its treatment is wide excision with chemotherapy or radiation, not a scope synovectomy.', src: 'AANA Knee ch. 2 (Anavian, Born, Fadale)' },
          { t: 'Relative: the surgeon is not confident to do a complete synovectomy. An incomplete one lets the disease come back, so use an open approach or refer to an experienced arthroscopist.', src: 'AANA Knee ch. 2' },
          { t: 'Relative: severe arthritis, deformity or contracture (advanced osteoarthritis, rheumatoid or seronegative arthritis, haemophilia). Knee replacement is the definitive treatment there.', src: 'AANA Knee ch. 2' }
        ], rows: [
        { id: SY, s: 'plica', note: 'Plica syndrome: non-operative first' },
        { id: SY, s: 'syn', note: 'Indications for synovectomy' },
        { id: SY, s: 'loose', note: 'Loose bodies' }
      ], gaps: ['Arthroscopy is not advised only to confirm a plica (page).'] },
      { id: 'plan', title: 'Pre-op planning', sub: 'Examine and image', icon: 'Stethoscope', rows: [
        { id: SY, s: 'plica', note: 'Hughson test, MRI and ultrasound limits' },
        { id: SY, s: 'loose', note: 'Finding loose bodies: MR arthrography' }
      ] },
      { id: 'ot', title: 'OT preparation', sub: 'Tourniquet, leg holder, both scopes', icon: 'Wrench', rows: [
        { id: SY, s: 'syn', note: 'Set-up and portals' },
        { k: 'chk', id: 'scopy-setup', note: 'Checklist: before the first incision' }
      ] },
      { id: 'steps', title: 'Surgical steps', sub: 'Six steps', icon: 'Scissors', rows: [
        { id: SY, s: 'syn', note: 'The step-by-step text' },
        { id: SY, s: 'aana-steps', note: 'AANA: the chapter steps' }
      ], steps: [
        { title: 'Set-up and portals', fig: 'scopy-syn-k2_4', figPage: SY, tray: ['Thigh tourniquet', 'Leg holder', '30° and 70° scopes'],
          text: 'Supine, thigh tourniquet, leg holder 4 finger-breadths above the patella, 30° and 70° scopes. Low pump pressure at first. Anterolateral and anteromedial portals, then lateral and medial suprapatellar portals about 1 cm above and 1 cm lateral or medial to the patella corner.',
          op: 'The patient was supine with a thigh tourniquet and leg holder. Standard portals and suprapatellar portals were made.', noVideo: 'No full synovectomy video has been checked; the knee survey video shows the order of looking.', go: { id: SY, s: 'syn', note: 'Set-up' } },
        { title: 'Look, and take a biopsy', fig: 'scopy-pat-a9_4', figPage: SY, tray: ['Punch or grasper for biopsy'],
          text: 'Survey the knee and take a biopsy of suspicious synovium. Local PVNS is often at the anterior horn of the medial meniscus; diffuse PVNS involves the posterior knee almost always.',
          op: 'Diagnostic arthroscopy was done and a synovial biopsy taken.', video: 'eats-knee-survey', go: { id: SY, s: 'syn', note: 'PVNS' } },
        { title: 'Front compartment', fig: 'scopy-pat-a9_6', figPage: SY, tray: ['Shaver by triangulation'],
          text: 'Shave the pouch, gutters and notch by triangulation. Resect to the shiny capsule. For diffuse PVNS, complete synovectomy gives better results than partial.',
          op: 'Anterior synovectomy of the suprapatellar pouch, gutters and notch was done to the shiny capsule.', noVideo: 'No full synovectomy video has been checked; the knee survey video shows the order of looking.', go: { id: SY, s: 'syn', note: 'Front' } },
        { title: 'Back compartments', fig: 'scopy-syn-k2_6', figPage: SY, tray: ['70° scope', 'Spinal needle', 'Posteromedial and posterolateral portals'],
          text: 'Flex 70 to 90 degrees. Use the modified Gillquist view under the PCL with the 70° scope, a spinal needle, then posteromedial and posterolateral portals under vision.',
          bail: 'The posteromedial portal is 16 to 35 mm from the saphenous vein and the posterolateral portal 40 to 52 mm from the peroneal nerve.', op: 'Posterior compartments were entered by the Gillquist view and posteromedial and posterolateral portals; posterior synovectomy was done.', video: 'eats-posteromedial-portals', go: { id: SY, s: 'syn', note: 'Back' } },
        { title: 'Loose bodies and plica', fig: 'scopy-cart-a7_10', figPage: SY, tray: ['Grasper', '70° scope for the back'],
          text: 'Loose bodies in the posterior compartment are hard to reach: use posterior portals and the 70° scope. Treat the cause too: an OCD lesion, a cartilage defect or synovial disease. A plica, if removed, is resected fully up to the synovial junction.',
          op: 'Loose bodies were removed and the plica resected to the synovial junction.', noVideo: 'No full synovectomy video has been checked; the knee survey video shows the order of looking.', go: { id: SY, s: 'loose', note: 'Loose bodies' } },
        { title: 'Finish', noFig: 'The page has no figure for the closing.', tray: ['Drain', 'Compression dressing'],
          text: 'Drain for at least a day if bleeding, compression dressing, early motion. Most reach near-normal activity by week 4.',
          op: 'A drain and compression dressing were applied.', noVideo: 'No full synovectomy video has been checked; the knee survey video shows the order of looking.', go: { id: SY, s: 'syn', note: 'After' } }
      ] },
      { id: 'checks', title: 'Intra-op checks', sub: 'To the shiny capsule, both compartments', icon: 'CircleCheck', rows: [
        { id: SY, s: 'syn', note: 'Steps and complications' }
      ], checks: [
        { t: 'Resected to the shiny capsule in front.', src: 'Synovium page' },
        { t: 'Posterior portals made under vision, away from the saphenous vein and peroneal nerve.', src: 'Synovium page' },
        { t: 'Loose bodies found and the cause treated.', src: 'Synovium page' }
      ] },
      { id: 'post', title: 'Post-op', sub: 'Motion early; watch bleeding', icon: 'Heart', rows: [
        { id: SY, s: 'plica', note: 'After plica surgery' },
        { id: SY, s: 'syn', note: 'After synovectomy' }
      ], risks: [
        { name: 'Haemarthrosis, stiffness, adhesions', spot: 'Tense swollen knee; loss of motion.', prevent: 'Drain if bleeding, compression dressing, early motion.', fix: 'Listed complications also include nerve or vessel injury, CRPS and incomplete resection.', go: { id: SY, s: 'syn', note: 'Complications' } },
        { name: 'Recurrence of plica symptoms', spot: 'Pain returns.', prevent: 'Recurrence usually means another problem was left untreated.', fix: 'Look for the other cause.', go: { id: SY, s: 'plica', note: 'Plica' } }
      ] }
    ]
  }
];
