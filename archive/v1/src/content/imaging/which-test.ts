import type { Topic } from '../types';
import { DRAFT } from '../review';

export const whichTest: Topic = {
  id: 'which-imaging-test',
  dept: 'imaging',
  title: 'Which Imaging Test When',
  summary: 'X-ray, CT, ultrasound, MRI or bone scan: what each does best, the situations where a normal X-ray is not enough, and the stress views worth knowing.',
  aliases: ['X-ray vs CT', 'when to order MRI', 'occult scaphoid fracture', 'stress view', 'ultrasound musculoskeletal', 'bone scan', 'dual energy CT gout', 'imaging choice', 'metal artefact'],
  tags: ['imaging', 'decision', 'X-ray', 'CT', 'MRI', 'ultrasound'],
  order: 0,
  review: {
    ...DRAFT,
    checkpoints: [
      'Paraphrased from Grainger and Allison’s Diagnostic Radiology: A Textbook of Medical Imaging, Section C The Musculoskeletal System, Ch. 38 Current Status of Imaging of the Musculoskeletal System (Kapoor G), printed pp. 969 to 975. The edition was not stated in the supplied extract.',
      'This is a general guide, not a protocol. Follow your hospital’s imaging pathway and the radiologist’s advice.'
    ]
  },
  references: ['grainger-msk'],
  related: ['mri-reading-spine', 'radiograph-measurements', 'closed-fracture-assessment'],
  sections: [
    {
      id: 'table',
      kind: 'concepts',
      title: 'Pick the Test',
      quick: [
        { t: 'table', head: ['Test', 'Best for', 'Weak at'], rows: [
          ['X-ray', 'First test for fractures, arthritis and bone tumours. Avulsion flakes of ligaments. Soft-tissue calcification. Joint effusion on elbow, knee and ankle laterals', 'Superimposition; misses early bone loss (needs about 50% loss); normal film does not exclude metastases'],
          ['CT', 'Staging complex fractures, complex joints, implant follow-up, image-guided biopsy', 'Soft tissue; metal artefact'],
          ['Ultrasound', 'Superficial soft tissue, dynamic movement, soft-tissue lumps, guided injection. Diagnostic bursa injection tells you if impingement is the cause', 'Bone and deep structures; anisotropy can look like a tendon tear'],
          ['MRI', 'Marrow, menisci, ligaments, tendons, cartilage, whole-body staging (myeloma)', 'Slow; movement and metal artefact; avulsions and calcification can be missed'],
          ['Bone scan', 'Whole-body view of bone turnover; a normal scan has a high negative predictive value', 'Non-specific for a single focus']
        ] }
      ],
      refs: ['grainger-msk']
    },
    {
      id: 'practical',
      kind: 'management',
      title: 'Situations to Remember',
      quick: [
        { t: 'checklist', id: 'cl-imaging', title: 'Quick rules from the chapter', items: [
          'Always two views at 90 degrees to each other. Clavicle cannot have two perpendicular views; scaphoid needs 4 to 6',
          'Normal scaphoid films with suspicion: early limited MRI is the better route than repeated films',
          'Low back pain or radiculopathy: plain films add little. Their main use is osteoporotic vertebral fracture',
          'Spine film dose is about 1.5 mSv (6 months of background); an extremity film is about 0.001 mSv',
          'Weight-bearing views for knee joint space and valgus or varus; weight-bearing foot views for planovalgus or cavovarus angles',
          'Hot, red, painful shoulder: check the film for calcium in the subdeltoid bursa (crystal bursitis) before assuming sepsis',
          'Crystal arthropathy with a dry aspirate and normal serum urate: dual-energy CT can show urate',
          'Metal implant on MRI: ask the radiologist for metal-artefact reduction; STIR is a safe rescue sequence if fat suppression fails'
        ] },
        { t: 'table', caption: 'Stress views', head: ['Question', 'View'], rows: [
          ['Atlantoaxial or cervical instability', 'Flexion and extension films'],
          ['Scapholunate ligament', 'Clenched-fist view'],
          ['Unstable acromioclavicular joint', 'Weighted view (patient holds a weight)']
        ] }
      ],
      refs: ['grainger-msk']
    },
    {
      id: 'practice',
      kind: 'detail',
      title: 'Test Yourself',
      detailed: [
        { t: 'quiz', items: [
          { q: 'A fall on the outstretched hand: snuffbox tenderness, normal scaphoid series. Best next step per the chapter?', options: ['Discharge', 'Early limited MRI of the wrist (or per your pathway), with a splint meanwhile', 'Repeat the same films daily', 'CT of the chest'], answer: 1, explain: 'Scaphoid fractures are often missed and early limited MRI is the better strategy than waiting for a repeat film.' },
          { q: 'A patient with low back pain and no red flags asks for a lumbar X-ray. What is the chapter’s view?', options: ['Always order it', 'Little yield for the source of back pain or radiculopathy; main indication is osteoporotic vertebral fracture', 'Only a CT will do', 'A bone scan first'], answer: 1, explain: 'The dose is about 1.5 mSv and the diagnostic yield is low.' },
          { q: 'On an elbow lateral X-ray, what soft-tissue sign points to a joint effusion?', options: ['Displaced anterior and posterior fat pads', 'Loss of trabecular pattern', 'Periosteal reaction', 'Joint space widening only'], answer: 0, explain: 'Effusions and tendons can be seen on elbow, knee and ankle laterals because they contrast with the surrounding fat; the book shows fat pads displaced by pannus.' },
          { q: 'Which stress view tests the scapholunate ligament?', options: ['Clenched-fist view', 'Weighted AC view', 'Flexion-extension lateral', 'Frog lateral'], answer: 0, explain: 'The clenched-fist view widens the scapholunate gap when the ligament is torn.' }
        ] }
      ]
    }
  ]
};
