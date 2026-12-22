import { APLEY_FIG as APLEY, CAMPBELL_HIP_FIG as CAMPBELL, MEASURE_FIG as MEASURE } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, p, pack, pearl, quickFig, remember, sequence, table, warn } from './kit';

export const hipXray = pack({
  id: 'hip-xray-guide', title: 'Hip X-ray', place: 'hipBasics', updated: '2026-12-23',
  summary: 'Is the film good, which lines to draw, what is normal, and what to look for before a hip replacement',
  aliases: ['AP pelvis', 'hip radiograph', 'teardrop', 'ilioischial line', 'Kohler line', 'sourcil', 'Shenton line', 'centre edge angle', 'Wiberg angle', 'Tonnis angle', 'neck shaft angle', 'crossover sign', 'acetabular retroversion', 'protrusio', 'coxa profunda', 'joint space width', 'crescent sign', 'Judet views', 'magnification'],
  badges: ['Measurements', 'Campbell', 'Apley'],
  basis: 'Measurements in MSK Radiology ch. 12 · Campbell ch. 3, p. 203 · Apley ch. 6 and 19',
  tagline: 'First ask if the film is straight. Then draw three lines and measure two angles. Most of the answer is there.',
  stats: [
    ['15–20°', 'Turn the legs inward', 'op', 'This cancels the forward turn of the neck. Without it the neck looks short and the offset looks small.'],
    ['1–3 cm', 'Coccyx tip above the pubis', 'info', 'And it must point at the middle of the pubis. If not, the pelvis is tilted or turned and the lines mislead you.'],
    ['Over 25°', 'Normal centre-edge angle', 'ok', 'It tells you how much roof covers the head. Under 20 degrees is dysplasia.'],
    ['Under 2.5 mm', 'Joint space: probable arthritis', 'danger', 'Under 1.5 mm is definite arthritis. Normal is about 4 mm at the top of the hip.']
  ],
  look: ['AP pelvis with both hips and upper femurs, and a lateral of the bad hip.', 'Teardrop, ilioischial line, roof, head, neck, canal.'],
  act: [
    ['Order a pelvis, not a single hip.', 'A beam centred on one hip changes how the socket looks. You also need the other hip to compare length and offset.'],
    ['Draw the line between the two teardrops.', 'It is the most reliable base line for leg length and cup angle.'],
    ['Look for the cause, not only for arthritis.', 'Dysplasia, protrusio, an old fracture or a dead head each changes the operation.']
  ],
  flags: [
    ['Bone eaten away under the cartilage on both sides: think of infection.', 'Campbell advises blood tests and aspiration before any replacement.'],
    ['Normal film, but the pain is real and there is a risk factor: order an MRI.', 'Early necrosis and a hidden neck fracture do not show on an X-ray.']
  ],
  numbers: ['Neck-shaft angle: 125 to 135 degrees.', 'Usual magnification of a pelvic film: about 20%.'],
  key: [
    ['A turned or tilted pelvis makes false signs.', 'With more forward tilt the socket looks retroverted. With a beam centred on the hip, the socket looks too deep.'],
    ['The teardrop is the lowest point of the true socket.', 'The bottom of the cup should sit at this level. It is there even when the rest of the hip is destroyed.'],
    ['Head past the ilioischial line: protrusio.', 'If only the floor of the socket crosses the line, it is coxa profunda.'],
    ['The posterior rim should pass through the centre of the head.', 'If it runs medial to the centre, the back wall is short, as in true retroversion.'],
    ['In necrosis the joint space stays normal for a long time.', 'The bone dies, not the cartilage. In arthritis the space goes first.'],
    ['The tip of the trochanter is level with the centre of the head.', 'Use it to see a varus or valgus neck at one glance.']
  ],
  glance: [
    cards('Three lines', ['Move', 'Teardrop line', 'Level of the pelvis. Leg length.', 'ok'], ['ArrowLeftRight', 'Ilioischial line', 'Is the head too deep?', 'warn'], ['Waves', 'Shenton', 'Smooth arc. Broken if the head has moved up.', 'info']),
    sequence('Read it in this order', 'Is the film straight?', 'Lines', 'Joint space', 'Head: round or flat?', 'Roof: covered or not?', 'Neck, canal and walls', 'Other hip and spine'),
    dodont(['Compare with the other side', 'Use a marker of known size', 'Repeat a turned film'], ['Judge the wall thickness from the AP', 'Measure with the leg turned outward', 'Accept a film without the upper femur'])
  ],
  mistakes: [
    ['Measuring offset on a leg that lies in external rotation', 'Offset looks smaller than it is, and you plan too little.', 'Turn the leg inward. If it cannot turn, template the other hip.'],
    ['Calling a normal film “normal hip” in a patient on steroids', 'Necrosis is found after the head has collapsed.', 'Order an MRI.'],
    ['Judging a socket from a single-hip view', 'The socket looks deeper and more anteverted than it is.', 'Order an AP pelvis, centred in the midline.']
  ],
  from: 'Measurements ch. 11 and 12, pp. 424 and 461–503; Campbell ch. 3, pp. 202–204; Apley ch. 6 and 19.',
  refs: ['measure-msk-ch12', 'campbell-2021-ch3', 'apley10-ch19', 'apley10-ch6'],
  verify: [
    'For the coccyx to pubis distance, the measurement textbook gives 1 to 3 cm and Apley gives 1 to 2 cm.',
    'Acetabular roof (Tönnis) angle: the book calls more than 10 degrees dysplasia in the table and more than 12 degrees in the text.',
    'The point “infection if bone is eroded” is from Campbell, who writes of the acetabulum or the femoral head.',
    'Normal joint space varies between people from about 3 to 8 mm. Compare with the other hip.'
  ],
  parts: [
    { id: 'film', title: 'Is the film good enough?', blocks: [
      p('A bad film gives a good-looking wrong answer. Spend ten seconds on this.'),
      table('Check', ['Look at', 'Good', 'If not'], [
        ['Coccyx and pubis', 'In one line, 1 to 3 cm apart', 'Turned or tilted pelvis'],
        ['Obturator holes', 'Same size', 'Turned pelvis'],
        ['Lesser trochanter', 'Only the tip shows', 'Leg is turned outward'],
        ['Lower edge', 'Upper femur well seen', 'You cannot plan the stem'],
        ['Marker', 'At the level of the bone', 'Size cannot be trusted']
      ], 'Measurements ch. 12, pp. 461–466; Campbell ch. 3, p. 203.'),
      facts(
        ['The leg must be turned inward by 15 to 20 degrees.', 'The neck points forward by about that much. Turned inward, it lies flat on the film and shows its true length.'],
        ['The marker must lie as far from the film as the bone does.', 'Things nearer to the X-ray tube look bigger. Between the upper thighs is a good place.'],
        ['In dysplasia, add a CT.', 'It shows how much front and back wall is left, and how far the neck is twisted.'],
        ['After an old socket fracture, add oblique (Judet) views or a CT.', 'A defect in the back wall hides behind the head on an AP film.']
      ),
      link('/topic/hip-anatomy-guide', 'Hip anatomy', 'Where these lines come from')
    ] },
    { id: 'lines', title: 'Lines and landmarks', blocks: [
      quickFig('measure-12-1-landmarks', 'Left: the roof from T to E, the centre of the head C, and the lowest point I at the teardrop. Right: the front rim A and the back rim P. They must not cross.', MEASURE('12.1', '461')),
      table('What each line tells you', ['Line', 'Normal', 'Abnormal means'], [
        ['Ilioischial (Köhler)', 'Medial to the socket floor', 'Floor crosses: profunda. Head crosses: protrusio'],
        ['Front and back rims', 'Do not cross', 'Crossing: retroversion'],
        ['Shenton', 'Smooth arc', 'Broken: the head has moved up'],
        ['Trochanter tip', 'Level with the head centre', 'High: varus or dislocation'],
        ['Teardrop line', 'Same height on both sides', 'Tilt or length difference']
      ], 'Measurements ch. 11 and 12.'),
      fig('measure-11-3-shenton', 'Shenton’s line: from the medial neck to the top of the obturator hole in one smooth arc. The drawing is of a child, but the line is used at every age.', MEASURE('11.3', '424')),
      fig('measure-12-4-crossover', 'The front and back rims cross. This socket faces backward.', MEASURE('12.4', '467')),
      fig('measure-12-23-protrusio', 'Protrusio. The head has passed the ilioischial line.', MEASURE('12.23', '487'))
    ] },
    { id: 'angles', title: 'Angles that matter', blocks: [
      fig('measure-12-7-ce-angle', 'The centre-edge angle. One line goes straight up from the centre of the head, the other to the edge of the roof. If the dense roof ends before the bone does, use the end of the dense roof (right).', MEASURE('12.7', '471')),
      table('Coverage and shape', ['Angle', 'Normal', 'Abnormal'], [
        ['Centre-edge', 'Over 25°', 'Under 20° dysplasia. Over 44° protrusio'],
        ['Roof slope (Tönnis)', '0 to 10°', 'Over 10° dysplasia. Under 0° over-coverage'],
        ['Neck-shaft', '125 to 135°', 'Under 125° varus. Over 140° valgus'],
        ['Socket anteversion (CT)', '15 to 20°', 'Backward: impingement, arthritis']
      ], 'Measurements ch. 12, pp. 466–503.'),
      how(
        ['Find the centre of the head', 'Fit a circle on the head.', 'Both angles start here.'],
        ['Draw a line through both centres', 'This is the horizontal.', 'It corrects a tilted patient.'],
        ['Go straight up from the centre', 'At a right angle to the first line.', 'Not along the edge of the film.'],
        ['Go to the edge of the dense roof', 'Read the angle between the last two.', 'The dense roof is the part that carries load.']
      ),
      fig('measure-12-35-neck-shaft', 'The neck-shaft angle.', MEASURE('12.35', '503')),
      pearl('A varus neck has a lot of offset. A normal stem will lose it. A valgus neck has little offset, and a high-offset stem will make it tight.')
    ] },
    { id: 'disease', title: 'What disease is this?', blocks: [
      fig('measure-12-3-joint-space', 'Joint space: measure it at the top (S), at the edge of the fossa (A) and at the medial side (M).', MEASURE('12.3', '463')),
      ifthen('Read the pattern', [
        ['Space lost at the top, osteophytes, cysts', 'Osteoarthritis', 'The top carries most of the load.'],
        ['Space lost evenly, thin bone, few osteophytes', 'Inflammatory arthritis', 'The synovium attacks all the cartilage at once.'],
        ['Space normal, head dense or flat', 'Osteonecrosis', 'The bone fails first.'],
        ['Shallow roof, head pushed out', 'Dysplasia', 'Too little roof, too much load at the edge.'],
        ['Head deep in the pelvis', 'Protrusio', 'Soft bone lets the head sink. It is common in rheumatoid disease.'],
        ['Space lost fast, bone eaten', 'Infection until proven otherwise', 'Do blood tests and aspirate.']
      ], 'Apley ch. 6 and 19; Campbell ch. 3, pp. 202 and 233.'),
      fig('apley-19-32-hip-oa-xray', 'Osteoarthritis: narrow space, osteophytes, dense bone, and a large cyst in the roof.', APLEY('19.32', '554')),
      fig('apley-19-47-inflammatory', 'Inflammatory arthritis: the space is lost and there are cysts around the joint.', APLEY('19.47', '561')),
      fig('apley-6-5-avn-xrays', 'Osteonecrosis: crescent line, then a dense band with a round head, then collapse.', APLEY('6.5', '110')),
      fig('apley-19-39-dysplasia-oa', 'Dysplasia on both sides with arthritis. The roof is short and the head sits high.', APLEY('19.39', '557')),
      fig('camp-hip-3-81-protrusio', 'Primary protrusio (Otto pelvis) in a woman of 52. The head has moved past the ilioischial line.', CAMPBELL('3.81', '233'))
    ] },
    { id: 'plan', title: 'Reading the film for a THR', blocks: [
      p('Now read the film like a surgeon. You are looking for trouble that you can prepare for.'),
      table('Find it now, not in theatre', ['Look at', 'Why'], [
        ['Medial osteophyte', 'It hides the true floor. The cup ends up too lateral'],
        ['Roof defect', 'You may need a graft or an augment'],
        ['Canal shape (Dorr)', 'Funnel, normal or stovepipe: it guides the stem'],
        ['Narrow or bowed canal', 'A small, short or special stem'],
        ['Old metal', 'Have the right screwdrivers'],
        ['Leg length and offset', 'Set the target before you cut']
      ], 'Campbell ch. 3, pp. 203 and 230.'),
      fig('camp-hip-3-80-deepening', 'Learn from this one. A, arthritis with a thick medial osteophyte. B, it was left behind, so the cup sits too far lateral and hangs on an osteophyte.', CAMPBELL('3.80', '233')),
      warn('You cannot judge the thickness of the medial wall from an AP film. If it matters, get a CT.'),
      remember(['TIP to CENTRE', 'The tip of the trochanter is level with the centre of the head.'], ['TEARDROP never lies', 'It survives when the rest of the hip is destroyed. Use it as your base.'], ['SPACE first or BONE first', 'Space lost first: arthritis. Bone lost first: necrosis.']),
      link('/topic/templating-guide', 'Templating', 'Turn this film into a plan'),
      link('/classifications/dorr', 'Dorr types', 'Canal shape'),
      link('/classifications/crowe', 'Crowe classification', 'Dysplasia by height'),
      link('/classifications/tonnis', 'Tönnis grades', 'Arthritis on the film')
    ] }
  ]
});
