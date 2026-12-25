import { MEASURE_FIG } from '../courtesy';
import { cards, dodont, facts, ifthen, link, pack, quickFig, sequence, warn } from './kit';

export const radShoulderMeasures = pack({
  id: 'rad-shoulder-measures-guide', title: 'Shoulder Measures: Critical Shoulder Angle, Acromial Index, Glenoid Version and Bone Loss', place: 'radShoulderElbow', updated: '2026-12-25',
  summary: 'The numbers on a true AP film and on CT that link shape to cuff tear, osteoarthritis and instability: critical shoulder angle, acromial index, neck-shaft angle, glenoid version, 20% glenoid defect',
  aliases: ['critical shoulder angle', 'csa', 'acromial index', 'acromiohumeral distance', 'glenoid version', 'glenoid retroversion', 'glenoid bone loss', 'critical size glenoid defect', 'humeral neck shaft angle', 'glenohumeral joint space', 'true ap shoulder', 'grashey view', 'shoulder measurements'],
  badges: ['Measurements ch. 8', 'Tool'],
  basis: 'Measurements in Musculoskeletal Radiology ch. 8 (Martino et al.): shoulder, sections 8.3, 8.13, 8.14, 8.15, 8.17, 8.24, 8.27',
  tagline: 'Shape predicts disease. A wide acromion and a flat glenoid go with cuff tears; a steep glenoid goes with arthritis. A missing fifth of the glenoid decides instability.',
  stats: [
    ['33.1°', 'Mean critical shoulder angle (range 26.8 to 38.6°)', 'info', 'Measurements 8.13: only 1.2° different between two healthy shoulders.'],
    ['20%', 'Glenoid length lost: the critical defect size (25% of the width, about 6 mm)', 'op', 'Measurements 8.27: predicts recurrent dislocation and failure of Bankart repair.'],
    ['0 to 8°', 'Normal glenoid retroversion on CT', 'info', 'Measurements 8.24.']
  ],
  look: [
    ['Use a true AP: the patient turned 35 to 45° so the scapula lies flat, with front and back glenoid rims on top of each other.', 'Measurements 8.3, 8.13: rotation introduces significant error.'],
    ['Check that the front and back rims of the acromion form one smooth line.', 'Measurements 8.13: the sign of a correct beam angle.']
  ],
  act: [
    ['Cuff problem: measure the critical shoulder angle and the acromial index.', 'Measurements 8.13 and 8.17.'],
    ['Instability with bone loss: CT of both glenoids, defect length and width as percentages.', 'Measurements 8.27.'],
    ['Arthroplasty planning: glenoid version on CT and the humeral neck-shaft angle.', 'Measurements 8.14 and 8.24.']
  ],
  flags: [['A flattened humeral head and glenoid wear in osteoarthritis falsely raise the acromial index.', 'Measurements 8.17.']],
  numbers: ['CSA 33.1° (26.8 to 38.6); cuff tear 38°; osteoarthritis 28.1°', 'Acromial index 0.64; cuff tear 0.73; osteoarthritis 0.60', 'Neck-shaft angle 140° (136 to 144)', 'Glenoid defect critical: 20% of length'],
  key: [
    ['The critical shoulder angle joins glenoid tilt and acromial reach in one number. It is high in cuff tears and low in osteoarthritis.', 'Measurements 8.13: Moor et al. 2013.'],
    ['The acromial index (glenoid to lateral acromion divided by glenoid to lateral humerus) is high when the acromion extends far out. It is 0.64 normally and 0.73 in full-thickness tears.', 'Measurements 8.17: Nyffeler 2006.'],
    ['A narrowed subacromial space (acromiohumeral distance) identifies cuff tear or cuff muscle degeneration with high specificity.', 'Measurements 8.3, conclusion.'],
    ['Instability after dislocation: a glenoid defect of 20% of the length (about 6 mm) is the working critical size.', 'Measurements 8.27: Yamamoto et al. 2009.']
  ],
  glance: [
    cards('Which number, which question', ['Ruler', 'Critical shoulder angle', 'Cuff tear or arthritis tendency', 'info'], ['Ruler', 'Acromial index', 'Lateral acromion reach', 'info'], ['Compass', 'Glenoid version (CT)', 'Instability and arthroplasty planning', 'ok'], ['Shield', 'Glenoid defect %', 'Bankart repair or bone block', 'op']),
    sequence('Glenoid bone loss on CT', 'Whole glenoid, en-face oblique sagittal, bone window', 'Measure length (supraglenoid tubercle to lowest point) and width at its midpoint', 'Measure the defect and give it as a % of the glenoid', 'Compare with the uninjured side; 20% of length = critical'),
    dodont(['Take a true AP with the scapula flat', 'Compare both glenoids on CT', 'Keep the arm in neutral for the film'], ['Measure on a rotated film', 'Use the index in a flat-headed arthritic shoulder without care', 'Call a 6 mm defect small'])
  ],
  mistakes: [
    ['Measuring the critical shoulder angle on a rotated film', 'Rotation of the humerus or the scapula introduces significant error.', 'Repeat a true AP with both acromion rims lined up (Measurements 8.13, 8.17).'],
    ['Using the acromial index in advanced osteoarthritis', 'A flattened head and a worn glenoid raise the index falsely.', 'Read it with the critical shoulder angle and the history (Measurements 8.17).'],
    ['Ignoring a 20% glenoid defect', 'It is the critical size that predicts failure of Bankart repair.', 'Measure it on CT and plan for bone (Measurements 8.27).']
  ],
  from: 'Measurements in Musculoskeletal Radiology ch. 8 (Martino F et al.), pp. 247 to 297',
  refs: ['rad-meas-8'],
  verify: [
    'Read in chapter 8: 8.3, 8.13, 8.14, 8.15, 8.17, 8.24 and 8.27. The book gives no single normal value for the acromiohumeral distance, so none is shown.',
    'The “more than one SD above” mark in the tool is our rule from the printed mean and SD; the book gives means and SDs, not a cut-off.',
    'Normal glenohumeral joint space is given as an average of 4.7 mm only (8.15).',
    'MRI of the cuff and labrum is on the Arthroscopy pages and is linked, not repeated.'
  ],
  parts: [
    { id: 'film', title: 'On the true AP film', blocks: [
      quickFig('rad-sh-csa', 'Critical shoulder angle: the angle between the glenoid line and a line from the lower glenoid rim to the lateral edge of the acromion.', MEASURE_FIG('8.24', '269')),
      facts(
        ['Critical shoulder angle: mean 33.1° (26.8 to 38.6°). In cuff tears 38° (29.5 to 43.5°). In osteoarthritis 28.1° (18.6 to 35.8°).', 'Measurements 8.13.'],
        ['Acromial index: 0.64 ± 0.06 normal, 0.73 ± 0.06 in a full-thickness tear, 0.60 ± 0.08 in osteoarthritis.', 'Measurements 8.17.'],
        ['Humeral neck-shaft angle averages 140° (136 to 144°). It helps planning for fracture and arthroplasty.', 'Measurements 8.14.']
      )
    ], more: [
      quickFig('rad-sh-ai', 'Acromial index: GA is the glenoid line to the lateral acromion, GH is the glenoid line to the lateral humerus. AI = GA / GH.', MEASURE_FIG('8.28', '277')),
      quickFig('rad-sh-ahd', 'Acromiohumeral distance: the shortest distance between the lower edge of the acromion (A) and the top of the humeral head (HH).', MEASURE_FIG('8.12', '247')),
      facts(
        ['Technique: upright, turned 35 to 45°, arm neutral, beam angled 10 to 15° caudally, about 100 cm and 60 to 65 kV.', 'Measurements 8.3 and 8.17.'],
        ['The average glenohumeral joint space is 4.7 mm and reflects cartilage loss in degenerative and inflammatory arthritis.', 'Measurements 8.15.']
      ),
      link('/topic/scopy-shoulder-xray-guide', 'Shoulder X-ray views')
    ] },
    { id: 'ct', title: 'On CT: version and bone loss', blocks: [
      quickFig('rad-sh-version', 'Glenoid version on CT: the angle between the line across the glenoid and the line perpendicular to the scapular axis.', MEASURE_FIG('8.36', '291')),
      facts(
        ['Glenoid version on CT in normal shoulders is 0 to 8° of retroversion.', 'Measurements 8.24.'],
        ['The critical glenoid defect is 20% of the glenoid length, about 25% of its width, or about 6 mm. It involves about 26% of the surface area.', 'Measurements 8.27.'],
        ['Compare with the uninjured glenoid for accuracy.', 'Measurements 8.27.']
      )
    ], more: [
      facts(
        ['Excessive retroversion of the glenoid component goes with poor arthroplasty results, and version changes predict instability.', 'Measurements 8.23 and 8.24.'],
        ['The defect after dislocation is mostly a fragment in about 50% and mostly erosion in about 40%.', 'Measurements 8.27.'],
        ['Use CT with 3D reconstruction. MRI is thought to be less reliable for the defect.', 'Measurements 8.27.']
      ),
      link('/topic/scopy-bone-loss-guide', 'Glenoid bone loss and Hill-Sachs: what to do'),
      link('/tools/rad-shoulder-check', 'Check your numbers: shoulder measurement tool')
    ] },
    { id: 'which', title: 'Which one, and when', blocks: [
      ifthen('Which one, and when', [
        ['Cuff symptoms, planning', 'True AP: critical shoulder angle and acromial index, then MRI for the cuff.', 'Measurements 8.13, 8.17.'],
        ['Recurrent dislocation', 'CT of both glenoids for defect %, MRI for the labrum.', 'Measurements 8.27.'],
        ['Planning shoulder replacement', 'AP for neck-shaft angle, CT for glenoid version.', 'Measurements 8.14, 8.24.'],
        ['Narrow subacromial space', 'Think cuff tear or cuff muscle degeneration: confirm on MRI.', 'Measurements 8.3.']
      ], 'Measurements in Musculoskeletal Radiology ch. 8.')
    ] }
  ]
});

export const radElbowLines = pack({
  id: 'rad-elbow-lines-guide', title: 'The Elbow Film: Lines, Baumann Angle, Fat Pads and Effusion', place: 'radShoulderElbow', updated: '2026-12-25',
  summary: 'Radiocapitellar and anterior humeral lines on the lateral, Baumann and carrying angles on the AP, how to judge a child’s supracondylar reduction, and fluid on ultrasound',
  aliases: ['radiocapitellar line', 'anterior humeral line', 'baumann angle', 'carrying angle', 'elbow xray child', 'fat pad sign', 'medial epicondylar epiphyseal angle', 'supracondylar fracture xray', 'elbow effusion ultrasound', 'elbow lines'],
  badges: ['Measurements ch. 9', 'Tool'],
  basis: 'Measurements in Musculoskeletal Radiology ch. 9 (Padrón et al.): elbow, sections 9.5, 9.6, 9.8, 9.11, 9.12, 9.17',
  tagline: 'On a true lateral two lines should pass through the capitellum. On the AP, Baumann’s angle says whether the reduction is acceptable.',
  stats: [
    ['64 to 81°', 'Normal Baumann angle (mean 72°)', 'info', 'Measurements 9.11: Williamson et al. in ages 2 to 13.'],
    ['5°', 'Difference from the other elbow that is unacceptable after fracture', 'op', 'Measurements 9.11.'],
    ['94%', 'Supracondylar fractures in which the anterior humeral line passes in front of the middle third', 'warn', 'Measurements 9.6.']
  ],
  look: [
    ['The radiocapitellar line must cross the capitellum on every view, at any angle of flexion.', 'Measurements 9.5: malalignment means dislocation.'],
    ['The anterior humeral line should cross the middle third of the capitellum.', 'Measurements 9.6.']
  ],
  act: [
    ['Insist on a true lateral: elbow flexed 90° with the thumb up.', 'Measurements 9.5 and 9.10.'],
    ['After reduction, measure Baumann’s angle and compare with the other side.', 'Measurements 9.11.'],
    ['Child under 2 with a “dislocation”: think transphyseal fracture.', 'Measurements 9.5.']
  ],
  flags: [['In a young child the capitellar ossification centre is small and may sit off-centre. The lines are unreliable before about 2.5 to 4 years.', 'Measurements 9.5 and 9.6.']],
  numbers: ['Baumann 72° (64 to 81°); difference over 5° unacceptable; over 75° after fixation = varus', 'Medial epicondylar epiphyseal angle 38.2°; good results 34 to 42°', 'Ultrasound fluid over 2 mm in front of the extended elbow'],
  key: [
    ['On a true lateral, the radiocapitellar line (through the centre of the radial neck) passes through the middle of the capitellum in all positions of flexion.', 'Measurements 9.5.'],
    ['The anterior humeral line passes through the middle third of the capitellum. In supracondylar fractures it passes in front of it, or through the front third, because the distal fragment is displaced back.', 'Measurements 9.6.'],
    ['Baumann’s angle is the angle between the capitellar physis and the long axis of the humerus. It is useful for judging reduction of a supracondylar fracture.', 'Measurements 9.11.'],
    ['In a child under 2, a transphyseal fracture is often mistaken for dislocation. The radiocapitellar relationship stays normal and the forearm shifts medially.', 'Measurements 9.5.']
  ],
  glance: [
    cards('Lateral and AP: which line, which problem', ['Ruler', 'Radiocapitellar line', 'Radial head dislocation or subluxation', 'info'], ['Ruler', 'Anterior humeral line', 'Supracondylar displacement', 'warn'], ['Compass', 'Baumann angle', 'Adequacy of reduction (varus if over 75°)', 'op'], ['Droplet', 'Fat pads and fluid', 'Effusion or occult fracture', 'info']),
    dodont(['Take a true lateral and AP', 'Compare with the other elbow', 'Use the radial neck, not the shaft, to draw the line'], ['Trust the lines under 2 years', 'Accept a Baumann angle that differs by more than 5°', 'Take a sloppy oblique as a lateral'])
  ],
  mistakes: [
    ['Reading the lines on a poor lateral', 'The anterior humeral line fails if the humerus is not truly lateral and gives false results.', 'Repeat with the elbow at 90° and the thumb up (Measurements 9.6, 9.10).'],
    ['Drawing the radiocapitellar line along the radial shaft', 'The radius bends at the tuberosity, so the line goes wrong.', 'Use only the neck and proximal radius (Measurements 9.5).'],
    ['Accepting a Baumann angle that differs from the other side by more than 5°', 'It means a rotated or tilted distal fragment.', 'Reduce again or plan treatment (Measurements 9.11).']
  ],
  from: 'Measurements in Musculoskeletal Radiology ch. 9 (Padrón M et al.), pp. 301 to 329',
  refs: ['rad-meas-9'],
  verify: [
    'Read in chapter 9: 9.5, 9.6, 9.8, 9.11, 9.12 and 9.17. Carrying-angle values differ widely between the text (11 to 14° men, 13 to 16° women) and a radiographic study (mean 9.3° men, 18.5° women), so no verdict is given by the tool.',
    'Interpretation of fat pads comes from Grainger ch. 38 (linked), not from chapter 9.',
    'Treatment of supracondylar fracture is on the Trauma pages. Not repeated.'
  ],
  parts: [
    { id: 'lateral', title: 'The lateral film: two lines', blocks: [
      quickFig('rad-el-rcl', 'Radiocapitellar line: a line through the centre of the radial neck passes through the centre of the capitellum in every degree of flexion.', MEASURE_FIG('9.9', '310')),
      facts(
        ['Radiocapitellar line: through the centre of the proximal radius. If it misses the capitellum, the radial head is subluxed or dislocated.', 'Measurements 9.5.'],
        ['Anterior humeral line: along the front of the distal humerus. It should pass through the middle third of the capitellum.', 'Measurements 9.6.'],
        ['Take the lateral with the elbow flexed 90°, thumb up and the shoulder at table level.', 'Measurements 9.5.']
      )
    ], more: [
      quickFig('rad-el-ahl', 'Anterior humeral line: normally through the middle third of the capitellum (a, b).', MEASURE_FIG('9.10', '312')),
      facts(
        ['Both lines are reliable from about 4 years; some authors say the anterior line works from 2.5 years.', 'Measurements 9.6: Herman et al.'],
        ['In lateral condylar fractures the anterior humeral line may also be abnormal, but the fracture can be subtle.', 'Measurements 9.6.']
      ),
      link('/topic/trauma-paeds-elbow-guide', 'Child elbow fractures: management'),
      link('/topic/rad-xray-views-guide', 'Fat pad signs and the plain film')
    ] },
    { id: 'ap', title: 'The AP film: Baumann, carrying angle and effusion', blocks: [
      quickFig('rad-el-baumann', 'Baumann’s angle (α): the capitellar physis against the long axis of the humeral shaft. Its reciprocal (90 minus α) is used by some.', MEASURE_FIG('9.13', '319')),
      facts(
        ['Baumann’s angle: mean 72° (SD 4°), range 64 to 81°. After reduction it should equal the other side, usually 70 to 75°. More than 75° means varus.', 'Measurements 9.11.'],
        ['A difference of more than 5° from the other elbow is unacceptable after fracture.', 'Measurements 9.11.'],
        ['Take the AP with the elbow extended, no rotation, forearm supinated.', 'Measurements 9.8 and 9.11.']
      )
    ], more: [
      quickFig('rad-el-carrying', 'Carrying angle: humero-ulnar angle and humero-elbow-wrist angle give different values.', MEASURE_FIG('9.12', '314')),
      facts(
        ['Medial epicondylar epiphyseal angle: mean 38.2°; good outcomes after reduction lie between 34 and 42°.', 'Measurements 9.12.'],
        ['Carrying angle: two methods give different numbers, and the angle is larger in females. Compare with the other side.', 'Measurements 9.8.'],
        ['On ultrasound, more than 2 mm of fluid in front of the extended elbow is a high probability of effusion or synovitis.', 'Measurements 9.17.']
      ),
      warn('Do not accept the “normal” carrying angle of a book table for a child. Compare with the other elbow.'),
      link('/tools/rad-elbow-check', 'Check your numbers: elbow measurement tool')
    ] },
    { id: 'which', title: 'Which one, and when', blocks: [
      ifthen('Which one, and when', [
        ['Painful elbow after a fall, child', 'True AP and lateral. Radiocapitellar and anterior humeral lines.', 'Measurements 9.5, 9.6.'],
        ['After reduction of a supracondylar fracture', 'AP: Baumann’s angle and the difference from the other side.', 'Measurements 9.11.'],
        ['Child under 2, appears dislocated', 'Suspect a transphyseal fracture: radiocapitellar line is normal, forearm shifted medially.', 'Measurements 9.5.'],
        ['Suspected effusion, no fracture seen', 'Ultrasound: fluid over 2 mm in front of the extended elbow.', 'Measurements 9.17.']
      ], 'Measurements in Musculoskeletal Radiology ch. 9.')
    ] }
  ]
});
