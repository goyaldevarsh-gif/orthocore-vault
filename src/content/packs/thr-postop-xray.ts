import { CAMPBELL_HIP_FIG as CAMPBELL, HKB_FIG as HKB } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, p, pack, pearl, quickFig, remember, sequence, table, warn } from './kit';

export const thrPostopXray = pack({
  id: 'thr-postop-xray-guide', title: 'Read the X-ray After THR', place: 'hipAfter', updated: '2026-12-23',
  summary: 'A 10-step reading in two minutes: right film, cup angle, version, length, offset, stem, cement, zones, and what must be compared later',
  aliases: ['post-op X-ray THR', 'postoperative X-ray hip', 'cup inclination', 'cup anteversion on X-ray', 'Lewinnek', 'Gruen zones', 'DeLee and Charnley zones', 'Barrack grade', 'white-out', 'spot welds', 'pedestal', 'calcar atrophy', 'stress shielding', 'Engh', 'radiolucent line', 'stem subsidence', 'cross-table lateral', 'teardrop', 'check film THR'],
  badges: ['Campbell'],
  basis: 'Campbell ch. 3, pp. 218–226, 257–261 and 277–282 · Lewinnek 1978',
  tagline: 'Read every film in the same order. Then compare it with the last one.',
  stats: [
    ['7 + 3', 'Zones: seven at the stem (Gruen), three at the cup', 'info', 'With zones everybody speaks of the same place, also ten years later.'],
    ['40 / 15', 'Cup target: inclination and anteversion in degrees', 'ok', 'Lewinnek: plus or minus 10. It is a starting point. Spine and stem change it.'],
    ['2 mm', 'Dark line in all three cup zones means loose', 'danger', '94% of such cemented cups were loose at surgery. With one zone only 7%.'],
    ['10°', 'Turn of the leg that already fools you', 'warn', 'The stem seems to have moved, but only the leg was turned.']
  ],
  look: ['Is it a good film?', 'Is it better or worse than the last one?'],
  act: [
    ['Whole stem and cement plug on the film, in two views.', 'Cracks and holes are often below the edge of a normal pelvic film.'],
    ['Measure cup angle, leg length and offset with numbers.', '“Looks fine” cannot be compared next year.'],
    ['Keep the first good film as reference.', 'Loosening is a change. You need a start point.']
  ],
  flags: [
    ['Any change of cup position is loosening.', 'Cups that have joined with bone do not move.'],
    ['Stem sinks after months, not weeks: unstable.', 'Early settling can stop and heal. Late sinking does not.']
  ],
  numbers: ['Cement: white from wall to wall is grade A.', 'Normal dark line that is not growing: seen in half of good cementless cups.'],
  key: [
    ['One film is a photo. Two films are a story.', 'Almost every sign of loosening needs a comparison.'],
    ['A thin white line around the stem is not always bad.', 'Parallel and quiet: stable with scar tissue. Growing apart: unstable.'],
    ['Bone bridges at the end of the coating are good.', 'Called spot welds. Load goes from metal to bone there.'],
    ['Bone shelf under the tip is a warning.', 'Called pedestal. The stem moves up and down and the bone builds a floor.']
  ],
  glance: [
    sequence('Film good?', 'Cup angle', 'Cup version', 'Length', 'Offset', 'Stem in line', 'Tip and cracks', 'Cement', 'Zones', 'Compare'),
    cards('Four signs of a happy stem', ['CircleCheck', 'No sinking', 'Same height as before', 'ok'], ['Layers', 'Spot welds', 'Bone bridges', 'ok'], ['ArrowDown', 'Softer calcar', 'Load goes lower', 'info'], ['CircleDot', 'No dark line', 'At the coating', 'ok']),
    dodont(['Same leg position each time', 'Use the teardrop as landmark', 'Look at the old films'], ['Judge version on one film', 'Read without the stem tip', 'Call every line loosening'])
  ],
  mistakes: [
    ['Only the pelvis film', 'A crack at the tip is missed and breaks on day 10.', 'Film the whole stem in two planes.'],
    ['“Cup is in the safe zone, so the hip is safe”', 'The patient with a fused spine dislocates.', 'Look at the spine and the stem version too.'],
    ['Calling a softer calcar loosening', 'Unneeded worry and tests.', 'It shows that load goes in lower down. The stem is joined with bone.']
  ],
  from: 'Campbell ch. 3, pp. 257–261 and 277–282.',
  refs: ['campbell-2021-ch3', 'lewinnek-1978', 'hkb-hip-xray'],
  verify: [
    'The 10-step order is ours, made from the signs in Campbell.',
    'Follow-up dates differ between units. The follow-up topic shows the recommendations.',
    'Angles on a plain film change with pelvic tilt. CT is the reference for version.'
  ],
  parts: [
    { id: 'steps', title: 'Ten steps, two minutes', blocks: [
      how(
        ['Film', 'Both hips, whole stem, two views. Coccyx in line with the symphysis.', 'A turned pelvis changes every angle.'],
        ['Cup angle', 'Line through the teardrops, line along the cup rim. 30 to 50 degrees.', 'Steep: more wear and edge load. Flat: hits when bending.'],
        ['Cup version', 'See the next part.'],
        ['Cup on bone', 'Any gap at the floor? Is the rim covered?', 'Small gaps often fill. Compare later.'],
        ['Leg length', 'Teardrop line to the lesser trochanter, both sides.', 'The teardrop does not move when the pelvis turns a little.'],
        ['Offset', 'Middle of the head to the line of the shaft, both sides.', 'Too little: weak abductors.'],
        ['Stem line', 'In the middle, not in varus, tip not at the wall.', 'Varus loads the medial cement and the bone at the tip.'],
        ['Cracks and holes', 'Follow the calcar, then the shaft, then the tip.'],
        ['Cement or contact', 'White to the wall? 2 cm below the tip?'],
        ['Head in the middle?', 'Same distance to the cup above and below.', 'If not: liner not seated, dislocated, or later wear.'])
      ,
      fig('hkb-tha-cup-inclination-depth-height', 'Three cup checks on one film. Inclination: the angle between the line across both ischial tuberosities and the cup rim. Depth: the cup should sit against the ilioischial (Köhler) line. Height: the bottom of the cup should sit at the teardrop, so compare with the other side.', HKB('https://hipandkneebook.com/tha-chapters/2017/3/1/basic-hip-biomechanics', 'THA chapters, Basic hip biomechanics')),
      link('/topic/instability-dislocation-guide', 'A cup that is too steep'),
    ] },
    { id: 'version', title: 'Is the cup turned forward?', blocks: [
      p('On a anterior film the rim of the cup is an oval. The more open it looks, the more the cup is turned. But forward or backward? The anterior film cannot tell you.'),
      quickFig('camp-hip-3-112', 'Looks good on the anterior film. CT shows that it is turned 20 degrees backward.', CAMPBELL('3.112', '260')),
      how(
        ['Anterior film', 'If the anterior and posterior rim lie on one line, version is about zero.'],
        ['Move the beam to the hip', 'The oval gets rounder or flatter. That tells the direction.'],
        ['Side film across the table', 'You see directly if the cup opens to the front.'],
        ['Still in doubt, or dislocated', 'CT, also for the stem.', 'It is the only exact way.']
      ),
      link('/tools/cup-position', 'Cup position calculator'), link('/topic/thr-spinopelvic-guide', 'Why the spine changes the target')
    ] },
    { id: 'zones', title: 'Zones: a map of the hip', blocks: [
      quickFig('camp-hip-3-134', 'Stem: 1 at the trochanter, down the outside, 4 at the tip, up the inside to 7 at the calcar. Cup: I outside, II middle, III inside.', CAMPBELL('3.134', '278')),
      table('What each zone likes to show', ['Zone', 'Look for'], [
        ['1', 'Dark line between stem and cement: stem has come off the cement'],
        ['4', 'Crack in the cement, bone shelf, thick bone'],
        ['7', 'Broken cement, lost calcar, holes from wear'],
        ['Cup I to III', 'Dark line starts at the edge and grows to the middle']
      ], 'Campbell ch. 3, pp. 278–280.'),
      link('/classifications/gruen', 'Gruen zones'), link('/classifications/delee-charnley', 'DeLee and Charnley zones')
    ] },
    { id: 'cement', title: 'Cemented stem', blocks: [
      p('On the first film you judge the surgeon. On the later films you judge the bond.'),
      fig('camp-hip-3-135-whiteout', 'A, white from wall to wall. B, thin dark lines between cement and bone.', CAMPBELL('3.135', '279')),
      table('Barrack grade', ['Grade', 'Film', 'Meaning'], [
        ['A', 'Full white-out', 'Best'],
        ['B', 'Dark line on less than half', 'Good'],
        ['C', '50 to 99%, or a hole in the cement', 'Loosens earlier'],
        ['D', 'All around, or no cement at the tip', 'Loosens earlier']
      ], 'Campbell ch. 3, p. 278.'),
      ifthen('Later films: is it loose?', [
        ['Stem or cement has moved, or cement is broken', 'Definitely loose'],
        ['Dark line all around, nothing moved', 'Probably loose'],
        ['Dark line on more than half', 'Possibly loose. New film in some months']
      ], 'Harris and colleagues, in Campbell ch. 3, p. 278.'),
      warn('A smooth, tapered cemented stem may sink a little inside the cement in the first years. This is how it is made to work. Sinking of a stem with a collar or a rough surface is not normal.'),
      link('/topic/cementing-guide', 'Cementing complete'), link('/classifications/barrack', 'Barrack grades')
    ] },
    { id: 'cementless', title: 'Cementless stem', blocks: [
      table('Joined, resting or loose?', ['', 'Joined with bone', 'Stable with scar', 'Unstable'], [
        ['Sinking', 'No', 'No', 'Yes, goes on'],
        ['Line around the stem', 'None or little', 'Thin line, parallel to the stem', 'Wider at both ends'],
        ['Bone', 'Bridges, softer calcar', 'No thick bone', 'Thick under collar and at tip'],
        ['Patient', 'Happy', 'Mostly happy', 'Pain with the first steps']
      ], 'Engh, in Campbell ch. 3, pp. 278–279.'),
      quickFig('camp-hip-3-136-ingrown', 'Good. No dark lines, bone runs to the coating, the calcar is a little softer.', CAMPBELL('3.136', '279')),
      fig('camp-hip-3-137', 'Loose. The stem has sunk and is dark all around.', CAMPBELL('3.137', '279')),
      fig('camp-hip-3-138-pedestal', 'Bone shelf under the tip, three years after a revision. The stem moves up and down.', CAMPBELL('3.138', '280')),
      facts(
        ['Thin bone at the top after two years.', 'Stress shielding. The stiff stem carries the load to the lower femur, so the upper bone rests. It looks bad, but the stem is firm.'],
        ['Small metal beads on the first film.', 'They can come off when the stem goes in. More of them each year means movement.']
      ),
      link('/topic/implant-materials-guide', 'Stress shielding explained'),
    ], more: [
      link('/classifications/engh', 'Engh classification')
    ] },
    { id: 'cup', title: 'The cup over the years', blocks: [
      quickFig('camp-hip-3-139-cup-cemented', 'Cemented cup. After seven years it is dark all around, higher and flatter. Loose.', CAMPBELL('3.139', '281')),
      table('Cemented cup: dark line and truth', ['Zones with a dark line', 'Really loose at surgery'], [['One', '7%'], ['Two', '71%'], ['All three', '94%']], 'Hodgkinson, in Campbell ch. 3, p. 280.'),
      fig('camp-hip-3-140-cup-cementless', 'Cementless cup. After four years it stands steeper. It never joined with the bone.', CAMPBELL('3.140', '282')),
      facts(
        ['Cementless cup: a line that does not grow is common.', 'It was there in more than half of the cups that worked well.'],
        ['Head no longer in the middle?', 'The plastic is thinner above. Measure the distance on every film.']
      ),
      pearl('Put the first film and the new film side by side. Cover the new one. Say where the cup stands. Then uncover it.'),
      remember(['MOVED = LOOSE', 'For the cup, always. For the stem, when it goes on after the first months.']),
      link('/topic/hip-implant-failure-guide', 'Wear, loosening and failure')
    ] }
  ]
});
