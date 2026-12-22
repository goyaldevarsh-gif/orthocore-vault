import { CAMPBELL_HIP_FIG as CAMPBELL, HOPPENFELD_EXAM_FIG as HEXAM } from '../courtesy';
import { cards, dodont, facts, fig, ifthen, link, p, pack, pearl, quickFig, remember, sequence, table, warn } from './kit';

export const hipBiomechanics = pack({
  id: 'hip-biomechanics-guide', title: 'Hip Biomechanics', place: 'hipBasics', updated: '2026-12-23',
  summary: 'Why the hip carries three times the body weight, what offset and version do, and how a replacement copies or changes them',
  aliases: ['joint reaction force', 'abductor lever arm', 'offset', 'femoral offset', 'centre of rotation', 'hip centre', 'version', 'anteversion', 'combined anteversion', 'jump distance', 'head neck ratio', 'impingement', 'stress shielding', 'Wolff law', 'Trendelenburg', 'torsion of stem', 'low friction arthroplasty', 'walking stick'],
  badges: ['Campbell', 'Hoppenfeld', 'Apley'],
  basis: 'Campbell ch. 3, pp. 179–186 · Hoppenfeld, Physical Examination ch. 6',
  tagline: 'The hip is a seesaw with one short arm. The abductors pull hard on that short arm, and the joint pays for it.',
  stats: [
    ['3×', 'Body weight on the hip in walking', 'danger', 'It is the body weight plus the pull of the abductors. Straight leg raising in bed loads the hip about as much.'],
    ['2.5 : 1', 'Body lever to abductor lever', 'warn', 'The body weight has the long arm. So the abductors must pull with 2.5 times the body weight to keep the pelvis level.'],
    ['4 : 1', 'The same ratio in an arthritic hip', 'danger', 'A short neck, a lost head or a leg fixed in external rotation shortens the abductor arm even more.'],
    ['30%', 'Less load, in theory, if both arms are equal', 'ok', 'This was Charnley’s idea: move the socket inward and the trochanter outward.']
  ],
  look: ['Long arm: body weight, from the midline to the hip centre.', 'Short arm: the abductors, from the hip centre to the trochanter.'],
  act: [
    ['Give back the offset.', 'Offset is the abductor arm. More of it means less muscle pull, less joint load and better soft tissue tension.'],
    ['Give back the hip centre, and do not leave the cup lateral.', 'A lateral cup makes the body lever longer.'],
    ['Teach the patient to hold the stick in the opposite hand.', 'The stick helps the abductors from a long way off, so a small push saves a lot of joint load.']
  ],
  flags: [
    ['A loose hip after a perfect X-ray: think of lost offset.', 'The leg can be equal in length and still have slack abductors.'],
    ['Skirted heads: avoid them if you can.', 'The skirt makes the neck thicker, and the neck then hits the cup early.']
  ],
  numbers: ['Jump distance is about half of the head diameter.', '28 to 32 mm head: about 8 degrees more flexion in a computer model.'],
  key: [
    ['In one-leg stance the hip carries about three times the body weight.', 'Two forces press on it: the body weight and the abductor pull that balances it.'],
    ['Offset is the distance from the centre of the head to the axis of the femur.', 'It is set mostly by the stem design, not by the neck length alone.'],
    ['Offset pushes the leg sideways. Neck length also makes it longer.', 'So do not cure a loose hip only with a longer neck. The leg gets too long.'],
    ['Range before impingement depends on the head-to-neck ratio.', 'A big head on a thin neck moves further before the neck hits the rim.'],
    ['A stem in the bone takes the load away from the bone around it.', 'The upper femur then thins. This is stress shielding.'],
    ['Loads also twist the stem.', 'Rising from a chair and climbing stairs push the head backward. So the stem must be stable in rotation, not only in length.']
  ],
  glance: [
    cards('Three things that you can change', ['ArrowLeftRight', 'Offset', 'Muscle tension without extra length.', 'ok'], ['Ruler', 'Neck length', 'Tension, but also leg length.', 'warn'], ['CircleDot', 'Head size', 'More range, longer jump.', 'info']),
    sequence('Lost offset leads to', 'Short abductor arm', 'Muscles pull harder', 'More joint load and wear', 'Limp', 'Loose, unstable hip'),
    dodont(['Template the offset on the other hip', 'Use a high-offset stem for a varus hip', 'Keep the bone below the cartilage in the socket'], ['Chase stability with neck length only', 'Leave the cup on lateral osteophytes', 'Use a skirted head without need'])
  ],
  mistakes: [
    ['Making the neck longer because the hip is loose', 'The hip is stable, but the leg is too long.', 'Check the offset first. Use a stem with more offset.'],
    ['Reaming the socket deep to copy Charnley', 'Bone is lost and the cup sits too far inward.', 'Go only as deep as you need to cover the cup. Keep the subchondral bone.'],
    ['Thinking that bed rest removes all load', 'Lifting a straight leg in bed loads the hip almost as much as walking.', 'Tell the patient and the physiotherapist, when the load must be low.']
  ],
  from: 'Campbell ch. 3, pp. 179–186; Hoppenfeld ch. 6, p. 164.',
  refs: ['campbell-2021-ch3', 'hoppenfeld-exam-hip', 'apley10-ch19'],
  verify: [
    'The abductor pull of 4 times body weight in arthritis, and the three kilograms saved for each kilogram lost, are our own sums from the lever ratios in Campbell.',
    'Loads of about three times the body weight are calculated for one-leg stance in walking (Campbell). Running and stumbling give higher values. We did not quote a number, because the pages that we read give none.',
    'Why the stick goes in the opposite hand is explained with mechanics. The advice itself is in the app’s sources (NICE, Apley).',
    'Gain of 8 degrees with a 32 mm head comes from a computer model (Barrack, quoted in Campbell).'
  ],
  parts: [
    { id: 'seesaw', title: 'The seesaw: why 3 times body weight', blocks: [
      p('Stand on one leg. Your body wants to fall towards the lifted side. The gluteus medius of the standing leg pulls the pelvis level. The hip is the pivot between them.'),
      quickFig('camp-hip-3-1-lever-arms', 'A, the normal hip. The body weight has the long arm, the abductors the short one. B, a deeper socket shortens the long arm, and a stem with more offset lengthens the short arm. C, the older way: the trochanter is cut and fixed further out and down.', CAMPBELL('3.1', '179')),
      table('Do the sum', ['', 'Normal', 'Arthritis'], [
        ['Body arm : abductor arm', '2.5 : 1', '4 : 1'],
        ['Abductor pull', '2.5 × body weight', '4 × body weight'],
        ['Load on the joint', 'About 3 × body weight', 'Higher']
      ], 'Campbell ch. 3, p. 180.'),
      facts(
        ['An arthritic hip makes its own load worse.', 'The neck shortens and the leg turns outward, so the trochanter moves back. Both shorten the abductor arm.'],
        ['The patient leans over the bad hip.', 'This brings the body weight closer to the hip and shortens the long arm. The lurch is a clever trick, not a bad habit.'],
        ['Losing weight helps more than it seems.', 'Each kilogram lost comes off the hip about three times.']
      ),
      fig('hoppexam-6-56-trendelenburg', 'Left, normal: the pelvis stays level or rises on the lifted side. Right, positive: the pelvis drops, because the abductors of the standing leg are weak.', HEXAM('56', '164'))
    ] },
    { id: 'offset', title: 'Offset and neck length', blocks: [
      p('Offset is the most useful word in hip replacement. Picture a clothes line. Move the pole sideways and the line gets tight. Lift the pole and it also gets tight, but now everything is higher.'),
      fig('camp-hip-3-6-stem-features', 'Read the stem. Head-stem offset is the sideways distance. Vertical height is the distance up from the lesser trochanter.', CAMPBELL('3.6', '184')),
      ifthen('The trial hip is…', [
        ['Loose, leg short', 'Longer neck', 'It adds both length and offset.'],
        ['Loose, leg equal', 'More offset, same length', 'It tightens the abductors without making the leg longer.'],
        ['Tight, leg long', 'Shorter neck, or seat the stem deeper', 'First check that the cup is not too low.'],
        ['Trochanter hits the pelvis', 'More offset, and remove osteophytes', 'Bone hits bone when the femur sits too close.']
      ], 'Based on Campbell ch. 3, pp. 184–185 and 257–261.'),
      fig('camp-hip-3-9-offset', 'Two ways to build more offset. A, a lower neck angle, which also lowers the head. B, the neck starts more medially, which leaves the height alone.', CAMPBELL('3.9', '185')),
      warn('More offset also bends and twists the stem more. This matters for small stems and heavy patients.'),
      link('/topic/instability-dislocation-guide', 'Instability and dislocation', 'What happens when tension is wrong')
    ] },
    { id: 'head', title: 'Head size, neck and impingement', blocks: [
      p('A hip dislocates in two steps. First the neck hits the rim. Then the head is levered out over the edge.'),
      fig('camp-hip-3-11-head-rom', 'Step one. With the same neck, a bigger head moves further before the neck hits the rim.', CAMPBELL('3.11', '186')),
      fig('camp-hip-3-12-jump', 'Step two. A bigger head must climb further before it gets out. This is the jump distance.', CAMPBELL('3.12', '186')),
      table('What makes the range bigger?', ['Helps', 'Harms'], [
        ['Larger head', 'Skirt on the head'],
        ['Thin or trapezoid neck', 'Thick round neck'],
        ['No osteophytes on the rim', 'Raised liner in the wrong place'],
        ['Cup and stem well turned', 'Cup too steep or too flat']
      ], 'Campbell ch. 3, pp. 185–186.'),
      fig('camp-hip-3-8-head-neck', 'Left, no skirt. Right, a skirted head: the collar makes the neck thicker.', CAMPBELL('3.8', '185')),
      pearl('Above 38 mm a bigger head gives no more range, because bone hits bone first (Burroughs, quoted in Campbell).')
    ] },
    { id: 'stem', title: 'What the stem feels, what the bone feels', blocks: [
      fig('camp-hip-3-2-torsion', 'A, in standing the load bends the stem inward. B, with the hip bent, as in rising from a chair, the load pushes the head backward and twists the stem.', CAMPBELL('3.2', '180')),
      facts(
        ['Bone follows load (Wolff’s law).', 'Load it and it stays strong. Rest it and it thins.'],
        ['A thick stem is much stiffer than a thin one.', 'Bending stiffness goes up with the fourth power of the diameter. A little thicker is a lot stiffer.'],
        ['Titanium is less stiff than cobalt-chrome.', 'So it leaves more load for the bone, and is used for most cementless stems.'],
        ['Stress shielding looks bad, but seldom hurts.', 'The upper femur is grey and thin on the X-ray. It matters most at a revision.']
      ),
      fig('camp-hip-3-4-stress-shielding', 'A, soon after a fully coated stem. B, two years later the upper cortex is thinner, because the load now goes in lower down.', CAMPBELL('3.4', '182')),
      remember(['LOAD = LIFE', 'Bone that carries load lives. Bone that is shielded fades.'], ['OUT, not UP', 'To tighten a hip without making the leg longer, go out (offset), not up (length).'], ['BIG head, THIN neck', 'More range and a longer jump.'])
    ] }
  ]
});
