import { APLEY_FIG as APLEY, HKB_FIG as HKB, SCOTT_FIG as SCOTT } from '../courtesy';
import { dodont, facts, fig, how, ifthen, link, otTips, p, pack, pearl, quickFig, remember, sequence, table, warn } from './kit';

export const templating = pack({
  id: 'templating-guide', title: 'Templating for THR and TKR', place: 'planning', updated: '2026-12-23',
  summary: 'Do the operation on the film first: the right film, magnification, step by step for hip and knee, a worked example, and what to write on the board',
  aliases: ['template', 'templating', 'preoperative planning', 'digital templating', 'acetate templating', 'magnification', 'calibration ball', 'marker ball', 'scanogram', 'long leg film', 'hip to ankle film', 'valgus cut angle', 'leg length measurement film', 'inter teardrop line', 'lesser trochanter', 'neck cut level', 'implant size prediction', 'plan B', 'TraumaCad', 'Capello'],
  badges: ['Campbell', 'Scott', 'Apley', 'Two TKA studies'],
  basis: 'Campbell hip ch. 3, pp. 203–204 (Capello’s technique) and p. 258 · Scott 3rd ed. ch. 2 and 4 · Campbell knee ch. 7 · El Kayali 2026 · Wallace 2020',
  tagline: 'Templating does not tell you the size. It tells you what surprise to expect, and what to have in the room.',
  stats: [
    ['20%', 'How much bigger a usual pelvic film is', 'info', 'The bone is nearer to the tube than the film is, so the picture is larger. Templates must be enlarged by the same amount.'],
    ['92%', 'Leg length within 5 mm of the plan', 'ok', 'With templating plus measurement in theatre. The plan alone does not do it (Campbell).'],
    ['About 9 of 10', 'Knee size right within one size', 'info', 'The exact size is right only in one third to one half. So always have one size up and one size down.'],
    ['5–7°', 'Usual valgus cut of the distal femur', 'op', 'Measure it on the long film. A bowed femur needs another angle.']
  ],
  look: ['Straight pelvis, hips turned in 15 degrees, marker at bone level.', 'Knee: standing AP, true lateral, long film from hip to ankle.'],
  act: [
    ['Calibrate first. Then draw.', 'All later numbers depend on this step.'],
    ['Hip: cup first, then stem, then length.', 'The cup sets the new centre. The stem must reach it.'],
    ['Write four numbers and one Plan B on the board.', 'What stays in your head does not help the nurse.']
  ],
  flags: [
    ['Hip fixed in external rotation: offset looks too small.', 'Template the other hip if it is normal, and copy the numbers.'],
    ['Largest or smallest size on the plan: call the company before the day.', 'It may not be on the shelf.']
  ],
  numbers: ['Neck cut: write it as millimetres above the lesser trochanter.'],
  key: [
    ['A template is a rehearsal.', 'You find the narrow canal, the missing wall and the bent femur while there is still time.'],
    ['The teardrop line is the best base for leg length.', 'It gave better numbers than the line at the ischial tuberosities (Campbell, quoting Meerman).'],
    ['Marker or a fixed 20%? In one study both were equally good.', 'A marker in the wrong place is worse than none. It must be as far from the film as the bone.'],
    ['Weight of the patient did not spoil the accuracy for the hip.', 'So do not skip it in large patients.'],
    ['For the knee, the angle matters more than the size.', 'Size is measured on the bone in theatre. The angle is not visible there.'],
    ['Plan and reality differ by more than one size: stop and think.', 'Often the broach is in varus, the cup is not down, or the film was not calibrated.']
  ],
  glance: [
    sequence('Hip in seven steps', 'Calibrate', 'Length line', 'Cup on the teardrop', 'Mark the centre', 'Stem fills', 'Neck length and offset', 'Neck cut'),
    sequence('Knee in five steps', 'Long film', 'Mechanical axis', 'Valgus angle', 'Tibial cut at 90°', 'Sizes on the lateral'),
    dodont(['Template both planes', 'One size up and down in the room', 'Compare plan and result after surgery'], ['Template on a turned film', 'Trust the size blindly', 'Forget the opposite side'])
  ],
  mistakes: [
    ['Marker lying on the table beside the thigh', 'The calibration is wrong and all sizes are wrong.', 'Put it at the level of the bone, between the thighs or at the lateral side at trochanter height.'],
    ['Placing the cup where the head is now', 'The worn hip has moved up and out. You copy the disease.', 'Place it at the teardrop, in the true socket.'],
    ['Fixed 6 degrees of valgus for every knee', 'Bowed femur ends in varus.', 'Measure the angle on the long film.']
  ],
  from: 'Campbell ch. 3, pp. 202–204 and 257–258; Campbell ch. 7, p. 434; Scott ch. 2 and 4; Apley p. 559; El Kayali 2026; Wallace 2020.',
  refs: ['campbell-2021-ch3', 'campbell-2021-ch7', 'scott-tka-3e-ch2', 'scott-tka-3e-ch4', 'apley10-ch19', 'elkayali-2026', 'wallace-2020', 'hkb-knee-xrays', 'hkb-hip-xray'],
  verify: [
    'The worked examples use invented numbers to show the arithmetic. They are not from a patient.',
    'Knee size accuracy: 52% femur and 43% tibia exact, 92% and 88% within one size (El Kayali 2026). Another study found 35 to 37% exact and 85 to 86% within one size (Wallace 2020).',
    'Campbell places the marker at the upper inner thigh for the AP view. What matters is that it lies at the level of the bone.',
    'Distal femoral cut angle: Scott and Campbell say 5 to 7 degrees; the Hip & Knee Book figure says typically 3 to 6. Both are shown. The rule is the same: measure the angle on the long film.',
    'Your software may use other steps and names.'
  ],
  parts: [
    { id: 'film', title: 'The film and the magnification', blocks: [
      p('An X-ray is a shadow. Hold your hand near the lamp, and the shadow on the wall grows. So before you measure, ask how much this shadow has grown.'),
      table('Order these', ['', 'Hip', 'Knee'], [
        ['Main film', 'AP pelvis, centred on the pubis, with upper femurs', 'Standing AP'],
        ['Second', 'Lateral of the hip with upper femur', 'True lateral and skyline'],
        ['Long film', 'If femur is bent, old fracture, knee disease', 'Hip to ankle, standing, patellae forward'],
        ['Rotation', 'Legs turned in 15 degrees', 'Patella in the middle'],
        ['Marker', 'Known size, at bone level', 'Known size, at bone level']
      ], 'Campbell ch. 3, p. 203, and ch. 7, p. 434.'),
      how(
        ['Measure the marker on the film', 'Example: a 25 mm ball looks 30 mm wide.', 'This tells you the size of the shadow.'],
        ['Divide', '30 ÷ 25 = 1.2. The film is 20% larger than life.', 'A pelvic film is usually near this.'],
        ['Correct', 'Film distance ÷ 1.2 = real distance. 12 mm on film is 10 mm in the patient.', 'Digital programs do it when you click on the ball.'],
        ['Acetate: check the print on the sheet', 'It says “120%” or similar.', 'If the film and the sheet do not match, the size is wrong.']
      ),
      warn('No marker? Assume 20% for the pelvis and write “assumed” beside your plan. One TKA study used 15% for the knee.')
    ] },
    { id: 'hip', title: 'THR: step by step', blocks: [
      quickFig('apley-19-42-templating', 'A digital plan for a hip replacement. Cup, stem and length line on the calibrated film.', APLEY('19.42', '559')),
      how(
        ['Length line', 'Draw a line through the lower ends of both teardrops. Measure down to the lesser trochanter on each side.', 'The difference is the length you must correct. If the pelvis is tilted, the line is tilted with it, and the measure stays right.'],
        ['Cup', 'Lower edge at the teardrop, medial edge just at the teardrop, 40 to 45 degrees. Cover with the least loss of bone.', 'Size is the one that fits without cutting away the hard plate.'],
        ['Mark the new centre', 'A dot in the middle of the cup.', 'All the rest is measured from this dot.'],
        ['Stem', 'Choose the size that fills the canal as your design wants. For cement leave room for the mantle.', 'Look at the lateral too. A bowed femur takes a smaller stem.'],
        ['Slide the stem up or down', 'Until the head centre and the cup centre differ by exactly the length you want to add.', 'Head centre above the cup centre: the leg gets longer by this amount.'],
        ['Offset', 'Standard or high offset neck? Compare with the healthy side.', 'Head centre further in than the cup centre: offset grows.'],
        ['Neck cut', 'Draw the cut. Measure from the top of the lesser trochanter.', 'You can feel this point in theatre.'],
        ['Cemented: measure the canal below the tip', 'This is your plug size.', 'So the plug holds.']
      ),
      fig('hkb-tha-template-centres', 'Line up the two centres on the plan. The ring on the stem should land on the ring of the cup. On the left of this film they do not: moving the stem to meet the cup centre shows how much length and offset the operation will change.', HKB('https://hipandkneebook.com/hip-xrays/2017/3/13/templating-tha', 'Hip X-rays, Templating THA')),
      fig('hkb-tha-template-neck-cut', 'Neck cut on the plan: measure from the lesser trochanter up to the point on the stem where the cut will lie, and write the number down. In theatre you measure the same distance from the lesser trochanter with a ruler.', HKB('https://hipandkneebook.com/hip-xrays/2017/3/13/templating-tha', 'Hip X-rays, Templating THA')),
      table('Worked example', ['Step', 'Number', 'So'], [
        ['Marker', '25 mm looks 30 mm', 'Magnification 1.2'],
        ['Teardrop line to lesser trochanter', 'Good side 48, bad side 36 on film', '12 on film = leg is 10 mm short'],
        ['Cup', '52 mm at the teardrop', 'New centre lies 4 mm lower than the old one: this adds 4 mm'],
        ['Stem', 'Head centre 10 mm above the cup centre', '4 mm come from the cup, 6 mm from the neck'],
        ['Neck cut', '12 mm above the lesser trochanter', 'Write it down'],
        ['Offset', 'Good side 44, plan 38 with standard neck', 'Choose the high-offset neck']
      ], 'Invented numbers to show the arithmetic.'),
      link('/topic/thr-stem-guide', 'Shape of the canal, and the stem that fits'),
    ], more: [
      facts(
        ['Wide canal at the top and narrow below: the stem will jam at its tip.', 'Plan distal reaming or a slim-tip design.'],
        ['Thin wall between the socket and the pelvis: plan graft.', 'You have the head. Tell the nurse not to throw it away.'],
        ['Protrusio: put the cup out to the true place on the plan.', 'The gap behind it is the amount of graft you need.'],
        ['Dysplasia: draw the cup in the true socket and see how far the leg must come down.', 'If it is more than about 4 cm, plan to shorten the femur.']
      ),
      link('/tools/hip-offset-lld', 'Offset and leg length calculator')
    ] },
    { id: 'knee', title: 'TKR: step by step', blocks: [
      how(
        ['Mechanical axis of the femur', 'Long film. Line from the centre of the hip to the centre of the knee.', 'This is the line that must be square to your cut.'],
        ['Axis of the shaft', 'Line down the middle of the lower femoral shaft.', 'Your rod follows this one.'],
        ['Angle between them', 'Usually 5 to 7 degrees. Set this on the cutting guide.', 'It turns the rod’s direction into the right cut.'],
        ['Entry point', 'See where the shaft line leaves the notch.', 'It is often a few millimetres medial to the middle. A wrong hole tilts the cut.'],
        ['Draw the distal cut', 'How much bone falls on each side?', 'In most varus knees the line touches bone medially and healthy cartilage laterally. Check this in theatre.'],
        ['Tibia', 'Line down the middle of the shaft. Cut at 90 degrees.', 'A bowed tibia does not take a long rod. Use the outside guide.'],
        ['Sizes', 'Femur on the lateral, front to back. Tibia on AP and lateral.', 'Only a forecast. The bone decides.'],
        ['Look for trouble', 'Bone loss, big posterior osteophytes, low patella, old metal.', 'This decides about wedges, stems and extra time.']
      ),
      fig('scott-2-13-mechanical-anatomic-axis', 'The angle between the shaft and the mechanical axis. Usually 5 to 7 degrees.', SCOTT('2.13')),
      fig('scott-2-14-neutral-axis-varus-knee', 'The planned line in a varus knee touches bone medially and cartilage laterally.', SCOTT('2.14')),
      fig('hkb-tka-plan-femoral-cut', 'Femoral cut on the long film: the angle between the shaft line and the mechanical axis is what you set on the rod. This author shows 3 to 6 degrees; the books above say 5 to 7. Measure your own patient.', HKB('https://hipandkneebook.com/tka-xrays/2017/3/14/templating-tka')),
      fig('hkb-tka-plan-tibial-cut', 'Tibial cut: shaft and mechanical axis are the same line, so draw the cut square to it, and use an outside (extramedullary) guide.', HKB('https://hipandkneebook.com/tka-xrays/2017/3/14/templating-tka')),
      table('How good is it?', ['Study', 'Exact size', 'Within one size'], [
        ['El Kayali 2026 (424 knees)', 'Femur 52%, tibia 43%', '92% and 88%'],
        ['Wallace 2020 (181 knees)', 'Femur 35%, tibia 37%', '86% and 85%']
      ], 'Courtesy: El Kayali MKD, et al. Arthroplasty 2026;8:1. Wallace SJ, et al. Knee Surg Relat Res 2020;32:63.')
    ] },
    { id: 'digital', title: 'Digital or acetate?', blocks: [
      table('Compare', ['', 'Digital', 'Acetate'], [
        ['Needs', 'Software and the library of your implant', 'Printed film and the maker’s sheets'],
        ['Calibration', 'Click on the ball', 'Match the sheet to the film'],
        ['Good', 'Stored, quick to change, no print', 'Cheap, works anywhere'],
        ['Weak', 'Your implant may be missing', 'Fixed magnification'],
        ['Accuracy', 'Acceptable', 'Acceptable']
      ], 'Campbell ch. 3, p. 204.'),
      pearl('No software? Campbell describes acetate sheets held on the monitor, with the picture enlarged to match. It was accurate for size, length and offset.')
    ] },
    { id: 'board', title: 'From the plan to the theatre board', blocks: [
      table('Write this', ['THR', 'TKR'], [
        ['Cup size, and one up and down', 'Femur size, and one up and down'],
        ['Stem type, size, offset', 'Tibia size, and one up and down'],
        ['Neck cut above lesser trochanter', 'Valgus angle and entry point'],
        ['Length to add', 'Tibia: inside or outside guide'],
        ['Head size, bearing', 'Deformity: which side is tight?'],
        ['Plan B', 'Plan B']
      ], 'Our own board list from the steps above.'),
      ifthen('Plan B: what if…', [
        ['Cup does not hold', 'Screws, multi-hole shell, bigger sizes', 'Open only if needed.'],
        ['Femur cracks', 'Cables, longer stem', 'Must be in the building.'],
        ['Canal too narrow or too wide', 'Small stem, or cement', 'Have the cement set ready.'],
        ['Knee stays loose on one side', 'More constrained insert, stems', 'Ask the company the day before.'],
        ['Bone gap under the tray', 'Wedge, screw, stem', 'See it on the film first.'],
        ['Old metal', 'The right screwdriver, broken screw set', 'The most forgotten item.']
      ], 'Our summary of Campbell ch. 3 and 7 and Scott ch. 2 and 13.'),
      otTips('Ours, from the logic of the plan. The second tip follows Campbell p. 258.',
        ['Hang the plan where you can see it', 'Not in the file under the table.'],
        ['Plan plus measurement', 'The plan gives the target. The pin and the ruler tell you if you are there.'],
        ['Compare afterwards', 'Put the result beside the plan each time. After twenty cases you know your own error.']),
      remember(['BALL, LINE, CUP, STEM, CUT', 'Five words for the hip.'], ['ANGLE before SIZE', 'For the knee.'], ['ONE UP, ONE DOWN', 'Always in the room.']),
      link('/checklists/thr-planning', 'THR planning checklist'),
      link('/checklists/tkr-planning', 'TKR planning checklist'),
      link('/topic/hip-xray-guide', 'Hip X-ray'),
      link('/topic/knee-xray-guide', 'Knee X-ray')
    ] }
  ]
});
