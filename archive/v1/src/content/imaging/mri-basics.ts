import type { Topic } from '../types';
import { DRAFT } from '../review';

export const mriBasics: Topic = {
  id: 'mri-reading-spine',
  dept: 'imaging',
  title: 'MRI for Orthopaedics: Sequences, Reading Order and the Spine',
  summary: 'Which MRI sequence shows what, a five-step order for reading any musculoskeletal MRI, and the spine findings you must name: disc, Modic change, stenosis, infection and cord injury.',
  aliases: ['MRI', 'MR imaging', 'T1', 'T2', 'STIR', 'fat suppressed', 'proton density', 'gradient echo', 'gadolinium', 'contrast', 'spine MRI', 'disc herniation', 'protrusion', 'extrusion', 'sequestration', 'Modic', 'stenosis', 'discitis', 'spondylodiscitis', 'epidural abscess', 'cord injury', 'cord oedema', 'MRI safety', 'implants MRI'],
  tags: ['imaging', 'MRI', 'spine', 'sequences'],
  order: 1,
  review: {
    ...DRAFT,
    checkpoints: [
      'Paraphrased from two textbooks: Khanna (ed.) MRI for Orthopaedic Surgeons, 2010, and Morrison, Carrino and Flanders (eds.) MRI of the Spine, 2020. The 2020 text has no page markers, so those cites are by chapter.',
      'TR and TE values in the book are typical ranges for spin-echo, not fixed rules; scanners differ.',
      'Stenosis cut-offs (10, 7 and 5 mm) are described by the book as having no universally agreed criteria. Use as a guide, not a grading standard.',
      'No scanner-specific safety rules are given: MRI implant and device safety must follow your radiology department.',
      'Joint-specific MRI (shoulder, knee, hip, ankle, wrist) from the Khanna book is not yet written up.'
    ]
  },
  references: ['khanna2010', 'morrison2020'],
  related: ['spine-examination', 'spinal-injury'],
  sections: [
    {
      id: 'overview',
      kind: 'overview',
      title: 'Overview',
      quick: [
        { t: 'p', text: 'MRI shows soft tissue, cartilage, marrow and the cord without radiation. In the spine one study shows the cord, meninges, CSF, marrow and supports together (Morrison 2020, Ch. 1, p. 1). How bright or dark a tissue looks depends mainly on the sequence chosen, so you cannot read the picture until you know which sequence it is (Khanna 2010, Ch. 1, p. 9).' },
        { t: 'redflag', title: 'Do not send an unstable patient for MRI without a plan', items: [
          'Check the patient is stable enough to travel and that ventilators, monitors and pumps are MRI-compatible (Morrison, Ch. 3, p. 35)',
          'Ask about implants, devices and metal fragments before the scan and follow the radiology department’s screening',
          'For acute spinal trauma, MRI is best within about 48 to 72 hours; later, sensitivity for oedema and bleeding falls (Morrison, Ch. 3, p. 35)'
        ] },
        { t: 'pearl', text: 'A normal-looking X-ray does not rule out infection in the first two weeks, and MRI is the study to find it. The same is true of an undisplaced femoral neck fracture, which a fluid-sensitive sequence shows when T1 or plain T2 may not (Khanna, Ch. 3, p. 79; Morrison, Ch. 5, p. 108).' }
      ],
      refs: ['khanna2010', 'morrison2020']
    },
    {
      id: 'sequences',
      kind: 'investigations',
      title: 'What Each Sequence Shows',
      quick: [
        { t: 'table', caption: 'Basic sequences (Khanna, Ch. 1, p. 9, Table 1.1)', head: ['Sequence', 'Fat', 'Water', 'Best for', 'Weakness'], rows: [
          ['T1', 'Bright', 'Dark', 'Anatomic detail; marrow; fractures; blood products; enhancement after gadolinium', 'Poor for oedema'],
          ['T2', 'Intermediate', 'Bright', 'Fluid, tendons, ligaments, cysts; moderately sensitive for oedema', 'Poorer resolution, slower'],
          ['Fat-suppressed T2 or STIR', 'Very dark', 'Very bright', 'Most sensitive for pathology and oedema; bone marrow', 'Artefacts from field inhomogeneity'],
          ['Gradient echo', 'Intermediate', 'Intermediate to bright', 'Articular cartilage; blood; PVNS', 'Very sensitive to metal artefact'],
          ['Proton density', 'Intermediate to high', 'Intermediate', 'Menisci', 'None listed']
        ] },
        { t: 'list', items: [
          'T1 and T2 are properties of the tissue. TR and TE are settings of the sequence, which the radiologist can change (Khanna, Ch. 1, p. 8).',
          'In typical spin-echo, a short TR and TE gives T1 weighting; a long TR and TE gives T2 weighting; intermediate TR with short TE gives proton density (p. 8).',
          'Air, cortical bone and calcified tissue give no signal and look dark. Fast-flowing blood also leaves a dark flow void (p. 9).',
          'Fat, fatty marrow, melanin and some blood products (methaemoglobin) are bright on T1. Ligaments, tendons, cartilage and simple fluid are dark on T1 (p. 9).',
          'STIR cancels the fat signal itself; it is used to make marrow oedema stand out (Ch. 3, p. 79).',
          'Fat-suppressed T1 after gadolinium is the sequence of choice for tumour and infection, because bright fat would otherwise hide the enhancing tissue (p. 9).'
        ] },
        { t: 'pearl', text: 'Which sequence is it? Find fluid. In the spine look at the CSF, in the knee the joint fluid, in the hip the bladder. If the fluid is bright it is T2-type; if dark it is T1-type. As a second check, a TR in the hundreds is T1 and in the thousands is T2 (Khanna, Ch. 3, pp. 78 to 79).' },
        { t: 'warning', text: 'A post-gadolinium T1 and an MR arthrogram can look like T2 because the abnormal tissue or joint is bright. Check where fluid sits before deciding (Khanna, Ch. 3, p. 80).' }
      ],
      refs: ['khanna2010']
    },
    {
      id: 'reading',
      kind: 'assessment',
      title: 'Reading Order: Five Steps',
      quick: [
        { t: 'steps', title: 'Khanna’s approach (Ch. 3, p. 77)', items: [
          { title: '1. List the sequences you have', text: 'Look at every sequence and every plane (axial, sagittal, coronal), not one or two. Spine studies are often only sagittal and axial.' },
          { title: '2. Read the T2-type images for bright signal that should not be there', text: 'Use fat-suppressed T2 or STIR to find oedema; it is easy to miss on plain T2.' },
          { title: '3. Read the T1 for anatomy', text: 'Match each bright area to the anatomy on T1, such as a dark fracture line in the femoral neck.' },
          { title: '4. Read the special sequences', text: 'Gradient echo, contrast, arthrogram or angiography images, depending on the question.' },
          { title: '5. Put it with the patient', text: 'Correlate with the history, examination and tests to reach a short differential.' }
        ] },
        { t: 'pearl', text: 'Examples from the book: an undisplaced femoral neck fracture shows as a bright line on coronal STIR and a dark linear band on T1. In a compression fracture, STIR brightness means an acute or subacute fracture; a fracture with no bright signal is old (Khanna, Ch. 3, pp. 79 to 80).' }
      ],
      refs: ['khanna2010']
    },
    {
      id: 'spine',
      kind: 'concepts',
      title: 'Spine MRI: Disc, Modic, Stenosis',
      quick: [
        { t: 'p', text: 'Start with the sagittal view for alignment, marrow signal and overall severity, then read level by level on the axial images (Morrison, Ch. 4, p. 88). Always match the finding to the symptoms; a degenerative finding does not always explain the pain.' },
        { t: 'table', caption: 'Disc terms (Morrison, Ch. 4, pp. 88 to 90)', head: ['Term', 'Meaning'], rows: [
          ['Normal disc', 'Nucleus is bright on T2 and dark on T1; annulus is dark on both; disc does not pass the vertebral margins'],
          ['Diffuse bulge', 'Disc extends beyond the margins all round (more than 180 degrees)'],
          ['Broad bulge', 'Over 90 to 180 degrees'],
          ['Protrusion', 'Focal (under 25% of circumference, under 90 degrees); the base is wider side to side than the disc material is deep front to back'],
          ['Extrusion', 'Narrow base, side to side less than front to back; may be displaced or migrated'],
          ['Sequestration', 'A detached fragment; it may look bright on T2 and enhance, so do not mistake it for a mass'],
          ['Annular fissure', 'Bright line in the annulus on T2; the usual precursor of a herniation'],
          ['Disc-osteophyte complex', 'Commoner in the neck; a dark line beyond the vertebral margin is cortex, so some of the bulge is bone']
        ] },
        { t: 'p', text: 'Always report where a protrusion or extrusion lies: central, paracentral, subarticular or foraminal, and for extrusion or sequestration the direction it has migrated (Morrison, Ch. 4, p. 90).' },
        { t: 'table', caption: 'Modic endplate change (Morrison, Ch. 4, p. 90)', head: ['Type', 'T1', 'T2', 'Meaning'], rows: [
          ['1', 'Normal or low', 'High', 'Inflammatory'],
          ['2', 'High', 'High', 'Fatty marrow conversion'],
          ['3', 'Low', 'Low', 'Sclerosis']
        ] },
        { t: 'table', caption: 'Central canal stenosis, as described (Morrison, Ch. 4, pp. 93 to 95)', head: ['Grade', 'Description'], rows: [
          ['Normal', 'Smooth oval canal. A flat or triangular canal suggests stenosis'],
          ['Mild', 'AP canal under about 10 mm, or slight effacement around the cord'],
          ['Moderate', 'Cord AP under about 7 mm with effaced spaces and slight cord deformity'],
          ['Severe', 'AP under about 5 mm, or abnormal cord signal or thinning (myelomalacia) from ischaemia']
        ] },
        { t: 'warning', text: 'The chapter states there is no universally agreed grading for stenosis. Use these cut-offs as a rough guide and follow the radiologist’s report for planning.' }
      ],
      refs: ['morrison2020']
    },
    {
      id: 'infection-trauma',
      kind: 'investigations',
      title: 'Spine Infection and Spinal Cord Injury',
      quick: [
        { t: 'table', caption: 'Pyogenic spondylodiscitis on MRI (Morrison, Ch. 5, pp. 107 to 112)', head: ['Finding', 'Detail'], rows: [
          ['When X-ray misses it', 'Plain films can be normal for the first two weeks; the earliest film sign is disc height loss at about 7 days, then endplate erosion'],
          ['Marrow', 'Bright on T2 and STIR and confluent dark on T1 in two adjacent vertebrae. In the study quoted, 50% or more of the body was involved in 89% of cases, which helps separate it from degenerative Modic change, usually limited to the bone next to the endplate'],
          ['Disc', 'Bright on T2; dark on T1; enhances after contrast; loss of the intranuclear cleft is described but can be absent early'],
          ['Best contrast clue', 'Post-contrast images show paraspinal inflammation and psoas or epidural abscess: bright centre on T2 with a ring of enhancement'],
          ['Cultures', 'Take blood cultures; they are positive in 50 to 70% and match biopsy in 70 to 80%, which can avoid biopsy in straightforward cases'],
          ['Usual organism', 'Staphylococcus aureus in 40 to 70%']
        ] },
        { t: 'table', caption: 'Cord injury on MRI (Morrison, Ch. 3)', head: ['Finding', 'Appearance', 'Meaning'], rows: [
          ['Cord oedema', 'Bright, swollen cord on T2; length scales with the initial deficit', 'Oedema alone has a better outlook than oedema with haemorrhage'],
          ['Haemorrhage', 'Dark on T2 and gradient echo within oedema, in the central grey matter at the impact level', 'Larger than about 4 mm on sagittal images signals neurological injury, particularly in the neck; under 4 mm suggests a good outlook'],
          ['Compression', 'Bone, disc or fluid pressing on the cord', 'Linked to haemorrhage and poor recovery; may favour early decompression in incomplete injuries']
        ] },
        { t: 'pearl', text: 'An older patient with a narrow, spondylotic neck can develop a central cord syndrome after a trivial hyperextension injury (Morrison, Ch. 3). Examine, and look for canal narrowing on the MRI.' }
      ],
      refs: ['morrison2020']
    },
    {
      id: 'practice',
      kind: 'detail',
      title: 'Test Yourself',
      detailed: [
        { t: 'quiz', items: [
          {
            q: 'On a sagittal spine MRI the CSF is bright. What type of image is it?',
            options: ['T1-weighted', 'T2-weighted', 'A bone window CT', 'Cannot tell'],
            answer: 1,
            explain: 'Bright fluid means a T2-type image; dark fluid means T1 (Khanna, Ch. 3).'
          },
          {
            q: 'Which sequence shows bone marrow oedema best?',
            options: ['T1', 'Gradient echo', 'STIR or fat-suppressed T2', 'Proton density'],
            answer: 2,
            explain: 'Fat suppression removes the bright fat signal, so oedema stands out (Khanna, Ch. 1 and 3).'
          },
          {
            q: 'A disc fragment has a narrow base and has moved up the canal. What is it called if it is still attached, and if it has separated?',
            options: ['Bulge; protrusion', 'Extrusion; sequestration', 'Protrusion; annular fissure', 'Extrusion; Modic change'],
            answer: 1,
            explain: 'A narrow-based migrating herniation is an extrusion; once detached it is a sequestration (Morrison, Ch. 4).'
          },
          {
            q: 'Which finding best separates spondylodiscitis from Modic change?',
            options: ['Disc height loss', 'Marrow signal involving half or more of the vertebra, with abscess on contrast images', 'Endplate sclerosis', 'Facet arthritis'],
            answer: 1,
            explain: 'Degenerative Modic change usually stays near the endplate; infection spreads through the body and may form abscesses (Morrison, Ch. 5).'
          }
        ] }
      ]
    },
    {
      id: 'mistakes',
      kind: 'mistakes',
      title: 'Common Mistakes',
      quick: [
        { t: 'mistakes', items: [
          'Reading only one sequence or one plane.',
          'Not checking which sequence you are looking at before deciding what is bright or dark.',
          'Calling a bright post-contrast image a T2.',
          'Assuming a normal early X-ray rules out infection.',
          'Treating a Modic or disc finding as the cause of pain without matching it to the symptoms.',
          'Sending an unstable trauma patient to MRI with monitors or devices that are not MRI-safe.'
        ] }
      ]
    },
    {
      id: 'takeaways',
      kind: 'takeaways',
      title: 'Key Takeaways',
      quick: [
        { t: 'list', items: [
          'Know the sequence first: bright fluid is T2.',
          'STIR or fat-suppressed T2 finds oedema; T1 shows the anatomy.',
          'Read all sequences and planes, then match to the patient.',
          'Disc: bulge, protrusion, extrusion, sequestration, and say where.',
          'Spondylodiscitis: marrow and disc bright on T2, dark on T1; contrast shows abscess.',
          'Cord haemorrhage on MRI means a worse outlook than oedema alone.'
        ] }
      ]
    }
  ]
};
