import { CAMPBELL_HIP_FIG as CAMPBELL } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, otTips, p, pack, pearl, quickFig, remember, sequence, table, warn } from './kit';

export const thrSpinopelvic = pack({
  id: 'thr-spinopelvic-guide', title: 'Hip and Spine: Cup for a Moving Pelvis', place: 'hipSurgery', updated: '2026-12-23',
  summary: 'How the pelvis rolls when you sit, what a stiff or fused spine changes, two films that tell you, and where to put the cup',
  aliases: ['posterior pelvic tilt', 'anterior pelvic tilt', 'pelvic incidence minus lumbar lordosis', 'spinopelvic', 'hip-spine', 'hip spine classification', 'sacral slope', 'pelvic tilt', 'pelvic incidence', 'lumbar lordosis', 'flatback', 'stuck sitting', 'stuck standing', 'spinal fusion and THR', 'lumbar fusion', 'stiff spine', 'functional cup position', 'ante-inclination', 'dual mobility indication', 'sit to stand X-ray'],
  badges: ['Campbell', 'EFORT 2022', 'Vigdorchik 2021', 'EFORT 2023'],
  basis: 'Campbell ch. 3, pp. 204–206 and 260 · Zagra 2022 (EFORT) · Vigdorchik 2021 (Hip-Spine Classification) · Lewinnek 1978',
  tagline: 'When you sit, the pelvis tilts posteriorly and the cup opens. If the spine is stiff, the cup stays shut. So look at the spine before you place the cup.',
  stats: [
    ['2 ×', 'Early dislocation after a spinal fusion', 'danger', 'A meta-analysis (An) quoted in Campbell. Revision is more than 3 times as common.'],
    ['11–30°', 'Normal change of sacral slope, standing to sitting', 'ok', 'This is how much the pelvis tilts posteriorly. It opens the cup for the bending thigh.'],
    ['10° or less', 'Stiff spine', 'warn', 'The pelvis does not roll. The hip must do all the bending, and the neck hits the front of the cup.'],
    ['0.7–0.8°', 'More cup anteversion for each degree of roll', 'info', 'Over a normal sit, this adds about 15 degrees of cover at the back.']
  ],
  look: ['Scar, brace, screws or old films of the lower back?', 'Can the lower back bend when the patient sits?'],
  act: [
    ['Ask every THR patient about back surgery.', 'It is the cheapest test, and it finds the group with the highest risk.'],
    ['Stiff or fused: side film standing and sitting.', 'Two films show if the pelvis moves. One film cannot.'],
    ['Stiff spine: a little more anteversion, larger head or dual mobility.', 'The cup must be open from the start, because the pelvis will not open it.']
  ],
  flags: [
    ['Long fusion plus stiff hip: talk to a hip surgeon who does these often.', 'Two safety margins are gone at the same time.'],
    ['Dislocation although the cup is in the “safe zone”: think of the spine.', 'Most early dislocations have a cup in that zone (Campbell).']
  ],
  numbers: ['Planned by spine type, 5-year dislocation was 0.8% in 2081 hips (Vigdorchik 2021).'],
  key: [
    ['The safe zone is a starting point, not a promise.', 'It was drawn from films taken lying down. Nobody dislocates lying still on a table.'],
    ['Pelvic incidence never changes in an adult.', 'It is the shape of the bone. Tilt and slope change with posture.'],
    ['Stiff spine: danger in sitting. Flat back: danger in standing.', 'Stiff: the Anterior impingement in sitting and the head dislocates posteriorly. Flat back: the cup is too open in standing and the head dislocates anteriorly.'],
    ['Offset helps here too.', 'More offset gives the thigh more room before it hits. One review suggests about 5 mm in stiff spines.']
  ],
  glance: [
    sequence('Sit down', 'Lower back bends', 'Pelvis tilts posteriorly', 'Cup opens', 'Thigh has room'),
    cards('Four spines', ['CircleCheck', '1A Normal', 'Usual cup', 'ok'], ['Lock', '1B Stiff', 'More open cup', 'warn'], ['TriangleAlert', '2A Flat back, moves', 'Careful with anteversion', 'warn'], ['Siren', '2B Flat back, stiff', 'Dual mobility', 'danger']),
    dodont(['Ask about the back', 'Film standing and sitting', 'Plan cup, head and offset together'], ['Trust one lying film', 'Add anteversion in a flat back', 'Forget the stem: the sum counts'])
  ],
  mistakes: [
    ['Same 40/15 cup for everybody', 'The fused patient sits on a low chair and the hip comes out.', 'Look at the spine first. Then choose the target.'],
    ['More anteversion in every spine patient', 'In a flat back the hip dislocates anteriorly when standing.', 'Find out which kind: stiff, or flat, or both.'],
    ['Sitting film with the patient leaning back on a chair', 'The pelvis looks stiffer or looser than it is.', 'Thighs level, back free, looking ahead.']
  ],
  from: 'Campbell ch. 3, pp. 204–206 and 260; Zagra 2022; Vigdorchik 2021; Ambrus 2023.',
  refs: ['campbell-2021-ch3', 'zagra-2022-hipspine', 'vigdorchik-2021-hipspine', 'eor-2023-spinopelvic', 'ambrus-2023-spinopelvic', 'lewinnek-1978', 'stefl-2017'],
  verify: [
    'Cup targets differ by a few degrees between Campbell (Table 3.1) and the EFORT review. Both are shown.',
    'The title of the 2021 paper by Vigdorchik is given in short form in the references. The Hip-Spine Classification (1A to 2B) was read in the abstract of the 2021 paper and in the EFORT review. The number for each cup target by group was not in the abstract.',
    'The 0.8% result (2081 hips, five-year follow-up) was checked in the abstract of Vigdorchik 2021. It has no control group. The abstract gives no dislocation rate by number of fused levels, so none is shown.',
    'How to pose the patient for the sitting film is described only briefly in the reviews. Keep it the same each time.',
    'Hip first or spine first: one study favours the hip first. The cases were not randomised.'
  ],
  parts: [
    { id: 'move', title: 'Why the pelvis moves', blocks: [
      p('Think of the pelvis as a bowl on top of two legs. When you stand, the bowl is nearly level. When you sit, it tilts posteriorly. The hip cup is part of the bowl, so it tips too, and it opens anteriorly. That gives the thigh room to bend.'),
      quickFig('camp-hip-3-40-sit-stand', 'Normal. Left standing, right sitting: the pelvis tilts posteriorly and the top of the sacrum (red) becomes flat.', CAMPBELL('3.40', '205')),
      fig('camp-hip-3-41-stiff-spine', 'Stiff spine. The red line does not change. The thigh (yellow) comes close to the anterior part of the cup.', CAMPBELL('3.41', '206')),
      table('What happens when the spine is wrong', ['Spine', 'Pelvis', 'Danger'], [
        ['Normal', 'Rolls back in sitting', 'Small'],
        ['Stiff', 'Stays as it is', 'Sitting: Anterior impingement, head dislocates posteriorly'],
        ['Flat back', 'Already tilted posteriorly in standing', 'Standing: cup too open, head dislocates anteriorly'],
        ['Very mobile', 'Rolls too much', 'Cup opens too far in sitting']
      ], 'Campbell ch. 3, p. 204; Zagra 2022.'),
      pearl('Try it now. Sit on a chair and put your hands on your pelvis. Bend forward with a straight back, then slump. You can feel the bowl tip.')
    ] },
    { id: 'words', title: 'Four words made simple', blocks: [
      table('Words on the side film', ['Word', 'In plain words', 'Changes with posture?'], [
        ['Sacral slope', 'How steep the top of the sacrum is', 'Yes. Less in sitting'],
        ['Pelvic tilt', 'How far the bowl has tilted posteriorly', 'Yes. More in sitting'],
        ['Pelvic incidence', 'Shape of the pelvis. Slope plus tilt', 'No'],
        ['Lumbar lordosis', 'Curve of the lower back, L1 to S1', 'Yes. Less in sitting']
      ], 'Campbell ch. 3, pp. 204–206.'),
      fig('camp-hip-3-42-pelvic-incidence', 'Pelvic incidence: from the hip centre to the middle of the sacrum, against a line at right angles to its top.', CAMPBELL('3.42', '206')),
      fig('camp-hip-3-39-spinopelvic', 'Neutral, tipped forward, tilted posteriorly. Orange is the front plane of the pelvis. Purple is the sacral slope.', CAMPBELL('3.39', '205')),
      remember(['INCIDENCE = SLOPE + TILT', 'If one goes up, the other goes down. The sum is fixed.'], ['FLAT BACK', 'Incidence minus lordosis is more than 10 degrees.'], ['STIFF', 'Slope changes less than 10 degrees from standing to sitting.'])
    ] },
    { id: 'test', title: 'Two films, five minutes', blocks: [
      p('Not every patient needs this. Do it for the ones below. The rest need only a question and a look at the back.'),
      facts(
        ['Earlier spinal fusion or screws.', 'The highest risk group.'],
        ['Stiff or bent back when you examine.', 'Worn discs stiffen a spine without any operation.'],
        ['Dislocation or planned revision.', 'You need to know the reason before you change the parts.'],
        ['Hip fixed in flexion with a big curve in the back.', 'The back compensates for the hip. It changes after THR.']
      ),
      how(
        ['Side film, standing', 'From L1 (or at least L3) to the upper femur.', 'You need lordosis, slope and tilt on one film.'],
        ['Side film, sitting', 'Thighs level with the floor, back free, looking ahead.', 'Leaning back rolls the pelvis and spoils the test.'],
        ['Draw the top of S1 on both', 'Measure the angle to the horizontal.', 'This is the sacral slope.'],
        ['Subtract', 'Standing slope minus sitting slope.', '10 degrees or less is stiff. 11 to 30 is normal. More than 30 is very mobile.'],
        ['On the standing film: incidence minus lordosis', 'More than 10 is a flat back.', 'The patient then stands with the pelvis tilts posteriorly.'])
      ,
      table('Put the patient in a box', ['', 'Moves (change over 10°)', 'Stiff (10° or less)'], [
        ['Normal curve', '1A', '1B'],
        ['Flat back', '2A', '2B']
      ], 'Hip-Spine Classification: Vigdorchik 2021; Zagra 2022.'),
      link('/tools/spinopelvic', 'Hip and spine calculator', 'Type the angles, get the group')
    ] },
    { id: 'cup', title: 'Where do I put the cup?', blocks: [
      table('Cup target by spine', ['Spine', 'Inclination', 'Cup / cup plus stem anteversion'], [
        ['Normal', '35–45°', '15–25° / 25–45°'],
        ['Stiff', '45–50°, older patients only for 50', '20–25° / 35–45°'],
        ['Bent forward (kyphotic)', '35–40°', '15–20° / 25–35°'],
        ['Very mobile', '35–40°', '12–20° / 25–35°']
      ], 'Campbell ch. 3, Table 3.1, p. 260. The EFORT review gives nearly the same: stiff 45°, 20–25°, sum 35–50°.'),
      ifthen('Then choose the parts', [
        ['1A', 'Usual cup, usual head'],
        ['1B', 'More open cup, larger head, offset restored', 'The anterior part needs room in sitting.'],
        ['2A', 'Do not add anteversion', 'In standing the cup is already more open.'],
        ['2B, or more than 3 levels fused', 'Dual mobility', 'All 2B hips got it in the 2021 series.'],
        ['Any group, no abductors', 'Dual mobility', 'No muscle to hold the head in.']
      ], 'Vigdorchik 2021; Zagra 2022; Campbell ch. 3, p. 205.'),
      otTips('Campbell ch. 3, pp. 205 and 216. The last tip is ours.',
        ['Fix the pelvis, then check it again', 'The numbers mean nothing if the pelvis has rolled on the table.'],
        ['Remove anterior osteophytes with extra care', 'In a stiff spine this is where the neck hits.'],
        ['Test at 90 degrees and more', 'A stiff patient bends the hip more than others when sitting down.'],
        ['Write the group on the board', '“1B, stiff” says more than “45/20”.']),
      link('/topic/constraint-principles-guide', 'Dual mobility: how it works'),
    ] },
    { id: 'who-first', title: 'Hip first or spine first?', blocks: [
      p('Both hurt. Which one do you operate on first? There is no trial. Use the patient, not the film.'),
      ifthen('A practical order', [
        ['Weak leg, or bladder trouble from the spine', 'Spine first', 'Nerves do not wait.'],
        ['Groin pain, stiff hip, short steps', 'Hip first', 'A better hip often makes the back better too.'],
        ['Not clear', 'Injection into the hip joint', 'If the pain goes, the hip is the source.'],
        ['Fusion is planned and hip is also bad', 'Discuss hip first', 'In one large study, hip first had fewer dislocations than fusion first (Malkani, quoted by Zagra).']
      ], 'Zagra 2022. The first three lines are common clinical practice.'),
      facts(
        ['A fixed bent hip changes the spine film.', 'After THR the hip straightens and the pelvis may move again. So one film before surgery is not the whole truth.'],
        ['Tell the fused patient before surgery.', 'Higher risk, no low chair, and what a dislocation feels like. It is better said before than after.']
      ),
      warn('A fusion after a good THR can also cause a dislocation. Ask the spine surgeon to send the hip for a new check.'),
      link('/topic/thr-stability-guide', 'Test stability on the table'),
      link('/topic/thr-cup-guide', 'Cup position step by step'),
      link('/topic/instability-dislocation-guide', 'It has dislocated')
    ] }
  ]
});
