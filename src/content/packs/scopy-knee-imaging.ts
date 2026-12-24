import { FREITAS_FIG, INSALL_FIG, MEASURE_FIG, MRIBOOK_FIG } from '../courtesy';
import { cards, dodont, facts, fig, link, p, pack, pearl, quickFig, sequence, table, warn } from './kit';

const INS = (fg: string, pg: string) => INSALL_FIG(fg, pg);
const MRI = (fg: string, pg: string) => MRIBOOK_FIG(fg, pg);
const MRI1 = (fg: string, pg: string) => `Courtesy: Khanna AJ (ed). MRI for Orthopaedic Surgeons (Thieme, 2010), chapter 1, Essentials of MRI Physics and Pulse Sequences (Obray RW, Beall DP, Reeder JD, Carrino JA, Fayad LM), Figure ${fg}, p. ${pg}.`;
const FRK = (n: number) => FREITAS_FIG(`MRI Knee Anatomy atlas, image ${n}`, 'Knee/knee.php');

/* ------------------------------------------------------------------ K8 */
export const scopyMriRead = pack({
  id: 'scopy-mri-read-guide', title: 'Reading a Knee MRI in a Fixed Order', place: 'scopyKneeImaging', updated: '2026-12-23',
  summary: 'Which image is T1 or T2, how to hang the sagittal, coronal and axial series, what normal menisci and cruciates look like, and the traps that look like tears',
  aliases: ['knee MRI', 'how to read knee MRI', 'MRI sequences knee', 'T1 T2 proton density', 'fat suppressed', 'sagittal coronal axial', 'normal knee MRI', 'MRI pitfalls', 'transverse ligament tear mimic', 'popliteus tendon MRI', 'meniscofemoral ligament MRI', 'magic angle', 'MRI checklist knee'],
  badges: ['MRI for Orthopaedic Surgeons ch. 3 and 8', 'Insall & Scott ch. 1'],
  basis: 'MRI for Orthopaedic Surgeons ch. 3 (systematic approach) and ch. 8 (the knee) · Insall & Scott Surgery of the Knee, 6th ed., ch. 1 · Atlas of Knee Arthroscopy ch. 2',
  tagline: 'Know which sequence you are looking at, then go the same way every time: sagittal, coronal, axial. Look for the normal first so that the pitfalls do not fool you.',
  stats: [
    ['3', 'Planes: sagittal, coronal, axial', 'info', 'MRI for Orthopaedic Surgeons ch. 8: imaging is done in all three planes, with fat suppression in at least one.'],
    ['3 to 4 mm', 'Usual slice thickness on spin-echo knee sequences', 'info', 'MRI for Orthopaedic Surgeons ch. 8.'],
    ['I, II, III', 'Meniscal signal grades; only grade III reaches the surface', 'op', 'Insall & Scott ch. 1, Fig. 1.27.'],
    ['55% / 30%', 'Meniscal tear sensitivity (medial / lateral) when seen on one slice only', 'warn', 'Atlas ch. 2.']
  ],
  look: [
    ['Name the sequence first: T1, proton-density or T2, and whether fat is suppressed.', 'MRI for Orthopaedic Surgeons ch. 3: the first step is identifying the pulse sequence.'],
    'Sagittal T2 or proton-density first, from the lateral side to the medial side'
  ],
  act: [
    ['Hang or scroll the sagittal series from lateral to medial: lateral femoral condyle, then the ACL and PCL, then the medial femoral condyle. Then coronal, front to back, then axial.', 'MRI for Orthopaedic Surgeons ch. 3.'],
    ['Check each area on a second plane before you call a tear.', 'Atlas ch. 2: a tear seen on more slices and in both planes is more certain.'],
    ['Look at the T1 images for anatomic detail where a T2 abnormality is unclear.', 'MRI for Orthopaedic Surgeons ch. 3.']
  ],
  flags: [
    ['The join between the transverse intermeniscal ligament and the anterior horn can look like a tear.', 'Insall & Scott ch. 1, Fig. 1.33.'],
    ['Grade I and II signal are not tears.', 'MRI for Orthopaedic Surgeons ch. 8 warns against calling grade II a tear.'],
    ['A tear seen on one slice only is much less reliable.', 'Atlas ch. 2: sensitivity falls to 55% for the medial and 30% for the lateral meniscus.']
  ],
  numbers: ['Sagittal order: lateral femoral condyle, then ACL and PCL, then medial femoral condyle.', 'Normal meniscus: triangular, uniform low signal; the posterior horn of the medial meniscus is bigger than the anterior horn; lateral horns are similar in size.'],
  key: [
    ['The medial meniscus posterior horn is larger than the anterior horn. The lateral horns are about equal.', 'Insall & Scott ch. 1, Fig. 1.26.'],
    ['Most meniscal tears are medial, but most acute tears are lateral.', 'MRI for Orthopaedic Surgeons ch. 8.'],
    ['Magic angle effect: tissue with a highly ordered structure lying at 55 degrees to the main magnetic field gives extra signal and can look abnormal.', 'MRI for Orthopaedic Surgeons ch. 1. Grade II meniscal signal can be this artifact (ch. 8).']
  ],
  glance: [
    cards('Reading order', ['Search', 'Sequence', 'T1, PD or T2? Fat suppressed?', 'op'], ['Layers', 'Sagittal', 'Lateral to medial', 'info'], ['Layers', 'Coronal', 'Front to back', 'info'], ['Layers', 'Axial', 'Patella and trochlea', 'info']),
    sequence('Every knee', 'Identify the sequences', 'Sagittal, lateral to medial', 'Coronal, front to back', 'Axial', 'Match T2 findings on T1', 'Menisci, cruciates, collaterals, cartilage, extensor mechanism, patella', 'Marrow, fluid, loose bodies'),
    dodont(['Read all three planes', 'Confirm a tear on two planes', 'Know the normal variants'], ['Call grade II signal a tear', 'Read the sagittal only', 'Trust one slice'])
  ],
  mistakes: [
    ['Calling a tear on one slice', 'Sensitivity is only about 55% medially and 30% laterally when seen on a single slice.', 'Look for the same signal on neighbouring slices and in a second plane (Atlas ch. 2).'],
    ['Mistaking the transverse ligament join for an anterior horn tear', 'The low-signal ligament meets the horn and the gap looks like a cleft.', 'Follow the ligament on the axial images (Insall & Scott Fig. 1.33).'],
    ['Reading one sequence only', 'A T2 area that is vague may be clear on the T1 or on another plane.', 'Go through every sequence and match them (MRI for Orthopaedic Surgeons ch. 3).']
  ],
  from: 'MRI for Orthopaedic Surgeons ch. 3 and 8; Insall & Scott ch. 1; Atlas of Knee Arthroscopy ch. 2.',
  refs: ['mri-ortho-ch1', 'mri-ortho-knee', 'insall-6e-ch1', 'atlas-knee-ch1', 'freitas-knee-atlas', 'freitas-knee-basic', 'freitas-knee-checklist'],
  verify: [
    'The order of reading is one author’s method (MRI for Orthopaedic Surgeons ch. 3). Other radiologists use other orders. A fixed order matters more than which one.',
    'The magic angle rule (55 degrees, ordered tissue) is from MRI for Orthopaedic Surgeons ch. 1. We found no knee-specific list of where it appears, so we give none.',
    'Sequence strengths come from one chapter (ch. 1) and its Table 1.1. The chapter text says T1 shows cartilage tears while Table 1.1 lists gradient echo and T2 for cartilage; we show the table and the text as they are.',
    'The labelled slices are from Freitas’ knee atlas. It does not say which sequence each slice is, so no sequence is named in the captions. His checklist groups the knee by sequence (sagittal proton density for the cruciates and extensor mechanism, fat-suppressed sagittal for menisci and cartilage, coronal for the collaterals and back corner); our order goes by plane. Both are valid; keep one fixed.',
    'Normal signal values are not given in numbers because our sources describe them in words and figures.'
  ],
  parts: [
    { id: 'first', title: 'What to check first', blocks: [
      p('Before you look for a lesion, decide which sequence you have. T1 images show fat bright and fluid dark. Fluid-sensitive images show fluid bright. Fat suppression makes fluid and oedema stand out.'),
      quickFig('scopy-ins-mri-normal-menisci', 'Normal medial and lateral menisci. (A) Sagittal fat-suppressed PD through the mid-medial meniscus: triangular shape, uniform low signal, posterior horn bigger than the anterior horn. (B) The lateral meniscus: the anterior and posterior horns are similar in size, with the popliteal tendon behind the tibia. (C) A thin coronal image.', INS('1.26', '14')),
      facts(
        ['Knee MRI is done in all three planes, with fat suppression in at least one. Slices are 3 to 4 mm on usual spin-echo protocols.', 'MRI for Orthopaedic Surgeons ch. 8.'],
        ['Check the T1 images when a T2 finding is unclear. T1 gives more anatomic detail.', 'MRI for Orthopaedic Surgeons ch. 3.']
      )
    ] },
    { id: 'order', title: 'The order', blocks: [
      table('Order of reading', ['Step', 'What to do', 'Look at'], [
        ['1', 'Identify the sequences', 'T1, PD, T2, fat suppression, gradient echo'],
        ['2', 'Sagittal T2 or PD, lateral to medial', 'Lateral femoral condyle, lateral meniscus, then ACL and PCL, then medial meniscus and medial condyle'],
        ['3', 'Coronal, front to back', 'Patella and trochlea at the front, then collaterals, menisci, cruciates, then the posterior structures'],
        ['4', 'Axial', 'Patellofemoral joint, retinacula, menisci, popliteal fossa'],
        ['5', 'Match T2 findings on T1', 'Detail of bone and soft tissue']
      ], 'MRI for Orthopaedic Surgeons ch. 3 (steps and the knee example), with the structure list added from ch. 8.'),
      link('/checklists/scopy-knee-mri-read', 'Knee MRI: reading checklist')
    ] },
    { id: 'sequences', title: 'Sequences and artifacts', blocks: [
      p('Each sequence is good at one job. Learn the job, then you know which image to open for which question.'),
      table('Which sequence for what', ['Sequence', 'Fat', 'Fluid', 'Best for', 'Weak at'], [
        ['T1', 'Bright', 'Dark', 'Anatomic detail, bone marrow, blood products', 'Soft-tissue oedema'],
        ['T2', 'Mid', 'Bright', 'Fluid and oedema (with fat suppression)', 'Marrow, if fat is not suppressed'],
        ['Fat-suppressed T2', 'Very dark', 'Very bright', 'Oedema, bone bruise, fluid', 'Uneven suppression near metal, air or curves'],
        ['Proton density (PD)', 'Mid to bright', 'Mid', 'Menisci and cartilage; best signal-to-noise', 'Fluid and marrow'],
        ['Gradient echo', 'Mid', 'Mid to bright', 'Cartilage, blood, PVNS', 'Metal artifact is large']
      ], 'MRI for Orthopaedic Surgeons ch. 1, Table 1.1 and text (Table 1.1 adapted from Khanna et al., JBJS Am 2001).'),
      fig('scopy-ins-mri1-t1', 'Sagittal T1-weighted knee: tendons and ligaments are dark, fat is bright, muscle is mid grey. Use T1 for anatomy.', MRI1('1.10', '10')),
      fig('scopy-ins-mri1-t2fs', 'Sagittal fat-suppressed T2: bright bone bruises in the lateral femoral condyle and tibia (arrows). Without fat suppression these are hard to see.', MRI1('1.12', '11')),
      fig('scopy-ins-mri1-pdfs', 'Sagittal fat-suppressed PD: a linear signal in the medial posterior horn reaching the undersurface (arrow) was an arthroscopically proven meniscal tear.', MRI1('1.14', '12')),
      facts(
        ['Fat suppression is done by frequency-specific (spectral) suppression or by STIR. Spectral suppression can be patchy near metal, air or curved surfaces; STIR is more even but also suppresses anything else with fat-like T1.', 'MRI for Orthopaedic Surgeons ch. 1.'],
        ['Gradient-echo sequences show blood, air or metal as signal loss and can overstate osteophytes and marrow change.', 'MRI for Orthopaedic Surgeons ch. 1.']
      ),
      pearl('Four artifacts to know: motion (blur), truncation (edge rings), susceptibility (signal loss near metal, air, blood) and magic angle.'),
      warn('Magic angle: highly ordered tissue lying at 55 degrees to the magnet gives extra signal and can look like disease. Take care not to treat a normal structure for it (MRI for Orthopaedic Surgeons ch. 1).'),
      p('Grade II meniscal signal is not always a tear. It can be a contusion or tear, myxoid degeneration, artifact (magic angle or truncation) or normal vascularity in a child or young adult (MRI for Orthopaedic Surgeons ch. 8).')
    ], more: [
      p('Fat-suppressed T1 after gadolinium is the sequence of choice for infection and tumour, because the bright fat is removed and the enhancement stands out. Do not use STIR with gadolinium.')
    ] },
    { id: 'normal', title: 'Normal cruciates and collaterals', blocks: [
      fig('freitas-knee-sagittal-cruciates', 'A labelled normal sagittal slice. Find the ACL and PCL, the patellar ligament and the patellar cartilage in front, and the medial intercondylar tubercle of the tibia.', FRK(13)),
      fig('freitas-knee-coronal-cruciates-collaterals', 'A labelled normal coronal slice. The ACL and PCL meet in the notch (the ACL on the lateral side of the PCL). Also labelled: both menisci, the tibial collateral ligament, the pes anserinus and the articular cartilage.', FRK(68)),
      fig('freitas-knee-axial-cruciates-corner', 'A labelled normal axial slice at the level of the cruciates, with the patellar ligament and fat pad in front and the popliteal vessels and nerves behind.', FRK(41)),
      p('The ACL runs obliquely and is lateral to the PCL on the coronal image. The PCL is uniformly low signal and sharply curved. Low-signal tendons and fat in front of the joint are easy to identify.'),
      fig('scopy-ins-mri-normal-cruciates', 'Normal ACL (A) and PCL (B) on sagittal MRI, with the low-signal patellar (C) and quadriceps (D) tendons and the high-signal fat pad (asterisk). Coronal view: the ACL (a) lateral to the PCL (p), the low-signal MCL (m), the LCL (L) and a small tear in the medial meniscus (arrow).', INS('1.51', '26'))
    ] },
    { id: 'pitfalls', title: 'Things that look like tears', blocks: [
      fig('scopy-ins-mri-transverse-lig', '(A) Axial MRI: the low-signal transverse intermeniscal ligament joins the anterior horns. (B) Sagittal MRI: the join between the ligament and the anterior horn can be misread as a tear.', INS('1.33', '17')),
      fig('scopy-ins-mri-meniscal-signal', 'Meniscal signal on fat-suppressed PD images of the medial posterior horn. (A) Normal vascularity in a 19-year-old. (B) Poorly defined increased signal, grade I, in a 45-year-old. (C) Linear signal not reaching the surface, grade II. (D) Linear signal reaching the inferior surface, grade III, with a small meniscal cyst. (E, F) Complex tear of the posterior horn.', INS('1.27', '15')),
      warn('Only a signal that reaches an articular surface is a tear. Grade II signal is not a tear (MRI for Orthopaedic Surgeons ch. 8).')
    ], more: [
      link('/topic/scopy-cruciates-guide', 'Meniscofemoral ligaments: pictures and anatomy'),
      link('/topic/scopy-knee-view-guide', 'Popliteal hiatus: pictures and anatomy'),
      link('/topic/scopy-mri-meniscus-guide', 'Meniscus tears on MRI')
    ] }
  ]
});

/* ------------------------------------------------------------------ K9 */
export const scopyMriMeniscus = pack({
  id: 'scopy-mri-meniscus-guide', title: 'Meniscus on MRI: Tears, Roots and Flaps', place: 'scopyKneeImaging', updated: '2026-12-23',
  summary: 'Signal grades, horizontal, radial, vertical longitudinal, bucket-handle, complex and root tears, displaced flaps, meniscal cysts and capsular tears, paired with arthroscopic views',
  aliases: ['meniscus MRI', 'meniscal tear MRI', 'horizontal tear', 'radial tear', 'vertical longitudinal tear', 'bucket handle tear', 'double PCL sign', 'root tear', 'posterior root', 'flap tear', 'meniscal cyst', 'meniscocapsular separation', 'meniscal extrusion', 'displaced meniscal fragment', 'complex tear', 'locked knee MRI', 'ramp lesion'],
  badges: ['MRI for Orthopaedic Surgeons ch. 8', 'Insall & Scott ch. 1', 'Atlas ch. 2'],
  basis: 'MRI for Orthopaedic Surgeons ch. 8 (The Knee; Table 8.2) · Insall & Scott Surgery of the Knee, 6th ed., ch. 1 · Atlas of Knee Arthroscopy ch. 2',
  tagline: 'Match the signal to a pattern: horizontal, radial, longitudinal, bucket-handle or complex. Then check the roots and ask where any torn piece has gone.',
  stats: [
    ['6', 'Tear types in the MRI table: horizontal, radial, longitudinal, bucket-handle, complex, meniscocapsular', 'op', 'MRI for Orthopaedic Surgeons ch. 8, Table 8.2.'],
    ['Double-PCL', 'Sign of a displaced bucket-handle fragment in the notch', 'warn', 'MRI for Orthopaedic Surgeons ch. 8, Fig. 8.8.'],
    ['89% / 88%', 'MRI sensitivity and specificity, medial meniscus', 'info', 'Smoak 2020, quoting a meta-analysis by Phelan.'],
    ['78% / 95%', 'MRI sensitivity and specificity, lateral meniscus', 'info', 'Smoak 2020, same source.']
  ],
  look: [
    ['Signal that reaches the surface, and the pattern it follows.', 'Atlas ch. 2 and Insall & Scott Fig. 1.27: grade III signal reaches the surface.'],
    ['The posterior root of the medial meniscus, especially in an obese patient.', 'MRI for Orthopaedic Surgeons ch. 8: radial root tears are commonly overlooked.'],
    'A fragment in the notch, behind the PCL, or in the gutters'
  ],
  act: [
    ['Name the pattern with Table 8.2, then look for extrusion, cartilage loss and marrow oedema beside the tear.', 'MRI for Orthopaedic Surgeons ch. 8: root tears go with extrusion, chondromalacia and bone stress injury.'],
    ['Look for a displaced piece in every locked knee.', 'MRI for Orthopaedic Surgeons ch. 8: a displaced fragment is a common cause of a locked knee.'],
    ['Look at the posterior horn of the lateral meniscus at the meniscofemoral ligament in an ACL tear.', 'MRI for Orthopaedic Surgeons ch. 8.']
  ],
  flags: [
    ['Calling grade I or II signal a tear.', 'MRI for Orthopaedic Surgeons ch. 8.'],
    ['Missing a radial root tear.', 'MRI for Orthopaedic Surgeons ch. 8: it destabilises the meniscus and is easy to overlook.'],
    ['A displaced fragment in the gutter or behind the PCL.', 'MRI for Orthopaedic Surgeons ch. 8: peripheral flaps lie in the recess beside the femoral or tibial condyle.']
  ],
  numbers: ['Tear seen on one slice only: sensitivity 55% medial, 30% lateral (Atlas ch. 2).', 'MRI, medial 89% / 88%; lateral 78% / 95% (Smoak 2020, quoting Phelan).'],
  key: [
    ['Bucket-handle tears are longitudinal tears with a displaced inner fragment. In the notch it lies beside the PCL: the “double-PCL” sign.', 'MRI for Orthopaedic Surgeons ch. 8, Table 8.2.'],
    ['Tears at the peripheral medial posterior horn and at the lateral posterior horn near the meniscofemoral ligament are common with ACL tears.', 'MRI for Orthopaedic Surgeons ch. 8.'],
    ['No difference in accuracy between 1.0, 1.5 and 3.0 T was found in the pooled review.', 'Smoak 2020.']
  ],
  glance: [
    cards('Tear patterns on MRI', ['Layers', 'Horizontal', 'Splits top from bottom', 'info'], ['Scissors', 'Radial', 'Splits the free edge. Roots too.', 'warn'], ['Link', 'Longitudinal', 'Along the meniscus. Bucket-handle if displaced.', 'op'], ['AlertTriangle', 'Displaced', 'Notch, gutter, behind PCL', 'danger']),
    dodont(['Check the roots', 'Find the fragment in a locked knee', 'Match the MRI pattern with what the surgeon will see'], ['Call grade II a tear', 'Stop at one slice'])
  ],
  mistakes: [
    ['Missing a root tear', 'A radial root tear is subtle, especially in obese patients, and leaves the meniscus unable to hold its place, so cartilage wears early.', 'Look at the posterior root on coronal and sagittal images. Look for extrusion and marrow oedema beside it (MRI for Orthopaedic Surgeons ch. 8).'],
    ['Reporting a meniscus as torn without finding the fragment in a locked knee', 'The block is the fragment, and it may sit in the notch or a gutter.', 'Look at the notch (double-PCL sign), the posterior central region and the recesses (MRI for Orthopaedic Surgeons ch. 8).'],
    ['Taking MRI as proof of the plan', 'Even pooled MRI misses some tears, and the picture can differ from the arthroscopic view.', 'Relate the MRI to the history and examination, and to the arthroscopic picture (Smoak 2020).']
  ],
  from: 'MRI for Orthopaedic Surgeons ch. 8; Insall & Scott ch. 1; Atlas of Knee Arthroscopy ch. 2; Smoak et al, OJSM 2020.',
  refs: ['mri-ortho-knee', 'insall-6e-ch1', 'atlas-knee-ch1', 'smoak-2020', 'freitas-knee-atlas', 'freitas-knee-checklist'],
  verify: [
    'We did not find a source for ramp lesions (a tear at the posterior horn’s capsular attachment) in the books we opened. MRI for Orthopaedic Surgeons (2010) predates that teaching. They are not covered on this page.',
    'Pooled MRI accuracy is quoted second-hand from Smoak 2020, which summarises meta-analyses.',
    'Some Atlas statements on sensitivity by number of slices come from one series and should be read as an approximate guide.',
    'Treatment decisions for each tear pattern are not made on this page. They belong with the meniscus surgery pages in the next batch.'
  ],
  parts: [
    { id: 'patterns', title: 'The tear patterns', blocks: [
      p('Six patterns cover most tears. Name the pattern first. Then look for the rest of the knee.'),
      fig('freitas-knee-sagittal-medial-meniscus', 'A normal medial meniscus on a sagittal slice: the anterior and posterior horns are low-signal triangles, with the femoral and tibial articular cartilage above and below.', FRK(17)),
      fig('freitas-knee-sagittal-lateral-meniscus', 'A normal lateral meniscus on a sagittal slice, labelled anterior and posterior horn. The popliteus tendon lies just behind the posterior horn.', FRK(7)),
      quickFig('scopy-ins-arthro-meniscal-tears', 'Arthroscopic views of meniscal tears. (A) Vertical cleavage tear with separation from the peripheral attachment. (B) Horizontal cleavage tear. (C) Radial tear of the mid-body. (D) Detached bucket-handle tear displaced into the notch. (E) Complex degenerative tear of the posterior body and horn. (F) Degenerative fraying without a gross tear.', INS('1.29', '16')),
      table('Tear patterns on MRI', ['Pattern', 'What it is', 'On MRI'], [
        ['Horizontal', 'Splits the meniscus into upper (femoral) and lower (tibial) pieces', 'Mainly horizontal signal on sagittal images'],
        ['Vertical radial', 'Splits the free (central) edge', 'Vertical signal perpendicular to the curve of the meniscus'],
        ['Vertical longitudinal', 'Runs along the meniscus and splits it into inner and outer pieces', 'Vertical signal parallel to the curve'],
        ['Bucket-handle', 'A longitudinal tear whose inner piece is displaced', '“Double-PCL” sign: the piece lies parallel to the PCL in the notch'],
        ['Complex', 'Several planes, often horizontal and radial', 'Mixed, or fragmented'],
        ['Meniscocapsular separation', 'Rupture at the meniscus–capsule junction', 'Increased signal between the edge of the meniscus and the capsule']
      ], 'MRI for Orthopaedic Surgeons ch. 8, Table 8.2.'),
      fig('scopy-ins-mri-meniscal-tears', '(A) Three sagittal “meniscal windows” with several linear signals that touch the top and bottom surfaces: a complex degenerative tear. (B) Sagittal MRI: a peripheral vertical cleavage tear of the posterior horn of the medial meniscus. (C) Coronal MRI: a displaced bucket-handle tear with the fragment in the notch (arrows).', INS('1.28', '15'))
    ], more: [
      p('Most tears involve the medial meniscus, but most acute tears involve the lateral meniscus (MRI for Orthopaedic Surgeons ch. 8). Posterior medial horn tears are the most common (Atlas ch. 2).'),
      pearl('Tears are more certain if seen on more slices and in both planes. On one slice only, sensitivity falls to 55% for the medial and 30% for the lateral meniscus (Atlas ch. 2).'),
      link('/topic/scopy-mri-read-guide', 'How to read the knee MRI in order')
    ] },
    { id: 'horizontal-radial', title: 'Horizontal and radial tears', blocks: [
      fig('scopy-mri-horizontal-tear', 'Horizontal tear in the posterior horn of the medial meniscus, on sagittal T1 (A) and fat-suppressed proton-density (B) images. The tear reaches the undersurface of the meniscus.', MRI('8.2', '166')),
      fig('scopy-mri-meniscal-cyst-a', 'Horizontal medial meniscal tear (sagittal T1): a horizontal tear of the posterior horn of the medial meniscus (arrow) which came with a large meniscal cyst.', MRI('8.3 (A)', '167')),
      fig('scopy-mri-meniscal-cyst-bc', 'The same knee: coronal fat-suppressed T2 (B) shows a large meniscal cyst extending medial to the medial compartment. Axial T2 (C) shows a multiloculated meniscal cyst.', MRI('8.3 (B, C)', '167')),
      fig('scopy-mri-radial-tear', 'Vertical radial tears. Fig. 8.4: posterior horn of the medial meniscus. Fig. 8.5: mid-body of the lateral meniscus, a vertical tear of the central edge, perpendicular to the curve of the meniscus.', MRI('8.4 and 8.5', '168'))
    ] },
    { id: 'roots-long', title: 'Root and vertical longitudinal tears', blocks: [
      p('A radial tear of the posterior medial root is commonly overlooked, particularly in obese patients. It destabilises the meniscus, with extrusion, cartilage damage and bone stress injury (MRI for Orthopaedic Surgeons ch. 8).'),
      fig('scopy-mri-root-tear', 'Vertical radial tear of the meniscal root, right knee. Top left: coronal fat-suppressed T2 with a vertical radial defect at the root (arrow). Top right: sagittal image just medial to the tear, with normal posterior horn shape. Bottom left: sagittal image in the plane of the tear, with abrupt change to markedly abnormal posterior meniscus.', MRI('8.6', '169')),
      fig('scopy-mri-vertical-longitudinal', 'Vertical longitudinal tear in the right knee: a peripheral tear of the posterior horn of the medial meniscus on sagittal fat-suppressed PD, with effusion and a Baker cyst.', MRI('8.7', '170')),
      link('/topic/scopy-meniscus-anatomy-guide', 'Why the root matters: anatomy of the meniscus')
    ] },
    { id: 'discoid', title: 'Discoid lateral meniscus', blocks: [
      p('A discoid lateral meniscus is a thick, disc-shaped meniscus. On MRI the anterior and posterior horns are joined across the joint (central bridging), where a normal lateral meniscus shows a gap.'),
      fig('scopy-mri-discoid-lateral', 'Discoid lateral meniscus, right knee. Coronal fat-suppressed T2 (A) and sagittal fat-suppressed PD (B) show central bridging (arrow on each) of the anterior and posterior horns of the lateral meniscus.', MRI('8.39', '189')),
      link('/topic/scopy-meniscus-discoid-guide', 'Discoid meniscus: when to leave it, when to saucerise')
    ] },
    { id: 'displaced', title: 'Where the torn piece has gone', blocks: [
      p('A displaced fragment is a common cause of a locked knee. It can sit in the notch, behind the PCL, in front of the posterior horn, or in the recess beside the condyle.'),
      fig('scopy-mri-bucket-handle', 'Bucket-handle tear, right knee. Sagittal fat-suppressed PD: a flap from the medial meniscus displaced below the PCL (arrowhead), the double-PCL sign.', MRI('8.8', '170')),
      fig('scopy-mri-bucket-handle-sketch', 'Artist’s sketches of a displaced bucket-handle tear of the medial meniscus in the axial plane (A) and from the front (B).', MRI('8.9', '171')),
      fig('scopy-mri-lateral-bucket-handle', 'Sagittal fat-saturated PD (A) and drawing (B): anterior displacement of the posterior horn of the lateral meniscus (arrow), with the displaced flap just behind the anterior horn.', MRI('8.10', '172')),
      fig('scopy-mri-flap-posterior', 'Displaced medial meniscal tear, right knee. Coronal fat-suppressed T2 (A) and sagittal fat-suppressed PD (B): posterior central displacement of a medial meniscal flap (arrows).', MRI('8.11', '173')),
      fig('scopy-mri-flap-peripheral', 'Peripheral flaps, right knee, coronal fat-suppressed T2. Fig. 8.12: superior displacement of a large flap into the recess medial to the medial femoral condyle. Fig. 8.13: inferior displacement into the recess medial to the medial tibial plateau, with bone stress reaction and pericapsular oedema.', MRI('8.12 and 8.13', '173'))
    ], more: [
      fig('scopy-mri-acl-medial-meniscus', 'Medial meniscal tear with ACL tear: a peripheral tear of the posterior horn of the medial meniscus, with bone bruise of the posterior tibial plateau.', MRI('8.18', '176')),
      fig('scopy-mri-acl-lateral-meniscus', 'Lateral meniscal tear with ACL tear: a peripheral tear of the posterior horn of the lateral meniscus at the meniscofemoral ligament attachment, with tibial bone bruises typical of acute ACL injury.', MRI('8.19', '177'))
    ] },
    { id: 'accuracy', title: 'How accurate is MRI?', blocks: [
      link('/topic/scopy-meniscus-pf-exam-guide', 'Accuracy table: clinical tests against MRI', 'Pooled values for the meniscus are on the examination page')
    ] }
  ]
});

/* ------------------------------------------------------------------ K10 */
export const scopyMriLigament = pack({
  id: 'scopy-mri-ligament-guide', title: 'Ligaments on MRI: ACL, PCL, Collaterals, Corners', place: 'scopyKneeImaging', updated: '2026-12-23',
  summary: 'Primary and secondary signs of an ACL tear, pseudomass and bone bruises, PCL tear and the laxity table, MCL grades, posterolateral corner and knee dislocation',
  aliases: ['ACL MRI', 'ACL tear signs', 'bone bruise', 'pseudomass', 'Segond fracture', 'tibial spine avulsion', 'PCL MRI', 'PCL laxity grade', 'MCL MRI grade', 'MCL tear MRI', 'LCL MRI', 'posterolateral corner MRI', 'knee dislocation MRI', 'multiligament knee MRI', 'secondary signs ACL', 'PCL buckling'],
  badges: ['MRI for Orthopaedic Surgeons ch. 8', 'Insall & Scott ch. 1'],
  basis: 'MRI for Orthopaedic Surgeons ch. 8 (Tables 8.3, 8.4, 8.5) · Insall & Scott Surgery of the Knee, 6th ed., ch. 1',
  tagline: 'Look for the ligament itself, then for the secondary signs: bruises, a deep lateral notch, a buckled PCL and a Segond fracture.',
  stats: [
    ['5', 'Primary signs of an ACL tear', 'op', 'MRI for Orthopaedic Surgeons ch. 8, Table 8.3.'],
    ['>5 mm', 'Anterior tibial translation, a secondary sign of ACL tear', 'info', 'MRI for Orthopaedic Surgeons ch. 8, Table 8.3: from the posterior margin of the femoral condyle.'],
    ['2.5 or more', 'PCL laxity grade that usually means other injuries', 'warn', 'MRI for Orthopaedic Surgeons ch. 8, Table 8.4.'],
    ['50% / 30%', 'Vessel / nerve injury in knee dislocation', 'danger', 'MRI for Orthopaedic Surgeons ch. 8: up to 50% and up to 30%.']
  ],
  look: [
    ['The ACL itself: is it seen, continuous, normal in signal and angle?', 'MRI for Orthopaedic Surgeons ch. 8, Table 8.3.'],
    ['Secondary signs: bruises of the lateral femoral condyle and the posterior lateral tibia, deep lateral notch, PCL buckling, Segond fracture.', 'MRI for Orthopaedic Surgeons ch. 8, Table 8.3.']
  ],
  act: [
    ['In an ACL tear, look at the menisci next: posterior horn of the medial meniscus, and the lateral meniscus at the meniscofemoral ligament.', 'MRI for Orthopaedic Surgeons ch. 8, Table 8.3.'],
    ['In a lateral injury, use coronal oblique images for the posterolateral corner and check the peroneal nerve.', 'MRI for Orthopaedic Surgeons ch. 8.'],
    ['If the PCL is torn, look for other ligament injuries.', 'MRI for Orthopaedic Surgeons ch. 8, Table 8.4: grade 2.5 or more usually has other injuries.']
  ],
  flags: [
    ['An acute ACL tear can look like a mass, the pseudomass.', 'MRI for Orthopaedic Surgeons ch. 8, Fig. 8.16.'],
    ['In a child, an ACL “tear” may be a tibial avulsion.', 'MRI for Orthopaedic Surgeons ch. 8, Fig. 8.14.'],
    ['Knee dislocation: tears of both cruciates and a collateral. Vessels and nerves are at risk.', 'MRI for Orthopaedic Surgeons ch. 8, Fig. 8.29.']
  ],
  numbers: ['ACL secondary signs: translation more than 5 mm; PCL buckling.', 'PCL laxity: 1.0 is 3 to 5 mm of step-off, 3.0 is more than 13 mm.', 'MCL grades: mild, moderate, severe (Table 8.5); Insall & Scott I, II, III.'],
  key: [
    ['A complete MCL tear is treated without surgery. A complete LCL tear is surgical.', 'MRI for Orthopaedic Surgeons ch. 8.'],
    ['MRI is very sensitive to PCL tears. Increased T2 signal in the PCL is suspicious.', 'MRI for Orthopaedic Surgeons ch. 8.'],
    ['A “reverse Segond” fracture on the medial side is associated with PCL tears.', 'MRI for Orthopaedic Surgeons ch. 8.']
  ],
  glance: [
    cards('ACL tear on MRI', ['Search', 'Primary', 'Not seen, disrupted, abnormal signal or shape', 'op'], ['AlertTriangle', 'Secondary', 'Bruises, deep notch, translation, PCL buckling', 'warn'], ['Zap', 'Segond', 'Avulsion at the lateral tibial plateau', 'danger'], ['Link', 'Pseudomass', 'Acute tear can look like a mass', 'info']),
    dodont(['Look at the menisci and the corners with any ACL tear', 'Grade collaterals by the ligament and the laxity'], ['Rely on the ACL signal alone', 'Forget the nerves and vessels in a dislocation'])
  ],
  mistakes: [
    ['Reporting the ACL only', 'Associated injuries (bruises, menisci, collaterals and corners) change the plan.', 'Use the secondary signs and check the menisci, collaterals and corners each time (MRI for Orthopaedic Surgeons ch. 8).'],
    ['Reading a PCL grade without the rest of the knee', 'A step-off of grade 2.5 or more usually has other injuries.', 'Look for collateral, ACL and corner injury, and nerve and vessel injury in a dislocation.'],
    ['Treating all collateral injuries alike', 'A complete MCL tear is usually managed without surgery. A complete LCL tear is not.', 'Grade and name the ligament, and look at the posterolateral corner on coronal oblique images.']
  ],
  from: 'MRI for Orthopaedic Surgeons ch. 8; Insall & Scott Surgery of the Knee, 6th ed., ch. 1.',
  refs: ['mri-ortho-knee', 'insall-6e-ch1', 'freitas-knee-atlas', 'freitas-knee-checklist'],
  verify: [
    'The MCL grading is given in two schemes: MRI for Orthopaedic Surgeons Table 8.5 (mild, moderate, severe) and Insall & Scott Fig. 1.68 (grade I, II, III). We show both side by side without merging them.',
    'The statements about treatment of MCL and LCL tears are quoted from MRI for Orthopaedic Surgeons ch. 8 in one line. We did not compare them with guidelines.',
    'Vessel (up to 50%) and nerve (up to 30%) injury rates for knee dislocation are quoted from the same chapter and could not be checked against the original studies.'
  ],
  parts: [
    { id: 'acl', title: 'ACL tear', blocks: [
      p('The signs of an ACL injury are abnormal signal and loss of the normal direction and continuity of the ligament.'),
      quickFig('scopy-ins-mri-acl-tear', '(A) Sagittal MRI of a torn ACL with disruption at the femoral origin (arrows) and a wavy contour. (B) Sagittal MRI: haemorrhage about the ACL and signal within it (arrow), a partial tear later confirmed at arthroscopy.', INS('1.52', '27')),
      table('Signs of an ACL tear on MRI', ['Primary signs', 'Secondary signs'], [
        ['Ligament not seen', 'Bone contusion: posterolateral and posteromedial tibia, lateral femoral condyle'],
        ['Complete disruption of a segment', 'Deeper lateral femoral condyle notch (sulcus)'],
        ['Abnormal signal on T2', 'Anterior tibial translation more than 5 mm from the posterior margin of the femoral condyle'],
        ['Abnormal shape (linear configuration)', 'PCL buckling (smaller PCL angle)'],
        ['Abnormal angle', 'Segond fracture'],
        ['', 'Meniscal tear: posterior horn of the medial meniscus, and the lateral meniscus at the meniscofemoral ligament; posterior displacement of the lateral posterior horn']
      ], 'MRI for Orthopaedic Surgeons ch. 8, Table 8.3.'),
      link('/topic/scopy-cruciates-guide', 'ACL at arthroscopy: empty wall sign')
    ], more: [
      fig('scopy-mri-acl-tear-proximal', 'Sagittal T2: a proximal ACL tear (arrow).', MRI('8.15', '174')),
      fig('scopy-mri-acl-pseudomass', 'Sagittal fat-suppressed PD: the pseudomass appearance of an acute ACL tear (arrow).', MRI('8.16', '175')),
      fig('scopy-mri-acl-bone-bruise', 'Bone bruise pattern with ACL tear: a bone bruise with osteochondral impaction of the lateral femoral condyle and a bruise of the posterior lateral tibial plateau.', MRI('8.17', '175')),
      fig('scopy-mri-acl-avulsion', 'ACL avulsion: sagittal fat-suppressed PD (A) and coronal fat-suppressed T2 (B) show avulsion of the tibial attachment of the ACL (arrows).', MRI('8.14', '174')),
      fig('scopy-mri-segond-acl-degeneration', 'Left, Fig. 8.20: coronal fat-suppressed T2 with a Segond fracture of the lateral tibial plateau at the capsular attachment, in an acute ACL tear. Right, Fig. 8.21: sagittal fat-suppressed PD with advanced degeneration (marked thickening) of the ACL.', MRI('8.20 and 8.21', '178')),
      p('In the skeletally immature, the ACL may avulse the bone from its tibial attachment. Treatment depends on displacement and usually needs fixation (MRI for Orthopaedic Surgeons ch. 8).')
    ] },
    { id: 'pcl', title: 'PCL tear', blocks: [
      p('The normal PCL is uniformly low in signal. Thickening and abnormal signal means a tear.'),
      fig('scopy-mri-pcl-normal-torn', 'Left, Fig. 8.22: a normal PCL on sagittal T2, with no signal within it. Right, Fig. 8.23: thickening and abnormal signal in the PCL (arrow), a tear.', MRI('8.22 and 8.23', '178')),
      fig('scopy-ins-mri-pcl-tear', 'Complete PCL tear in a 35-year-old man after a knee dislocation. Sagittal fat-suppressed PD: the torn PCL (asterisks) with an intact tibial attachment; the PCL was torn from the femur. The ACL (arrows) was intact at reconstruction.', INS('1.55', '28')),
      table('Grading PCL laxity (posterior drawer step-off)', ['Grade', 'Step-off', 'Tibia compared with femoral condyles'], [
        ['1.0', '3 to 5 mm', 'Still in front of the condyles'],
        ['1.5', '6 to 8 mm', 'Not yet flush'],
        ['2.0', '9 to 10 mm', 'Flush'],
        ['2.5', '11 to 13 mm', 'Behind the condyles'],
        ['3.0', 'More than 13 mm', 'Well behind. Other ligament injury is most likely.']
      ], 'MRI for Orthopaedic Surgeons ch. 8, Table 8.4.'),
      link('/topic/scopy-ligament-exam-guide', 'Posterior drawer grades in the examination')
    ] },
    { id: 'collaterals', title: 'MCL, LCL and the corners', blocks: [
      fig('freitas-knee-coronal-posterior-corner', 'Normal structures at the back of the knee on a coronal slice: the posterior cruciate ligament and the meniscofemoral ligament of Wrisberg, the fibular collateral ligament, the popliteus tendon and the biceps tendon.', FRK(70)),
      table('Collateral ligament tears on MRI', ['Grade', 'Description', 'MRI'], [
        ['Mild', 'Some torn or stretched fibres', 'Oedema around the ligament, ligament intact, haematoma possible'],
        ['Moderate', 'Incomplete tear, no laxity', 'Partial tear with oedema'],
        ['Severe', 'Loss of integrity, pathological laxity', 'Complete tear, fibres disrupted']
      ], 'MRI for Orthopaedic Surgeons ch. 8, Table 8.5. A complete MCL tear is treated without surgery. A complete LCL tear is surgical.'),
      fig('scopy-ins-mri-mcl-grades', 'MCL injury on coronal fat-suppressed PD, Insall & Scott grades. (A) Grade I: ligament intact with surrounding signal. (B) Grade II: thickening and abnormal signal. (C) A more severe grade II with disrupted fibres, but still taut. (D) Grade III: complete disruption.', INS('1.68', '35')),
      fig('scopy-mri-mcl-moderate', 'Moderate MCL injury, right knee: a focal tear of the proximal MCL on coronal T1 (A) and fat-suppressed T2 (B), with an impaction bone bruise of the lateral femoral condyle and a lateral meniscal tear.', MRI('8.24', '179')),
      fig('scopy-mri-mcl-severe', 'Marked MCL injury, right knee: a high-grade injury on coronal T1 (A) and fat-suppressed T2 (B), with a marked lateral femoral condyle bone contusion.', MRI('8.25', '180')),
      fig('scopy-mri-fcl-biceps-tear', 'Coronal fat-suppressed T2, right knee: tears of the fibular collateral ligament (arrow) and the biceps femoris tendon at the fibular head, with an impaction injury of the medial femoral condyle.', MRI('8.26', '180')),
      fig('scopy-mri-plc-edema', 'Posterolateral corner injury, right knee, in a patient with an acute ACL injury: marked soft-tissue oedema (arrows) on coronal fat-suppressed T2 (A) and sagittal fat-suppressed PD (B).', MRI('8.27', '181')),
      link('/topic/scopy-corners-guide', 'Anatomy of the medial and lateral corners, and LCL and MCL figures')
    ] },
    { id: 'dislocation', title: 'Knee dislocation', blocks: [
      p('Vessel injury occurs in up to 50% of knee dislocations and nerve injury in up to 30%. The MRI shows the ligament injury. It does not tell you about the vessels.'),
      fig('scopy-mri-knee-dislocation', 'Knee dislocation, sagittal fat-suppressed T2 of the right knee. (A) Tears of the ACL (arrowhead) and PCL (arrow). (B) A proximal PCL tear (arrow). (C) Severe MCL injury with a lateral femoral condylar bone bruise.', MRI('8.29', '182'))
    ] }
  ]
});

/* ------------------------------------------------------------------ K11 */
export const scopyMriCartilage = pack({
  id: 'scopy-mri-cartilage-guide', title: 'Cartilage and Osteochondral Lesions on MRI', place: 'scopyKneeImaging', updated: '2026-12-23',
  summary: 'How cartilage looks on MRI, the grades (Outerbridge, ICRS, Noyes), delamination, impaction injuries, OCD and how to tell if a fragment is unstable',
  aliases: ['cartilage MRI', 'chondral defect MRI', 'chondromalacia MRI', 'ICRS grade', 'Noyes grade', 'osteochondral lesion', 'OCD', 'osteochondritis dissecans', 'Berndt Harty', 'Anderson stage', 'unstable OCD', 'cartilage delamination', 'osteochondral impaction', 'T2 mapping', 'dGEMRIC', 'bone marrow edema cartilage'],
  badges: ['Insall & Scott ch. 9'],
  basis: 'Insall & Scott Surgery of the Knee, 6th ed., ch. 9 (Imaging of the synovium and cartilage of the knee), pp. 189 to 195',
  tagline: 'Look for a contour defect, thin cartilage or abnormal signal. Then ask whether the surface is intact and whether a fragment is stable.',
  stats: [
    ['4', 'ICRS grades; grade 1 is increased T2 signal', 'op', 'Insall & Scott ch. 9, Table 9.1.'],
    ['10–20 yr', 'Age at which the classic OCD is most common', 'info', 'Insall & Scott ch. 9.'],
    ['3', 'Signs of an unstable OCD fragment', 'warn', 'Insall & Scott ch. 9: linear high signal around it, cysts beneath it, or a cartilage defect.'],
    ['1.5 cm', 'Outerbridge II / III size limit in this table', 'info', 'Insall & Scott ch. 9, Table 9.1.']
  ],
  look: [
    ['A contour defect, focal thinning or signal change in the cartilage.', 'Insall & Scott ch. 9.'],
    ['Bone marrow oedema under it: a secondary sign. It is non-specific.', 'Insall & Scott ch. 9.'],
    'For an OCD: fluid, a cyst or a defect around the fragment'
  ],
  act: [
    ['Use fluid-sensitive fat-suppressed sequences for cartilage. T1 alone gives poor contrast with joint fluid.', 'Insall & Scott ch. 9, Fig. 9.12.'],
    ['In an OCD, decide stable or unstable from the T2 images.', 'Insall & Scott ch. 9.'],
    ['Look for a flame-shaped or rounded subchondral marrow focus, and then search the cartilage above it.', 'Insall & Scott ch. 9.']
  ],
  flags: [
    ['Low-grade cartilage lesions are limited by contrast, resolution and artefact.', 'Insall & Scott ch. 9.'],
    ['Subchondral oedema is non-specific: bruise, stress response, an overlying meniscal tear, or other causes.', 'Insall & Scott ch. 9.'],
    ['Intra-articular gadolinium dissecting under an OCD fragment means instability.', 'Insall & Scott ch. 9.']
  ],
  numbers: ['Outerbridge II is fissuring under 1.5 cm and III is over 1.5 cm (Insall & Scott Table 9.1).', 'ICRS 2 is a partial-thickness defect under 50% of thickness. ICRS 3 is over 50%. ICRS 4 is full thickness.'],
  key: [
    ['Healed OCD has no fluid signal between fragment and bone, and the marrow fat signal returns.', 'Insall & Scott ch. 9.'],
    ['Meniscal extrusion with root or radial tears comes before osteoarthritis.', 'Insall & Scott ch. 9.'],
    ['“Osteochondral lesion” is the better term. OCD is a somewhat outdated term.', 'Insall & Scott ch. 9.']
  ],
  glance: [
    cards('Cartilage on MRI', ['Search', 'Look for', 'Contour defect, thinning, signal change', 'op'], ['AlertTriangle', 'Not specific', 'Marrow oedema', 'warn'], ['Disc', 'OCD', 'Typically the lateral part of the medial femoral condyle', 'info'], ['Lock', 'Unstable', 'Fluid line, cyst, defect, gadolinium beneath', 'danger']),
    dodont(['Use fluid-sensitive fat-suppressed images', 'Check the cartilage above a marrow focus'], ['Call a low-grade lesion normal with a poor sequence', 'Call oedema alone a cartilage lesion'])
  ],
  mistakes: [
    ['Reading cartilage on T1 images', 'T1 gives poor contrast between cartilage and joint fluid.', 'Use proton-density or T2 fast spin-echo with fat suppression (Insall & Scott Fig. 9.12).'],
    ['Taking marrow oedema as a cartilage lesion', 'Oedema occurs with bruises, stress, meniscal tears and many other conditions.', 'Search the cartilage above a rounded or flame-shaped marrow focus (Insall & Scott ch. 9).'],
    ['Calling an OCD fragment stable because the surface looks intact', 'Cysts or fluid between the fragment and bone mean instability.', 'Check for a high-signal line around it, cysts under it, a cartilage defect and gadolinium beneath it (Insall & Scott ch. 9).']
  ],
  from: 'Insall & Scott Surgery of the Knee, 6th ed., ch. 9.',
  refs: ['insall-6e-ch9', 'insall-6e-ch1'],
  verify: [
    'Outerbridge II and III are separated at 1.5 cm in Insall & Scott Table 9.1. The Outerbridge page in Tools in this app uses about 1.3 cm. Both are shown. We did not find an original statement of Outerbridge’s measure.',
    'Fig. 9.20 in Insall & Scott is captioned “partially detached… corresponds to Anderson stage IV”, but the text defines stage IV as completely detached and displaced and stage IIb as partly detached. We quote the caption as printed and do not use it to teach staging.',
    'Treatment of cartilage and OCD lesions (microfracture, fixation, grafting) is not covered here. We did not have a source.',
    'Newer sequences (3D gradient echo, T2 mapping, dGEMRIC) are only named in our source and are not described here.'
  ],
  parts: [
    { id: 'normal-grades', title: 'Normal cartilage and the grades', blocks: [
      quickFig('scopy-ins-cartilage-normal-mri', 'Normal articular cartilage on coronal T1 (A), sagittal proton density (B), axial fat-suppressed T2 (C) and sagittal fat-suppressed T2 (D). Cartilage is intermediate in signal on T1 and T2, and fat suppression makes it relatively brighter. Note the poor contrast between cartilage and joint fluid on T1 (A).', INS('9.12', '190')),
      table('Cartilage grading, three systems', ['Grade', 'Outerbridge', 'ICRS', 'Noyes'], [
        ['0 or 1', 'I: softening and swelling', '0: normal. 1: increased T2 signal', '1: intact surface'],
        ['2', 'II: fragmentation and fissuring, under 1.5 cm across', '2: partial-thickness defect, under 50% of thickness', '2A: surface damaged, under 50% of thickness. 2B: over 50%.'],
        ['3', 'III: same, over 1.5 cm across', '3: partial-thickness defect, over 50%', '3: bone exposed (3A cortex intact, 3B cortical cavitation)'],
        ['4', 'IV: erosion to bone', '4: full-thickness defect', '']
      ], 'Insall & Scott ch. 9, Table 9.1 (ICRS is the International Cartilage Repair Society). The columns are not matched row by row in the source, so read each column separately.'),
      link('/classifications/outerbridge', 'Outerbridge grade', 'In Tools, with the arthroscopic pictures'),
      link('/topic/scopy-knee-view-guide', 'Cartilage at arthroscopy: Outerbridge 0 to IV')
    ] },
    { id: 'defects', title: 'Defects on MRI', blocks: [
      fig('scopy-ins-cartilage-chondromalacia-mri', 'Low-grade chondromalacia: axial fat-suppressed T2 with swollen, hyperintense cartilage (arrow) along the median ridge of the patella.', INS('9.13', '191')),
      fig('scopy-ins-cartilage-partial-mri', 'Partial-thickness defect: axial fat-suppressed T2 with diffuse patellar thinning and a focal defect of the lateral facet (arrow), under 50% of the cartilage thickness.', INS('9.14', '191')),
      fig('scopy-ins-cartilage-fissure-mri', 'Full-thickness fissuring: axial fat-suppressed T2. (A) A small fissure at the medial patellar facet (arrow). (B) A broader area of surface irregularity and a full-thickness fissure at the lateral facet (arrow) in another patient.', INS('9.15', '191')),
      fig('scopy-ins-cartilage-fullthickness-mri', 'Focal full-thickness defect: coronal fat-suppressed T2 with a defect (arrow) along the lateral femoral condyle and reactive marrow oedema beneath it.', INS('9.16', '192')),
      fig('scopy-ins-cartilage-delamination-mri', 'Cartilage delamination: (A) sagittal fat-suppressed T2 with a broad area of full-thickness loss from the posterior medial femoral condyle (arrows). (B) The cartilage has delaminated and lies in the posterior joint space (arrow).', INS('9.17', '192'))
    ] },
    { id: 'osteochondral', title: 'Osteochondral injury and OCD', blocks: [
      p('A traumatic osteochondral lesion follows shear, compression or rotation. A flap or fragment can form and become a loose body. OCD is the chronic form, most common at 10 to 20 years, usually in the lateral part of the medial femoral condyle near the notch (Insall & Scott ch. 9).'),
      fig('scopy-ins-ocl-impaction-mri', 'Osteochondral impaction injury along the lateral femoral condyle (arrows), consistent with a pivot shift mechanism: sagittal fat-suppressed T2 (A), coronal fat-suppressed T2 (B) and coronal T1 (C).', INS('9.18', '193')),
      fig('scopy-ins-ocd-mri', 'Chronic osteochondral lesion (OCD) of the lateral part of the medial femoral condyle: coronal T1 (A), coronal fat-suppressed T2 (B) and sagittal fat-suppressed T2 (C). The cyst in (B) suggests instability. The black signal in (A) suggests necrosis beneath.', INS('9.19', '194')),
      table('Is the fragment unstable?', ['Sign on T2 fat-suppressed or STIR', 'Meaning'], [
        ['Linear high signal around the fragment', 'Unstable'],
        ['Cystic change between fragment and normal bone', 'Unstable'],
        ['Overlying cartilage defect or fissure', 'Unstable'],
        ['Intra-articular gadolinium beneath the fragment', 'Unstable']
      ], 'Insall & Scott ch. 9: one or more of these. Healing: no fluid between fragment and bone and the fat signal returns.')
    ], more: [
      fig('scopy-ins-ocd-unstable-mri', 'Unstable osteochondral lesion of the lateral part of the medial femoral condyle: coronal T1 (A), coronal fat-suppressed T2 (B) and sagittal fat-suppressed T2 (C). Fluid lies between the lesion and the normal femoral condyle. The caption in the book states this corresponds to Anderson stage IV.', INS('9.20', '195')),
      table('Two staging systems for OCD', ['Stage', 'Berndt and Harty', 'Anderson (MRI)'], [
        ['1', 'No break between lesion and bone. Stable.', 'I: bone marrow oedema'],
        ['2', 'Partly detached, stable', 'IIa: cystic change below. IIb: partly detached lesion with oedema.'],
        ['3', 'Completely detached, not displaced. Unstable.', 'III: fluid under a completely detached, undisplaced lesion'],
        ['4', 'Completely detached and displaced. Unstable.', 'IV: completely detached and displaced fragment']
      ], 'Insall & Scott ch. 9. The Anderson system was first made for the talus. Marrow oedema can occur at any stage, which is a criticism of it.')
    ] }
  ]
});

/* ------------------------------------------------------------------ K12 */
export const scopyMriPatella = pack({
  id: 'scopy-mri-patella-guide', title: 'The Kneecap on Imaging: Dislocation, MPFL and Measurements', place: 'scopyKneeImaging', updated: '2026-12-23',
  summary: 'MRI after a lateral patellar dislocation, MPFL and retinaculum, plus trochlear depth and TT-TG with their normal values',
  aliases: ['patellar dislocation MRI', 'MPFL tear MRI', 'medial patellofemoral ligament', 'patellar bone bruise', 'trochlear dysplasia', 'trochlear depth', 'trochlear groove depth', 'TT-TG', 'tibial tubercle trochlear groove', 'patellar instability imaging', 'lateral trochlea hypoplasia', 'patellar tendon rupture', 'quadriceps tendon rupture'],
  badges: ['MRI for Orthopaedic Surgeons ch. 8', 'Measurements in MSK Radiology ch. 14'],
  basis: 'MRI for Orthopaedic Surgeons ch. 8 (The Knee) · Cassar-Pullicino & Davies, Measurements in Musculoskeletal Radiology (2020), ch. 14 (Patellofemoral joint) · Insall & Scott ch. 1 (MPFL)',
  tagline: 'After a kneecap dislocation, look for the two bruises and the torn medial restraint. Then measure the trochlea and the tubercle.',
  stats: [
    ['>5 mm', 'Normal trochlear groove depth (3 to 5 mm hypoplasia, under 3 mm dysplasia)', 'ok', 'Measurements in MSK Radiology ch. 14, section 14.4.'],
    ['<15 mm', 'Normal TT-TG (15 to 20 borderline, over 20 abnormal)', 'op', 'Measurements in MSK Radiology ch. 14, section 14.14.'],
    ['50–60%', 'Restraint to lateral patellar movement that the MPFL gives in the first 20 to 30°', 'info', 'Insall & Scott ch. 1.'],
    ['20 mm', 'TT-TG upper limit used by Dejour: specific, poorly sensitive', 'warn', 'Measurements ch. 14: 56% of patients with instability and 3% of controls were above 20 mm.']
  ],
  look: [
    ['Bone bruise of the lateral trochlea or lateral femoral condyle and of the medial patella.', 'MRI for Orthopaedic Surgeons ch. 8.'],
    ['Tear of the medial retinaculum or the MPFL at its patellar attachment.', 'MRI for Orthopaedic Surgeons ch. 8, Fig. 8.31.'],
    'Trochlear shape: a flat or shallow groove'
  ],
  act: [
    ['Measure the trochlear groove depth on an axial image 3 cm above the joint line, or on a true lateral X-ray.', 'Measurements in MSK Radiology ch. 14.'],
    ['Measure the TT-TG on axial CT or MRI before any tibial tubercle surgery.', 'Measurements in MSK Radiology ch. 14.'],
    ['Look for loose bodies in a dislocated knee.', 'MRI for Orthopaedic Surgeons ch. 8, Fig. 8.35 lists loose bodies as a finding on knee MRI.']
  ],
  flags: [
    ['A different knee flexion gives a different TT-TG: about 1 mm less for every 5° more of flexion.', 'Measurements in MSK Radiology ch. 14, quoting Tanaka 2015.'],
    ['MRI TT-TG is about 2 mm lower than CT on average.', 'Measurements in MSK Radiology ch. 14, quoting Camp 2013.'],
    ['A hypoplastic lateral trochlea predisposes to dislocation.', 'MRI for Orthopaedic Surgeons ch. 8.']
  ],
  numbers: ['Trochlear depth: more than 5 mm normal, 3 to 5 mm hypoplasia, under 3 mm dysplasia.', 'TT-TG: under 15 mm normal, 15 to 20 mm borderline, over 20 mm abnormal.'],
  key: [
    ['The measurement is the lateral pull on the patella. If it is not matched by the vastus medialis obliquus, the patella tends to sublux laterally.', 'Measurements in MSK Radiology ch. 14.'],
    ['Look for other causes of a high TT-TG before surgery: femoral anteversion, external tibial torsion and subtalar pronation.', 'Measurements in MSK Radiology ch. 14.'],
    ['Surgical correction of a lateralised tubercle brings the distance down toward the normal range.', 'Measurements in MSK Radiology ch. 14, quoting Lustig 2007.']
  ],
  glance: [
    cards('After a patellar dislocation', ['Search', 'Two bruises', 'Lateral femoral condyle and medial patella', 'op'], ['Link', 'MPFL', 'Tear of the medial restraint', 'warn'], ['Layers', 'Trochlea', 'Shallow or dysplastic?', 'info'], ['Ruler', 'TT-TG', 'Under 15, 15 to 20, over 20 mm', 'op']),
    dodont(['Look at bruises, medial restraints and cartilage', 'Measure the trochlea and the TT-TG'], ['Use TT-TG alone to decide', 'Compare MRI and CT values without allowing for the 2 mm difference'])
  ],
  mistakes: [
    ['Using the TT-TG alone to explain instability', 'Even at 20 mm, many patients with instability are below it: sensitivity is poor.', 'Use it with the trochlea, the MPFL, the examination and the history (Measurements ch. 14).'],
    ['Comparing TT-TG from different knee positions or from CT and MRI', 'It falls with flexion and is about 2 mm less on MRI.', 'Use the same modality and a similar flexion angle for follow-up (Measurements ch. 14).'],
    ['Looking at the ligament and missing the cartilage', 'A lateral dislocation often damages the medial patellar facet and the lateral femoral condyle.', 'Check the cartilage and for loose bodies as well as the MPFL (MRI for Orthopaedic Surgeons ch. 8).']
  ],
  from: 'MRI for Orthopaedic Surgeons ch. 8; Measurements in Musculoskeletal Radiology ch. 14; Insall & Scott ch. 1.',
  refs: ['mri-ortho-knee', 'measure-msk-ch14', 'insall-6e-ch1', 'freitas-knee-atlas'],
  verify: [
    'Cut-offs for TT-TG vary between studies: Dejour 20 mm, Wittstein 10 mm for anterior knee pain, Pandit 10 ± 1 mm in controls. The book gives 15 mm as a compromise. We show the book’s three bands and name the spread.',
    'The measurements shown on X-ray in this app (sulcus angle, congruence angle, patellar height) are on the knee X-ray page. They are not repeated here.',
    'We have not given a plan for patellar instability treatment. That is outside this batch.'
  ],
  parts: [
    { id: 'dislocation', title: 'After a lateral dislocation', blocks: [
      fig('freitas-knee-axial-patellofemoral', 'A normal axial slice through the kneecap. Medial and lateral patellofemoral retinaculum, the cartilage of both patellar facets and of the trochlea. The medial retinaculum is where the MPFL tears.', FRK(34)),
      p('The usual picture is a bruise on the lateral femoral condyle, a bruise or fracture of the medial patella, and a torn medial retinaculum or MPFL.'),
      quickFig('scopy-mri-patellar-dislocation', 'Lateral patellar dislocation. (A) Axial T2: lateral patellar subluxation and chondral injury of the medial facet. (B) Sagittal fat-suppressed T2: a patellar fracture and bone bruise (arrow).', MRI('8.30 (A, B)', '183')),
      fig('scopy-mri-patellar-bone-bruise', 'The same series, sagittal fat-suppressed T2: impaction bone bruise of the anterolateral lateral femoral condyle (arrow).', MRI('8.30 (C)', '183')),
      fig('scopy-mri-mpfl-tear', 'Axial fat-suppressed T2, left knee: a tear (arrow) of the medial patellar retinaculum at its patellar attachment.', MRI('8.31', '184')),
      facts(
        ['The MPFL gives 50 to 60% of the restraint to lateral patellar dislocation in the first 20 to 30° of flexion. The patellomeniscal ligament gives 10 to 20%.', 'Insall & Scott ch. 1.'],
        ['A hypoplastic lateral trochlea predisposes to dislocation.', 'MRI for Orthopaedic Surgeons ch. 8.']
      ),
      link('/topic/scopy-meniscus-pf-exam-guide', 'Examination: apprehension, tilt and glide')
    ] },
    { id: 'tendons', title: 'Extensor tendon ruptures and loose bodies', blocks: [
      p('Examples from MRI for Orthopaedic Surgeons ch. 8 of three findings that are easy to miss: a ruptured patellar tendon, a ruptured quadriceps tendon, and a loose body in a recess.'),
      fig('scopy-mri-patellar-tendon-rupture', 'Patellar tendon rupture. Sagittal fat-suppressed PD (A) and sagittal T1 (B) show a complete tear (arrow on each) of the proximal patellar tendon.', MRI('8.32', '184')),
      fig('scopy-mri-quadriceps-rupture', 'Quadriceps tendon rupture. Sagittal fat-suppressed T2 (A) and sagittal T1 (B) show a rupture of the quadriceps tendon (arrow on each).', MRI('8.33', '185')),
      fig('scopy-mri-loose-body', 'Loose body, right knee. Coronal fat-suppressed T2 (A) and sagittal fat-suppressed PD (B) show a loose body (arrow on each) in the recess lateral to the posterior horn of the medial meniscus.', MRI('8.35', '186'))
    ] },
    { id: 'trochlea', title: 'Trochlear groove depth', blocks: [
      table('Trochlear groove depth', ['Depth', 'Meaning'], [
        ['More than 5 mm', 'Normal'],
        ['3 to 5 mm', 'Hypoplasia'],
        ['Less than 3 mm', 'Dysplasia']
      ], 'Measurements in MSK Radiology ch. 14, section 14.4.'),
      fig('scopy-meas-trochlear-depth-axial', 'Trochlear groove depth on axial CT or MRI, 3 cm above the joint line: (A + B) / 2 − C, where A and B are the heights of the lateral and medial condylar summits and C the deepest point of the groove, all measured from the posterior condylar line.', MEASURE_FIG('14.8', '564')),
      fig('scopy-meas-trochlear-depth-xray', 'Trochlear groove depth on a true lateral X-ray, measured 1 cm distal to the upper limit of the trochlea.', MEASURE_FIG('14.7', '564'))
    ], more: [
      warn('On a lateral X-ray the measurement is very sensitive to slight rotation. A true lateral is needed (Measurements ch. 14).'),
      link('/topic/knee-xray-guide', 'Sulcus angle, congruence angle and patellar height on X-ray')
    ] },
    { id: 'ttg', title: 'TT-TG distance', blocks: [
      table('TT-TG distance', ['Distance', 'Meaning'], [
        ['Under 15 mm', 'Normal'],
        ['15 to 20 mm', 'Borderline'],
        ['Over 20 mm', 'Abnormal']
      ], 'Measurements in MSK Radiology ch. 14, section 14.14.'),
      fig('scopy-meas-tt-tg', 'TT-TG on axial CT or MRI: perpendiculars are dropped from the posterior intercondylar line through the deepest point of the trochlear groove and through the apex of the tibial tuberosity, and the distance between them is measured.', MEASURE_FIG('14.33', '587')),
      facts(
        ['Dejour used 20 mm as the upper limit: 56% of patients with instability and 3% of controls were above it. This is specific but not sensitive.', 'Measurements in MSK Radiology ch. 14.'],
        ['Other studies suggest lower limits: 10 mm (Wittstein), and 10 ± 1 mm in controls (Pandit). 15 mm is often chosen as a compromise.', 'Measurements in MSK Radiology ch. 14.']
      )
    ] }
  ]
});
