import { CAMPBELL_HIP_FIG as CAMPBELL } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, otTips, p, pack, pearl, quickFig, remember, sequence, table, warn } from './kit';

export const thrCup = pack({
  id: 'thr-cup-guide', title: 'The Cup: Reaming and Position', place: 'hipSurgery', updated: '2026-12-23',
  summary: 'Find the true floor, ream in the right direction, know when to stop, and put the cup at the right angle. With screws, osteophytes, liners and the common traps',
  aliases: ['acetabulum', 'acetabular reaming', 'acetabular preparation', 'cup position', 'cup inclination', 'cup anteversion', 'TAL', 'transverse acetabular ligament', 'teardrop', 'true floor', 'medialisation', 'safe zone', 'Lewinnek', 'press fit cup', 'acetabular screws', 'Wasielewski quadrants', 'pulvinar', 'cotyloid fossa', 'osteophytes acetabulum', 'dual mobility', 'liner', 'Pinnacle cup', 'Trident cup', 'trabecular metal cup', 'when to stop reaming', 'hip centre'],
  badges: ['Campbell', 'Apley', 'Lewinnek 1978', 'Ranawat'],
  basis: 'Campbell ch. 3, pp. 193–197, 208–212, 234 and 259–260 · Apley 10th ed. ch. 19 · Lewinnek 1978',
  tagline: 'First reamer in, to the floor. All others in the direction of the face. Stop at bleeding bone. Then follow the ligament.',
  stats: [
    ['40–45°', 'Inclination', 'op', 'Too flat: the neck hits the rim in flexion. Too steep: the head sits on the edge, wears it and slips out.'],
    ['10–20°', 'Anteversion', 'op', 'Too little: the hip goes out posteriorly. Too much: it goes out anteriorly. Add the stem to it.'],
    ['1–2 mm', 'Cup larger than the last reamer', 'info', 'The bone grips the cup. Much more, and the cup does not go down or the rim cracks.'],
    ['Top and back', 'The only safe quadrant for long screws', 'danger', 'Under the anterior half lie the external iliac vein and the obturator vessels.']
  ],
  look: ['Transverse ligament at the bottom, anterior and posterior walls, the notch under the fat.', 'Bleeding bone, not white bone, not pink soft bone.'],
  act: [
    ['Clear the notch until you see the true floor.', 'A medial osteophyte hides it. If you do not find it, the cup sits too far out.'],
    ['Pull the femur well forward before you ream.', 'A femur in the way pushes the reamer backwards and it eats the posterior column.'],
    ['Look at the patient again before you hit the cup.', 'If the pelvis has rolled forward, your guide lies. The cup ends with too little anteversion.']
  ],
  flags: [
    ['Reamer drops or the floor becomes soft: stop.', 'You are through the medial wall. Graft with bone from the head and use a rim fit with screws.'],
    ['Cup turns in your hand after impaction: it is not fixed.', 'Bone does not grow into a cup that moves. Use screws, a bigger cup or cement.']
  ],
  numbers: ['Lewinnek safe zone: 40 ± 10 degrees inclination, 15 ± 10 degrees anteversion.'],
  key: [
    ['The first reamer is small and goes straight in.', 'It makes the depth. It goes up to the medial wall, never through it.'],
    ['The other reamers go in the direction of the future cup.', 'They make the width. One or two millimetres at a time.'],
    ['Enough means: no cartilage, bleeding bone all around, and a half ball.', 'Keep the hard plate under the cartilage. It carries the cup.'],
    ['The transverse ligament is the patient’s own guide.', 'Put the face of the cup parallel to it and just inside it.'],
    ['The safe zone is a start, not a guarantee.', 'Hips inside it dislocate too. The spine moves the pelvis, and the stem adds its own angle.'],
    ['After the cup is in, take off every bone that stands out anteriorly and inferiorly.', 'The neck hits it in flexion and levers the head out posteriorly.']
  ],
  glance: [
    sequence('Eight moves', 'See all around', 'Labrum off', 'Fat out, find the floor', 'Small reamer inward', 'Bigger reamers, cup direction', 'Trial', 'Impact', 'Osteophytes off'),
    cards('Four quadrants for screws', ['CheckCircle2', 'Posterosuperior', 'Safe. Longest screws.', 'ok'], ['CircleCheck', 'Posteroinferior', 'Shorter screws. Mind the sciatic nerve.', 'warn'], ['CircleX', 'Anterosuperior', 'External iliac vein.', 'danger'], ['CircleX', 'Anteroinferior', 'Obturator vessels and nerve.', 'danger']),
    dodont(['Ream inward first', 'Keep the hard bone plate', 'Look through the holes: is it seated?'], ['Ream away the posterior wall', 'Trust the guide if the pelvis moved', 'Leave the front osteophyte'])
  ],
  mistakes: [
    ['Reaming only in the direction of the face from the start', 'The cup sits too far out and hangs on osteophytes.', 'First find the floor of the notch. The first reamer goes inward.'],
    ['Reaming until all bone is soft and red', 'The hard plate is gone. The cup moves inward later.', 'Stop when the cartilage is gone and the bone bleeds.'],
    ['Setting the cup by the guide when the patient has rolled forward', 'Too little anteversion, posterior dislocation.', 'Use the ligament and the walls, and check the supports.']
  ],
  from: 'Campbell ch. 3, pp. 193–197, 208–212, 233–235 and 259–260; Apley pp. 562–565; Lewinnek 1978.',
  refs: ['campbell-2021-ch3', 'apley10-ch19', 'lewinnek-1978', 'stefl-2017', 'pennington-2013', 'maker-trident', 'fluoro-daa-2024', 'fluoro-cup-2024', 'pelvis-daa-2023', 'fluoro-tha-2026', 'hkb-hip-atlas'],
  verify: [
    'Anteversion target: Campbell writes 20 degrees in one place and 10 to 20 degrees in Figure 3.47. We show the range.',
    'Sound and feel of a seated cup are described by Campbell. The numbers for turning force are not given in any opened source.',
    'Systems table: the pairings come from Campbell’s figures, a national comparison of nine brands in England (Pennington 2013) and Stryker’s page. The lists are not complete, and names change. No brand is recommended.',
    'The Ranawat method for the hip centre is described in one sentence in Campbell. The drawing steps were not opened, so they are not given.',
    'Combined anteversion: Campbell gives 25 to 40 degrees on p. 211, and a goal of 35 with 25 to 50 accepted on p. 261.',
    'The idea of walking around the rim like a clock is ours.'
  ],
  parts: [
    { id: 'see', title: 'See it first', blocks: [
      p('A cup in the wrong place usually begins with a poor view. Spend five minutes here.'),
      how(
        ['Bring the femur forward and hold it there', 'Anterior retractor on the rim, between bone and psoas.', 'If you cannot move the femur, release the anterior capsule. Do not pull harder.'],
        ['Second retractor under the transverse ligament', 'Third posteriorly, over a sponge, on the posterior wall.', 'Now you see the whole circle.'],
        ['Cut the labrum off', 'Keep the knife inside the socket.', 'Outside the rim lie nerve and vessels.'],
        ['Take the rim osteophytes that hide the true rim', 'Anterior, posterior and inferior.', 'You need the real wall to judge size and angle.'],
        ['Clean the fat out of the notch', 'Expect a small bleeding from the obturator branch.', 'Under this fat is the true floor.'],
        ['No floor? Then an osteophyte is covering it', 'Remove it with a curved osteotome and gouge.', 'This is the step that beginners miss in a worn hip.']
      ),
      fig('camp-hip-3-80-deepening', 'B shows the mistake. The medial osteophyte was left, and the cup sits too far out.', CAMPBELL('3.80', '233')),
      warn('Transverse ligament: it bridges the lowest gap in the bony ring, between the two horns of the socket. Keep it. You will need it as a guide.')
    ] },
    { id: 'ream', title: 'Ream: direction, depth, when to stop', blocks: [
      quickFig('camp-hip-3-45-reaming', 'Later reamers cut in the plane of the opening of the socket.', CAMPBELL('3.45', '209')),
      table('Two directions', ['Reamer', 'Point it', 'What it makes'], [
        ['First, small', 'Inward, toward the medial wall', 'Depth: the hip centre'],
        ['All the others', 'Like the final cup', 'Width: the bed for the cup'],
        ['Last', 'Light pressure, full turn', 'A clean half ball']
      ], 'Campbell ch. 3, p. 209.'),
      facts(
        ['Go in as far as the floor of the notch, not beyond.', 'This brings the centre of the hip inward. The body lever gets shorter, and the joint is loaded less. Beyond the floor there is only thin bone and the pelvis.'],
        ['Go up by 1 to 2 mm.', 'Big jumps make the reamer bite on one side and leave the centre.'],
        ['Wash and look after each reamer.', 'You see what is left: cartilage, cysts, a thin wall.']
      ),
      table('Is it enough?', ['Look for', 'Good', 'Not yet, or too much'], [
        ['Cartilage', 'All gone', 'White islands: go on'],
        ['Bone', 'Many small bleeding points on a hard plate', 'Soft red bone everywhere: too deep'],
        ['Rim', 'Reamer cuts all around, up to the rim', 'Cuts only the top or the back: wrong direction'],
        ['Shape', 'Half ball. The trial cup sits and holds', 'Trial rocks: ream again in the same line'],
        ['Walls', 'Anterior and posterior walls equally thick', 'Posterior wall thin: you pushed posteriorly']
      ], 'Campbell ch. 3, pp. 209–210. The right column is our summary.'),
      p('Cysts: scoop them out and fill them with bone from the head.'),
      link('/topic/thr-special-hips-guide', 'Protrusio: where the cup should sit'),
    ], more: [
      facts(
        ['Ranawat, Dorr and Inglis: a method to find the normal hip centre on the film when the socket is destroyed.', 'It uses the Köhler line, the Shenton line and the height of the pelvis. It helps you plan. In theatre you still need the rim and the bone that is left (Campbell, p. 234).'],
        ['High hip centre: use it only when there is no other bone.', 'The leg gets short and the abductors lose their pull. Moving the centre up and out is the worst mix.']
      )
    ] },
    { id: 'angle', title: 'Angle: inclination and anteversion', blocks: [
      fig('camp-hip-3-47-cup-position', '40 to 45 degrees of inclination (A) and 10 to 20 degrees of anteversion (B). C: parallel to the opening of the socket.', CAMPBELL('3.47', '211')),
      how(
        ['Check the patient', 'Both anterior superior iliac spine in one vertical line?', 'Pulling the femur forward rolls the pelvis. In the side position the pelvis also bends forward by up to 35 degrees.'],
        ['Look at the ligament', 'Face of the cup parallel to it and just inside it.', 'It moves with the pelvis, so it is right even when the patient is not.'],
        ['Look at the walls', 'The cup is covered at the posterosuperior. A little metal may show at the top.', 'If the anterior edge stands out over the bone, the psoas will rub on it.'],
        ['Look at the guide', '40 to 45 degrees to the floor, 10 to 20 degrees forward.', 'The guide is the last check, not the first.'],
        ['Think of the stem', 'Cup and stem together: about 35 degrees. 25 to 50 is accepted.', 'If the stem has little anteversion, the cup needs more.']
      ),
      how(
        ['With the C-arm: make the pelvis straight first', 'Both obturator holes the same width.', 'A turned pelvis shows a wrong anteversion.'],
        ['Then set the tilt', 'The holes should look as tall as on the film before surgery (Ishii 2024).', 'Then the angle you see now is the angle you will see on the film.'],
        ['Ream and seat the cup under the picture', 'Check again when the cup is in.', 'Retractor and impactor move the pelvis by about 4 to 5 degrees (Mouri 2023).'],
        ['Read the anteversion with doubt', 'It looks about 5 degrees smaller than on CT.', '16.8 on the C-arm, 22.0 on CT in 62 hips (Li 2024).']
      ),
      facts(['C-arm in the posterolateral approach: a little more exact for inclination, nothing else.', 'Anteversion, length, dislocation and scores were the same (Choudhary 2026).']),
      table('What happens if it is wrong', ['Error', 'Result'], [
        ['Too steep', 'Edge wear, slips out at the top when the leg is adducted'],
        ['Too flat', 'Neck hits the rim in flexion'],
        ['Too little anteversion', 'Dislocates backwards on a low chair'],
        ['Too much anteversion', 'Dislocates forwards in extension and external rotation'],
        ['Too high or too far out', 'Short leg, weak abductors, limp']
      ], 'Campbell ch. 3, pp. 259–260.'),
      facts(
        ['Broad hips and a narrow waist: the cup tends to end too flat. Narrow hips and broad shoulders: too steep.', 'On the side, the shape of the body tilts the pelvis on the table.'],
        ['A stiff or fused lower spine changes the target.', 'Normally the pelvis rolls back when you sit and opens the cup by about 15 degrees. A stiff spine cannot do this.']
      ),
      link('/topic/thr-spinopelvic-guide', 'Pelvis sitting and standing'),
    ], more: [
      link('/tools/cup-position', 'Cup position calculator', 'Put in the angles and read the zone'),
      link('/tools/spinopelvic', 'Hip and spine', 'Stiff or mobile?')
    ] },
    { id: 'fix', title: 'Impact, screws and the last look', blocks: [
      how(
        ['Choose the cup 1 to 2 mm bigger than the last reamer', 'Same size: then plan screws or fins.', 'The rim of the bone must grip the cup.'],
        ['Clear the field', 'No soft tissue between cup and bone.', 'A caught flap stops the cup and stops bone growth.'],
        ['Hit in line, and listen', 'The sound changes when it is down.', 'Then look through the holes: is there a gap to the floor?'],
        ['Test it', 'Push and turn the handle. Cup and pelvis must move as one.', 'If it moves, it will not grow in.'],
        ['Screws, if needed', 'Posterosuperior. Drill, measure, feel with a finger in the sciatic notch.', 'A screw that is too long posteriorly can touch the nerve or the gluteal vessels.'],
        ['Take off the osteophytes, anterior and inferior', 'Walk around the rim like a clock.', 'This is what the neck hits.'],
        ['Liner: dry, clean and seated all around', 'Test it with an instrument.', 'A thread or a piece of tissue under the edge makes it come out later.']
      ),
      fig('camp-hip-3-46-quadrants', 'The four quadrants. Line A runs from the anterior superior iliac spine through the centre. Line B crosses it at a right angle.', CAMPBELL('3.46', '210')),
      ifthen('The cup does not hold', [
        ['It rocks', 'Look for soft tissue or a high spot. Ream again in line', 'Most often the bed is not a clean half ball.'],
        ['Bone is soft', '1 to 2 mm bigger, with screws', 'Soft bone needs more help.'],
        ['The rim has cracked', 'Is it still stable? Screws. If not, a cup that takes more screws', 'In one series 0.4% cracked. Most were stable.']
      ], 'Campbell ch. 3, pp. 194, 210–212 and 265.'),
      link('/topic/instability-dislocation-guide', 'A spur left behind, and a cup at a wrong angle'),
    ], more: [
      otTips('Campbell ch. 3, pp. 208–212. The first and the last tip are ours.',
        ['Look again after three blows', 'The cup can tilt while you hit it. Check ligament and handle before you go on.'],
        ['Trial liner first', 'Decide on a raised rim or an offset liner only after the trial reduction.'],
        ['A raised rim goes at the posterosuperior', 'But test that the neck does not hit it. If it does, turn it or take a flat one.'],
        ['Photograph with your eyes', 'Before you leave the socket: ligament, walls, osteophytes, liner edge.'])
    ] },
    { id: 'choose', title: 'Which cup and liner?', blocks: [
      table('Types', ['Type', 'Good for', 'Remember'], [
        ['Porous press-fit shell', 'Most patients', 'Bone grows in over about three months'],
        ['Highly porous metal', 'Soft or missing bone, revision', 'Can take augments'],
        ['Cemented plastic cup', 'Older, less active, low budget', 'Needs dry bone and an even mantle'],
        ['Dual mobility', 'High risk of dislocation', 'Dislocation about 1%. The inner head can come out'],
        ['Constrained liner', 'No abductors, last resort', 'Never to hide a badly placed cup']
      ], 'Campbell ch. 3, pp. 193–197 and 262–263; Apley p. 565.'),
      fig('camp-hip-3-31-tm-cup', 'Highly porous shell with augments for missing bone.', CAMPBELL('3.31', '194')),
      fig('camp-hip-3-33-liners', 'Four liners for one shell: flat, raised lip, lateralised, and turned by 20 degrees.', CAMPBELL('3.33', '196')),
      table('Names you will hear', ['Maker', 'Cups', 'Note'], [
        ['DePuy Synthes', 'Pinnacle', 'Cementless shell, often with the Corail stem'],
        ['Zimmer Biomet', 'Trabecular Metal, Trilogy', 'Highly porous tantalum with augments'],
        ['Stryker', 'Trident, dual mobility shell', 'Cementless shell. Contemporary is a cemented cup']
      ], 'Campbell Figures 3.31 and 3.35; Pennington M, et al. PLoS ONE 2013;8:e73228; Stryker product page. Examples only.'),
      facts(
        ['The plastic must not be thinner than about 5 mm.', 'Thin plastic is under high stress and cracks. So a small shell takes a small head.'],
        ['Learn the locking mechanism of your system before the operation.', 'A liner that is not locked comes out weeks later.']
      ),
      pearl('Ask the company person one question before scrubbing: which head sizes fit into which shell? This is where the plan most often fails.'),
      remember(['IN first, then OUT', 'First reamer inward, later reamers in the direction of the face.'], ['TAL tells', 'Parallel to the ligament, just inside it.'], ['ANTERIOR is forbidden', 'No screws in the anterior half.']),
      link('/topic/cementing-guide', 'Cement the cup', 'Step by step'),
      link('/topic/thr-bearings-guide', 'Bearings', 'Plastic, ceramic and metal'),
      link('/topic/thr-stability-guide', 'Stability', 'Cup and stem together'),
      link('/topic/constraint-principles-guide', 'Dual mobility and constrained liners'),
    ] }
  ]
});
