import { fractureTopic } from './factory';

export const acScInjury = fractureTopic({
  id: 'ac-sc-joint-injury',
  title: 'AC and SC Joint Injuries',
  summary: 'Rockwood grades for the AC joint (most are managed with a sling), and the posterior SC dislocation that can threaten the mediastinum.',
  aliases: ['AC joint', 'acromioclavicular', 'shoulder separation', 'Rockwood', 'Zanca', 'coracoclavicular', 'sternoclavicular', 'SC dislocation', 'Hobbs view', 'serendipity view', 'posterior sternoclavicular'],
  region: 'Shoulder & arm', order: 4, chapter: 'Ch. 12 Acromioclavicular and Sternoclavicular Joint Injuries',
  related: ['clavicle-fracture'],
  glance: [
    'AC injuries follow a fall on the point of the shoulder (adducted arm). Grades I to VI by direction and size of the displacement and which ligaments tear.',
    'Normal coracoclavicular distance is about 1.1 to 1.3 cm. Over 25 to 100% wider than the other side suggests complete injury.',
    'SC dislocation is rarer. Posterior dislocation can compress the trachea, oesophagus and great vessels: treat as an emergency.'
  ],
  assess: [
    'Pain at the point of the shoulder, prominence of the distal clavicle (AC) or medial clavicle (SC). Check neurovascular status and, for SC, breathing, swallowing and venous congestion.',
    'X-ray AC: AP, scapular Y, axillary; Zanca view (10 to 15 degrees cephalic tilt). Stress views with weights are hard acutely.',
    'SC: chest X-ray (asymmetric clavicles) then serendipity view (40 degrees cephalic tilt at the manubrium: anterior = medial clavicle above the line; posterior = below). CT is the best test.'
  ],
  classify: { name: 'Rockwood (AC)', key: 'I sprain; II AC ligaments torn, CC intact; III both torn (clavicle above acromion); IV clavicle displaced posteriorly into the trapezius; V gross superior displacement with muscle detachment; VI clavicle inferior to the coracoid (rare). SC: anterior (commoner) versus posterior.' },
  manage: {
    head: ['Injury', 'Usual treatment'],
    rows: [
      ['AC type I', 'Rest, ice, sling 7 to 10 days; full activity when painless with full motion (about 2 weeks).'],
      ['AC type II', 'Sling 1 to 2 weeks, early gentle motion; no heavy activity for 6 weeks. More than half of types I and II can stay symptomatic.'],
      ['AC type III', 'Usually non-operative: sling, early motion and strengthening, accept the deformity (non-dominant arm, low demand). Consider surgery in young active patients and overhead labourers; avoid repair in contact athletes because of reinjury.'],
      ['AC types IV to VI', 'Usually surgical stabilisation and ligament reconstruction.'],
      ['SC anterior dislocation', 'Usually unstable: sling for comfort; closed reduction is controversial; accept the prominence.'],
      ['SC posterior dislocation', 'Urgent assessment for airway, vascular and oesophageal compromise; closed reduction under anaesthesia with a roll between the scapulae and thoracic surgery on standby; open reduction if it fails.']
    ]
  },
  aftercare: [
    'Sling for comfort, early elbow/wrist/hand motion, then shoulder range of motion and strengthening.',
    'Counsel about the cosmetic bump in type III injuries and about possible late AC arthritis.'
  ],
  complications: [
    'Persistent pain, AC arthritis, distal clavicle osteolysis (weight lifters), loss of reduction after surgery, implant problems.',
    'Posterior SC: airway or vascular compromise, brachial plexus compression.'
  ],
  pitfalls: [
    'Missing a posterior SC dislocation on a standard shoulder film.',
    'Operating on a type III in a contact athlete without discussing reinjury risk.'
  ],
  quiz: [
    { q: 'A rugby player falls on his shoulder; the clavicle sits above the acromion and the coracoclavicular distance is 100% larger than the other side. Rockwood type?', options: ['I', 'II', 'III', 'VI'], answer: 2, explain: 'Type III: both AC and coracoclavicular ligaments are torn.' },
    { q: 'A man is run over, has hoarseness and difficulty swallowing and a missing medial clavicle prominence. What is suspected?', options: ['Posterior sternoclavicular dislocation', 'Type I AC sprain', 'Scapula fracture', 'Frozen shoulder'], answer: 0, explain: 'Posterior displacement can compress the trachea, oesophagus and vessels: emergency.' }
  ]
});

export const scapulaFracture = fractureTopic({
  id: 'scapula-fracture',
  title: 'Scapula Fractures',
  summary: 'A marker of high-energy trauma: look for chest and other injuries first; most scapular fractures are managed with a sling and early motion.',
  aliases: ['scapula', 'glenoid fracture', 'Ideberg', 'scapular neck', 'acromion fracture', 'coracoid fracture', 'floating shoulder', 'os acromiale', 'glenoid rim'],
  region: 'Shoulder & arm', order: 5, chapter: 'Ch. 13 Scapula Fractures',
  glance: [
    '35 to 98% have associated injuries: ribs, clavicle, sternum, pneumothorax (11 to 55%), pulmonary contusion, spine, brachial plexus.',
    'Most fractures are extra-articular (body, neck) and heal with a sling and early range of motion.',
    'Do not mistake os acromiale (about 3%, bilateral in 60%, rounded and corticated) for an acromial fracture.'
  ],
  assess: [
    'Treat as polytrauma: ABCDE, chest X-ray, look for pneumothorax and haemothorax.',
    'Brachial plexus and axillary artery exam. Check the clavicle for a "floating shoulder".',
    'X-ray: true AP, scapular Y, axillary. Stryker notch view (45 degrees cephalic tilt) for the coracoid; CT with 3D for glenoid and neck fractures.'
  ],
  classify: { name: 'Zdravkovic-Damholt, Ideberg, acromion and coracoid types', key: 'Anatomical: body, apophyseal (acromion, coracoid), superolateral angle (neck, glenoid). Ideberg I to VI for glenoid fractures; acromion types I to III by subacromial space; coracoid type I proximal, type II distal to the CC ligaments.' },
  manage: {
    head: ['Situation', 'Usual treatment'],
    rows: [
      ['Most extra-articular, body fractures', 'Sling for comfort and early pendulum and range of motion.'],
      ['Intra-articular glenoid over 25% of the surface or subluxation, over 5 mm step-off', 'ORIF (anterior or posterior approach) after CT planning.'],
      ['Scapular neck: over 40 degrees angulation or 1 cm medial translation', 'Consider fixation, especially with an associated displaced clavicle fracture (floating shoulder).'],
      ['Acromion impinging on the subacromial space, coracoid with functional AC separation, comminuted spine', 'Fixation is considered.']
    ]
  },
  aftercare: [
    'Early passive then active motion; sling for 2 to 3 weeks.',
    'Follow the chest and associated injuries first.'
  ],
  complications: [
    'Malunion and impingement, post-traumatic arthritis (glenoid), stiffness, brachial plexus or suprascapular nerve injury.'
  ],
  pitfalls: [
    'Missing a pneumothorax or rib fractures behind a scapular fracture.',
    'Reading an os acromiale as a fracture.',
    'Not getting a CT before deciding about a glenoid fracture.'
  ],
  quiz: [
    { q: 'A motorcyclist has a scapular body fracture. What is your first priority?', options: ['Plate the scapula', 'Assess for associated chest and polytrauma injuries', 'Lateral X-ray only', 'Discharge'], answer: 1, explain: 'A scapular fracture marks high-energy trauma with frequent thoracic injury.' },
    { q: 'Which glenoid finding commonly prompts ORIF?', options: ['Over 25% of the articular surface with subluxation, or over 5 mm step-off', 'Any undisplaced crack', 'Body fracture', 'Small flake'], answer: 0, explain: 'These articular thresholds are common surgical indications.' }
  ]
});
