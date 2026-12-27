import { INSALL_FIG as INSALL } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, otTips, p, pack, pearl, quickFig, remember, sequence, table, warn } from './kit';

export const advMidflexion = pack({
  id: 'adv-midflexion-guide', title: 'Mid-Flexion Instability and Gap Mismatch', place: 'kneeAdvanced', updated: '2026-12-23',
  summary: 'The knee is tight straight and tight at 90 degrees, but loose on the stairs. Why a raised joint line does this, how to find it, and how to prevent it',
  aliases: ['mid flexion instability', 'midflexion laxity', 'mid-range instability', 'joint line elevation', 'raised joint line', 'loose at 30 degrees', 'gap mismatch', 'giving way on stairs after TKR', 'single radius', 'J curve', 'sMCL isometry', 'recut distal femur', 'flexion instability'],
  badges: ['Insall & Scott', '10-knee laboratory study'],
  basis: 'Insall & Scott ch. 154 (Victor and Luyckx), pp. 1740–1749 · ch. 150',
  tagline: 'You test the knee at 0 and 90. The patient lives between them. If the medial joint line went up, the medial ligament is slack in the middle, although both your gaps were perfect.',
  stats: [
    ['15–60°', 'Where the knee is loose', 'info', 'Most daily activity loads the knee here, not in full extension.'],
    ['+64%', 'More side play at 30° after raising the joint line by 2 mm', 'warn', 'Ten knees in the laboratory. The gaps at 0 and 90 were kept equal with a thicker insert.'],
    ['+111%', 'More side play at 30° after raising it by 4 mm', 'danger', 'The play has more than doubled, and still nothing is felt at 0 or at 90.'],
    ['+95%', 'More side play at 60° after raising the joint line by 4 mm', 'warn', 'At 60 degrees the play rose by 5.5 degrees. At 90 and 120 degrees there was no significant difference (Insall & Scott ch. 154).']
  ],
  look: ['Going down stairs needs the handrail? Knee gives way getting out of a car?', ['Swelling that keeps coming back?', 'Every small slip irritates the lining. Effusion and synovitis are typical.']],
  act: [
    ['Test side play at 0, 30, 60 and 90.', 'At 0 the posterior capsule holds the knee, even if a collateral is weak. At 30 only the collateral holds.'],
    ['Put back exactly what you take away on the medial side.', 'Medial bone cut plus lost cartilage should equal the metal, at the end and at the back.']
  ],
  flags: [
    ['A thicker insert does not repair a raised joint line.', 'It fills 0 and 90. The slack in the middle stays.'],
    ['Do not recut the distal femur as a first answer to a tight extension gap.', 'Each recut lifts the joint line. First remove posterior osteophytes and free the capsule.']
  ],
  numbers: ['A usual distal medial cut is 9 mm, the same as the metal.', 'Normal knee, side play: 2.2° straight, 5.7° at 30°, 8° at 90°.'],
  key: [
    ['The medial side is the anchor of the knee.', 'The medial ligament hardly changes its length in bending, and the medial condyle rolls round a fixed centre. The lateral side is allowed to be looser.'],
    ['Equal gaps do not prove a stable knee.', 'The gaps are two photos. The patient uses the whole film.'],
    ['Wear on the medial condyle lifts the joint line by itself.', 'The jig sits on the most distal point. If the medial cartilage and bone are gone, the jig sits higher and cuts too much.']
  ],
  glance: [
    sequence('How it happens', 'Medial side worn', 'Jig sits higher', 'Cut is too high', 'Thicker insert hides it', 'Loose at 30–60°'),
    cards('Three looseness types', ['Activity', 'Loose straight', 'Extension gap too big, or thin insert', 'warn'], ['RotateCw', 'Loose bent', 'Flexion gap too big', 'warn'], ['ArrowUp', 'Loose in the middle', 'Joint line lifted, both gaps equal', 'danger']),
    dodont(['Measure the medial cuts', 'Test at 30 and 60', 'Clear the posterior side before recutting'], ['Judge only at 0 and 90', 'Chase looseness with a thicker insert', 'Downsize the femur and then add plastic'])
  ],
  mistakes: [
    ['Testing side play only with the knee fully straight', 'The tight posterior capsule hides a loose medial ligament.', 'Unlock the knee: bend it 20 to 30 degrees and test again.'],
    ['Smaller femur, higher cut, thicker insert', 'Balanced at 0 and 90, sloppy in the middle.', 'Keep the size and the height of the medial condyle. Balance with soft tissue at the back.'],
    ['Telling the patient that all is fine because the X-ray is fine', 'Months of giving way and swelling.', 'Compare the joint line with the old film or the other knee.']
  ],
  from: 'Insall & Scott ch. 154, pp. 1740–1749.',
  refs: ['insall-6e-ch154', 'insall-6e-ch150'],
  verify: [
    'The percentages come from 10 knees in the laboratory with one single-radius implant. The authors expect the same effect with other designs, but the size of the effect can differ.',
    'The chapter defines true mid-flexion instability as looseness between 15 and 60 degrees although both gaps are equal. Other authors use the word more loosely.'
  ],
  parts: [
    { id: 'what', title: 'What it is', blocks: [
      p('Hold a tent by its two end poles. Both ends are tight. But the middle can still sag. A replaced knee can be like that: firm when straight, firm at 90, and sagging in between.'),
      quickFig('insall-154-6-laxity', 'Side play in degrees. Blue: joint line at its own height. Red: 2 mm higher. Green: 4 mm higher. Look at 30 and 60 degrees.', INSALL('154.6', '1743')),
      table('Which structure holds the knee?', ['Position', 'Holds from side to side'], [
        ['Fully straight', 'Posterior capsule and corners. Hides a weak collateral'],
        ['10 to 60 degrees', 'Collateral ligaments alone'],
        ['90 degrees', 'Collaterals, plus the PCL or the post']
      ], 'Insall & Scott ch. 154, pp. 1740–1741.'),
      facts(
        ['Any gross looseness at 0 or 90 also gives looseness in the middle.', 'So first exclude the simple problems. “True” mid-flexion instability means that both gaps are fine.'],
        ['The normal knee also has more play in the middle than when straight.', '5.7 degrees at 30 against 2.2 when straight. Do not try to make it zero.']
      ),
      link('/topic/tka-gap-balancing', 'The basic gap grid: loose, tight, both')
    ] },
    { id: 'why', title: 'Why the joint line goes up', blocks: [
      fig('insall-154-1-jig', 'A: healthy medial condyle, the cut is right. B: worn medial condyle, the jig sits higher and the new joint line is higher.', INSALL('154.1', '1741')),
      fig('insall-154-2-rotation', 'A: block in neutral. B: block turned outward round its centre. It now removes more bone from the posterior medial condyle.', INSALL('154.2', '1742')),
      table('Three small steps, one big result', ['Step', 'What it does'], [
        ['Medial cartilage and bone are gone', 'Distal cut too high'],
        ['Block turned outward round the centre', 'Too much bone from the posterior medial side'],
        ['Thicker insert to fill both', 'Gaps look equal. Joint line is now higher and further forward']
      ], 'Insall & Scott ch. 154, p. 1741.'),
      pearl('Nothing was done wrong in any single step. That is why you must add up the millimetres at the end.')
    ] },
    { id: 'model', title: 'The ligament and the circle', blocks: [
      p('The medial condyle is almost a circle. The medial ligament starts at its centre. So the ligament keeps one length while the knee bends, like the spoke of a wheel. If you move the wheel but not the start of the ligament, the spoke becomes too long or too short on the way.'),
      fig('insall-154-18-isometry', 'Joint line lifted and femur smaller. At 45 degrees the ligament goes slack. At 90 it is tight again, so the test at 90 looks normal.', INSALL('154.18', '1748')),
      table('Move the joint line by 4 mm: what happens to the medial ligament?', ['Change', 'Effect in the model'], [
        ['Only up (distal cut too high)', 'Too tight in bending, up to 7.2 mm at 140°'],
        ['Only forward (femur too small)', 'Too loose in bending, 3.8 mm at 85°'],
        ['Up and forward, thicker insert', 'Slack in the middle, 1.8 mm at 45°, then tight in deep bending']
      ], 'Geometric model. Insall & Scott ch. 154, pp. 1744–1747.'),
      facts(['The same error also limits deep bending.', 'After 90 degrees the ligament is stretched beyond its length. The patient is loose on the stairs and stiff in the squat.'])
    ], more: [
      fig('insall-154-4-insert', 'A: femur at its own height, 10 mm insert. B: smaller and higher femur, 14 mm insert. The yellow arrows show the shift.', INSALL('154.4', '1742')),
      p('A single-radius femur does not solve the problem by itself. The laboratory knees had this design, and they still became loose when the joint line was raised.')
    ] },
    { id: 'prevent', title: 'Prevent it in theatre', refs: ['insall-6e-ch154', 'insall-6e-ch150'], blocks: [
      how(
        ['Look at the medial condyle before the distal cut', 'Healthy: the jig is right. Worn: the jig sits too high by the amount of wear.', 'The jig cannot know that something is missing.'],
        ['Measure the medial distal piece and the medial posterior piece', 'Piece plus saw blade plus wear should equal the metal, often 9 mm.', 'These two pieces decide the height of the medial joint line.'],
        ['Tight in extension only?', 'First posterior osteophytes and capsule. Distal recut is the last step.', 'It gives length without touching the joint line.'],
        ['Between two femoral sizes?', 'Think about the posterior condyle. A smaller size opens the bent gap.', 'The filler for this gap is a thicker insert, and that lifts everything.'],
        ['Trial in: test at 0, 30, 60, 90', 'Gentle push from both sides, thigh supported.', 'It takes ten seconds and finds the sag.']
      ),
      ifthen('Loose at 30, fine at 0 and 90', [
        ['Still in trial, insert is thick, distal cut was generous', 'Bring the femur back down: distal augment or refix lower, then a thinner insert', 'It corrects the cause.'],
        ['The medial ligament was cut or over-released', 'Not a gap problem. Repair, or more constraint', 'No position of the metal replaces a missing ligament.'],
        ['Small change, stable at 60', 'Accept, protect, watch', 'Some play is normal.']
      ], 'Own summary of Insall & Scott ch. 150 and 154.'),
      otTips('Insall & Scott ch. 150 and 154.',
        ['Say the insert thickness aloud', 'A thick insert in a primary knee without bone loss is a warning that the joint line went up.'],
        ['Balance on the medial side', 'Let the lateral side be 1 to 2 mm looser in bending. It is like that in a normal knee.']
      )
    ] },
    { id: 'clinic', title: 'Find it in the clinic', blocks: [
      how(
        ['Ask', 'Stairs down, getting out of a car, turning. Swelling after a day of walking.', 'These load a bent knee on one leg.'],
        ['Examine', 'Side play at 0, 30 and 90. Compare with the other knee.', 'Straight and 90 can be normal.'],
        ['Film', 'Lateral and AP film. Compare joint line height with the film before surgery.', 'A higher joint line and a low patella point to the cause.'],
        ['Exclude', 'Infection first, then loosening and wrong rotation.', 'All of them can cause swelling and giving way.']
      ),
      warn('Do not offer a simple insert change for this problem. If the joint line is high, a thicker insert makes it higher.'),
      remember(['TWO PHOTOS, ONE FILM', '0 and 90 are photos. Watch the whole film.'], ['INNER SIDE FIRST', 'Give back its height distally and posteriorly.']),
      link('/topic/constraint-principles-guide', 'How much constraint?'), link('/topic/painful-arthroplasty-guide', 'The painful knee, step by step'), link('/topic/revision-tkr-guide', 'Revision TKR: where is the joint line?')
    ] }
  ]
});
