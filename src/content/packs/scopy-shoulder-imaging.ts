import { cards, dodont, facts, fig, ifthen, link, pack, pearl, quickFig, remember, sequence, table, warn } from './kit';
import { MEASURE_FIG as ME } from '../courtesy';

const DEL = (ch: number, authors: string, f: string, pg: string) => `Courtesy: DeLee JC, Drez D Jr, Miller MD (eds). DeLee & Drez’s Orthopaedic Sports Medicine, 4th ed (Elsevier, 2015), chapter ${ch} (${authors}), Fig. ${f}, p. ${pg}.`;
const D44 = (f: string, pg: string) => DEL(44, 'Lindell K, Sanders TG', f, pg);
const D46 = (f: string, pg: string) => DEL(46, 'Thompson M, Al-Saati M, Litchfield R', f, pg);
const MR = (f: string, pg: string) => `Courtesy: Khanna AJ (ed). MRI for Orthopaedic Surgeons (Thieme, 2010), chapter 4, The Shoulder (Farber AJ, Khanna AJ, Fayad LM, Johnson TS, McFarland EG), Fig. ${f}, p. ${pg}.`;
const SO = (ch: number, f: string) => `Courtesy: Itoi E. Shoulderology: Searching for Whys Related to the Shoulder (Springer, 2023), chapter ${ch}, Fig. ${f}.`;

/* ------------------------------------------------------------------ S9 */
export const scopyShoulderXray = pack({
  id: 'scopy-shoulder-xray-guide', title: 'Shoulder X-ray Views', place: 'scopyShoulderImaging', updated: '2026-12-23',
  summary: 'True AP, Grashey, axillary, scapular Y, Stryker notch, West Point, outlet and Zanca views: how each is taken, what it answers, and the acromion and subacromial-space measures',
  aliases: ['shoulder x-ray', 'shoulder radiograph', 'Grashey view', 'true AP shoulder', 'axillary view', 'scapular Y view', 'Stryker notch view', 'West Point view', 'supraspinatus outlet view', 'Zanca view', 'acromiohumeral distance', 'Bigliani acromion', 'os acromiale', 'Garth view', 'apical oblique'],
  badges: ['DeLee & Drez ch. 44, 45, 46', 'Measurements in MSK Radiology ch. 8'],
  basis: 'DeLee & Drez ch. 44 (Lindell, Sanders), ch. 45 and ch. 46 · Measurements in Musculoskeletal Radiology (2020) ch. 8',
  tagline: 'Ask the question, then pick the view. Position of the head: axillary. Joint space: Grashey. Acromion: outlet. Hill-Sachs: Stryker notch. Glenoid rim: West Point.',
  stats: [
    ['35–40°', 'The patient is turned back for the true AP (Grashey) view, so the joint is seen edge-on', 'info', 'DeLee ch. 44. The glenoid faces forwards about 40°, so on a plain AP the head and glenoid overlap.'],
    ['4 views', 'Standard set before shoulder arthroscopy: true AP, outlet, axillary, bilateral Zanca', 'info', 'DeLee ch. 45: this is the authors’ own routine.'],
    ['<7 mm', 'Gap between the head and the acromion: a high-riding head, linked with a chronic cuff tear', 'warn', 'DeLee ch. 44. Measurements ch. 8 gives about 10.5 mm as the usual value on a radiograph.']
  ],
  look: [
    ['Is the head centred on the glenoid on the axillary view?', 'DeLee ch. 44: the axillary view shows anterior or posterior subluxation and dislocation best.'],
    ['Acromion: shape, spur, os acromiale. Head: high-riding, sclerosis of the greater tuberosity.', 'DeLee ch. 44: these are the plain-film signs that go with cuff disease.']
  ],
  act: [
    ['Painful shoulder: true AP, outlet and axillary. Add a Zanca view for the AC joint.', 'DeLee ch. 45.'],
    ['After any reduction of a dislocation, take an axillary view.', 'DeLee ch. 46: every emergency patient needs one before leaving.'],
    ['Suspect bone loss: add West Point (glenoid) and Stryker notch or Garth (humeral head), or go straight to CT.', 'DeLee ch. 44 and 46. Details on the bone-loss page.']
  ],
  flags: [
    ['The axillary view shows position well but bone detail poorly.', 'DeLee ch. 44.'],
    ['West Point is hard to take in acute trauma. Keep it for subacute or chronic instability.', 'DeLee ch. 44: the patient lies prone with the arm abducted 90°.'],
    ['Stryker notch shows the humeral head. It is very limited for the glenoid rim.', 'DeLee ch. 44.']
  ],
  numbers: ['Grashey: patient turned back 35–40°.', 'Scapular Y: patient turned 30–45° toward the cassette.', 'Outlet view: 10–15° caudal tilt of a transscapular lateral.'],
  key: [
    ['X-rays are the first test for every painful shoulder. They show bone, not cuff or labrum.', 'DeLee ch. 44: radiographs give limited evaluation of the cuff and labrum.'],
    ['One view cannot answer every question: match the view to the question.', 'DeLee ch. 44: each view has an advantage and a disadvantage.'],
    ['Acromion shape on plain film and on MRI do not always agree.', 'DeLee ch. 44 lists studies with poor agreement between the two.']
  ],
  glance: [
    cards('Which view answers which question', ['Search', 'Is the head in joint?', 'Axillary lateral', 'info'], ['Ruler', 'Joint space, subtle subluxation', 'Grashey (true AP)', 'info'], ['Hand', 'Acromion, spur, space under it', 'Outlet view', 'info'], ['Anchor', 'Hill-Sachs', 'Stryker notch or Garth', 'info'], ['Layers', 'Bony Bankart', 'West Point or Garth, then CT', 'warn']),
    sequence('Plain films before arthroscopy', 'True AP', 'Supraspinatus outlet view', 'Axillary lateral', 'Bilateral Zanca view (AC joints)', 'If instability and bone loss are suspected: add special views or CT'),
    dodont(['Take an axillary view after every reduction', 'Compare with the other AC joint when in doubt'], ['Judge a high head from one slice or one view', 'Call a hook from a poor outlet view'])
  ],
  mistakes: [
    ['Reading the joint space on a plain AP', 'The glenoid is turned forwards about 40°, so the head and glenoid overlap and a narrowed space can be missed.', 'Use the true AP (Grashey) view for joint space and subtle subluxation.'],
    ['Stopping after one reduction film', 'A shoulder can look reduced on an AP view while the head sits slightly forwards or backwards.', 'Take an axillary (or scapular Y) view to confirm position.'],
    ['Using the Stryker notch view to judge the glenoid', 'It is made to show the back of the humeral head and is limited for the glenoid rim.', 'Use axillary, West Point or CT for the glenoid rim.']
  ],
  from: 'Lindell K, Sanders TG, DeLee & Drez ch. 44; Thompson M et al., ch. 46; ch. 45; Martino F et al., in Cassar-Pullicino VN, Davies AM (eds), Measurements in Musculoskeletal Radiology, ch. 8.',
  refs: ['delee-4e-ch44', 'delee-4e-ch45', 'delee-4e-ch46', 'measure-msk-ch8'],
  verify: [
    'Acromiohumeral distance: DeLee says under 7 mm goes with a chronic cuff tear. Measurements ch. 8 gives about 10.5 mm as normal and under 7 mm as abnormal. Both agree on 7 mm; we show it as a sign, not as a diagnosis.',
    'Bigliani type percentages (12%, 56%, 29%, 3%) are quoted in Measurements ch. 8 from one source. DeLee reports that other studies found poor agreement between radiographs and MRI, and one found no link between acromion shape and cuff tears. We show the numbers as “reported”.',
    'Beam angles for the axillary and West Point views are copied from DeLee ch. 44. Local X-ray rooms may use variants.',
    'The weights used for stress AC views are not shown: DeLee says their value is questioned.'
  ],
  parts: [
    { id: 'views', title: 'Which view for which question', blocks: [
      quickFig('scopy-sh-dl44_1', 'A anteroposterior view in external rotation. B Grashey (true AP). C axillary lateral. D scapular Y. E Stryker notch.', D44('44-1', '453')),
      table('The common views', ['View', 'How it is taken', 'Best for', 'Limit'], [
        ['AP', 'Upright or supine. Beam straight AP. Arm neutral, turned in or turned out', 'Overview of head, glenoid, scapula, AC joint, coracoid. Fracture, dislocation, arthritis, calcific bursitis, tumour, infection', 'The glenoid is tilted forwards about 40°, so head and glenoid overlap'],
        ['Grashey (true AP)', 'Patient turned back 35–40°', 'Joint space, subtle up or down subluxation, early arthritis', 'Rapid change in density laterally: acromion and AC joint poorly seen'],
        ['Axillary lateral', 'Supine, arm abducted 90°, beam from below tilted 15–30° toward the spine', 'Anterior or posterior subluxation or dislocation. A subtle Bankart fracture', 'Poor bone detail'],
        ['Scapular Y', 'Upright or prone, turned 30–45° toward the cassette. The arm can stay still', 'Acute trauma: direction of dislocation', 'Less detail than a true AP'],
        ['Stryker notch', 'Arm straight up, hand on the back of the head, beam tilted about 10° cephalad', 'Back of the humeral head: flattening, Hill-Sachs', 'Very limited for the glenoid rim']
      ], 'Source: DeLee & Drez ch. 44 (Lindell, Sanders).'),
      facts(
        ['The AP view gives the best overview of the shoulder girdle, so at least one AP view is in every standard series.', 'DeLee ch. 44: soft-tissue density is even across the whole shoulder.'],
        ['The scapular Y view is the one to use in acute trauma, because the arm does not need to move.', 'DeLee ch. 44.'],
        ['Tangential views (Grashey and an axillary variant) are the pair for subtle subluxation without a history of injury.', 'DeLee ch. 44: Grashey shows up or down, axillary shows forwards or backwards.']
      ),
      remember(['G for glenoid space', 'Grashey: the joint seen edge-on'], ['A for ahead and behind', 'Axillary: forwards or backwards'], ['S for Stryker, S for the back of the head', 'Stryker notch: Hill-Sachs'])
    ], more: [
      fig('scopy-sh-so5_25', 'A Stryker view shows a Hill-Sachs lesion clearly. B On an AP view the anterior glenoid rim line is seen on the upper half (white arrows) but disappears on the lower half (black arrows): a sign of anterior glenoid bone loss.', SO(5, '5.25')),
      fig('scopy-sh-dl46_9', 'The Garth (apical oblique) view, as the authors take it. It shows both the glenoid bone loss and a Hill-Sachs lesion with little patient movement.', D46('46-9', '505'))
    ] },
    { id: 'outlet', title: 'Acromion and the space under it', blocks: [
      table('Acromion shape (Bigliani)', ['Type', 'Shape on the outlet view', 'Reported share (Measurements ch. 8)'], [
        ['1', 'Flat undersurface', '12%'],
        ['2', 'Curved undersurface', '56%'],
        ['3', 'Hooked at the front', '29%'],
        ['4', 'Convex (curved down) undersurface. Link with impingement not shown', '3%']
      ], 'Source: DeLee & Drez ch. 44 for the shapes; Measurements in MSK Radiology ch. 8 for the shares.'),
      facts(
        ['The outlet view is the best plain film for the front of the acromion.', 'Measurements ch. 8, DeLee ch. 44.'],
        ['The outlet view also shows how thick the acromion is, to plan how much to take down, and whether an os acromiale is present.', 'DeLee ch. 45: an os acromiale can hurt and become unstable if a decompression is done.'],
        ['An AP view tilted 30° caudal shows a spur on the front of the acromion.', 'DeLee ch. 44.'],
        ['A high-riding head with a remodelled acromial undersurface and sclerosis of the greater tuberosity is called by DeLee pathognomonic of a chronic cuff tear.', 'DeLee ch. 44, Fig. 44-9.'],
        ['Acromiohumeral distance is always smaller on MRI than on a radiograph.', 'Measurements ch. 8: muscle and tendon engagement changes the value, so compare like with like.']
      ),
      pearl('An os acromiale is a piece of the acromion that did not fuse. It normally fuses by 25 years of age. Best seen on the axillary view or on axial MRI.')
    ], more: [
      fig('scopy-sh-me8_8', 'Supraspinatus outlet view with the acromion and coracoid landmarks used for measurement.', ME('8.8', '244')),
      fig('scopy-sh-me8_9', 'Bigliani types as seen on an outlet view: a flat (with the line along the undersurface), b curved, c hooked.', ME('8.9', '245')),
      fig('scopy-sh-me8_12', 'Acromiohumeral distance: the shortest distance between the undersurface of the acromion (A) and the top of the humeral head (HH). Left: radiograph. Right: drawing.', ME('8.12', '247')),
      fig('scopy-sh-dl44_8', 'A subacromial spur on an AP view with 30° caudal tilt (arrow).', D44('44-8', '460')),
      fig('scopy-sh-dl44_9', 'Frontal radiograph: sclerosis of the greater tuberosity and remodelling of the acromial undersurface, both linked with rotator cuff disease.', D44('44-9', '460')),
      link('/topic/scopy-shoulder-mri-read-guide', 'Shoulder MRI: how to read it', 'Acromion shape, os acromiale and the coracoacromial ligament on MRI')
    ] },
    { id: 'instability', title: 'Views for instability and bone loss', blocks: [
      table('Choose by what you look for', ['Look for', 'Best view', 'Source note'], [
        ['Position of the head (forwards or backwards)', 'Axillary lateral, or an axillary variant if the arm cannot move', 'DeLee ch. 44'],
        ['Subtle inferior subluxation', 'Grashey (true AP)', 'DeLee ch. 44'],
        ['Hill-Sachs lesion', 'Stryker notch, Didiée, or Garth', 'DeLee ch. 44, 46'],
        ['Bony Bankart lesion', 'West Point or Garth, then CT for size', 'DeLee ch. 44'],
        ['Glenoid rim in general', 'Axillary, or Bernageau view', 'DeLee ch. 46'],
        ['Posterior dislocation', 'Look for: rim sign (joint space over 6 mm), head looks the same in turned-in and turned-out AP views, trough line, reverse Bankart, lesser tuberosity fracture', 'DeLee ch. 44, Box 44-5']
      ], 'Source: DeLee & Drez ch. 44 and ch. 46.'),
      facts(
        ['X-ray signs of a Hill-Sachs or bony Bankart lesion are not sensitive, but they are specific for an earlier anterior dislocation.', 'DeLee ch. 44: a negative film does not rule out a lesion.'],
        ['A posterior dislocation can look normal on a single AP view.', 'DeLee ch. 44: the head sits in the same position on both rotation views.'],
        ['CT is the study of choice for the size of a glenoid rim fragment and for glenoid bone loss.', 'DeLee ch. 44 and 46.']
      ),
      link('/topic/scopy-bone-loss-guide', 'Glenoid bone loss and Hill-Sachs', 'CT methods, on-track and off-track')
    ] }
  ]
});

/* ------------------------------------------------------------------ S10 */
export const scopyShoulderMriRead = pack({
  id: 'scopy-shoulder-mri-read-guide', title: 'Shoulder MRI: How to Read It', place: 'scopyShoulderImaging', updated: '2026-12-23',
  summary: 'Planes, sequences, arm position, MR arthrography and ultrasound, a fixed reading order, normal variants and the traps that mimic disease',
  aliases: ['shoulder MRI reading', 'MRI shoulder systematic approach', 'MR arthrogram shoulder', 'MRA shoulder', 'ABER view', 'shoulder ultrasound', 'oblique coronal', 'oblique sagittal', 'magic angle', 'shoulder MRI sequences', 'shoulder MRI checklist'],
  badges: ['DeLee & Drez ch. 44', 'MRI for Orthopaedic Surgeons ch. 4'],
  basis: 'DeLee & Drez ch. 44 (Lindell, Sanders) · MRI for Orthopaedic Surgeons ch. 4 (Farber, Khanna et al.) · Itoi, Shoulderology ch. 5 and 8',
  tagline: 'Three planes, one order, every time: bone and outlet, cuff, biceps and interval, labrum and capsule. Use arthrography when the question is the labrum or the undersurface of the cuff.',
  stats: [
    ['3 planes', 'Axial, oblique coronal and oblique sagittal', 'info', 'DeLee ch. 44; MRI for Orthopaedic Surgeons ch. 4. Oblique means turned to match the supraspinatus and the glenoid.'],
    ['12–14 mL', 'Dilute gadolinium in a direct MR arthrogram (about 1 : 200)', 'info', 'DeLee ch. 44. MRI for Orthopaedic Surgeons ch. 4 gives 10–15 mL.'],
    ['84–90%', 'Sensitivity of an expert history and examination for a cuff tear, before any scan', 'warn', 'DeLee ch. 44 (specificity 75–95%). The scan confirms and measures. It does not replace the examination.']
  ],
  look: [
    ['Planes and sequences on the study, and the arm position.', 'DeLee ch. 44: arm position changes how the anterior and posterior labrum look.'],
    ['Fluid is bright on T2 and fat-suppressed images. Fat is bright on T1.', 'DeLee ch. 44, Table 44-2.']
  ],
  act: [
    ['Read in the same order for every shoulder.', 'DeLee ch. 44: bone and outlet, cuff, biceps and interval, then labrum and capsule.'],
    ['Cuff question: use MRI. Instability or labrum question: ask for an MR arthrogram.', 'DeLee ch. 44.'],
    ['Always check the T1 image for muscle fat.', 'DeLee ch. 44, Fig. 44-23: a fat-suppressed image can look normal while the T1 shows severe fatty change.']
  ],
  flags: [
    ['A bright tendon on T1 or PD that fades on T2 is the magic angle, not a tear.', 'MRI for Orthopaedic Surgeons ch. 4; DeLee ch. 44.'],
    ['A normal sublabral foramen, recess or Buford complex can look like a labral tear.', 'DeLee ch. 44; MRI for Orthopaedic Surgeons ch. 4.'],
    ['Avoid gradient-echo sequences after metal or surgery.', 'MRI for Orthopaedic Surgeons ch. 4: they exaggerate metal artefact.']
  ],
  numbers: ['Normal capsule in the axillary pouch: under 4 mm.', 'Normal coracoacromial ligament: under 2 mm thick.', 'Cuff on ultrasound: 4–6 mm thick in front, a little thinner behind.'],
  key: [
    ['Match the scan to the question. MRI for cuff and impingement. MR arthrogram for instability and labrum.', 'DeLee ch. 44.'],
    ['Look at the plane that suits the structure, and confirm a finding in a second plane.', 'DeLee ch. 44: each structure has a best plane.'],
    ['What you will see in the scope should be in your head before you start: write it down from the scan.', 'DeLee ch. 44: tendinosis and an early partial tear can look alike on MRI and at arthroscopy.']
  ],
  glance: [
    sequence('Shoulder MRI: reading order', 'Sequences, planes, arm position', 'Bone and outlet: acromion, AC joint, os acromiale, coracoacromial ligament', 'Cuff: four tendons, then muscle bulk and fat', 'Biceps in the groove and rotator interval', 'Labrum, ligaments, capsule and cartilage', 'Other: cysts, bone bruises, effusion, AC joint'),
    cards('Best plane for the structure', ['Layers', 'Supraspinatus', 'Oblique coronal and sagittal', 'info'], ['Layers', 'Acromion shape', 'Oblique sagittal, just lateral to AC joint', 'info'], ['Layers', 'Anterior and posterior labrum', 'Axial', 'info'], ['Layers', 'Superior labrum', 'Oblique coronal', 'info'], ['Layers', 'Subscapularis and biceps in groove', 'Axial', 'info']),
    dodont(['Use the same order each time', 'Check the T1 for fat in the muscle'], ['Call a tear on one slice or one plane', 'Read a signal change without asking which sequence it is on'])
  ],
  mistakes: [
    ['Calling a bright supraspinatus on a PD image a tear', 'Tendon fibres that run at 55° to the magnet look bright on short-TE images (the magic angle), often near the insertion.', 'Check the T2 image. If the signal fades as TE gets longer, it is the artefact.'],
    ['Reading an anterior labral tear on an arm that was turned out', 'External rotation tightens the anterior capsule and spoils the view of the anterior labrum. Internal rotation can hide the posterior labrum.', 'Know the arm position. Ask for ABER views or an arthrogram if the anterior labrum matters.'],
    ['Stopping at the fat-suppressed image', 'A fat-suppressed image can look normal while the T1 image shows severe fatty change in the cuff muscles.', 'Always look at the T1 sagittal image of the muscle belly.']
  ],
  from: 'Lindell K, Sanders TG, DeLee & Drez ch. 44; Farber AJ et al., in Khanna AJ (ed), MRI for Orthopaedic Surgeons, ch. 4; Itoi E, Shoulderology ch. 5 and 8.',
  refs: ['delee-4e-ch44', 'mri-ortho-shoulder', 'itoi-shoulderology-2023', 'freitas-shoulder-mri', 'freitas-shoulder-atlas', 'freitas-shoulder-arthro', 'ra-shoulder-mri-anatomy', 'ra-shoulder-instability', 'ra-rotator-cuff', 'ra-shoulder-us'],
  verify: [
    'Arm position: DeLee ch. 44 prefers neutral with the thumb up because it is comfortable and limits motion. MRI for Orthopaedic Surgeons ch. 4 asks for slight external rotation to show the supraspinatus insertion. Both are shown. Use your own scanner’s protocol.',
    'MR arthrogram volume: 12–14 mL (DeLee) and 10–15 mL (MRI for Orthopaedic Surgeons). The ratio 1 : 200 is from DeLee.',
    'The 84–90% and 75–95% figures for the clinical examination are quoted in DeLee from other studies. We did not open them.',
    'Reading order follows DeLee ch. 44. The freitasrad.net and Radiology Assistant teaching sites teach slightly different orders. We have not copied their images or text. Their links are for further reading only, and we saw them as summaries.',
    'Ultrasound details (7.5–10 MHz probe, thickness 4–6 mm) are DeLee’s. They depend on the operator, as DeLee also says.'
  ],
  parts: [
    { id: 'method', title: 'Planes, sequences and arm position', blocks: [
      quickFig('scopy-sh-dl44_6', 'The same healthy shoulder on fat-suppressed T2 MRI (top) and ultrasound (bottom). Left: oblique sagittal, with the infraspinatus (IS), supraspinatus (SS) and greater tuberosity (GT). Middle: axial, with the biceps tendon and subscapularis. Right: oblique coronal, with the greater tuberosity and supraspinatus. (The panel letters in the printed figure do not follow the order of the book caption, so each panel is described by what it shows.)', D44('44-6', '457')),
      table('What each sequence is good for', ['Sequence', 'Shows well', 'Use it for'], [
        ['T1', 'Anatomy and bone. Fat is bright', 'Anatomy, spurs, fat in muscle, marrow'],
        ['Fat-suppressed T2 or PD', 'Fluid is bright. Fat is dark', 'Cuff tears, labral tears, bone bruises, paralabral cysts'],
        ['T2 or PD without fat suppression', 'More tendon detail', 'Telling tendinosis from a partial tear'],
        ['Gradient echo (axial)', 'Cartilage, labrum. Calcium “blooms”', 'Calcific tendinitis. Avoid after metal'],
        ['T1 with fat suppression (arthrogram)', 'Fine anatomy outlined by contrast', 'Subtle labral, capsule and ligament lesions'],
        ['T2 oblique coronal (arthrogram)', 'Most important for the cuff', 'Cuff abnormalities on an arthrogram']
      ], 'Source: DeLee & Drez ch. 44 (Table 44-2 and text); MRI for Orthopaedic Surgeons ch. 4.'),
      table('Best plane for each structure', ['Structure', 'Best plane'], [
        ['Supraspinatus, infraspinatus, teres minor', 'Oblique coronal and oblique sagittal'],
        ['Subscapularis', 'Axial and oblique sagittal'],
        ['Acromion shape', 'Oblique sagittal, the slice just lateral to the AC joint'],
        ['Lateral slope of the acromion, AC joint, superior labrum', 'Oblique coronal'],
        ['Anterior and posterior labrum, glenohumeral ligaments', 'Axial (and coronal)'],
        ['Rotator interval, capsulolabral complex', 'Oblique sagittal'],
        ['Biceps in the groove, os acromiale', 'Axial']
      ], 'Source: DeLee & Drez ch. 44; MRI for Orthopaedic Surgeons ch. 4.')
    ], more: [
      facts(
        ['Arm at the side, thumb up, is the usual position. It is comfortable, so there is less movement blur.', 'DeLee ch. 44.'],
        ['External rotation tightens the anterior capsule and spoils the view of the anterior labrum.', 'DeLee ch. 44.'],
        ['Internal rotation can hide the posterior labrum and can make the subscapularis look falsely thick.', 'DeLee ch. 44.'],
        ['ABER (abduction and external rotation) shows the undersurface of the cuff and the anterior band of the inferior glenohumeral ligament better. Add it for a suspected anterior labral tear.', 'DeLee ch. 44: tension on the anterior labrum improves the view.'],
        ['High-field scanners are better for cartilage and labral lesions. Low-field scanners give similar accuracy for cuff disease.', 'DeLee ch. 44.']
      ),
      fig('scopy-sh-dl44_36', 'Normal labrum on an MR arthrogram. A Coronal: a triangular superior labrum with a smooth recess of contrast under it. B Axial: triangular anterior and posterior labrum.', D44('44-36', '476'))
    ] },
    { id: 'which', title: 'Which test for which question', blocks: [
      table('Choosing the scan', ['Question', 'Choose', 'Why'], [
        ['Impingement, cuff tear, bursitis', 'MRI', 'Best soft-tissue contrast. Shows outlet, tendons, muscle, labrum together'],
        ['Partial tear on the undersurface of the cuff', 'MR arthrogram', 'Contrast raises sensitivity for undersurface partial tears. Not for bursal-side tears'],
        ['Instability, labrum, capsule, ligaments', 'MR arthrogram', 'Fluid distends the joint and outlines subtle lesions'],
        ['A patient who cannot have MRI', 'CT arthrogram', 'Accuracy equal to MR arthrogram in several studies. Fast'],
        ['Glenoid rim fracture, bone loss', 'CT with 3D', 'Best for bone'],
        ['Cuff in a centre with a skilled operator', 'Ultrasound', 'Comparable to MRI for cuff in studies, but operator-dependent with a steep learning curve']
      ], 'Source: DeLee & Drez ch. 44 (Lindell, Sanders).'),
      facts(
        ['A 2009 meta-analysis found MR arthrography the most sensitive and specific test for rotator cuff tears.', 'DeLee ch. 44.'],
        ['MR arthrography improves sensitivity for undersurface partial tears but does not improve it for bursal-side partial tears.', 'MRI for Orthopaedic Surgeons ch. 4; DeLee ch. 44.'],
        ['MRI of the cuff, even with expert interpretation, is best used with the history and examination.', 'DeLee ch. 44.']
      )
    ], more: [
      table('Ultrasound of the cuff (signs)', ['Disease', 'Sign'], [
        ['Tendinopathy', 'Thick, uneven tendon. Focal change in echo'],
        ['Partial-thickness tear', 'Focal thinning'],
        ['Full-thickness tear', 'Tendon not seen, or a focal defect, or a gap'],
        ['Bursitis', 'Band of decreased signal on the surface of the cuff']
      ], 'Source: DeLee & Drez ch. 44, Table 44-1.'),
      facts(
        ['Ultrasound: arm turned in and placed behind the back brings the critical part of the supraspinatus out from under the acromion.', 'DeLee ch. 44.']
      )
    ] },
    { id: 'order', title: 'Reading order and traps', blocks: [
      link('/checklists/scopy-shoulder-mri-read', 'Shoulder MRI: reading checklist', 'Bone and outlet, cuff, biceps and interval, labrum and capsule'),
      table('Traps that mimic disease', ['Looks like', 'Really is', 'How to tell'], [
        ['Bright cuff tendon on T1 or PD', 'Magic angle', 'Fades as TE lengthens. Seen near the supraspinatus insertion'],
        ['Spur on the front of the acromion', 'Coracoacromial ligament or deltoid slip', 'Dark on every sequence. No marrow fat'],
        ['Anterior labral tear', 'Middle glenohumeral ligament', 'Trace the ligament over several axial slices'],
        ['Superior labral tear', 'Sublabral recess', 'Smooth, tapering, medial curve. No labral displacement'],
        ['Anterior labral detachment', 'Sublabral foramen or Buford complex', 'Only in the anterosuperior quadrant. Buford has a thick cord-like ligament and no anterosuperior labrum'],
        ['Tendon tear on a tendinosis scan', 'Partial healing or granulation', 'Compare T2 with and without fat suppression'],
        ['Thick subscapularis', 'Arm turned in', 'Check the arm position']
      ], 'Source: MRI for Orthopaedic Surgeons ch. 4 and DeLee & Drez ch. 44.'),
      pearl('Match the scan to what you will see. Before the case, write down: which tendon, which side (bursal or joint), how far it has retracted, and what the labrum does at 1 to 3 o’clock.'),
      link('/topic/scopy-cuff-mri-guide', 'Rotator cuff on MRI'),
      link('/topic/scopy-labrum-mri-guide', 'Labrum, SLAP, HAGL and pulley on MRI'),
      link('/topic/scopy-bone-loss-guide', 'Glenoid bone loss and Hill-Sachs')
    ], more: [
      facts(
        ['Acromion shape is read on the oblique sagittal slice just lateral to the AC joint. Types: flat, curved, hooked.', 'DeLee ch. 44; MRI for Orthopaedic Surgeons ch. 4.'],
        ['Spurs larger than 5 mm are strongly linked with cuff pathology. Small spurs can be a normal finding with age.', 'MRI for Orthopaedic Surgeons ch. 4.'],
        ['AC joint changes are seen in over 80% of people without symptoms. Bone oedema on both sides of the joint on fat-suppressed T2 is a better sign of a painful joint.', 'MRI for Orthopaedic Surgeons ch. 4: one study; do not treat an AC joint from MRI alone.']
      ),
      fig('scopy-sh-mr4_13', 'Type I acromion. A Sagittal oblique T1: A acromion, H humeral head. B Sketch: the straight line shows the flat undersurface.', MR('4.13', '104')),
      fig('scopy-sh-mr4_14', 'Type II acromion: curved undersurface (arrow). Sketch on the right.', MR('4.14', '104')),
      fig('scopy-sh-mr4_15', 'Type III acromion: an anterolateral hook or beak (arrow). Sketch on the right.', MR('4.15', '105')),
      fig('scopy-sh-mr4_22', 'Coronal oblique fat-suppressed T2: hypertrophy of the AC joint, a joint effusion and bone oedema from AC osteoarthritis.', MR('4.22', '109'))
    ] }
  ]
});

/* ------------------------------------------------------------------ S11 */
export const scopyCuffMri = pack({
  id: 'scopy-cuff-mri-guide', title: 'Rotator Cuff on MRI', place: 'scopyShoulderImaging', updated: '2026-12-23',
  summary: 'Tendinosis, partial and full tears, size and retraction, PASTA, muscle atrophy and fat (Goutallier), tangent sign, subscapularis, cysts, calcific tendinitis',
  aliases: ['rotator cuff MRI', 'supraspinatus tear MRI', 'full thickness tear MRI', 'partial tear MRI', 'PASTA lesion', 'Goutallier', 'fatty infiltration', 'tangent sign', 'muscle atrophy', 'retraction cuff', 'subscapularis tear MRI', 'calcific tendinitis MRI', 'magic angle', 'intramuscular cyst', 'subcoracoid impingement'],
  badges: ['MRI for Orthopaedic Surgeons ch. 4', 'DeLee & Drez ch. 44', 'Measurements in MSK Radiology ch. 8'],
  basis: 'MRI for Orthopaedic Surgeons ch. 4 (Farber, Khanna et al.) · DeLee & Drez ch. 44 · Measurements in Musculoskeletal Radiology (2020) ch. 8',
  tagline: 'Tendon: grey is tendinosis, fluid-bright is a tear. Partial: part way through. Full: through the whole thickness. Then say how far it has gone back and how much fat is in the muscle.',
  stats: [
    ['55°', 'Fibres at this angle to the magnet look falsely bright on short-TE images: the magic angle', 'warn', 'MRI for Orthopaedic Surgeons ch. 4; DeLee ch. 44. Usually near the supraspinatus insertion. It fades on T2.'],
    ['0–4', 'Goutallier grades of fat in the muscle (4 = more fat than muscle)', 'info', 'Measurements ch. 8, section 8.11. Graded on CT first, now used on MRI.'],
    ['<6 mm', 'Coracohumeral interval: subcoracoid impingement. About 10 mm is normal on axial', 'info', 'DeLee ch. 44, quoting Lo and Burkhart.']
  ],
  look: [
    ['Tendon signal on a fluid-sensitive image: fluid-bright through the tendon = tear.', 'MRI for Orthopaedic Surgeons ch. 4.'],
    ['Muscle on a T1 sagittal slice: bulk and fat streaks.', 'DeLee ch. 44: atrophy and fat predict a poor repair and a repeat tear.']
  ],
  act: [
    ['Describe the tear: side (bursal, joint, inside), full or partial, gap length, retraction.', 'MRI for Orthopaedic Surgeons ch. 4.'],
    ['Grade the fat and the muscle bulk separately.', 'DeLee ch. 44: they are different findings with different meaning.'],
    ['Look at all four tendons and the biceps before calling a tear isolated.', 'DeLee ch. 44: large tears extend to infraspinatus and subscapularis.']
  ],
  flags: [
    ['Low-grade partial tears look like tendinosis. High-grade partial tears look like full tears.', 'MRI for Orthopaedic Surgeons ch. 4.'],
    ['Fatty streaks do not go away. Loss of bulk alone may.', 'DeLee ch. 44, Table 44-3.'],
    ['An intramuscular cyst means a small cuff tear is nearby. Find it.', 'DeLee ch. 44.']
  ],
  numbers: ['Retraction: musculotendinous junction medial to the middle third of the humeral head (one author’s rule).', 'Tangent sign positive: supraspinatus does not cross the line.', 'Mean acromiohumeral distance 6.7 mm with tangent sign positive, 9.7 mm negative (Measurements ch. 8).'],
  key: [
    ['A tear is a gap with fluid signal. Tendinosis is grey, never as bright as fluid.', 'MRI for Orthopaedic Surgeons ch. 4; DeLee ch. 44.'],
    ['Direct signs: a defect or retraction. Indirect signs: fluid in the bursa, loss of the fat stripe, atrophy.', 'MRI for Orthopaedic Surgeons ch. 4, Table 4.1.'],
    ['A repair is judged by tendon and muscle together.', 'DeLee ch. 44: poor muscle quality predicts a failed repair.']
  ],
  glance: [
    cards('Tendon signal in four words', ['Layers', 'Dark', 'Normal tendon', 'ok'], ['Layers', 'Grey, stays on T2', 'Tendinosis', 'warn'], ['Layers', 'Fluid part way', 'Partial tear', 'warn'], ['Layers', 'Fluid all the way, gap', 'Full-thickness tear', 'danger']),
    sequence('Cuff on MRI, in order', 'Is the tendon dark? (grey = tendinosis)', 'Does fluid signal go part way or all the way?', 'Which surface: bursal, joint or inside?', 'How long is the gap and how far has it gone back?', 'Muscle bulk and fat on a T1 sagittal slice', 'Other tendons, biceps and the interval'),
    dodont(['Check T2 before calling a bright PD signal a tear', 'Name the tear surface'], ['Call a tear “small” from one plane', 'Forget the T1 muscle image'])
  ],
  mistakes: [
    ['Calling grey tendon signal a partial tear', 'Tendinosis is intermediate signal that persists on T2 but never reaches the brightness of fluid.', 'Call a tear only when there is fluid-bright signal and a defect.'],
    ['Measuring only the tendon gap', 'Retraction, muscle bulk and fat decide whether the tendon can be repaired and whether it will heal.', 'Report the gap, the retraction and the fat grade.'],
    ['Forgetting the subscapularis and the biceps', 'A subscapularis tear can let the biceps tendon slip medially, sometimes into the subscapularis itself, where the arthroscopist cannot see it.', 'Read the axial images through the lesser tuberosity and the groove on every cuff MRI.']
  ],
  from: 'Farber AJ et al., in Khanna AJ (ed), MRI for Orthopaedic Surgeons, ch. 4; Lindell K, Sanders TG, DeLee & Drez ch. 44; Martino F et al., Measurements in Musculoskeletal Radiology ch. 8.',
  refs: ['mri-ortho-shoulder', 'delee-4e-ch44', 'measure-msk-ch8'],
  verify: [
    'Retraction: one author measures from a 45° arc lateral to the top of the head. Another uses the middle third of the humeral head. Both are quoted in MRI for Orthopaedic Surgeons ch. 4. No single standard is shown.',
    'Goutallier grades were made on CT. DeLee ch. 44 cites a study with poor agreement between CT and MRI grades. Use the grade as a rough guide.',
    'Tangent sign mean distances (6.7 mm and 9.7 mm) are one study quoted in Measurements ch. 8, not a cut-off.',
    'Sensitivity numbers for MRI cuff tears are not shown: the two opened books give them only second-hand.'
  ],
  parts: [
    { id: 'tendon', title: 'Tendon: tendinosis, partial, full', blocks: [
      quickFig('scopy-sh-mr4_19', 'Full-thickness supraspinatus tear (arrow). Sagittal oblique T2-weighted image.', MR('4.19', '107')),
      table('Tendon on MRI', ['Finding', 'Signal and shape'], [
        ['Normal', 'Uniformly low signal on all sequences'],
        ['Tendinosis', 'Intermediate signal on T1 and PD that stays on T2. May be thick. Not as bright as fluid'],
        ['Partial tear', 'Fluid-bright on T2 part way through. Types: articular side, bursal side, inside the tendon'],
        ['PASTA', 'Small articular-sided partial tear at the front of the supraspinatus attachment, with partial avulsion'],
        ['Full-thickness tear', 'Fluid signal through the whole thickness, a gap or absent tendon, and retraction of the musculotendinous junction']
      ], 'Source: MRI for Orthopaedic Surgeons ch. 4; DeLee & Drez ch. 44, Table 44-3.'),
      facts(
        ['Articular-side partial tears are the most common type.', 'DeLee ch. 44.'],
        ['MR arthrography finds articular-side tears better than plain MRI. It does not help for bursal-side tears.', 'DeLee ch. 44.'],
        ['PASTA is a subset of articular partial tears and should be named, because its treatment is different from the standard partial tear.', 'DeLee ch. 44.'],
        ['Tendinosis and an early partial tear can be hard to tell apart on MRI and at arthroscopy.', 'DeLee ch. 44: on scope the tendon is red, swollen and frayed.'],
        ['A full-thickness tear joins the joint to the subacromial bursa.', 'DeLee ch. 44: that is why fluid in the bursa is an indirect sign.']
      ),
      remember(['Grey is not fluid', 'Tendinosis stays grey on T2'], ['Fluid goes through', 'Full-thickness: fluid from top to bottom'], ['Part way is partial', 'Partial: fluid stops inside'])
    ], more: [
      fig('scopy-sh-mr4_16', 'T2 fat-suppressed (the book calls it sagittal oblique, but the long humeral shaft makes it look like a coronal oblique slice): tendinosis (thin arrow, intermediate signal without a defect). Compare with the fluid in the subacromial bursa (thick arrow).', MR('4.16', '106')),
      fig('scopy-sh-mr4_17', 'Sagittal oblique T2: a partial-thickness tear (arrow) on a background of tendinosis.', MR('4.17', '106')),
      fig('scopy-sh-mr4_18', 'Coronal oblique T2 of the left shoulder: a high-grade partial-thickness tear (arrow).', MR('4.18', '107')),
      link('/topic/scopy-labrum-mri-guide', 'Labrum, SLAP, HAGL and pulley on MRI', 'Arthrogram pictures of the labrum')
    ] },
    { id: 'retraction', title: 'Size, retraction, muscle and fat', blocks: [
      table('Goutallier grades of fat in the muscle', ['Grade', 'What you see'], [
        ['0', 'Normal muscle, no fatty streaks'],
        ['1', 'Some fatty streaks'],
        ['2', 'More muscle than fat'],
        ['3', 'Equal amounts of fat and muscle'],
        ['4', 'More fat than muscle']
      ], 'Source: Measurements in Musculoskeletal Radiology ch. 8, section 8.11.'),
      facts(
        ['Atrophy means loss of muscle bulk (best seen on sagittal images). Fatty infiltration means fat streaks on T1. Report both.', 'DeLee ch. 44: the words are used loosely, so say which you mean.'],
        ['Fat streaks are irreversible. Loss of bulk alone may be reversible.', 'DeLee ch. 44, Table 44-3.'],
        ['Muscle atrophy and fatty infiltration go with poor results after repair and a higher risk of a repeat tear.', 'DeLee ch. 44: check muscle on every pre-op MRI.'],
        ['Tangent sign: on the most lateral parasagittal T1 image where the scapular spine touches the body, draw a line from the top of the spine to the top of the coracoid. If the supraspinatus does not cross it, the sign is positive: atrophy.', 'Measurements ch. 8, section 8.10. It is a quick semi-quantitative test with a high positive predictive value.'],
        ['The musculotendinous junction should lie in a 45° arc lateral to the top of the humeral head. Medial to that, or medial to the middle third of the head, the tendon is retracted.', 'MRI for Orthopaedic Surgeons ch. 4: two authors give two rules.'],
        ['Report the gap as the medial-to-lateral length of the tear, and grade retraction as mild, moderate or severe.', 'DeLee ch. 44, Table 44-3.']
      )
    ], more: [
      fig('scopy-sh-mr4_20', 'Coronal oblique PD: a full-thickness supraspinatus tear with retraction of the tendon. The muscle shows slightly more signal: early atrophy.', MR('4.20', '108')),
      fig('scopy-sh-me8_20', 'Tangent sign. a Negative: the supraspinatus crosses the line from the scapular spine to the coracoid. b Positive: it does not.', ME('8.20', '262')),
      fig('scopy-sh-me8_21', 'Fatty infiltration of the three main cuff muscles: Goutallier grade 4 on a parasagittal T1 image.', ME('8.21', '264')),
      table('Direct and indirect signs of a full-thickness tear', ['Direct', 'Indirect'], [
        ['Tendon defect', 'Fluid in the subacromial-subdeltoid bursa'],
        ['Fluid joining the joint and the bursa', 'Loss of the peribursal fat stripe'],
        ['Retraction of the tendon', 'Fluid in the glenohumeral joint'],
        ['', 'Atrophy of the muscle']
      ], 'Source: MRI for Orthopaedic Surgeons ch. 4, Table 4.1; DeLee & Drez ch. 44.')
    ] },
    { id: 'special', title: 'Subscapularis, cysts, calcium, pitfalls', blocks: [
      facts(
        ['Subscapularis and teres minor: use axial and sagittal oblique images. Supraspinatus and infraspinatus: oblique coronal and sagittal.', 'MRI for Orthopaedic Surgeons ch. 4.'],
        ['A subscapularis tear shows as high signal through the tendon with the tendon pulled away from the lesser tuberosity on axial MRI.', 'DeLee ch. 44.'],
        ['A subscapularis tear can open the transverse ligament, and the biceps can slip medially. Look at the groove.', 'DeLee ch. 44.'],
        ['Subcoracoid impingement: the coracohumeral interval is under 6 mm at arthroscopy and about 10 mm on normal axial MRI. The subscapularis may show tendinosis.', 'DeLee ch. 44 (Lo and Burkhart). One series concluded it is mainly a clinical diagnosis.'],
        ['Isolated infraspinatus tear usually goes with internal impingement.', 'DeLee ch. 44.'],
        ['An intramuscular cyst in the cuff means fluid has leaked along the fibres from a small tear. It should not be mistaken for bursitis.', 'DeLee ch. 44.'],
        ['Calcific tendinitis: calcium is dark on every sequence, so it is hard to see. Gradient-echo “blooming” and a plain film help.', 'DeLee ch. 44.']
      ),
      warn('Do not diagnose a cuff tear from one slice. A true tear shows on two planes.')
    ], more: [
      link('/topic/scopy-shoulder-xray-guide', 'Shoulder X-ray views', 'Acromiohumeral distance and acromion types')
    ] }
  ]
});

/* ------------------------------------------------------------------ S12 */
export const scopyLabrumMri = pack({
  id: 'scopy-labrum-mri-guide', title: 'Labrum, SLAP, HAGL and Pulley on MRI', place: 'scopyShoulderImaging', updated: '2026-12-23',
  summary: 'Normal labrum and its variants, SLAP types, Bankart family, HAGL, posterior lesions, paralabral cysts, biceps and the rotator interval pulley',
  aliases: ['labrum MRI', 'SLAP MRI', 'Bankart MRI', 'ALPSA', 'Perthes lesion', 'HAGL MRI', 'Buford complex', 'sublabral foramen', 'sublabral recess', 'paralabral cyst', 'double axillary pouch sign', 'rotator interval MRI', 'biceps pulley', 'hidden lesion biceps', 'reverse Bankart', 'glenoid dysplasia', 'MR arthrogram labrum'],
  badges: ['DeLee & Drez ch. 44', 'MRI for Orthopaedic Surgeons ch. 4'],
  basis: 'DeLee & Drez ch. 44 (Lindell, Sanders) · MRI for Orthopaedic Surgeons ch. 4 (Farber, Khanna et al.)',
  tagline: 'First learn the normal labrum and its variants, so you do not repair a normal foramen. A tear is irregular and goes into the labrum. A normal gap is smooth and tapering.',
  stats: [
    ['3 × 4 mm', 'Normal labrum: about 3 mm high and 4 mm wide at its base', 'info', 'MRI for Orthopaedic Surgeons ch. 4.'],
    ['1–3 o’clock', 'Sublabral foramen: a normal gap in the anterosuperior labrum', 'ok', 'MRI for Orthopaedic Surgeons ch. 4; DeLee ch. 44.'],
    ['11–1 o’clock', 'Sublabral recess: a normal smooth recess under the superior labrum', 'ok', 'MRI for Orthopaedic Surgeons ch. 4.']
  ],
  look: [
    ['Labrum: triangle, dark, attached all round except the anterosuperior part.', 'DeLee ch. 44: a normal labrum is a dark triangle, though it may be rounded, blunted or flat.'],
    ['Tear: irregular signal that goes into the labrum. Variant: smooth and tapering, between labrum and glenoid.', 'DeLee ch. 44, Fig. 44-36.']
  ],
  act: [
    ['Use an arthrogram, or ABER views, for a suspected anterior labral tear.', 'DeLee ch. 44.'],
    ['Trace the middle glenohumeral ligament over several axial slices before calling an anterior tear.', 'DeLee ch. 44, Fig. 44-39.'],
    ['Look for a paralabral cyst and the muscles the nearby nerve supplies.', 'DeLee ch. 44.']
  ],
  flags: [
    ['Buford complex: a thick cord-like ligament and no anterosuperior labrum. It is normal.', 'DeLee ch. 44, Fig. 44-39 C.'],
    ['A type II SLAP and a sublabral recess both give a bright line. Two signs favour a tear.', 'MRI for Orthopaedic Surgeons ch. 4: the line is lateral or irregular, and it extends behind the biceps anchor.'],
    ['A hidden biceps lesion is invisible from the joint at arthroscopy. MRI can warn you.', 'DeLee ch. 44: the tendon lies inside the subscapularis.']
  ],
  numbers: ['Normal axillary capsule under 4 mm.', 'Glenoid dysplasia was seen in 14% of 103 MRIs and went with posterior labral tears (DeLee, quoting Harper).', 'Glenohumeral ligaments: inferior (abduction + external rotation), middle (60–90° abduction), superior (arm at side).'],
  key: [
    ['The labrum is best read on an MR arthrogram.', 'DeLee ch. 44: MRA is the most accurate way to study the labrum and capsule.'],
    ['Know four normal variants: cartilage undermining, sublabral recess, sublabral foramen, Buford complex.', 'DeLee ch. 44.'],
    ['Name the Bankart family by what the periosteum and the bone did.', 'DeLee ch. 44, Table 44-5.']
  ],
  glance: [
    cards('Smooth gap = variant. Irregular and into the labrum = tear', ['Layers', 'Cartilage undermining', 'Smooth, tapering', 'ok'], ['Layers', 'Sublabral recess', 'Superior, smooth, medial curve', 'ok'], ['Layers', 'Sublabral foramen', 'Anterosuperior only', 'ok'], ['Layers', 'Buford complex', 'Cord-like ligament, no anterosuperior labrum', 'ok'], ['Layers', 'Tear', 'Irregular, may be displaced', 'danger']),
    sequence('Labrum in order', 'Axial: anterior, then posterior labrum', 'Coronal: superior labrum and recess', 'Sagittal oblique: capsulolabral complex and bucket-handle', 'Ligaments: IGHL, MGHL, SGHL', 'Bone: Hill-Sachs, osseous Bankart', 'Cysts and muscle bulk'),
    dodont(['Distinguish a recess from a type II SLAP', 'Look at every axial slice for the MGHL'], ['Repair a normal foramen', 'Forget the paralabral cyst'])
  ],
  mistakes: [
    ['Calling a sublabral foramen a Bankart lesion', 'The foramen is a normal detachment in the anterosuperior quadrant (1–3 o’clock) only.', 'A true Bankart lesion is anteroinferior and has irregular labrum.'],
    ['Calling a sublabral recess a SLAP', 'A recess is smooth and tapering, curves medially and does not go behind the biceps anchor.', 'Check the two signs: lateral irregular signal, and signal behind the biceps anchor that reaches the articular surface.'],
    ['Reading the labrum only on axial', 'Superior labral lesions and recesses are best seen on the coronal plane, and bucket-handle tears on the sagittal oblique.', 'Use all three planes. An arthrogram makes each easier.']
  ],
  from: 'Lindell K, Sanders TG, DeLee & Drez ch. 44; Farber AJ et al., in Khanna AJ (ed), MRI for Orthopaedic Surgeons, ch. 4.',
  refs: ['delee-4e-ch44', 'mri-ortho-shoulder', 'freitas-shoulder-arthro', 'ra-shoulder-instability'],
  verify: [
    'The 14% glenoid-dysplasia figure is Harper et al. as quoted in DeLee. We did not open the paper.',
    'The two MRI signs that favour a type II SLAP over a sublabral recess are from MRI for Orthopaedic Surgeons ch. 4. DeLee describes the recess by appearance only.',
    'No sensitivity or specificity numbers for SLAP or Bankart lesions are given in these sources, so none are shown. DeLee says MR arthrography was more sensitive than routine MRI in a 150-patient study at 3 tesla.',
    'Interval and pulley criteria (caudal or anterior biceps displacement) are Schaeffeler et al. as quoted in DeLee.',
    'Treatment of each lesion is on other pages. This page is about reading the scan.'
  ],
  parts: [
    { id: 'normal', title: 'Normal labrum and its variants', blocks: [
      quickFig('scopy-sh-dl44_40', 'SLAP tears on MR arthrograms (oblique coronal T1). A Type I: abnormal signal along the inferior margin. B Type II: contrast in the substance of the labrum, a partial avulsion. C Type III: contrast around a bucket-handle fragment. D Type IV: a bucket-handle fragment extending into the biceps anchor.', D44('44-40', '479')),
      facts(
        ['The normal labrum is about 3 mm high and 4 mm wide at its base.', 'MRI for Orthopaedic Surgeons ch. 4.'],
        ['The superior labrum is best on coronal images. The anterior and posterior labrum are best on axial images.', 'DeLee ch. 44.'],
        ['Above the equator of the glenoid, the labrum may not be attached to the glenoid. The most variation is in the anterosuperior part.', 'MRI for Orthopaedic Surgeons ch. 4.'],
        ['The inferior glenohumeral ligament is the main stabiliser with the arm abducted and turned out. The middle ligament limits turning out at 60–90° of abduction. It ranges from a thick cord to completely absent.', 'DeLee ch. 44.']
      ),
      table('Normal variants that look like tears', ['Variant', 'What it is', 'Source'], [
        ['Cartilage undermining', 'Smooth, tapering, intermediate-signal cartilage partly under the labrum', 'DeLee ch. 44'],
        ['Sublabral recess', 'Smooth, tapering fluid partly under the superior labrum. No displacement. At 11 to 1 o’clock', 'DeLee ch. 44; MRI book ch. 4'],
        ['Sublabral foramen', 'The anterosuperior labrum is fully detached from the glenoid, with a fluid gap. Only in this quadrant. At 1 to 3 o’clock', 'DeLee ch. 44; MRI book ch. 4'],
        ['Buford complex', 'A thick cord-like middle glenohumeral ligament and no anterosuperior labrum', 'DeLee ch. 44; MRI book ch. 4']
      ], 'Source: DeLee & Drez ch. 44; MRI for Orthopaedic Surgeons ch. 4.')
    ], more: [
      fig('scopy-sh-dl44_39', 'Middle glenohumeral ligament on MR arthrogram. A A normal ligament between the anterior labrum and the subscapularis. B A normal ligament and a normal sublabral foramen (white arrow). C A thick cord-like ligament with an absent anterior labrum: Buford complex.', D44('44-39', '478')),
      fig('scopy-sh-mr4_8', 'Axial PD: Buford complex. A cord-like middle glenohumeral ligament (arrow) attaches to the superior labrum. The anterosuperior labrum is absent.', MR('4.8', '101'))
    ] },
    { id: 'slap', title: 'SLAP lesions on MRI', blocks: [
      table('SLAP types and what you see', ['Type', 'What the labrum does', 'MRI'], [
        ['I', 'Frayed and degenerate superior labrum. Biceps anchor stable', 'Blunted or irregular labrum with a slight increase in signal on T2'],
        ['II', 'Superior labrum and biceps anchor detached from the glenoid. Unstable', 'A line of bright signal across the base of the superior labrum to the edge. Often a bright line behind the biceps anchor'],
        ['III', 'Bucket-handle tear of the superior labrum. Biceps anchor stable', 'Line of signal across the base of the labrum. A displaced fragment looks like a low-signal piece in the joint fluid'],
        ['IV', 'Bucket-handle tear extending into the biceps tendon', 'As III, with splitting and increased signal in the biceps fibres']
      ], 'Source: MRI for Orthopaedic Surgeons ch. 4; DeLee & Drez ch. 44.'),
      facts(
        ['A type II SLAP differs from a sublabral recess by two signs on T2: bright signal behind the biceps anchor that reaches the articular surface, and signal that is lateral and irregular instead of medial and curved.', 'MRI for Orthopaedic Surgeons ch. 4.'],
        ['SLAP lesions often go with other pathology. A paralabral cyst almost always means a labral tear. Look for one.', 'MRI for Orthopaedic Surgeons ch. 4.'],
        ['Sagittal oblique images show the capsulolabral complex and bucket-handle tears.', 'MRI for Orthopaedic Surgeons ch. 4.']
      ),
      remember(['I is Ragged', 'Type I: fraying only'], ['II is Detached', 'Type II: labrum and anchor off the bone'], ['III is a Bucket', 'Type III: bucket-handle, anchor stable'], ['IV is Biceps too', 'Type IV: bucket-handle into the biceps'])
    ], more: [
      fig('scopy-sh-mr4_9', 'The four types of SLAP lesion (Snyder). A Type I. B Type II. C Type III. D Type IV.', MR('4.9', '101')),
      fig('scopy-sh-mr4_10', 'Type II SLAP lesion on gradient-echo axial images of the left shoulder: increased signal within the superior glenoid labrum (arrow). Verified by arthroscopy.', MR('4.10', '102')),
      fig('scopy-sh-mr4_11', 'Type II SLAP lesion on a coronal oblique T2: increased signal within the superior glenoid labrum near the long head of the biceps (arrow). Verified by arthroscopy.', MR('4.11', '102')),
      fig('scopy-sh-mr4_12', 'Type IV SLAP lesion on axial PD: increased signal in the superior glenoid labrum with extension into the biceps anchor (arrow).', MR('4.12', '103'))
    ] },
    { id: 'bankart', title: 'Bankart family, HAGL and posterior lesions', blocks: [
      table('Bankart family', ['Lesion', 'Description'], [
        ['Bankart', 'Anteroinferior labral tear with disrupted medial scapular periosteum'],
        ['Osseous Bankart', 'As Bankart, with an adjacent glenoid rim fracture'],
        ['Perthes', 'Nondisplaced anteroinferior labral tear, medial periosteum intact'],
        ['ALPSA', 'Anteroinferior labral tear displaced medially, rolled inferiorly, intact periosteum'],
        ['Reverse Bankart', 'Posteroinferior labral tear']
      ], 'Source: DeLee & Drez ch. 44, Table 44-5.'),
      facts(
        ['A Bankart lesion on MRI: a line of bright signal through a normally dark labrum, or a small or missing anterior labrum, or a displaced labrum with fluid between it and the glenoid.', 'MRI for Orthopaedic Surgeons ch. 4.'],
        ['ALPSA: the periosteum is intact, so the labrum is pulled medially and rotated inferiorly on the scapular neck (axial).', 'MRI for Orthopaedic Surgeons ch. 4.'],
        ['A Perthes lesion can scar in place, so it is hard to see at arthroscopy and MRI. The surgeon should probe the anterior labrum.', 'DeLee ch. 44: ABER views help.'],
        ['HAGL: the inferior glenohumeral ligament is avulsed from the humeral neck. Fluid and signal pass through the anterior band on a coronal T2. It often goes with a subscapularis tear.', 'MRI for Orthopaedic Surgeons ch. 4; DeLee ch. 44.'],
        ['Double axillary pouch sign on coronal images is very specific for an anterior labral tear.', 'MRI for Orthopaedic Surgeons ch. 4.'],
        ['Posterior instability is much less common. A reverse Bankart is an avulsion of the posteroinferior labrum. A reverse Hill-Sachs is an impaction fracture of the anteromedial head.', 'MRI for Orthopaedic Surgeons ch. 4.'],
        ['A dysplastic posterior inferior glenoid rim (an “S” shape) goes with posterior instability and posterior labral tears.', 'DeLee ch. 44.']
      )
    ], more: [
      fig('scopy-sh-mr4_1', 'Axial fat-suppressed PD: a bony Bankart lesion (white arrow) and a Hill-Sachs lesion (black arrow).', MR('4.1', '98')),
      fig('scopy-sh-mr4_2', 'Axial PD of the right shoulder: a labral tear of a Bankart lesion (arrow).', MR('4.2', '98')),
      fig('scopy-sh-mr4_3', 'Axial fat-suppressed T2: an anterior labroligamentous periosteal sleeve avulsion (ALPSA). The anterior labrum is displaced medially (arrow).', MR('4.3', '99')),
      fig('scopy-sh-dl44_41', 'A Bankart lesion on an MR arthrogram: contrast shows a torn anteroinferior labrum with a disrupted periosteum.', D44('44-41', '480')),
      fig('scopy-sh-dl44_43', 'A Perthes lesion on an MR arthrogram: a nondisplaced anterior labral tear with an intact periosteum.', D44('44-43', '481')),
      fig('scopy-sh-dl44_44', 'An ALPSA lesion on an MR arthrogram: inferior and medial displacement of the torn labrum (arrow).', D44('44-44', '481')),
      fig('scopy-sh-mr4_5', 'Coronal fat-suppressed T2: a HAGL lesion. Fluid passes through the anterior band of the IGHL (arrow).', MR('4.5', '99')),
      fig('scopy-sh-mr4_6', 'Axial PD: a reverse soft-tissue Bankart lesion in the left shoulder (small arrow) and a reverse Hill-Sachs impaction fracture (large arrow).', MR('4.6', '100')),
      fig('scopy-sh-mr4_7', 'Axial MR arthrogram: a medium-sized reverse Hill-Sachs defect (arrowheads) involving 25% to 50% of the articular surface.', MR('4.7', '100')),
      link('/topic/scopy-bone-loss-guide', 'Glenoid bone loss and Hill-Sachs', 'The bone side of instability')
    ] },
    { id: 'interval', title: 'Rotator interval, pulley and biceps', blocks: [
      table('The rotator interval', ['Part', 'What it is'], [
        ['Space', 'A triangle between the front of the supraspinatus and the top of the subscapularis. The coracoid sits in it'],
        ['Roof', 'Coracohumeral ligament on the bursal side. Superior glenohumeral ligament on the joint side'],
        ['Contents', 'The long head of the biceps tendon'],
        ['Pulley (sling)', 'The two ligaments merge round the biceps tendon where it leaves the joint at the groove'],
        ['Function', 'Limits turning out of the head. The coracohumeral ligament limits upward migration. The medial limb stops the biceps tendon slipping medially']
      ], 'Source: DeLee & Drez ch. 44, Box 44-3 and text.'),
      table('Biceps tendon slipped medially (hidden lesion)', ['Torn structures', 'Where the biceps lies'], [
        ['Coracohumeral ligament and subscapularis tendon', 'In the joint, medial to the groove'],
        ['Coracohumeral ligament and the transverse ligament', 'Outside the joint, in front of intact subscapularis fibres'],
        ['Only the coracohumeral ligament, subscapularis intact', 'Inside the substance of the subscapularis: the “hidden lesion”']
      ], 'Source: DeLee & Drez ch. 44, Table 44-4.'),
      facts(
        ['The interval is best seen on oblique sagittal images with the joint distended by fluid or contrast.', 'DeLee ch. 44.'],
        ['An interval tear shows as high T2 signal isolated to the interval or a disrupted interval capsule. An arthrogram can show contrast leaking into the bursa.', 'DeLee ch. 44.'],
        ['Tendinosis of the biceps is thick, bright signal. A tear: thick or thin tendon with very bright signal. A complete tear: no tendon in the groove. Fluid in the sheath, more than the joint effusion, suggests tenosynovitis.', 'DeLee ch. 44; MRI for Orthopaedic Surgeons ch. 4.'],
        ['Hourglass biceps: a thick intra-articular tendon that cannot slide into the groove. It limits passive elevation by about 10° to 20° and is linked with full-thickness cuff tears.', 'DeLee ch. 44.']
      ),
      link('/topic/scopy-biceps-slap-exam-guide', 'Biceps, SLAP and AC examination')
    ], more: [
      fig('scopy-sh-mr4_23', 'Coronal oblique T2 images of the left shoulder: the normal low-signal biceps tendon (arrow) in A and B.', MR('4.23', '110')),
      fig('scopy-sh-mr4_24', 'Sagittal oblique T2: the normal low-signal biceps tendon (arrow) as it crosses the joint.', MR('4.24', '110')),
      fig('scopy-sh-mr4_25', 'Sagittal oblique T2: a thickened biceps tendon with increased signal (arrow) and a joint effusion: biceps tendinosis.', MR('4.25', '111')),
      fig('scopy-sh-mr4_26', 'Axial fat-suppressed PD: a longitudinal tear of the biceps tendon (arrow).', MR('4.26', '111')),
      fig('scopy-sh-mr4_27', 'Axial fat-suppressed T2: no biceps tendon in the groove (thin arrow) and complex fluid in the sheath (thick arrow): a complete rupture.', MR('4.27', '111')),
      fig('scopy-sh-mr4_28', 'Axial PD: subluxation of the biceps tendon (thin arrow) from the groove (thick arrow). A subscapularis tear is also present.', MR('4.28', '111')),
      fig('scopy-sh-mr4_29', 'Axial fat-suppressed T2, left shoulder: the biceps tendon has dislocated medial to an empty bicipital groove (thin arrow = tendon, thick arrow = groove). The subscapularis tendon is also ruptured.', MR('4.29', '112'))
    ] }
  ]
});

/* ------------------------------------------------------------------ S13 */
export const scopyBoneLoss = pack({
  id: 'scopy-bone-loss-guide', title: 'Glenoid Bone Loss and Hill-Sachs', place: 'scopyShoulderImaging', updated: '2026-12-23',
  summary: 'How to see and measure glenoid bone loss and Hill-Sachs lesions: views, CT, MRI, percent of glenoid, inverted pear, glenoid track and on-track or off-track',
  aliases: ['glenoid bone loss', 'Hill-Sachs lesion', 'on-track off-track', 'glenoid track', 'inverted pear glenoid', 'bipolar bone loss', 'critical bone loss', 'subcritical bone loss', 'peripheral track', 'best-fit circle', 'bare area method', 'CT glenoid', 'engaging Hill-Sachs', 'bony Bankart'],
  badges: ['Shoulderology ch. 5', 'DeLee & Drez ch. 46', 'MRI for Orthopaedic Surgeons ch. 4'],
  basis: 'Itoi, Shoulderology (2023) ch. 5 · DeLee & Drez ch. 46 (Thompson, Al-Saati, Litchfield) · DeLee ch. 44 · MRI for Orthopaedic Surgeons ch. 4',
  tagline: 'Two bones, one question. The glenoid can lose bone and the humeral head can have a dent. If the dent runs past the edge of the glenoid track, the shoulder can catch and dislocate. Measure both.',
  stats: [
    ['~20%', 'Of glenoid length lost (about 6 mm; 25–28% of width) is a critical defect', 'danger', 'DeLee ch. 46 and Shoulderology ch. 5 (Itoi). Sources round the percentage differently.'],
    ['83%', 'Glenoid track width as a share of glenoid width, in live shoulders', 'info', 'Shoulderology ch. 5. Cadavers gave 84%.'],
    ['61% vs 4%', 'Recurrence after arthroscopic Bankart repair: inverted-pear glenoid versus normal', 'danger', 'DeLee ch. 46 (Burkhart and De Beer).']
  ],
  look: [
    ['AP view: the anterior glenoid rim line vanishes on the lower half.', 'Shoulderology ch. 5, Fig. 5.25: that is anterior glenoid bone loss, which cannot be measured on plain film.'],
    ['Axial MRI: flat or concave posterolateral humeral head on the top two slices.', 'MRI for Orthopaedic Surgeons ch. 4: that is a Hill-Sachs lesion.']
  ],
  act: [
    ['Get CT with 3D reformat (humerus removed) for repeated or easy dislocations, apprehension under 75° of abduction, or bone loss on X-ray.', 'DeLee ch. 46.'],
    ['Measure the glenoid as a percentage of width and say which method you used.', 'Shoulderology ch. 5: the contralateral method is more reliable than the best-fit circle.'],
    ['Say on-track or off-track.', 'Shoulderology ch. 5: engaging and non-engaging are no longer used, because they refer to a pre-repair test.']
  ],
  flags: [
    ['If bone loss is at or over the critical size, a Bankart repair alone gives no extra stability.', 'DeLee ch. 46 (Itoi): in the study, a coracoid graft restored it.'],
    ['A Hill-Sachs lesion in the most medial quarter of the track is a peripheral-track lesion. Treat it as off-track in a high-risk athlete.', 'Shoulderology ch. 5: peripheral-track lesions had worse WOSI scores.'],
    ['An off-track lesion means Bankart repair alone is not enough.', 'Shoulderology ch. 5.']
  ],
  numbers: ['Track width = 0.83 × D − d (D = width of the other glenoid, d = defect width).', 'Bare-area method: loss = (posterior distance − anterior distance) ÷ (2 × posterior distance).', 'Over 30% of glenoid width is said to be beyond standard arthroscopic repair (DeLee).'],
  key: [
    ['Glenoid bone loss causes mid-range instability. A Hill-Sachs lesion causes end-range instability.', 'Shoulderology ch. 5.'],
    ['80–90% of unstable shoulders have both, so assess both bones: bipolar bone loss.', 'Shoulderology ch. 5.'],
    ['A Hill-Sachs lesion matters only when it overrides the glenoid at end-range. Its position and the glenoid size decide that.', 'Shoulderology ch. 5.']
  ],
  glance: [
    cards('Two bones', ['Anchor', 'Glenoid loss', 'Unstable in the mid-range', 'warn'], ['Anchor', 'Hill-Sachs', 'Unstable at the end-range, if it overrides the glenoid', 'warn'], ['Layers', 'Together (bipolar)', '80–90% of unstable shoulders', 'danger'], ['Ruler', 'Track = 83% of width, minus the defect', 'On-track or off-track', 'info']),
    sequence('Bone-loss work-up', 'Axillary and Grashey views after the first dislocation', 'CT 3D with humerus removed when any trigger is present', 'Measure glenoid loss as % of width', 'Mark the Hill-Sachs medial margin against the track', 'Say on-track or off-track, and peripheral or central'),
    dodont(['Measure with a method you name', 'Scan both shoulders if you can (contralateral method)'], ['Use a dynamic exam before repair as the only test', 'Guess the % from a plain film'])
  ],
  mistakes: [
    ['Treating a Bankart repair as enough in a shoulder with bone loss', 'At the critical defect, a Bankart repair adds no stability. A graft restored it in the study quoted by DeLee.', 'Measure bone loss before planning. Say the percentage.'],
    ['Using a best-fit circle on a normal-looking glenoid', 'A normal glenoid does not fit a circle well, and the circle makes an intact glenoid look as if it has an erosion-type loss. It over-calls the loss.', 'Use the contralateral comparison when the other shoulder is normal. Use the best-fit circle only when both sides are involved.'],
    ['Judging an off-track Hill-Sachs from the lesion size alone', 'What matters is whether the medial edge of the dent lies inside the glenoid track. A small glenoid defect narrows the track.', 'Measure the track width (0.83D − d) and place the Hill-Sachs margin against it.']
  ],
  from: 'Itoi E, Shoulderology ch. 5 Shoulder Instability; Thompson M, Al-Saati M, Litchfield R, DeLee & Drez ch. 46; Lindell K, Sanders TG, ch. 44; Farber AJ et al., MRI for Orthopaedic Surgeons ch. 4.',
  refs: ['itoi-shoulderology-2023', 'delee-4e-ch46', 'delee-4e-ch44', 'mri-ortho-shoulder'],
  verify: [
    'The critical glenoid defect is stated differently in the sources: about 20% of length (DeLee quoting Itoi, 6 mm), 21% of length, 25% of width, and 28% of width. They agree on the size of the defect (about 6 mm). We show the range.',
    'Shaha and Tokish (27.8% failure with 20% or more loss versus 7.3% below it) and the 4% versus 61% recurrence figures come from papers quoted in Shoulderology and DeLee. We did not open them.',
    'DeLee says there is no agreed standard for measuring bone loss. The two CT methods shown here are the two named in Shoulderology and DeLee.',
    'The glenoid track width (83%) is from live-shoulder data. It changes with how far the patient can extend the arm horizontally. Stiff shoulders have a wider track and loose shoulders a narrower one.',
    'The advice to treat peripheral-track lesions as off-track applies to high-risk patients (contact athletes). It is Itoi’s recommendation, not a consensus guideline.',
    'Treatment choice (remplissage, graft, Latarjet) is on later pages.'
  ],
  parts: [
    { id: 'what', title: 'What is lost and why it matters', blocks: [
      quickFig('scopy-sh-dl44_4a', 'An osseous Bankart lesion on CT. A Axial: a large fragment (arrow) at the inferior glenoid rim. B Sagittal reconstruction: the size of the defect (arrows).', D44('44-4', '456')),
      table('Glenoid side versus humeral side', ['', 'Glenoid bone loss', 'Hill-Sachs lesion'], [
        ['What it is', 'Fragment (a broken-off piece) or erosion (worn rim)', 'Compression fracture of the back of the head, made by the front glenoid rim'],
        ['Instability seen in', 'Mid-range of motion', 'End-range of motion'],
        ['Key measure', 'Percent of glenoid width or length', 'Where its medial edge lies against the glenoid track']
      ], 'Source: Shoulderology ch. 5; DeLee & Drez ch. 46.'),
      facts(
        ['Hill-Sachs lesions occur in about 40% of recurrent subluxations without dislocation, 90% after a single dislocation, and nearly 100% of recurrent dislocations.', 'DeLee ch. 46.'],
        ['Glenoid rim damage was found in 73% of Rowe’s open Bankart patients.', 'DeLee ch. 46.'],
        ['A glenoid defect of 6 mm is about 28% of the width and 20% of the length. At that size, Bankart repair added no stability and a coracoid graft restored it.', 'DeLee ch. 46 (Itoi’s study).'],
        ['Inverted pear: the glenoid has lost its lower part and looks like an upturned pear. About 6.5 mm (29% of width) of loss is needed to make it. Recurrence after arthroscopic Bankart: 4% in normal glenoids and 61% in inverted pear glenoids.', 'DeLee ch. 46 (Burkhart and De Beer; Lo, Parten and Burkhart).'],
        ['Subcritical loss (13.5–20% in military patients, 17–25% in Itoi’s population) also matters: WOSI scores were worse.', 'Shoulderology ch. 5.']
      ),
      remember(['Glenoid = middle', 'Glenoid loss makes the middle of the arc unstable'], ['Hill-Sachs = end', 'The dent matters at the end of the arc'], ['Bipolar = both', '80–90% of unstable shoulders have both'])
    ], more: [
      fig('scopy-sh-dl44_4c', 'Three-dimensional CT of the same lesion: the fragment (short arrows) and the glenoid rim defect (long arrows).', D44('44-4', '456')),
      fig('scopy-sh-so5_9', 'How a Hill-Sachs lesion causes instability. In the mid-range it does nothing (a). At the end-range it is stable if the glenoid covers it (b). If its medial margin lies in front of the glenoid rim it overrides and the shoulder dislocates (c, d).', SO(5, '5.9')),
      fig('scopy-sh-so5_10', 'The same size of Hill-Sachs lesion can be stable (a, covered by the glenoid) or unstable (b, glenoid with a bone defect).', SO(5, '5.10'))
    ] },
    { id: 'imaging', title: 'Seeing and measuring it', blocks: [
      table('Imaging methods', ['Method', 'What it shows', 'Note'], [
        ['AP and Grashey', 'Loss of the anterior rim line. Flattened head', 'Cannot be measured'],
        ['Axillary (all patients after reduction), West Point, Bernageau', 'Glenoid rim', 'West Point: prone, hard in acute trauma'],
        ['Stryker notch, Didiée, Garth apical oblique', 'Hill-Sachs', 'Garth shows both sides with little movement'],
        ['CT with 3D reformat, humerus removed', 'The glenoid en face. Best method to measure loss', 'Use when there are many dislocations, easy dislocations, apprehension below 75° abduction or loss on X-ray'],
        ['MRI or MR arthrogram', 'Labrum, ligaments, cuff. Hill-Sachs on the top two axial slices', 'MRA if cuff tear is suspected']
      ], 'Source: DeLee & Drez ch. 46 and ch. 44; MRI for Orthopaedic Surgeons ch. 4.'),
      facts(
        ['Best-fit circle method: draw a circle on the inferior glenoid (it is a true circle, with the bare spot in the centre). Loss = (posterior distance − anterior distance) ÷ (2 × posterior distance), measured from the bare area.', 'DeLee ch. 46: also called the “AP distance from the bare area” method.'],
        ['Contralateral comparison: use the other glenoid as the control. It was more reliable than the best-fit circle, because the best-fit circle makes an intact glenoid look as if it has an erosion-type loss.', 'Shoulderology ch. 5.'],
        ['MR arthrography shows labrum and ligaments. CT arthrography is as good when MRI is not possible.', 'DeLee ch. 44.']
      ),
      pearl('Bone loss on CT is about size, not shape. Always write the method and the percentage.')
    ], more: [
      fig('scopy-sh-so5_26', 'Quantifying a bony defect on 3D CT. a Best-fit circle. b Contralateral comparison (the dotted line is the mirror image of the intact glenoid). c Best-fit circle on a normal glenoid, which looks like an erosion-type loss.', SO(5, '5.26')),
      fig('scopy-sh-dl46_10', 'Determining glenoid bone loss with the AP distance from the bare area. B = distance to the posterior rim, A = distance to the anterior rim. Loss = (B − A) ÷ (2 × B).', D46('46-10', '505')),
      fig('scopy-sh-mr4_4', 'Axial fat-suppressed T1: a Hill-Sachs impression fracture on the posterolateral humeral head (arrow).', MR('4.4', '99')),
      fig('scopy-sh-dl44_42', 'Hill-Sachs deformity on an MR arthrogram: flattening of the posterior superior humeral head.', D44('44-42', '480')),
      fig('scopy-sh-so5_27', 'MR arthrograms of a shoulder with recurrent dislocation. a Coronal oblique: the labrum-IGHL complex is detached from the glenoid and displaced inferiorly. b Axial: displaced anteriorly.', SO(5, '5.27')),
      link('/topic/scopy-labrum-mri-guide', 'Labrum, SLAP, HAGL and pulley on MRI')
    ] },
    { id: 'track', title: 'On-track or off-track', blocks: [
      table('Reading the glenoid track', ['Step', 'What you do'], [
        ['1', 'On the other (normal) shoulder, measure the glenoid width D on a 3D en-face image'],
        ['2', 'Track width = 0.83 × D'],
        ['3', 'On the injured side, measure the defect width d. Track width = 0.83 D − d'],
        ['4', 'On the humeral head, line R is the medial edge of the cuff footprint. Shift R by the track width to get line G'],
        ['5', 'If the medial edge of the Hill-Sachs lesion stays lateral to G, it is on-track. If it crosses G, it is off-track']
      ], 'Source: Shoulderology ch. 5 (Itoi).'),
      facts(
        ['The glenoid track is the zone of the humeral head that touches the glenoid with the arm in maximum external rotation and horizontal extension. It moves as the arm is lifted from 0° to 60°.', 'Shoulderology ch. 5.'],
        ['A Hill-Sachs lesion inside the track never engages. If it extends medially past the track, it can catch on the glenoid rim.', 'Shoulderology ch. 5: that is called an off-track lesion.'],
        ['A glenoid defect narrows the track.', 'Shoulderology ch. 5: the formula 0.83D − d.'],
        ['The most medial quarter of the track is the peripheral track. A Hill-Sachs lesion there is a peripheral-track lesion and gave worse WOSI scores. In a high-risk patient, treat it as off-track.', 'Shoulderology ch. 5.'],
        ['The track width depends on horizontal extension. A stiff shoulder has a wider track, a lax shoulder a narrower one.', 'Shoulderology ch. 5.'],
        ['A dynamic arthroscopic test before the repair over-calls the need for remplissage. After the repair it is right, but harder and riskier.', 'Shoulderology ch. 5: this is why the words “engaging” and “non-engaging” were replaced.']
      ),
      remember(['On-track', 'The dent stays inside the track'], ['Off-track', 'The dent crosses the track edge'], ['Peripheral', 'In the medial quarter: treat as off-track in high-risk athletes'])
    ], more: [
      fig('scopy-sh-so5_12', 'The glenoid track on a cadaver humerus: with the arm kept in maximum external rotation and horizontal extension, and elevated from 0° to 30° to 60°, the glenoid contact area moves along the back of the head from inferomedial to superolateral.', SO(5, '5.12')),
      fig('scopy-sh-so5_13', 'A Hill-Sachs lesion “A” inside the glenoid track is on-track and stable. Lesion “B” extends medially beyond the track and is off-track: a Bankart repair alone is not enough.', SO(5, '5.13')),
      fig('scopy-sh-so5_17', 'How to depict the glenoid track. a Width D of the contralateral glenoid and 0.83D. b The injured glenoid: 0.83D − d. c Posterior view of the humeral head: R is the medial margin of the cuff footprint, G is R shifted by the track width. This Hill-Sachs lesion is on-track.', SO(5, '5.17')),
      fig('scopy-sh-so5_18', 'Peripheral and central track: the most medial quarter of the track (orange zone) is the peripheral track. The remaining three quarters are the central track.', SO(5, '5.18'))
    ] },
    { id: 'which', title: 'Which one, and when', blocks: [
      ifthen('Which one, and when', [
        ['Repeated or easy dislocations, apprehension below 75° abduction, or bone loss on X-ray', 'CT with 3D reformat', 'DeLee ch. 46. Plain films cannot measure glenoid loss.'],
        ['Measuring the glenoid', 'Contralateral comparison', 'More reliable than the best-fit circle (Shoulderology ch. 5); say which method you used.'],
        ['Glenoid loss at about 20% of length (28% of width)', 'Bankart alone is not enough', 'In Itoi’s study a coracoid graft restored the stability.'],
        ['Hill-Sachs on-track', 'Track does not rule out Bankart alone', 'A small glenoid defect narrows the track, so measure both bones.'],
        ['Off-track, or peripheral-track in a high-risk athlete', 'Bankart alone is not enough', 'What to add is not decided by the books on this page; see the track section.'],
        ['Loss of 13.5 to 25% (sub-critical)', 'Not settled', 'Scores were worse, but these sources give no cut-off for changing the operation.']
      ], 'DeLee ch. 44 and 46; Shoulderology ch. 5 (Itoi).')
    ] }
  ]
});
