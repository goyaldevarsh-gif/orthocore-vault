/** Operation flows for joint replacement (data only). See opflow.ts for the rules. */
import type { OpFlow } from './opflow';

const TA = 'tka-approaches';
const TB = 'tka-bone-cuts-alignment';
const TR = 'tka-component-rotation';
const TG = 'tka-gap-balancing';
const TP = 'tka-patella-final-checks';
const TC = 'tkr-cementing-closure-guide';
const TT = 'tkr-troubleshooting-guide';
const TK = 'tkr-commandments';
const TI = 'tkr-indications-guide';
const OT = 'ot-setup-guide';
const TH = 'thr-approaches-guide';
const HC = 'thr-cup-guide';
const HS = 'thr-stem-guide';
const HO = 'thr-offset-length-guide';
const HB = 'thr-stability-guide';
const HT = 'thr-troubleshooting-guide';
const HK = 'thr-commandments';
const UK = 'adv-uka-guide';
const RTK = 'revision-tkr-guide';
const RTH = 'revision-thr-guide';
const HEMI = 'hemi-instruments-guide';

export const ARTHROPLASTY_FLOWS: OpFlow[] = [
  {
    id: 'tkr', title: 'Total knee replacement (TKR)', sub: 'Approach, cuts, rotation, gaps, patella, cement, closure', group: 'Arthroplasty', joint: 'knee', implant: 'total knee components', fixation: 'cemented',
    pages: [TA, TB, TR, TG, TP, TC, TK],
    aka: ['TKR', 'TKA', 'total knee', 'total knee arthroplasty', 'knee replacement', 'total knee replacement steps', 'tkr op note', 'knee replacement operation'],
    stages: [
      { id: 'select', title: 'Patient selection', sub: 'Right patient, right time, ready for surgery', icon: 'Users', rows: [
        { id: TI, s: 'right-patient', note: 'Is it the knee? Hip, spine, arteries, soft tissue' },
        { id: TI, s: 'when', note: 'When to operate' },
        { id: TI, s: 'never', note: 'When not to operate' },
        { id: TI, s: 'ready', note: 'Ready for surgery: risk factors' },
        { id: 'tkr-alternatives-guide', s: 'choose', note: 'Osteotomy, UKA or full knee' },
        { id: 'knee-osteoarthritis', s: 'grade', note: 'Grade the arthritis' }
      ] },
      { id: 'plan', title: 'Pre-op planning', sub: 'Examine, film, template, prepare the patient', icon: 'Stethoscope', rows: [
        { id: 'knee-examination-guide', note: 'Knee examination' },
        { id: 'knee-xray-guide', s: 'axis', note: 'Long film and the axis' },
        { id: TB, s: 'plan', note: 'Plan the valgus cut on the film' },
        { id: 'templating-guide', s: 'knee', note: 'Templating the knee' },
        { id: 'tkr-implant-designs-guide', note: 'CR, PS, UC or constrained' },
        { id: 'tka-deformity-correction', s: 'tight-side', note: 'Varus, valgus, flexion contracture' },
        { id: 'preop-evaluation-guide', s: 'decide', note: 'Is the patient ready?' },
        { id: 'arthroplasty-antibiotics-guide', s: 'drug', note: 'Antibiotic prophylaxis' },
        { k: 'chk', id: 'tkr-planning', note: 'Checklist: pre-operative TKR planning' }
      ] },
      { id: 'ot', title: 'OT preparation', sub: 'Mark, position, paint, drape, tray', icon: 'Wrench', rows: [
        { id: OT, s: 'mark', note: 'Mark the side and the incision' },
        { id: OT, s: 'tkr-position', note: 'Position the leg and foot support' },
        { id: OT, s: 'paint', note: 'Paint' },
        { id: OT, s: 'drape', note: 'Drape' },
        { id: TC, s: 'tourniquet', note: 'Tourniquet rules' },
        { id: 'tkr-instruments-guide', note: 'Instruments one by one' },
        { id: TK, s: 'before', note: 'Commandments: before' }
      ] },
      { id: 'steps', title: 'Surgical steps', sub: 'Ten steps, one picture each', icon: 'Scissors', rows: [
        { id: TA, s: 'parapatellar', note: 'Medial parapatellar approach' },
        { id: TB, s: 'cuts', note: 'All the cuts in order' },
        { id: TR, s: 'tray-order', note: 'Tibia: plan, cut, rotate, cement' },
        { id: TG, s: 'workflow', note: 'Gap balancing workflow' },
        { id: TP, s: 'before-close', note: 'Before you close' }
      ], steps: [
        { title: 'Mark, position and tourniquet', fig: 'scott-2-1-footrest', figPage: OT, tray: ['Tourniquet cuff high on the thigh, with smooth padding', 'Foot support at the fattest part of the calf'],
          text: 'Level table, patient on the back, both heels on the table. Cuff high on the thigh with smooth padding below it; no paint may run under it. Foot support at the fattest part of the calf, so the knee holds itself in deep flexion; test it straight, then fully bent. Antibiotic in at least 10 minutes before the cuff goes up. Lift the leg for 30 seconds, no tight rubber bandage, and inflate to 250 mmHg (up to 325 in high blood pressure or a big thigh).',
          bail: 'After 90 minutes, peroneal nerve palsy becomes more likely: use the tourniquet twice, about 5 minutes for exposure and about 15 minutes for cementing.', op: 'The side was confirmed and marked. The patient was positioned supine with a thigh tourniquet and a foot support. Antibiotic prophylaxis was given before inflation.',
          video: 'orthoinfo-tkr', go: { id: OT, s: 'tkr-position', note: 'Position' } },
        { title: 'Medial parapatellar approach', fig: 'campbell-7-35-medial-parapatellar', figPage: TA, tray: ['Bent retractor beside the lateral plateau'],
          text: 'Draw the incision with the knee bent, because the skin moves laterally by about 1 cm when the knee bends. Open the joint along the medial edge of the quadriceps tendon, around the patella, and down the medial edge of the patellar tendon for 3 to 4 cm. Mark both edges at the upper pole of the patella so that you can close it exactly. Lift the medial sleeve subperiosteally with the deep MCL; in a valgus knee do much less. Straighten the knee, cut the lateral patellofemoral plicae, evert or slide the patella, then bend and clear the ACL, the front of both menisci and the osteophytes. Bring the tibia forward.',
          bail: 'The patellar tendon insertion is the structure you cannot afford to lose. If it starts to peel, stop bending and extend the exposure (quadriceps snip or tibial tubercle osteotomy).', op: 'A medial parapatellar approach was used. The patella was displaced laterally and the tibia delivered forward.',
          video: 'jbjs-tka-cementless', go: { id: TA, s: 'parapatellar', note: 'Approach' } },
        { title: 'Distal femoral cut', fig: 'campbell-7-19-femoral-valgus-cut', figPage: TB, tray: ['Intramedullary femoral guide', 'Saw'],
          text: 'Open the femoral canal about 1 cm above the PCL origin and a few millimetres medial to the centre of the notch; make the hole wider than the rod. Cut the distal femur in 5 to 7 degrees of valgus. Campbell: remove the thickness of the component, plus 2 mm for a PCL-substituting design.',
          bail: 'Do not raise the joint line by more than 4 mm. In a flexion contracture, extra distal femur can be removed to help correct it.', op: 'The distal femoral cut was made in 5 to 7 degrees of valgus using an intramedullary guide.',
          video: 'jbjs-tka-cementless', go: { id: TB, s: 'cuts', note: 'Distal femur' } },
        { title: 'Proximal tibial cut', fig: 'scott-2-33-em-guide-medial', figPage: TR, tray: ['Extramedullary tibial guide', 'Stylus', 'Retractor between MCL and saw'],
          text: 'Check the long-leg film first: a bowed tibia means an extramedullary guide. Proximal end over the centre of the plateau in line with the medial third of the tubercle; distal end over the middle of the ankle, shifted medially. Cut at 90 degrees to the tibial mechanical axis, taking 8 to 10 mm from the good side or 2 mm or less from the worn side. Check the implant\u2019s technique guide for slope, because many inserts already contain 3 degrees. Protect the patellar tendon and collaterals, put a retractor between the MCL and the saw, and brace the saw against the tibia.',
          bail: 'Slope-cut trap: a large backward slope with the guide turned outward also tilts the cut into varus. If a cut of 2 mm from the worn side would take more than 12 to 13 mm from the good side, stop and fill the defect instead.', op: 'The proximal tibia was cut at 90 degrees to its mechanical axis with an extramedullary guide.',
          video: 'jbjs-tka-cementless', go: { id: TR, s: 'tibia-guide', note: 'Tibial guide' } },
        { title: 'Size and rotate the femur, finish the cuts', fig: 'insall-150-17-rotation-references', figPage: TR, tray: ['Femoral sizing guide', 'Laminar spreaders', 'Retractor protecting the MCL'],
          text: 'Draw the AP (Whiteside) line from the bottom of the trochlea to the top of the notch and mark both epicondyles. Pin the sizing guide: most sit on the posterior condyles and build in 3 degrees of external rotation. With the knee at 90 degrees and a spreader on each side, the block should be parallel to the tibial cut, parallel to the epicondylar axis and at 90 degrees to the AP line. Make the anterior cut without notching the cortex, the posterior cuts with a retractor protecting the MCL, then the chamfers.',
          pearl: 'Insall: never rotate the femur internally from the posterior condyles. With a tensioned gap, Scott finds that well over 90% of knees end at about 5 degrees of external rotation.', bail: 'Valgus knee trap: a small lateral condyle can make the posterior condylar line cut the femur in internal rotation; check against a second landmark.', op: 'The femur was sized and rotated to the epicondylar axis and Whiteside line, and the anterior, posterior and chamfer cuts were made.',
          video: 'jbjs-tka-cementless', go: { id: TR, s: 'steps', note: 'Femoral rotation steps' } },
        { title: 'Trial, balance the gaps', fig: 'insall-151-4-laminar-spreaders', figPage: TG, tray: ['Trial components', 'Spacer block'],
          text: 'Knee straight: it should reach full extension without force, with 1 to 2 mm of opening on each side. Bent to 90 degrees with the patella back in its groove, repeat the side test. Try to pull the tibial trial out (flexion loose) and watch whether the front of the tray lifts off at 80 to 100 degrees (PCL too tight). Release only the tight side, in small steps, testing after each.',
          pearl: 'Remove osteophytes before you judge a gap. Two equal rectangles: the same gap in extension and at 90 degrees.', bail: 'At the posterolateral corner the peroneal nerve is within 1.5 cm of your blade. Stop pie-crusting when the ligament gives; one more stab is not the answer.', op: 'Trial components were inserted and the flexion and extension gaps were balanced to equal rectangles.',
          noVideo: 'The free step-by-step video above covers the whole operation; no separate gap video is free.', go: { id: TG, s: 'test', note: 'Gap tests' } },
        { title: 'Tibial tray size and rotation', fig: 'insall-150-57-tibial-rotation', figPage: TR, tray: ['Tibial tray trials', 'Pin to fix the tray'],
          text: 'Expose the whole lateral plateau and take the size that covers without overhang. Centre the tray on the medial third of the tubercle. With the trials in and the patella in its groove, bring the knee to full extension and see where the tray settles; compare with the tubercle mark. Mark the position on the bone and fix the tray with a pin so it cannot spin, then punch or drill for the keel or stem.',
          bail: 'Common mistake: fitting the tray to the back edge of the tibia turns it inward. If you cannot see the whole lateral plateau, extend the exposure.', op: 'The tibial tray was sized to avoid overhang and its rotation set to the medial third of the tubercle.',
          noVideo: 'The free step-by-step video above covers the whole operation.', go: { id: TR, s: 'tray', note: 'Tray rotation' } },
        { title: 'Patella', fig: 'insall-150-60-patellar-resection-line', figPage: TP, tray: ['Caliper', 'Patellar clamp and saw guide'],
          text: 'Clear synovium from the back of the quadriceps tendon just above the patella. Measure with a caliper: original thickness minus button thickness is the bone to leave. Cut parallel to the anterior patella. The remnant should be even all round, with at least 12 mm of bone. Place the button medial, not central, and do not let it overhang; bevel the uncovered lateral rim. The patella should stay in the groove without a thumb through the whole movement.',
          pearl: 'Good tracking with the trials but bad tracking after cementing usually means a component has moved, most often the tray turning inward.', op: 'The patella was resurfaced with the button placed medially and tracking checked with no thumb pressure.',
          noVideo: 'The free step-by-step video above covers the whole operation.', go: { id: TP, s: 'cut', note: 'Patellar cut' } },
        { title: 'Cement the components', fig: 'insall-150-71-cement-quality', figPage: TC, tray: ['2 mm drill', 'Pulse lavage', 'Cement gun', 'New gloves'],
          text: 'Final check with the trials: gaps, tracking, tray rotation. Drill the hard bone 3 to 4 mm deep with a 2 mm drill, plug the femoral canal with bone from the cuts, pulse lavage, then dry. New gloves before anybody touches metal or cement. Cement the tibia, clear round the tray with the back edge first, then the femur with a thin film on the posterior condyles. Trial insert, straight leg, full extension and no side stress; bend once to 30 to 45 degrees to remove cement, then straight again until hard.',
          bail: 'Too much cement and the tray sits in varus. Look behind the condyles with a mirror or finger before the real insert.', op: 'The components were cemented ({fix}) with the knee held in full extension until the cement was hard.',
          video: 'jbjs-io-abx', go: { id: TC, s: 'cement', note: 'Cementing' } },
        { title: 'Close and gravity test', fig: 'scott-2-40-flexion-against-gravity', figPage: TC, tray: ['Interrupted strong sutures'],
          text: 'Cuff down, stop the bleeding (lateral genicular, middle genicular and behind the knee), then wash. Match the lines drawn at the upper pole. Close the capsule with interrupted strong sutures, knee straight. Bend past 90 degrees: no suture may break and the patella must stay central. Gravity test: lift the thigh, let the shin fall, write down the angle. Fat, then skin with the knee bent about 40 degrees. Before leaving: pulse, foot colour, dressing not tight.',
          pearl: 'A good closure takes ten minutes. A second operation for a leaking wound takes a year of worry.', op: 'The tourniquet was released and haemostasis secured. The arthrotomy was closed and flexion against gravity was recorded. The distal pulse and foot were checked.',
          noVideo: 'The free step-by-step video above covers the whole operation.', go: { id: TC, s: 'close', note: 'Closure' } }
      ] },
      { id: 'checks', title: 'Intra-op checks', sub: 'Before you close: behind, blood, move, count, foot', icon: 'CircleCheck', rows: [
        { id: TK, s: 'intraop', note: 'Commandments: before you close' },
        { id: TP, s: 'before-close', note: 'Patella and final checks' },
        { k: 'chk', id: 'tkr-theatre', note: 'Checklist: TKR in theatre' },
        { id: TT, s: 'gaps', note: 'When it goes wrong on the table' }
      ], checks: [
        { t: 'Looked behind: no cement, no loose bone behind the condyles.', src: 'TKR commandments' },
        { t: 'Cuff down and looked for blood: lateral genicular and back capsule.', src: 'TKR commandments' },
        { t: 'Full range with the real insert, then again after the capsule is closed.', src: 'TKR commandments' },
        { t: 'Counted swabs, pins, drill tips and trial pegs.', src: 'TKR commandments' },
        { t: 'Patella tracks with no thumb; femur and tray not rotated inward.', src: 'TKR commandments' },
        { t: 'Pulse and foot colour checked before the drapes come off.', src: 'TKR commandments' }
      ] },
      { id: 'post', title: 'Post-op', sub: 'Foot, wound, clot, rehab, follow-up', icon: 'Heart', rows: [
        { id: TK, s: 'after', note: 'Commandments: after' },
        { id: 'tkr-complications-guide', s: 'wound', note: 'Wound problems' },
        { id: 'arthroplasty-vte-guide', s: 'do', note: 'Clot prevention' },
        { id: 'arthroplasty-rehab-guide', s: 'knee', note: 'Rehab after TKR' },
        { id: 'tkr-postop-xray-guide', note: 'Read the post-op X-ray' },
        { k: 'chk', id: 'safe-discharge', note: 'Checklist: ready to go home' },
        { k: 'chk', id: 'knee-followup', note: 'Checklist: TKR follow-up' }
      ], risks: [
        { name: 'Foot drop (peroneal palsy)', spot: 'Weak ankle or toe extension, often after a valgus correction; can appear late.', prevent: 'Tourniquet under 90 minutes and careful valgus correction. Examine the foot in recovery and again over the next 24 to 48 hours.', fix: 'Bend the knee to 50 to 70 degrees and loosen the dressing at once; do not wait for the morning round. Peroneal palsy is 0.12% in 383,000 knees, older series up to 2%.', go: { id: 'tkr-complications-guide', s: 'nerve', note: 'Nerve' } },
        { name: 'Wound problem or infection', spot: 'Leaking wound, redness, drainage.', prevent: 'Good closure and haemostasis, antibiotic before the cuff.', fix: 'Assume deep infection until cultures say no; take deep samples before the antibiotic, and use the same set-up as the first operation.', go: { id: 'tkr-complications-guide', s: 'wound', note: 'Wound' } },
        { name: 'Clot', spot: 'Swollen calf, chest pain or breathlessness.', prevent: 'Without prevention a vein clot forms in about half of single knees.', fix: 'See the clot page.', go: { id: 'arthroplasty-vte-guide', s: 'do', note: 'Prevention' } },
        { name: 'Extensor mechanism or MCL injury on the table', spot: 'Tendon peeling off the tubercle or a torn MCL.', prevent: 'Guard the patellar tendon; put a retractor between the MCL and the saw.', fix: 'Partly off: stitch to the inner sleeve. Completely off: anchors or staple in the tubercle plus the inner sleeve. MCL: repair with a locking stitch and a hinged brace for 6 weeks.', go: { id: TT, s: 'tendon', note: 'Tendon' } }
      ] }
    ]
  }
  ,{
    id: 'thr', title: 'Total hip replacement (THR)', sub: 'Position, approach, measure, cup, stem, test, repair', group: 'Arthroplasty', joint: 'hip', implant: 'total hip components', fixation: 'cementless',
    pages: [TH, HC, HS, HO, HB, HK],
    aka: ['THR', 'THA', 'total hip', 'total hip arthroplasty', 'hip replacement', 'total hip replacement steps', 'thr op note', 'posterior approach hip replacement'],
    stages: [
      { id: 'select', title: 'Patient selection', sub: 'Operate for pain, with proof', icon: 'Users', rows: [
        { id: 'thr-indications-guide', s: 'who', note: 'Who benefits' },
        { id: 'thr-indications-guide', s: 'wait', note: 'When to wait' },
        { id: 'thr-indications-guide', s: 'young', note: 'The young hip' },
        { id: 'hip-osteoarthritis-tha', s: 'diagnose', note: 'Confirm the diagnosis' },
        { id: 'thr-fixation-guide', s: 'compare', note: 'Cemented or cementless' },
        { id: 'thr-bearings-guide', s: 'pairs', note: 'Bearing pairs' },
        { id: 'thr-special-hips-guide', note: 'Special hips: DDH, protrusio, fused, failed' }
      ] },
      { id: 'plan', title: 'Pre-op planning', sub: 'Examine, film, template, four numbers', icon: 'Stethoscope', rows: [
        { id: 'hip-examination-guide', note: 'Hip examination' },
        { id: 'hip-xray-guide', note: 'Hip X-ray' },
        { id: 'templating-guide', s: 'hip', note: 'Templating the hip' },
        { id: 'thr-spinopelvic-guide', note: 'Hip and spine: a moving pelvis' },
        { id: 'preop-evaluation-guide', s: 'decide', note: 'Is the patient ready?' },
        { id: 'arthroplasty-antibiotics-guide', s: 'drug', note: 'Antibiotic prophylaxis' },
        { k: 'chk', id: 'thr-planning', note: 'Checklist: pre-operative THR planning' }
      ] },
      { id: 'ot', title: 'OT preparation', sub: 'Mark, lock the pelvis, paint, drape, tray', icon: 'Wrench', rows: [
        { id: OT, s: 'mark', note: 'Mark the side' },
        { id: OT, s: 'thr-position', note: 'Lateral position and locking the pelvis' },
        { id: OT, s: 'paint', note: 'Paint' },
        { id: OT, s: 'retractors', note: 'Retractors' },
        { id: 'thr-instruments-guide', note: 'Instruments one by one' },
        { id: HK, s: 'before', note: 'Commandments: before' }
      ] },
      { id: 'steps', title: 'Surgical steps', sub: 'Ten steps, one picture each (posterior approach)', icon: 'Scissors', rows: [
        { id: TH, s: 'posterior', note: 'Posterior approach' },
        { id: TH, s: 'lateral', note: 'Direct lateral: the other common door' },
        { id: TH, s: 'anterior', note: 'Anterior approach: the third door' },
        { id: HC, s: 'ream', note: 'Reaming' },
        { id: HS, s: 'canal', note: 'Canal preparation' }
      ], steps: [
        { title: 'Lock the pelvis in the lateral position', fig: 'kurmis-2023-lateral-supports', figPage: OT, tray: ['Supports on the sacrum and pubis', 'Pad under the lower chest wall near the armpit'],
          text: 'Turn the patient onto the good side together: one person at the head, one at the pelvis, one at the legs. Stack the pelvis so that both anterior superior iliac spines (ASIS) are in one vertical line. Lock it anterior and posterior: back on the sacrum, front on the pubis or ASIS. Pad the lower knee and ankle and support the upper arm. Put knees and heels together and look at the leg lengths: remember zero.',
          bail: 'In 104 hips the pelvis rolled by 9.5 degrees on average, forward in 96%. Never trust the guide alone; look at the transverse ligament.', op: 'The patient was positioned in the lateral position with the pelvis locked and the ASIS in a vertical line.',
          noVideo: 'The free videos show the direct superior and anterior approaches; none shows this position alone.', go: { id: OT, s: 'thr-position', note: 'Position' } },
        { title: 'Posterior approach', fig: 'camp-hip-3-43-posterior-exposure', figPage: TH, tray: ['Bone hook under the neck'],
          text: 'Skin 10 to 15 cm, curved, centred on the posterior trochanter. Open the fascia lata, split the maximus with fingers. Find the sciatic nerve with a finger on the rotators, and do not dissect it. Bend the knee, turn the hip inward. Tag and cut the piriformis and obturator internus close to the bone, with stay sutures first, and lay the stumps back over the nerve. Leave the quadratus if you can. Open the capsule as a flap and keep it for the repair.',
          bail: 'Nerve injury after a first hip replacement for arthritis is about 0.5%; in dysplasia 2.3%, in revision 3.5%.', op: 'A posterior approach was made. The short external rotators were tagged and divided and the capsule opened as a flap.',
          video: 'jbjs-direct-superior', go: { id: TH, s: 'posterior', note: 'Posterior approach' } },
        { title: 'Measure length and offset before you dislocate', fig: 'camp-hip-3-110-ranawat-pin', figPage: HO, tray: ['Pin in the pelvis', 'Leg-length device'],
          text: 'Feel both knees and heels in the final position and remember the difference. Ranawat: put a pin below the socket in the groove at its lower edge; others put it in the ilium above. Mark the trochanter with cautery or a stitch straight below the pin. Write down the distance, the offset and the position of the leg.',
          pearl: 'Plan plus measurement is the best pair. Tape measurement on the ward is rough.', op: 'Leg length and offset were measured from a pelvic pin to a trochanteric mark before dislocation.',
          noVideo: 'The free videos do not show this step in detail.', go: { id: HO, s: 'measure', note: 'Measure' } },
        { title: 'Dislocate and cut the neck', fig: 'hopp-8-50', figPage: TH, tray: ['Bone hook', 'Saw', 'Corkscrew for the head'],
          text: 'Bend, adduct and gently turn the hip inward with a bone hook under the neck: the rotators stretch and the line of the cut moves away from the nerve. Cut the neck at the planned height, measured from the top of the lesser trochanter.',
          bail: 'Never force a dislocation. Release more capsule, take off the rim osteophytes (especially posteriorly), or cut the neck in place in two cuts and take the head out with a corkscrew or in pieces.', op: 'The hip was dislocated and the femoral neck was cut at the planned level above the lesser trochanter.',
          noVideo: 'The free videos do not show this step in detail.', go: { id: HT, s: 'dislocate', note: 'If it will not dislocate' } },
        { title: 'Expose the acetabulum', fig: 'camp-hip-3-80-deepening', figPage: HC, tray: ['Anterior acetabular retractor', 'Second retractor under the transverse ligament', 'Curved osteotome and gouge'],
          text: 'Bring the femur forward and hold it there with an anterior retractor on the rim, between bone and psoas. Second retractor under the transverse ligament, third posteriorly over a sponge on the posterior wall. Cut the labrum off with the knife inside the socket. Take the rim osteophytes that hide the true rim and clean the fat out of the notch.',
          bail: 'No floor? An osteophyte is covering it: remove it with a curved osteotome and gouge. Keep the transverse ligament: you will need it as a guide.', op: 'The acetabulum was exposed, the labrum and rim osteophytes removed and the cotyloid notch cleared.',
          video: 'jbjs-direct-superior', go: { id: HC, s: 'see', note: 'Seeing the socket' } },
        { title: 'Ream the acetabulum', fig: 'camp-hip-3-45-reaming', figPage: HC, tray: ['Acetabular reamers, graded'],
          text: 'First reamer inward to the true floor, then ream in the direction of the cup. Go in as far as the floor of the notch, not beyond, and go up by 1 to 2 mm. Wash and look after each reamer. Stop at bleeding bone.',
          op: 'The acetabulum was reamed progressively to bleeding bone at the floor.', video: 'jbjs-direct-superior', go: { id: HC, s: 'ream', note: 'Reaming' } },
        { title: 'Seat the cup at the right angle', fig: 'camp-hip-3-47-cup-position', figPage: HC, tray: ['Cup impactor', 'Screws and drill for posterosuperior placement', 'Liner'],
          text: 'Target: 40 to 45 degrees of inclination and 10 to 20 degrees of anteversion, with the face of the cup parallel to the transverse ligament and just inside it. Check both ASIS are still in one vertical line. Choose a cup 1 to 2 mm bigger than the last reamer. Hit in line and listen: the sound changes when it is down. Push and turn the handle: cup and pelvis must move as one. Screws posterosuperior only; the liner dry, clean and seated all around.',
          bail: 'Cup and stem together should give about 35 degrees of combined version (25 to 50 accepted). A stiff or fused lower spine changes the target.', op: 'A cementless cup ({graft}) was impacted at about 40 to 45 degrees of inclination and 10 to 20 degrees of anteversion ({fix}).',
          video: 'jbjs-direct-superior', go: { id: HC, s: 'angle', note: 'Cup angles' } },
        { title: 'Prepare the femur and broach', fig: 'camp-hip-3-53-broaching', figPage: HS, tray: ['Broad flat elevator under the femur', 'Box chisel', 'Canal finder', 'Broaches'],
          text: 'Posterior approach: hip bent, turned in, adducted, shin vertical, broad flat elevator under the femur. Box chisel at the posterior and lateral part of the neck, canal finder by hand with the tip toward the medial femoral condyle, and work into the trochanter. Ream only if your stem needs it. Broach begins two sizes small: push the handle outward and turn the medial side toward the floor for 5 to 15 degrees of anteversion. Go up one size at a time with even blows; it should move a little with each blow.',
          pearl: 'Listen with the whole team: the pitch rises as the stem gets tight. If it falls suddenly, everybody should say stop.', bail: 'A crack in the femur: leave the broach or stem in, expose to the lower end, and use a longer stem that holds below the crack with cables.', op: 'The femoral canal was prepared and broached to the planned size in 5 to 15 degrees of anteversion.',
          video: 'jbjs-cement-stem', go: { id: HS, s: 'canal', note: 'Canal preparation' } },
        { title: 'Trial, length, offset and stability', fig: 'camp-hip-3-56-trial', figPage: HO, tray: ['Trial neck and head', 'Leg-length device'],
          text: 'Trial neck and head on the broach; change them as often as you like. Reduce and measure again against the pin mark and the plan. Test three ways: straight and out, bent 90 and in, position of sleep. Watch how it comes out, not only whether. Then the Ranawat sign: hip straight, turn the leg in by 45 degrees and use the shin as the pointer.',
          pearl: 'High-offset stem: order it before the operation in every patient with a varus neck.', bail: 'Leg only feels long? Stretch first: a tilt from tight soft tissue usually answers to stretching. Too long with nerve signs is urgent.', op: 'Trial reduction: length and offset were restored and the hip was stable in the three test positions.',
          noVideo: 'The free videos do not show this step in detail.', go: { id: HB, s: 'tests', note: 'Stability tests' } },
        { title: 'Final components, reduce, repair, check the nerve', fig: 'camp-hip-3-111', figPage: TH, tray: ['Final stem, head and liner', 'Strong sutures through trochanteric holes'],
          text: 'Implant the final stem and head and reduce. Repair what you opened, to bone: posterior, the capsule and rotators through holes in the trochanter. Before the patient leaves you, check the nerve: toes up, toes down, feeling on the foot, and write it down.',
          pearl: 'Dictate the operation note with the numbers: cup angle, stem version, length, offset, three tests. In five years someone will thank you.', op: 'The final components were implanted ({fix}). The capsule and short rotators were repaired to bone and motor and sensory function of the foot was checked.',
          video: 'jbjs-direct-superior', go: { id: HK, s: 'after', note: 'After' } }
      ] },
      { id: 'checks', title: 'Intra-op checks', sub: 'Cup, stem, length, stability, nerve', icon: 'CircleCheck', rows: [
        { id: HK, s: 'theatre', note: 'Commandments: in theatre' },
        { id: HB, s: 'tests', note: 'Stability tests' },
        { k: 'chk', id: 'thr-theatre', note: 'Checklist: THR in theatre' },
        { id: HT, s: 'crack', note: 'Cracks, perforation, cup problems' }
      ], checks: [
        { t: 'Length and offset measured against the pelvic pin mark and the plan.', src: 'THR commandments, offset page' },
        { t: 'Cup face parallel to the transverse ligament; screws posterosuperior only.', src: 'THR commandments, cup page' },
        { t: 'When the broach stopped, you stopped; looked once around the neck before the head went on.', src: 'THR commandments' },
        { t: 'Tested three ways and checked the sum with the Ranawat sign.', src: 'THR commandments, stability page' },
        { t: 'Capsule and rotators repaired to bone (posterior).', src: 'THR commandments' },
        { t: 'Nerve checked: toes up, toes down, feeling on the foot.', src: 'THR commandments' }
      ] },
      { id: 'post', title: 'Post-op', sub: 'Dislocation, nerve, length, follow-up', icon: 'Heart', rows: [
        { id: HK, s: 'after', note: 'Commandments: after' },
        { id: 'thr-complications-guide', s: 'calendar', note: 'Complications, early to late' },
        { id: 'instability-dislocation-guide', s: 'hip-now', note: 'A dislocated hip now' },
        { id: 'thr-postop-xray-guide', note: 'Read the post-op X-ray' },
        { id: 'arthroplasty-rehab-guide', s: 'hip', note: 'Rehab after THR' },
        { k: 'chk', id: 'hip-followup', note: 'Checklist: THR follow-up' },
        { k: 'chk', id: 'safe-discharge', note: 'Checklist: ready to go home' }
      ], risks: [
        { name: 'Dislocation', spot: 'Severe pain, a short leg and a turned foot on the ward.', prevent: 'Test three ways before closing, repair the capsule and rotators, and ask about a fused spine in every THR clinic (twice as many early dislocations). Dual mobility is a good plan for high risk.', fix: 'This is a dislocation until the film says no.', go: { id: 'instability-dislocation-guide', s: 'hip-now', note: 'Hip dislocated' } },
        { name: 'Nerve palsy', spot: 'Foot drop or numbness after surgery.', prevent: 'Do not dissect the sciatic nerve; check the foot before the patient leaves you.', fix: 'Open tight bandages, put the hip straight and the knee bent, look for a removable cause (haematoma, leg too long, screw, cable), ankle splint and physio the same day.', go: { id: 'thr-complications-guide', s: 'nerve', note: 'Nerve' } },
        { name: 'Leg length difference', spot: 'Leg feels long or short.', prevent: 'Measure before dislocation and against the plan.', fix: 'Leg only feels long: stretch first. Too long with nerve signs is urgent.', go: { id: 'thr-complications-guide', s: 'length', note: 'Length' } },
        { name: 'Bleeding after a week', spot: 'A large bleed about a week after surgery.', prevent: 'Careful haemostasis.', fix: 'Not normal: think of a false aneurysm or a muscle that rubs on the cup.', go: { id: 'thr-complications-guide', s: 'blood', note: 'Blood' } }
      ] }
    ]
  }
  ,{
    id: 'uka', title: 'Unicompartmental knee replacement (UKA)', sub: 'Plan on the film, two tibial cuts, balance two small gaps', group: 'Arthroplasty', joint: 'knee', implant: 'fixed-bearing unicompartmental components', fixation: 'cemented',
    pages: [UK, 'tkr-alternatives-guide'],
    aka: ['UKA', 'UKR', 'half knee', 'partial knee', 'unicompartmental', 'unicondylar', 'Oxford knee', 'medial UKA', 'uka op note'],
    stages: [
      { id: 'select', title: 'Patient selection', sub: 'Who fits, old rules and new', icon: 'Users', rows: [
        { id: UK, s: 'who', note: 'Who fits? Old rules, new rules' },
        { id: 'tkr-alternatives-guide', s: 'uka', note: 'UKA versus osteotomy versus TKR' },
        { id: UK, s: 'results', note: 'Half or full: the numbers' }
      ] },
      { id: 'plan', title: 'Pre-op planning', sub: 'Stress films and the film plan', icon: 'Stethoscope', rows: [
        { id: 'knee-examination-guide', note: 'Knee examination' },
        { id: 'knee-xray-guide', s: 'axis', note: 'Long film and the axis' },
        { id: 'preop-evaluation-guide', s: 'decide', note: 'Is the patient ready?' },
        { id: UK, s: 'steps', note: 'Step 1: plan on the film' }
      ] },
      { id: 'ot', title: 'OT preparation', sub: 'Position, tourniquet, tray', icon: 'Wrench', rows: [
        { id: OT, s: 'tkr-position', note: 'Position the leg' },
        { id: TC, s: 'tourniquet', note: 'Tourniquet rules' },
        { id: 'tkr-instruments-guide', note: 'Instruments one by one' }
      ], gaps: ['The page gives the steps for a fixed onlay tibia; a mobile bearing has its own instruments and exact gap rules, which are not in the sources opened.'] },
      { id: 'steps', title: 'Surgical steps', sub: 'Eight steps', icon: 'Scissors', rows: [
        { id: UK, s: 'steps', note: 'The step-by-step text' },
        { id: UK, s: 'gaps', note: 'Balance two small gaps' }
      ], steps: [
        { title: 'Plan on the film', fig: 'scott-17-9-wear', figPage: UK, tray: ['Long film and stress views'],
          text: 'Draw a line 8 to 10 mm below the lateral joint line, square to the tibia. Your medial cut is never lower than this; usually it takes 0 to 2 mm at the medial edge. Check the wear: the worn bowl should be anteromedial.',
          bail: 'Wear in the posterior plateau: do not go on.', op: 'The tibial cut level was planned on the long film.', video: 'jbjs-uka', go: { id: UK, s: 'who', note: 'Who fits' } },
        { title: 'Expose and protect the medial ligament', noFig: 'The page has no figure for this step.', tray: ['Curved osteotome', 'Retractor'],
          text: 'Skin incision 10 to 12 cm with the knee at 30 to 40 degrees. Move the patella aside; do not turn it over. Feel the patella and look at the lateral side. Protect the medial ligament with a curved osteotome between ligament and plateau, then a retractor.',
          op: 'A mini-medial parapatellar approach was made, the patella retracted and the MCL protected.', video: 'jbjs-uka', go: { id: UK, s: 'steps', note: 'Exposure' } },
        { title: 'Remove osteophytes and mark the wear track', fig: 'scott-16-8-osteophytes', figPage: UK, tray: ['Pen or diathermy'],
          text: 'Take off the osteophytes from the femur, tibia and the notch. Osteophytes lift the medial ligament like a tent; after removal the leg corrects. Mark the wear track with pen or diathermy on both bones.',
          op: 'Osteophytes were removed and the wear track marked on both bones.', video: 'jbjs-uka', go: { id: UK, s: 'steps', note: 'Osteophytes' } },
        { title: 'Tibial cuts: flat, then upright', fig: 'scott-17-6-pinhole', figPage: UK, tray: ['Tibial cutting guide', 'One pin near the middle', 'Reciprocating saw'],
          text: 'Flat tibial cut square to the tibia, slope 3 to 5 degrees, with one pin near the middle. Upright cut with a reciprocating saw half way up the medial spine, parallel to the wear track.',
          bail: 'A pin hole near the medial edge can let the plateau break through it: keep the pin near the middle.', op: 'The tibia was cut with a flat horizontal cut (3 to 5 degrees of slope) and an upright cut parallel to the wear track.', video: 'jbjs-uka', go: { id: UK, s: 'fail', note: 'Why it fails' } },
        { title: 'Remove the piece and test the gap', fig: 'scott-17-10-trial', figPage: UK, tray: ['Clamp', 'Thinnest trial'],
          text: 'Take the piece out with the knee straight, holding it with a clamp in bending, then extending. Test the gaps: the thinnest trial, straight, gives 2 to 5 degrees of valgus and 1 to 2 mm of spring. The same trial at 90 degrees slides in easily.',
          bail: 'Relax the medial retractor before you test in bending. It pulls the ligament and makes the gap feel tight.', op: 'The resected tibial piece was removed and the flexion and extension gaps were tested with the thinnest trial.', video: 'jbjs-uka', go: { id: UK, s: 'gaps', note: 'Balance two small gaps' } },
        { title: 'Femoral preparation', fig: 'scott-17-15-internal-rotation', figPage: UK, tray: ['Femoral sizing guide'],
          text: 'Take as much bone from the femur as the metal. Use the largest size that does not stick out anteriorly. Place it a little outward and turned slightly outward; check the match with the knee straight.',
          bail: 'A femur turned inward has its anterior edge riding on the rim of the plastic.', op: 'The femur was prepared with the largest component that does not overhang anteriorly, placed slightly lateral.', video: 'jbjs-uka', go: { id: UK, s: 'steps', note: 'Femur' } },
        { title: 'Cement and check', fig: 'kim-uka-3-views', figPage: UK, tray: ['Cement gun'],
          text: 'Cement the components with the knee held still until hard. Check the result: keep the tibial component within 3 degrees of the old line on the AP view and 2 degrees on the lateral view.',
          op: 'The components were cemented ({fix}) and alignment checked against the planned line.', video: 'jbjs-uka', go: { id: UK, s: 'steps', note: 'Check' } }
      ] },
      { id: 'checks', title: 'Intra-op checks', sub: 'Gaps, rotation, retractor, tibial bone', icon: 'CircleCheck', rows: [
        { id: UK, s: 'gaps', note: 'Balance two small gaps' },
        { id: UK, s: 'fail', note: 'Why it fails' }
      ], checks: [
        { t: 'Tibial cut planned no lower than 8 to 10 mm below the lateral joint line.', src: 'UKA page' },
        { t: 'Gap in extension: 2 to 5 degrees valgus, 1 to 2 mm spring; at 90 degrees the trial slides in easily.', src: 'UKA page' },
        { t: 'Medial retractor relaxed before you test in bending.', src: 'UKA page' },
        { t: 'Femur not internally rotated; tibial component within 3 degrees (AP) and 2 degrees (lateral) of the line.', src: 'UKA page' }
      ] },
      { id: 'post', title: 'Post-op', sub: 'Counselling, failure, conversion', icon: 'Heart', rows: [
        { id: UK, s: 'fail', note: 'Why it fails and what next' },
        { id: UK, s: 'results', note: 'Numbers' },
        { id: 'arthroplasty-rehab-guide', s: 'knee', note: 'Rehab after knee replacement' },
        { id: 'knee-implant-failure-guide', note: 'Knee implant failure' }
      ], risks: [
        { name: 'Plateau fracture through a pin hole', spot: 'Pain after a minor event, fracture line from a medial pin hole.', prevent: 'One pin near the middle, not near the medial edge.', fix: 'See the page.', go: { id: UK, s: 'fail', note: 'Failure' } },
        { name: 'Component sinks or bearing problem', spot: 'Pain, loosening, insert out of place.', prevent: 'In a heavy patient a narrow femoral component can sink into the bone; equal gaps and an intact MCL keep a mobile insert in place.', fix: 'Next step after a failed UKA is easier than after a TKR, but tell the patient before surgery that a UKA is a real operation for years.', go: { id: UK, s: 'fail', note: 'Failure' } }
      ] }
    ]
  }
  ,{
    id: 'revision-tkr', title: 'Revision TKR', sub: 'Know why it failed, get in safely, out gently, build floor, bend, straight', group: 'Arthroplasty', joint: 'knee', implant: 'revision knee components with stems', fixation: '',
    pages: [RTK, 'revision-classifications-guide', 'revision-bone-loss-fillers-guide', 'knee-implant-failure-guide'],
    aka: ['revision TKR', 'revision TKA', 'revision knee', 'redo knee replacement', 'cones and sleeves', 'revision knee steps', 'revision op note', 'stem extension'],
    stages: [
      { id: 'select', title: 'Patient selection', sub: 'No reason, no revision', icon: 'Users', rows: [
        { id: RTK, s: 'plan', note: 'Why did it fail? Reason and aim' },
        { id: 'painful-arthroplasty-guide', s: 'story', note: 'The painful replacement: the story' },
        { id: 'painful-arthroplasty-guide', s: 'infection', note: 'Infection first' },
        { id: 'knee-implant-failure-guide', s: 'revise', note: 'When to revise' },
        { id: 'pji-diagnosis-guide', note: 'Rule out infection' }
      ] },
      { id: 'plan', title: 'Pre-op planning', sub: 'Classify the bone, order the kit', icon: 'Stethoscope', rows: [
        { id: 'revision-classifications-guide', s: 'aori', note: 'AORI: classify the bone loss' },
        { id: 'revision-bone-loss-fillers-guide', s: 'knee', note: 'Fillers: cement, graft, augment, cone, sleeve' },
        { id: RTK, s: 'plan', note: 'Order list: must be in the room' },
        { k: 'chk', id: 'revision-tkr-planning', note: 'Checklist: revision TKR planning' },
        { k: 'chk', id: 'pji-workup', note: 'Checklist: suspected periprosthetic infection' },
        { k: 'chk', id: 'painful-arthroplasty', note: 'Checklist: painful knee or hip replacement' }
      ] },
      { id: 'ot', title: 'OT preparation', sub: 'Position, tourniquet, the maker\u2019s tools', icon: 'Wrench', rows: [
        { id: OT, s: 'tkr-position', note: 'Position the leg' },
        { id: TC, s: 'tourniquet', note: 'Tourniquet rules' },
        { id: RTK, s: 'plan', note: 'Extractors, osteotomes, blocks, stems, cones, antibiotic cement' },
        { id: 'tkr-instruments-guide', note: 'Instruments one by one' }
      ] },
      { id: 'steps', title: 'Surgical steps', sub: 'Eight steps, one picture each', icon: 'Scissors', rows: [
        { id: RTK, s: 'open', note: 'Get in safely' },
        { id: RTK, s: 'out', note: 'Take it out' },
        { id: RTK, s: 'build', note: 'Build it: three steps' },
        { id: RTK, s: 'fix', note: 'Fix it, and how much constraint' }
      ], steps: [
        { title: 'Get in safely: the exposure ladder', fig: 'rev-2-1', figPage: RTK, tray: ['Smooth pin in the tubercle', 'Retractors'],
          text: 'Use the most lateral useful scar. Clean both gutters and the pouch first: scar there holds the knee tight, and freeing it gives bend before any big step. Take the insert out early. Slide the patella, do not flip it. Go up the ladder one step at a time and stop when the tibia comes forward easily: quadriceps snip (45 degrees up and lateral through the tendon) first, V-Y if very stiff, tubercle osteotomy (a long piece over 6 cm, 1 cm thick, with a lateral hinge) for a low patella or a long cemented stem.',
          bail: 'Tight patellar tendon while opening: stop and release more. A torn tendon is the worst thing that can happen; there is no good repair.', op: 'The previous scar was used. Scar was cleared from the gutters and pouch, the insert removed and exposure achieved by quadriceps snip.',
          video: 'jbjs-tto', go: { id: RTK, s: 'open', note: 'The exposure ladder' } },
        { title: 'Take the femoral component out', fig: 'insall-171-5', figPage: RTK, tray: ['Maker\u2019s extractor', 'Thin osteotomes', 'Small saw'],
          text: 'Insert out with its own tool or a Hohmann. Femur: cut between metal and cement, not between cement and bone: front, chamfers, end, back. Then tap straight along the axis with the extractor.',
          bail: 'Side blows break a condyle. If the stem does not move, window the femur anteriorly; do not hammer more.', op: 'The femoral component was removed by cutting the implant-cement interface with osteomes.',
          noVideo: 'The free videos cover exposure and bone loss; the removal video is login only.', go: { id: RTK, s: 'out', note: 'Taking it out' } },
        { title: 'Take the tibial component out', fig: 'insall-171-7', figPage: RTK, tray: ['Small saw flat below the tray', 'Osteotomes stacked one on another', 'Extractor'],
          text: 'Sublux the tibia forward and see all around. Saw medially, then behind the keel, lateral side last; the posterolateral corner is the dangerous and stubborn one. Lift by stacking osteotomes one on another, or use the extractor.',
          bail: 'Watch the saw tip: it must not dive into bone. Stem that does not move: tubercle osteotomy on the tibia.', op: 'The tibial component was removed after sawing around the keel.',
          noVideo: 'The free videos cover exposure and bone loss; the removal video is login only.', go: { id: RTK, s: 'out', note: 'Tibia' } },
        { title: 'Remove the cement and deal with the patella', fig: 'rev-2-4', figPage: RTK, tray: ['Small osteotomes for cement'],
          text: 'Remove cement in small pieces under vision; big pieces pull bone. Look at the back of the parts: how much bone is on them? The patella: if firm and fine, it stays; otherwise saw below the button and burr the pegs. Do not lever on it.',
          pearl: 'Time spent on removal is bone saved. Cut the interface all around, then tap. If it needs a hard blow, it is not cut yet.', op: 'Cement was removed in small pieces. The patellar component was retained.',
          noVideo: 'The free videos cover exposure and bone loss.', go: { id: RTK, s: 'out', note: 'Cement and patella' } },
        { title: 'Build the tibia first', fig: 'rev-2-10', figPage: RTK, tray: ['Tibial blocks', 'Cone or sleeve system', 'Burr, reamer or broaches'],
          text: 'Tibia first: flat, 90 degrees to the shaft, near its old height. Use a small cut, a block, a cone or a stem. The tibia is in both gaps, so when it is flat you have a floor to measure from. Cone (cement-joined, prepared with burr or reamer) or sleeve (joined by a taper, prepared with broaches) to funnel defects. Two of three zones must hold: joint surface, metaphysis, shaft.',
          op: 'The tibial bone loss (AORI type ...) was reconstructed with a cone or sleeve.', video: 'jbjs-sleeve', go: { id: RTK, s: 'build', note: 'Build it' } },
        { title: 'Set the flexion gap', fig: 'insall-171-17', figPage: RTK, tray: ['Femoral trial with posterior blocks', 'Offset stem'],
          text: 'Flexion gap is usually too big because the posterior femur is lost. Size and rotate the femur from the old film, the other knee or the epicondyles, not from the bone that is left. A bigger femur with posterior blocks and an offset stem closes it. Thick plastic does not.',
          bail: 'Femur sized to the bone that is left: too small, loose in flexion.', op: 'The femoral size and rotation were set by the epicondyles and the flexion gap filled with posterior augments.',
          noVideo: 'No free video of gap building in revision.', go: { id: RTK, s: 'build', note: 'Flexion gap' } },
        { title: 'Set the extension gap and the joint line', fig: 'campbell-7-57', figPage: RTK, tray: ['Distal femoral blocks', 'Trial inserts'],
          text: 'Extension gap: bring the joint line back to its place with distal blocks, then choose the insert. Joint line: about 15 mm above the fibular head, 25 mm below the lateral epicondyle, 30 mm below the medial one (averages from one book; compare with the other knee). Loose in straight but fine in bend: distal femoral blocks. Loose in both: thicker insert or tibial blocks.',
          bail: 'More than 15 mm of plastic means the joint line is too high: the patella then rubs on the tibia. Build the femur down instead.', op: 'The joint line was restored with distal femoral augments and the extension gap balanced.',
          noVideo: 'No free video of gap building in revision.', go: { id: RTK, s: 'build', note: 'Extension gap' } },
        { title: 'Stems, constraint, patella and close', fig: 'rev-2-13', figPage: RTK, tray: ['Cemented or press-fit stems', 'Offset adaptor'],
          text: 'Stem: cemented (soft bone, wide canal; holds at once, carries antibiotic) or press-fit (good shaft; easier to take out). Metaphysis plus stem, not the stem alone. Take the least constraint that is stable, because constraint goes to the bone as load. Patella: a firm, unworn button that tracks well stays; over 10 mm of bone remaining takes a new button; thin: leave it, graft it, or porous metal.',
          pearl: 'Before closing, ask: is the reason for the failure gone? If the answer is not clear, look again.', op: 'Stemmed revision components were implanted ({graft}, {fix}) with the least constraint that was stable.',
          noVideo: 'No free video of revision stem fixation.', go: { id: RTK, s: 'fix', note: 'Stems and constraint' } }
      ] },
      { id: 'checks', title: 'Intra-op checks', sub: 'Reason gone, two zones hold, gaps, joint line', icon: 'CircleCheck', rows: [
        { id: RTK, s: 'fix', note: 'Fix it, and how much constraint' },
        { id: RTK, s: 'build', note: 'Gaps and joint line' }
      ], checks: [
        { t: 'The reason for failure is gone (the pearl before closing).', src: 'Revision TKR page' },
        { t: 'Two of three zones hold: joint surface, metaphysis, shaft.', src: 'Revision TKR page (expert rule, no trial)' },
        { t: 'Joint line restored, plastic under 15 mm.', src: 'Revision TKR page' },
        { t: 'Least constraint that is stable.', src: 'Revision TKR page' },
        { t: 'Deep samples sent (see the checklist).', src: 'Revision TKR page' }
      ] },
      { id: 'post', title: 'Post-op', sub: 'Weight, rehab, failure again', icon: 'Heart', rows: [
        { id: RTK, s: 'fix', note: 'Weight bearing after a firm build' },
        { id: 'arthroplasty-rehab-guide', s: 'knee', note: 'Rehab after knee replacement' },
        { id: 'followup-surveillance-guide', note: 'Follow-up' },
        { id: 'painful-arthroplasty-guide', s: 'story', note: 'If pain comes back' }
      ], risks: [
        { name: 'Revised again', spot: 'Pain, loosening or instability again.', prevent: 'Find the reason first; about 1 in 5 knees that failed within a year are revised again by 5 years (NJR 2026), so send hard ones to a centre.', fix: 'See the page.', go: { id: RTK, s: 'plan', note: 'Why did it fail' } },
        { name: 'Extensor mechanism failure', spot: 'Lag or inability to straight-leg raise.', prevent: 'Go up the exposure ladder; slide the patella, do not flip it.', fix: 'See the extensor mechanism page.', go: { id: 'stiffness-extensor-guide', note: 'Extensor mechanism' } },
        { name: 'Infection', spot: 'Pain, swelling, discharge.', prevent: 'Aspirate before every revision; a 60-60-30 minute target from one team, because a long operation means more infection.', fix: 'Other road: DAIR, one or two stages.', go: { id: 'pji-diagnosis-guide', note: 'Diagnosis' } }
      ] }
    ]
  }
  ,{
    id: 'revision-thr', title: 'Revision THR', sub: 'Open with an osteotomy, out gently, rim above, tube below', group: 'Arthroplasty', joint: 'hip', implant: 'revision hip components', fixation: '',
    pages: [RTH, 'revision-classifications-guide', 'adv-cup-bone-loss-guide'],
    aka: ['revision THR', 'revision hip', 'redo hip replacement', 'ETO', 'extended trochanteric osteotomy', 'cup cage', 'impaction grafting', 'revision hip steps', 'revision op note'],
    stages: [
      { id: 'select', title: 'Patient selection', sub: 'Revise only pain you can explain', icon: 'Users', rows: [
        { id: RTH, s: 'decide', note: 'Revise or not?' },
        { id: 'painful-arthroplasty-guide', s: 'story', note: 'The painful replacement' },
        { id: 'hip-implant-failure-guide', s: 'reasons', note: 'Why hips fail' },
        { id: 'pji-diagnosis-guide', note: 'Rule out infection' }
      ] },
      { id: 'plan', title: 'Pre-op planning', sub: 'Classify cup and stem, order the kit', icon: 'Stethoscope', rows: [
        { id: 'revision-classifications-guide', s: 'cup', note: 'Cup: Paprosky' },
        { id: 'revision-classifications-guide', s: 'stem', note: 'Stem: Paprosky' },
        { id: 'adv-cup-bone-loss-guide', note: 'Cup with little bone left' },
        { id: 'templating-guide', s: 'hip', note: 'Templating' },
        { k: 'chk', id: 'revision-thr-planning', note: 'Checklist: revision THR planning' },
        { k: 'chk', id: 'pji-workup', note: 'Checklist: suspected periprosthetic infection' }
      ] },
      { id: 'ot', title: 'OT preparation', sub: 'Position, tray, samples', icon: 'Wrench', rows: [
        { id: OT, s: 'thr-position', note: 'Lateral position, lock the pelvis' },
        { id: RTH, s: 'out', note: 'Osteotomes, blades, extractors, hollow drill' },
        { id: 'thr-instruments-guide', note: 'Instruments one by one' }
      ] },
      { id: 'steps', title: 'Surgical steps', sub: 'Eight steps, one picture each', icon: 'Scissors', rows: [
        { id: RTH, s: 'open', note: 'Open, and the bone window' },
        { id: RTH, s: 'out', note: 'Take it out' },
        { id: RTH, s: 'cup', note: 'Rebuild the socket' },
        { id: RTH, s: 'stem', note: 'Rebuild the femur' }
      ], steps: [
        { title: 'Open and plan the bone window', fig: 'camp-hip-3-146', figPage: RTH, tray: ['Wire cables', 'Drill holes for the osteotomy', 'Saw', 'Wide osteotomes'],
          text: 'Use the old scar if you can. The posterior approach reaches everything and can run down the femur. When the stem or cement is firm, open the femur like a book with an extended trochanteric osteotomy. Measure from the tip of the trochanter to the plug or the end of the coating. Cable first, 2 cm below the planned end. Cut from behind along the linea aspera, one third of the round, with many small drill holes and then a saw. Crack it open with wide osteotomes from back to front, all together. Keep the muscles on and turn the lid forward.',
          bail: 'A lid without muscle is a dead piece of bone. One osteotome alone breaks the lid.', op: 'A posterior approach through the old scar was used and an extended trochanteric osteotomy was made.',
          video: 'jbjs-eto', go: { id: RTH, s: 'open', note: 'Open' } },
        { title: 'Take the stem out', fig: 'camp-hip-3-151', figPage: RTH, tray: ['Extractor', 'Thin flexible osteotomes', 'Wire saw', 'Trephine or hollow drill'],
          text: 'What is inside decides the way out. Loose stem: clear the shoulder, extractor, straight pull. Polished cemented stem: tap out of the cement; good old cement may stay. Firm cementless with coating above: thin flexible osteotomes from the top. Coated all the way: osteotomy, wire saw, cut the stem, trephine. Broken stem: window or trephine.',
          pearl: 'Send 5 + 2 samples, always: some loose hips grow a bug. Cool the burr and the trephine, because heat kills the bone you want to save.', bail: 'Cement: three floors. Above the lesser trochanter, below it, then the plug. Drill in the middle of the plug under the C-arm with a sleeve, because the drill slides off cement and goes through the soft bone.', op: 'The femoral stem was removed and samples were sent for culture.',
          noVideo: 'The free ETO video covers the opening only.', go: { id: RTH, s: 'out', note: 'Taking it out' } },
        { title: 'Take the cup out', fig: 'camp-hip-3-165', figPage: RTH, tray: ['Curved blades, short then long', 'Curved osteotomes'],
          text: 'Cemented cup: curved osteotomes between plastic and cement, or ream it, then lever out gently. Firm porous cup: liner out, screws out, curved blades around it, short blade first, then long. Keep the liner in when you use the blades, because it is the centre of the tool: screws out first, then the liner back.',
          op: 'The acetabular component was removed with curved blades with minimal bone loss.', noVideo: 'The free videos do not show cup removal.', go: { id: RTH, s: 'out', note: 'Cup' } },
        { title: 'Rebuild the socket: holes and rim', fig: 'camp-hip-3-168', figPage: RTH, tray: ['Bone chips', 'Porous cup 1 to 2 mm larger', 'Screws'],
          text: 'Three jobs: bring the centre back down, touch as much living bone as possible, and hold firm on day one. Rim intact with holes: chips, a cup 1 to 2 mm bigger, and screws. Roof gone: a metal augment or a solid graft with a porous cup.',
          op: 'The acetabular defect was grafted with chips and a porous cup was implanted with screws ({graft}).', noVideo: 'The free videos do not show cup reconstruction.', go: { id: RTH, s: 'cup', note: 'Rebuild the socket' } },
        { title: 'Rebuild the socket: little bone left', fig: 'camp-hip-3-176', figPage: RTH, tray: ['Highly porous cup', 'Augment', 'Cage', 'Cemented liner'],
          text: 'Little bone and weak columns: a highly porous cup with a cage over it. Pelvis in two pieces that can heal: plate behind plus a porous cup. If it cannot heal: stretch it apart with a big cup, a cup-cage or a triflange. Screws go through cage and cup together.',
          op: 'A cup-cage construct was used for the acetabular reconstruction ({fix}).', noVideo: 'The free videos do not show cup-cage surgery.', go: { id: 'adv-cup-bone-loss-guide', note: 'Cup with little bone left' } },
        { title: 'Rebuild the femur', fig: 'camp-hip-3-184', figPage: RTH, tray: ['Long fluted or modular stem', 'Impaction graft tools', 'Cement gun'],
          text: 'Find the first good tube below the damage and hold there. Then set length, offset and rotation. Fully coated long stem for Paprosky II and IIIA (thigh pain and thinning above are the watch-outs); tapered fluted modular for II, IIIA, IIIB; cement in old cement when the old mantle is firm (dry it and roughen it); impaction graft and cement for IIIB and IV in the young; proximal femoral replacement for IV in the elderly.',
          pearl: 'Second cement into a smooth canal holds badly (about a fifth of the first strength in the laboratory): either new cement into good old cement, or no cement.', op: 'The femur was reconstructed with a long revision stem ({graft}).',
          video: 'jbjs-impaction', go: { id: RTH, s: 'stem', note: 'Rebuild the femur' } },
        { title: 'Test, close the osteotomy', fig: 'rev-5-6', figPage: RTH, tray: ['2 to 3 cables'],
          text: 'Test in bend, twist and stretch. If it still jumps out: length, bigger head, dual mobility. A constrained liner is the last step. Close the osteotomy: new stem first, then 2 to 3 cables.',
          bail: 'If it still dislocates on the table: correct length, use a bigger head, or dual mobility before a constrained liner.', op: 'Stability was tested in flexion, rotation and extension. The osteotomy was closed with cables.',
          noVideo: 'The free ETO video shows the opening.', go: { id: 'instability-dislocation-guide', s: 'hip-fix', note: 'Fixing instability' } }
      ] },
      { id: 'checks', title: 'Intra-op checks', sub: 'Samples, two zones, stability, cables', icon: 'CircleCheck', rows: [
        { id: RTH, s: 'stem', note: 'Rebuild the femur: checks' },
        { id: 'thr-stability-guide', s: 'tests', note: 'Stability tests' }
      ], checks: [
        { t: '5 + 2 samples sent.', src: 'Revision THR page' },
        { t: 'Rim above and tube below both hold.', src: 'Revision THR page' },
        { t: 'Tested in bend, twist and stretch; length and offset set.', src: 'Revision THR page' },
        { t: 'Cable below the end of the osteotomy; lid closed after the new stem.', src: 'Revision THR page' }
      ] },
      { id: 'post', title: 'Post-op', sub: 'Tell the patient the truth', icon: 'Heart', rows: [
        { id: 'thr-complications-guide', s: 'calendar', note: 'Complications, early to late' },
        { id: 'instability-dislocation-guide', s: 'hip-now', note: 'Dislocated hip' },
        { id: 'arthroplasty-rehab-guide', s: 'hip', note: 'Rehab after THR' },
        { id: 'followup-surveillance-guide', note: 'Follow-up' }
      ], risks: [
        { name: 'Dislocation', spot: 'Severe pain, short leg.', prevent: 'Test in bend, twist and stretch; set length; bigger head or dual mobility; constrained liner last.', fix: 'See the instability page.', go: { id: 'instability-dislocation-guide', s: 'hip-fix', note: 'Fix instability' } },
        { name: 'Trochanteric problems', spot: 'Pain or weak abduction after an osteotomy.', prevent: 'Keep the muscles on the lid; cables below the end.', fix: 'Tender over the wires but healed on the film: an injection there gives the answer.', go: { id: 'thr-complications-guide', s: 'trochanter', note: 'Trochanter' } }
      ] }
    ]
  }
  ,{
    id: 'hemiarthroplasty', title: 'Hemiarthroplasty (half hip)', sub: 'Measure the head, keep the socket, cemented stem', group: 'Arthroplasty', joint: 'hip', implant: 'cemented hemiarthroplasty (bipolar)', fixation: 'cemented stem',
    pages: [HEMI, 'adv-neck-femur-guide', 'cementing-guide'],
    aka: ['hemiarthroplasty', 'hemi', 'half hip', 'bipolar', 'unipolar', 'Austin Moore', 'Thompson', 'neck of femur fracture', 'hip fracture replacement', 'hemi op note'],
    stages: [
      { id: 'select', title: 'Patient selection', sub: 'Fix, half hip or total hip', icon: 'Users', rows: [
        { id: 'adv-neck-femur-guide', s: 'decide', note: 'Decide: fix, half hip or THR' },
        { id: 'adv-neck-femur-guide', s: 'half', note: 'Half hip: steps and pearls' },
        { id: 'adv-neck-femur-guide', s: 'thr', note: 'When a THR is better' },
        { id: HEMI, s: 'which', note: 'Unipolar or bipolar' }
      ] },
      { id: 'plan', title: 'Pre-op planning', sub: 'Get the patient fit in hours, not days', icon: 'Stethoscope', rows: [
        { id: 'adv-neck-femur-guide', s: 'around', note: 'Around the operation: do not wait' },
        { id: 'preop-evaluation-guide', s: 'decide', note: 'Is the patient ready?' },
        { id: 'templating-guide', s: 'hip', note: 'Templating' },
        { id: 'arthroplasty-antibiotics-guide', s: 'drug', note: 'Antibiotic prophylaxis' }
      ] },
      { id: 'ot', title: 'OT preparation', sub: 'Position, tray, cement', icon: 'Wrench', rows: [
        { id: OT, s: 'thr-position', note: 'Lateral position' },
        { id: HEMI, s: 'trial', note: 'Set-up with the patient on the side' },
        { id: HEMI, s: 'cement-stem', note: 'Cement, restrictor, gun, centraliser' },
        { id: 'cementing-guide', note: 'Cementing: the complete guide' }
      ] },
      { id: 'steps', title: 'Surgical steps', sub: 'Eight steps', icon: 'Scissors', rows: [
        { id: 'adv-neck-femur-guide', s: 'half', note: 'The step-by-step text' },
        { id: HEMI, s: 'head-removal', note: 'Removing and measuring the head' },
        { id: HEMI, s: 'canal', note: 'Canal preparation' }
      ], steps: [
        { title: 'Position, approach, open the capsule', fig: 'instr-mcrae-17-11-hemi-setup', figPage: HEMI, tray: ['Lateral position with the hip uppermost'],
          text: 'Set up with the patient on the side. Use the approach you know (see the approaches page); if you use the posterior approach, use a large head and a full repair of the capsule.',
          op: 'The patient was placed in the lateral position. A posterior approach was made and the capsule opened.', video: 'jbjs-hemi', go: { id: TH, s: 'compare', note: 'Approaches compared' } },
        { title: 'Remove the head', fig: 'instr-mcrae-17-15-head-removal', figPage: HEMI, tray: ['Corkscrew head extractor', 'Spoon-shaped retractor'],
          text: 'The corkscrew screws into the head. A spoon-shaped retractor helps if the head is stuck. The screw gives a handle to twist and pull the head out of the socket after the neck cut and capsule release.',
          bail: 'If the head will not come, check the capsule cut first.', op: 'The femoral head was removed with a corkscrew after the neck cut.', noVideo: 'The free half-hip video is a whole-operation video.', go: { id: HEMI, s: 'head-removal', note: 'Head removal' } },
        { title: 'Measure the removed head', fig: 'instr-eo-127-108-measuring-gauge', figPage: HEMI, tray: ['Measuring gauge'],
          text: 'Try the removed head in the gauge holes. The hole it just passes through gives its size. The new head is the same size. If the head is between two sizes, choose the smaller.',
          bail: 'An oversized head may not seat.', op: 'The removed head was measured and the same size head chosen.', noVideo: 'The free half-hip video is a whole-operation video.', go: { id: HEMI, s: 'gauge', note: 'Measuring' } },
        { title: 'Look at the socket', noFig: 'The page has no figure for this step.', tray: ['Suction and irrigation'],
          text: 'Keep the labrum and the capsule and look at the cartilage. Bad cartilage: change to a THR now. Take all bone pieces out of the socket.',
          bail: 'Bad acetabular cartilage is the point at which a half hip becomes a total hip.', op: 'The acetabular cartilage was inspected and loose fragments removed.', noVideo: 'The free half-hip video is a whole-operation video.', go: { id: 'adv-neck-femur-guide', s: 'thr', note: 'When THR' } },
        { title: 'Cut the neck and prepare the canal', fig: 'instr-mcrae-17-16-canal-prep', figPage: HEMI, tray: ['Box chisel', 'T-handled reamer', 'Broaches of the planned stem'],
          text: 'Cut the neck as templated, from the hollow below the trochanter to the calcar. The chisel opens the canal behind and to the side of the neck cut, the T-handled reamer follows, and broaches shape the canal. Use stem-specific broaches with 10 to 15 degrees of anteversion, to a depth where the centre of the broach neck is level with the tip of the greater trochanter.',
          bail: 'Use the broaches of the stem you plan to implant.', op: 'The neck was cut at the templated level and the canal broached in 10 to 15 degrees of anteversion.', noVideo: 'The free half-hip video is a whole-operation video.', go: { id: HEMI, s: 'canal', note: 'Canal' } },
        { title: 'Trial (optional)', fig: 'instr-mcrae-17-10-hemi-radiographs', figPage: HEMI, tray: ['Trial head', 'Bone hook'],
          text: 'A trial reduction is optional because the large head is stable. When used, place the bone hook around the neck of the broach to dislocate the hip afterwards. Set length and offset on the trial.',
          op: 'Trial reduction confirmed length and stability.', noVideo: 'The free half-hip video is a whole-operation video.', go: { id: HEMI, s: 'trial', note: 'Trial' } },
        { title: 'Cement the stem', fig: 'instr-mcrae-17-17-cement-stem', figPage: HEMI, tray: ['Cement restrictor', 'Lavage and brush', 'Cement gun', 'Stem centraliser'],
          text: 'Lavage and brush the canal, dry it, vent it, then cement: tell the anaesthetist first. The restrictor goes 2 cm beyond the stem length. Inject cement from the bottom up (retrograde). Insert the stem without delay, with a centraliser, and do not change its anteversion.',
          pearl: 'Cemented stems are preferred in the hip fracture patient group.', op: 'The stem was cemented ({fix}) with a distal restrictor and centraliser.', video: 'jbjs-cement-stem', go: { id: HEMI, s: 'cement-stem', note: 'Cementing' } },
        { title: 'Reduce and repair', noFig: 'The page has no figure for this step.', tray: ['Strong sutures'],
          text: 'Reduce the hip and repair the capsule and the tendons.',
          op: 'The hip was reduced and the capsule and short rotators were repaired.', noVideo: 'The free half-hip video is a whole-operation video.', go: { id: 'adv-neck-femur-guide', s: 'half', note: 'Repair' } }
      ] },
      { id: 'checks', title: 'Intra-op checks', sub: 'Head size, cartilage, cement, version', icon: 'CircleCheck', rows: [
        { id: 'adv-neck-femur-guide', s: 'half', note: 'The half-hip steps' },
        { id: HEMI, s: 'cement-stem', note: 'Cementing' }
      ], checks: [
        { t: 'Head size matches the measured removed head; between two sizes, the smaller.', src: 'Hemi instruments page' },
        { t: 'All bone pieces out of the socket; cartilage looked at.', src: 'Half-hip steps' },
        { t: 'Anaesthetist told before the cement went in.', src: 'Half-hip steps' },
        { t: 'Stem anteversion not changed after insertion.', src: 'Hemi instruments page' }
      ] },
      { id: 'post', title: 'Post-op', sub: 'Bone health and falls', icon: 'Heart', rows: [
        { id: 'adv-neck-femur-guide', s: 'later', note: 'Later' },
        { id: 'adv-neck-femur-guide', s: 'around', note: 'Around the operation' },
        { id: 'thr-complications-guide', s: 'calendar', note: 'Complications, early to late' },
        { id: 'arthroplasty-rehab-guide', s: 'hip', note: 'Rehab after THR' }
      ], risks: [
        { name: 'Dislocation', spot: 'Severe pain and a turned, short leg.', prevent: 'Large head and full capsular repair if posterior; dual mobility lowers dislocation.', fix: 'See the instability page.', go: { id: 'instability-dislocation-guide', s: 'hip-now', note: 'Hip dislocated' } },
        { name: 'Cement problems', spot: 'Low blood pressure at cementing.', prevent: 'Tell the anaesthetist first; wash, dry and vent the canal.', fix: 'See the cementing page.', go: { id: 'cementing-guide', note: 'Cementing' } }
      ] }
    ]
  }
];
