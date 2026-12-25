import { MEASURE_FIG } from '../courtesy';
import { cards, dodont, facts, ifthen, link, pack, quickFig } from './kit';

export const radKneeXray = pack({
  id: 'rad-knee-xray-guide', title: 'The Knee Film: Alignment, Tibial Slope, Patellar Height and Tilt', place: 'radKnee', updated: '2026-12-25',
  summary: 'What to measure on a long-leg film and on the lateral and skyline: HKA, mLDFA, MPTA, tibial slope, Insall-Salvati, Caton-Deschamps, Blackburne-Peel, patellar tilt, with the printed normals',
  aliases: ['knee xray measurements', 'long leg alignment', 'hka angle', 'mldfa', 'mpta', 'tibial slope', 'patellar height', 'patella alta', 'patella baja', 'insall salvati', 'caton deschamps', 'blackburne peel', 'patellar tilt', 'mechanical axis deviation', 'knee alignment xray'],
  badges: ['Measurements ch. 13, 14, 17', 'Tool'],
  basis: 'Measurements in Musculoskeletal Radiology ch. 13 (tibial slope), 14 (patellar height, tilt) and 17 (limb alignment); the ranges are the ones used in the X-ray tool',
  tagline: 'Long standing film for alignment, true lateral for slope and patellar height, skyline for tilt. The X-ray tool does the arithmetic.',
  stats: [
    ['85 to 90°', 'mLDFA and MPTA normal range (means about 87 to 88°)', 'info', 'Measurements ch. 17: see the X-ray tool.'],
    ['1.2 / 0.8', 'Insall-Salvati: above 1.2 patella alta, below 0.8 baja (mean 1.02 ± 0.13)', 'info', 'Measurements ch. 14.'],
    ['5 to 6°', 'Posterior tibial slope (range 0 to 18°)', 'info', 'Measurements ch. 13.']
  ],
  look: [
    ['Standing long-leg AP with the kneecap forward and the feet about 15° apart for alignment.', 'Measurements ch. 17: see the X-ray tool protocol.'],
    ['True lateral of the knee for slope and patellar height (about 30° flexion for patellar height).', 'Measurements ch. 13 and 14.']
  ],
  act: [
    ['Malalignment or osteotomy planning: HKA, mechanical axis deviation, mLDFA, MPTA and JLCA to find which segment is deformed.', 'Measurements ch. 17.'],
    ['Patellar instability or anterior knee pain: patellar height and tilt.', 'Measurements ch. 14.'],
    ['Cruciate or osteotomy planning: tibial slope on a true lateral.', 'Measurements ch. 13.']
  ],
  flags: [['No printed normal range for the joint line convergence angle (JLCA) was found in our source. Large values point to laxity or cartilage loss, not bone.', 'X-ray tool note, Measurements ch. 17.']],
  numbers: ['HKA: volunteers about 1.2 to 1.3° varus; mechanical axis within 1 cm of the knee centre', 'mLDFA 85 to 90°; MPTA 85 to 90°', 'Tibial slope 5 to 6° (0 to 18°)', 'Insall-Salvati 1.02 ± 0.13 (alta > 1.2, baja < 0.8); Caton-Deschamps 0.6 to 1.2; Blackburne-Peel 0.8 to 1.0', 'Patellar tilt 2 ± 2°; abnormal above 5°'],
  key: [
    ['Joint-line angles tell which bone is bent: mLDFA is the femoral side and MPTA the tibial side; both should be 85 to 90°.', 'Measurements ch. 17.'],
    ['Mechanical axis deviation of more than 1 cm suggests a deformity in the femur or tibia.', 'Measurements ch. 17.'],
    ['Three ratios for patellar height. Insall-Salvati is tendon length over patella length. Caton-Deschamps and Blackburne-Peel use the tibia: do not mix their limits.', 'Measurements ch. 14.'],
    ['Posterior tibial slope averages 5 to 6° (about 6° in women, 5° in men). It matters in cruciate-substituting and retaining knees and in osteotomy.', 'Measurements ch. 13.']
  ],
  glance: [
    cards('Which film, which number', ['Compass', 'Long leg AP: HKA, mLDFA, MPTA', 'Where the deformity is', 'info'], ['Compass', 'Lateral: tibial slope', 'Cruciate, osteotomy, arthroplasty', 'info'], ['Ruler', 'Lateral: patellar height', 'Alta or baja', 'warn'], ['Compass', 'Skyline: patellar tilt', 'Instability, maltracking', 'warn']),
    dodont(['Standing long film with the kneecap forward', 'Use the limits that belong to each index', 'Measure each patient: a bowed femur changes the cut angle'], ['Quote Insall-Salvati limits for Caton-Deschamps', 'Judge alignment from a short knee film', 'Measure slope on a rotated lateral'])
  ],
  mistakes: [
    ['Calling alignment from a short knee film', 'The hip and ankle centres are needed for the mechanical axis.', 'Take a standing long-leg film (Measurements ch. 17).'],
    ['Using one set of limits for all three patellar height indices', 'Each ratio has its own normal range: Insall-Salvati 0.8 to 1.2, Blackburne-Peel 0.8 to 1.0, Caton-Deschamps 0.6 to 1.2.', 'Use the limit that belongs to the index (Measurements ch. 14).'],
    ['Measuring tibial slope on a rotated or short lateral', 'The shaft axis needs a long enough tibia and a true lateral.', 'Repeat the film (Measurements ch. 13).']
  ],
  from: 'Measurements in Musculoskeletal Radiology ch. 13 (Tyrrell et al.), ch. 14 (Singh et al.) and ch. 17 (Singh et al.)',
  refs: ['rad-meas-13', 'rad-meas-14', 'rad-meas-17'],
  verify: [
    'Ranges are those the app’s X-ray tool already uses, each read in the same book. This page was not re-read against chapters 13, 14 and 17.',
    'No printed normal for the joint line convergence angle, and none read for the patellar sulcus, congruence and lateral patellofemoral angles, so they are left out.',
    'TT-TG distance, Dejour dysplasia types and Kellgren-Lawrence/Ahlbäck grades are on other pages and in classifications.',
    'MRI of the knee is on the Arthroscopy pages.'
  ],
  parts: [
    { id: 'align', title: 'Alignment and slope', blocks: [
      quickFig('measure-17-16-ldfa-mpta', 'Where to measure on a long-leg film: LDFA (femoral side), MPTA (tibial side) and JLCA (between the joint lines).', MEASURE_FIG('17.16', '698')),
      facts(
        ['mLDFA 85 to 90° and MPTA 85 to 90°. HKA in volunteers is about 1.2 to 1.3° varus.', 'Measurements ch. 17.'],
        ['Mechanical axis deviation: more than 1 cm suggests a deformity of the femur or tibia.', 'Measurements ch. 17.']
      )
    ], more: [
      quickFig('measure-13-9-tibial-slope', 'Posterior tibial slope: shaft axis (a) and plateau line (b).', MEASURE_FIG('13.9', '534')),
      facts(['Posterior tibial slope: 5 to 6° (range 0 to 18°); about 6° in women and 5° in men.', 'Measurements ch. 13.']),
      link('/tools/xray', 'X-ray measure tool: knee alignment'),
      link('/tools/cpak', 'CPAK classification')
    ] },
    { id: 'patella', title: 'The patella: height and tilt', blocks: [
      quickFig('measure-14-patellar-height', 'Three ways to read patellar height: Insall-Salvati, Caton-Deschamps and Blackburne-Peel.', MEASURE_FIG('14.23', '579')),
      facts(
        ['Insall-Salvati 1.02 ± 0.13: alta above 1.2, baja below 0.8.', 'Measurements ch. 14.'],
        ['Caton-Deschamps: the book prints normal as 0.6 to 1.3; high above 1.2, low below 0.6. Blackburne-Peel 0.8 to 1.0.', 'Measurements ch. 14.'],
        ['Patellar tilt angle 2 ± 2°; abnormal above 5°.', 'Measurements ch. 14.']
      )
    ], more: [
      link('/topic/scopy-knee-view-guide', 'Knee views: Arthroscopy pages'),
      link('/topic/scopy-mri-learn-knee-guide', 'Learn to read the knee MRI')
    ] },
    { id: 'which', title: 'Which one, and when', blocks: [
      ifthen('Which one, and when', [
        ['Varus or valgus knee, osteotomy', 'Standing long-leg film: HKA, MAD, mLDFA, MPTA.', 'Measurements ch. 17.'],
        ['Cruciate or osteotomy planning', 'True lateral: posterior tibial slope.', 'Measurements ch. 13.'],
        ['Patellar instability', 'Lateral at 30°: patellar height; skyline: tilt.', 'Measurements ch. 14.'],
        ['Arthroplasty templating', 'Use the X-ray tool templating sets.', 'Measurements ch. 17 and Scott.']
      ], 'Measurements in Musculoskeletal Radiology ch. 13, 14 and 17.')
    ] }
  ]
});

export const radAdultHip = pack({
  id: 'rad-adult-hip-guide', title: 'The Adult Hip Film: Centre-Edge Angle, Tönnis, Sharp, Neck-Shaft and Leg Length', place: 'radHip', updated: '2026-12-25',
  summary: 'What to read on an AP pelvis: socket cover (centre-edge, Tönnis, Sharp), neck-shaft angle, and leg length difference, with the printed limits used by the X-ray tool',
  aliases: ['adult hip xray', 'centre edge angle', 'lateral centre edge angle', 'tonnis angle', 'sharp angle', 'neck shaft angle adult', 'leg length discrepancy xray', 'coxa profunda', 'protrusio', 'hip dysplasia adult xray', 'ccd angle'],
  badges: ['Measurements ch. 12', 'Tool'],
  basis: 'Measurements in Musculoskeletal Radiology ch. 12 (adult hip) and ch. 11.5, 11.18: the ranges are the ones used in the X-ray tool',
  tagline: 'One level AP pelvis. Check the socket cover first, then the neck-shaft angle, then leg length.',
  stats: [
    ['> 25°', 'Centre-edge angle normal; 20 to 25° borderline; under 20° dysplasia', 'info', 'Measurements ch. 12.'],
    ['39 to 44°', 'Centre-edge range of a deep socket (coxa profunda); above 44° protrusio', 'warn', 'Measurements ch. 12.'],
    ['> 1 cm', 'Leg length difference that is significant', 'warn', 'Measurements ch. 13.2.']
  ],
  look: [
    ['A level, non-rotated AP pelvis centred 1 cm above the symphysis, legs internally rotated 15 to 20° so the neck is seen in full length and the offset is not underestimated.', 'Campbell 2021, ch. 3 and X-ray tool notes.'],
    ['Teardrops and obturator foramina symmetrical.', 'Measurements ch. 11.1.']
  ],
  act: [
    ['Hip pain in a young adult: centre-edge angle, Tönnis angle and Sharp angle to look for dysplasia or over-cover.', 'Measurements ch. 12.'],
    ['Arthroplasty planning: neck-shaft angle, offset, leg length, templating set.', 'Measurements ch. 12 and Campbell.']
  ],
  flags: [['The Tönnis angle and centre-edge angle can disagree: read them together with the film.', 'X-ray tool note.']],
  numbers: ['Centre-edge angle: over 25° normal; 20 to 25° borderline; under 20° dysplasia; 39 to 44° coxa profunda; over 44° protrusio', 'Tönnis angle: 0 to under 10° normal; over 10° dysplasia; under 0° pincer', 'Sharp angle (over 10 years): under 40° normal', 'Neck-shaft angle 125 to 135° (vara under 125°, valga over 140°)', 'Leg length difference over 1 cm is significant'],
  key: [
    ['The centre-edge angle is measured from the head centre straight up and to the edge of the dense roof. Under 20° is dysplasia, over 39° a deep socket.', 'Measurements ch. 12.'],
    ['The Tönnis angle is the tilt of the sourcil. Over 10° is dysplasia; negative values go with pincer morphology.', 'Measurements ch. 12.'],
    ['Neck-shaft angle 125 to 135° in the adult. It drives offset and leg length in arthroplasty.', 'Measurements ch. 12 and 11.18.'],
    ['Leg length difference is measured from the interteardrop line to the lesser trochanter. More than 1 cm is significant; Campbell tolerates under 1 cm after THA.', 'Measurements ch. 13.2; Campbell 2021 ch. 3.']
  ],
  glance: [
    cards('Which angle, which question', ['Compass', 'Centre-edge, Tönnis, Sharp', 'Dysplasia against over-cover', 'op'], ['Compass', 'Neck-shaft angle', 'Coxa vara or valga, offset', 'info'], ['Ruler', 'Teardrop to lesser trochanter', 'Leg length difference', 'warn']),
    dodont(['Use one level AP pelvis for all three', 'Rotate the legs internally 15 to 20°', 'Read angles together with the history'], ['Trust one angle', 'Measure on a tilted or rotated pelvis', 'Use child limits for an adult'])
  ],
  mistakes: [
    ['Measuring on a rotated or tilted pelvis', 'Rotation changes the apparent cover and the neck-shaft angle.', 'Repeat a level AP with the legs turned in (Measurements ch. 11.1, 12).'],
    ['Reading the centre-edge angle alone', 'It can miss dysplasia with a high Tönnis angle, or fake over-cover.', 'Read the CE angle, Tönnis angle and Sharp angle together.'],
    ['Taking femoral offset from a film with the leg out-turned', 'The offset reads short unless the femur is turned in about 15 to 20°.', 'Take the AP with the legs internally rotated (Campbell 2021, ch. 3).']
  ],
  from: 'Measurements in Musculoskeletal Radiology ch. 12, ch. 11 and ch. 13; Campbell’s Operative Orthopaedics 2021 ch. 3',
  refs: ['rad-meas-12', 'rad-meas-11', 'rad-meas-13'],
  verify: [
    'Ranges are those the app’s X-ray tool already uses, each read in the same book. This page was not re-read against chapter 12.',
    'Joint space width, crossover sign, posterior wall sign and FAI measures (alpha angle on X-ray) were not read here, so they are not given.',
    'Child hip numbers are on the child hip page; templating is on the Arthroplasty pages.'
  ],
  parts: [
    { id: 'cover', title: 'Socket cover', blocks: [
      quickFig('measure-12-7-ce-angle', 'The centre-edge angle: one line straight up from the head centre, one to the edge of the dense roof.', MEASURE_FIG('12.7', '471')),
      facts(
        ['Centre-edge angle: over 25° normal, 20 to 25° borderline, under 20° dysplasia, 39 to 44° coxa profunda, over 44° protrusio.', 'Measurements ch. 12.'],
        ['Tönnis angle: 0 to under 10° normal, over 10° dysplasia, below 0° pincer.', 'Measurements ch. 12.'],
        ['Sharp angle over 10 years: under 40° normal, over 40° abnormal.', 'Measurements ch. 11.5.']
      )
    ], more: [
      link('/tools/xray', 'X-ray measure tool: hip coverage set'),
      link('/topic/rad-child-hip-guide', 'The child’s hip: lines and angles')
    ] },
    { id: 'neck', title: 'Neck-shaft angle and leg length', blocks: [
      quickFig('measure-12-35-neck-shaft', 'The neck-shaft angle on an AP pelvis.', MEASURE_FIG('12.35', '503')),
      facts(
        ['Neck-shaft angle 125 to 135° in the adult; coxa vara below 125°, coxa valga above 140°.', 'Measurements ch. 12 and 11.18.'],
        ['Leg length difference over 1 cm is significant; under 1 cm is usually tolerated after THA.', 'Measurements ch. 13.2; Campbell 2021.']
      )
    ], more: [
      link('/tools/hip-offset-lld', 'Offset and leg length tool')
    ] },
    { id: 'which', title: 'Which one, and when', blocks: [
      ifthen('Which one, and when', [
        ['Young adult with hip pain', 'Centre-edge, Tönnis and Sharp on a level AP pelvis.', 'Measurements ch. 12.'],
        ['Before hip replacement', 'Neck-shaft angle, offset, leg length and templating.', 'Measurements ch. 12; Campbell.'],
        ['Suspected leg length difference', 'Interteardrop line to lesser trochanter on a level pelvis.', 'Measurements ch. 13.2.']
      ], 'Measurements in Musculoskeletal Radiology ch. 12 and 13.')
    ] }
  ]
});
