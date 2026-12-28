import type { Classification } from './classifications';
import { MCRAE_FIG, RG10_FIG, APLEY_FIG } from './courtesy';

/**
 * Spine classifications added Dec 2026. Every grade was read in an opened textbook (named in `check`);
 * every figure is cropped from it with a "Courtesy:" line. Frankel, Nurick, Pfirrmann and Lenke are not
 * here because no supplied book prints their grades in words.
 */
export const SPINE_CLASSIFICATIONS: Classification[] = [
  {
    id: 'aospine-tl', title: 'AOSpine thoracolumbar injury classification', sub: 'Type A, B or C, plus a neurology grade and two modifiers', joint: 'trauma', group: 'Spine',
    use: 'Describe the fracture type, then the neurology (N), then any modifier (M). Write extra type A fractures after a B or C, for example “T12–L1 B2; L1 A3”.',
    hook: 'A squashed, B pulled apart (the posterior tension band fails), C shifted. Each letter is less stable than the one before.',
    figures: [{ src: 'figures/cls-t-aospine-tl.webp', caption: 'Revised AOSpine thoracolumbar classification: A0 to A4, B1 to B3 and C.', credit: RG10_FIG(49, 'Kitto A, Edwards O, Tannoury C', '49-17') }],
    grades: [
      { grade: 'A0', features: 'Minor, non-structural fracture, such as a spinous or transverse process fracture.' },
      { grade: 'A1', features: 'Wedge compression or impaction of one endplate. The back wall (posterior cortex) is not involved.' },
      { grade: 'A2', features: 'Split: both endplates, back wall not involved.' },
      { grade: 'A3', features: 'Incomplete burst: one endplate and the back wall (posterior cortex).' },
      { grade: 'A4', features: 'Complete burst: both endplates and the back wall.' },
      { grade: 'B1', features: 'Chance fracture: one vertebra fails completely through the bone, from the back forwards through the transverse processes, pedicles and body.' },
      { grade: 'B2', features: 'Posterior tension band failure (ligament, with or without bone), at the level of the disc, often with a type A fracture of the lower vertebra.' },
      { grade: 'B3', features: 'Hyperextension: the anterior tension band fails. Most often in an ankylosed spine (for example ankylosing spondylitis).' },
      { grade: 'C', features: 'Displacement or dislocation (translation). The most unstable: all three columns fail. Usually high energy, and can come with vascular injury.' },
      { grade: 'N0', features: 'Neurologically intact.' },
      { grade: 'N1', features: 'Transient deficit that has gone.' },
      { grade: 'N2', features: 'Radicular symptoms (nerve root).' },
      { grade: 'N3', features: 'Cauda equina injury or incomplete cord injury.' },
      { grade: 'N4', features: 'Complete spinal cord injury.' },
      { grade: 'NX', features: 'Neurology cannot be tested (sedated or head injury).' },
      { grade: '+', features: 'Continued cord compression (added to the N grade).' },
      { grade: 'M1', features: 'Case modifier: state of the posterior tension band is not known.' },
      { grade: 'M2', features: 'Case modifier: a patient factor that may change treatment, for example ankylosis, osteoporosis or rheumatoid disease.' }
    ],
    refs: ['rg10-ch49'], topic: 'trauma-spine-thoracolumbar-guide',
    check: ['Types A0 to A4, B1 to B3 and C, the neurology grades N0 to N4 and NX, the plus sign and the modifiers M1 and M2 read in Rockwood 10e, chapter 49, text and Table 49-2. Figure 49-17 shows the types. Rockwood: neurological deficit and instability are the two main surgical indications.']
  },
  {
    id: 'aospine-subaxial', title: 'AOSpine subaxial cervical injury classification', sub: 'Type A, B or C for C3 to C7, plus neurology and modifiers', joint: 'trauma', group: 'Spine',
    use: 'Classify morphology first. A facet injury can be type A, B or C depending on what goes with it. Grade the neurology as in SLIC.',
    hook: 'Same letters as the thoracolumbar system: A compression, B tension band fails, C misalignment.',
    grades: [
      { grade: 'A', features: 'Compression fracture, posterior tension band intact.' },
      { grade: 'B', features: 'Anterior or posterior tension band fails, but there is no misalignment.' },
      { grade: 'C', features: 'Misalignment (displacement between vertebrae).' },
      { grade: 'Modifiers', features: 'Posterior ligament complex disruption, disc herniation, arterial injury, osteoporosis and spinal ankylosis.' }
    ],
    refs: ['rg10-ch48', 'apley10-ch28'], topic: 'trauma-spine-cervical-guide',
    check: ['Types and the list of modifiers read in Rockwood 10e, chapter 48 (AOSpine Subaxial Cervical Spine Injury Classification System). The sub-types (A0 to A4, facet F1 to F4) and the neurology grades are not printed in any opened book, so they are not listed. For a score that guides surgery use the SLIC tool.']
  },
  {
    id: 'denis-three-column', title: 'Denis three-column spine', sub: 'Anterior, middle and posterior column', joint: 'trauma', group: 'Spine',
    use: 'A way of describing which part of the spine is broken. It is widely quoted, but do not use it alone to call a burst fracture unstable.',
    hook: 'Middle column = back half of the body and disc, plus the posterior longitudinal ligament.',
    figures: [{ src: 'figures/cls-t-denis.webp', caption: 'The ligaments of the spine, and the three columns shaded.', credit: MCRAE_FIG(14, 'Spine', '14.2', '295') }],
    grades: [
      { grade: 'Anterior', features: 'Anterior longitudinal ligament and the front half of the vertebral body and disc.' },
      { grade: 'Middle', features: 'Back half of the vertebral body and disc, and the posterior longitudinal ligament.' },
      { grade: 'Posterior', features: 'The posterior elements: pedicles, laminae, facets and the posterior ligamentous complex (ligamentum flavum, facet capsule, supraspinous and interspinous ligaments).' },
      { grade: 'Two-column burst', features: 'Strictly, a complete burst (middle and anterior columns) is called unstable. McRae: the assumptions behind this are no longer considered robust, and many two-column burst fractures are mechanically stable and do well without surgery.' }
    ],
    refs: ['mcrae4-ch14', 'apley10-ch28'],
    check: ['Columns and figure read in McRae 4e, chapter 14, p. 295 (Fig. 14.2) and the unstable-burst caution on p. 316. Apley 10e, chapter 28 (Fig. 28.1) says Denis (1983) became the most widely used system, and that the AO system has since replaced it.']
  },
  {
    id: 'incomplete-cord-syndromes', title: 'Incomplete spinal cord syndromes', sub: 'Brown-Séquard, anterior and central cord', joint: 'trauma', group: 'Spine',
    use: 'Used after the AIS grade, when the injury is incomplete, to say which pattern of cord injury it is and what recovery to expect.',
    hook: 'Central: arms worse than legs. Brown-Séquard: one side. Anterior: motor and pain lost, touch kept.',
    grades: [
      { grade: 'Brown-Séquard', features: 'Injury to one half of the cord. Loss of movement and position sense on the same side, loss of pain and temperature on the opposite side, with some reduction of light touch.', plan: 'Prognosis is relatively good: about 90% regain bowel and bladder function and walk independently.' },
      { grade: 'Anterior cord', features: 'Light touch and position sense kept (dorsal columns); movement, pain and temperature lost.', plan: 'Prognosis is more guarded. Recovery is possible only if the deficit resolves within a short time (about 24 hours).' },
      { grade: 'Central cord', features: 'The most common incomplete injury, often an extension injury in a spine with existing degenerative change. Arms are more affected than legs: flaccid arm paralysis with stiff, weak or spared legs.', plan: 'Fair prognosis: 50 to 60% regain leg function, but hand function is often poor because the cell bodies in the grey matter are damaged.' }
    ],
    refs: ['mcrae4-ch14'],
    check: ['Descriptions and recovery figures read in McRae 4e, chapter 14, pp. 319–320. Posterior cord syndrome is not described in the opened text.']
  },
  {
    id: 'modic', title: 'Modic changes', sub: 'Vertebral endplate signal on MRI: types 1, 2 and 3', joint: 'trauma', group: 'Spine',
    use: 'Describes the bone marrow and endplate next to a degenerated lumbar disc on sagittal T1 and T2. Read the type from the two signals.',
    hook: 'Type 1 wet (inflamed), type 2 fat, type 3 stone (sclerosis).',
    figures: [{ src: 'figures/cls-t-modic.webp', caption: 'Modic types on T1 and T2 sagittal MRI: type 1 (a, b), type 2 (c, d), type 3 (e, f).', credit: APLEY_FIG('18.31', '514') }],
    grades: [
      { grade: '1', features: 'T1 low signal, T2 high signal. Oedema and fibrovascular ingrowth, an active, inflamed endplate.', plan: 'Matches discogenic back pain best. Can also look like infection or metastasis, so correlate with the whole picture.' },
      { grade: '2', features: 'T1 high signal, T2 isointense or mildly high. Fatty change: red marrow replaced by yellow marrow (chronic).' },
      { grade: '3', features: 'T1 low signal, T2 low signal. Sclerosis (dense bone) of the endplate, seen as sclerosis on X-ray.' }
    ],
    refs: ['apley10-ch18', 'eo-ch86-lbp', 'mri-ortho-ch11-spine'],
    check: ['Signals for each type read in Essential Orthopedics, chapter 86, Table 5 (p. 1362); meaning of each type in the MRI for Orthopaedic Surgeons chapter on the lumbar and thoracic spine and in Apley 10e, chapter 18 (Fig. 18.31). Apley: Modic changes are found in 46% of patients with non-specific low back pain and in 6% of people with no symptoms, and have low sensitivity as a diagnostic marker. Some groups link type 1 to low-grade infection, which remains disputed.']
  }
];
