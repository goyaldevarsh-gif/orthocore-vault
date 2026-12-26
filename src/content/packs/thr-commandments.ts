import { CAMPBELL_HIP_FIG as CAMPBELL, HOPPENFELD_FIG as HOPPENFELD } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, otTips, p, pack, pearl, quickFig, sequence, table, warn } from './kit';

export const thrCommandments = pack({
  id: 'thr-commandments', title: 'The 12 Commandments of THR', place: 'hipRules', updated: '2026-12-23',
  summary: 'Twelve rules to carry into every hip replacement, and one page to read in the changing room: order, tests, tray, checks before you close',
  aliases: ['commandments of THR', 'commandments of THA', '10 commandments hip', '12 commandments hip', 'golden rules hip replacement', 'rules of THR', 'THR rules', 'THR checklist', 'dos and donts THR', 'intraoperative rules THR', 'intra op THR', 'THR steps', 'steps of total hip replacement', 'checks before closure hip', 'stability test THR', 'Ranawat sign', 'what to open THR tray'],
  badges: ['12 rules', 'Campbell', 'Hoppenfeld', 'Ranawat', 'AAOS 2023'],
  basis: 'Campbell (2021) ch. 3 · Hoppenfeld 4th ed. ch. 8 · AAOS hip OA (2023) · Blumenfeld 2017 (Ranawat’s sign) · NICE NG157',
  tagline: 'Mark the length. Find the floor. Follow the ligament. Respect the calcar. Test three ways. Repair the back.',
  stats: [
    ['3', 'Rules before the knife', 'info', 'Patient, plan and position. Most length and cup errors are made before the skin is cut.'],
    ['7', 'Rules in theatre', 'warn', 'Exposure, floor, angle, canal, length, sum and stability.'],
    ['2', 'Rules at the end', 'ok', 'Repair and nerve check. They take five minutes and prevent two of the worst calls from the ward.']
  ],
  look: ['Pelvis locked, both anterior superior iliac spine in one line.', 'Teardrop, ligament, calcar, trochanter tip.'],
  act: ['Pin and mark before you dislocate.', 'First reamer inward, later reamers in the direction of the cup.', 'Three stability tests with the trials, every time.'],
  flags: ['Hip does not dislocate: release more or cut the neck. Never twist.', 'Broach stops: you stop.'],
  numbers: ['Cup 40 to 45 degrees, 10 to 20 degrees forward.', 'Cup and stem anteversion together: about 35 degrees.'],
  key: [
    ['Cup, stem and capsule work together. Check the sum, not the parts.', 'A good cup with a badly turned stem dislocates.'],
    ['Offset for tension. Neck for length.', 'If you use length to get tension, the leg becomes too long.'],
    ['The transverse ligament does not move when the patient does.', 'So it is a better guide than a rod pointed at the floor.']
  ],
  glance: [
    sequence('One hip in one line', 'Plan', 'Position', 'Mark', 'Expose', 'Floor', 'Cup', 'Canal', 'Trial', 'Three tests', 'Repair', 'Nerve'),
    cards('Four things that last', ['CircleDot', 'Centre', 'In and low, on the true floor', 'info'], ['RotateCw', 'Sum', 'Cup and stem about 35 degrees', 'ok'], ['Ruler', 'Length and offset', 'As planned, measured twice', 'warn'], ['ShieldCheck', 'Clean', 'No infection, dry wound', 'danger']),
    dodont(['Look at the ligament', 'Even blows', 'Repair to bone'], ['Trust the guide on a rolled pelvis', 'Hide a bad cup with a long neck', 'Screw into the front half'])
  ],
  mistakes: [
    ['No length mark before dislocation', 'You guess at the end.', 'Pin in the pelvis, mark on the trochanter, as step one after exposure.'],
    ['Cup on top of a medial osteophyte', 'Hip centre too lateral, weak abductors, early loosening.', 'Clean the notch until you see the floor.'],
    ['Closing a hip that is “quite stable”', 'It comes out in the first weeks.', 'If one of three tests fails, change something now.']
  ],
  from: 'Campbell ch. 3, pp. 179–221 and 254–265; Hoppenfeld ch. 8; AAOS 2023; Blumenfeld 2017; NICE NG157.',
  refs: ['campbell-2021-ch3', 'hoppenfeld-exposures-hip', 'aaos-hip-oa-2023', 'blumenfeld-2017-ranawat', 'nice-ng157', 'acr-aahks-2023-timing'],
  verify: [
    'The list of twelve, its order and the short wording are ours. No book prints such a list. The source of each rule is named behind its “i” button.',
    'The intra-op page (order of steps, tray and closing lists) is our summary of the steps in Campbell.',
    'Lines marked “our own advice” are plain handling tips. They carry no number and no claim about results.',
    'Stability angles (40, 90 and 45, 40 degrees) are Campbell’s. Other schools use other numbers.',
    'Rule 3: Campbell warns about pelvic roll. Checking the two hip spines by hand is our way to say it.'
  ],
  parts: [
    { id: 'before', title: 'Before the knife', blocks: [
      how(
        ['Operate for pain, with proof', 'Pain from the hip, a destroyed joint on the film, no infection.', 'A limp or a short leg alone is not an indication. Infection anywhere is a stop. Source: Campbell ch. 3, pp. 200–202.'],
        ['Template, and write down four numbers', 'Cup size, stem size, neck cut above the lesser trochanter, length to add.', 'A plan with a measurement in theatre came within 5 mm of the target in 92% of hips. Source: Campbell ch. 3, pp. 203 and 258.'],
        ['Lock the pelvis', 'Both anterior superior iliac spine in one vertical line. Push and pull to test it. No support on the groin vessels.', 'If the pelvis rolls forward, your cup gets too little anteversion without your knowing it. Source: Campbell ch. 3, pp. 206, 212 and 259.']
      ),
      quickFig('camp-hip-3-47-cup-position', 'Rule 6. The cup: 40 to 45 degrees, 10 to 20 degrees forward.', CAMPBELL('3.47', '211'))
    ] },
    { id: 'theatre', title: 'In theatre', blocks: [
      how(
        ['Mark the length before you dislocate', 'Pin in the pelvis, mark on the trochanter, leg in a position that you can repeat.', 'After dislocation the reference is lost. Ranawat’s pin gave an average difference of 1.9 mm. Source: Campbell ch. 3, pp. 208 and 258.'],
        ['Never force a dislocation', 'More capsule, rim osteophytes off, or cut the neck in place.', 'A twist breaks an old femur. Source: Campbell ch. 3, pp. 208 and 263.'],
        ['Find the floor, then follow the ligament', 'First reamer inward to the true floor. Then ream in cup direction. Stop at bleeding bone. Face of the cup parallel to the transverse ligament.', 'The floor gives the centre, the ligament gives the angle. Source: Campbell ch. 3, pp. 209–211.'],
        ['Screws top and back only', 'Keep out of the front half.', 'The external iliac vein and the obturator vessels lie behind the front half. Source: Campbell ch. 3, p. 210.'],
        ['Enter the canal at the back and outside', 'Box chisel, then into the trochanter. Aim at the medial condyle.', 'A door in the middle gives a varus stem. Source: Campbell ch. 3, pp. 214–215.'],
        ['When the broach stops, you stop', 'And look once around the neck before the head goes on.', 'A crack that is seen and wired heals. A crack that is missed sinks. Source: Campbell ch. 3, pp. 215–217 and 264.'],
        ['Test three ways, and check the sum', 'Straight and out. Bent 90 and in. Position of sleep. Then the Ranawat sign.', 'Each test copies a movement at home. Source: Campbell ch. 3, p. 216; Blumenfeld 2017.']
      ),
      fig('camp-hip-3-110-ranawat-pin', 'Rule 4. Ranawat’s pin.', CAMPBELL('3.110', '258')),
      fig('camp-hip-3-45-reaming', 'Rule 6. Reaming in the direction of the cup.', CAMPBELL('3.45', '209')),
      fig('camp-hip-3-46-quadrants', 'Rule 7. Only the top and back are safe for long screws.', CAMPBELL('3.46', '210')),
      fig('camp-hip-3-52-canal-lateralise', 'Rule 8. Work toward the trochanter.', CAMPBELL('3.52', '215'))
    ] },
    { id: 'intraop', title: 'Intra-op rules: order, tests, tray', blocks: [
      p('This is the page to read in the changing room. What you want to see, and what to do if you do not see it.'),
      table('The law of the hip', ['Say it', 'It means', 'If it is not so'], [
        ['Centre first', 'Cup on the true floor, at teardrop level', 'Remove the osteophyte and ream inward'],
        ['Angle second', 'Parallel to the ligament', 'Check the pelvis, then change the cup'],
        ['Sum third', 'Cup and stem about 35 degrees', 'Change the cup to fit the stem'],
        ['Tension fourth', 'Offset, then length', 'High-offset stem before a longer neck'],
        ['Nothing hits', 'Free in all three tests', 'Osteophyte, trochanter, liner lip']
      ], 'Our summary of Campbell ch. 3, pp. 208–217 and 259–262.'),
      table('Tests with the trials in', ['Test', 'Good', 'Bad, and what it says'], [
        ['Straight, turned out 40°', 'Stays in', 'Out in front: too much anteversion, or a spur behind'],
        ['Bent 90°, turned in 45°', 'Stays in', 'Out behind: too little anteversion, or a spur in front'],
        ['Bent 40°, across, push', 'Stays in', 'Too loose or low offset'],
        ['Pull', 'Opens a few millimetres', 'Opens wide: more offset or length'],
        ['Straighten', 'Lies flat', 'Stays bent: too long or a tight front'],
        ['Leg in 45°: Ranawat', 'Head base parallel to the liner', 'Parallel early: the sum is too small']
      ], 'Campbell ch. 3, pp. 216–217 and 258; Blumenfeld 2017.'),
      ifthen('What do I pick up from the tray?', [
        ['Before dislocation', 'Pin and ruler', 'Later it is too late.'],
        ['Neck cut', 'Saw, ruler on the lesser trochanter', 'Cut a little high if you are not sure. You can cut again.'],
        ['Socket will not open up', 'Capsule scissors, not a bigger retractor', 'Pulling harder tilts the pelvis.'],
        ['Between two reamers', 'Stop at the one that bleeds and holds the trial', 'Bone is not coming back.'],
        ['Between two stems', 'The one that does not turn', 'If the larger one does not go down with even blows, do not force it.'],
        ['Thin calcar', 'Cerclage wire before broaching', 'It is easier now than after the crack.']
      ], 'Campbell ch. 3, pp. 208–217. Rows 2 and 3 are our own advice.'),
      table('Leave closed until you need it', ['Keep in the room, not opened', 'Open only when'], [
        ['Final cup, liner, stem, head', 'Size, side, taper and expiry date have been read aloud'],
        ['Screws', 'Cup is in and you decided that it needs them'],
        ['Lipped, lateral or dual mobility liner', 'The trial has shown the need'],
        ['High-offset stem', 'Loose with correct length'],
        ['Cables, long stem', 'A crack'],
        ['Cement', 'The stem turns, or the bone is too weak']
      ], 'NICE NG157 for the implant stop; Campbell ch. 3. The list is our summary.')
    ], more: [
      otTips('Campbell ch. 3 where named. The rest is our own advice.',
        ['One person watches the pelvis', 'After each strong pull, look at the shoulders and the supports.'],
        ['Say the version aloud', '“Stem ten degrees” before the cup is chosen, when you work femur first (idea of Dorr, Campbell p. 261).'],
        ['Shin vertical', 'If the assistant lets the shin fall, your anteversion is wrong.'],
        ['Keep the head on the table until the end', 'It is your bone bank (Campbell).'],
        ['Change gloves before the implant', 'Do not touch the coat of the stem or the inside of the cup.']
      ),
      link('/topic/ot-setup-guide', 'OT setup', 'Position, drape, retractors and washes'),
      link('/topic/thr-cup-guide', 'The cup in detail'),
      link('/topic/thr-stem-guide', 'The stem in detail'),
      link('/topic/thr-stability-guide', 'Stability in detail')
    ] },
    { id: 'after', title: 'Before you close, and after', blocks: [
      how(
        ['Repair what you opened, to bone', 'Posterior: capsule and rotators through the trochanter. Lateral: medius to its tendon.', 'Posterior repair cut dislocation from 4.5 to 0.4% in a meta-analysis. Source: Campbell ch. 3, p. 259.'],
        ['Check the nerve before the patient leaves you', 'Toes up, toes down, feeling on the foot. Write it down.', 'A haematoma or a stretched nerve can be helped early, not after two days. Source: Campbell ch. 3, pp. 254–256.']
      ),
      table('Last look: six checks', ['Check', 'Why'], [
        ['Liner locked all around', 'A loose liner comes out in weeks'],
        ['Front and bottom osteophytes gone', 'They lever the head out'],
        ['No cement, bone or tissue in the socket', 'It hurts the bearing and holds the hip open'],
        ['Neck and trochanter: no crack', 'Now it can be wired in ten minutes'],
        ['Length measured once more', 'Same leg position as the first time'],
        ['Dry field, swabs and needles counted', 'A haematoma feeds infection']
      ], 'Campbell ch. 3, pp. 212–221. The wording is ours.'),
      fig('camp-hip-3-111', 'Rule 11. Capsule and rotators back to the trochanter.', CAMPBELL('3.111', '259')),
      fig('hopp-8-54', 'Rule 12. The sciatic nerve runs right behind your work.', HOPPENFELD('8-54', '451')),
      facts(
        ['Walk on the same day or the next morning if the fixation allows it.', 'It lowers the risk of clots and chest trouble.'],
        ['Film before discharge.', 'It is your starting point for all later comparisons.']
      ),
      warn('Severe pain, a short leg and a turned foot in the ward: this is a dislocation until the film says no.'),
      pearl('Dictate the operation note with the numbers: cup angle, stem version, length, offset, three tests. In five years someone will thank you.'),
      link('/checklists/thr-theatre', 'THR: checks before closing', 'Tick them in theatre'),
      link('/topic/instability-dislocation-guide', 'Dislocation'),
      link('/topic/tkr-commandments', 'The 12 Commandments of TKR')
    ] }
  ]
});
