/** Operation flows for shoulder arthroscopy (data only). See opflow.ts for the rules. */
import type { OpFlow } from './opflow';

const IR = 'scopy-instability-repair-guide';
const IC = 'scopy-instability-choose-guide';
const BL = 'scopy-bone-loss-guide';
const RB = 'scopy-remplissage-bone-guide';
const PM = 'scopy-posterior-mdi-guide';
const CD = 'scopy-cuff-decide-guide';
const CRP = 'scopy-cuff-repair-guide';
const CM = 'scopy-cuff-mobilise-guide';
const CI = 'scopy-cuff-irreparable-guide';
const SS = 'scopy-subscapularis-guide';
const SL = 'scopy-slap-guide';
const BI = 'scopy-biceps-guide';
const AC = 'scopy-ac-joint-guide';
const ST = 'scopy-stiff-shoulder-guide';
const POS = 'scopy-shoulder-positioning-guide';
const DX = 'scopy-shoulder-diagnostic-guide';
const CP = 'scopy-shoulder-complications-guide';
const RH = 'scopy-rehab-shoulder-guide';
const SUB = 'scopy-subacromial-guide';
const SA = 'scopy-sutures-anchors-guide';

export const SHOULDER_FLOWS: OpFlow[] = [
  {
    id: 'bankart', title: 'Arthroscopic Bankart repair', sub: 'Free the capsule, anchors from low to high, shift up as you tie', group: 'Shoulder arthroscopy', implant: 'suture anchors', fixation: '',
    pages: [IR, IC, BL],
    aka: ['bankart', 'anterior instability repair', 'shoulder dislocation repair', 'labral repair anterior', 'capsulolabral repair', 'bankart op note', 'HAGL'],
    stages: [
      { id: 'select', title: 'Patient selection', sub: 'Repair, treat without surgery, or a bone procedure', icon: 'Users', contra: [
          { t: 'Glenoid bone loss over 20%.', src: 'AANA Shoulder ch. 4 (revision arthroscopic stabilisation)' },
          { t: 'An engaging, off-track Hill-Sachs lesion together with glenoid bone loss.', src: 'AANA Shoulder ch. 4' },
          { t: 'Poor capsular tissue, from genetics, injury or earlier surgery.', src: 'AANA Shoulder ch. 4' }
        ], rows: [
        { id: IC, s: 'whether', note: 'After a first dislocation: operate or not' },
        { id: IC, s: 'score', note: 'Score the risk of recurrence' },
        { id: IC, s: 'bone', note: 'Glenoid track: on-track or off-track' },
        { id: BL, s: 'what', note: 'Bone loss: what matters' },
        { id: RB, s: 'failed', note: 'Failed Bankart: when not to repeat it arthroscopically' }
      ], gaps: ['These three come from the revision chapter (ch. 4). The book gives no separate list for a first-time Bankart repair.'] },
      { id: 'plan', title: 'Pre-op planning', sub: 'Examine, image, measure the bone', icon: 'Stethoscope', rows: [
        { id: 'scopy-instability-exam-guide', note: 'Examine for instability' },
        { id: 'scopy-labrum-mri-guide', s: 'bankart', note: 'Bankart and HAGL on MRI' },
        { id: IC, s: 'imaging', note: 'Which views and scans to order' },
        { id: BL, s: 'imaging', note: 'Measure glenoid bone loss' },
        { id: BL, s: 'track', note: 'Glenoid track and Hill-Sachs' },
        { id: IR, s: 'haglpart', note: 'HAGL: a different tear to recognise' }
      ] },
      { id: 'ot', title: 'OT preparation', sub: 'Position, portals, anchors and sutures', icon: 'Wrench', rows: [
        { id: POS, s: 'two', note: 'Lateral or beach chair' },
        { id: POS, s: 'pressure', note: 'Blood pressure and pump pressure' },
        { id: DX, s: 'portals', note: 'Posterior and anterior portals' },
        { id: SA, note: 'Sutures, anchors and knots' },
        { id: 'scopy-instrument-set-guide', note: 'Instruments one by one' },
        { k: 'chk', id: 'scopy-setup', note: 'Checklist: before the first incision' }
      ] },
      { id: 'steps', title: 'Surgical steps', sub: 'Eight steps, one picture each', icon: 'Scissors', rows: [
        { id: IR, s: 'steps', note: 'The step-by-step text' },
        { id: IR, s: 'setup', note: 'Set-up, portals and first look' },
        { id: IR, s: 'aana-steps', note: 'AANA: the chapter steps' }
      ], steps: [
        { title: 'Position and examine under anaesthesia', fig: 'scopy-sh-dl45_1', figPage: POS, tray: ['Lateral position with a distal forearm holder (or beach chair)'],
          text: 'Lateral position is preferred, with the glenoid parallel to the floor. It gives a view and access to the low part of the joint. Check the exam under anaesthesia first: range, load and shift in neutral and in 45° abduction and 45° outward turn, sulcus sign, back translation.',
          pearl: 'The exam under anaesthesia tells you what the awake exam could not, so do it before you scrub in.', op: 'Examination under anaesthesia was done before the operation.',
          noVideo: 'The free video shows the beach chair; the lateral position is only in a login video.', go: { id: POS, s: 'two', note: 'Lateral or beach chair' } },
        { title: 'Make the portals', fig: 'scopy-sh-dl45_4', figPage: DX, tray: ['Spinal needle to check each portal', 'Switching stick'],
          text: 'Back portal 2 cm below the lateral edge of the acromion corner, 1 to 2 cm further out than usual, so the 30° scope can see forward. Two front portals through the rotator interval: an upper one under the AC joint just behind the biceps, and a lower one about 2 cm lateral to the coracoid.',
          bail: 'Make the front portal outside-in under vision with a needle. A portal made inside-out or too low and medial can come close to the vessels and nerve.', op: 'Posterior and two anterior portals were made.',
          noVideo: 'No video of the Bankart portals alone has been checked yet.', go: { id: IR, s: 'setup', note: 'Set-up and portals' } },
        { title: 'Diagnostic scope and the bone', fig: 'scopy-sh-aa2_5', figPage: IR, tray: ['30° scope', 'Probe'],
          text: 'Look at the whole joint. Measure any Hill-Sachs against the track. Check the front and the top and bottom ends of the labral tear. The view from the upper front portal is best for the lower front pathology. Rotate and shift the arm to see whether the Hill-Sachs engages.',
          bail: 'A Hill-Sachs that engages, or bone loss on the scan: plan remplissage or a bone procedure before you go on.', op: 'Diagnostic arthroscopy was done. The anteroinferior labral tear (Bankart lesion) was identified.',
          noVideo: 'No video of the diagnostic look alone has been checked for a Bankart case.', go: { id: BL, s: 'track', note: 'Track and engagement' } },
        { title: 'Free the capsule and prepare the bone', fig: 'scopy-sh-aa2_6', figPage: IR, tray: ['Elevator', 'Shaver'],
          text: 'Use an elevator through the front and back portals until the tissue can slide up and the defect closes. Seeing the subscapularis muscle through the freed tissue means it is free enough. Then roughen the glenoid neck gently with a shaver. Do not burr hard, because that makes more bone loss.',
          pearl: 'Free the capsule until you see the subscapularis (chapter pearl).', op: 'The capsulolabral complex was freed from the glenoid neck until the subscapularis muscle was seen, and the glenoid neck was roughened.',
          video: 'eats-bankart', go: { id: IR, s: 'steps', note: 'Steps' } },
        { title: 'Lowest anchor (6 to 7 o\u2019clock)', fig: 'scopy-sh-aa2_8', figPage: IR, tray: ['Suture anchor', 'Curved suture hook', 'Spinal needle to check the angle'],
          text: 'Use a side portal about 2 cm in front of and 2 cm lateral to the back portal, and check the angle with a spinal needle. Curved hooks re-tension the back band of the lower ligament with a mattress stitch through the anchor at 7 o\u2019clock.',
          pearl: 'Use the 6 o\u2019clock anchor for the lower capsule (chapter pearl).', bail: 'Anchors crowded together weaken the glenoid: keep them apart and use implants with narrow drill holes.', op: 'The lowest anchor was placed at 6 to 7 o\u2019clock with a mattress stitch through the capsule ({graft}).',
          video: 'eats-bankart', go: { id: IR, s: 'steps', note: 'Anchor steps' } },
        { title: 'Lower front anchor and shift', fig: 'scopy-sh-aa2_11', figPage: IR, tray: ['Drill guide in the lower front portal', 'Curved hook', 'Multistitch anchor'],
          text: 'Through a drill guide in the lower front portal, viewed from the upper front portal. The guide pushes the head back. The hole sits about 2 mm from the joint edge. Take the capsule with a curved hook below the anchor so that it moves up as you tie. Tie before the next anchor.',
          pearl: 'Taking the capsule below the anchor gives the shift upward as the stitches are tied.', bail: 'A knot rubbing the cartilage: use mattress stitches or alternate them with simple stitches; keep the knot stack away from the joint surface.', op: 'A lower front anchor was placed about 2 mm from the joint edge and the capsule was shifted upward as the stitches were tied.',
          video: 'eats-bankart', go: { id: IR, s: 'steps', note: 'Shift and tie' } },
        { title: 'Middle and upper anchors', fig: 'scopy-sh-aa2_14', figPage: IR, tray: ['Suture anchors', 'Knot pusher'],
          text: 'The middle anchor goes about 8 to 10 mm above the lower anchor, with a reinforced mattress stitch to support the upper third of the lower ligament. The upper anchor goes near the glenoid notch on the joint edge, with a simple stitch, which fixes the upper border of the lower ligament and part of the middle ligament.',
          op: 'Middle and upper anchors were placed and the capsule was fixed ({fix}).', video: 'eats-bankart', go: { id: IR, s: 'steps', note: 'Middle and upper anchors' } },
        { title: 'Rotator interval (select cases) and finish', fig: 'scopy-sh-aa2_16', figPage: IR, tray: ['Pillow splint'],
          text: 'Interval closure is only for lax shoulders: a stitch takes the middle ligament, the top of the subscapularis and the superior ligament. It is not for overhead throwers. Close the portals and put the arm in a pillow splint in slight inward turn.',
          op: 'The portals were closed and the arm was placed in a pillow splint in slight internal rotation.', noVideo: 'No video of the interval closure has been checked yet.', go: { id: IR, s: 'after', note: 'After surgery' } }
      ] },
      { id: 'checks', title: 'Intra-op checks', sub: 'Capsule shifted, bone covered, nothing rubbing', icon: 'CircleCheck', rows: [
        { id: IR, s: 'after', note: 'Failure, knots, anchor problems' },
        { id: CP, s: 'setup', note: 'Heat, fluid and swelling' }
      ], checks: [
        { t: 'The capsule was freed until the subscapularis was seen, so it can slide up.', src: 'Bankart page, steps and pearls' },
        { t: 'The Hill-Sachs does not engage in the arm positions you tested, and bone loss was measured, not guessed.', src: 'Bankart page, choose page' },
        { t: 'Capsule taken below each anchor so it shifts up as you tie.', src: 'Bankart page, AANA ch. 2' },
        { t: 'Knots sit away from the cartilage; anchors are spaced apart.', src: 'Bankart page, complications' },
        { t: 'No cannula crowding; only the two working strands in the cannula.', src: 'Complications page' }
      ] },
      { id: 'post', title: 'Post-op', sub: 'Sling, rehab, return and complications', icon: 'Heart', rows: [
        { id: IR, s: 'after', note: 'What goes wrong after Bankart repair' },
        { id: RH, s: 'instab', note: 'Rehab after instability surgery' },
        { id: RH, s: 'rules', note: 'Rules that apply to all shoulder rehab' },
        { id: CP, s: 'big', note: 'Shoulder arthroscopy complications' },
        { id: RB, s: 'failed', note: 'If it fails: work out why first' }
      ], risks: [
        { name: 'Another dislocation', spot: 'Subluxation or dislocation after the repair.', prevent: 'Risk is higher in young, contact, loose and bone-loss patients: choose the operation with the track and bone measurements in hand.', fix: 'Find why it failed and measure the bone on 3D CT before choosing the next operation; above 10% glenoid loss on revision points to an open bone block.', go: { id: RB, s: 'failed', note: 'Failed Bankart' } },
        { name: 'Stiffness', spot: 'Loss of outward turn beyond the normal small loss.', prevent: 'Some loss of outward turn is normal; severe loss is not. Tying a sublabral foramen can cost throwing motion.', fix: 'See the rehab and stiff shoulder pages.', go: { id: RH, s: 'instab', note: 'Rehab' } },
        { name: 'Knot or anchor problems', spot: 'Squeaky or catching shoulder; later a cyst or pain around an anchor, or a rim fracture after a fall.', prevent: 'Mattress or alternating stitches, spacing and narrow drill holes.', fix: 'X-ray, 3D CT and a test for hidden infection if a cyst is seen.', go: { id: CP, s: 'big', note: 'Anchors and knots' } }
      ] }
    ]
  }
  ,{
    id: 'remplissage', title: 'Remplissage for a Hill-Sachs lesion', sub: 'Fill the dent with the infraspinatus, on top of the Bankart repair', group: 'Shoulder arthroscopy', implant: 'triple-loaded suture anchors', fixation: '',
    pages: [RB, BL, IC],
    aka: ['remplissage', 'hill sachs', 'hill-sachs remplissage', 'infraspinatus tenodesis', 'engaging hill sachs', 'off track'],
    stages: [
      { id: 'select', title: 'Patient selection', sub: 'Engaging or off-track Hill-Sachs, mild glenoid loss', icon: 'Users', rows: [
        { id: RB, s: 'idea', note: 'What remplissage is for' },
        { id: IC, s: 'bone', note: 'Glenoid track: on or off' },
        { id: BL, s: 'track', note: 'Track and engagement in detail' },
        { id: RB, s: 'failed', note: 'Contraindications to arthroscopic revision' }
      ], gaps: ['The exact bone loss at which remplissage should give way to a bone block is debated in the page (“still debated when glenoid bone loss is up to 25%”); no firm cut-off is given.'] },
      { id: 'plan', title: 'Pre-op planning', sub: 'Measure the dent and the glenoid', icon: 'Stethoscope', rows: [
        { id: BL, s: 'imaging', note: 'Measure glenoid bone loss on CT' },
        { id: BL, s: 'what', note: 'Hill-Sachs: how it causes instability' },
        { id: 'scopy-shoulder-mri-read-guide', note: 'Read the shoulder MRI' },
        { id: RB, s: 'results', note: 'What to expect' }
      ] },
      { id: 'ot', title: 'OT preparation', sub: 'Position, traction, portals', icon: 'Wrench', rows: [
        { id: POS, s: 'two', note: 'Lateral or beach chair' },
        { id: RB, s: 'steps', note: 'Portals and set-up' },
        { id: SA, note: 'Sutures, anchors and knots' },
        { k: 'chk', id: 'scopy-setup', note: 'Checklist: before the first incision' }
      ] },
      { id: 'steps', title: 'Surgical steps', sub: 'Six steps, one picture each', icon: 'Scissors', rows: [
        { id: RB, s: 'steps', note: 'The step-by-step text' },
        { id: IR, s: 'steps', note: 'The Bankart repair that goes with it' }
      ], steps: [
        { title: 'Set up and make the portals', fig: 'scopy-sh-aa10_4', figPage: RB, tray: ['18-gauge needle', 'Scope at the 15-point'],
          text: 'Arm in about 70° of abduction and 10 to 15° of flexion, with 10 to 12 lb of traction. The front-top portal is made outside-in, high in the rotator interval just behind the biceps. A mid-glenoid portal is also used.',
          op: 'The arm was placed in traction, and anterosuperior and mid-glenoid portals were made outside-in.', noVideo: 'The remplissage video covers the technique, not this step alone.', go: { id: RB, s: 'steps', note: 'Set-up' } },
        { title: 'Look at the Hill-Sachs', fig: 'scopy-sh-aa10_6', figPage: RB, tray: ['30° scope from the front-top portal'],
          text: 'View the Hill-Sachs from the front-top portal (made outside-in, high in the rotator interval just behind the biceps). Judge its size and how it meets the glenoid: a large dent that engages is the reason for the operation.',
          bail: 'Glenoid bone loss larger than you expected: remplissage alone is not the answer; see the bone procedures on the same page.', op: 'The Hill-Sachs lesion was viewed from the anterosuperior portal and judged large and engaging.', video: 'eats-remplissage-pasta', go: { id: BL, s: 'track', note: 'Track' } },
        { title: 'Prepare the bone bed', fig: 'scopy-sh-aa10_7', figPage: RB, tray: ['Curette or shaver'],
          text: 'Use a curette or shaver to make the Hill-Sachs bleed. The infraspinatus and capsule will heal onto bleeding bone, and not onto smooth cartilage.',
          op: 'The Hill-Sachs defect was prepared to bleeding bone.', video: 'eats-remplissage-pasta', go: { id: RB, s: 'steps', note: 'Preparing the bed' } },
        { title: 'Place the anchors', fig: 'scopy-sh-aa10_8', figPage: RB, tray: ['One or two 4.5 or 5.5 mm triple-loaded anchors'],
          text: 'Use one or two 4.5 or 5.5 mm triple-loaded anchors. The lower anchor goes first, a few mm off the cartilage edge; the second goes higher in the defect. More anchors for a big defect.',
          pearl: 'The ideal position of the inferior anchor is a few mm from the joint surface.', op: 'Two triple-loaded anchors were placed in the Hill-Sachs defect, the lower one first.', video: 'eats-remplissage-pasta', go: { id: RB, s: 'steps', note: 'Anchors' } },
        { title: 'Pass the stitches through infraspinatus and capsule', fig: 'scopy-sh-aa10_9', figPage: RB, tray: ['Penetrating grasper'],
          text: 'A penetrating grasper passes the limbs through the infraspinatus tendon and capsule, laterally. This makes mattress stitches. Work from inferior to superior.',
          bail: 'Stitches placed medial to the dent tether the capsule and cost outward turn. Keep them lateral.', op: 'Mattress stitches were passed through the infraspinatus tendon and posterior capsule, working inferior to superior.', video: 'eats-remplissage-pasta', go: { id: RB, s: 'steps', note: 'Passing' } },
        { title: 'Finish the Bankart, then tie last', fig: 'scopy-sh-aa10_10', figPage: RB, tray: ['Knot pusher (sliding-locking knots)'],
          text: 'Finish the Bankart repair first. Then tie the remplissage stitches with sliding-locking knots, blind, in the space above the capsule.',
          bail: 'Stiffness or back-of-shoulder pain from a tight tenodesis, or a suture line too medial: these are the known complications of remplissage.', op: 'The Bankart repair was completed first. The remplissage stitches were then tied over the capsule with sliding-locking knots ({fix}).', noVideo: 'The remplissage video covers the technique, not this step alone.', go: { id: IR, s: 'steps', note: 'Bankart repair first' } }
      ] },
      { id: 'checks', title: 'Intra-op checks', sub: 'Dent filled, stitches lateral, front repaired', icon: 'CircleCheck', rows: [
        { id: RB, s: 'steps', note: 'Steps and warning' },
        { id: RB, s: 'esske', note: 'Complications of remplissage' }
      ], checks: [
        { t: 'The Bankart repair is finished before the remplissage stitches are tied.', src: 'Remplissage page, steps' },
        { t: 'Stitches sit lateral to the dent, not medial.', src: 'Remplissage page, warning' },
        { t: 'Bleeding bone bed in the Hill-Sachs.', src: 'Remplissage page, steps' }
      ] },
      { id: 'post', title: 'Post-op', sub: 'What it costs, what to watch', icon: 'Heart', rows: [
        { id: RB, s: 'esske', note: 'Recurrence, outward turn, complications' },
        { id: RH, s: 'instab', note: 'Rehab after instability surgery' },
        { id: RB, s: 'failed', note: 'If it fails' }
      ], risks: [
        { name: 'Loss of outward turn', spot: 'Stiffness and back-of-shoulder pain from a tight tenodesis.', prevent: 'Keep the suture line lateral to the dent. In one comparison, outward turn was lost by 8° after remplissage.', fix: 'See the rehab page.', go: { id: RB, s: 'esske', note: 'Complications' } },
        { name: 'Recurrence', spot: 'Dislocation after the operation.', prevent: 'In one comparison of engaging lesions, recurrence was 25.7% with Bankart alone and 5.4% with Bankart and remplissage.', fix: 'Work out why it failed and measure bone on 3D CT.', go: { id: RB, s: 'failed', note: 'Failed Bankart' } }
      ] }
    ]
  }
  ,{
    id: 'cuff-repair', title: 'Rotator cuff repair (full-thickness)', sub: 'Bursectomy, footprint, rehearse, anchors, pass, tie', group: 'Shoulder arthroscopy', implant: 'triple-loaded suture anchors', fixation: '',
    pages: [CD, CRP, CM, CI],
    aka: ['rotator cuff repair', 'supraspinatus repair', 'cuff repair', 'single row cuff', 'double row cuff', 'arthroscopic cuff repair', 'cuff tear op note'],
    stages: [
      { id: 'select', title: 'Patient selection', sub: 'Which tears to repair, which to leave', icon: 'Users', rows: [
        { id: CD, s: 'decide', note: 'Symptoms and signs of a cuff tear' },
        { id: CD, s: 'when', note: 'When to repair: and when not to' },
        { id: CD, s: 'pattern', note: 'Tear pattern and what can be reduced' },
        { id: CI, s: 'options', note: 'Massive and irreparable tears: options' },
        { id: CI, s: 'algorithm', note: 'Treatment algorithm for an irreparable tear' }
      ], gaps: ['A list of absolute contraindications to cuff repair is not given as such; the page gives the rule “do not repair a tendon that cannot reach the bone without strain”.'] },
      { id: 'plan', title: 'Pre-op planning', sub: 'Examine, read the MRI, plan mobilisation', icon: 'Stethoscope', rows: [
        { id: 'scopy-cuff-exam-guide', note: 'Examine the cuff' },
        { id: 'scopy-cuff-mri-guide', s: 'tendon', note: 'The tear on MRI' },
        { id: 'scopy-cuff-mri-guide', s: 'retraction', note: 'Retraction, fat and wasting' },
        { id: CM, s: 'when', note: 'Will the tendon reach? Plan releases' },
        { id: SS, s: 'find', note: 'Look for a subscapularis tear too' }
      ] },
      { id: 'ot', title: 'OT preparation', sub: 'Position, pressure, portals, anchors', icon: 'Wrench', rows: [
        { id: POS, s: 'two', note: 'Lateral or beach chair' },
        { id: POS, s: 'pressure', note: 'Blood pressure and pump pressure' },
        { id: SUB, s: 'enter', note: 'Entering the subacromial space' },
        { id: SA, note: 'Sutures, anchors and knots' },
        { id: 'scopy-instrument-set-guide', note: 'Instruments one by one' },
        { k: 'chk', id: 'scopy-setup', note: 'Checklist: before the first incision' }
      ] },
      { id: 'steps', title: 'Surgical steps', sub: 'Seven steps, one picture each', icon: 'Scissors', rows: [
        { id: CRP, s: 'steps', note: 'The step-by-step text' },
        { id: CRP, s: 'double', note: 'Double-row repair' },
        { id: CRP, s: 'aana-steps', note: 'AANA: the chapter steps' }
      ], steps: [
        { title: 'Joint first, then portals', fig: 'scopy-sh-aa5_1', figPage: CRP, tray: ['30° scope', 'Spinal needle for the lateral portal'],
          text: 'Survey the joint and treat other lesions. Look at the subscapularis for a tear. Decide on biceps tenotomy or tenodesis. Use the posterior portal for the scope and make a lateral portal with a spinal needle in line with the front of the acromion.',
          pearl: 'Order of repair in a multi-tendon tear: biceps first, then subscapularis, then supraspinatus and infraspinatus.', op: 'Diagnostic arthroscopy of the glenohumeral joint was done and other lesions were treated.',
          video: 'eats-diagnostic-shoulder', go: { id: CRP, s: 'steps', note: 'Steps 1 and 2' } },
        { title: 'Bursectomy and footprint', fig: 'scopy-sh-aa5_2', figPage: CD, tray: ['Shaver', 'Burr'],
          text: 'Remove the bursa so the whole tear and the muscle-tendon junction can be seen. Clear soft tissue from the footprint. Make bleeding bone with a burr, but keep some cortex.',
          bail: 'Scar hides the edges: excavate between the acromion and the cuff and cut away the bursal leader, as shown on the mobilisation page.', op: 'A bursectomy was done and the footprint was prepared to bleeding bone.', video: 'eats-rc-suturebridge', go: { id: CM, s: 'basic', note: 'Bursal release and excavation' } },
        { title: 'Check mobility and rehearse', fig: 'scopy-sh-aa5_3', figPage: CRP, tray: ['Tissue grasper'],
          text: 'Pull the tendon with a grasper forwards and a little laterally. Note the pattern and the length of the tendon. Bring the tendon to the footprint and hold it. Decide where the anchors go. Avoid high tension at all costs.',
          bail: 'The tendon will not reach without strain: do not repair it under tension. Use releases and interval slides, or a partial repair, as on the mobilisation page.', op: 'The tear pattern and mobility were assessed and the repair was rehearsed without excess tension.', video: 'eats-rc-suturebridge', go: { id: CM, s: 'slides', note: 'Interval slides' } },
        { title: 'Place the anchors', fig: 'scopy-sh-aa5_4', figPage: CRP, tray: ['Spinal needle', 'Triple-loaded suture anchors'],
          text: 'Go through a small stab portal beside the acromion, with a needle first. Anchors 5 to 10 mm apart, most with two braided stitches, triple-loaded are preferred. An adducted arm helps.',
          op: 'Suture anchors ({graft}) were placed in the footprint 5 to 10 mm apart.', video: 'eats-rc-suturebridge', go: { id: CRP, s: 'steps', note: 'Anchors' } },
        { title: 'Pass the stitches', fig: 'scopy-sh-aa5_6', figPage: CRP, tray: ['Suture passer', 'Clamps to keep stitches in order'],
          text: 'Pass front to back, or in whatever order reduces best. Take a bite 10 to 15 mm from the edge for a simple stitch. Park the stitches in a portal and clamp them in order.',
          pearl: 'Clamp and separate the stitches outside the shoulder so they stay in order.', op: 'The stitches were passed through the tendon 10 to 15 mm from the edge and kept in order.', video: 'eats-rc-suturebridge', go: { id: CRP, s: 'steps', note: 'Passing' } },
        { title: 'Tie', fig: 'scopy-sh-aa5_8', figPage: CRP, tray: ['Knot pusher'],
          text: 'Abduct the arm. Start where the gap is smallest. Tie pairs of stitches with a sliding, locking knot and back-up half hitches on alternate posts.',
          bail: 'Medial tendon failure: visualise the muscle-tendon junction before you place the medial stitches.', op: 'The stitches were tied with sliding-locking knots and back-up half hitches ({fix}).', video: 'eats-rc-suturebridge', go: { id: CRP, s: 'knots', note: 'Knots' } },
        { title: 'Check the repair', fig: 'scopy-sh-aa12_8', figPage: CRP, tray: ['30° scope'],
          text: 'Move the arm through range to test the repair. Look from the joint too. In a double-row repair the lateral row, if knotted, is tied first and pulls the cuff laterally; the medial row then compresses it onto the footprint.',
          op: 'The repair was tested through a range of motion and inspected from the joint side.', noVideo: 'The cuff videos show the repair, not the final check alone.', go: { id: CRP, s: 'double', note: 'Double-row repair' } }
      ] },
      { id: 'checks', title: 'Intra-op checks', sub: 'No strain, bleeding bone, tested in motion', icon: 'CircleCheck', rows: [
        { id: CRP, s: 'steps', note: 'Steps and their checks' },
        { id: CD, s: 'when', note: 'The tension rule' }
      ], checks: [
        { t: 'The tendon reaches the footprint without high tension.', src: 'Cuff decide page (AANA ch. 5)' },
        { t: 'Footprint is bleeding bone with some cortex kept.', src: 'Cuff repair page, step 3' },
        { t: 'Anchors 5 to 10 mm apart; stitches clamped in order.', src: 'Cuff repair page, steps 6 and 7' },
        { t: 'Muscle-tendon junction seen before the medial stitches.', src: 'Knots part, warning' },
        { t: 'Repair tested through range and looked at from the joint.', src: 'Cuff repair page, step 9' }
      ] },
      { id: 'post', title: 'Post-op', sub: 'Protect healing, watch for a re-tear', icon: 'Heart', rows: [
        { id: CRP, s: 'after', note: 'After a cuff repair' },
        { id: RH, s: 'rules', note: 'Rehab rules' },
        { id: RH, s: 'cuff', note: 'Cuff rehab and what is missing' },
        { id: CI, s: 'failed', note: 'A failed repair' },
        { id: CM, s: 'after', note: 'Suprascapular nerve risk of releases' }
      ], risks: [
        { name: 'Re-tear', spot: 'Pain or weakness after a period of improvement.', prevent: 'Repair without high tension. Cuff tendon healing takes about 12 weeks and most re-tears happen early, so strength waits.', fix: 'Re-tear after a repair of a full-thickness tear is 15% to 60%, as high as 94% in large or massive tears. A failed repair is a reason to think about a graft patch; check stump quality and retraction on MRI.', go: { id: CI, s: 'failed', note: 'Failed cuff repair' } },
        { name: 'Stiffness', spot: 'Loss of motion in the first weeks.', prevent: 'After a repair with big releases or a massive tear, go slower. In a small tear with adhesive capsulitis, go faster, because stiffness is the risk.', fix: 'See the rehab page.', go: { id: RH, s: 'rules', note: 'Rehab rules' } },
        { name: 'Suprascapular nerve injury (with releases)', spot: 'Wasting or weakness of the back cuff after a release or slide.', prevent: 'Do not go more than 1.5 cm medial to the glenoid. Stop when you see the fatty layer around the scapular spine.', fix: 'Described on the mobilisation and complications pages.', go: { id: CP, s: 'nerves', note: 'Nerve risks' } }
      ] }
    ]
  }
  ,{
    id: 'subscapularis', title: 'Subscapularis repair', sub: 'Find the edge, release it on three sides, anchors from low to high', group: 'Shoulder arthroscopy', implant: 'triple-loaded suture anchors', fixation: '',
    pages: [SS, CRP, BI],
    aka: ['subscap repair', 'subscapularis tear', 'lesser tuberosity repair', 'comma sign', 'subscapularis op note'],
    stages: [
      { id: 'select', title: 'Patient selection', sub: 'Repair a full tear; debate a part tear', icon: 'Users', rows: [
        { id: SS, s: 'classify', note: 'Which tears to repair' },
        { id: SS, s: 'know', note: 'What the subscapularis does and how it tears' },
        { id: CI, s: 'options', note: 'Late, retracted tears: other options' }
      ], gaps: ['The page does not give a numbered classification table in the text opened; it lists the repair rules by tear type.'] },
      { id: 'plan', title: 'Pre-op planning', sub: 'Examine and read the MRI with care', icon: 'Stethoscope', rows: [
        { id: SS, s: 'find', note: 'Signs, X-ray, MRI and ultrasound' },
        { id: 'scopy-cuff-exam-guide', s: 'subscap', note: 'Examine the subscapularis' },
        { id: 'scopy-cuff-mri-guide', s: 'special', note: 'Special MRI points' }
      ] },
      { id: 'ot', title: 'OT preparation', sub: 'Position, scope, anchors', icon: 'Wrench', rows: [
        { id: POS, s: 'two', note: 'Lateral or beach chair' },
        { id: SA, note: 'Sutures, anchors and knots' },
        { id: 'scopy-instrument-set-guide', note: 'Instruments one by one' },
        { k: 'chk', id: 'scopy-setup', note: 'Checklist: before the first incision' }
      ] },
      { id: 'steps', title: 'Surgical steps', sub: 'Seven steps, one picture each', icon: 'Scissors', rows: [
        { id: SS, s: 'repair', note: 'The step-by-step text' },
        { id: SS, s: 'aana-steps', note: 'AANA: the chapter steps' }
      ], steps: [
        { title: 'Position and look at the joint', fig: 'scopy-sh-aa19_4', figPage: SS, tray: ['70° scope', 'Suspension 10 lb'],
          text: 'Lateral decubitus, tilted back a little. The authors of AANA ch. 19 use 20 to 30° abduction, slight inward turn and 10 to 15° flexion with 10 lb suspension. See the biceps and its entrance, the pulleys and the top outer part of the subscapularis. Turn the arm inward and push the head back to show a small defect.',
          op: 'The joint was inspected: the biceps, pulleys and upper subscapularis were examined.', noVideo: 'The subscapularis video covers the repair, not this step alone.', go: { id: SS, s: 'repair', note: 'Position and look' } },
        { title: 'Deal with the biceps', fig: 'scopy-sh-dl53_7', figPage: SS, tray: ['Biceps tenodesis or tenotomy set'],
          text: 'If the biceps is dislocated or badly frayed, do a tenodesis (preferred in most cases in AANA ch. 19) or a tenotomy. Tenodesis low in the groove opens a clear view of the footprint.',
          pearl: 'Order of repair when a multi-tendon tear includes the subscapularis and biceps: biceps first, then subscapularis, then the supraspinatus and infraspinatus.', op: 'The biceps tendon was dealt with before the subscapularis repair.', noVideo: 'The subscapularis video covers the repair, not this step alone.', go: { id: BI, note: 'Biceps tenotomy and tenodesis' } },
        { title: 'Find the edge, check the coracoid', fig: 'scopy-sh-aa19_5', figPage: SS, tray: ['70° scope'],
          text: 'Use a 70° scope. The edge looks rolled up and thick. In a chronic retracted tear use the comma sign; the comma tissue can be used in the repair, or cut if the tendon will not move. Under 7 mm of room between the coracoid and the tendon needs a decompression: cut the back and outer coracoid until there is 11 to 12 mm.',
          bail: 'A tight coracoid gap: decompress it before you try to repair.', op: 'The upper border of the subscapularis was identified.', video: 'eats-subscap-denard', go: { id: SS, s: 'know', note: 'Coracoid pinch' } },
        { title: 'Release the tendon', fig: 'scopy-sh-dl53_9', figPage: SS, tray: ['Traction stitch', 'Elevator'],
          text: 'Put a traction stitch in the free edge. Free it with an elevator: joint side first, then the top under the coracoid arch, then the front. Go slowly near the axillary nerve at the lower medial border. DeLee: free it on three sides.',
          bail: 'Axillary nerve: use blunt dissection along the lower border. Motorised tools and suction can injure it. Musculocutaneous nerve: about 2 cm below the coracoid, so do not use cautery near it.', op: 'The subscapularis was released on three sides using a traction stitch.', video: 'eats-subscap-denard', go: { id: SS, s: 'after', note: 'Nerves' } },
        { title: 'Prepare the footprint and place anchors', fig: 'scopy-sh-dl53_10', figPage: SS, tray: ['Shaver and curette', 'Triple-loaded anchor'],
          text: 'Take the footprint to bleeding bone. A push backward on the upper arm opens the space. For a massive retracted tear, moving the footprint 5 to 6 mm inward can prevent too much tension. Use one triple-loaded anchor for each cm of tear; two are enough in most. Tip the inserter handle down and turn the arm outward so the anchor does not go through the joint surface.',
          pearl: 'DeLee: lower anchor on the inner footprint, upper anchor on the top medial edge of the lesser tuberosity.', op: 'Triple-loaded anchors ({graft}) were placed in the lesser tuberosity footprint.', video: 'eats-subscap-denard', go: { id: SS, s: 'repair', note: 'Footprint and anchors' } },
        { title: 'Pass the stitches from low to high', fig: 'scopy-sh-aa19_11', figPage: SS, tray: ['Suture hook through the front inner portal', 'Suture shuttle'],
          text: 'Start at the lower edge. Use a suture hook through the front inner portal, 5 to 6 mm from the edge, with a shuttle to bring the stitch out. Then the upper border: a mattress stitch, with the other limb through the tissue inside the pulley (comma).',
          bail: 'Keep the conjoint tendon out of the repair, and avoid cutting the deltoid fascia in the front. Swelling will cloud the view.', op: 'Stitches were passed from the lower to the upper border of the subscapularis.', video: 'eats-subscap-denard', go: { id: SS, s: 'repair', note: 'Stitches' } },
        { title: 'Tie and finish', fig: 'scopy-sh-dl53_12', figPage: SS, tray: ['Knot pusher', 'Knotless lateral anchor (optional)'],
          text: 'Vertical mattress stitches from each anchor. DeLee: leave the mattress stitches tied and uncut and add a knotless lateral anchor after the supraspinatus is repaired. AANA: knotless lateral anchors for a double row.',
          op: 'The subscapularis was repaired with vertical mattress stitches ({fix}).', video: 'eats-subscap-denard', go: { id: SS, s: 'after', note: 'After surgery' } }
      ] },
      { id: 'checks', title: 'Intra-op checks', sub: 'Three-sided release, nerves, swelling', icon: 'CircleCheck', rows: [
        { id: SS, s: 'repair', note: 'Steps and warnings' },
        { id: SS, s: 'after', note: 'Nerves and fluid' }
      ], checks: [
        { t: 'Edge freed on three sides; the coracoid gap is 11 to 12 mm or more.', src: 'Subscapularis page' },
        { t: 'Conjoint tendon out of the repair.', src: 'Subscapularis page, warning' },
        { t: 'Axillary and musculocutaneous nerves respected: blunt dissection, no cautery near the musculocutaneous.', src: 'Subscapularis page' },
        { t: 'Fluid swelling can limit the view after about 90 minutes; the anaesthetist was told, because fluid may track to the neck.', src: 'Subscapularis page' }
      ] },
      { id: 'post', title: 'Post-op', sub: 'Protect it, watch for failure', icon: 'Heart', rows: [
        { id: SS, s: 'after', note: 'Nerves, stiffness, anchors, re-tear' },
        { id: RH, s: 'cuff', note: 'Cuff rehab' },
        { id: RH, s: 'rules', note: 'Rehab rules' }
      ], risks: [
        { name: 'Axillary or musculocutaneous nerve injury', spot: 'Weakness or numbness after surgery.', prevent: 'Axillary nerve: blunt dissection along the lower border. Musculocutaneous: about 2 cm below the coracoid; no cautery nearby.', fix: 'See the page.', go: { id: SS, s: 'after', note: 'Nerves' } },
        { name: 'Anchor pull-out or re-tear', spot: 'Pain or weakness after a good start.', prevent: 'Old women with weak bone may have anchors pull out: keep the arm immobilised in inward turn and delay rehab. Risk factors for a re-tear: multiple tendons, fat and wasting, poor compliance with the sling, and low vitamin D.', fix: 'Late tears with retraction and muscle change do poorly; a graft or a pectoralis major transfer may be needed when repair is not possible.', go: { id: SS, s: 'classify', note: 'Late tears' } },
        { name: 'Stiffness', spot: 'Loss of motion.', prevent: 'Stiffness is less common after scope repair than after open repair. Medial anchors and using the whole tendon length help.', fix: 'See the rehab page.', go: { id: RH, s: 'cuff', note: 'Rehab' } }
      ] }
    ]
  }
  ,{
    id: 'biceps-tenodesis', title: 'Biceps tenodesis (suprapectoral, arthroscopic)', sub: 'Release the groove, ream a socket, fix at the right length', group: 'Shoulder arthroscopy', implant: 'interference screw', fixation: '',
    pages: [BI, SL, SS],
    aka: ['biceps tenodesis', 'long head of biceps', 'LHB tenodesis', 'biceps tenotomy', 'subpectoral tenodesis', 'suprapectoral tenodesis', 'biceps groove'],
    stages: [
      { id: 'select', title: 'Patient selection', sub: 'Tenotomy or tenodesis, and where to fix it', icon: 'Users', contra: [
          { t: 'Infection.', src: 'AANA Shoulder ch. 14 (Arce)' },
          { t: 'Severe osteoporosis (the anchor or screw will not hold).', src: 'AANA Shoulder ch. 14' },
          { t: 'A thin, fragile, almost ruptured long head of biceps.', src: 'AANA Shoulder ch. 14' }
        ], rows: [
        { id: BI, s: 'when', note: 'When and which: and the contraindications to the screw' },
        { id: BI, s: 'esske', note: 'Tenotomy or tenodesis: the evidence' },
        { id: SL, s: 'old', note: 'SLAP in older patients: tenodesis' }
      ] },
      { id: 'plan', title: 'Pre-op planning', sub: 'Find the biceps as the pain source', icon: 'Stethoscope', rows: [
        { id: BI, s: 'find', note: 'Signs, injection test and imaging' },
        { id: 'scopy-biceps-slap-exam-guide', s: 'biceps', note: 'Biceps examination' },
        { id: 'scopy-labrum-mri-guide', s: 'slap', note: 'SLAP and biceps on MRI' }
      ] },
      { id: 'ot', title: 'OT preparation', sub: 'Beach chair, block, pressures, portals', icon: 'Wrench', rows: [
        { id: POS, s: 'two', note: 'Beach chair or lateral' },
        { id: POS, s: 'pressure', note: 'Blood pressure and pump pressure' },
        { id: SA, note: 'Sutures, anchors and knots' },
        { k: 'chk', id: 'scopy-setup', note: 'Checklist: before the first incision' }
      ] },
      { id: 'steps', title: 'Surgical steps', sub: 'Seven steps, one picture each', icon: 'Scissors', rows: [
        { id: BI, s: 'steps', note: 'The step-by-step text (suprapectoral)' },
        { id: BI, s: 'subpec', note: 'The subpectoral route, step by step' },
        { id: BI, s: 'aana-steps', note: 'AANA: the chapter steps' }
      ], steps: [
        { title: 'Position, portals and arm', fig: 'scopy-sh-aa14_5', figPage: BI, tray: ['Beach chair', 'Interscalene block', 'Arm at 30° flexion, 10° internal rotation, 30° abduction, elbow at 90°'],
          text: 'Beach chair, interscalene block, systolic pressure about 110 mm Hg. Pump pressure 35 mm Hg, raised to 50 if needed. Back portal 2 cm distal and 2 cm medial to the back corner of the acromion; side portal 3 cm lateral to the acromion edge. Hold the arm at 30° flexion, 10° internal rotation and 30° abduction, with the elbow bent to 90° to relax the biceps.',
          bail: 'Low blood pressure in a sitting patient can starve the brain: keep the pressure target under review.', op: 'The patient was placed in the beach chair with an interscalene block, and four portals were made.',
          video: 'eats-biceps-supra', go: { id: BI, s: 'steps', note: 'Set-up' } },
        { title: 'Inspect and find the tendon', fig: 'scopy-sh-aa14_6', figPage: BI, tray: ['Probe', 'Suture manipulator clamp'],
          text: 'Probe the joint. Pull the tendon into the joint (about 4 cm) with a clamp at the entrance of the groove: the Ramp test. With a cuff tear the tendon is seen from the subacromial space. With an intact cuff, open a small hole in the rotator interval just in front of the tendon, then look from the side portal.',
          op: 'The joint was inspected and the biceps tendon was assessed with the Ramp test.', video: 'eats-biceps-supra', go: { id: BI, s: 'find', note: 'Finding it' } },
        { title: 'Release the groove', fig: 'scopy-sh-aa14_8', figPage: BI, tray: ['Radiofrequency', 'Switching stick'],
          text: 'Cut the groove roof, the transverse humeral ligament and the sheath, from the top down to the falciform ligament at the top of the pectoralis major, or work from below upward. Stay lateral to the tendon: the vessels lie medial.',
          bail: 'Releasing the transverse ligament cut revisions (6.8% against 20.6% in one series). Protect the rotator interval, the coracohumeral ligament and the subscapularis.', op: 'The groove roof, transverse humeral ligament and sheath were released up to the falciform ligament.',
          video: 'eats-biceps-supra', go: { id: BI, s: 'steps', note: 'Release' } },
        { title: 'Ream the socket', fig: 'scopy-sh-aa14_11', figPage: BI, tray: ['Bullet-tip reamer (20 mm deep)', 'Caliper or sizer', 'Switching stick through the subscapularis'],
          text: 'Ream 20 mm deep, about 10 mm above the pectoralis major tendon, with the tendon held out of the groove. Make the hole 1 mm bigger than the tendon: usually 9 mm for women and 10 mm for men, with 8 and 9 mm screws about 20 mm long. Ream square to the bone.',
          pearl: 'Above the groove the tendon is fixed with the cuff repair. Inside the groove, a tender tendon is left behind and can still hurt: the lower you fix, the lower that risk.', op: 'A 20 mm deep bone socket was reamed about 10 mm above the pectoralis major tendon.', video: 'eats-biceps-length', go: { id: BI, s: 'steps', note: 'Socket' } },
        { title: 'Tag and set the length', fig: 'scopy-sh-aa14_12', figPage: BI, tray: ['Tag stitch', 'Spinal needle'],
          text: 'Place a tag stitch at the cartilage edge before cutting the tendon; the tendon from the labrum to the cartilage edge is about 25 mm. The tendon buried in the socket runs down and up, so it needs 40 to 45 mm, taken from the tendon above the socket. Hold the tendon against the pectoralis major with a spinal needle just below the socket, so no distal tendon is pulled in.',
          bail: 'Steering distal tendon into the socket leads to overtensioning and technical failure: the spinal needle prevents it.', op: 'A tag stitch was placed at the cartilage edge and the tendon length was set.', video: 'eats-biceps-length', go: { id: BI, s: 'steps', note: 'Length and tag' } },
        { title: 'Cut and fix', fig: 'scopy-sh-aa14_14', figPage: BI, tray: ['Radiofrequency', 'Forked-tip inserter', 'Interference screw 8 or 9 mm x 20 mm', 'Wide 8.25 mm cannula'],
          text: 'Do the tenotomy with radiofrequency just before the screw. The fork steers the tendon into the socket. Use a tag suture or a pin through the fork to keep it there. Drive the screw in flush: pushing it deeper weakens the hold. A wide cannula stops the tendon from spinning.',
          op: 'The biceps tendon was cut at its origin and fixed in the socket with an interference screw ({fix}).', video: 'eats-biceps-supra', go: { id: BI, s: 'steps', note: 'Fixation' } },
        { title: 'Check', fig: 'scopy-sh-aa14_16', figPage: BI, tray: ['Probe'],
          text: 'Probe the fixation while the elbow moves. Trim the extra tendon. Close the portals.',
          op: 'The fixation was probed during elbow motion, excess tendon trimmed and the portals closed.', noVideo: 'The whole-video links above cover this step; no separate video exists.', go: { id: BI, s: 'after', note: 'After surgery' } }
      ] },
      { id: 'checks', title: 'Intra-op checks', sub: 'Length, fixation, screw depth', icon: 'CircleCheck', rows: [
        { id: BI, s: 'steps', note: 'Steps and warnings' },
        { id: BI, s: 'subpec', note: 'Subpectoral: checks and risks' }
      ], checks: [
        { t: 'Tendon length 40 to 45 mm set from the socket, with the spinal needle holding the distal tendon.', src: 'Biceps page (AANA ch. 14)' },
        { t: 'Screw flush, not deeper.', src: 'Biceps page' },
        { t: 'Fixation probed during elbow motion.', src: 'Biceps page' },
        { t: 'Rotator interval, coracohumeral ligament and subscapularis protected when the groove is released.', src: 'Biceps page, warning' }
      ] },
      { id: 'post', title: 'Post-op', sub: 'Motion, resisted flexion, problems', icon: 'Heart', rows: [
        { id: BI, s: 'after', note: 'Imaging after the operation' },
        { id: BI, s: 'subpec', note: 'Subpectoral: aftercare and nerve injury' },
        { id: RH, s: 'other', note: 'Other operations: rehab' },
        { id: BI, s: 'esske', note: 'Tenotomy and tenodesis problems' }
      ], risks: [
        { name: 'Cramp, Popeye sign (tenotomy)', spot: 'Cramp-like arm pain and a lump in the arm after a tenotomy.', prevent: 'Tenodesis instead of tenotomy where this matters.', fix: 'Tenotomy problems include Popeye sign, cramp-like pain, and less elbow flexion strength and supination torque.', go: { id: BI, s: 'esske', note: 'Problems' } },
        { name: 'Nerve injury, humeral fracture (subpectoral)', spot: 'Numbness or pain after the operation; a fracture after a badly placed hole.', prevent: 'Transient nerve injury is the extra risk of the subpectoral route; place the hole with care.', fix: 'See the page.', go: { id: BI, s: 'subpec', note: 'Subpectoral route' } }
      ] }
    ]
  }
  ,{
    id: 'slap', title: 'SLAP repair', sub: 'Prove the tear, prepare bone, anchors with knotless or knotted stitches', group: 'Shoulder arthroscopy', implant: 'suture anchors', fixation: '',
    pages: [SL, BI],
    aka: ['SLAP', 'SLAP lesion', 'superior labrum', 'labral repair superior', 'type II SLAP', 'biceps anchor repair', 'slap op note'],
    stages: [
      { id: 'select', title: 'Patient selection', sub: 'Repair, tenodesis or therapy', icon: 'Users', contra: [
          { t: 'Glenohumeral osteoarthritis; chronic or massive cuff tears; biceps instability or biceps tendinitis.', src: 'AANA Shoulder ch. 25 (Romeo, Chalmers et al.)' },
          { t: 'Complex regional pain syndrome, or unrealistic expectations.', src: 'AANA Shoulder ch. 25' },
          { t: 'Type I and type III SLAP tears, and degenerative tears (repair fails often, above all in older patients; think of biceps tenodesis).', src: 'AANA Shoulder ch. 25' },
          { t: 'A tear seen on MRI alone, without a matching history and examination.', src: 'AANA Shoulder ch. 25' }
        ], rows: [
        { id: SL, s: 'decide', note: 'History, tests, MRI and when to operate' },
        { id: SL, s: 'types', note: 'Snyder types' },
        { id: SL, s: 'old', note: 'Over 40: tenodesis' }
      ], gaps: ['No clinical test is reliable for SLAP; the page says an MRI report of a “possible SLAP lesion” is never an indication for surgery on its own.'] },
      { id: 'plan', title: 'Pre-op planning', sub: 'Examine, read the MRI, treat first', icon: 'Stethoscope', rows: [
        { id: 'scopy-biceps-slap-exam-guide', s: 'slap', note: 'Examine for SLAP' },
        { id: 'scopy-labrum-mri-guide', s: 'slap', note: 'SLAP on MRI' },
        { id: SL, s: 'decide', note: 'Start with therapy' }
      ] },
      { id: 'ot', title: 'OT preparation', sub: 'Position, traction, portals', icon: 'Wrench', rows: [
        { id: POS, s: 'two', note: 'Lateral or beach chair' },
        { id: DX, s: 'portals', note: 'Portals' },
        { id: SA, note: 'Sutures, anchors and knots' },
        { k: 'chk', id: 'scopy-setup', note: 'Checklist: before the first incision' }
      ] },
      { id: 'steps', title: 'Surgical steps', sub: 'Seven steps, one picture each', icon: 'Scissors', rows: [
        { id: SL, s: 'repair', note: 'The step-by-step text' },
        { id: SL, s: 'scope', note: 'Looking at the labrum' },
        { id: SL, s: 'aana-steps', note: 'AANA: the chapter steps' }
      ], steps: [
        { title: 'Set up and make the portals', fig: 'scopy-sh-aa25_2', figPage: SL, tray: ['Side position with 10 lb of longitudinal and abduction traction (or beach chair)', 'Spinal needle'],
          text: 'Beach chair or side position. The senior author prefers the side position with 10 lb of longitudinal and abduction traction, the arm 30 to 40° abducted and 20° flexed. Back portal 2 cm medial and 1 cm distal to the back corner of the acromion. Make the front portal outside-in through the interval, a little higher than for a Bankart repair, so suture passers fit.',
          op: 'The patient was positioned with the arm in traction and the portals were made.', noVideo: 'The free videos show the repair itself; no video of this set-up has been checked.', go: { id: SL, s: 'repair', note: 'Set-up' } },
        { title: 'Look first', fig: 'scopy-sh-dl49_5', figPage: SL, tray: ['Probe'],
          text: 'Exam under anaesthesia: motion, laxity, sulcus. Move the arm through its range to look for peel-back and internal impingement. Probe the labrum: if it lifts off the glenoid and the base is torn, it is a tear. Granulation tissue at the base of the labrum is a specific sign.',
          bail: 'A type II tear found by chance with no matching history should be left alone.', op: 'Diagnostic arthroscopy: the superior labrum was probed with peel-back testing.', noVideo: 'No video of the look alone has been checked.', go: { id: SL, s: 'scope', note: 'Looking at the labrum' } },
        { title: 'Prove the tear and prepare the bone', fig: 'scopy-sh-aa25_5', figPage: SL, tray: ['Burr or shaver from the front portal'],
          text: 'Lift the labrum off the glenoid with the shaver to prove the tear. Prepare the glenoid bone bed with a burr or shaver from the front portal. Start the burr off the bone with the teeth facing medial, to protect the cartilage. If the tear reaches back to the mid-glenoid, repair the back first, then move forward to the biceps root.',
          op: 'The superior labrum was lifted and the glenoid bone bed was prepared.', video: 'eats-slap2', go: { id: SL, s: 'repair', note: 'Bone bed' } },
        { title: 'Add an anchor portal', fig: 'scopy-sh-aa25_11', figPage: SL, tray: ['5 mm cannula (trans-cuff)', 'Spinal needle'],
          text: 'The front cannula cannot reach the right angle. Add an accessory portal: a second portal in the interval, a trans-cuff portal at the “deadman’s angle” (45° to the glenoid) through a small 5 mm cannula, or the portal of Wilmington, 1 cm front and 1 cm lateral to the back corner of the acromion.',
          bail: 'A trans-cuff portal can damage the cuff: it is one of the listed complications.', op: 'An accessory anchor portal was made at the recommended angle.', video: 'eats-slap-anchor', go: { id: SL, s: 'repair', note: 'Anchor portal' } },
        { title: 'Pass the stitch', fig: 'scopy-sh-aa25_6', figPage: SL, tray: ['Suture shuttle', 'Broad labral tape or suture'],
          text: 'For knotless repair, pass the suture under the labrum first, then drill, thread the suture through the anchor outside the body, then insert the anchor. Keep both limbs on the same side of the biceps so the tendon is not caught. For knotted repair: anchor first, then pass the suture, then tie.',
          bail: 'Do not put an anchor or stitch in front of the biceps root.', op: 'Sutures were passed under the superior labrum.', video: 'eats-slap2', go: { id: SL, s: 'repair', note: 'Knotless and knotted order' } },
        { title: 'Drill and place the anchor', fig: 'scopy-sh-aa25_12', figPage: SL, tray: ['Drill sleeve', 'Knotless or knotted suture anchor'],
          text: 'Put the drill sleeve off the joint edge and drill at 45° to the glenoid. Too shallow leaves a prominent anchor that rubs the humeral head. With knots, keep the knot stack medial, away from the cartilage.',
          pearl: 'Tacks were used at first and largely given up because of complications. Suture anchors are now the standard.', op: 'A suture anchor ({graft}) was placed at 45° to the glenoid.', video: 'eats-slap-anchor', go: { id: SL, s: 'repair', note: 'Drill and anchor' } },
        { title: 'Finish the repair', fig: 'scopy-sh-aa25_14', figPage: SL, tray: ['Suture cutter'],
          text: 'Cut the suture. A mattress stitch gives a better labral bumper, though there is no evidence that it is stronger than a simple stitch. Extra simple stitches can be added behind a knotless mattress.',
          op: 'The repair was completed with simple and mattress stitches ({fix}).', video: 'eats-slap2', go: { id: SL, s: 'after', note: 'After surgery' } }
      ] },
      { id: 'checks', title: 'Intra-op checks', sub: 'Angle, biceps, cartilage, stability', icon: 'CircleCheck', rows: [
        { id: SL, s: 'repair', note: 'Steps, limits and “do not”' },
        { id: SL, s: 'after', note: 'Complications' }
      ], checks: [
        { t: 'Anchor drilled at about 45° to the glenoid, not too shallow.', src: 'SLAP page' },
        { t: 'No anchor or stitch in front of the biceps root; both limbs on the same side of the biceps (knotless).', src: 'SLAP page' },
        { t: 'Knot stack medial, away from the cartilage.', src: 'SLAP page' },
        { t: 'Burr started off the bone, teeth facing medial, so the cartilage is protected.', src: 'SLAP page' }
      ] },
      { id: 'post', title: 'Post-op', sub: 'Return to sport is not certain', icon: 'Heart', rows: [
        { id: SL, s: 'after', note: 'Complications and the warning' },
        { id: RH, s: 'other', note: 'Rehab by operation' },
        { id: BI, note: 'Biceps tenodesis if the repair fails or in older patients' }
      ], risks: [
        { name: 'Persistent pain, stiffness', spot: 'Pain or stiffness that does not settle.', prevent: 'Choose the case: plan the repair only if the reward is greater than the risk, and tell the patient return to sport is not certain.', fix: 'Listed complications: persistent pain, loose hardware, cuff damage at a trans-cuff portal, cartilage injury, stiffness, synovitis, complex regional pain and infection.', go: { id: SL, s: 'after', note: 'Complications' } },
        { name: 'Cuff or cartilage damage', spot: 'Cuff damage at a trans-cuff portal; cartilage injury from a prominent anchor.', prevent: 'Drill at 45° so the anchor is not prominent; use the portals the chapter names.', fix: 'See the page.', go: { id: SL, s: 'repair', note: 'Anchor depth' } }
      ] }
    ]
  }
  ,{
    id: 'ac-joint', title: 'AC joint stabilisation (double button)', sub: 'Arthroscopic coracoclavicular stent for an acute injury', group: 'Shoulder arthroscopy', implant: 'double-button coracoclavicular construct', fixation: '',
    pages: [AC],
    aka: ['AC joint', 'acromioclavicular', 'AC dislocation', 'AC joint reconstruction', 'coracoclavicular', 'tightrope', 'rockwood type V', 'double button'],
    stages: [
      { id: 'select', title: 'Patient selection', sub: 'Rockwood type, timing, and the chronic alternative', icon: 'Users', contra: [
          { t: 'A coracoid fracture or non-union, or an earlier coracoid transfer (Bristow or Latarjet): absolute. If you doubt the coracoid, get a CT.', src: 'AANA Shoulder ch. 7' },
          { t: 'A bleeding disorder, a blood thinner that cannot be stopped (such as clopidogrel), or any condition that rules out surgery.', src: 'AANA Shoulder ch. 7' }
        ], rows: [
        { id: AC, s: 'what', note: 'Injury and the Rockwood types' },
        { id: AC, s: 'decide', note: 'Examine, and when to operate' },
        { id: AC, s: 'acute', note: 'Acute: a strong stent within 2 weeks' },
        { id: AC, s: 'recon', note: 'Chronic: reconstruction with a graft' }
      ], gaps: ['The page gives a rule for type V seen within 2 weeks; it does not give one numbered algorithm for type III.'] },
      { id: 'plan', title: 'Pre-op planning', sub: 'Examine, image, check for other injury', icon: 'Stethoscope', rows: [
        { id: AC, s: 'decide', note: 'Shrug test, skin, nerves, sternoclavicular joint' },
        { id: 'scopy-biceps-slap-exam-guide', s: 'ac', note: 'AC examination' },
        { id: AC, s: 'esske', note: 'X-ray views and comparison' }
      ] },
      { id: 'ot', title: 'OT preparation', sub: 'Position, drapes, equipment', icon: 'Wrench', rows: [
        { id: AC, s: 'acute', note: 'Equipment list and set-up' },
        { id: POS, s: 'two', note: 'Beach chair or lateral' },
        { k: 'chk', id: 'scopy-setup', note: 'Checklist: before the first incision' }
      ] },
      { id: 'steps', title: 'Surgical steps', sub: 'Seven steps, one picture each', icon: 'Scissors', rows: [
        { id: AC, s: 'acute', note: 'The step-by-step text' },
        { id: AC, s: 'aana-steps', note: 'AANA: the chapter steps' }
      ], steps: [
        { title: 'Set-up and scope the joint', fig: 'scopy-sh-aa8_3', figPage: AC, tray: ['30° and 70° scope', 'Wide flexible cannula'],
          text: 'Beach chair or lateral. Drape so that both the back of the shoulder (for the scope) and the front of the chest (for the clavicle) are open. Make the portals a little more lateral than usual. Look for other lesions first and treat them. Open a rotator interval capsulotomy and put a wide flexible cannula through it.',
          op: 'The shoulder was draped to expose the clavicle. Diagnostic arthroscopy was done and a rotator interval capsulotomy made.', noVideo: 'The AC joint video covers the reconstruction, not this step alone.', go: { id: AC, s: 'acute', note: 'Set-up' } },
        { title: 'Find the coracoid base', fig: 'scopy-sh-aa7_3', figPage: AC, tray: ['70° scope', 'Cautery kept against bone'],
          text: 'Use the 70° scope. Look for the base, not the tip. It lies 1.5 to 2 cm medial to the glenoid and the brachial plexus is a few cm further. Clear soft tissue with cautery, kept against bone.',
          bail: 'The brachial plexus lies close under the coracoid: keep the cautery against bone.', op: 'The base of the coracoid was cleared.', video: 'jbjs-ac-minkus', go: { id: AC, s: 'acute', note: 'Coracoid' } },
        { title: 'Clavicle incision and guide', fig: 'scopy-sh-aa7_4', figPage: AC, tray: ['ACL tibial aiming guide with a 2.4 mm pin'],
          text: 'Make a 3 cm incision over the clavicle. Lift periosteal flaps to close over the bone later. Feed the ACL guide through the front cannula and put its tip at the middle of the coracoid base. Put the drill sleeve on the top of the clavicle between its front and middle thirds, aimed straight down about 2.5 to 3 cm from the end of the clavicle.',
          bail: 'An off-centre clavicle tunnel can lead to a clavicle fracture after minimal trauma.', op: 'A clavicle incision was made and the guide was placed on the coracoid base.', video: 'jbjs-ac-minkus', go: { id: AC, s: 'acute', note: 'Clavicle and pin' } },
        { title: 'Pin and ream', fig: 'scopy-sh-aa7_5', figPage: AC, tray: ['2.4 mm pin', '4 mm cannulated drill', 'Small curette'],
          text: 'Drill the 2.4 mm pin through clavicle and coracoid. It should leave the base of the coracoid by 1 to 2 mm only, and in the middle of it. Hold the pin tip with a small curette so it cannot go further. Over-drill with the 4 mm cannulated drill, take the pin out and leave the drill projecting 1 to 2 mm below the coracoid.',
          op: 'A 2.4 mm pin was drilled through the clavicle and coracoid and over-drilled with a 4 mm cannulated drill.', video: 'jbjs-ac-minkus', go: { id: AC, s: 'acute', note: 'Pin and ream' } },
        { title: 'Wire and pull-through', fig: 'scopy-sh-aa7_6', figPage: AC, tray: ['Looped nitinol wire', 'Grasper', 'Two strong suture tapes'],
          text: 'Pass the looped nitinol wire down the drill. Catch it with a grasper out of the front portal and remove the drill. Use the wire loop to pull the two tapes through the coracoid and out at the clavicle.',
          op: 'A looped nitinol wire was passed through the tunnel and two tapes were pulled through.', video: 'jbjs-ac-minkus', go: { id: AC, s: 'acute', note: 'Wire' } },
        { title: 'Flip the button and tie', fig: 'scopy-sh-aa7_7', figPage: AC, tray: ['Coracoid button', 'Clavicle button'],
          text: 'Fix the button to the tape outside the front cannula, push it into the joint and pull it up under the coracoid. The laser line on the button must run front to back. Pass the four tape ends through the second button and tighten onto the clavicle. Press down on the clavicle and push the elbow up to reduce the joint. Tie the first two knots over the clavicle button.',
          pearl: 'Palpation alone does not show whether the joint is reduced. Use X-ray (fluoroscopy) before the second pair of knots.', op: 'A coracoid button was flipped and the tapes were tied over a clavicle button ({fix}).', video: 'jbjs-ac-minkus', go: { id: AC, s: 'acute', note: 'Tie' } },
        { title: 'Check by X-ray and close', fig: 'scopy-sh-aa7_9', figPage: AC, tray: ['Fluoroscopy'],
          text: 'Check the reduction by X-ray. Tie the other two knots and cut. If it will not reduce, a distal clavicle resection is rarely needed. Close the periosteal flaps over the clavicle and the skin.',
          op: 'The reduction was confirmed on fluoroscopy, the remaining knots were tied and the wound closed in layers.', noVideo: 'The AC joint video covers the reconstruction, not this step alone.', go: { id: AC, s: 'after', note: 'After surgery' } }
      ] },
      { id: 'checks', title: 'Intra-op checks', sub: 'Reduction on X-ray, button position, tunnel', icon: 'CircleCheck', rows: [
        { id: AC, s: 'acute', note: 'Steps and pearl' },
        { id: AC, s: 'recon', note: 'Tunnel spacing pearl (for reconstruction)' }
      ], checks: [
        { t: 'Reduction confirmed by X-ray before the second pair of knots.', src: 'AC page (AANA ch. 7)' },
        { t: 'Pin leaves the coracoid base by 1 to 2 mm only, in its middle.', src: 'AC page' },
        { t: 'Button laser line runs front to back.', src: 'AC page' },
        { t: 'Clavicle tunnel 2.5 to 3 cm from the end of the clavicle and not off-centre.', src: 'AC page' },
        { t: 'Periosteal flaps closed over the clavicle.', src: 'AC page' }
      ] },
      { id: 'post', title: 'Post-op', sub: 'Protect the repair for 6 weeks', icon: 'Heart', rows: [
        { id: AC, s: 'after', note: 'After surgery and the warning' },
        { id: AC, s: 'esske', note: 'Return to work and outcomes' },
        { id: RH, s: 'other', note: 'Rehab by operation' }
      ], risks: [
        { name: 'Repair failure from pushing up', spot: 'Loss of reduction early.', prevent: 'Do not let the patient push up on the arm to stand from a chair during the first 6 weeks: that force alone can break the repair.', fix: 'See the page.', go: { id: AC, s: 'after', note: 'After surgery' } },
        { name: 'Clavicle fracture', spot: 'Fracture after minimal trauma.', prevent: 'Place the clavicle tunnel in the centre, not off-centre.', fix: 'Shown on the page as a complication of an off-centre tunnel and button.', go: { id: AC, s: 'after', note: 'Complication figure' } }
      ] }
    ]
  }
  ,{
    id: 'dce', title: 'Distal clavicle excision (arthroscopic)', sub: 'Six to seven millimetres of clavicle, capsule kept', group: 'Shoulder arthroscopy', implant: 'none', fixation: '',
    pages: [AC],
    aka: ['distal clavicle excision', 'Mumford', 'AC arthritis', 'AC joint arthroscopy', 'acromioclavicular arthrosis', 'DCE'],
    stages: [
      { id: 'select', title: 'Patient selection', sub: 'Six months of care first', icon: 'Users', rows: [
        { id: AC, s: 'dce', note: 'Indications, tests and risk of failure' }
      ], gaps: ['The page gives no separate contraindication list for distal clavicle excision.'] },
      { id: 'plan', title: 'Pre-op planning', sub: 'Confirm the AC joint is the cause', icon: 'Stethoscope', rows: [
        { id: AC, s: 'dce', note: 'Tender joint, cross-body test, injection' },
        { id: 'scopy-biceps-slap-exam-guide', s: 'ac', note: 'AC examination' }
      ] },
      { id: 'ot', title: 'OT preparation', sub: 'Beach chair, block, marks', icon: 'Wrench', rows: [
        { id: POS, s: 'two', note: 'Beach chair or lateral' },
        { k: 'chk', id: 'scopy-setup', note: 'Checklist: before the first incision' }
      ] },
      { id: 'steps', title: 'Surgical steps', sub: 'Six steps', icon: 'Scissors', rows: [
        { id: AC, s: 'dce', note: 'The step-by-step text' }
      ], steps: [
        { title: 'Set-up', noFig: 'The page has no figure for this step.', tray: ['Interscalene block', 'Skin marker'],
          text: 'Beach chair (or lateral), interscalene block. Mark the scapular spine, coracoid, acromion and clavicle.',
          op: 'The patient was placed in the beach chair under an interscalene block and the landmarks were marked.', video: 'eats-dce-medial-acromion', go: { id: AC, s: 'dce', note: 'Set-up' } },
        { title: 'Portals', noFig: 'The page has no figure for this step.', tray: ['Two 22-gauge needles', '2.7 mm scope'],
          text: 'Put the portals 1.5 cm directly in front of and behind the AC joint. Confirm with two 22-gauge needles and about 10 mL saline: flow out of the front needle means you are in the joint. Use a 2.7 mm scope from behind and make the front portal outside-in.',
          op: 'Anterior and posterior AC portals were made 1.5 cm from the joint.', video: 'eats-dce-medial-acromion', go: { id: AC, s: 'dce', note: 'Portals' } },
        { title: 'Clear the joint', noFig: 'The page has no figure for this step.', tray: ['3.5 mm shaver', 'Ablation device'],
          text: 'Remove inflamed tissue and the disc remnant with a 3.5 mm shaver. Bare the whole lateral clavicle with an ablation device from the front capsule to the back capsule. Keep the capsule attached.',
          op: 'The AC joint was cleared of inflamed tissue and the disc remnant, keeping the capsule attached.', video: 'eats-dce-medial-acromion', go: { id: AC, s: 'dce', note: 'Clearing' } },
        { title: 'Cut the bone', noFig: 'The page has no figure for this step.', tray: ['6.5 mm oval burr', '3.5 mm round burr'],
          text: 'Use a 6.5 mm oval burr from front to back, or a 3.5 mm round burr to start if the joint is very narrow. Aim for about 6 to 7 mm, even from the top to the bottom.',
          bail: 'Do not take more than about 2 cm: the capsule attaches roughly 1.5 cm from the end of the clavicle, and a larger resection can make the joint unstable.', op: 'About 6 to 7 mm of distal clavicle was resected evenly from top to bottom.', video: 'eats-dce-medial-acromion', go: { id: AC, s: 'dce', note: 'Bone cut' } },
        { title: 'Check the back', noFig: 'The page has no figure for this step.', tray: ['Scope moved to the front portal'],
          text: 'Change the scope to the front portal and look at the back of the clavicle. Resect the back part until the joint is decompressed.',
          op: 'The posterior clavicle was viewed from the anterior portal and resected until the joint was decompressed.', video: 'eats-dce-medial-acromion', go: { id: AC, s: 'dce', note: 'Back of the clavicle' } },
        { title: 'Check the result', noFig: 'The page has no figure of the post-resection X-ray.', tray: ['X-ray with Zanca and axillary views'],
          text: 'An X-ray with Zanca and axillary views confirms the gap.',
          op: 'Zanca and axillary views confirmed the gap.', video: 'eats-dce-fluoro-wire', go: { id: AC, s: 'dce', note: 'Result' } }
      ] },
      { id: 'checks', title: 'Intra-op checks', sub: 'Even resection, capsule kept', icon: 'CircleCheck', rows: [
        { id: AC, s: 'dce', note: 'Steps and warning' }
      ], checks: [
        { t: 'Resection even from top to bottom, about 6 to 7 mm.', src: 'AC page, DCE' },
        { t: 'Capsule kept attached; resection does not go beyond about 2 cm.', src: 'AC page, warning' },
        { t: 'Back of the clavicle viewed from the front portal and decompressed.', src: 'AC page' }
      ] },
      { id: 'post', title: 'Post-op', sub: 'Early motion, then strength', icon: 'Heart', rows: [
        { id: AC, s: 'dce', note: 'Aftercare at the end of the DCE part' },
        { id: RH, s: 'other', note: 'Rehab by operation' }
      ], risks: [
        { name: 'Instability from too big a resection', spot: 'Clavicle slides back; painful joint.', prevent: 'Take no more than about 2 cm; the capsule attaches about 1.5 cm from the end.', fix: 'See the page.', go: { id: AC, s: 'dce', note: 'Warning' } },
        { name: 'Failure in an unstable distal clavicle', spot: 'Persistent pain.', prevent: 'A previous type I or II AC separation, or any unstable distal clavicle, raises the risk of failure: choose the case.', fix: 'See the page.', go: { id: AC, s: 'dce', note: 'Risk of failure' } }
      ] }
    ]
  }
  ,{
    id: 'capsular-release', title: 'Capsular release for a stiff shoulder', sub: 'Interval, front, top, back, below: in that order', group: 'Shoulder arthroscopy', implant: 'none', fixation: '',
    pages: [ST, CM],
    aka: ['frozen shoulder', 'adhesive capsulitis', 'capsular release', '360 release', 'arthroscopic release', 'manipulation under anaesthesia', 'stiff shoulder', 'MUA'],
    stages: [
      { id: 'select', title: 'Patient selection', sub: 'Exclude, treat, then decide', icon: 'Users', rows: [
        { id: ST, s: 'what', note: 'What frozen shoulder is and is not' },
        { id: ST, s: 'treat', note: 'Non-operative treatment and who needs surgery' },
        { id: ST, s: 'esske', note: 'Risk factors, injections, manipulation' }
      ] },
      { id: 'plan', title: 'Pre-op planning', sub: 'Measure passive motion', icon: 'Stethoscope', rows: [
        { id: ST, s: 'what', note: 'Where the motion is lost' },
        { id: 'scopy-shoulder-pain-guide', note: 'Approach to shoulder pain' }
      ] },
      { id: 'ot', title: 'OT preparation', sub: 'Side position, suspension, block', icon: 'Wrench', rows: [
        { id: POS, s: 'two', note: 'Lateral or beach chair' },
        { id: DX, s: 'portals', note: 'Portals' },
        { k: 'chk', id: 'scopy-setup', note: 'Checklist: before the first incision' }
      ] },
      { id: 'steps', title: 'Surgical steps', sub: 'Eight steps', icon: 'Scissors', rows: [
        { id: ST, s: 'steps', note: 'The step-by-step text' },
        { id: ST, s: 'aana-steps', note: 'AANA: the chapter steps' }
      ], steps: [
        { title: 'Set-up, examine, gentle manipulation', noFig: 'The page has no figure for this step.', tray: ['Side position with suspension at 50 to 60° abduction, 10 to 12 lb', 'Ultrasound-guided nerve block'],
          text: 'Side position, arm in suspension at 50 to 60° abduction with 10 to 12 lb. Ultrasound-guided nerve block, single shot or catheter. Beach chair also works. Measure passive motion of both shoulders: elevation, outward and inward turn at 0° and 90° of abduction, and cross-body motion. Manipulate gently: flexion first, then rotation, then adduction.',
          bail: 'Manipulation: risks include humeral fracture, subscapularis tear and labral injury; go gently. Inward turn at 90° does not improve.', op: 'Examination under anaesthesia recorded the passive motion, and gentle manipulation was done.', video: 'eats-capsule-360', go: { id: ST, s: 'esske', note: 'Manipulation and its risks' } },
        { title: 'Entry', fig: 'scopy-sh-dl55_3', figPage: ST, tray: ['Switching sticks', '70° scope'],
          text: 'Back portal, then the front portal outside-in or inside-out. The thick capsule and small joint make entry hard. Take care of the cartilage until the release has made room.',
          op: 'Posterior and anterior portals were made.', video: 'eats-capsule-360', go: { id: ST, s: 'steps', note: 'Entry' } },
        { title: '1. Interval', fig: 'scopy-sh-dl55_4', figPage: ST, tray: ['Shaver or radiofrequency'],
          text: 'Release the rotator interval tissue, the superior glenohumeral ligament and the coracohumeral ligament. Find the coracoid so you do not go too far medial.',
          pearl: 'If the capsule is thick, a 70° scope helps and the order matters: free the interval and front first.', op: 'The rotator interval, superior glenohumeral ligament and coracohumeral ligament were released.', video: 'eats-chl', go: { id: ST, s: 'steps', note: 'Interval' } },
        { title: '2. Front', fig: 'scopy-sh-dl55_5', figPage: ST, tray: ['70° scope from behind'],
          text: 'Release from 1 to 6 o\u2019clock, close to the labrum. This frees the anterior capsule, the middle glenohumeral ligament and the front band of the inferior ligament. Subscapularis fibres show when it is enough. A 70° scope from behind helps for the lower part.',
          op: 'The anterior capsule was released from 1 to 6 o\u2019clock until subscapularis fibres showed.', video: 'est-capsule-kim', go: { id: ST, s: 'steps', note: 'Front' } },
        { title: '3. Top', fig: 'scopy-sh-aa15_3', figPage: ST, tray: ['Shaver or radiofrequency'],
          text: 'Release from 11 to 1 o\u2019clock, the whole superior glenohumeral ligament and superior capsule. Do not release the biceps or damage the cuff.',
          op: 'The superior capsule was released from 11 to 1 o\u2019clock, sparing the biceps and cuff.', video: 'est-capsule-kim', go: { id: ST, s: 'steps', note: 'Top' } },
        { title: '4. Back', fig: 'scopy-sh-dl55_6', figPage: ST, tray: ['Switching sticks', 'Shaver or radiofrequency from behind'],
          text: 'Swap the scope to the front portal with switching sticks and use the shaver or radiofrequency from behind. Cut from 11 to 6 o\u2019clock, close to the labrum. It should meet the lower end of the front release.',
          op: 'The posterior capsule was released from 11 to 6 o\u2019clock close to the labrum.', video: 'est-capsule-kim', go: { id: ST, s: 'steps', note: 'Back' } },
        { title: '5. Below', fig: 'scopy-sh-aa15_5', figPage: ST, tray: ['70° scope from the front'],
          text: 'Stay within 1 to 2 cm of the labrum. The axillary nerve shows in fat at about 6 o\u2019clock. A 70° scope from the front shows the back-lower capsule.',
          bail: 'The axillary nerve lies close at about 6 o\u2019clock: stay within 1 to 2 cm of the labrum.', op: 'The inferior capsule was released within 1 to 2 cm of the labrum with the axillary nerve identified.', video: 'eats-capsule-360', go: { id: ST, s: 'steps', note: 'Below' } },
        { title: '6 and 7. Bursa and check', fig: 'scopy-sh-dl55_9', figPage: ST, tray: ['Scope in the subacromial space'],
          text: 'Look in the subacromial space and release adhesions. A decompression is usually not needed. Move the shoulder again and record the motion.',
          op: 'The subacromial space was inspected and adhesions released. Final motion was recorded.', video: 'eats-capsule-360', go: { id: ST, s: 'after', note: 'After surgery' } }
      ] },
      { id: 'checks', title: 'Intra-op checks', sub: 'Order, nerve, motion recorded', icon: 'CircleCheck', rows: [
        { id: ST, s: 'steps', note: 'Steps and pearl' },
        { id: CM, s: 'after', note: 'Nerve risk of releases' }
      ], checks: [
        { t: 'Interval and front were freed first, in order.', src: 'Stiff shoulder page, pearl' },
        { t: 'Biceps and cuff left intact when the top is released.', src: 'Stiff shoulder page' },
        { t: 'Released within 1 to 2 cm of the labrum; axillary nerve seen at about 6 o\u2019clock.', src: 'Stiff shoulder page' },
        { t: 'Passive motion recorded before and after.', src: 'Stiff shoulder page' }
      ] },
      { id: 'post', title: 'Post-op', sub: 'Keep the motion gained', icon: 'Heart', rows: [
        { id: ST, s: 'after', note: 'After a capsular release' },
        { id: RH, s: 'other', note: 'Rehab by operation' },
        { id: CP, s: 'big', note: 'Shoulder arthroscopy complications' }
      ], risks: [
        { name: 'Axillary nerve injury', spot: 'Numbness over the outer shoulder, deltoid weakness.', prevent: 'Stay within 1 to 2 cm of the labrum below.', fix: 'See the page.', go: { id: ST, s: 'steps', note: 'Below' } },
        { name: 'Fracture or cuff injury at manipulation', spot: 'Pain after a forceful manipulation.', prevent: 'Gentle manipulation only: the risks include humeral fracture, subscapularis tear and labral injury.', fix: 'See the page.', go: { id: ST, s: 'esske', note: 'Manipulation' } }
      ] }
    ]
  }
  ,{
    id: 'posterior-labrum', title: 'Posterior labral repair', sub: 'Inferior to superior, offset guide, knots away from the cartilage', group: 'Shoulder arthroscopy', implant: 'suture anchors', fixation: '',
    pages: [PM, IR],
    aka: ['posterior labrum', 'posterior instability', 'reverse bankart', 'posterior shoulder instability', 'posterior capsulolabral repair', 'MDI', 'multidirectional instability', 'kim lesion'],
    stages: [
      { id: 'select', title: 'Patient selection', sub: 'Six months of rehab first', icon: 'Users', rows: [
        { id: PM, s: 'post-plan', note: 'Rehab first, then when to operate' },
        { id: PM, s: 'post-esske', note: 'Causes, and what the older series show' },
        { id: PM, s: 'mdi-treat', note: 'Multidirectional instability: rehab, then plication' }
      ] },
      { id: 'plan', title: 'Pre-op planning', sub: 'Examine, image, measure retroversion', icon: 'Stethoscope', rows: [
        { id: PM, s: 'post-exam', note: 'History and tests: jerk, Kim, dimple' },
        { id: PM, s: 'mdi-exam', note: 'Laxity versus instability; sulcus and Beighton' },
        { id: 'scopy-labrum-mri-guide', s: 'bankart', note: 'Labrum on MRI' },
        { id: 'scopy-instability-exam-guide', note: 'Instability examination' }
      ] },
      { id: 'ot', title: 'OT preparation', sub: 'Position, traction, portals', icon: 'Wrench', rows: [
        { id: POS, s: 'two', note: 'Lateral or beach chair' },
        { id: PM, s: 'post-repair', note: 'Portals for this repair' },
        { id: SA, note: 'Sutures, anchors and knots' },
        { k: 'chk', id: 'scopy-setup', note: 'Checklist: before the first incision' }
      ] },
      { id: 'steps', title: 'Surgical steps', sub: 'Six steps, one picture each', icon: 'Scissors', rows: [
        { id: PM, s: 'post-repair', note: 'The step-by-step text' },
        { id: PM, s: 'aana-steps', note: 'AANA: the chapter steps' }
      ], steps: [
        { title: 'Portals', fig: 'scopy-sh-dl45_4', figPage: DX, tray: ['Back portal', 'Modified back portal 1 cm lower and 1 cm lateral', '7 o\u2019clock portal'],
          text: 'Use the back portal, the front portal and a modified back portal 1 cm lower and 1 cm lateral to the usual one. A 7 o\u2019clock portal gives the angle for the lowest anchor.',
          op: 'Posterior, anterior and modified posterior portals were made.', video: 'eats-posterior-labrum-ciccone', go: { id: PM, s: 'post-repair', note: 'Portals' } },
        { title: 'Look at the labrum and capsule', fig: 'scopy-sh-dl47_10', figPage: PM, tray: ['30° scope'],
          text: 'Check the back labrum from both anterior and posterior portals. Look for a capsular tear, a split in the labrum and a loose capsule.',
          op: 'The posterior labrum and capsule were inspected from anterior and posterior portals.', video: 'eats-posterior-labrum-ciccone', go: { id: PM, s: 'post-exam', note: 'What to expect' } },
        { title: 'Free the labrum', fig: 'scopy-sh-dl47_11', figPage: PM, tray: ['Chisel or elevator'],
          text: 'A chisel or elevator frees the torn labrum from the glenoid, through a back portal or the middle-front portal. Do not plicate the capsule to a frayed labrum, even without a clear Bankart-type tear: free the labrum and use anchors. Free labrum can be moved up, and that is what tightens the back of the joint.',
          op: 'The torn posterior labrum was freed from the glenoid rim.', video: 'eats-posterior-labrum-ciccone', go: { id: PM, s: 'post-repair', note: 'Preparation' } },
        { title: 'Roughen the rim', fig: 'scopy-sh-dl47_12', figPage: PM, tray: ['Shaver'],
          text: 'Gently rasp the labrum and capsule, then use a shaver or burr to debride the rim to a bleeding surface. Keep as much bone as you can. Bleeding bone is what the tissue heals to.',
          op: 'The glenoid rim was roughened with a shaver.', video: 'eats-posterior-labrum-ciccone', go: { id: PM, s: 'post-repair', note: 'Preparation' } },
        { title: 'Place the anchors, inferior to superior', fig: 'scopy-sh-dl47_13', figPage: PM, tray: ['Offset drill guide', 'Suture anchors'],
          text: 'Use an offset drill guide and aim at more than 30° to the rim. A flatter angle, under 30°, risks cartilage damage. Work inferior to superior. For a tear from 6 to 9 o\u2019clock in a right shoulder: anchors at 6:30, 7:30, 8:30 and 9:30. The first anchor sits higher than the lowest edge of the tear.',
          pearl: 'If the back band of the lower capsule is tight, the authors release it from 10 to 8 o\u2019clock in a right shoulder, about 5 mm from the rim.', op: 'Suture anchors ({graft}) were placed from inferior to superior through an offset guide.', video: 'eats-posterior-labrum-ciccone', go: { id: PM, s: 'post-repair', note: 'Anchors' } },
        { title: 'Tie with the knot away from the cartilage', fig: 'scopy-sh-dl47_16', figPage: PM, tray: ['Knot pusher'],
          text: 'Turn the anchor so the sutures lie square to the rim. The knot sits away from the cartilage. A rotator interval closure is not needed for posterior instability alone; it is added in MDI with a posterior part when the sulcus is 2+ and does not reduce.',
          op: 'The repair was tied with the knots away from the cartilage ({fix}).', video: 'eats-posterior-labrum-ciccone', go: { id: PM, s: 'post-plan', note: 'Interval closure' } }
      ] },
      { id: 'checks', title: 'Intra-op checks', sub: 'Anchor angle, knot position, capsule', icon: 'CircleCheck', rows: [
        { id: PM, s: 'post-repair', note: 'Steps and pearl' }
      ], checks: [
        { t: 'Anchors aimed at more than 30° to the rim.', src: 'Posterior page (DeLee ch. 47)' },
        { t: 'Inferior to superior order.', src: 'Posterior page' },
        { t: 'Knot lies away from the cartilage.', src: 'Posterior page' },
        { t: 'Tight back band of the lower capsule released where needed.', src: 'Posterior page, pearl' }
      ] },
      { id: 'post', title: 'Post-op', sub: 'Recurrence and what older series show', icon: 'Heart', rows: [
        { id: PM, s: 'post-plan', note: 'Results of open and arthroscopic repair' },
        { id: RH, s: 'instab', note: 'Rehab after instability surgery' },
        { id: RH, s: 'rules', note: 'Rehab rules' }
      ], risks: [
        { name: 'Recurrent instability', spot: 'Posterior subluxation again.', prevent: 'Open repairs gave 13.3% and 19% recurrence in the series quoted; results are less certain in multidirectional cases and with chondral damage.', fix: 'Heat shrinkage of the capsule gave poor results (21% to 47% failure) and is not advised.', go: { id: PM, s: 'post-plan', note: 'Results' } },
        { name: 'Cartilage damage', spot: 'Pain, crepitus.', prevent: 'Aim anchors at more than 30° to the rim; a flatter angle risks cartilage damage.', fix: 'See the page.', go: { id: PM, s: 'post-repair', note: 'Anchors' } }
      ] }
    ]
  }
  ,{
    id: 'latarjet', title: 'Latarjet (open coracoid bone block)', sub: 'Eight steps: scope, approach, graft, screws, close', group: 'Shoulder arthroscopy', implant: 'coracoid graft with two screws', fixation: '3.5 mm fully threaded cortical screws',
    pages: [RB, BL, IC],
    aka: ['latarjet', 'coracoid transfer', 'bone block', 'glenoid bone loss surgery', 'bristow', 'open bone block', 'coracoid graft'],
    stages: [
      { id: 'select', title: 'Patient selection', sub: 'Glenoid bone loss and failed soft-tissue repair', icon: 'Users', rows: [
        { id: RB, s: 'bone', note: 'Bone procedures: the overview' },
        { id: RB, s: 'failed', note: 'Failed Bankart: above 10% loss, open bone block' },
        { id: IC, s: 'bone', note: 'Glenoid track' },
        { id: BL, s: 'what', note: 'What bone loss does' }
      ], gaps: ['The page describes the open Latarjet and lists a few pitfalls; it does not give a numerical indication threshold in the open-Latarjet part other than those in the failed-Bankart part.'] },
      { id: 'plan', title: 'Pre-op planning', sub: 'Measure bone on 3D CT; check graft length', icon: 'Stethoscope', rows: [
        { id: BL, s: 'imaging', note: 'Measure glenoid bone loss' },
        { id: BL, s: 'track', note: 'Track and Hill-Sachs' },
        { id: 'scopy-shoulder-mri-read-guide', note: 'Read the shoulder MRI' }
      ] },
      { id: 'ot', title: 'OT preparation', sub: 'Beach chair, general and interscalene', icon: 'Wrench', rows: [
        { id: POS, s: 'two', note: 'Beach chair or lateral' },
        { k: 'chk', id: 'scopy-setup', note: 'Checklist: before the first incision' }
      ] },
      { id: 'steps', title: 'Surgical steps', sub: 'Eight steps', icon: 'Scissors', rows: [
        { id: RB, s: 'latarjet-open', note: 'The step-by-step text (open)' },
        { id: RB, s: 'aana-steps', note: 'AANA: the arthroscopic Latarjet steps' }
      ], steps: [
        { title: 'Scope first', noFig: 'The page has no figure for the open Latarjet steps.', tray: ['30° scope'],
          text: 'Beach chair, general and interscalene anaesthesia. Always do a diagnostic scope: check bone loss, labrum, cartilage, and do a load and shift. Then take the scope out and drain the fluid.',
          op: 'Diagnostic arthroscopy confirmed the glenoid bone loss and the fluid was drained.', noVideo: 'No video of the diagnostic scope alone has been checked.', go: { id: RB, s: 'latarjet-open', note: 'Scope first' } },
        { title: 'Skin and approach', fig: 'shoulder-delee-latarjet-cuts', figPage: RB, tray: ['Retractors under the deltoid and pectoralis major'],
          text: 'Deltopectoral cut starting at the middle of the coracoid and running down just lateral to the axillary crease. Move the cephalic vein medially. Place retractors under the deltoid and pectoralis major.',
          op: 'A deltopectoral approach was made with the cephalic vein retracted medially.', video: 'jbjs-latarjet-woodmass', go: { id: RB, s: 'latarjet-open', note: 'Approach' } },
        { title: 'Take the coracoid', fig: 'shoulder-delee-latarjet-osteotomy', figPage: RB, tray: ['90° oscillating saw', 'Curved osteotome'],
          text: 'Release the pectoralis minor completely. Detach the coracoacromial ligament from the acromion and leave a 15 mm stump on the coracoid. Release the coracohumeral ligament at the coracoid. Lift the periosteum from the top, underside and medial side. Cut the base with a 90° oscillating saw and finish with a curved osteotome. Aim for a graft 20 to 25 mm long, and check the length on cross-sectional imaging first.',
          bail: 'Pulling too hard on the conjoint tendon causes neuropraxia.', op: 'The coracoid was osteotomised at its base, leaving a 15 mm stump, yielding a 20 to 25 mm graft.', video: 'jbjs-latarjet-woodmass', go: { id: RB, s: 'latarjet-open', note: 'Harvest' } },
        { title: 'Prepare the graft', noFig: 'The page has no figure for the open Latarjet steps.', tray: ['3.5 mm drill', 'Strong stitch'],
          text: 'Flatten the underside and partly decorticate it. Drill two 3.5 mm holes about 10 mm apart, with enough bone before and after each. Put a strong stitch at the bone-tendon junction for counter-traction. Avoid pulling hard on the conjoint tendon.',
          op: 'The graft was prepared with two 3.5 mm holes about 10 mm apart.', video: 'jbjs-latarjet-woodmass', go: { id: RB, s: 'latarjet-open', note: 'Graft preparation' } },
        { title: 'Open the subscapularis and capsule', fig: 'shoulder-delee-latarjet-subscap-split', figPage: RB, tray: ['Sponge to protect the structures below', '5.5 mm burr'],
          text: 'Split the subscapularis at its middle; do not cut it off. Clear the plane between subscapularis and capsule bluntly, and place a sponge to protect the structures below. Split the capsule along the same line and remove a small triangle of capsule at the graft site. Roughen the front of the glenoid neck with a 5.5 mm burr.',
          bail: 'Poor medial exposure spoils the screw line.', op: 'The subscapularis was split and the capsule opened; the glenoid neck was roughened.', video: 'jbjs-latarjet-woodmass', go: { id: RB, s: 'latarjet-open', note: 'Exposure' } },
        { title: 'Make the screw hole', fig: 'shoulder-delee-latarjet-neck-decorticated', figPage: RB, tray: ['Long 2.5 mm drill'],
          text: 'Drill the lower hole freehand with a long 2.5 mm drill, parallel to the glenoid surface, starting half way across the coracoid width with the coracoid flat on the glenoid face. Ease off the lateral retractor and push the medial retractor.',
          op: 'The lower screw hole was drilled parallel to the glenoid surface.', video: 'jbjs-latarjet-woodmass', go: { id: RB, s: 'latarjet-open', note: 'Screw hole' } },
        { title: 'Fix the graft', fig: 'shoulder-delee-latarjet-transfer', figPage: RB, tray: ['3.5 mm solid, fully threaded cortical screws'],
          text: 'Measure the screw length (hole depth plus graft thickness). Put in a 3.5 mm solid, fully threaded cortical screw in the lower hole first, as a lag screw, while the stitch pulls the graft. Turn the graft flat against the glenoid. Drill the upper hole parallel to the first and put in the second screw. Tighten both in turn. Check by eye and by finger that the graft is flush.',
          op: 'The coracoid graft was fixed flush to the glenoid with two screws ({fix}).', video: 'jbjs-latarjet-woodmass', go: { id: RB, s: 'latarjet-open', note: 'Fixation' } },
        { title: 'Close', fig: 'shoulder-delee-latarjet-closure', figPage: RB, tray: ['Immobiliser with abduction pillow'],
          text: 'Sew the capsule to the subscapularis on the lateral side with a figure-of-eight, with the arm at 30° of turn-out and some abduction and flexion. Then close the wound.',
          op: 'The capsule was sewn to the subscapularis and the wound closed in layers.', video: 'jbjs-latarjet-woodmass', go: { id: RB, s: 'latarjet-open', note: 'Closure and rehab' } }
      ] },
      { id: 'checks', title: 'Intra-op checks', sub: 'Graft flush, exposure, conjoint tendon', icon: 'CircleCheck', rows: [
        { id: RB, s: 'latarjet-open', note: 'Steps and pitfalls' }
      ], checks: [
        { t: 'Graft flush on the glenoid, checked by eye and by finger.', src: 'Remplissage and bone page, open Latarjet' },
        { t: 'Screws parallel to the glenoid surface; medial exposure good enough for the screw line.', src: 'Same page, pitfalls' },
        { t: 'No hard pull on the conjoint tendon.', src: 'Same page, pitfalls' },
        { t: 'Subscapularis split, not cut off.', src: 'Same page' }
      ] },
      { id: 'post', title: 'Post-op', sub: 'Immobiliser, early therapy, graft problems', icon: 'Heart', rows: [
        { id: RB, s: 'latarjet-open', note: 'Rehab in the note' },
        { id: RB, s: 'esske', note: 'Graft problems and results' },
        { id: RH, s: 'instab', note: 'Rehab after instability surgery' }
      ], risks: [
        { name: 'Neuropraxia', spot: 'Numbness or weakness after surgery.', prevent: 'Do not pull hard on the conjoint tendon.', fix: 'See the page.', go: { id: RB, s: 'latarjet-open', note: 'Pitfalls' } },
        { name: 'Graft problems', spot: 'Resorption, non-union or screw irritation.', prevent: 'Listed graft problems: infection transmission, resorption, non-union, screw irritation that may need removal.', fix: 'See the page.', go: { id: RB, s: 'esske', note: 'Graft problems' } }
      ] }
    ]
  }
];
