import { MEASURE_FIG } from '../courtesy';
import { cards, dodont, facts, ifthen, link, pack, quickFig, sequence, warn } from './kit';

const M6 = ['rad-meas-6'];

export const radCraniocervical = pack({
  id: 'rad-craniocervical-guide', title: 'Craniocervical Junction on X-ray: Basilar Invagination and Atlanto-occipital Dissociation', place: 'radSpine', updated: '2026-12-25',
  summary: 'Chamberlain, McGregor, McRae, Ranawat and Redlund-Johnell for basilar invagination; basion-dens, basion-axial, Powers and the dens-atlas interval for dislocation',
  aliases: ['chamberlain line', 'mcgregor line', 'mcrae line', 'ranawat', 'redlund johnell', 'basilar invagination', 'basion dens interval', 'bdi', 'bai', 'powers ratio', 'atlantoaxial subluxation', 'atlanto occipital dislocation', 'clark station', 'wackenheim', 'adi', 'craniocervical junction', 'cervical lines'],
  badges: ['Measurements ch. 6', 'Tool'],
  basis: 'Measurements in Musculoskeletal Radiology ch. 6 (Roche): cervical spine, sections 6.1 to 6.12',
  tagline: 'Two questions: has the odontoid climbed into the skull, and has the skull slipped off the atlas? Use more than one line.',
  stats: [
    ['6.6 mm', 'Odontoid tip above Chamberlain’s line: basilar invagination', 'op', 'Measurements 6.2: 6.6 mm or more is abnormal on a radiograph.'],
    ['12 mm', 'Basion-dens interval above this suggests atlanto-occipital dissociation', 'op', 'Measurements 6.11: 95% of adults measure under 12 mm.'],
    ['Under 90%', 'Sensitivity of each single line for basilar invagination in rheumatoid arthritis', 'warn', 'Measurements 6.1: Riew et al. found none of the methods more than 90% sensitive or specific.']
  ],
  look: [
    ['Find the odontoid tip. In rheumatoid arthritis it may be eroded or hidden.', 'Measurements 6.1: the tip was correctly identified in only 23 of 67 films.'],
    ['Check the basion and opisthion. On a lateral film they are often indistinct.', 'Measurements 6.1: landmarks were fully visible in 39 to 84% of films but 99.75% of CT scans.']
  ],
  act: [
    ['If the palate or odontoid is not clear, use Ranawat or Redlund-Johnell or the Clark station: they do not need the odontoid tip.', 'Measurements 6.1.'],
    ['Combine two or three methods. Any abnormal or doubtful result: CT and MRI.', 'Measurements 6.1 and 6.5.'],
    ['For suspected dissociation after trauma, go straight to CT if the landmarks are poor.', 'Measurements 6.1: CT improves sensitivity and specificity.']
  ],
  flags: [['Anterior atlanto-occipital dislocation is usually fatal. If the patient lives, recognise it early.', 'Measurements 6.10: commonest after road accidents; children are at special risk.']],
  numbers: ['Ranawat: under 15 mm men, under 13 mm women', 'Redlund-Johnell: under 34 mm men, under 29 mm women', 'McGregor: not above 4.5 mm; Powers ratio under 1; BDI under 12 mm'],
  key: [
    ['Basilar invagination is the odontoid moving up into the foramen magnum. It causes brainstem compression, and in rheumatoid arthritis sudden death has been estimated in up to 10% of patients with it.', 'Measurements 6.2: clinical relevance.'],
    ['McGregor’s line is easier to draw than Chamberlain’s on a radiograph. McRae’s line is hardest, because the foramen magnum margins are poorly seen.', 'Measurements 6.2 to 6.4: conclusions.'],
    ['Ranawat and Redlund-Johnell work when the odontoid tip is poorly seen, as with erosion in rheumatoid arthritis.', 'Measurements 6.5 and 6.7.'],
    ['Powers ratio is accurate in about a third of atlanto-occipital dislocations, and is unreliable in posterior dislocation and distraction.', 'Measurements 6.1 and 6.10: Lee et al.']
  ],
  glance: [
    cards('Basilar invagination: pick the line', ['Ruler', 'McGregor', 'Hard palate to lowest occipital point; tip not above 4.5 mm', 'ok'], ['Ruler', 'Chamberlain', 'Hard palate to foramen magnum; abnormal at 6.6 mm', 'info'], ['Bone', 'Ranawat', 'C2 pedicle to C1 line; no odontoid tip needed', 'ok'], ['Gauge', 'Redlund-Johnell', 'McGregor line to C2; no tip needed', 'ok']),
    sequence('Reading the junction on a lateral film', 'Name the landmarks: basion, opisthion, C1 arches, odontoid', 'Draw McGregor or Ranawat for vertical migration', 'Check BDI, BAI and Powers for dissociation', 'Doubt or abnormal: CT then MRI'),
    dodont(['Use two or three methods together', 'Use CT when the landmarks are poor', 'Compare flexion and extension for atlantoaxial subluxation'], ['Trust one line', 'Use a radiograph limit on a CT', 'Take a normal Powers ratio as proof'])
  ],
  mistakes: [
    ['Relying on one line for basilar invagination', 'No single method was more than 90% sensitive or specific in rheumatoid patients.', 'Combine methods and go to CT and MRI if any is abnormal (Measurements 6.1, 6.5).'],
    ['Using the odontoid tip when it is eroded', 'The tip was correctly identified in only 23 of 67 films in one study.', 'Use Ranawat, Redlund-Johnell or the Clark station instead (Measurements 6.1).'],
    ['Taking a normal Powers ratio to exclude atlanto-occipital dislocation', 'The ratio was accurate in 33% of cases and is unreliable in posterior dislocation.', 'Add BDI, BAI and CT (Measurements 6.1, 6.10).']
  ],
  from: 'Measurements in Musculoskeletal Radiology ch. 6 (Roche C), sections 6.1 to 6.12, pp. 106 to 134',
  refs: M6,
  verify: [
    'Every limit is read in chapter 6 (pdf page = printed page + 8). Limits are for radiographs unless stated; CT values are lower because there is no magnification.',
    'McGregor’s 4.5 mm is the limit printed under Fig. 6.21. The mean values in the text (3.3 mm male, 3.67 mm female on radiographs) are normal means, not cut-offs.',
    'Chamberlain: the text says abnormal is 6.6 mm or more, and its own conclusion says more than 3 mm. We show both marks (usual under 3.3, abnormal at 6.6).',
    'The rheumatoid-neck page in the Metabolic track holds the same Ranawat and Redlund-Johnell data; this page links to it and does not repeat the treatment advice.'
  ],
  parts: [
    { id: 'vertical', title: 'Vertical migration: has the odontoid climbed?', blocks: [
      quickFig('rad-cc-mcgregor', 'McGregor’s line: from the back of the hard palate to the lowest point of the occipital curve. The odontoid tip should not be more than 4.5 mm above it.', MEASURE_FIG('6.21', '119')),
      facts(
        ['McGregor’s line: hard palate to the lowest point of the midline occipital curve. The tip should not exceed 4.5 mm above it.', 'Measurements 6.3: figure caption.'],
        ['Chamberlain’s line: hard palate to the back of the foramen magnum. The tip lies within 3.3 mm in most people; 6.6 mm or more is abnormal.', 'Measurements 6.2.'],
        ['Ranawat: distance from the centre of the C2 pedicle to the transverse axis of C1. Under 15 mm in men or 13 mm in women suggests basilar invagination.', 'Measurements 6.5.'],
        ['Redlund-Johnell: McGregor’s line to the midpoint of the lower C2 endplate. Under 34 mm in men and 29 mm in women is abnormal.', 'Measurements 6.7.']
      )
    ], more: [
      quickFig('rad-cc-chamberlain', 'Chamberlain’s line, with the perpendicular distance from the odontoid tip.', MEASURE_FIG('6.20', '117')),
      quickFig('rad-cc-clark', 'Clark station: C2 divided into thirds. If the front arch of C1 lies at the middle or lower third, basilar invagination is present.', MEASURE_FIG('6.8', '110')),
      facts(
        ['McRae’s line joins the front and back of the foramen magnum. The tip should lie below it, and a perpendicular from the tip should meet the line in its front quarter. It is hard to use on a plain film.', 'Measurements 6.4.'],
        ['On MRI the cranial migration distance (McRae’s line to the back-lower corner of C2) is normally 38.7 mm and under 31.5 mm is abnormal, with a high chance of myelopathy.', 'Measurements 6.1: Dvorak et al.'],
        ['On CT the odontoid tip lies on average 1.4 mm below Chamberlain’s line and 0.8 mm below McGregor’s line.', 'Measurements 6.2 and 6.3.'],
        ['Causes: rheumatoid arthritis, Paget disease, osteomalacia, rickets, and congenital problems such as Chiari malformation, atlanto-occipital fusion, Klippel-Feil syndrome and osteogenesis imperfecta.', 'Measurements 6.2.']
      ),
      link('/topic/mbd-ra-neck-guide', 'Rheumatoid neck: what to do with the result'),
      link('/tools/ra-craniocervical', 'Ranawat and Redlund-Johnell tool')
    ] },
    { id: 'dissociation', title: 'Atlanto-occipital and atlantoaxial relationship', blocks: [
      quickFig('rad-cc-bdi', 'Basion-dens interval: the distance from the basion to the tip of the odontoid. In 95% of adults it is under 12 mm.', MEASURE_FIG('6.29', '132')),
      facts(
        ['Basion-dens interval over 12 mm is very suggestive of atlanto-occipital dissociation. On CT, 95% measure under 8.5 mm.', 'Measurements 6.11 and 6.1.'],
        ['Basion-axial interval: the basion should be within 12 mm in front of, and no more than 4 mm behind, the posterior axial line.', 'Measurements 6.12.'],
        ['Powers ratio BC divided by OA: under 1 is normal, 1 or more implies anterior dislocation.', 'Measurements 6.10.'],
        ['Atlanto-dens interval: 95% of normal adults measure 0.4 to 2.0 mm in neutral on a radiograph. Over this suggests anterior atlantoaxial subluxation.', 'Measurements 6.14.']
      )
    ], more: [
      quickFig('rad-cc-powers', 'Powers ratio: B basion, O opisthion, A back of the front arch of C1, C front of the back arch of C1. BC divided by OA should be under 1.', MEASURE_FIG('6.28', '130')),
      quickFig('rad-cc-xline', 'X-line (Lee): basion to the C2 spinolaminar junction should graze the back of the odontoid; opisthion to the back of C2 body should pass just in front of the C1 back arch.', MEASURE_FIG('6.9', '110')),
      facts(
        ['The X-line was the most accurate (75%) in one study, but did worse than BDI and BAI in a later one.', 'Measurements 6.1.'],
        ['Condylar gap over 2 mm in adults, or over 5 mm in children, is abnormal.', 'Measurements 6.1.'],
        ['Wackenheim line: the line down the back of the clivus should just touch the tip of the odontoid. It is disrupted in vertical migration and in atlanto-occipital dissociation.', 'Measurements 6.1.'],
        ['The measures work mainly for anterior dislocation. They are unreliable in posterior dislocation and in distraction.', 'Measurements 6.1.']
      ),
      link('/tools/rad-cervical-check', 'Check your measures against the limits')
    ] },
    { id: 'which', title: 'Which one, and when', blocks: [
      ifthen('Which one, and when', [
        ['Rheumatoid or Paget neck, palate and odontoid clear', 'McGregor or Chamberlain, plus Ranawat.', 'Measurements 6.1 to 6.5.'],
        ['Odontoid eroded or palate not seen', 'Ranawat, Redlund-Johnell or the Clark station.', 'Measurements 6.1: these do not need the tip.'],
        ['Trauma, suspected atlanto-occipital dislocation', 'BDI and BAI on the film, then CT if landmarks are poor.', 'Measurements 6.1 and 6.11.'],
        ['Any line abnormal or doubtful', 'CT and MRI.', 'Measurements 6.1 and 6.5.']
      ], 'Measurements in Musculoskeletal Radiology ch. 6.')
    ] }
  ]
});

export const radCspineTrauma = pack({
  id: 'rad-cspine-film-guide', title: 'The Lateral C-spine Film: Lines, Pseudosubluxation, Translation and Soft Tissue', place: 'radSpine', updated: '2026-12-25',
  summary: 'Children and adults: C1 pseudospread, C2/C3 pseudosubluxation and Swischuk’s line, translation and angulation, odontoid fracture displacement, prevertebral soft tissue',
  aliases: ['pseudosubluxation', 'swischuk line', 'c1 pseudospread', 'rule of spence', 'c spine xray', 'cervical spine film', 'translation cervical', 'prevertebral soft tissue', 'hangman fracture angulation', 'odontoid fracture displacement', 'pseudofracture c3'],
  badges: ['Measurements ch. 6', 'Tool'],
  basis: 'Measurements in Musculoskeletal Radiology ch. 6 (Roche): section 6.1, lines, landmarks and concepts',
  tagline: 'In a child, a step at C2/C3 can be normal. Swischuk’s line tells normal from injury.',
  stats: [
    ['2 mm', 'Swischuk line gap above which pseudosubluxation becomes injury', 'op', 'Measurements 6.1: more than 2 mm indicates traumatic disruption.'],
    ['3.5 mm', 'Cervical translation usually linked to instability', 'op', 'Measurements 6.1: some use 2 mm as the critical threshold.'],
    ['7 mm', 'Combined C1 offset on the open-mouth film: rule of Spence', 'warn', 'Measurements 6.1: suspects an alar or transverse ligament tear.']
  ],
  look: [
    ['In a child under 7, the atlas can overhang the axis by up to 6 mm each side on the open-mouth view.', 'Measurements 6.1: C1 pseudospread.'],
    ['Look at the back of the pharynx: swelling suggests bleeding or injury.', 'Measurements 6.1: prevertebral soft tissue.']
  ],
  act: [
    ['At C2/C3 in a child, draw Swischuk’s line from the C1 to the C3 spinolaminar junction. It should cross or come within 2 mm of the C2 line.', 'Measurements 6.1.'],
    ['Measure translation and angulation for hangman’s and facet injuries.', 'Measurements 6.1.']
  ],
  flags: [['A normal prevertebral space does not exclude significant injury.', 'Measurements 6.1.']],
  numbers: ['C2 up to 3 mm in front of C3 in a child up to 16 years', 'C3 pseudofracture: height difference 3 mm or less', 'Odontoid displacement over 5 to 6 mm: high non-union risk'],
  key: [
    ['Three normal developmental variants fool the eye in children: C1 pseudospread, C2/C3 pseudosubluxation and C3 pseudofracture.', 'Measurements 6.1.'],
    ['In pseudosubluxation the spinolaminar line is not disturbed. Swischuk’s line separates it from a hangman’s fracture.', 'Measurements 6.1.'],
    ['On CT the landmarks are seen in 99.75% of studies; on radiographs in only 39 to 84%.', 'Measurements 6.1: Dziurzynski et al.'],
    ['Prevertebral soft tissue is thicker at C2/C3 in injury. C4 and C5 vary too much with larynx and oesophagus to use.', 'Measurements 6.1.']
  ],
  glance: [
    cards('Children: three look-alikes', ['Bone', 'C1 pseudospread', 'Up to 6 mm offset on the open-mouth view under age 7', 'info'], ['Move', 'C2/C3 pseudosubluxation', 'C2 up to 3 mm in front of C3 to age 16; Swischuk line decides', 'info'], ['Triangle', 'C3 pseudofracture', 'Front and back body height differ by 3 mm or less', 'info']),
    dodont(['Draw Swischuk’s line in a child', 'Measure translation at the lower endplate level', 'Use CT when the film is unclear'], ['Call every C2/C3 step a fracture dislocation', 'Use C4 or C5 soft tissue as a sign', 'Rely on a normal soft tissue space'])
  ],
  mistakes: [
    ['Calling C2 anterior to C3 in a child an injury', 'The C2 body can lie up to 3 mm in front of C3 as a normal variant to age 16.', 'Draw Swischuk’s line: more than 2 mm from the C2 spinolaminar line is injury (Measurements 6.1).'],
    ['Reading an odontoid fracture without measuring', 'Displacement above 5 to 6 mm carries a high risk of non-union.', 'Measure displacement and angulation on the lateral or sagittal CT (Measurements 6.1).'],
    ['Trusting soft tissue width at C4 or C5', 'The larynx and oesophagus make the normal range wide.', 'Use the C2/C3 level (Measurements 6.1).']
  ],
  from: 'Measurements in Musculoskeletal Radiology ch. 6 (Roche C), section 6.1, pp. 106 to 112',
  refs: M6,
  verify: ['Only section 6.1 (the overview) was read for this page. Prevertebral thickness values in 6.30 are given in the book by level and sex but were not copied.', 'Spence’s 7 mm rule and Heller’s 8.1 mm warning disagree by design: Spence is cadaveric and radiographs magnify. Both are shown.', 'Translation threshold: 2 mm by some, 3.5 mm by most (Measurements 6.1).'],
  parts: [
    { id: 'children', title: 'Normal variants in children', blocks: [
      quickFig('rad-cc-pseudosub', 'C2/C3 pseudosubluxation: C2 may lie up to 3 mm in front of C3 to age 16. A line joining the C1 and C3 spinous process cortices should cross, or lie within 2 mm of, the C2 spinous process cortex (b, c).', MEASURE_FIG('6.2', '108')),
      facts(
        ['C1 pseudospread: offset up to 6 mm on the open-mouth view up to age 7 is normal. An offset of more than 2 mm on each side is abnormal and must be told from a true Jefferson fracture.', 'Measurements 6.1.'],
        ['C2/C3 pseudosubluxation: C2 up to 3 mm anterior to C3. The posterior spinolaminar line stays intact.', 'Measurements 6.1.'],
        ['C3 pseudofracture: a difference of 3 mm or less between front and back body height is normal. More than 3 mm is a true fracture.', 'Measurements 6.1.']
      )
    ], more: [
      quickFig('rad-cc-offset', 'C1/C2 offset: vertical lines at the lateral articular edges of C1 and C2, offsets added (A + B).', MEASURE_FIG('6.1', '107')),
      facts(
        ['Spence’s rule: a combined C1/C2 offset of 7 mm or more suggests a tear of the transverse ligament. Heller warned that radiographs overestimate; under 8.1 mm the ligament is usually intact.', 'Measurements 6.1.'],
        ['The same check can be made on coronal CT through the centres of the lateral masses.', 'Measurements 6.1.']
      )
    ] },
    { id: 'injury', title: 'Injury measures in adults and children', blocks: [
      facts(
        ['Odontoid fracture: measure sagittal displacement (front tangents of peg and body) and angulation (back tangents). Displacement over 5 to 6 mm has a high non-union risk.', 'Measurements 6.1.'],
        ['Hangman’s fracture: measure C2/C3 angulation (endplate or posterior body line) and translation.', 'Measurements 6.1.'],
        ['Translation of one cervical vertebra on the next: 3.5 mm is usually mechanical instability; some use 2 mm.', 'Measurements 6.1.']
      )
    ], more: [
      facts(
        ['Prevertebral soft tissue thickness is measured at right angles to the airway. A widened space may be from fracture, infection, haemorrhage, tumour or fluid.', 'Measurements 6.1.'],
        ['Measure at C2/C3. Flexion and extension change it by less than 1 mm.', 'Measurements 6.1: Penning.'],
        ['Radiograph ranges cannot be used on CT: there is no magnification, and CT is measured from the vertebral midpoint.', 'Measurements 6.1.'],
        ['The Spine Trauma Study Group standardised upper cervical trauma measures in 2007, but the book says validation was still awaited.', 'Measurements 6.1.']
      ),
      warn('A normal prevertebral space does not exclude a significant injury.'),
      link('/tools/rad-cervical-check', 'Check your numbers: cervical measurement tool'),
      link('/classifications/anderson-dalonzo', 'Odontoid fracture classification (Anderson and D’Alonzo)'),
      link('/classifications/effendi-hangman', 'Hangman’s fracture classification (Effendi)')
    ] },
    { id: 'which', title: 'Which one, and when', blocks: [
      ifthen('Which one, and when', [
        ['Child, C2 sits forward on C3, no neurology', 'Draw Swischuk’s line on the lateral film.', 'Measurements 6.1.'],
        ['Child under 7, wide C1 on the open-mouth view', 'Check the 6 mm limit; compare with the Spence rule only if older.', 'Measurements 6.1.'],
        ['Landmarks unclear on the film', 'CT with sagittal and coronal reformats.', 'Measurements 6.1: Dziurzynski.'],
        ['Odontoid fracture', 'Measure displacement and angulation on sagittal CT.', 'Measurements 6.1.']
      ], 'Measurements in Musculoskeletal Radiology ch. 6.')
    ] }
  ]
});

export const radLumbarSpine = pack({
  id: 'rad-lumbar-spine-guide', title: 'Thoracolumbar Spine Films: Cobb Angle, Slip Grade and Standing Films', place: 'radSpine', updated: '2026-12-25',
  summary: 'How to measure a Cobb angle, what the full-spine film needs, when a curve is scoliosis, and how to grade a slip with the Meyerding percentage',
  aliases: ['cobb angle', 'scoliosis xray', 'spondylolisthesis grade', 'meyerding', 'slip percentage', 'full spine film', 'end vertebra', 'lateral bending film', 'slip angle'],
  badges: ['Measurements ch. 4 and 7', 'Tool'],
  basis: 'Measurements in Musculoskeletal Radiology ch. 7 (Winn, Llopis, Cassar-Pullicino) 7.6 and 7.13; ch. 4 (Vanhoenacker, Verstraete) Fig. 4.6',
  tagline: 'Pick the two end vertebrae, draw the endplates, measure the angle. For a slip, divide slip by width.',
  stats: [
    ['10°', 'Cobb angle at which a structural curve is scoliosis', 'op', 'Measurements 7.6: a structural curve of 10° or more on an erect coronal film.'],
    ['3 to 5°', 'Difference clinicians use as real change', 'info', 'Measurements 7.6: many studies assume the Cobb method is reliable to 3 to 5°.'],
    ['30 to 50%', 'Slip above which children and adolescents progress and need fusion', 'op', 'Measurements 7.13: slip percentage greater than 30 to 50% has high rates of progression.']
  ],
  look: [
    ['The film must show C7 to the femoral heads and the whole rib cage, taken standing, barefoot, with feet and knees together.', 'Measurements 7.6: technique of the full-spine film.'],
    ['Use the same patient position at each follow-up film.', 'Measurements 7.6: position changes the measured angle.']
  ],
  act: [
    ['Find the top end vertebra and the bottom end vertebra of the curve, the most tilted ones.', 'Measurements 7.6.'],
    ['Draw lines along the upper endplate of the upper vertebra and the lower endplate of the lower vertebra. The Cobb angle is the angle between them, or between their perpendiculars.', 'Measurements 7.6, Fig. 7.9.'],
    ['For a slip, measure the forward slip and the width of the vertebral body, and divide.', 'Measurements ch. 4: Meyerding grade is the slip percentage.']
  ],
  flags: [['Observer error is the largest source of error in a Cobb measurement. A difference under 3 to 5° may be noise.', 'Measurements 7.6.']],
  numbers: ['Cobb 10° or more: scoliosis', 'Meyerding: 0–25% grade 1, 25–50% grade 2, 50–75% grade 3, 75–100% grade 4', 'Slip of 3 mm or more is spondylolisthesis'],
  key: [
    ['Scoliosis is a structural curve of 10° or more on the erect coronal film. The Cobb method is the accepted standard for diagnosis, follow-up and treatment planning.', 'Measurements 7.6.'],
    ['A lateral bending film tells structural from non-structural curves. A curve that does not straighten on bending is fixed.', 'Measurements 7.6, Fig. 7.10.'],
    ['Meyerding grade is the slip as a percentage of the width of the vertebral body.', 'Measurements ch. 4, Fig. 4.6.'],
    ['A slip angle over 55° goes with progressive deformity. Risk factors for progression: dysplastic type, trapezoidal L5, round sacrum.', 'Measurements 7.13.']
  ],
  glance: [
    sequence('Measure a Cobb angle', 'Standing PA and lateral full-spine film', 'Find the end vertebrae of the curve', 'Draw endplate lines (or their perpendiculars)', 'Measure the angle; note the levels and the date'),
    cards('Meyerding grade', ['Gauge', 'Grade 1', '0 to 25% slip', 'ok'], ['Gauge', 'Grade 2', '25 to 50%', 'warn'], ['Gauge', 'Grade 3', '50 to 75%', 'op'], ['Gauge', 'Grade 4', '75 to 100%', 'op']),
    dodont(['Keep the same position and room for follow-up', 'Use end vertebrae of the same level each time', 'Add lateral bending for structure'], ['Treat a 3° change as progression', 'Measure a supine MRI for slip and assume loading is the same', 'Take AP films when a PA film is possible: PA cuts breast dose a great deal'])
  ],
  mistakes: [
    ['Calling a 2° change in Cobb angle progression', 'Observer error is the largest source of error, and studies work with differences of 3 to 5°.', 'Compare the same end vertebrae in the same position and room (Measurements 7.6).'],
    ['Grading a slip on a supine MRI only', 'Supine imaging ignores axial loading, so the slip can look smaller.', 'Use a standing lateral film (Measurements ch. 4).'],
    ['Taking a film that cuts off the pelvis or neck', 'The measure needs C7 to the femoral heads and the whole rib cage.', 'Repeat with a long cassette at 180 to 200 cm (Measurements 7.6).']
  ],
  from: 'Measurements in Musculoskeletal Radiology ch. 7 (Winn N et al.), sections 7.6 and 7.13, and ch. 4, Fig. 4.6',
  refs: ['rad-meas-4', 'rad-meas-7'],
  verify: ['Ferguson angle, vertebral rotation, kyphosis and sagittal balance sections of chapter 7 were not read for this page. Link: the spinopelvic tool in Hip pages for pelvic incidence.', 'Meyerding bands come from the caption of Fig. 4.6, a different chapter from the surgical advice in 7.13.', 'The book says many studies assume clinical decisions can rest on differences of 3 to 5°. It gives no single “real change” rule, so none is shown. Its treatment advice by curve size was not read.'],
  parts: [
    { id: 'cobb', title: 'Cobb angle on the full-spine film', blocks: [
      quickFig('rad-sp-cobb', 'Cobb angle: lines along the upper endplate of the top end vertebra (T4) and the lower endplate of the bottom end vertebra (L1), or their perpendiculars: a = b.', MEASURE_FIG('7.9', '203')),
      facts(
        ['Use a standing PA and a full lateral. Cassette 30 × 90 or 30 × 120 cm at 180 to 200 cm, top at the ear canal, bottom at the iliac crest.', 'Measurements 7.6.'],
        ['The PA position reduces breast dose a great deal compared with AP.', 'Measurements 7.6.'],
        ['Scoliosis: a structural curve of 10° or more on the erect coronal film.', 'Measurements 7.6.']
      )
    ], more: [
      facts(
        ['Lateral bending films show whether a curve is fixed (structural) or straightens (non-structural).', 'Measurements 7.6, Fig. 7.10.'],
        ['The Cobb angle varies with position, room magnification and modality. Observer variation is the greatest source of error.', 'Measurements 7.6.']
      ),
      link('/tools/spinopelvic', 'Spinopelvic tool: pelvic incidence and sacral slope')
    ] },
    { id: 'slip', title: 'Spondylolisthesis: grade the slip', blocks: [
      quickFig('rad-sp-meyerding', 'Meyerding grading: the amount of slip (arrow) as a percentage of the vertebral body width, shown on a diagram and on a sagittal MRI.', MEASURE_FIG('4.6', '60')),
      facts(
        ['Grade by the percentage of slip: grade 1 is 0 to 25%, grade 2 is 25 to 50%, grade 3 is 50 to 75%, grade 4 is 75 to 100%.', 'Measurements ch. 4, Fig. 4.6.'],
        ['Spondylolisthesis is a numerical displacement of 3 mm or more, or a percentage.', 'Measurements 7.13.'],
        ['L5-S1 is the most often affected level.', 'Measurements 7.13.']
      )
    ], more: [
      facts(
        ['In children and adolescents a slip above 30 to 50% has a high progression rate and needs fusion. A slip angle above 55° goes with progressive deformity.', 'Measurements 7.13.'],
        ['MRI is done supine and ignores loading. Use a standing lateral, or upright or dynamic MRI.', 'Measurements ch. 4.']
      ),
      link('/tools/rad-meyerding', 'Slip percentage and Meyerding grade tool')
    ] },
    { id: 'which', title: 'Which one, and when', blocks: [
      ifthen('Which one, and when', [
        ['Suspected scoliosis', 'Standing PA and lateral full-spine film; Cobb angle.', 'Measurements 7.6.'],
        ['Is the curve fixed?', 'Add lateral bending films.', 'Measurements 7.6.'],
        ['Back pain with a step on the lateral film', 'Grade the slip as a percentage on a standing lateral.', 'Measurements ch. 4 and 7.13.'],
        ['Child with high-percentage slip', 'Refer for fusion discussion above 30 to 50%.', 'Measurements 7.13.']
      ], 'Measurements in Musculoskeletal Radiology ch. 4 and 7.')
    ] }
  ]
});
