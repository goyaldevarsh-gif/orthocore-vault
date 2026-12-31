import { FREITAS_FIG, INSALL_FIG, MRIBOOK_FIG } from '../courtesy';
import { cards, dodont, facts, fig, link, p, pack, pearl, quickFig, sequence, table, warn } from './kit';

/* Learning pages: how to READ an MRI. They gather the routine, a labelled normal, and normal next to abnormal,
   and point to the detailed pages. Every statement is taken from a page that already cites its book. */

const INS = (fg: string, pg: string) => INSALL_FIG(fg, pg);
const MRI = (fg: string, pg: string) => MRIBOOK_FIG(fg, pg);
const MRI1 = (fg: string, pg: string) => `Courtesy: Khanna AJ (ed). MRI for Orthopaedic Surgeons (Thieme, 2010), chapter 1, Essentials of MRI Physics and Pulse Sequences (Obray RW, Beall DP, Reeder JD, Carrino JA, Fayad LM), Figure ${fg}, p. ${pg}.`;
const MR = (f: string, pg: string) => `Courtesy: Khanna AJ (ed). MRI for Orthopaedic Surgeons (Thieme, 2010), chapter 4, The Shoulder (Farber AJ, Khanna AJ, Fayad LM, Johnson TS, McFarland EG), Fig. ${f}, p. ${pg}.`;
const FRK = (n: number) => FREITAS_FIG(`MRI Knee Anatomy atlas, image ${n}`, 'Knee/knee.php');
const FRS = (n: number) => FREITAS_FIG(`MRI Shoulder Anatomy atlas, image ${n}`, 'Shoulder/Shoulder.php');

/* ------------------------------------------------------------------ Knee */
export const scopyMriLearnKnee = pack({
  id: 'scopy-mri-learn-knee-guide', title: 'Learn the Knee MRI: Normal Next to Abnormal', place: 'scopyKneeImaging', updated: '2026-12-24',
  summary: 'A short routine for reading a knee MRI, then normal beside abnormal for the menisci, ACL, PCL, MCL, cartilage, bone bruise and MPFL, each with one line on how to spot it, and the things that fool you',
  aliases: ['learn knee MRI', 'how to read knee MRI', 'knee MRI normal vs abnormal', 'MRI spot diagnosis knee', 'MRI basics knee', 'knee MRI for beginners', 'MRI mimics knee', 'MRI pitfalls knee', 'meniscus tear how to spot', 'ACL tear how to spot', 'normal knee MRI'],
  badges: ['MRI for Orthopaedic Surgeons ch. 1, 8', 'Insall & Scott ch. 1, 9', 'Freitas knee atlas'],
  basis: 'MRI for Orthopaedic Surgeons ch. 1 and 8 · Insall & Scott Surgery of the Knee, 6th ed., ch. 1 and 9 · Freitas knee MRI atlas (labelled normal slices)',
  tagline: 'Same order every time. Learn the normal first. Then the abnormal is a change you can name: a line that reaches the surface, a band that has gone, a bright patch in the bone.',
  stats: [
    ['3 planes', 'Sagittal, coronal, axial, and confirm each finding in a second plane', 'info', 'MRI for Orthopaedic Surgeons ch. 8: knee MRI is done in all three planes, with fat suppression in at least one.'],
    ['Grade III', 'Only a meniscal signal that reaches a surface is a tear', 'op', 'Insall & Scott ch. 1, Fig. 1.27. MRI for Orthopaedic Surgeons ch. 8 warns against calling grade II a tear.'],
    ['3 to 4 mm', 'Usual slice thickness on spin-echo knee sequences, so a small lesion shows on only one or two slices', 'info', 'MRI for Orthopaedic Surgeons ch. 8 gives the slice thickness. The remark about small lesions is our own reasoning.']
  ],
  look: [
    ['Name the sequence. Then read sagittal, coronal, axial, in that order.', 'Our teaching routine; MRI for Orthopaedic Surgeons ch. 8 describes the three planes and the sequences.'],
    ['Look for the bone bruise on every plane: its place tells you the injury.', 'MRI for Orthopaedic Surgeons ch. 8, Fig. 8.17 shows a bruise of the lateral femoral condyle and of the back of the lateral tibial plateau (see the ligament page).']
  ],
  act: [
    ['Know the normal of each structure before you hunt for the tear.', 'Insall & Scott ch. 1 and the Freitas atlas show the normal.'],
    ['Confirm every tear on a second plane.', 'A simple reading rule of ours, also stated on the Meniscus and Ligament MRI pages.'],
    ['Compare the T1 and the fat-suppressed image of the same slice.', 'MRI for Orthopaedic Surgeons ch. 8, Fig. 8.2 shows one tear on both.']
  ],
  flags: [
    ['Grade I and II meniscal signal are not tears.', 'MRI for Orthopaedic Surgeons ch. 8.'],
    ['Normal ligaments and tendons beside the menisci can look like a tear.', 'Insall & Scott ch. 1, Figs. 1.33, 1.36 and 1.37.'],
    ['Bone bruises are hard to see without fat suppression.', 'MRI for Orthopaedic Surgeons ch. 1, Fig. 1.12.']
  ],
  numbers: ['Slices are 3 to 4 mm thick on usual spin-echo knee sequences.', 'Magic angle: ordered tissue at 55 degrees to the main field gives extra signal and can look abnormal.'],
  key: [
    ['A normal meniscus is a triangle of even low signal. A tear is a bright line that touches the top or bottom surface.', 'Insall & Scott ch. 1, Fig. 1.27.'],
    ['A normal PCL is a dark band with no signal inside it. In an acute ACL tear the band is replaced by a swollen bright mass; in a PCL tear it is thick with abnormal signal.', 'MRI for Orthopaedic Surgeons ch. 8, Figs. 8.16, 8.22 and 8.23.'],
    ['Cartilage and bone are read on fat-suppressed fluid images: fluid and oedema are bright.', 'MRI for Orthopaedic Surgeons ch. 1, Fig. 1.12; Insall & Scott ch. 9, Fig. 9.12.']
  ],
  glance: [
    sequence('Knee MRI routine', 'Name the sequence (T1, PD, T2, fat suppressed)', 'Sagittal, lateral to medial: menisci, ACL, PCL, extensor tendons', 'Coronal, front to back: collaterals, menisci, notch, back corner', 'Axial: patella, trochlea, retinacula, popliteal fossa', 'Bone marrow on every plane: bruise pattern', 'Second plane for every finding; T1 for detail'),
    cards('Normal, then the change', ['Layers', 'Meniscus', 'Even dark triangle, bright line to the surface = tear', 'info'], ['Layers', 'ACL / PCL', 'Dark band, bright or lost = tear', 'info'], ['Layers', 'MCL', 'Thin dark band, bright fluid around it = sprain', 'info'], ['Layers', 'Cartilage', 'Smooth grey layer, defect filled with bright fluid', 'info'], ['Layers', 'Bone', 'Bright patch on fat-suppressed T2 = bruise', 'info']),
    dodont(['Read all three planes', 'Learn the normal variants', 'Confirm on a second plane'], ['Call grade II signal a tear', 'Trust one slice', 'Skip the bone marrow'])
  ],
  mistakes: [
    ['Hunting for the tear before knowing the normal', 'The transverse ligament, the meniscofemoral ligaments and the popliteus tendon sit right beside the menisci and can look like a tear.', 'Look at the normal pictures on this page first (Insall & Scott ch. 1).'],
    ['Reading the menisci on a fat-suppressed image only', 'Fat suppression makes fluid stand out but changes the look of normal tissue.', 'Match with the PD or T1 image of the same slice (MRI for Orthopaedic Surgeons ch. 8, Fig. 8.2).'],
    ['Stopping at the ligament and missing the bone bruise', 'The bruise pattern shows how the knee moved and what else may be torn.', 'Scan the marrow of the femur and tibia on every plane.']
  ],
  from: 'MRI for Orthopaedic Surgeons ch. 1 and 8; Insall & Scott ch. 1 and 9; Freitas knee atlas (labelled normal slices).',
  refs: ['mri-ortho-ch1', 'mri-ortho-knee', 'insall-6e-ch1', 'insall-6e-ch9', 'freitas-knee-atlas', 'freitas-knee-basic', 'freitas-knee-checklist'],
  verify: [
    'This page repeats pictures that are also on the detailed knee MRI pages, on purpose: it puts normal and abnormal side by side. The detail, the other tear patterns and the numbers stay on those pages.',
    'The reading routine is the same as the one on the “Reading a knee MRI in a fixed order” page (our own routine). Other radiologists use other orders; keep one.',
    'The Freitas atlas slices are labelled normals but the atlas does not say which sequence they are. They look like T1 or PD without fat suppression. The abnormal pictures from the books are mostly fat-suppressed, so brightness is not directly comparable; compare the shape and the position.',
    'Normal and abnormal pictures come from different patients. We do not have a same-patient pair in our books.',
    'The “how to spot it” lines come from the captions and text of the figures they sit beside; no new numbers are added.'
  ],
  parts: [
    { id: 'routine', title: 'A routine: look here first, then here', blocks: [
      quickFig('scopy-mri-pcl-normal-torn', 'Normal next to abnormal in one picture. Left: a normal PCL on sagittal T2, with no signal inside it. Right: thickening and abnormal signal in the PCL (arrow), a tear.', MRI('8.22 and 8.23', '178')),
      table('The routine', ['Step', 'Look at', 'Then ask'], [
        ['1', 'The sequence: T1, PD, T2, fat suppressed', 'Is fluid bright (T2, fat suppressed) or dark (T1)?'],
        ['2', 'Sagittal, lateral to medial', 'Lateral meniscus, ACL, PCL, medial meniscus, extensor tendons'],
        ['3', 'Coronal, front to back', 'Collaterals, both menisci, the notch, the back corner'],
        ['4', 'Axial', 'Patellar and trochlear cartilage, medial retinaculum, popliteal fossa'],
        ['5', 'Bone marrow on every plane', 'Is there a bruise? Where? It fits one injury pattern'],
        ['6', 'Each finding in a second plane', 'Does the same signal show on the next slice and in the other plane?']
      ], 'Our teaching routine, built on MRI for Orthopaedic Surgeons ch. 8 (planes and sequences).'),
      link('/topic/scopy-mri-read-guide', 'Reading a knee MRI in a fixed order', 'Sequences, artifacts, normal cruciates and collaterals'),
      link('/checklists/scopy-knee-mri-read', 'Knee MRI: reading checklist')
    ] },
    { id: 'meniscus', title: 'Meniscus: normal and torn', blocks: [
      fig('freitas-knee-sagittal-medial-meniscus', 'Normal. A sagittal slice of the medial meniscus: the anterior and posterior horns are even low-signal triangles, with the femoral and tibial cartilage above and below. The posterior horn is the larger one.', FRK(17)),
      fig('scopy-mri-horizontal-tear', 'Abnormal. Horizontal tear of the posterior horn of the medial meniscus on T1 (A) and fat-suppressed PD (B). The bright line runs into the meniscus and reaches the undersurface (arrow).', MRI('8.2', '166')),
      facts(
        ['How to spot it: the normal horn is one dark triangle. A tear is a bright line inside it that touches the top or the bottom surface.', 'Insall & Scott ch. 1, Fig. 1.27: grade III signal reaches a surface; grades I and II do not.'],
        ['A bright line that stays inside the meniscus is grade I or II. Do not call it a tear.', 'Insall & Scott ch. 1, Fig. 1.27; MRI for Orthopaedic Surgeons ch. 8.'],
        ['A torn piece that has flipped into the notch is a bucket-handle: look for a second, smaller “PCL” beside the real one (the double-PCL sign).', 'MRI for Orthopaedic Surgeons ch. 8, Fig. 8.8.']
      ),
      link('/topic/scopy-mri-meniscus-guide', 'Meniscus on MRI', 'Radial, root, longitudinal, flaps and bucket-handle tears, with pictures')
    ] },
    { id: 'ligaments', title: 'ACL, PCL and MCL: normal and torn', blocks: [
      fig('freitas-knee-sagittal-cruciates', 'Normal. A labelled sagittal slice: find the ACL and the PCL, the patellar ligament in front, and the tibial spine.', FRK(13)),
      fig('scopy-mri-acl-pseudomass', 'Abnormal. Sagittal fat-suppressed PD: in an acute ACL tear the dark band is replaced by a swollen, bright mass of fibres (arrow), the “pseudomass”.', MRI('8.16', '175')),
      facts(
        ['ACL: a normal ACL is a continuous dark band that runs obliquely. A tear shows the band lost, a wavy contour, or a bright swollen mass in its place.', 'MRI for Orthopaedic Surgeons ch. 8, Fig. 8.16.'],
        ['PCL: a normal PCL is uniformly dark and sharply curved. A tear shows thickening and bright signal inside it.', 'MRI for Orthopaedic Surgeons ch. 8, Figs. 8.22 and 8.23.'],
        ['Secondary signs of an ACL tear: a bone bruise of the lateral femoral condyle and the back of the lateral tibial plateau, and a small flake off the lateral tibial plateau (Segond).', 'MRI for Orthopaedic Surgeons ch. 8, Figs. 8.17 and 8.20.']
      ),
      fig('freitas-knee-coronal-cruciates-collaterals', 'Normal. A labelled coronal slice: the tibial collateral ligament (MCL) is a thin dark band along the medial side, over both menisci.', FRK(68)),
      fig('scopy-ins-mri-mcl-grades', 'Abnormal. MCL injury on coronal fat-suppressed PD. (A) Grade I: ligament intact, with signal around it. (B) Grade II: thickening and abnormal signal. (C) A more severe grade II: disrupted fibres but still taut. (D) Grade III: complete disruption.', INS('1.68', '35')),
      facts(
        ['MCL: the normal band is thin and dark. Signal around it or in it is an injury. The grade is how much of the band is still there.', 'Insall & Scott ch. 1, Fig. 1.68.']
      ),
      link('/topic/scopy-mri-ligament-guide', 'Ligaments on MRI', 'ACL, PCL, collaterals, corners and dislocation, with pictures')
    ] },
    { id: 'cartilage-bone', title: 'Cartilage and bone: normal and abnormal', blocks: [
      fig('scopy-ins-cartilage-normal-mri', 'Normal articular cartilage on coronal T1 (A), sagittal PD (B), axial fat-suppressed T2 (C) and sagittal fat-suppressed T2 (D). Cartilage is intermediate in signal on T1 and T2, and fat suppression makes it relatively brighter. Note the poor contrast with joint fluid on T1 (A).', INS('9.12', '190')),
      fig('scopy-ins-cartilage-fullthickness-mri', 'Abnormal. A full-thickness defect on the lateral femoral condyle, coronal fat-suppressed T2 (arrow), with bone oedema under it.', INS('9.16', '192')),
      facts(
        ['Cartilage: normal is a smooth, even grey layer. A defect is a gap in that layer filled with bright fluid. A full-thickness defect often has bright marrow oedema beneath it.', 'Insall & Scott ch. 9, Figs. 9.12 to 9.16.'],
        ['Cartilage and fluid look alike on T1, so use a fat-suppressed fluid image for defects.', 'Insall & Scott ch. 9, Fig. 9.12.']
      ),
      fig('scopy-ins-mri1-t2fs', 'Bone bruise. Sagittal fat-suppressed T2: bright patches in the lateral femoral condyle and the tibia (arrows). Without fat suppression these are hard to see.', MRI1('1.12', '11')),
      facts(
        ['Bone bruise: a bright patch in the marrow on a fat-suppressed fluid image. It is hard to see without fat suppression.', 'MRI for Orthopaedic Surgeons ch. 1, Fig. 1.12.']
      ),
      link('/topic/scopy-mri-cartilage-guide', 'Cartilage and OCD on MRI', 'Grades, delamination, impaction injury and unstable OCD')
    ] },
    { id: 'patella', title: 'Patella: normal and after a dislocation', blocks: [
      fig('freitas-knee-axial-patellofemoral', 'Normal. A labelled axial slice through the patella: the medial and lateral retinaculum, the cartilage of both patellar facets and of the trochlea.', FRK(34)),
      fig('scopy-mri-mpfl-tear', 'Abnormal. Axial fat-suppressed T2, left knee: a tear (arrow) of the medial retinaculum at its patellar attachment, the MPFL.', MRI('8.31', '184')),
      facts(
        ['MPFL: the normal medial retinaculum is a thin dark band beside the patella. After a dislocation it can be torn, as on the picture above.', 'MRI for Orthopaedic Surgeons ch. 8, Fig. 8.31.'],
        ['Also look for an impaction bone bruise of the anterolateral lateral femoral condyle.', 'MRI for Orthopaedic Surgeons ch. 8, Fig. 8.30 C.']
      ),
      link('/topic/scopy-mri-patella-guide', 'The patella on imaging', 'Dislocation, MPFL, trochlear depth and TT-TG')
    ] },
    { id: 'mimics', title: 'Pitfalls and mimics', blocks: [
      table('Looks like a tear, but is normal or something else', ['Looks like', 'Really is', 'How to tell'], [
        ['Tear at the front of the lateral or medial meniscus', 'The join of the transverse intermeniscal ligament and the anterior horn', 'Follow the ligament across on the axial image (Insall & Scott Fig. 1.33)'],
        ['Tear at the back of the lateral meniscus', 'A meniscofemoral ligament (Humphry in front of the PCL, Wrisberg behind it)', 'Trace it to the PCL and the femur (Insall & Scott Fig. 1.36)'],
        ['Tear next to the lateral meniscus posterior horn', 'The popliteus tendon at the popliteal hiatus', 'Look for the tendon and only call a tear if the rim itself is split (Insall & Scott Fig. 1.37)'],
        ['A bright meniscus without a surface line', 'Grade I or II signal: young vascular meniscus, degeneration, or the magic angle', 'It does not reach a surface, so it is not a tear (MRI for Orthopaedic Surgeons ch. 8)'],
        ['Bright tendon or ligament', 'The magic angle: ordered fibres at 55 degrees to the magnet', 'Know that it exists (MRI for Orthopaedic Surgeons ch. 1); the knee page lists no places where it appears']
      ], 'Insall & Scott ch. 1; MRI for Orthopaedic Surgeons ch. 1 and 8.'),
      warn('A tear seen on one slice only is much less certain. Look for it on the next slice and in the other plane.'),
      pearl('If you cannot name the normal structure at the spot, scroll to the Freitas pictures above and find it first.'),
      link('/topic/scopy-mri-read-guide', 'Reading a knee MRI in a fixed order', 'The traps with their pictures')
    ], more: [
      p('Gaps in our books (stated so that you know what is not shown here): our labelled normal slices are all without fat suppression, so there is no labelled normal on the fat-suppressed images most abnormal pictures use. There is no same-patient normal and torn pair. Postoperative knees and metal artifact are not covered.')
    ] }
  ]
});

/* ------------------------------------------------------------------ Shoulder */
export const scopyMriLearnShoulder = pack({
  id: 'scopy-shoulder-mri-normal-guide', title: 'Learn the Shoulder MRI: Normal on Each Plane', place: 'scopyShoulderImaging', updated: '2026-12-24',
  summary: 'A routine for the shoulder MRI, labelled normal slices on the oblique coronal, oblique sagittal and axial planes, then normal beside abnormal for the cuff, labrum and biceps, and the things that fool you',
  aliases: ['learn shoulder MRI', 'normal shoulder MRI', 'shoulder MRI anatomy', 'shoulder MRI labelled', 'oblique coronal', 'oblique sagittal', 'axial shoulder MRI', 'shoulder MRI normal vs abnormal', 'MRI shoulder for beginners', 'how to read shoulder MRI', 'shoulder MRI pitfalls', 'rotator cuff MRI how to spot'],
  badges: ['DeLee & Drez ch. 44', 'MRI for Orthopaedic Surgeons ch. 4', 'Freitas shoulder atlas'],
  basis: 'DeLee & Drez ch. 44 (Lindell, Sanders) · MRI for Orthopaedic Surgeons ch. 4 (Farber, Khanna et al.) · Freitas shoulder MRI atlas (labelled normal slices)',
  tagline: 'Three planes, each with a job. Learn the labelled normal on each plane, then the abnormal is a gap, a bright line or a missing structure that you can name.',
  stats: [
    ['3 planes', 'Oblique coronal, oblique sagittal, axial: each structure has a best plane', 'info', 'DeLee ch. 44; MRI for Orthopaedic Surgeons ch. 4.'],
    ['4 tendons', 'Supraspinatus above, infraspinatus behind, subscapularis in front, teres minor below behind', 'info', 'Labelled on the Freitas oblique sagittal slice.'],
    ['T1', 'Check the T1 image for fat in the muscle: fat-suppressed images can look normal', 'warn', 'DeLee ch. 44, Fig. 44-23.']
  ],
  look: [
    ['Name the sequence and the arm position first.', 'DeLee ch. 44: arm position changes how the labrum looks.'],
    ['Read in one order: bone and outlet, cuff, biceps and interval, labrum and capsule.', 'DeLee ch. 44.']
  ],
  act: [
    ['Cuff: oblique coronal and oblique sagittal. Labrum: axial, plus coronal for the top.', 'DeLee ch. 44; MRI for Orthopaedic Surgeons ch. 4 (best-plane table on the reading page).'],
    ['Confirm each finding in a second plane.', 'DeLee ch. 44.'],
    ['Look at the T1 sagittal for muscle fat.', 'DeLee ch. 44, Fig. 44-23.']
  ],
  flags: [
    ['A tendon that is bright on T1 or PD and fades on T2 may be the magic angle, not a tear.', 'MRI for Orthopaedic Surgeons ch. 4; DeLee ch. 44.'],
    ['A sublabral recess, foramen or a Buford complex can look like a labral tear.', 'DeLee ch. 44; MRI for Orthopaedic Surgeons ch. 4.'],
    ['An arm turned out spoils the view of the anterior labrum.', 'DeLee ch. 44.']
  ],
  numbers: ['Normal axillary capsule: under 4 mm.', 'Four cuff tendons: supraspinatus, infraspinatus, subscapularis, teres minor.'],
  key: [
    ['Supraspinatus is read on the oblique coronal and oblique sagittal planes. Subscapularis on axial and oblique sagittal.', 'DeLee ch. 44; MRI for Orthopaedic Surgeons ch. 4.'],
    ['Labrum: axial for the anterior and posterior, coronal for the top. A normal labrum is a dark triangle.', 'DeLee ch. 44; Fig. 44-36.'],
    ['A full-thickness cuff tear goes through the whole thickness of the tendon; the tendon end may be pulled back.', 'MRI for Orthopaedic Surgeons ch. 4, Figs. 4.19 and 4.20.']
  ],
  glance: [
    sequence('Shoulder MRI routine', 'Sequence and arm position', 'Oblique coronal: acromion, AC joint, supraspinatus tendon and muscle, superior labrum, axillary recess', 'Oblique sagittal: acromion shape, four tendons around the head, muscle fat on T1', 'Axial: biceps in the groove, subscapularis, anterior and posterior labrum, glenoid', 'Second plane for each finding'),
    cards('Best plane', ['Layers', 'Supraspinatus', 'Oblique coronal + sagittal', 'info'], ['Layers', 'Subscapularis', 'Axial + oblique sagittal', 'info'], ['Layers', 'Labrum anterior and posterior', 'Axial', 'info'], ['Layers', 'Superior labrum', 'Oblique coronal', 'info'], ['Layers', 'Biceps in groove', 'Axial', 'info']),
    dodont(['Learn the labelled normal on each plane', 'Check T1 for fat', 'Know the sublabral variants'], ['Call a tear on one plane', 'Read the arthrogram without knowing the arm position', 'Skip the muscle'])
  ],
  mistakes: [
    ['Calling a variant a tear', 'The sublabral recess, foramen and Buford complex sit where a labral tear would be.', 'Know where the normal labrum and the middle glenohumeral ligament lie on the axial slice below (DeLee ch. 44).'],
    ['Reading the cuff on one plane', 'A tendon is cut across or along depending on the plane, so a tear can hide.', 'Read the supraspinatus on oblique coronal and oblique sagittal (MRI for Orthopaedic Surgeons ch. 4).'],
    ['Stopping at the fat-suppressed image', 'It can look normal while the T1 shows severe fat in the muscle.', 'Always look at the T1 sagittal (DeLee ch. 44).']
  ],
  from: 'DeLee & Drez ch. 44; MRI for Orthopaedic Surgeons ch. 4; Freitas shoulder atlas (labelled normal slices).',
  refs: ['delee-4e-ch44', 'mri-ortho-shoulder', 'freitas-shoulder-atlas', 'freitas-shoulder-mri'],
  verify: [
    'The Freitas atlas slices are labelled normals, but the atlas does not say which sequence they are and does not give a plane name. By their look they are T1-type slices (fat is bright). We named the plane from the red line on the small scout in each picture.',
    'The labelled normal slices are from one volunteer. Individual anatomy varies.',
    'The abnormal pictures come from different patients, from MRI for Orthopaedic Surgeons ch. 4. Most are fat-suppressed, so brightness is not comparable with the T1-type normals; compare the shape and the position.',
    'The routine and best-plane table follow DeLee ch. 44 and MRI for Orthopaedic Surgeons ch. 4. This page adds no new numbers; the detail stays on the cuff and labrum pages.',
    'The figures on the cuff, labrum and biceps are also on the detailed pages. They are repeated here on purpose, to set normal beside abnormal.'
  ],
  parts: [
    { id: 'routine', title: 'A routine: look here first, then here', blocks: [
      quickFig('freitas-shoulder-coronal-labrum', 'A labelled normal oblique coronal slice: acromion and AC joint on top, the supraspinatus tendon over the humeral head, the superior labrum and inferior labrum, the glenoid, and the inferior glenohumeral ligament in the axillary recess. The red line on the small scout shows where the slice was taken.', FRS(42)),
      table('The routine', ['Step', 'Plane', 'Look at'], [
        ['1', 'Sequence and arm position', 'T1, PD or T2? Fat suppressed? Arm at the side, turned in or out?'],
        ['2', 'Oblique coronal', 'Acromion and AC joint, supraspinatus tendon and muscle, superior labrum, axillary recess'],
        ['3', 'Oblique sagittal', 'Acromion shape, the four tendons around the head, muscle fat on T1, the biceps in front'],
        ['4', 'Axial', 'Biceps in the groove, subscapularis, anterior and posterior labrum, the middle glenohumeral ligament, glenoid'],
        ['5', 'Second plane', 'Does the finding show in another plane?']
      ], 'DeLee & Drez ch. 44; MRI for Orthopaedic Surgeons ch. 4.'),
      link('/topic/scopy-shoulder-mri-read-guide', 'Shoulder MRI: how to read it', 'Sequences, arm position, arthrogram, order, traps'),
      link('/checklists/scopy-shoulder-mri-read', 'Shoulder MRI: reading checklist')
    ] },
    { id: 'coronal', title: 'Oblique coronal: normal', blocks: [
      fig('freitas-shoulder-coronal-labrum', 'Oblique coronal, anterior part. Find: the supraspinatus tendon crossing the top of the head to the greater tuberosity; the superior labrum at the top of the glenoid; the inferior labrum; and the inferior glenohumeral ligament with the axillary recess. The long head of the biceps is labelled at the top left.', FRS(42)),
      fig('freitas-shoulder-coronal-posterior', 'Oblique coronal, further back. The supraspinatus and infraspinatus tendons together at the greater tuberosity, with the infraspinatus muscle behind, and the posterior inferior glenohumeral ligament.', FRS(45)),
      facts(
        ['The supraspinatus tendon runs over the top of the head to the greater tuberosity and is dark when normal. Fluid signal in it, or a tendon that stops short, is the finding.', 'MRI for Orthopaedic Surgeons ch. 4, Figs. 4.18 to 4.20.'],
        ['The superior labrum is read on this plane. A normal labrum is a dark triangle.', 'DeLee ch. 44, Fig. 44-36.']
      )
    ] },
    { id: 'sagittal', title: 'Oblique sagittal: normal', blocks: [
      fig('freitas-shoulder-sagittal-cuff', 'Oblique sagittal through the head. Find: the acromion on top, the supraspinatus and infraspinatus tendons over the head, the subscapularis tendon in front, the long head of the biceps in front, and the teres minor tendon below behind. The coracoacromial and coracohumeral ligaments are labelled in front.', FRS(61)),
      fig('freitas-shoulder-sagittal-anchor', 'A slice further in. Find: the biceps anchor on the superior labrum, the coracoid, the coracoclavicular and coracoacromial ligaments, the supraspinatus and infraspinatus, the subscapularis, and the axillary recess with the inferior capsule.', FRS(67)),
      facts(
        ['The tendons make a ring around the head: supraspinatus on top, infraspinatus and teres minor behind, subscapularis in front.', 'Labelled on the Freitas slice above; DeLee ch. 44 gives the planes.'],
        ['The acromion shape (flat, curved, hooked) is read on the oblique sagittal slice just lateral to the AC joint.', 'DeLee ch. 44; MRI for Orthopaedic Surgeons ch. 4.'],
        ['Fat in the cuff muscle is judged on the T1 sagittal slice.', 'DeLee ch. 44, Fig. 44-23.']
      )
    ] },
    { id: 'axial', title: 'Axial: normal', blocks: [
      fig('freitas-shoulder-axial-labrum', 'Axial through the middle of the head. Find: the long head of the biceps in the bicipital groove, between the lesser and greater tuberosities; the subscapularis tendon in front; the anterior labrum and the posterior labrum; the glenoid; the middle glenohumeral ligament; the infraspinatus and teres minor behind.', FRS(14)),
      fig('freitas-shoulder-axial-lower', 'Axial a little lower. The anterior capsule, the anterior labrum and the posterior labrum are labelled, with the glenoid and the biceps in the groove.', FRS(16)),
      facts(
        ['A normal labrum is a dark triangle at the front and the back of the glenoid. The middle glenohumeral ligament runs between the anterior labrum and the subscapularis.', 'DeLee ch. 44, Figs. 44-36 and 44-39.'],
        ['Find the biceps tendon in the bicipital groove on the labelled slice above. Check it on every slice of the groove.', 'MRI for Orthopaedic Surgeons ch. 4, Fig. 4.27.']
      )
    ] },
    { id: 'pairs', title: 'Normal next to abnormal', blocks: [
      fig('scopy-sh-mr4_20', 'Cuff tear. Coronal oblique PD: a full-thickness supraspinatus tear with retraction of the tendon. The muscle shows slightly more signal: early atrophy. Compare with the labelled normal supraspinatus tendon above.', MR('4.20', '108')),
      facts(
        ['How to spot it: the normal tendon is a continuous dark band to the greater tuberosity. A full-thickness tear is bright fluid right through the tendon, often with the stump pulled back.', 'MRI for Orthopaedic Surgeons ch. 4, Figs. 4.19 and 4.20.']
      ),
      fig('scopy-sh-mr4_2', 'Labral tear. Axial PD of the right shoulder: a labral tear of a Bankart lesion (arrow). Compare with the labelled normal anterior labrum above.', MR('4.2', '98')),
      facts(
        ['How to spot it: the normal anterior labrum is a dark triangle on the glenoid rim. A Bankart tear is a bright line through it or a torn, displaced labrum.', 'MRI for Orthopaedic Surgeons ch. 4, Fig. 4.2; DeLee ch. 44, Fig. 44-36.']
      ),
      fig('scopy-sh-mr4_27', 'Biceps rupture. Axial fat-suppressed T2: no biceps tendon in the groove (thin arrow) and complex fluid in the sheath (thick arrow): a complete rupture. Compare with the labelled normal biceps in the groove above.', MR('4.27', '111')),
      facts(
        ['How to spot it: a normal tendon sits in the groove. An empty groove with fluid in the sheath is a complete rupture.', 'MRI for Orthopaedic Surgeons ch. 4, Fig. 4.27.']
      ),
      link('/topic/scopy-cuff-mri-guide', 'Rotator cuff on MRI', 'Tendinosis, partial and full tears, retraction, fat'),
      link('/topic/scopy-labrum-mri-guide', 'Labrum, SLAP, HAGL and pulley on MRI', 'Variants, SLAP types, Bankart family, biceps')
    ] },
    { id: 'mimics', title: 'Pitfalls and mimics', blocks: [
      table('Looks like disease, but is not', ['Looks like', 'Really is', 'How to tell'], [
        ['Bright cuff tendon on T1 or PD', 'Magic angle', 'Fades as TE lengthens (MRI for Orthopaedic Surgeons ch. 4; DeLee ch. 44)'],
        ['Front labral tear', 'The middle glenohumeral ligament', 'Trace the ligament over several axial slices (MRI for Orthopaedic Surgeons ch. 4)'],
        ['Superior labral tear', 'A sublabral recess', 'Smooth, tapering, curving medially; the labrum is not displaced (DeLee ch. 44, Fig. 44-36)'],
        ['A missing front-upper labrum', 'Sublabral foramen or Buford complex', 'Only in the front-upper quarter; a Buford has a thick cord-like ligament'],
        ['A thick subscapularis', 'Arm turned in', 'Check the arm position (DeLee ch. 44)']
      ], 'DeLee & Drez ch. 44; MRI for Orthopaedic Surgeons ch. 4.'),
      warn('Do not call a tear on one plane or one slice. Find it in a second plane.'),
      pearl('If you cannot name the structure at the spot, go back to the labelled slices above and find it first.')
    ], more: [
      p('Gaps in our books (stated so that you know what is not shown here): our labelled normal slices are T1-type, with no labelled fat-suppressed or arthrogram normal set here, and no labelled abduction-external-rotation (ABER) normal. The abnormal pictures are from different patients; there is no same-patient pair.')
    ] }
  ]
});
