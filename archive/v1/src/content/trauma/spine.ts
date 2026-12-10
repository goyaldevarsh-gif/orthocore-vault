import { fractureTopic } from './factory';

export const thoracolumbarFracture = fractureTopic({
  id: 'thoracolumbar-spine-fracture',
  title: 'Thoracolumbar Spine Fractures',
  summary: 'Stability is decided by the three columns, the posterior ligamentous complex and the neurology (TLICS): most compression fractures are braced or managed with analgesia and early mobilisation; unstable and neurologically threatening injuries need urgent spinal surgical review.',
  aliases: ['burst fracture', 'compression fracture', 'chance fracture', 'seat belt injury', 'fracture dislocation spine', 'TLICS', 'AOSpine', 'Denis', 'posterior ligamentous complex', 'TLSO', 'vertebral fracture', 'spinal stability', 'conus'],
  region: 'Spine', order: 1, chapter: 'Ch. 10 Thoracic and Lumbar Spine Fractures and Dislocations',
  related: ['spinal-injury'],
  glance: [
    'Most occur at the thoracolumbar junction (T11 to L2). Mechanism: axial compression, flexion, flexion-distraction (seat belt, Chance), or fracture-dislocation by shear and rotation.',
    'Stability: Denis three columns (anterior, middle, posterior). Injury through the middle column or any two columns is usually unstable.',
    'Think about associated injuries (heel, other spinal levels, abdominal injury with seat belt fractures).'
  ],
  assess: [
    'Follow the spinal injury pathway: log roll, protect the spine, ABCDE. Full neurological exam (motor, sensory, anal tone, bulbocavernosus, perianal sensation) and record the level; repeat serially.',
    'X-ray AP and lateral of the whole thoracolumbar spine; CT for bony anatomy and canal; MRI for the posterior ligamentous complex (PLC) and cord/disc injury.',
    'Look for burst features: loss of anterior vertebral height, kyphosis, widened interpedicular distance, retropulsion into the canal.'
  ],
  classify: { name: 'AOSpine / TLICS / Denis', key: 'AOSpine: A (compression), B (tension band failure), C (displacement) with neurological and modifier grades. TLICS adds points for morphology, PLC integrity and neurology (see classifications hub).' },
  manage: {
    head: ['Situation', 'Usual treatment'],
    rows: [
      ['Stable compression (A1/A2), no neurological deficit', 'Analgesia, early mobilisation, brace for comfort in selected cases; osteoporotic fractures: bone health and consider vertebral augmentation for refractory pain (specialist).'],
      ['Burst fracture, neurologically intact, stable', 'Brace or surgery by consultant decision. Instability markers cited: over 50% canal compromise, kyphosis over 15 to 25 degrees, over 40% loss of anterior body height.'],
      ['TLICS total 3 or less', 'Non-operative.'],
      ['TLICS 4', 'Either treatment (surgeon decision).'],
      ['TLICS 5 or more, PLC disruption, flexion-distraction (B type) or fracture-dislocation (C type), or neurological deficit', 'Spinal surgery referral: decompression and stabilisation; urgent for progressive deficit.'],
      ['Neurological deficit', 'Call spinal on-call urgently; follow the spinal cord injury pathway, MAP targets as per local protocol.']
    ]
  },
  aftercare: [
    'Skin and bladder care, VTE prophylaxis, early rehabilitation in all spinal injuries.',
    'Follow-up X-rays for progressive kyphosis; repeat neurological exam.'
  ],
  complications: [
    'Progressive kyphosis and chronic pain; late neurological loss; implant failure.',
    'Pressure sores, UTI, VTE, respiratory complications in patients with deficit.'
  ],
  pitfalls: [
    'Missing a flexion-distraction injury ("seat belt") with abdominal organ injury.',
    'Stopping at one level: scan the whole spine (non-contiguous fractures).',
    'Missing early neurological deterioration because exams were not repeated.'
  ],
  quiz: [
    { q: 'A restrained driver has a Chance-type fracture at L2 with PLC disruption but intact neurology. What should you also look for?', options: ['Associated intra-abdominal injury', 'Wrist fracture', 'Clavicle fracture', 'Nothing'], answer: 0, explain: 'Seat-belt flexion-distraction injuries are associated with bowel and mesenteric injury.' },
    { q: 'Which injury pattern is usually unstable?', options: ['Single anterior wedge compression fracture with intact posterior elements', 'Burst fracture with PLC disruption or translation', 'Transverse process fracture', 'Spinous process fracture'], answer: 1, explain: 'Middle column involvement plus PLC injury or translation is unstable.' },
    { q: 'A patient with an L1 burst fracture develops new bilateral leg weakness. What now?', options: ['Wait for outpatient review', 'Urgent spinal surgical referral and imaging', 'Brace only', 'Physiotherapy'], answer: 1, explain: 'Progressive neurological deficit is an emergency.' }
  ]
});

export const cervicalSpineFracture = fractureTopic({
  id: 'cervical-spine-fracture',
  title: 'Cervical Spine Fractures & Dislocations',
  summary: 'Keep the spine protected, clear it with an accepted rule, recognise the key upper cervical injuries (odontoid, Jefferson, hangman) and bilateral facet dislocation, and call spinal early.',
  aliases: ['neck fracture', 'odontoid', 'dens fracture', 'Jefferson fracture', 'hangman', 'facet dislocation', 'C-spine', 'cervical collar', 'subaxial', 'SLIC', 'Anderson D\'Alonzo', 'atlas', 'axis', 'halo'],
  region: 'Spine', order: 2, chapter: 'Ch. 8 Cervical Spine Injuries',
  related: ['spinal-injury'],
  glance: [
    'High-energy mechanisms (road traffic accidents, falls, diving); older adults with minor falls can break the odontoid.',
    'Up to a fifth of cervical injuries are missed or delayed: consider the whole spine and use CT in polytrauma.',
    'Bilateral facet dislocation is highly unstable with a high risk of cord injury.'
  ],
  assess: [
    'Immobilise the cervical spine (collar, blocks, log roll) until cleared by an accepted rule (clinical decision rule or CT) and neurological exam. Document motor and sensory levels, rectal tone, priapism.',
    'Imaging: CT of the cervical spine in significant trauma; MRI for ligament injury and cord compression; flexion-extension films only in an awake co-operative patient with concern for ligament injury and no abnormality on CT/MRI per local protocol.',
    'Examine for neurogenic shock (hypotension with bradycardia) and the chest.'
  ],
  classify: { name: 'Region and mechanism (Anderson-D\'Alonzo, SLIC in hub)', key: 'Upper cervical: C1 (Jefferson), odontoid (types I to III), hangman (C2 pars), occipitocervical dissociation. Subaxial: compression, burst, flexion-distraction (facet dislocation), extension injuries; SLIC grades morphology, discoligamentous complex and neurology.' },
  manage: {
    head: ['Situation', 'Usual treatment'],
    rows: [
      ['Suspected injury in the field or ED', 'Collar plus lateral supports or equivalent, log roll, cord injury pathway and spinal surgical on-call early.'],
      ['Odontoid type II (waist) in the elderly', 'Collar versus surgery by consultant decision (high nonunion); type III heals in a collar or halo; type I rare.'],
      ['Jefferson fracture (C1 burst)', 'Stable (transverse ligament intact): collar. Unstable with transverse ligament rupture (combined lateral mass spread over 7 mm): halo or surgical stabilisation.'],
      ['Hangman fracture', 'Most undisplaced types: collar; displaced or angulated types: halo or surgery.'],
      ['Unilateral or bilateral facet dislocation', 'Urgent spinal review; traction reduction in an awake patient or open reduction; MRI before reduction if feasible; fixation after reduction.'],
      ['Burst fracture or ligamentous instability', 'Surgical stabilisation; neurological deficit requires urgent decompression decision.']
    ]
  },
  aftercare: [
    'Collar or halo as per spinal team; skin care, VTE prophylaxis, airway and respiratory care in cord injury.',
    'Repeated neurological exams.'
  ],
  complications: [
    'Neurological injury, respiratory failure in high lesions, vertebral artery injury, nonunion (odontoid), chronic neck pain, pressure sores.'
  ],
  pitfalls: [
    'Removing the collar based on an adequate view of only part of the spine.',
    'Missing neurogenic shock treated as hypovolaemia.',
    'Reducing a facet dislocation without a neurological baseline.'
  ],
  quiz: [
    { q: 'An elderly man falls from standing, has neck pain and a type II odontoid fracture on CT. What is the key concern?', options: ['High nonunion risk with collar treatment', 'Always unstable needing halo', 'Always heals in a collar', 'No treatment needed'], answer: 0, explain: 'Type II odontoid fractures have the highest nonunion risk; decide with the spinal team.' },
    { q: 'A trauma patient is hypotensive with a heart rate of 50 and warm limbs after a high cervical injury. What is likely?', options: ['Hypovolaemic shock', 'Neurogenic shock', 'Septic shock', 'Cardiac tamponade only'], answer: 1, explain: 'Hypotension with bradycardia suggests loss of sympathetic tone.' }
  ]
});
