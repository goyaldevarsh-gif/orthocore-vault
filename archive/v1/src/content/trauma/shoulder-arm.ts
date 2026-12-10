import { fractureTopic } from './factory';

export const clavicleFracture = fractureTopic({
  id: 'clavicle-fracture',
  title: 'Clavicle Fractures',
  summary: 'Mostly midshaft: sling and early movement for most; surgery for open, neurovascular, tenting or very displaced fractures; watch distal type II for nonunion.',
  aliases: ['collar bone', 'clavicle', 'midshaft clavicle', 'distal clavicle', 'Allman', 'figure of eight', 'clavicle plate'],
  region: 'Shoulder & arm', order: 1, chapter: 'Ch. 11 Clavicle Fractures',
  glance: [
    'Middle third is 80% of clavicle fractures, lateral third 15%, medial third 5%. Most come from a fall on the shoulder.',
    'The middle third is the weak point: it has no muscle or ligament cover lateral to the subclavius.',
    'Up to 9% have another fracture, most often ribs. Proximal-third fractures carry most of the brachial plexus injuries.'
  ],
  assess: [
    'Patient holds the arm across the chest. Look for a tented or abraded skin: open fracture?',
    'Full neurovascular exam of the arm (structures lie behind the clavicle).',
    'Listen to the chest: symmetrical breath sounds, because an apical lung injury can cause a pneumothorax.',
    'X-ray: AP, plus a 30 degree cephalad tilt view. CT for proximal-third fractures (sternoclavicular dislocation versus physeal injury) and for distal fractures with joint involvement.'
  ],
  classify: { name: 'Allman', key: 'Group I middle third, Group II distal third (type II is medial to the coracoclavicular ligaments and has more nonunion), Group III proximal third.' },
  manage: {
    head: ['Situation', 'Usual treatment'],
    rows: [
      ['Undisplaced or minimally displaced', 'Sling for comfort (as good as a figure-of-eight, with fewer skin problems), 4 to 6 weeks. Move elbow, wrist and hand from day one.'],
      ['Open, neurovascular compromise, or skin tenting at risk of opening', 'Surgery (accepted indications).'],
      ['Midshaft with full displacement, comminution (Z deformity) or shortening over 1 to 2 cm', 'Controversial. Most unite, but some lose function or dislike the deformity; fixation may help selected patients.'],
      ['Distal type II', 'Controversial. Many fix because of nonunion risk; if the ends are in contact a sling and early motion can work. Fix with coracoclavicular tape or screws, or a lateral clavicle plate.']
    ]
  },
  technique: [
    'Plate: superior or anteroinferior. Needs more exposure than a nail but holds tension forces well. A superior plate is more prominent and puts the subclavian vessels at risk during drilling.',
    'Intramedullary pin or nail: smaller incision, but needs close X-ray follow-up for migration and often a second operation to remove it; older pins eroded the skin laterally.'
  ],
  complications: [
    'Nonunion 0.1 to 13%; 85% of nonunions are in the middle third.',
    'Malunion: a prominence and shortening, linked to lower arm scores at one year.',
    'Neurovascular injury (uncommon), from the injury or from callus and deformity.'
  ],
  pitfalls: [
    'Missing a pneumothorax or rib fractures behind a "simple" clavicle.',
    'Calling a distal type III (articular) fracture a first-degree AC sprain.',
    'Leaving prominent implants in a thin patient without warning them.'
  ],
  quiz: [
    { q: 'A man falls on his shoulder; the midshaft clavicle is 100% displaced and shortened 2.5 cm, skin intact, neurovascularly normal. What is the honest position?', options: ['Surgery is mandatory', 'It is controversial: most unite with a sling, but some lose function, so discuss both options with the on-call orthopaedic consultant', 'Figure-of-eight for 12 weeks', 'Always an intramedullary nail'], answer: 1, explain: 'The book lists only open fracture, neurovascular compromise and impending skin breakdown as accepted indications; larger displacement and shortening are debated.' },
    { q: 'Which clavicle fracture has the higher nonunion risk?', options: ['Distal type I', 'Distal type II (medial to the coracoclavicular ligaments)', 'Medial third', 'Greenstick'], answer: 1, explain: 'In type II the ligaments stay on the distal piece, so the medial fragment is pulled away.' },
    { q: 'Where do most clavicle nonunions occur?', options: ['Middle third (85%)', 'Distal third', 'Medial third', 'Equal'], answer: 0, explain: 'Because most fractures are midshaft, 85% of nonunions are too.' }
  ]
});

export const proximalHumerusFracture = fractureTopic({
  id: 'proximal-humerus-fracture',
  title: 'Proximal Humerus Fractures',
  summary: 'Neer parts, who needs surgery and who does well with a sling, and the choice between plate, nail and reverse shoulder replacement.',
  aliases: ['PHF', 'Neer', 'surgical neck', 'greater tuberosity', 'four part', 'valgus impacted', 'reverse shoulder', 'axillary nerve', 'Velpeau view'],
  region: 'Shoulder & arm', order: 2, chapter: 'Ch. 15 Proximal Humerus Fractures',
  glance: [
    '4 to 5% of all fractures; commonest humerus fracture. 85% are undisplaced. More common in older women: a fragility fracture after a simple fall.',
    'Young patients usually have high-energy injuries with fracture-dislocation and other injuries.',
    'Head blood supply comes mainly from the anterior circumflex (arcuate artery); anatomic-neck and four-part fractures risk osteonecrosis.'
  ],
  assess: [
    'Arm held to the chest; bruising may appear later and can reach the chest wall.',
    'Axillary nerve: sensation over the lateral upper arm (motor testing is usually impossible). A low-lying head from deltoid atony usually resolves by 4 weeks.',
    'Brachial plexus and axillary artery in anterior fracture-dislocations. Rich collaterals can hide a vascular injury.',
    'X-ray: AP and Y in the scapular plane, plus axillary. If an axillary hurts too much, take a Velpeau view with the sling on. CT for tuberosities, glenoid rim and impression fractures.'
  ],
  classify: { name: 'Neer', key: 'Four parts (head, greater tuberosity, lesser tuberosity, shaft). A part counts as displaced only if over 1 cm or over 45 degrees angulated. One-part means no displaced fragment.' },
  manage: {
    head: ['Pattern', 'Usual treatment'],
    rows: [
      ['One-part (undisplaced)', 'Sling for comfort; pendulum and passive motion from 7 to 10 days; early X-ray check; active motion at 6 weeks; strengthening 6 to 12 weeks.'],
      ['Two-part surgical neck, stable and low demand', 'Sling if it moves as one piece.'],
      ['Two-part surgical neck, displaced', 'ORIF (locking plate or nail) in most; percutaneous pins only in good bone and young patients (axillary nerve and migration risks); replacement in very poor bone.'],
      ['Greater tuberosity displaced over 5 to 10 mm (5 mm for superior shift)', 'ORIF with or without cuff repair, to avoid nonunion and impingement.'],
      ['Three-part', 'Usually unstable. ORIF with locking plate in younger patients; replacement or conservative care in the frail.'],
      ['Four-part', 'Osteonecrosis 4 to 35%. ORIF if good bone and head sits in the glenoid with soft-tissue continuity; reverse shoulder replacement in the elderly (better than hemiarthroplasty). Valgus-impacted four-part does well with ORIF.'],
      ['Fracture-dislocation', 'Two-part: reduce and treat closed unless fragments stay displaced. Three- or four-part: ORIF in young, replacement in the elderly. Anatomic neck fracture-dislocation: replacement.']
    ]
  },
  technique: [
    'Beach chair (arm weight helps reduction, usual for arthroplasty) or supine (easier fluoroscopy).',
    'Deltopectoral approach is the workhorse and can be extended; deltoid split makes plating the greater tuberosity easier with fewer assistants.',
    'Pass rotator-cuff sutures through the plate for added fixation. Restore medial cortical support (reduction, oblique inferomedial locking screws or a strut) to prevent varus collapse.',
    'Articular surface (Hill-Sachs or reverse Hill-Sachs, mostly with posterior dislocation): more than 40% of the head may need replacement; try ORIF under age 40.'
  ],
  complications: [
    'Osteonecrosis: 3 to 14% of three-part, 4 to 34% of four-part fractures.',
    'Stiffness (supervised early therapy helps), nonunion (especially displaced surgical neck with soft tissue between), malunion with greater-tuberosity impingement.',
    'Axillary nerve injury: if complete and not improving by 2 to 3 months, EMG and consider exploration. Vascular injury 5 to 6%, brachial plexus 6%.',
    'Myositis ossificans after repeated closed reduction attempts of fracture-dislocations.'
  ],
  pitfalls: [
    'Calling a low humeral head a dislocation when it is deltoid atony.',
    'Forgetting the axillary nerve exam before any manipulation.',
    'Missing a posterior dislocation in a lesser tuberosity fracture.',
    'Repeated closed reductions of a fracture-dislocation.'
  ],
  quiz: [
    { q: 'Which counts as a displaced part in Neer classification?', options: ['Over 1 cm or over 45 degrees', 'Over 5 mm or 10 degrees', 'Any visible line', 'Over 2 cm only'], answer: 0, explain: 'Neer: displaced if more than 1 cm of displacement or more than 45 degrees of angulation.' },
    { q: 'A 78-year-old woman has a four-part proximal humerus fracture with a split head. Which option does the book favour?', options: ['Hemiarthroplasty', 'Reverse shoulder replacement', 'Percutaneous pins', 'Collar and cuff for 12 weeks always'], answer: 1, explain: 'In the elderly, reverse shoulder results are similar to successful ORIF and better than hemiarthroplasty, which has fallen out of favour.' },
    { q: 'A greater tuberosity fragment is displaced 8 mm. What follows?', options: ['Sling only', 'ORIF with or without cuff repair (threshold about 5 to 10 mm)', 'Pins', 'Excision'], answer: 1, explain: 'Left alone it risks nonunion and subacromial impingement. After an anterior dislocation it may reduce with the joint.' }
  ]
});

export const humeralShaftFracture = fractureTopic({
  id: 'humeral-shaft-fracture',
  title: 'Humeral Shaft Fractures',
  summary: 'Over 90% heal in a brace. Know the acceptable alignment, the radial nerve, and the list of reasons to operate.',
  aliases: ['humerus shaft', 'hanging cast', 'coaptation splint', 'functional brace', 'Sarmiento', 'Holstein-Lewis', 'radial nerve palsy', 'humeral nail'],
  region: 'Shoulder & arm', order: 3, chapter: 'Ch. 16 Humeral Shaft Fractures',
  glance: [
    '3 to 5% of all fractures; 60% middle third, 30% proximal, 10% distal. 2 to 10% are open.',
    'Over 90% heal without surgery if the patient is upright, cooperative and supervised and the muscles and plexus are intact.',
    'Radial nerve is the structure at risk: up to 22% of fractures, commonest in the middle third; Holstein-Lewis distal-third fractures can trap or cut it.'
  ],
  assess: [
    'Pain, swelling, shortening, crepitus. Check skin carefully (is a small wound an open fracture?).',
    'Radial nerve first: wrist and finger extension, thumb extension, sensation over the first web space. Record before any splint or reduction.',
    'Extreme swelling: serial neurovascular checks and consider compartment pressures.',
    'X-ray: AP and lateral including shoulder and elbow. Rotate the patient (transthoracic lateral), not the arm, for the second view. CT or MRI only for suspected pathological fracture.'
  ],
  classify: { name: 'Descriptive plus AO/OTA', key: 'Open or closed, third of the shaft, pattern (transverse, oblique, spiral, segmental, comminuted), bone quality, articular extension.' },
  manage: {
    caption: 'Acceptable alignment without surgery: up to 10 degrees anterior angulation, 25 varus, 10 valgus and 3 cm shortening. Beyond that has not been shown to harm function.',
    head: ['Method', 'When and how'],
    rows: [
      ['Hanging arm cast', 'Displaced midshaft with shortening, mainly spiral or oblique. Not for transverse or short oblique (distraction). Patient must stay upright. More than 95% union reported.'],
      ['Coaptation splint', 'Acute treatment of minimal shortening, short oblique or transverse patterns. Forearm in a collar and cuff. Watch axilla irritation and slipping.'],
      ['Velpeau dressing', 'Elderly or children, comfort first, undisplaced fractures.'],
      ['Functional brace', 'Usually at 1 to 2 weeks when swelling falls. Front and back shells with straps, tighten daily, upright patient, minimum 8 weeks or until union. A sling can push the arm into varus; use a collar and cuff.'],
      ['Surgery', 'Plate (anterolateral or posterior) or antegrade or retrograde nail.']
    ]
  },
  technique: [
    'Reasons to operate: multiple trauma, failed or unacceptable closed reduction, pathological fracture, vascular injury, floating elbow, segmental fracture, intra-articular extension, bilateral humeral fractures, open fracture, penetrating injury with nerve loss, brachial plexus injury, nonunion; relative: severe obesity, chronic shoulder or elbow stiffness. Radial palsy after manipulation is controversial.',
    'Anterolateral approach: best for proximal-third fractures; find the radial nerve between brachialis and brachioradialis and trace it up; split brachialis; extends to the shoulder.',
    'Posterior approach: triceps split between lateral and long heads, medial head split; identify the radial nerve in the spiral groove; exposes the elbow but cannot extend to the shoulder.',
    'The nerve lies about 14 to 15 cm above the lateral epicondyle or 20 to 21 cm above the medial epicondyle.',
    'Nailing: avoid an entry through the rotator cuff insertion; countersink the nail top to avoid impingement.',
    'Supine for anterior approaches, lateral for posterior, beach chair when the fracture reaches the shoulder.'
  ],
  complications: [
    'Radial nerve palsy: most are neurapraxia or axonotmesis and recover in 3 to 4 months; laceration is likelier after penetrating injury.',
    'Nonunion up to 15%: proximal or distal third, transverse pattern, distraction, soft tissue interposition, poor immobilisation.',
    'Malunion is usually cosmetic; varus is common with a sling.'
  ],
  pitfalls: [
    'No radial nerve record before treatment.',
    'A hanging cast on a transverse fracture (distracts).',
    'Using a sling instead of a collar and cuff in a brace.',
    'Rotating the arm to get a lateral X-ray: only the distal fragment turns.'
  ],
  quiz: [
    { q: 'A 25-year-old has a closed midshaft humerus fracture with a wrist drop after a fall. What is the usual course?', options: ['Urgent nerve repair', 'Document it, treat the fracture, observe: most radial palsies recover in 3 to 4 months', 'Amputation', 'Immediate tendon transfer'], answer: 1, explain: 'Most are neurapraxia or axonotmesis. Exploration is considered for penetrating injury or if there is no recovery.' },
    { q: 'Which fracture is a poor choice for a hanging cast?', options: ['Spiral with shortening', 'Oblique with shortening', 'Transverse', 'Long spiral'], answer: 2, explain: 'The weight may distract a transverse or short oblique fracture and cause nonunion.' },
    { q: 'How should you get the second view for a humeral shaft X-ray?', options: ['Rotate the arm 90 degrees', 'Rotate the patient (transthoracic lateral)', 'Pull traction', 'Skip it'], answer: 1, explain: 'Rotating the arm only rotates the distal fragment.' }
  ]
});
