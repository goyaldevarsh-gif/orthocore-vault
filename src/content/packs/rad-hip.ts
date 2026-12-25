import { MEASURE_FIG } from '../courtesy';
import { cards, dodont, facts, ifthen, link, pack, quickFig, warn } from './kit';

export const radChildHip = pack({
  id: 'rad-child-hip-guide', title: 'The Child’s Hip: Hilgenreiner, Perkin, Acetabular Index, Graf Alpha and Migration', place: 'radHip', updated: '2026-12-25',
  summary: 'How to read an infant or child pelvis film and Graf ultrasound: reference lines, acetabular index by age, alpha angle, Reimers migration percentage, head coverage and centre-edge angle',
  aliases: ['hilgenreiner line', 'perkin line', 'shenton line', 'acetabular index', 'graf alpha angle', 'ddh xray', 'dysplasia hip child', 'reimers migration percentage', 'femoral head coverage', 'centre edge angle child', 'wiberg child', 'hip ultrasound infant', 'spastic hip migration'],
  badges: ['Measurements ch. 11', 'Tool'],
  basis: 'Measurements in Musculoskeletal Radiology ch. 11 (Tyrrell et al.): pelvis and hip, paediatric; sections 11.1 to 11.4, 11.7, 11.11 to 11.13',
  tagline: 'Draw Hilgenreiner and Perkin first. Then ask one question: is the roof too steep, is the head moving out, or is the socket shallow on ultrasound?',
  stats: [
    ['> 35°', 'Acetabular index that suggests dysplasia (normal falls from 27.5° at birth to 10° at 7 to 15 years)', 'op', 'Measurements 11.4.'],
    ['< 50°', 'Alpha angle: deficient acetabulum at any age (60° or more is normal)', 'op', 'Measurements 11.7.'],
    ['> 20%', 'Migration percentage that is considered abnormal (33 to 100% is subluxation)', 'op', 'Measurements 11.11.']
  ],
  look: [
    ['The film must be level and not rotated: the obturator foramina equal and the sacrococcygeal line in the middle of the symphysis.', 'Measurements 11.1: rotation or tilt makes the numbers unreliable.'],
    ['Draw Hilgenreiner’s line through the triradiate cartilages and Perkin’s line down from the lateral roof edge. The femoral head (or ossific nucleus) should sit in the lower inner quadrant.', 'Measurements 11.2.']
  ],
  act: [
    ['Under about 4 to 6 months: Graf ultrasound, not X-ray. It is the screening test for DDH.', 'Measurements 11.4 and 11.7: ultrasound has replaced the AP film for screening.'],
    ['An older child: acetabular index and migration percentage on one level AP pelvis, repeated at set intervals.', 'Measurements 11.4 and 11.11.'],
    ['Check Shenton’s line: a smooth arc from the inferior femoral neck to the superior obturator foramen. A break means displacement.', 'Measurements 11.3.']
  ],
  flags: [['A normal radiograph does not exclude instability in a newborn with clinical signs of DDH.', 'Measurements 11.4.']],
  numbers: ['Acetabular index: 27.5° newborn, 22.8° under 6 months, 20.8° at 1 year, 19.8° at 2, 14.5° at 3 to 7, 10° at 7 to 15 (boys about 2° more)', 'Alpha angle 60° or more; under 50° abnormal', 'Migration percentage: normal 0% under 3 years, 12% (0 to 20%) at 3 to 14; over 20% abnormal; 33 to 100% subluxation', 'Head coverage 70 to 80% normal; under 70% abnormal', 'Centre-edge angle (child): lowest normal about 19 to 20° at 5 to 8 years, 25° at 9 to 12, 26 to 30° at 13 to 16'],
  key: [
    ['Hilgenreiner’s line joins the triradiate cartilages. Perkin’s line drops from the lateral bony roof at right angles to it. Together they make four quadrants.', 'Measurements 11.2.'],
    ['The acetabular index measures roof slope. It falls with age and above 35° it suggests dysplasia. A change of less than 12° on repeat films should be read with care.', 'Measurements 11.4.'],
    ['Graf ultrasound alpha angle 60° or more is normal. 50 to 60° is shallow and in a baby under 3 months may simply be immature. Under 50° means deficient development.', 'Measurements 11.7.'],
    ['Reimers migration percentage is the part of the head lateral to Perkin’s line. It is the standard follow-up measure for the spastic hip and also used in DDH.', 'Measurements 11.11.'],
    ['Sharp’s acetabular angle is used once the triradiate cartilage closes: normal below 45° under 10 years and below 40° over 10 years.', 'Measurements 11.5.']
  ],
  glance: [
    cards('Which tool, which age', ['Ultrasound', 'Graf alpha angle', 'Newborn to about 4 to 6 months', 'info'], ['Ruler', 'Acetabular index', 'Child with open triradiate cartilage', 'info'], ['Ruler', 'Migration percentage', 'Spastic hip, DDH follow-up', 'warn'], ['Compass', 'Centre-edge angle', 'Older child, after about 5 years', 'info']),
    dodont(['Use a level, non-rotated AP pelvis', 'Repeat at set intervals with the same method', 'Use ultrasound in the young infant'], ['Rely on an X-ray to exclude newborn instability', 'Use the centre-edge angle under about 5 years', 'Compare numbers without the child’s age'])
  ],
  mistakes: [
    ['Calling the pelvis normal because the film looks normal in a newborn', 'In the newborn with clinical DDH, a normal radiograph does not exclude instability.', 'Use ultrasound at 4 to 6 weeks, or 1 to 2 weeks if clinically unstable (Measurements 11.4, 11.7).'],
    ['Measuring on a rotated or tilted pelvis', 'Rotation and tilt change the acetabular index and centre-edge angle.', 'Repeat a level AP pelvis (Measurements 11.1).'],
    ['Using the centre-edge angle in a young child', 'The ossific nucleus is small and eccentric, so the centre of the head is hard to find; the angle is unreliable before about 5 years.', 'Use the acetabular index and ultrasound instead (Measurements 11.13).']
  ],
  from: 'Measurements in Musculoskeletal Radiology ch. 11 (Tyrrell PNM et al.), pp. 419 to 460',
  refs: ['rad-meas-11'],
  verify: [
    'Read in chapter 11: 11.1 to 11.5, 11.7, 11.11 to 11.13. The centre-edge table printed in the book (>20° at 5 to 8 years) and its text (lowest limit 19°) differ slightly, so the page gives both.',
    'The adult hip (chapter 12: JSW, lines, protrusio, FAI measures) is on the next page and in the X-ray tool, not here.',
    'Graf types I to IV and the beta angle were not read; only the alpha angle is given.',
    'DDH treatment (Pavlik, closed reduction) is on the Children pages when written.'
  ],
  parts: [
    { id: 'lines', title: 'The lines and the film', blocks: [
      quickFig('rad-hip-hilgenreiner', 'Hilgenreiner’s line (H): horizontal through the centres of the two triradiate cartilages.', MEASURE_FIG('11.1', '428')),
      facts(
        ['Perkin’s line: vertical, at right angles to H, from the lateral margin of the bony acetabulum. The head should lie in the lower inner quadrant.', 'Measurements 11.2.'],
        ['Shenton’s line is an unbroken arc along the femoral neck into the obturator foramen. A break means migration.', 'Measurements 11.3.'],
        ['The pelvis must be level: obturator foramina of equal size and the vertical distance from symphysis to sacrococcygeal joint between 0.75 and 1.2 times as wide.', 'Measurements 11.1.']
      )
    ], more: [
      warn('A frog-leg or rotated pelvis changes every number on this page. Repeat the film.'),
      link('/tools/xray', 'X-ray tool: hip coverage measures')
    ] },
    { id: 'numbers', title: 'The numbers', blocks: [
      quickFig('rad-hip-ai', 'Acetabular index: Hilgenreiner’s line and the line from the triradiate centre to the lateral bony roof.', MEASURE_FIG('11.8', '436')),
      facts(
        ['Acetabular index: 27.5° at birth, 22.8° under 6 months, 20.8° at 1 year, 19.8° at 2, 14.5° at 3 to 7, 10° at 7 to 15 years. Boys are about 2° larger. Above 35° suggests dysplasia.', 'Measurements 11.4.'],
        ['Graf alpha angle on ultrasound: 60° or more normal; under 50° deficient.', 'Measurements 11.7.'],
        ['Migration percentage: normal 0% under 3 years, 12% (0 to 20%) from 3 to 14 years. Over 20% abnormal; 33 to 100% subluxation.', 'Measurements 11.11.']
      )
    ], more: [
      quickFig('rad-hip-alpha', 'Alpha angle on a coronal ultrasound: the iliac line and the line tangent to the bony roof.', MEASURE_FIG('11.12', '442')),
      quickFig('rad-hip-migration', 'Migration percentage: d (head lateral to Perkin’s line) divided by D (head width), times 100.', MEASURE_FIG('11.17', '450')),
      quickFig('rad-hip-ce-child', 'Centre-edge angle of Wiberg: from the head centre, a vertical and a line to the lateral roof.', MEASURE_FIG('11.19', '453')),
      facts(
        ['Head coverage: 70 to 80% normal, below 70% abnormal. It is probably more reliable than the centre-edge angle for inexperienced observers.', 'Measurements 11.12.'],
        ['Centre-edge angle in the child: lowest normal about 19 to 20° at 5 to 8 years, 25° at 9 to 12 years, 26 to 30° at 13 to 16 years. Low = dysplasia; abnormally high = protrusio.', 'Measurements 11.13.']
      ),
      link('/tools/rad-child-hip-check', 'Check your numbers: child hip tool')
    ] },
    { id: 'which', title: 'Which one, and when', blocks: [
      ifthen('Which one, and when', [
        ['Newborn or infant with a risk factor or a click', 'Graf ultrasound at 2 to 6 weeks of age. Not an X-ray.', 'Measurements 11.7.'],
        ['Child over about 6 months with a suspected dysplastic hip', 'Level AP pelvis: acetabular index, Perkin quadrant, Shenton’s line.', 'Measurements 11.4.'],
        ['Spastic hip or lateralisation', 'Migration percentage at 6-monthly films.', 'Measurements 11.11.'],
        ['Older child, minor dysplasia or Perthes', 'Head coverage and, after about 5 years, the centre-edge angle.', 'Measurements 11.12, 11.13.']
      ], 'Measurements in Musculoskeletal Radiology ch. 11.')
    ] }
  ]
});

export const radSufe = pack({
  id: 'rad-sufe-guide', title: 'The Limping Adolescent Hip: Klein’s Line, Southwick Angle, Neck-Shaft Angle and Perthes Distance', place: 'radHip', updated: '2026-12-25',
  summary: 'Reading the AP and frog lateral for a slipped upper femoral epiphysis: modified Klein’s line, Southwick slip angle and grade, neck-shaft angle, articulo-trochanteric distance in Perthes',
  aliases: ['klein line', 'sufe xray', 'scfe xray', 'southwick angle', 'slip angle', 'epiphyseal shaft angle', 'neck shaft angle', 'coxa vara', 'coxa valga', 'articulotrochanteric distance', 'perthes xray', 'symphysis width', 'slipped capital femoral epiphysis'],
  badges: ['Measurements ch. 11', 'Tool'],
  basis: 'Measurements in Musculoskeletal Radiology ch. 11 (Tyrrell et al.): sections 11.16 to 11.20',
  tagline: 'A normal Klein’s line does not rule out a slip. Take the frog lateral and measure the angle on both hips.',
  stats: [
    ['2 mm', 'Difference in epiphysis lateral to Klein’s line that indicates a slip (sensitivity 79%; classical rule 40%)', 'op', 'Measurements 11.17: Green et al. 2009.'],
    ['30° / 50°', 'Southwick slip angle: mild under 30°, moderate 30 to 50°, severe over 50°', 'op', 'Measurements 11.19.'],
    ['125 to 135°', 'Adult femoral neck-shaft angle (mean 128°; 145° at 3 years)', 'info', 'Measurements 11.18.']
  ],
  look: [
    ['AP pelvis centred 1 cm above the symphysis with the patellae pointing straight up. Raise the affected side if the leg will not rotate.', 'Measurements 11.17.'],
    ['Then the frog lateral of both hips: that is the film for the slip angle.', 'Measurements 11.19.']
  ],
  act: [
    ['Draw a line along the top of the femoral neck. The epiphysis should project above it. Flush or below it is a slip.', 'Measurements 11.17.'],
    ['Klein’s line looks normal but the story fits a slip: measure the epiphyseal-shaft angle on both hips.', 'Measurements 11.17 and 11.19.'],
    ['Perthes follow-up: articulo-trochanteric distance together with the centre-edge angle and head coverage.', 'Measurements 11.20.']
  ],
  flags: [['The classical Klein’s line picked up only 40.3% of slips in one study. Mild slips are easy to overlook.', 'Measurements 11.17.']],
  numbers: ['Klein’s line: 2 mm difference between the hips = slip', 'Southwick angle: mild under 30°, moderate 30 to 50°, severe over 50°; control 12° if both hips are slipped', 'Neck-shaft angle: 145° at 3 years; adult 125 to 135° (coxa vara under 125°, valga over 135°)', 'Symphysis width under 10 mm in children'],
  key: [
    ['Klein’s line runs along the superior surface of the femoral neck. The epiphysis should project superior to it; the line cuts off about 15% of the lateral epiphysis.', 'Measurements 11.17.'],
    ['Modified Klein’s line: measure the width of epiphysis lateral to the line on each side. A difference of 2 mm indicates a slip, with a sensitivity of 79%.', 'Measurements 11.17: Green et al. 2009.'],
    ['Southwick’s angle is measured on the frog lateral. The slip is the angle of the affected hip minus the normal hip: mild under 30°, moderate 30 to 50°, severe over 50°.', 'Measurements 11.19.'],
    ['Articulo-trochanteric distance is a Perthes follow-up number. It is reduced when the head collapses; use it with the centre-edge angle and head coverage.', 'Measurements 11.20.']
  ],
  glance: [
    cards('Which film, which question', ['Ruler', 'Klein’s line (AP)', 'Early or obvious slip', 'op'], ['Compass', 'Southwick angle (frog lateral)', 'Severity of slip', 'op'], ['Ruler', 'Neck-shaft angle', 'Coxa vara or valga', 'info'], ['Ruler', 'Articulo-trochanteric distance', 'Perthes follow-up', 'info']),
    dodont(['Take AP and frog lateral of both hips', 'Measure the angle on both sides', 'Compare the epiphysis width across the hips'], ['Trust a normal Klein’s line alone', 'Measure the angle on one hip only', 'Use an AP with a rotated leg'])
  ],
  mistakes: [
    ['Excluding a slip because Klein’s line looks normal', 'The classical line found only 40.3% of slips.', 'Compare the epiphysis width lateral to the line across both hips, and measure the Southwick angle (Measurements 11.17).'],
    ['Grading severity on the AP film', 'The Southwick angle is measured on the frog lateral.', 'Take the frog lateral of both hips (Measurements 11.19).'],
    ['Calling an adolescent neck-shaft angle abnormal with an adult limit', 'The angle falls from 145° at 3 years to 125 to 135° in the adult.', 'Judge against the child’s age (Measurements 11.18).']
  ],
  from: 'Measurements in Musculoskeletal Radiology ch. 11 (Tyrrell PNM et al.), pp. 448 to 455',
  refs: ['rad-meas-11'],
  verify: [
    'Read in chapter 11: 11.16 to 11.20. The Wilson percent epiphyseal displacement and 11.14 to 11.15 (teardrop, medial joint space) were not read here.',
    'Management of SUFE and Perthes is on the Children pages when written; classification of Perthes is in the app’s classification list.'
  ],
  parts: [
    { id: 'slip', title: 'Reading a slip', blocks: [
      quickFig('rad-hip-klein', 'Klein’s line along the top of the femoral neck: the epiphysis should project above it.', MEASURE_FIG('11.23', '459')),
      facts(
        ['In an early slip the epiphysis lies flush with the line; as the slip continues it moves below and behind it.', 'Measurements 11.17.'],
        ['A difference of 2 mm in the epiphysis lateral to the line between the two hips indicates a slip.', 'Measurements 11.17.'],
        ['The AP must be accurate: patellae forward, parallel to the table.', 'Measurements 11.17.']
      )
    ], more: [
      quickFig('rad-hip-southwick', 'Epiphyseal-shaft angle of Southwick on the frog lateral, both sides. The slip is the difference.', MEASURE_FIG('11.25', '461')),
      facts(
        ['Draw the epiphyseal line, a perpendicular through the neck and the mid-shaft line. The angle between perpendicular and shaft is measured on both hips.', 'Measurements 11.19.'],
        ['If both hips are slipped use a control angle of 12°.', 'Measurements 11.19: Loder et al. 1999.']
      ),
      link('/tools/rad-sufe-check', 'Check your numbers: slip tool')
    ] },
    { id: 'other', title: 'Neck-shaft angle and Perthes distance', blocks: [
      quickFig('rad-hip-neckshaft', 'Femoral neck-shaft angle on an AP pelvis with the hips neutral.', MEASURE_FIG('11.24', '460')),
      facts(
        ['Neck-shaft angle: about 145° at 3 years; 125 to 135° in the adult (mean 128°). Under 125° is coxa vara; over 135° coxa valga.', 'Measurements 11.18.'],
        ['The angle has wide individual variation: compare with the other hip.', 'Measurements 11.18.']
      )
    ], more: [
      quickFig('rad-hip-atd', 'Articulo-trochanteric distance: between lines perpendicular to Perkin’s line at the trochanter tip and the top of the head.', MEASURE_FIG('11.26', '463')),
      facts(
        ['Articulo-trochanteric distance is used to monitor Perthes disease; it is best combined with centre-edge angle and head coverage.', 'Measurements 11.20.'],
        ['Symphysis pubis width under 10 mm is normal in children; wider is a clue to a congenital or acquired condition.', 'Measurements 11.16.']
      ),
      link('/topic/rad-child-hip-guide', 'The child’s hip: lines, acetabular index, migration')
    ] },
    { id: 'which', title: 'Which one, and when', blocks: [
      ifthen('Which one, and when', [
        ['Limping adolescent, slip suspected', 'AP pelvis plus frog lateral of both hips. Klein’s line, then the Southwick angle.', 'Measurements 11.17, 11.19.'],
        ['Klein’s line normal but the story fits a slip', 'Measure the epiphyseal-shaft angle on both hips.', 'Measurements 11.17.'],
        ['Established slip', 'Grade it by the Southwick angle (mild, moderate, severe).', 'Measurements 11.19.'],
        ['Perthes follow-up', 'Articulo-trochanteric distance, centre-edge angle and head coverage.', 'Measurements 11.20.']
      ], 'Measurements in Musculoskeletal Radiology ch. 11.')
    ] }
  ]
});
