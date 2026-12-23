import type { Classification } from './classifications';



/**
 * Trauma classifications, brought back after the arthroplasty-only period.
 * Every grade was read in an opened textbook (named in `check`) and every figure is cropped from it with a
 * "Courtesy:" line. A classification whose wording could not be read in a supplied book is not here.
 */
const MCRAE = (ch: string, fig: string, p: string) => `Courtesy: White TO, Mackenzie SP. McRae’s Orthopaedic Trauma and Emergency Fracture Management, 4th ed. (Elsevier, 2024), chapter ${ch}, Fig. ${fig}, p. ${p}.`;

export const TRAUMA_GROUPS: Classification['group'][] = ['Open fractures', 'Shoulder and arm', 'Elbow and forearm', 'Pelvis and hip', 'Knee and leg', 'Ankle and foot', 'Spine', 'Children'];

export const TRAUMA_CLASSIFICATIONS: Classification[] = [
  {
    id: 'gustilo-anderson', title: 'Gustilo and Anderson', sub: 'Open fracture: wound size, soft tissue and blood supply', joint: 'trauma', group: 'Open fractures',
    use: 'Grades an open fracture. Any wound over the same limb segment as a broken bone counts. The grade guides antibiotics and how urgent surgery is.',
    hook: 'Under 1 cm, 1 to 10 cm, over 10 cm or high energy. Then: covered (A), needs a flap (B), needs a vessel repair (C).',
    figures: [{ src: 'figures/cls-t-gustilo.webp', caption: 'Grades I, II, IIIA, IIIB and IIIC (left to right).', credit: MCRAE('3, Limb-threatening injuries', '3.1', '41') }],
    grades: [
      { grade: 'I', features: 'Wound under 1 cm long.', plan: 'Give intravenous antibiotics early. Debride within 24 hours.' },
      { grade: 'II', features: 'Wound over 1 cm and under 10 cm long.', plan: 'Antibiotics early. Debride within 24 hours.' },
      { grade: 'III', features: 'Wound over 10 cm, or a wound of any size with a high-energy injury or comminution, crushing of soft tissue, or extensive contamination (farmyard or marine material).', plan: 'Add an aminoglycoside if heavily contaminated. Tibial grade III is especially urgent. Emergency surgery if grossly contaminated, dysvascular limb or compartment syndrome.' },
      { grade: 'IIIA', features: 'Grade III with no extensive periosteal stripping or soft tissue loss.' },
      { grade: 'IIIB', features: 'Extensive periosteal stripping, or too little soft tissue left to close the wound. Needs a flap or graft.' },
      { grade: 'IIIC', features: 'A vascular injury that needs repair.' }
    ],
    refs: ['mcrae4-ch3'],
    check: ['Grades and wording read in McRae 4e, chapter 3, Table 3.1 (p. 42). Antibiotic and timing advice from the same chapter, p. 42.']
  },
  {
    id: 'rockwood-ac', title: 'Rockwood: acromioclavicular joint injury', sub: 'Six grades of AC joint sprain and dislocation', joint: 'trauma', group: 'Shoulder and arm',
    use: 'Grades injury to the ligaments around the AC joint and the coracoclavicular (CC) ligaments. Follow the lower edge of the clavicle: it should line up with the lower edge of the acromion.',
    hook: 'I sprain, II AC torn, III AC and CC torn (more than a clavicle width), then IV back, V far up, VI under the coracoid.',
    figures: [{ src: 'figures/cls-t-rockwood-ac.webp', caption: 'Rockwood types I to VI. Type IV also shown from above.', credit: MCRAE('8, Shoulder girdle', '8.14', '140') }],
    grades: [
      { grade: 'I', features: 'Sprain of the AC joint with no displacement. X-rays are normal.', plan: 'Heals without surgery. No routine follow-up.' },
      { grade: 'II', features: 'AC ligaments torn, CC ligaments intact. Displacement is less than the width of the clavicle.', plan: 'Heals without surgery.' },
      { grade: 'III', features: 'AC and CC ligaments both torn. Displacement is more than the width of the clavicle.', plan: 'Controversial. Late pain and instability are commoner than in I and II, but there is little evidence that surgery improves the result.' },
      { grade: 'IV', features: 'AC and CC ligaments torn, clavicle displaced backward through trapezius. Seen on the axillary view.', plan: 'More likely to need surgical reduction and fixation.' },
      { grade: 'V', features: 'AC and CC ligaments torn with gross displacement. Deltoid and trapezius are detached.', plan: 'More likely to need surgery. Consider admission.' },
      { grade: 'VI', features: 'Clavicle displaced below the coracoid.', plan: 'More likely to need surgery. Consider admission.' }
    ],
    refs: ['mcrae4-ch8'],
    check: ['Grades read in McRae 4e, chapter 8, pp. 139–141 (text and Fig. 8.14). Treatment lines from the same pages.']
  },
  {
    id: 'neer', title: 'Neer: proximal humerus fracture', sub: 'Count the parts that are really displaced', joint: 'trauma', group: 'Shoulder and arm',
    use: 'Fractures are described by the number of displaced parts: head, shaft, greater tuberosity and lesser tuberosity. A part counts as displaced only if it is moved more than 1 cm or turned more than 45°. A part moved less than that is not counted, even if it is broken.',
    hook: 'One cm or 45°: below that the part does not count.',
    figures: [{ src: 'figures/cls-t-neer.webp', caption: 'Top: minimally displaced, two-part, three-part, four-part. Bottom: fracture-dislocations, head splitting and valgus impacted.', credit: MCRAE('9, Humerus', '9.6', '164') }],
    grades: [
      { grade: 'Min', features: 'Minimally displaced: no part passes 1 cm or 45°.', plan: 'Most proximal humerus fractures are stable and treated without surgery.' },
      { grade: '2-part', features: 'One part is displaced. It can be the anatomical neck, surgical neck, greater tuberosity or lesser tuberosity.' },
      { grade: '3-part', features: 'Three parts are displaced.' },
      { grade: '4-part', features: 'All four parts are displaced.' },
      { grade: 'F-D', features: 'Fracture-dislocation (anterior or posterior) or a head-splitting fracture. A more severe injury, considered separately.' }
    ],
    refs: ['mcrae4-ch9'],
    check: ['Rule of 1 cm and 45°, part names and the figure read in McRae 4e, chapter 9, p. 164. The book notes that a valgus impacted fracture does not fit Neer. The part counts follow Fig. 9.6.']
  },
  {
    id: 'mason', title: 'Mason: radial head and neck fracture', sub: 'Displacement and comminution at the elbow', joint: 'trauma', group: 'Elbow and forearm',
    use: 'Describes displacement and comminution of a radial head or neck fracture. Always examine the wrist and forearm: a painful distal radio-ulnar joint suggests an Essex–Lopresti injury.',
    hook: 'I stays put, II moved but whole, III broken into pieces, IV with a dislocated elbow.',
    figures: [{ src: 'figures/cls-t-mason.webp', caption: 'Mason types I to IV (top to bottom).', credit: MCRAE('10, Elbow', '10.17', '197') }],
    grades: [
      { grade: 'I', features: 'Minimally displaced fracture.', plan: 'Treat without surgery: advice, reassurance, early movement. May lose the last 5 to 10° of extension.' },
      { grade: 'II', features: 'Simple fracture with some displacement or angulation.', plan: 'Treat without surgery first. Operate if rotation stays limited or there is crepitus or pain at the radiocapitellar joint.' },
      { grade: 'III', features: 'Comminuted or displaced fracture.', plan: 'Surgery for lost rotation or crepitus. Very comminuted heads are best replaced with a prosthesis. Do not excise the head if there is an Essex–Lopresti lesion or Monteggia injury.' },
      { grade: 'IV', features: 'Radial head fracture with elbow dislocation (a later addition to the classification).' }
    ],
    refs: ['mcrae4-ch10'],
    check: ['Types and treatment read in McRae 4e, chapter 10, pp. 196–197 (Fig. 10.17).']
  },
  {
    id: 'schatzker', title: 'Schatzker: tibial plateau fracture', sub: 'Which part of the plateau is broken, six types', joint: 'trauma', group: 'Knee and leg',
    use: 'Defines a plateau fracture by the involvement of the medial and lateral condyles. Get a CT for complex and bicondylar patterns: type III on plain films is often type II on CT.',
    hook: 'Lateral I, II, III. Medial IV. Both V and VI. Higher number, higher energy.',
    figures: [{ src: 'figures/cls-t-schatzker.webp', caption: 'Schatzker I lateral split, II lateral split depression, III lateral depression, IV medial plateau, V bicondylar, VI complete bicondylar. Drawing and X-ray of each.', credit: MCRAE('20, Tibia', '20.2', '449') }],
    grades: [
      { grade: 'I', features: 'Split fracture of the lateral plateau. Mostly young patients after a valgus injury.' },
      { grade: 'II', features: 'Split-depression fracture of the lateral plateau. The most common type, seen mostly in middle-aged and elderly people after low-energy injuries.' },
      { grade: 'III', features: 'Depression fracture of the lateral plateau. Uncommon fragility fracture. With CT, most are found to be type II.' },
      { grade: 'IV', features: 'Medial plateau fracture. Often high energy, after a varus load. May be a fracture-dislocation with the medial condyle in place and the lateral condyle and shaft displaced laterally and proximally.' },
      { grade: 'V', features: 'Bicondylar fracture that spares the tibial spines. Extremely rare.', plan: 'The posterior column may need its own reduction and fixation (three-column concept).' },
      { grade: 'VI', features: 'Complete bicondylar fracture with separation of the metaphysis from the shaft. High energy. Highest rate of soft tissue complications.', plan: 'Technically complex. The posterior column may need separate fixation.' }
    ],
    refs: ['mcrae4-ch20'],
    check: ['Types and notes read in McRae 4e, chapter 20, pp. 448–450 (Fig. 20.2, three-column concept Fig. 20.4).']
  },
  {
    id: 'lauge-hansen', title: 'Lauge-Hansen: ankle fracture', sub: 'Foot position and force direction, four groups', joint: 'trauma', group: 'Ankle and foot',
    use: 'Built from cadaver experiments. The first word is the foot position at the moment of injury (supination or pronation). The second is the movement of the hindfoot (adduction, abduction or external rotation). Each group runs through numbered stages, though not every fracture passes through every stage.',
    hook: 'First word: where the foot was. Second word: where the force pushed it.',
    figures: [{ src: 'figures/cls-t-lauge-hansen.webp', caption: 'Supination or pronation, then the movement of the hindfoot.', credit: MCRAE('21, Ankle', '21.13', '485') }],
    grades: [
      { grade: 'SAD', features: 'Supination–adduction: a pure inversion injury.' },
      { grade: 'SER', features: 'Supination–external rotation: inversion with external rotation.' },
      { grade: 'PAB', features: 'Pronation–abduction: a pure eversion injury.' },
      { grade: 'PER', features: 'Pronation–external rotation: eversion with external rotation.' }
    ],
    refs: ['mcrae4-ch21'],
    check: ['Four groups and the naming rule read in McRae 4e, chapter 21, p. 485 (Fig. 21.13). The stage-by-stage lists are not given here: the book refers to Figs 21.23 to 21.26.']
  },
  {
    id: 'weber', title: 'Weber (AO 44): ankle fracture', sub: 'Level of the fibula fracture compared with the syndesmosis', joint: 'trauma', group: 'Ankle and foot',
    use: 'Simple to apply. Part of the AO system (region 44). The type depends on where the fibula is broken in relation to the syndesmosis. Always X-ray the whole fibula: a medial injury with a high fibula fracture is a Maisonneuve fracture and is highly unstable.',
    hook: 'A below, B at, C above the syndesmosis.',
    figures: [{ src: 'figures/cls-t-weber.webp', caption: 'Weber A (lowest), B and C (highest) with an X-ray of each.', credit: MCRAE('21, Ankle', '21.12', '484') }],
    grades: [
      { grade: 'A', features: 'Infrasyndesmotic: below the syndesmosis. Usually an avulsion fracture after an inversion injury.' },
      { grade: 'B', features: 'Trans-syndesmotic: at the level of the syndesmosis. The most common type, after a twisting injury.' },
      { grade: 'C', features: 'Suprasyndesmotic: above the syndesmosis. Less common and more challenging to reduce and fix.' }
    ],
    refs: ['mcrae4-ch21'],
    check: ['Types read in McRae 4e, chapter 21, p. 485 (Fig. 21.12, p. 484). Maisonneuve note from p. 485.']
  },
  {
    id: 'hawkins', title: 'Hawkins (with Canale and Kelly): talar neck fracture', sub: 'Displacement and risk of avascular necrosis', joint: 'trauma', group: 'Ankle and foot',
    use: 'Grades a talar neck fracture by which joints are displaced. The risk of avascular necrosis (AVN) rises with the type.',
    hook: 'Count the dislocated joints: none, subtalar, plus ankle, plus talonavicular.',
    figures: [{ src: 'figures/cls-t-hawkins.webp', caption: 'Hawkins types 1 to 4 with the risk of AVN for each.', credit: MCRAE('22, Foot', '22.14', '534') }],
    grades: [
      { grade: '1', features: 'Undisplaced fracture. AVN risk 0 to 15%.' },
      { grade: '2', features: 'Displaced, with subluxation of the subtalar joint. The talar body is flexed and the head stays in line with the navicular. AVN risk 15 to 50%.' },
      { grade: '3', features: 'Displaced, with dislocation of both the subtalar and ankle joints. The body is pushed out backwards and medially and lies under the skin behind the medial malleolus. AVN risk 50 to 90%.', plan: 'A surgical emergency. Skin is at risk, so urgent closed reduction under sedation or anaesthesia.' },
      { grade: '4', features: 'As type 3 with dislocation of the talonavicular joint as well (added by Canale and Kelly). Rare. AVN risk 90 to 100%.', plan: 'Same urgency as type 3.' }
    ],
    refs: ['mcrae4-ch22'],
    check: ['Types, AVN risks and the urgent-reduction advice read in McRae 4e, chapter 22, pp. 534–535 (Fig. 22.14).']
  },
  {
    id: 'salter-harris', title: 'Salter–Harris: growth plate fracture', sub: 'Six types of physeal injury in a child', joint: 'trauma', group: 'Children',
    use: 'Plans treatment and predicts later growth disturbance. The letters of SALTER give the fracture line: Straight across, Above, Lower, Through, Eradication, Ranvier.',
    hook: 'SALTER: Straight across, Above, Lower, Through, Eradication (crush), Ranvier (rim).',
    figures: [{ src: 'figures/cls-t-salter-harris.webp', caption: 'Salter–Harris types I to VI.', credit: MCRAE('23, Principles of paediatric trauma', '23.3', '563') }],
    grades: [
      { grade: 'I', features: 'Straight across: the line runs along the physis and does not involve the bone of the epiphysis or metaphysis.', plan: 'Undisplaced: cast. Displaced: gentle manipulation within 5 days. A smooth transphyseal k-wire, one pass, can hold an unstable I or II.' },
      { grade: 'II', features: 'Above: a metaphyseal fragment (the Thurston Holland fragment) stays with the epiphysis. The most common type.', plan: 'As type I. Manipulating after 5 days greatly raises the risk of physeal damage: accept the position and let it remodel.' },
      { grade: 'III', features: 'Lower: the line passes into the joint, leaving an epiphyseal fragment below the physis.', plan: 'Intra-articular. If displaced, prompt anatomical reduction and fixation that does not cross the physis.' },
      { grade: 'IV', features: 'Through: the line crosses the metaphysis, physis and epiphysis.', plan: 'Intra-articular. If displaced, prompt anatomical reduction and fixation that does not cross the physis.' },
      { grade: 'V', features: 'Eradication: a compression injury with little displacement but great damage to the physis.', plan: 'Cannot be improved by surgery. Follow for partial or complete growth arrest.' },
      { grade: 'VI', features: 'Ring of Ranvier injury (Peterson): an abrasion, the “lawnmower injury”, losing peripheral bone and physis.', plan: 'Treat by the rules for open fractures. The physeal damage is often severe.' }
    ],
    refs: ['mcrae4-ch23'],
    check: ['Types, treatment and the 5-day rule read in McRae 4e, chapter 23, pp. 563–564. Follow-up of 18 to 24 months for high-risk fractures (high energy, distal femur, proximal tibia) from p. 564.']
  },
  {
    id: 'gartland', title: 'Gartland (modified): supracondylar fracture of the humerus', sub: 'Child’s elbow: undisplaced, angulated, complete', joint: 'trauma', group: 'Children',
    use: 'More than 90% of supracondylar fractures are extension type and are graded this way. A cool, pale hand is an emergency.',
    hook: '1 holds, 2 hinges on the back cortex, 3 has no cortex touching.',
    figures: [{ src: 'figures/cls-t-gartland.webp', caption: 'Gartland types 1, 2 and 3 with the anterior humeral line (dashed).', credit: MCRAE('24, Upper limb paediatric trauma', '24.4', '579') }],
    grades: [
      { grade: '1', features: 'Fracture of the anterior cortex with no displacement.', plan: 'Cast at 90 to 100° of elbow flexion.' },
      { grade: '2', features: 'Angulated, but the posterior cortex of the distal humerus is intact. The distal humerus is extended behind the anterior humeral line.', plan: 'Manipulation under anaesthesia, pinning and casting for 3 weeks. Refer to orthopaedics.' },
      { grade: '3', features: 'Displaced, often rotated, with no cortical contact.', plan: 'Manipulation under anaesthesia, pinning and casting for 3 weeks. About 90% can be reduced closed. A cool, pale hand needs urgent reduction (theatre within an hour, or reduce under sedation).' }
    ],
    refs: ['mcrae4-ch24'],
    check: ['Types, treatment and the perfusion advice read in McRae 4e, chapter 24, pp. 578–581. Flexion-type fractures are less common and are reduced and pinned in near-full extension.']
  },
  {
    id: 'young-burgess', title: 'Young and Burgess: pelvic ring injury', sub: 'The direction of force: APC, LC, vertical shear', joint: 'trauma', group: 'Pelvis and hip',
    use: 'Describes the force that broke the ring and how far the pieces have moved. With greater violence the injury progresses step by step. The Tile classification is sometimes preferred because it groups by horizontal and vertical stability.',
    hook: 'APC opens the book, LC squeezes from the side, VS drives the hemipelvis up.',
    figures: [
      { src: 'figures/cls-t-young-burgess-apc.webp', caption: 'APC 1, 2 and 3. Numbers mark the symphysis (1), sacrotuberous (2), sacrospinous (3), anterior sacroiliac (4) and posterior sacroiliac (5) ligaments.', credit: MCRAE('15, Pelvis', '15.7', '333') },
      { src: 'figures/cls-t-young-burgess-lc-vs.webp', caption: 'Lateral compression LC 1 to 3 (left) and vertical shear VS 1 and 2 (right).', credit: MCRAE('15, Pelvis', '15.8 and 15.10', '334') }
    ],
    grades: [
      { grade: 'APC 1', features: 'The pubic symphysis is disrupted (open book) by less than 2.5 cm. The posterior ligaments are intact.' },
      { grade: 'APC 2', features: 'Symphysis opened more than 2.5 cm. The sacrotuberous, sacrospinous and anterior sacroiliac ligaments are torn: more rotational instability, but the posterior sacroiliac ligaments hold, so no vertical instability.' },
      { grade: 'APC 3', features: 'The posterior sacroiliac joint is torn through: vertical instability. Looks like a vertical shear pattern, which more often has a sacral fracture.' },
      { grade: 'LC 1', features: 'The pubic rami fail first with a transverse fracture, often with a crush fracture of the front of the sacrum.' },
      { grade: 'LC 2', features: 'The iliac blade breaks, often leaving a “crescent fragment” at the sacroiliac joint.' },
      { grade: 'LC 3', features: 'The opposite sacroiliac joint opens like a book, giving a “windswept” pelvis.' },
      { grade: 'VS', features: 'Vertical shear: complete loss of attachment between the sacrum and the lower limb, after a fall from height onto a leg or buttock. VS 1 is one side, VS 2 both sides. The back of the ring fails through the sacroiliac joint, sacrum or ilium.' },
      { grade: 'CM', features: 'Combined mechanism: a mix of the above.' }
    ],
    refs: ['mcrae4-ch15'],
    check: ['Types read in McRae 4e, chapter 15, pp. 333–334 (Figs 15.7 to 15.11).']
  }
];
