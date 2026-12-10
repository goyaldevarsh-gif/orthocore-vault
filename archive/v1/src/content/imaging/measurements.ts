import type { Topic } from '../types';
import { DRAFT } from '../review';

export const imagingMeasurements: Topic = {
  id: 'radiograph-measurements',
  dept: 'imaging',
  title: 'X-ray Measurements: Angles, Indices and Normal Values',
  summary: 'Cobb angle, centre-edge angle, femoral neck-shaft angle, patellar height indices, limb alignment (LDFA, MPTA, MAD), Bohler’s angle and glenoid defect size, with how each is drawn and the cut-offs.',
  aliases: ['Cobb angle', 'kyphosis', 'lordosis', 'centre edge angle', 'Wiberg', 'CE angle', 'neck shaft angle', 'coxa vara', 'coxa valga', 'Insall-Salvati', 'Caton-Deschamps', 'patella alta', 'patella baja', 'TT-TG', 'LDFA', 'MPTA', 'mechanical axis deviation', 'Bohler angle', 'Gissane', 'glenoid bone loss', 'measurements'],
  tags: ['imaging', 'measurements', 'angles', 'X-ray'],
  order: 2,
  review: {
    ...DRAFT,
    checkpoints: [
      'Paraphrased from Cassar-Pullicino VN, Davies AM (eds), Measurements in Musculoskeletal Radiology, Springer, 2020 (Medical Radiology series). Page numbers are the printed numbers from that book, to within a page.',
      'Normal ranges depend on population, age and radiographic technique; the book itself stresses this. Use them as screening cut-offs, not as a diagnosis on their own.',
      'Where the book names a measurement but its numbers were not read cleanly, the row is left out rather than guessed.'
    ]
  },
  references: ['cassar2020'],
  related: ['mri-reading-spine', 'spine-examination', 'hip-examination', 'knee-examination', 'shoulder-examination'],
  sections: [
    {
      id: 'how',
      kind: 'overview',
      title: 'How to Use a Measurement',
      quick: [
        { t: 'list', items: [
          'Measure only on a technically adequate film: correct view, rotation, and weight-bearing where the measurement needs it.',
          'Compare with the other side whenever you can.',
          'Every value here has a range of normal and an error. A reading close to a cut-off should be rechecked, ideally by a second person.',
          'Write the value in the notes with the date and the view, so a later film can be compared.'
        ] }
      ],
      refs: ['cassar2020']
    },
    {
      id: 'table',
      kind: 'concepts',
      title: 'Quick Reference',
      quick: [
        { t: 'table', caption: 'Values from the book (adult unless stated)', head: ['Measurement', 'Where', 'Normal', 'Abnormal'], rows: [
          ['Cobb angle, thoracic kyphosis', 'Spine, lateral standing', 'About 20 to 40 degrees quoted, rising with age and larger in women (other series give a wider range of 7 to 65, mean 41)', 'Shown as an increase from the usual range for the person'],
          ['Lumbar lordosis (Cobb, L1 to L5)', 'Spine, lateral standing', '30 to 80 degrees may be regarded as normal (other series 35 to 90, mean 61)', 'Depends on the whole sagittal balance'],
          ['Centre-edge (Wiberg) angle', 'Hip, AP pelvis', 'More than 25 degrees in adults; more than 20 in children aged 3 to 17', 'Under 20 in adults (under 15 in children): dysplasia. 20 to 25 adults, 15 to 20 children: borderline. 39 to 44: coxa profunda. Over 44: protrusio'],
          ['Femoral neck-shaft angle', 'Hip, AP, hips in neutral', '125 to 135 degrees in adults (mean 128); about 145 at age 3', 'Under 125: coxa vara. Over 135: coxa valga'],
          ['Insall-Salvati ratio', 'Knee, lateral in semiflexion', '1.02 plus or minus 0.13', 'Over 1.2: patella alta. Under 0.8: patella baja'],
          ['Caton-Deschamps index', 'Knee, lateral', '0.6 to 1.3', 'Over 1.2: alta. Under 0.6: baja'],
          ['Grelsamer-Meadows index', 'Knee, lateral', 'Under 2', 'Over 2: alta'],
          ['TT-TG distance', 'Knee, axial MRI', 'Upper limit 1.7 to 1.8 cm', 'Larger values: lateralised tibial tubercle'],
          ['LDFA and MPTA', 'Full-length standing leg', '85 to 90 degrees each', 'Outside this range points to where the deformity is (femur or tibia)'],
          ['Mechanical axis deviation', 'Full-length standing leg', 'Axis passes through or just medial to the knee centre', 'More than 1 cm from the knee centre: deformity of the proximal tibia or femur'],
          ['Bohler’s angle', 'Calcaneus, lateral', 'Mean about 32 degrees (range about 21 to 47 in the book’s series)', 'Under 20 degrees: usually a compression fracture of the superior calcaneus and posterior facet']
        ] }
      ],
      refs: ['cassar2020']
    },
    {
      id: 'draw',
      kind: 'detail',
      title: 'How Each Is Drawn',
      quick: [
        { t: 'list', items: [
          'Cobb angle: draw a line along the endplate of the most tilted vertebra at each end of the curve, then erect perpendiculars to each; the angle where they meet is the Cobb angle. For kyphosis the book uses T4 to T9 for a local view, or T5 to T12 in common practice; for lordosis, L1 to L5. The same method is used for scoliosis.',
          'Centre-edge angle: a vertical line through the centre of the femoral head (perpendicular to the line joining both head centres) and a line from the head centre to the most lateral edge of the sourcil (the dense weight-bearing roof). If the sourcil edge and the acetabular rim do not coincide, use the sourcil edge, which avoids over-estimating cover (the "refined" or Ogata angle). A 15 degree backward pelvic tilt lowers the angle by 2 to 4 degrees.',
          'Femoral neck-shaft angle: a line along the femoral neck through the head centre and a line along the shaft, on a neutral AP pelvis.',
          'Insall-Salvati: patellar ligament length (along its posterior border from inferior patellar pole to tibial tubercle) divided by the longest diagonal length of the patella. The Caton-Deschamps index instead divides the distance from the inferior edge of the articular surface to the front-top corner of the tibia by the length of the articular surface; the book notes Insall-Salvati can read falsely low when the lower patellar facet is non-articular.',
          'TT-TG: on two superimposed axial slices, draw a baseline along the back of the femoral condyles and perpendiculars through the tibial tubercle and the deepest point of the trochlear groove; measure the distance between them.',
          'Limb alignment: use a standing full-length film with the patellae facing forward (a rotated limb makes the numbers unreliable). The mechanical axis runs from the femoral head centre to the ankle centre. LDFA is the angle between the distal femoral joint line and the femoral mechanical axis (lateral side); MPTA is the angle between the proximal tibial joint line and the tibial mechanical axis (medial side). The femoral anatomical axis is about 6 degrees valgus to the mechanical axis.',
          'Bohler’s angle: between a line from the top of the tuberosity to the top of the posterior facet and a line from there to the top of the anterior process, on a lateral with both malleoli superimposed.'
        ] }
      ],
      refs: ['cassar2020']
    },
    {
      id: 'calcaneus',
      kind: 'concepts',
      title: 'Calcaneus: Bohler and Gissane',
      quick: [
        { t: 'p', text: 'Source: Ch. 15 (paediatric foot, pp. 627 to 628) and Ch. 16 (adult ankle and foot, section 16.5).' },
        { t: 'list', items: [
          'Bohler’s angle falling below 20 degrees suggests a compression fracture; it is also used to judge whether the angle has been restored after fixation. A low value after surgery suggests an incongruent subtalar joint and risk of subtalar arthritis.',
          'Gissane’s angle (the upward-facing angle between the posterior and middle facets) is said to be more specific for intra-articular displacement than Bohler’s angle, which can mislead when extra- and intra-articular fractures are combined.',
          'In children Bohler’s angle is about 30 degrees early, rising to about 40 at 6 years and about 35 by 15. Gissane’s angle was not reliable enough to be useful in children in the study cited.'
        ] }
      ],
      refs: ['cassar2020']
    },
    {
      id: 'glenoid',
      kind: 'concepts',
      title: 'Shoulder: Glenoid Version and Bone Loss',
      quick: [
        { t: 'p', text: 'Source: Ch. 8 (Shoulder), sections on glenoid version and critical size, pp. about 236 to 238. Needs CT (oblique sagittal en-face view for the defect).' },
        { t: 'list', items: [
          'Mid-glenoid version on CT: mean about minus 2 degrees (range minus 8 to 0). Superior mean minus 5, inferior minus 7. Scapular rotation can change the reading by up to 10.5 degrees for 20 degrees of rotation, so position the glenoid face perpendicular to the beam.',
          'After anterior dislocation a glenoid defect is common (8 to 90% of cases in the series quoted). A critical defect is about 20% of glenoid length (Yamamoto), or about 6 mm, which the book equates to roughly 19% of length, 25% of width and about 26% of the area of a glenoid of mean size (length 31.9 mm, width 24.0 mm).',
          'This is one threshold among several in the literature. For the glenoid-track concept see the shoulder topic.'
        ] }
      ],
      refs: ['cassar2020']
    },
    {
      id: 'takeaways',
      kind: 'takeaways',
      title: 'Key Takeaways',
      quick: [
        { t: 'list', items: [
          'Right view, right position, then measure: a rotated limb or tilted pelvis changes the number.',
          'Hip: CE angle under 20 degrees is dysplasia in an adult; 20 to 25 is borderline.',
          'Knee: Insall-Salvati over 1.2 is alta, under 0.8 is baja.',
          'Leg alignment needs a standing full-length film; MAD over 1 cm from the knee centre means a deformity.',
          'Bohler’s angle under 20 degrees suggests a calcaneal compression fracture.'
        ] }
      ]
    }
  ]
};
