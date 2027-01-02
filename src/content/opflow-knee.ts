/** Operation flows for knee arthroscopy (data only). See opflow.ts for the rules. */
import type { OpFlow } from './opflow';

const MR = 'scopy-meniscus-repair-guide';
const MA = 'scopy-meniscus-access-guide';
const RT = 'scopy-meniscus-root-guide';
const RP = 'scopy-meniscus-ramp-guide';
const TR = 'scopy-meniscus-transplant-guide';
const PC = 'scopy-pcl-guide';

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
          noVideo: 'No video of the set-up alone has been checked yet.', go: { id: MA, s: 'position', note: 'Position and release' } },
        { title: 'Survey and probe the tear', fig: 'scopy-atlas-m2_20', figPage: 'scopy-meniscus-tears-guide', tray: ['30° scope', 'Probe'],
          text: 'Probe both surfaces and lift the fragment. The probe, not the scan, tells you whether it moves. A tear is unstable if it engages or displaces about 5 mm or more.',
          pearl: 'Check what you see against the signs: a tear on the monitor is not by itself a reason to cut or repair.', op: 'Diagnostic arthroscopy was done. The meniscal tear was probed and found unstable.',
          noVideo: 'No video of the survey alone has been checked yet.', go: { id: 'scopy-meniscus-tears-guide', s: 'stable', note: 'Stable or unstable' } },
        { title: 'Prepare the tear', fig: 'scopy-k-7_6', figPage: MR, tray: ['Rasp', '18 or 20 gauge needle for trephination', 'Shaver'],
          text: 'Rasp both surfaces and trephinate with an 18 or 20 gauge needle, so that bleeding and new vessels reach the tear.',
          pearl: 'A Mulberry knot can help reduce the tear.', op: 'The tear was rasped on both surfaces and trephinated.', noVideo: 'No video of tear preparation has been checked yet.', go: { id: MR, s: 'steps', note: 'Repair technique' } },
        { title: 'Make the safety incision (inside-out)', fig: 'scopy-k-7_5', figPage: MA, tray: ['Popliteal retractor (lateral)', 'Long needles with 2-0 double-limbed sutures'],
          text: 'Posteromedial: knee at 20 to 30°, a 4 to 6 cm incision behind the MCL. Posterolateral: knee at 90°, behind the LCL and in front of the biceps, with a popliteal retractor. The incision protects the nerves and artery.',
          bail: 'You cannot see the needle meet the retractor: the incision is usually too high, so move the retractor lower. Nerve irritation was 9% after inside-out and 2% after all-inside repair.',
          op: 'A posteromedial safety incision was made and the capsule exposed.', noVideo: 'No video of the incision alone has been checked yet.', go: { id: MA, s: 'incisions', note: 'Incisions' } },
        { title: 'Pass the sutures', fig: 'scopy-atlas-m2_21', figPage: MR, tray: ['Cannula at right angles to the tear', 'Double-limbed 2-0 sutures'],
          text: 'Inside-out: pass sutures 3 to 5 mm apart, above and below the tear, scoping from the same-side portal with the cannula in the opposite portal so the needle does not point straight back. Vertical mattress holds best.',
          pearl: 'Vertical mattress sutures hold better than other patterns.', op: 'Vertical mattress sutures were passed across the tear, 3 to 5 mm apart.', noVideo: 'No video of suture passing has been checked yet.', go: { id: MR, s: 'repair-steps', note: 'Inside-out steps' } },
        { title: 'Or repair all-inside or outside-in', fig: 'scopy-atlas-m2_23', figPage: MR, tray: ['All-inside device with skid, sheath or cannula', 'Knot pusher', '18-gauge spinal needle (outside-in)'],
          text: 'Check the portal gives a right-angle approach. Centre the device on the tear, reduce it and place vertical mattress sutures 4 to 5 mm apart. Outside-in: pass the needle through the capsule, rim and torn piece, then shuttle a suture.',
          bail: 'The commonest problem is the implant itself: all-inside devices can misfire or scratch the cartilage. Choose the device and the angle before you fire it.', op: 'The tear was repaired with an all-inside device.', noVideo: 'No video of all-inside repair has been checked yet.', go: { id: MR, s: 'choose', note: 'Which technique' } },
        { title: 'Tie and check the repair', fig: 'scopy-k-7_7', figPage: MR, tray: ['Knot pusher'],
          text: 'Tie the sutures on the capsule while you watch the tear close from inside. Tighten, but do not over-tighten: puckering of the meniscus means the suture is too tight.',
          bail: 'Puckering: you tied too tight. Loosen and retie so the edges meet without gathering.', op: 'The sutures were tied over the capsule and the repair was reduced and stable.', noVideo: 'No video of knot tying for meniscus repair has been checked yet.', go: { id: MR, s: 'steps', note: 'Tying and tension' } },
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
      { id: 'select', title: 'Patient selection', sub: 'Suspect it, then prove it', icon: 'Users', rows: [
        { id: RT, s: 'suspect', note: 'When to suspect a root tear' },
        { id: 'scopy-meniscus-decide-guide', s: 'decide', note: 'Repair, trim or leave' },
        { id: 'scopy-acl-decide-guide', s: 'partial', note: 'An ACL tear: the lateral root is often torn with it' }
      ], gaps: ['Contraindications to root repair (for example advanced arthritis, or malalignment) are not listed as a rule in the page; only the anchor technique states cartilage grade 3 to 4 as a reason not to use it.'] },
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
      ], gaps: ['Root-specific weight-bearing and return dates are not in the root page. The nearest figures are on the meniscus repair page (radial repair: non-weight-bearing for 6 to 8 weeks).'], risks: [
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
        { id: 'scopy-rehab-acl-guide', note: 'Rehab after ACL reconstruction' },
        { id: 'scopy-rehab-meniscus-guide', note: 'Rehab after meniscus surgery' },
        { id: 'scopy-complications-ligament-guide', note: 'Complications of ligament surgery' }
      ], gaps: ['There is no ramp-specific rehab protocol in our sources. Use the ACL and meniscus repair pages together.'], risks: [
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
          bail: 'Graft more than 5% from the measured size: do not force it in; ask the bank for another.', op: 'A fresh-frozen {graft} was checked and sized.', noVideo: 'No video of meniscal transplantation has been found that we could check. This is a gap for every step below.', go: { id: TR, s: 'who', note: 'Graft and sizing' } },
        { title: 'Make the opposite portal first, then prepare the compartment', fig: 'scopy-k-9_2', figPage: TR, tray: ['Scope', 'Shaver'],
          text: 'Make the arthroscopic portal opposite the involved compartment first. Remove the meniscal remnant but keep a rim for suturing, and look at the cartilage.',
          op: 'The remaining meniscus was debrided to a stable rim.', noVideo: 'No video checked.', go: { id: TR, s: 'technique', note: 'Technique' } },
        { title: 'Lateral: cut the dovetail channel', fig: 'scopy-k-9_3', figPage: TR, tray: ['Dovetail drill guide on an osteotome', 'Rasp'],
          text: 'For the lateral meniscus the dovetail bone-bridge technique is preferred. The drill guide on the osteotome cuts the first channel under scope view.',
          op: 'A dovetail channel was prepared for the lateral bone bridge.', noVideo: 'No video checked.', go: { id: TR, s: 'aana-steps', note: 'Lateral dovetail steps' } },
        { title: 'Finish the tibial bed', fig: 'scopy-k-9_5', figPage: TR, tray: ['Rasp'],
          text: 'A rasp completes the tibial preparation. The channel must be finished and ready before the graft goes in.',
          noVideo: 'No video checked.', op: 'The tibial bed was rasped and the channel was finished.', go: { id: TR, s: 'technique', note: 'Technique' } },
        { title: 'Prepare and size-check the graft', fig: 'scopy-k-9_8', figPage: TR, tray: ['Sizing block', 'Sutures for reduction'],
          text: 'Trim the graft in a sizing block and check the press-fit before it goes in the knee.',
          bail: 'The block does not fit the channel: trim the bone, not the meniscus.', op: 'The graft was trimmed in a sizing block and checked for a press-fit.', noVideo: 'No video checked.', go: { id: TR, s: 'technique', note: 'Technique' } },
        { title: 'Medial: double bone plug', fig: 'scopy-k-9_10', figPage: TR, tray: ['ACL guide set at 60°', '7 mm tunnel and 8 mm drill', 'Plugs trimmed to 6 x 8 mm (back) and 8 x 10 mm (front)'],
          text: 'For the medial meniscus use a double bone plug. An ACL guide at 60° puts a pin at the posterior horn insertion; make a 7 mm tunnel and trim the plugs to 6 x 8 mm at the back and 8 x 10 mm at the front.',
          pearl: 'With an ACL reconstruction, prepare the bone first and graft the meniscus first if the tunnels overlap.', op: 'The medial double bone plug technique was used and the plugs were seated.', noVideo: 'No video checked.', go: { id: TR, s: 'aana-steps', note: 'Medial double plug' } },
        { title: 'Pass, reduce and fix the first plug', fig: 'scopy-k-9_11', figPage: TR, tray: ['Reduction suture out through the posterior incision'],
          text: 'Bring in the graft through a mini-arthrotomy beside the patellar tendon, place the posterior plug, then the anterior plug. Gentle traction on the reduction suture seats the graft.',
          noVideo: 'No video checked.', op: 'The graft was passed through a mini-arthrotomy and reduced under traction on the reduction suture.', go: { id: TR, s: 'technique', note: 'Technique' } },
        { title: 'Suture the meniscus', fig: 'scopy-k-9_9', figPage: TR, tray: ['Inside-out sutures (back and middle)', 'Outside-in sutures (front)'],
          text: 'Suture the back and middle inside-out and the front outside-in, with 8 to 10 sutures in all. Look at the reduced graft and the reduction suture.',
          bail: 'Graft extrudes after sutures: check the sizing and that the plugs are fully seated.', op: 'The meniscal allograft was sutured with 8 to 10 sutures, inside-out posteriorly and outside-in anteriorly.', noVideo: 'No video checked.', go: { id: TR, s: 'technique', note: 'Technique' } }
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
      { id: 'select', title: 'Patient selection', sub: 'Treat, or reconstruct', icon: 'Users', rows: [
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
          text: 'Clear the remaining tissue from the tibial footprint and check it with an instrument, viewing from behind.',
          op: 'The PCL footprint was cleared.', go: { id: PC, s: 'tech', note: 'All-inside and transtibial views' } },
        { title: 'Safety incision, then the tibial guide', fig: 'scopy-pcl-30_45', figPage: PC, tray: ['Extracapsular posteromedial safety incision (1.5 to 2 cm)', 'PCL/ACL guide through the inferior medial portal', 'Marking hook'],
          text: 'Make the small posteromedial incision and put a finger on the posterior tibia to protect the nerves and vessels. Place the guide between the two bumps on the posterior tibia.',
          bail: 'Put the safety incision in before you drill the tibia. The finger on the posterior tibia is how you know the guide wire is where you think it is.', op: 'A posteromedial safety incision was made and the tibial guide was placed.', noVideo: 'Whole-operation videos only.', go: { id: PC, s: 'tech', note: 'Safety incision and guide' } },
        { title: 'Drill the tibial tunnel', fig: 'scopy-pcl-30_8', figPage: PC, video: 'eats-pcl-double', tray: ['Standard cannulated reamer, sized to the graft', 'Cutter in the footprint'],
          text: 'Check the cutter or guide wire in the centre of the PCL footprint before drilling, then ream.',
          pearl: 'Killer turn: the graft turns sharply at the posterior edge of the tibial tunnel; this is blamed for thinning and failure. Inlay avoids it.', op: 'The tibial tunnel was drilled with a cannulated reamer.', go: { id: PC, s: 'tech', note: 'Killer turn and inlay' } },
        { title: 'Femoral tunnel, inside-out', fig: 'scopy-pcl-29_4', figPage: PC, video: 'eats-pcl-quad', tray: ['Double-bundle aimers or an endoscopic reamer', 'Low outer portal'],
          text: 'Make the femoral tunnel inside-out through a low outer portal. In a double bundle leave at least a 5 mm bridge between the two tunnels.',
          op: 'The femoral tunnel was drilled inside-out.', go: { id: PC, s: 'tech', note: 'Femoral tunnel' } },
        { title: 'Pass the graft', fig: 'scopy-pcl-30_10cd', figPage: PC, tray: ['Suture retriever through the tibial tunnel', 'Graft: Achilles allograft (single bundle), or hamstring, patellar, quadriceps tendon'],
          text: 'Pass the graft around the corner into the femoral tunnel and seat the button on the femur.',
          noVideo: 'Whole-operation videos only.', op: 'The graft was passed and fixed on the femoral side.', go: { id: PC, s: 'choice', note: 'Grafts' } },
        { title: 'Tension and fix', fig: 'scopy-pcl-30_14', figPage: PC, tray: ['Graft tensioning boot (cyclic method)', 'Foot support so gravity does not sag the tibia'],
          text: 'Cycle the knee and tension the graft with the tibia reduced forward. Fanelli tensions with the knee fully extended so the step-off is restored; the all-inside picture shows tensioning at 90° with the foot supported. The sources differ, so follow your plan.',
          bail: 'Tibia left sagging back when you fix: the graft heals slack. Reduce the tibia and support the foot before you fix.', op: 'The graft was cycled and tensioned with the tibia reduced and fixed on the tibial side.', noVideo: 'Whole-operation videos only.', go: { id: PC, s: 'tech', note: 'Tensioning' } },
        { title: 'Or the tibial inlay', fig: 'scopy-pcl-29_7', figPage: PC, tray: ['Prone position', 'Curved incision between gastrocnemius and semimembranosus', 'Bone block in a trough'],
          text: 'Inlay: prone, a curved incision, work between the gastrocnemius and semimembranosus, and set the bone block in a trough. It avoids the killer turn.',
          noVideo: 'No inlay video checked.', op: 'A tibial inlay technique was used.', go: { id: PC, s: 'tech', note: 'Inlay' } }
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
];
