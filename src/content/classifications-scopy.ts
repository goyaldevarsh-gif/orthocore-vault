import type { Classification } from './classifications';

/**
 * Arthroscopy classifications. Every grade was already written on a live arthroscopy page from an opened
 * source (named in `check`). No figure is repeated here: each entry links to the page that holds the
 * pictures (`topic`). Licensed scores are not here.
 */
export const SCOPY_GROUPS: Classification['group'][] = ['Shoulder arthroscopy', 'Knee arthroscopy'];

export const SCOPY_CLASSIFICATIONS: Classification[] = [
  {
    id: 'snyder-slap', title: 'SLAP lesion (Snyder)', sub: 'Tear of the top labrum and the biceps anchor', joint: 'scopy', group: 'Shoulder arthroscopy',
    use: 'Names the pattern of a superior labrum tear at arthroscopy or on MRI. The type guides repair, debridement or tenodesis.',
    hook: 'I frayed, II peeled off, III bucket handle, IV bucket handle into the biceps.',
    grades: [
      { grade: 'I', features: 'Frayed, worn superior labrum. Biceps anchor firmly attached.', plan: 'Debride if it is the cause (DeLee ch. 49).' },
      { grade: 'II', features: 'Superior labrum and biceps root pulled off the bone. Unstable.', plan: 'Repair in a young active patient; tenodesis if older (both books).' },
      { grade: 'III', features: 'Bucket-handle tear of the labrum. Biceps anchor stable.', plan: 'Debride. Repair only a large tear with a good blood supply (AANA ch. 25).' },
      { grade: 'IV', features: 'Bucket-handle tear that runs into the biceps tendon.', plan: 'Tenodesis is often chosen (DeLee ch. 49).' },
      { grade: 'VI', features: 'Biceps avulsion with an unstable flap of labrum (AANA ch. 25).' },
      { grade: 'VII', features: 'SLAP tear that extends below the middle glenohumeral ligament (AANA ch. 25).' },
      { grade: 'VIII', features: 'SLAP tear that extends back along the labrum (AANA ch. 25).' }
    ],
    refs: ['delee-4e-ch49', 'aana-shoulder-ch25'], topic: 'scopy-slap-guide',
    check: ['Types I to IV: DeLee & Drez ch. 49 and AANA The Shoulder ch. 25. Types VI to VIII: AANA ch. 25 only. Type V is not described in the chapters we opened, so it is left out.']
  },
  {
    id: 'kim-posterior-labrum', title: 'Back labral tear (Kim)', sub: 'Four types of posterior labral tear', joint: 'scopy', group: 'Shoulder arthroscopy',
    use: 'Grades the back labral tear seen at arthroscopy or on MR arthrogram in back instability.',
    grades: [
      { grade: 'I', features: 'Incomplete detachment of the back labrum.' },
      { grade: 'II', features: 'Hidden complete detachment (the Kim lesion).' },
      { grade: 'III', features: 'Erosion of the cartilage where it meets the labrum.' },
      { grade: 'IV', features: 'Flap tear of the labrum.' }
    ],
    refs: ['delee-4e-ch47'], topic: 'scopy-posterior-mdi-guide',
    check: ['Read in DeLee & Drez ch. 47 (Bradley, Tejwani). Plan by type is not given there, so none is shown.']
  },
  {
    id: 'neviaser-stages', title: 'Frozen shoulder stages (Neviaser)', sub: 'Four stages with what is seen at arthroscopy', joint: 'scopy', group: 'Shoulder arthroscopy',
    use: 'Stages a stiff, painful shoulder by pain, motion and arthroscopic picture. Timing and severity bands differ between books, so use the stage as a picture of the joint, not a clock.',
    grades: [
      { grade: 'I', features: 'Night pain and loss of outward turn. Full motion after an injection. Red, thick synovium; capsule normal.' },
      { grade: 'II', features: 'Freezing. Pain stays. Motion lost even after injection. Synovitis plus scarring in and under the capsule.' },
      { grade: 'III', features: 'Frozen. Stiffness and pain at the ends of motion. Axillary fold lost. Dense collagen, less synovitis.' },
      { grade: 'IV', features: 'Thawing. Less pain, slow return of motion. Mature adhesions (no biopsy data).' }
    ],
    refs: ['aana-shoulder-ch15'], topic: 'scopy-stiff-shoulder-guide',
    check: ['Read in AANA The Shoulder ch. 15 (Neviaser stages with Romeo’s biopsies).']
  },
  {
    id: 'goutallier', title: 'Fat in the cuff muscle (Goutallier)', sub: 'Five grades on CT or MRI', joint: 'scopy', group: 'Shoulder arthroscopy',
    use: 'Grades fatty change in a cuff muscle. Fat streaks do not go away, and heavy fat goes with poor results and a higher repeat-tear risk.',
    hook: '0 none, 1 streaks, 2 more muscle, 3 equal, 4 more fat.',
    grades: [
      { grade: '0', features: 'Normal muscle, no fatty streaks.' },
      { grade: '1', features: 'Some fatty streaks.' },
      { grade: '2', features: 'More muscle than fat.' },
      { grade: '3', features: 'Equal amounts of fat and muscle.' },
      { grade: '4', features: 'More fat than muscle.' }
    ],
    refs: ['measure-msk-ch8', 'delee-4e-ch44'], topic: 'scopy-cuff-mri-guide',
    check: ['Grades read in Measurements in Musculoskeletal Radiology ch. 8, section 8.11. The “irreversible” and “poor results” notes are from DeLee ch. 44, Table 44-3.']
  },
  {
    id: 'lafosse-subscap', title: 'Subscapularis tear (Lafosse)', sub: 'Five types of tear', joint: 'scopy', group: 'Shoulder arthroscopy',
    use: 'Describes how much of the subscapularis is torn and how the head sits. It guides repair and the choice of a graft or transfer.',
    grades: [
      { grade: 'I', features: 'Part tear of the top third.' },
      { grade: 'II', features: 'Complete tear of the top third.' },
      { grade: 'III', features: 'Complete tear of the top two thirds.' },
      { grade: 'IV', features: 'Complete tear with a centred head and fat stage 3 or less.' },
      { grade: 'V', features: 'Complete tear with an off-centre head, coracoid pinching and fat above stage 3.' }
    ],
    refs: ['delee-4e-ch53'], topic: 'scopy-subscapularis-guide',
    check: ['Read in DeLee & Drez ch. 53 (Lafosse et al.). The Pfirrmann MR arthrogram grades are on the subscapularis page.']
  },
  {
    id: 'isis-score', title: 'Instability Severity Index (ISIS)', sub: 'Points that predict recurrence after a Bankart repair', joint: 'scopy', group: 'Shoulder arthroscopy',
    use: 'Add the points from history and a plain AP X-ray. It does not replace a 3D CT when you suspect bone loss. Cut-offs differ a little between books (both shown).',
    hook: '2 + 2 + 1 + 1 + 2 + 2: young, competitive, contact, loose, Hill-Sachs, glenoid line.',
    grades: [
      { grade: 'Age 20 or under', features: '2 points.' },
      { grade: 'Competitive sport', features: '2 points.' },
      { grade: 'Contact or forced overhead sport', features: '1 point.' },
      { grade: 'Loose joints', features: '1 point (anterior or inferior laxity).' },
      { grade: 'Hill-Sachs on AP X-ray', features: '2 points (visible in outward turn).' },
      { grade: 'Loss of glenoid outline', features: '2 points (AP X-ray). Total is 10 at most.' },
      { grade: 'Score 6 or less', features: 'DeLee ch. 46: recurrence about 10%. AANA ch. 4: 3 or less, 5%.', plan: 'Arthroscopic Bankart is acceptable (DeLee ch. 46).' },
      { grade: 'Score above 6', features: 'Both books: recurrence about 70%.', plan: 'The authors of the score advise an open bone block (Latarjet).' }
    ],
    refs: ['delee-4e-ch46', 'aana-shoulder-ch4'], topic: 'scopy-instability-choose-guide',
    check: ['Points: DeLee & Drez ch. 46, Table 46-2 (Balg and Boileau). Recurrence figures: DeLee ch. 46 and AANA ch. 4; the books give different bands, so both are shown.']
  },
  {
    id: 'load-and-shift', title: 'Load and shift grade', sub: 'How far the humeral head moves on the glenoid', joint: 'scopy', group: 'Shoulder arthroscopy',
    use: 'Grades translation of the head on the glenoid in the shoulder examination. Compare with the other side and match with the patient’s symptoms.',
    grades: [
      { grade: '0', features: 'Little or no movement.' },
      { grade: '1', features: 'The head rides up to the labrum.' },
      { grade: '2', features: 'The head moves off the glenoid and goes back on its own.' },
      { grade: '3', features: 'The head moves off and stays out.' }
    ],
    refs: ['delee-4e-ch48'], topic: 'scopy-posterior-mdi-guide',
    check: ['Read in DeLee & Drez ch. 48, Table 48-2.']
  },
  {
    id: 'laprade-root', title: 'Medial meniscal root tear (LaPrade)', sub: 'Five types by shape and position', joint: 'scopy', group: 'Knee arthroscopy',
    use: 'Describes the tear shape of a medial meniscal root. The root tear acts like a meniscus loss, so look for it on MRI and at arthroscopy.',
    grades: [
      { grade: '1', features: 'Partial and stable.' },
      { grade: '2', features: 'Complete radial tear close to the root attachment. The most common. Subtypes: under 3 mm, 3 to under 6 mm, 6 to 9 mm from the attachment centre.' },
      { grade: '3', features: 'Complete tear with a bucket handle.' },
      { grade: '4', features: 'Oblique tear running into the attachment.' },
      { grade: '5', features: 'Bony avulsion.' }
    ],
    refs: ['mameri-root-2023', 'aana-knee-ch8'], topic: 'scopy-meniscus-root-guide',
    check: ['Read in Mameri 2023 (text only), after LaPrade. AANA Knee ch. 8 covers the root repair techniques.']
  },
  {
    id: 'forkel-petersen-root', title: 'Lateral meniscal root tear (Forkel and Petersen)', sub: 'Three types by the meniscofemoral ligament', joint: 'scopy', group: 'Knee arthroscopy',
    use: 'Sorts a lateral meniscal root tear by whether the meniscofemoral ligament is still intact.',
    grades: [
      { grade: '1', features: 'Root avulsion. Meniscofemoral ligament intact.' },
      { grade: '2', features: 'Radial tear of the posterior horn. Meniscofemoral ligament intact.' },
      { grade: '3', features: 'Complete posterior horn injury. Meniscofemoral ligament torn.' }
    ],
    refs: ['familiari-root-2022'], topic: 'scopy-meniscus-root-guide',
    check: ['Read in Familiari 2022 (open access review).']
  },
  {
    id: 'watanabe-discoid', title: 'Watanabe types of discoid meniscus', sub: 'Three types, stable or unstable', joint: 'scopy', group: 'Knee arthroscopy',
    use: 'Types the discoid lateral meniscus. Type III is the unstable snapping-knee type.',
    grades: [
      { grade: 'I', features: 'Complete: covers the lateral tibial plateau. Stable. The most common.' },
      { grade: 'II', features: 'Incomplete: covers up to 80%. Stable.' },
      { grade: 'III', features: 'Wrisberg type: no normal back attachment, held by the ligament of Wrisberg. Unstable, snapping knee.' }
    ],
    refs: ['delee-4e-ch96', 'delee-4e-peds'], topic: 'scopy-meniscus-discoid-guide',
    check: ['Read in DeLee & Drez ch. 96 and ch. 135.']
  },
  {
    id: 'posterior-drawer-grade', title: 'Posterior drawer grade (PCL)', sub: 'How far the tibia sits behind the condyles', joint: 'scopy', group: 'Knee arthroscopy',
    use: 'Grade a PCL injury at 90° of flexion by comparing the front of the tibia with the femoral condyles. Two systems exist (by position and by millimetres); both are shown.',
    grades: [
      { grade: 'I', features: 'More posterior shift but the tibia is still in front of the condyles. In millimetres: 0 to 5, step-off kept.' },
      { grade: 'II', features: 'Flush with the condyles. In millimetres: 6 to 10.' },
      { grade: 'III', features: 'Behind the condyles. In millimetres: over 10. Often means a multiligament or severe capsular injury, or a corner injury.' }
    ],
    refs: ['insall-6e-ch3', 'delee-4e-ch99', 'aana-knee-ch30'], topic: 'scopy-pcl-guide',
    check: ['By position: Insall & Scott ch. 3. By millimetres: DeLee ch. 99 and AANA Knee ch. 30 and 31.']
  }
];
