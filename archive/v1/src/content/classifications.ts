/**
 * Classifications hub: every named classification in one searchable place.
 * Source rule: grades are paraphrased from the cited book only. If a definition could not be read
 * cleanly, the entry says so instead of guessing. All entries stay Draft until a consultant verifies them.
 * Add entries to the matching region; keep `use` to what the source says it is for.
 */
export type ClassRegion = 'open' | 'upper' | 'lower' | 'pelvis' | 'spine' | 'paeds';

export const CLASS_REGIONS: { id: ClassRegion; title: string }[] = [
  { id: 'open', title: 'Open fractures & soft tissue' },
  { id: 'upper', title: 'Upper limb' },
  { id: 'lower', title: 'Lower limb' },
  { id: 'pelvis', title: 'Pelvis & acetabulum' },
  { id: 'spine', title: 'Spine' },
  { id: 'paeds', title: 'Paediatrics' }
];

export interface Classification {
  id: string;
  name: string;
  /** Eponyms, authors and alternative names people search for. */
  also?: string[];
  region: ClassRegion;
  /** Bone or joint, shown as a tag. */
  site: string;
  /** What it classifies and what it is used for, in one or two lines. */
  use: string;
  grades: { g: string; d: string }[];
  /** Extra notes: caveats, modifiers, the treatment implication stated by the source. */
  notes?: string[];
  /** Source book (references.ts id) and chapter. */
  src: { ref: string; ch: string };
  /** A topic in the app that covers management of this injury. */
  topic?: string;
  /** Anything that could not be read cleanly from the source. */
  flag?: string;
}

const HF = 'egol2020';

export const CLASSIFICATIONS: Classification[] = [
  {
    id: 'gustilo-anderson', name: 'Gustilo and Anderson', also: ['Gustilo', 'open fracture grade', 'type I II IIIA IIIB IIIC'],
    region: 'open', site: 'Open fractures', topic: 'open-fractures',
    use: 'Grades open fractures by wound, contamination, soft tissue and bone injury. Final grading is done after operative debridement, because the deep soft tissue injury matters more than the skin wound.',
    grades: [
      { g: 'Type I', d: 'Clean wound under 1 cm (often a "poke hole" from inside out); minimal muscle contusion; simple, minimally comminuted fracture.' },
      { g: 'Type II', d: 'Laceration over 1 cm with moderate soft tissue damage and some muscle damage; moderate comminution.' },
      { g: 'Type IIIA', d: 'Usually over 10 cm; high contamination; severe soft tissue injury with crushing; bone can still be covered by soft tissue; often comminuted or segmental.' },
      { g: 'Type IIIB', d: 'Very severe soft tissue loss with periosteal stripping and exposed bone; usually needs soft tissue reconstruction (flap).' },
      { g: 'Type IIIC', d: 'Type III with a vascular injury that needs repair.' }
    ],
    notes: [
      'Segmental fractures, farmyard injuries, highly contaminated settings, shotgun wounds and high-velocity gunshot wounds are automatically type III.',
      'Factors that raise the grade regardless of the skin wound: soil, fresh or stagnant water, faecal or oral contamination, delay over 12 hours, segmental fracture, bone loss, compartment syndrome, crush, extensive degloving, any flap requirement.',
      'The system is quantitative and good for communication, though observers disagree on grades.'
    ],
    src: { ref: HF, ch: 'Ch. 3 Open Fractures (also Ch. 37)' }
  },
  {
    id: 'tscherne-closed', name: 'Tscherne (closed fractures)', also: ['Tscherne', 'closed fracture soft tissue grade'],
    region: 'open', site: 'Closed fractures',
    use: 'Grades the soft tissue injury of a closed fracture and takes direct versus indirect mechanism into account.',
    grades: [
      { g: 'Grade 0', d: 'Indirect forces; negligible soft tissue damage.' },
      { g: 'Grade I', d: 'Low to moderate energy; superficial abrasion or contusion over the fracture.' },
      { g: 'Grade II', d: 'Significant muscle contusion, possibly deep contaminated abrasions; moderate to severe energy; high risk of compartment syndrome.' },
      { g: 'Grade III', d: 'Extensive crushing with subcutaneous degloving or avulsion, arterial disruption or established compartment syndrome.' }
    ],
    src: { ref: HF, ch: 'Ch. 3 Open Fractures; Ch. 37' }
  },
  {
    id: 'ideberg', name: 'Ideberg (glenoid)', also: ['Goss type VI', 'glenoid fossa fracture'],
    region: 'upper', site: 'Scapula, glenoid',
    use: 'Describes intra-articular glenoid fractures. The book calls it historical because decisions rest on displacement of the articular component.',
    grades: [
      { g: 'Type I', d: 'Avulsion of the anterior margin.' },
      { g: 'Type IIA', d: 'Transverse fracture through the glenoid fossa exiting inferiorly.' },
      { g: 'Type IIB', d: 'Oblique fracture through the glenoid fossa exiting inferiorly.' },
      { g: 'Type III', d: 'Oblique fracture exiting superiorly; often with an acromioclavicular joint injury.' },
      { g: 'Type IV', d: 'Transverse fracture exiting through the medial border of the scapula.' },
      { g: 'Type V', d: 'Combination of type II and type IV.' },
      { g: 'Type VI', d: 'Comminuted glenoid fracture (added by Goss).' }
    ],
    notes: ['Surgical indications named in the same chapter include a displaced intra-articular glenoid fracture involving more than 25% of the articular surface, and a scapular neck fracture with more than 40° angulation or 1 cm medial translation.'],
    src: { ref: HF, ch: 'Ch. 13 Scapula and Thorax Fractures' }
  },
  {
    id: 'neer-proximal-humerus', name: 'Neer (proximal humerus)', also: ['Neer', 'four-part', 'one-part two-part three-part', 'proximal humerus fracture'],
    region: 'upper', site: 'Proximal humerus',
    use: 'Counts displaced parts among the greater tuberosity, lesser tuberosity, humeral shaft and humeral head.',
    grades: [
      { g: 'One-part', d: 'No displaced fragment, however many fracture lines.' },
      { g: 'Two-part', d: 'One displaced part: anatomic neck, surgical neck, greater tuberosity or lesser tuberosity.' },
      { g: 'Three-part', d: 'Surgical neck with the greater tuberosity, or surgical neck with the lesser tuberosity.' },
      { g: 'Four-part', d: 'All four parts displaced.' },
      { g: 'Special', d: 'Fracture-dislocation; articular surface fracture.' }
    ],
    notes: ['A part counts as displaced when there is more than 1 cm of displacement or more than 45° of angulation.', 'One-part fractures: sling or swathe for comfort and early motion at 7 to 10 days. Anatomic neck fractures are rare and usually need ORIF in the young or replacement in the old.'],
    src: { ref: HF, ch: 'Ch. 15 Proximal Humerus Fractures' }
  },
  {
    id: 'mayo-olecranon', name: 'Mayo (olecranon)', also: ['Mayo olecranon', 'olecranon fracture'],
    region: 'upper', site: 'Olecranon',
    use: 'Uses three factors that change treatment: displacement, comminution and ulnohumeral stability.',
    grades: [
      { g: 'Type I', d: 'Undisplaced or minimally displaced; IA non-comminuted, IB comminuted. Non-operative treatment.' },
      { g: 'Type IIA', d: 'Displaced, non-comminuted, elbow stable. Tension band wire fixation.' },
      { g: 'Type IIB', d: 'Displaced, comminuted, elbow stable. Plate fixation.' },
      { g: 'Type III', d: 'Unstable ulnohumeral joint. Surgical treatment.' }
    ],
    src: { ref: HF, ch: 'Ch. 19 Olecranon' }
  },
  {
    id: 'mason-radial-head', name: 'Mason (radial head)', also: ['Mason', 'modified Mason', 'Mason-Johnston', 'radial head fracture'],
    region: 'upper', site: 'Radial head and neck',
    use: 'Grades radial head fractures by displacement and comminution.',
    grades: [
      { g: 'Type I', d: 'Undisplaced.' },
      { g: 'Type II', d: 'Marginal fracture with displacement (impaction, depression, angulation).' },
      { g: 'Type III', d: 'Comminuted fracture involving the whole head.' },
      { g: 'Type IV', d: 'Radial head fracture associated with dislocation of the elbow (Johnston\u2019s addition to Mason).' }
    ],
    notes: ['The type IV line is cut off in the book text we have; the definition is confirmed from the book\u2019s own figure (Fig. 20.2 shows a radial head fracture with elbow dislocation) and from the Eaton Hand Mason-Johnston page. The same chapter warns that valgus instability may follow type IV fractures, so test the medial collateral ligament, and examine the distal radioulnar joint for an Essex-Lopresti lesion.'],
    src: { ref: HF, ch: 'Ch. 20 Radial Head' }
  },
  {
    id: 'bado-monteggia', name: 'Bado (Monteggia)', also: ['Monteggia', 'Bado'],
    region: 'upper', site: 'Proximal ulna and radial head',
    use: 'Classifies Monteggia fracture-dislocations by the direction of the radial head dislocation.',
    grades: [
      { g: 'Type I', d: 'Anterior dislocation of the radial head with an ulnar diaphyseal fracture at any level, angulated anteriorly.' },
      { g: 'Type II', d: 'Posterior or posterolateral dislocation of the radial head with an ulnar diaphyseal fracture angulated posteriorly.' },
      { g: 'Type III', d: 'Lateral or anterolateral dislocation of the radial head with an ulnar metaphyseal fracture.' },
      { g: 'Type IV', d: 'Anterior dislocation of the radial head with fractures of both radius and ulna in the proximal third at the same level.' }
    ],
    src: { ref: HF, ch: 'Ch. 21 Radius and Ulna Shaft Fractures (the paediatric version is in Ch. 45)' }
  },
  {
    id: 'frykman', name: 'Frykman (distal radius)', also: ['Frykman', 'Colles fracture classification'],
    region: 'upper', site: 'Distal radius',
    use: 'Based on joint involvement and whether the distal ulna is also fractured.',
    grades: [
      { g: 'Type I', d: 'Extra-articular; ulna intact.' },
      { g: 'Type II', d: 'Extra-articular; distal ulna fractured.' },
      { g: 'Type III', d: 'Into the radiocarpal joint; ulna intact.' },
      { g: 'Type IV', d: 'Into the radiocarpal joint; distal ulna fractured.' },
      { g: 'Type V', d: 'Into the distal radioulnar joint (DRUJ); ulna intact.' },
      { g: 'Type VI', d: 'Into the DRUJ; distal ulna fractured.' },
      { g: 'Type VII', d: 'Into radiocarpal joint and DRUJ; ulna intact.' },
      { g: 'Type VIII', d: 'Into radiocarpal joint and DRUJ; distal ulna fractured.' }
    ],
    src: { ref: HF, ch: 'Ch. 22 Distal Radius Fractures' }
  },
  {
    id: 'fernandez-distal-radius', name: 'Fernandez (distal radius)', also: ['Fernandez', 'mechanism classification distal radius'],
    region: 'upper', site: 'Distal radius',
    use: 'Mechanism-based classification.',
    grades: [
      { g: 'Type I', d: 'Metaphyseal bending fracture: loss of palmar tilt and radial shortening relative to the ulna (DRUJ injury).' },
      { g: 'Type II', d: 'Shearing fracture: needs reduction and often buttressing of the articular segment.' },
      { g: 'Type III', d: 'Compression of the articular surface without characteristic fragmentation; possible significant interosseous ligament injury.' },
      { g: 'Type IV', d: 'Avulsion fracture or radiocarpal fracture-dislocation.' },
      { g: 'Type V', d: 'Combined injury with major soft tissue involvement from high energy.' }
    ],
    src: { ref: HF, ch: 'Ch. 22 Distal Radius Fractures' }
  },
  {
    id: 'allman-clavicle', name: 'Allman (clavicle)', also: ['Allman', 'Neer clavicle', 'clavicle fracture', 'distal clavicle'],
    region: 'upper', site: 'Clavicle',
    use: 'Divides clavicle fractures by the third of the bone involved; distal third fractures are subtyped by the coracoclavicular ligaments.',
    grades: [
      { g: 'Group I', d: 'Middle third (about 80%): the commonest in adults and children; the segments are held by ligament and muscle attachments.' },
      { g: 'Group II type I', d: 'Distal third, minimal displacement: between conoid and trapezoid, or between the coracoclavicular and AC ligaments; ligaments intact.' },
      { g: 'Group II type IIA', d: 'Distal third, displaced, fracture medial to the coracoclavicular ligaments; conoid and trapezoid both on the distal segment. Higher incidence of nonunion.' },
      { g: 'Group II type IIB', d: 'Conoid torn, trapezoid attached to the distal segment. Higher incidence of nonunion.' },
      { g: 'Group II type III', d: 'Articular surface of the AC joint, no ligament injury; can be mistaken for a first-degree AC separation.' },
      { g: 'Group III', d: 'Proximal third (about 5%): minimal displacement if the costoclavicular ligaments are intact; may be an epiphyseal injury in children.' }
    ],
    src: { ref: HF, ch: 'Ch. 11 Clavicle Fractures' }
  },
  {
    id: 'rockwood-ac', name: 'Rockwood (acromioclavicular joint)', also: ['Rockwood', 'AC joint separation', 'AC dislocation', 'shoulder separation'],
    region: 'upper', site: 'Acromioclavicular joint',
    use: 'Grades ligament injury at the AC joint by which structures are torn and where the clavicle goes.',
    grades: [
      { g: 'Type I', d: 'Mild force; neither the AC nor the coracoclavicular ligaments are disrupted.' },
      { g: 'Type II', d: 'AC ligaments disrupted; coracoclavicular ligaments intact.' },
      { g: 'Type III', d: 'Both AC and coracoclavicular ligaments disrupted.' },
      { g: 'Type IV', d: 'Ligaments disrupted and the distal clavicle displaced posteriorly into or through trapezius.' },
      { g: 'Type V', d: 'Violent force: AC and coracoclavicular ligaments rupture and the muscle attachments are disrupted, with a major clavicle-acromion separation.' },
      { g: 'Type VI', d: 'Inferior dislocation of the distal clavicle below the coracoid and behind biceps and coracobrachialis; ligaments disrupted.' }
    ],
    notes: ['Treatment in the book: type I rest 7 to 10 days, ice, sling, full activity once painless with full motion (about 2 weeks). Type II sling for 1 to 2 weeks with early gentle motion; avoid heavy activity for 6 weeks. More than half of type I and II injuries remain symptomatic long term.'],
    src: { ref: HF, ch: 'Ch. 12 Acromioclavicular and Sternoclavicular Injuries' }
  },
  {
    id: 'lauge-hansen', name: 'Lauge-Hansen (ankle)', also: ['Lauge Hansen', 'SER', 'SAD', 'PER', 'PAB', 'supination external rotation', 'supination adduction', 'pronation abduction', 'pronation external rotation', 'ankle fracture'],
    region: 'lower', site: 'Ankle',
    use: 'Mechanism system: the position of the foot at injury plus the direction of the deforming force. Four patterns, each in stages of increasing severity. Based on cadaver studies, so patterns may not always match real injuries.',
    grades: [
      { g: 'Supination-adduction (10 to 20%)', d: 'Stage I: transverse avulsion fracture of the fibula below the joint, or lateral collateral ligament rupture. Stage II: vertical medial malleolus fracture. The only pattern with medial displacement of the talus.' },
      { g: 'Supination-external rotation (40 to 75%)', d: 'Stage I: anterior tibiofibular ligament disruption (with or without avulsion). Stage II: spiral distal fibula fracture from anteroinferior to posterosuperior. Stage III: posterior tibiofibular ligament rupture or posterior malleolus fracture. Stage IV: transverse medial malleolus avulsion or deltoid rupture.' },
      { g: 'Pronation-abduction (5 to 20%)', d: 'Stage I: transverse medial malleolus fracture or deltoid rupture. Stage II: syndesmotic ligament rupture or avulsion. Stage III: transverse or short oblique distal fibula fracture at or above the syndesmosis, with lateral comminution or a butterfly fragment.' },
      { g: 'Pronation-external rotation (5 to 20%)', d: 'Stage I: transverse medial malleolus fracture or deltoid rupture. Stage II: anterior tibiofibular ligament disruption. Stage III: spiral fibula fracture at or above the syndesmosis, anterosuperior to posteroinferior. Stage IV: posterior tibiofibular ligament rupture or posterior malleolus fracture.' }
    ],
    src: { ref: HF, ch: 'Ch. 38 Injuries about the Ankle' }
  },
  {
    id: 'danis-weber', name: 'Danis-Weber (ankle)', also: ['Weber', 'Weber A', 'Weber B', 'Weber C', 'AO ankle', 'Maisonneuve'],
    region: 'lower', site: 'Ankle',
    use: 'Based on the level of the fibula fracture: the more proximal, the greater the risk of syndesmotic disruption and instability.',
    grades: [
      { g: 'Type A', d: 'Fibula fracture below the plafond (infrasyndesmotic): an avulsion from supination; may have an oblique or vertical medial malleolus fracture. Equivalent to Lauge-Hansen supination-adduction.' },
      { g: 'Type B', d: 'Oblique or spiral fibula fracture at or near the syndesmosis from external rotation; 50% have anterior syndesmotic ligament disruption, the posterior ligament stays attached to the distal fragment; there may be medial or posterior malleolus injury. Equivalent to supination-eversion (external rotation).' },
      { g: 'Type C', d: 'Fibula fracture above the syndesmosis (suprasyndesmotic) with syndesmosis disruption, almost always with medial injury. Includes Maisonneuve-type injuries; corresponds to pronation-eversion or pronation-abduction stage III.' }
    ],
    src: { ref: HF, ch: 'Ch. 38 Injuries about the Ankle' }
  },
  {
    id: 'schatzker-plateau', name: 'Schatzker (tibial plateau)', also: ['Schatzker', 'tibial plateau fracture', 'bicondylar'],
    region: 'lower', site: 'Tibial plateau',
    use: 'Six types by the plateau involved and the pattern. Types I to III are low energy; IV to VI are high energy.',
    grades: [
      { g: 'Type I', d: 'Lateral plateau, split fracture. Usually younger patients; associated with medial collateral ligament injury.' },
      { g: 'Type II', d: 'Lateral plateau, split-depression fracture (the commonest).' },
      { g: 'Type III', d: 'Lateral plateau, depression fracture. Extremely rare; older or osteopenic patients.' },
      { g: 'Type IV', d: 'Medial plateau fracture.' },
      { g: 'Type V', d: 'Bicondylar plateau fracture.' },
      { g: 'Type VI', d: 'Plateau fracture with separation of the metaphysis from the diaphysis.' }
    ],
    src: { ref: HF, ch: 'Ch. 36 Tibial Plateau Fractures' }
  },
  {
    id: 'hohl-moore', name: 'Hohl and Moore (tibial plateau)', also: ['Hohl Moore', 'tibial plateau fracture-dislocation'],
    region: 'lower', site: 'Tibial plateau',
    use: 'An alternative plateau classification covering fracture-dislocation patterns.',
    grades: [
      { g: 'Type I', d: 'Split fracture of the medial plateau in the coronal plane.' },
      { g: 'Type II', d: 'Entire condyle fracture, the line starting in the opposite compartment and crossing the tibial eminence.' },
      { g: 'Type III', d: 'Rim avulsion fracture; high rate of associated neurovascular injury.' },
      { g: 'Type IV', d: 'Rim compression injury; usually with contralateral ligament injury.' },
      { g: 'Type V', d: 'Four-part fracture with the tibial eminence separated from the condyles and the shaft.' }
    ],
    src: { ref: HF, ch: 'Ch. 36 Tibial Plateau Fractures' }
  },
  {
    id: 'sanders-calcaneus', name: 'Sanders (calcaneus, CT)', also: ['Sanders', 'calcaneal fracture', 'Essex-Lopresti', 'tongue type', 'joint depression'],
    region: 'lower', site: 'Calcaneus',
    use: 'CT classification by the number and position of articular fragments of the posterior facet on the coronal image showing its widest surface. Lines A, B and C are lateral, middle and medial; up to four pieces (lateral, central, medial, sustentaculum tali).',
    grades: [
      { g: 'Type I', d: 'All nondisplaced fractures, however many fracture lines.' },
      { g: 'Type II', d: 'Two-part posterior facet fractures: IIA, IIB, IIC by the location of the primary line.' },
      { g: 'Type III', d: 'Three-part fractures with a centrally depressed fragment: IIIAB, IIIAC, IIIBC.' },
      { g: 'Type IV', d: 'Four-part, highly comminuted articular fracture.' }
    ],
    notes: ['Essex-Lopresti (mechanism): the talus splits the calcaneus through the posterior facet into sustentacular and tuberosity fragments. A secondary line beneath the facet exiting through the tuberosity gives the tongue-type; one just behind the facet gives the joint depression type.'],
    src: { ref: HF, ch: 'Ch. 39 Calcaneus Fractures' }
  },
  {
    id: 'evans-intertrochanteric', name: 'Evans (intertrochanteric)', also: ['Evans', 'stable unstable intertrochanteric', 'reverse oblique', 'intertrochanteric fracture'],
    region: 'lower', site: 'Intertrochanteric femur',
    use: 'Based on stability before and after reduction: whether an unstable pattern can be converted to a stable reduction.',
    grades: [
      { g: 'Stable', d: 'Posteromedial cortex intact or minimally comminuted, so a stable reduction can be obtained and held.' },
      { g: 'Unstable', d: 'Greater posteromedial comminution; inherently unstable but can become stable if medial cortical opposition is obtained.' },
      { g: 'Reverse oblique', d: 'Inherently unstable because of the tendency for medial displacement of the femoral shaft.' }
    ],
    src: { ref: HF, ch: 'Ch. 30 Intertrochanteric Fractures' }
  },
  {
    id: 'russell-taylor', name: 'Russell-Taylor (subtrochanteric, historical)', also: ['Russell Taylor', 'subtrochanteric fracture', 'piriformis fossa'],
    region: 'lower', site: 'Subtrochanteric femur',
    use: 'Created as a guide to implant choice for first and second generation interlocked and cephalomedullary nails. The book notes it may now be obsolete.',
    grades: [
      { g: 'Type IA', d: 'Piriformis fossa intact; lesser trochanter attached to the proximal fragment.' },
      { g: 'Type IB', d: 'Piriformis fossa intact; lesser trochanter detached from the proximal fragment.' },
      { g: 'Type IIA', d: 'Extends into the piriformis fossa with a stable medial construct (posteromedial cortex).' },
      { g: 'Type IIB', d: 'Comminution of the piriformis fossa and lesser trochanter, with varying shaft comminution.' }
    ],
    src: { ref: HF, ch: 'Ch. 31 Subtrochanteric Fractures' }
  },
  {
    id: 'schenck-knee-dislocation', name: 'Modified Schenck (knee dislocation)', also: ['Schenck', 'KD I', 'KD II', 'KD III', 'KD IV', 'KD V', 'knee dislocation'],
    region: 'lower', site: 'Knee',
    use: 'Anatomic classification: it makes you focus on what is torn, guides treatment, and allows comparison of similar injuries.',
    grades: [
      { g: 'KD I', d: 'PCL-intact knee dislocation with a working PCL and variable collateral involvement (usually lateral).' },
      { g: 'KD II', d: 'Complete bicruciate injury with both collaterals intact (uncommon).' },
      { g: 'KD III', d: 'Both cruciates plus one collateral, medial or lateral.' },
      { g: 'KD IV', d: 'Both cruciates and both collaterals.' },
      { g: 'KD V', d: 'Knee dislocation with a periarticular fracture.' }
    ],
    notes: ['The book also classes knee dislocations descriptively by the direction the tibia moves relative to the femur. Immediate closed reduction is essential, even in the field, and the popliteal space should not be pressed on during or after reduction.'],
    src: { ref: HF, ch: 'Ch. 34 Knee Dislocation (Femorotibial)' }
  },
  {
    id: 'regan-morrey', name: 'Regan and Morrey (coronoid)', also: ['Regan Morrey', 'coronoid fracture', 'terrible triad'],
    region: 'upper', site: 'Coronoid process',
    use: 'Based on the size of the coronoid fragment.',
    grades: [
      { g: 'Type I', d: 'Avulsion of the tip of the coronoid.' },
      { g: 'Type II', d: 'Single or comminuted fragment involving 50% of the coronoid or less.' },
      { g: 'Type III', d: 'Single or comminuted fragment involving more than 50% of the coronoid.' }
    ],
    src: { ref: HF, ch: 'Ch. 18 Elbow Dislocation' }
  },
  {
    id: 'milch-condyle', name: 'Milch (humeral condyle)', also: ['Milch', 'Jupiter low high', 'lateral condyle', 'medial condyle', 'distal humerus'],
    region: 'upper', site: 'Distal humerus',
    use: 'For medial and lateral condylar fractures of the distal humerus. The key is the lateral trochlear ridge. Jupiter calls these low or high by how far the fracture line extends proximally towards the supracondylar region: low is equivalent to Milch I and high to Milch II.',
    grades: [
      { g: 'Type I', d: 'Lateral trochlear ridge left intact with the stable part of the humerus.' },
      { g: 'Type II', d: 'Lateral trochlear ridge is part of the condylar fragment (medial or lateral). Less stable; the radius and ulna may translocate if the capsule and ligaments are disrupted on the opposite side.' }
    ],
    src: { ref: HF, ch: 'Ch. 17 Distal Humerus' }
  },
  {
    id: 'mayfield-perilunate', name: 'Mayfield (perilunate instability)', also: ['Mayfield', 'perilunate dislocation', 'lunate dislocation', 'scapholunate'],
    region: 'upper', site: 'Carpus',
    use: 'Describes the stages through which force travels around the lunate in perilunate injury.',
    grades: [
      { g: 'Stage I', d: 'Starts radially, through the scaphoid body (fracture) or the scapholunate interval (dissociation); scapholunate instability.' },
      { g: 'Stages II to IV', d: 'Force continues ulnarly through the space of Poirier between lunate and capitate, then disrupts the lunotriquetral joint, giving dorsal dislocation of the capitate and carpus relative to the lunate. If the lunate then dislocates volarly out of the lunate fossa it is a lunate dislocation, with the capitate head in the fossa.' }
    ],
    notes: ['Clinical clue in the book: scapholunate or perilunate injuries are tender just distal to Lister tubercle.'],
    src: { ref: HF, ch: 'Ch. 23 Wrist Fractures' }
  },
  {
    id: 'thompson-epstein', name: 'Thompson and Epstein (posterior hip dislocation)', also: ['Thompson Epstein', 'posterior hip dislocation', 'hip dislocation'],
    region: 'lower', site: 'Hip',
    use: 'Classifies posterior hip dislocations by the associated fracture. Hip dislocations are classified by the head-acetabulum relationship and whether a fracture is present.',
    grades: [
      { g: 'Type I', d: 'Simple dislocation, with or without an insignificant posterior wall fragment.' },
      { g: 'Type II', d: 'Dislocation with a single large posterior wall fragment.' },
      { g: 'Type III', d: 'Dislocation with a comminuted posterior wall fragment.' },
      { g: 'Type IV', d: 'Dislocation with fracture of the acetabular floor.' },
      { g: 'Type V', d: 'Dislocation with fracture of the femoral head (Pipkin).' }
    ],
    src: { ref: HF, ch: 'Ch. 27 Hip Dislocations' }
  },
  {
    id: 'pipkin', name: 'Pipkin (femoral head fracture-dislocation)', also: ['Pipkin', 'femoral head fracture'],
    region: 'lower', site: 'Femoral head',
    use: 'Hip dislocation with a femoral head fracture, by the fracture level relative to the fovea and associated injuries.',
    grades: [
      { g: 'Type I', d: 'Fracture inferior to the fovea capitis.' },
      { g: 'Type II', d: 'Fracture superior to the fovea capitis.' },
      { g: 'Type III', d: 'Type I or II with a femoral neck fracture.' },
      { g: 'Type IV', d: 'Type I or II with an acetabular rim fracture.' }
    ],
    notes: ['The book reports Pipkin types I and II have a similar prognosis to a simple dislocation (1% to 10% osteonecrosis if dislocated for under 6 hours).'],
    src: { ref: HF, ch: 'Ch. 28 Femoral Head Fractures' }
  },
  {
    id: 'levine-atlas', name: 'Levine (atlas fractures)', also: ['Jefferson fracture', 'C1 fracture', 'atlas'],
    region: 'spine', site: 'C1',
    use: 'Lists the patterns of atlas fracture.',
    grades: [
      { g: 'Apophysis', d: 'Isolated bony apophysis fracture.' },
      { g: 'Posterior arch', d: 'Isolated posterior arch fracture.' },
      { g: 'Anterior arch', d: 'Isolated anterior arch fracture.' },
      { g: 'Lateral mass', d: 'Comminuted lateral mass fracture.' },
      { g: 'Burst', d: 'Burst (Jefferson) fracture: three or more fragments.' }
    ],
    notes: ['Stable patterns (posterior arch, nondisplaced anterior and posterior ring) may go in a rigid cervical orthosis; less stable patterns (floating lateral mass, burst) may need prolonged halo immobilisation.'],
    src: { ref: HF, ch: 'Ch. 9 Cervical Spine Injuries' }
  },
  {
    id: 'anderson-dalonzo', name: 'Anderson and D’Alonzo (odontoid)', also: ['Anderson D\'Alonzo', 'dens fracture', 'odontoid fracture', 'Grauer'],
    region: 'spine', site: 'C2 odontoid',
    use: 'Three types by level. Type II is further subdivided by displacement and obliquity.',
    grades: [
      { g: 'Type I', d: 'Oblique avulsion of the tip (about 5%); an alar ligament avulsion. If isolated, a cervical orthosis is enough.' },
      { g: 'Type II', d: 'Junction of body and neck (waist); high nonunion rate (36% in the book; myelopathy can follow). Risk factors: age over 50, over 5 mm displacement, posterior displacement. May need odontoid screw or C1-C2 fusion.' },
      { g: 'Type III', d: 'Extends into the cancellous body of C2 and may reach the lateral facets (about 30%).' },
      { g: 'Type IIA', d: 'Subtype of II (Grauer): nondisplaced, no comminution. Note: some texts use \u201cIIA\u201d for an unstable comminuted fracture at the base of the dens, so state which scheme you mean.' },
      { g: 'Type IIB', d: 'Fracture line runs anterosuperior to posteroinferior.' },
      { g: 'Type IIC', d: 'Fracture line runs anteroinferior to posterosuperior, or there is significant comminution.' }
    ],
    notes: ['Grauer IIA/IIB/IIC wording cross-checked with StatPearls (Odontoid Fractures, NCBI Bookshelf NBK441956).'],
    src: { ref: HF, ch: 'Ch. 9 Cervical Spine Injuries' }
  },
  {
    id: 'effendi-levine-hangman', name: 'Levine and Edwards (Effendi): hangman’s fracture', also: ['Effendi', 'hangman', 'traumatic spondylolisthesis of the axis', 'C2 pars'],
    region: 'spine', site: 'C2',
    use: 'Classifies traumatic spondylolisthesis of the axis.',
    grades: [
      { g: 'Type I', d: 'Nondisplaced pars fracture; translation under 3 mm; C2-C3 disc intact; relatively stable. Rigid cervical orthosis for up to 6 weeks.' },
      { g: 'Type IA', d: 'Atypical unstable lateral bending fracture, obliquely displaced, usually one pars, running into the body on the other side.' },
      { g: 'Type II', d: 'Significant angulation at C2-C3, translation over 3 mm; the commonest; unstable; C2-C3 disc disrupted.' },
      { g: 'Type IIA', d: 'Avulsion of the whole C2-C3 disc in flexion, with posterior longitudinal ligament injury and the anterior ligament intact; severe angulation without translation; unstable. Traction is contraindicated.' },
      { g: 'Type III', d: 'Rare: C2-C3 facet dislocation (uni- or bilateral) with a fractured pars; severe angulation and translation; unstable; most commonly associated with spinal cord injury.' }
    ],
    src: { ref: HF, ch: 'Ch. 9 Cervical Spine Injuries' }
  },
  {
    id: 'denis-three-column', name: 'Denis three-column model (thoracolumbar)', also: ['Denis', 'three column', 'burst fracture', 'seat belt', 'Chance fracture', 'fracture-dislocation'],
    region: 'spine', site: 'Thoracolumbar spine',
    use: 'Stability model. Instability exists when any two of the three columns are disrupted; if the middle column is intact the injury is usually stable.',
    grades: [
      { g: 'Anterior column', d: 'Anterior longitudinal ligament, anterior half of the body and anterior annulus.' },
      { g: 'Middle column', d: 'Posterior half of the body, posterior annulus and posterior longitudinal ligament.' },
      { g: 'Posterior column', d: 'Neural arches (pedicles, facets, laminae) and the posterior ligamentous complex.' },
      { g: 'Compression fracture', d: 'Anterior compression; middle none; posterior none (or distraction in severe ones).' },
      { g: 'Burst', d: 'Anterior and middle compression; posterior none or distraction.' },
      { g: 'Seat belt', d: 'Anterior none or compression; middle and posterior distraction.' },
      { g: 'Fracture-dislocation', d: 'All three columns: compression, distraction, rotation and shear.' },
      { g: '1st degree instability', d: 'Mechanical: potential for late kyphosis (severe compression, seat belt injuries).' },
      { g: '2nd degree', d: 'Neurologic: potential for late neurologic injury (burst fracture without deficit).' },
      { g: '3rd degree', d: 'Mechanical and neurologic: fracture-dislocations and severe burst fractures with a deficit.' }
    ],
    notes: ['McAfee: signs of an unstable burst fracture are canal compromise of 50%, more than 15 to 25 degrees of kyphosis, and more than 40% loss of anterior body height.'],
    src: { ref: HF, ch: 'Ch. 10 Thoracic and Lumbar Spine Fractures and Dislocations' }
  },
  {
    id: 'aospine-thoracolumbar', name: 'AOSpine thoracolumbar', also: ['AO Spine', 'AOSpine', 'type A B C', 'A0 A1 A2 A3 A4', 'B1 B2 B3', 'Chance fracture'],
    region: 'spine', site: 'Thoracolumbar spine',
    use: 'Morphology in three categories of increasing instability, plus a grade for neurologic status and key modifiers.',
    grades: [
      { g: 'A0', d: 'Minor injuries such as spinous or transverse process fractures.' },
      { g: 'A1', d: 'Compression fracture of one endplate, posterior cortex not involved.' },
      { g: 'A2', d: 'Compression fracture of both endplates, posterior cortex not involved.' },
      { g: 'A3', d: 'Incomplete burst: one endplate, fracture extends into the posterior cortex.' },
      { g: 'A4', d: 'Complete burst: both endplates with posterior cortex extension.' },
      { g: 'B1', d: 'Flexion-distraction through bone only (Chance fracture), all three columns.' },
      { g: 'B2', d: 'Flexion-distraction with soft tissue posterior tension band failure; may involve two segments (disc, facet capsules, interspinous ligaments).' },
      { g: 'B3', d: 'Hyperextension injury with anterior column distraction failure; often seen in ankylosing spondylitis.' },
      { g: 'C', d: 'Complete disruption of all three columns, bone and soft tissue, with translation or dislocation. The most unstable.' }
    ],
    notes: ['Type A is generally stable: orthosis (for example a Jewett brace) and early walking, or reduction and an extension body cast. Spinal stabilisation is usually done if there is a neurologic deficit. B1 heals better without surgery than B2. Up to 50% of Chance-type injuries have associated abdominal injuries.'],
    src: { ref: HF, ch: 'Ch. 10 Thoracic and Lumbar Spine Fractures and Dislocations' }
  },
  {
    id: 'denis-sacral', name: 'Denis (sacral fractures)', also: ['sacral fracture', 'sacrum zones'],
    region: 'pelvis', site: 'Sacrum',
    use: 'Zones of a sacral fracture relative to the foramina; neurologic injury rises as the fracture goes more medial.',
    grades: [
      { g: 'Zone I', d: 'Lateral to the foramen: about 6% neurologic injury.' },
      { g: 'Zone II', d: 'Through the foramen: about 28%.' },
      { g: 'Zone III', d: 'Medial to the foramen: about 57%.' }
    ],
    notes: ['Roots L2 to S4 are possible, L5 and S1 most commonly. Recovery may take up to 3 years. Decompress the sacral foramen if neural function keeps getting worse.'],
    src: { ref: HF, ch: 'Ch. 25 Pelvis Fractures' }
  },
  {
    id: 'isakos-stiff-shoulder', name: 'ISAKOS stiff shoulder (frozen shoulder terms)', also: ['frozen shoulder', 'adhesive capsulitis', 'periarthritis', 'fifties shoulder', 'stiff shoulder'],
    region: 'upper', site: 'Shoulder',
    use: 'Separates frozen shoulder (primary, idiopathic) from stiff shoulders that have a known cause.',
    grades: [
      { g: 'Primary stiff shoulder', d: 'Called frozen shoulder, and only this. No trauma and no other shoulder disorder; risk factors such as diabetes do not make it secondary.' },
      { g: 'Secondary: intra-articular', d: 'Stiffness after trauma or a disorder inside the joint.' },
      { g: 'Secondary: capsular', d: 'Stiffness from the capsule.' },
      { g: 'Secondary: extra-articular', d: 'Stiffness from a cause outside the joint.' },
      { g: 'Secondary: neurological', d: 'Stiffness from a neurological cause.' }
    ],
    notes: ['ISAKOS Upper Extremity Committee consensus, Amsterdam 2014; the AAOS 1993 split into primary and secondary frozen shoulder was judged contradictory to its own definition.'],
    src: { ref: 'itoi2023', ch: 'Ch. 7 Frozen Shoulder, 1.2 (PDF p. 214)' },
    topic: 'shoulder-examination'
  },
  {
    id: 'vancouver', name: 'Vancouver (periprosthetic femur fracture, hip replacement)', also: ['periprosthetic fracture', 'THA fracture', 'Duncan and Masri'],
    region: 'lower', site: 'Femur around a hip stem',
    use: 'Based on where the fracture is, whether the stem is stable and how much bone is left. A loose stem needs revision.',
    grades: [
      { g: 'A (AG / AL)', d: 'Trochanteric region (greater or lesser). Usually stable and minimally displaced; fix if wide displacement threatens abductor function.' },
      { g: 'B1', d: 'Around or just below the stem, stem stable. Usually internal fixation (plate, cables, strut allograft).' },
      { g: 'B2', d: 'Around or just below the stem, stem loose. Revision arthroplasty plus fixation.' },
      { g: 'B3', d: 'Stem loose and bone stock inadequate. Reconstruction, composite allograft or proximal femoral replacement, chosen by age, defect and function.' },
      { g: 'C', d: 'Well below the stem. Treat as a separate femoral fracture with a plate that bypasses the stem so no new stress riser forms.' }
    ],
    src: { ref: HF, ch: 'Ch. 6 Periprosthetic Fractures' }
  },
  {
    id: 'lewis-rorabeck', name: 'Lewis and Rorabeck (periprosthetic femur fracture, knee replacement)', also: ['supracondylar periprosthetic', 'TKA fracture'],
    region: 'lower', site: 'Distal femur above a knee replacement',
    use: 'Combines fracture displacement and stability of the femoral component.',
    grades: [
      { g: 'I', d: 'Undisplaced; bone-prosthesis interface intact.' },
      { g: 'II', d: 'Displaced; interface intact.' },
      { g: 'III', d: 'Loose or failing femoral component, displaced or not.' }
    ],
    notes: ['Anterior femoral notching over 3 mm weakens the bone; the book suggests considering a stemmed implant if it is found during surgery.'],
    src: { ref: HF, ch: 'Ch. 6 Periprosthetic Fractures' }
  },
  {
    id: 'mirels', name: 'Mirels score (impending pathological fracture, long bone)', also: ['Mirels criteria', 'prophylactic fixation', 'metastasis fracture risk'],
    region: 'lower', site: 'Long bones (pathological lesion)',
    use: 'Scores risk of fracture through a bone metastasis to decide whether to fix prophylactically. Add the four scores.',
    grades: [
      { g: 'Site', d: 'Upper limb 1; lower limb 2; peritrochanteric 3.' },
      { g: 'Pain', d: 'Mild 1; moderate 2; severe (functional) 3.' },
      { g: 'Lesion', d: 'Blastic 1; mixed 2; lytic 3.' },
      { g: 'Size', d: 'Under one third of the bone diameter 1; one to two thirds 2; over two thirds 3.' },
      { g: 'Total', d: '7 or less: irradiate and observe. 8 or more: prophylactic internal fixation.' }
    ],
    notes: ['The book also lists as risk features a proximal femoral lesion of 2.5 cm or more, a lesser trochanter avulsion and persistent pain after radiotherapy.'],
    src: { ref: HF, ch: 'Ch. 5 Pathologic Fractures, Table 5.3' }
  },
  {
    id: 'fielding-c1c2', name: 'Fielding (C1-C2 rotatory subluxation)', also: ['atlantoaxial rotatory subluxation', 'Fielding and Hawkins', 'AARS', 'wink sign'],
    region: 'spine', site: 'C1-C2',
    use: 'Grades rotatory subluxation by the pivot and the atlantodens interval (ADI), which reflects ligament competence.',
    grades: [
      { g: 'I', d: 'Odontoid is the pivot; ADI under 3 mm; transverse ligament intact; no neurological injury (47%).' },
      { g: 'II', d: 'Opposite facet is the pivot; ADI under 5 mm; transverse ligament insufficient (30%).' },
      { g: 'III', d: 'Both joints subluxed forward; ADI over 5 mm; transverse and alar ligaments incompetent.' },
      { g: 'IV', d: 'Rare: both joints subluxed backward.' },
      { g: 'V', d: 'Frank dislocation (Levine and Edwards); extremely rare.' }
    ],
    notes: ['Clues: asymmetric C1 lateral masses with facet narrowing or overlap (wink sign) on the odontoid view; failure of C1 to reposition on dynamic CT means fixed deformity.', 'Early treatment is halter traction and range-of-motion then an orthosis; C1-C2 fusion for fixed rotation with symptoms.'],
    src: { ref: HF, ch: 'Ch. 9 Cervical Spine Injuries' }
  },
  {
    id: 'gartland', name: 'Gartland (supracondylar humerus, child)', also: ['Gartland', 'supracondylar fracture', 'paediatric elbow', 'extension type', 'flexion type'],
    region: 'paeds', site: 'Distal humerus (child)',
    use: 'Based on the degree of displacement. Extension type is 98% of supracondylar fractures in children, flexion type 2%.',
    grades: [
      { g: 'Extension I', d: 'Nondisplaced. Long arm cast or splint at 60 to 90 degrees of flexion for 2 to 3 weeks.' },
      { g: 'Extension II', d: 'Displaced with the posterior cortex intact; may be angulated or rotated. Usually closed reduction and cast; fixation if unstable or if holding the reduction needs excessive flexion with neurovascular risk.' },
      { g: 'Extension III', d: 'Completely displaced, posteromedial or posterolateral. Closed reduction and percutaneous fixation is the standard of care; open reduction for rotational instability, open fractures or neurovascular injury.' },
      { g: 'Flexion I', d: 'Nondisplaced.' },
      { g: 'Flexion II', d: 'Displaced with the anterior cortex intact.' },
      { g: 'Flexion III', d: 'Completely displaced, usually anterolateral.' }
    ],
    src: { ref: HF, ch: 'Ch. 44 Pediatric Elbow' }
  },
  {
    id: 'garden', name: 'Garden (femoral neck)', also: ['Garden', 'femoral neck fracture', 'NOF', 'neck of femur'],
    region: 'lower', site: 'Femoral neck',
    use: 'Based on the degree of valgus displacement. Because reliability between observers is poor, the book says femoral neck fractures are commonly just described as nondisplaced or displaced.',
    grades: [
      { g: 'Type I', d: 'Incomplete or valgus impacted.' },
      { g: 'Type II', d: 'Complete, nondisplaced on AP and lateral views.' },
      { g: 'Type III', d: 'Complete with partial displacement: the trabecular pattern of the head does not line up with the acetabulum.' },
      { g: 'Type IV', d: 'Completely displaced: the head trabeculae are parallel with the acetabular trabeculae.' }
    ],
    notes: ['Nondisplaced: impacted valgus or stress fractures, a much better prognosis. Displaced: any detectable fracture displacement; osteonecrosis in up to 50%.'],
    src: { ref: HF, ch: 'Ch. 29 Femoral Neck Fractures' }
  },
  {
    id: 'winquist-hansen', name: 'Winquist and Hansen (femoral shaft)', also: ['Winquist', 'femoral shaft comminution'],
    region: 'lower', site: 'Femoral shaft',
    use: 'Based on comminution. It dates from before routine statically locked intramedullary nails.',
    grades: [
      { g: 'Type I', d: 'Minimal or no comminution.' },
      { g: 'Type II', d: 'Cortices of both fragments at least 50% intact.' },
      { g: 'Type III', d: '50% to 100% cortical comminution.' },
      { g: 'Type IV', d: 'Circumferential comminution with no cortical contact.' }
    ],
    src: { ref: HF, ch: 'Ch. 32 Femoral Shaft Fractures' }
  },
  {
    id: 'hawkins-talus', name: 'Hawkins (talar neck)', also: ['Hawkins', 'Canale and Kelly', 'talus fracture'],
    region: 'lower', site: 'Talus',
    use: 'Grades talar neck fractures by the joints that are subluxed or dislocated.',
    grades: [
      { g: 'Type I', d: 'Nondisplaced.' },
      { g: 'Type II', d: 'Associated subtalar subluxation or dislocation.' },
      { g: 'Type III', d: 'Associated subtalar and ankle dislocation.' },
      { g: 'Type IV', d: 'Canale and Kelly addition: type III plus talonavicular subluxation or dislocation.' }
    ],
    src: { ref: HF, ch: 'Ch. 40 Talus Fractures' }
  },
  {
    id: 'young-burgess', name: 'Young and Burgess (pelvic ring)', also: ['Young Burgess', 'LC', 'APC', 'VS', 'lateral compression', 'anteroposterior compression', 'vertical shear', 'open book'],
    region: 'pelvis', site: 'Pelvic ring', topic: 'pelvic-trauma',
    use: 'Based on the mechanism of injury, which predicts stability and associated bleeding.',
    grades: [
      { g: 'LC-I', d: 'Sacral compression on the side of impact; transverse pubic rami fractures; stable.' },
      { g: 'LC-II', d: 'Crescent (iliac wing) fracture on the side of impact with variable posterior ligament disruption; vertically stable.' },
      { g: 'LC-III', d: 'LC-I or LC-II on the impact side with a contralateral open-book (APC) injury.' },
      { g: 'APC-I', d: 'Slight widening of the symphysis or anterior sacroiliac joint; posterior ligaments intact.' },
      { g: 'APC-II', d: 'Symphyseal diastasis over 2.5 cm; widened anterior sacroiliac joint; sacrotuberous and sacrospinous ligaments disrupted; posterior sacroiliac ligaments intact; "open book" with rotational instability, vertically stable.' },
      { g: 'APC-III', d: 'Complete sacroiliac disruption with lateral displacement; posterior ligaments disrupted; completely unstable, with the highest rate of vascular injury and blood loss.' },
      { g: 'VS', d: 'Vertical shear: symphyseal diastasis or vertical displacement anteriorly and posteriorly; extreme instability, usually cephaloposterior; high rates of neurovascular injury and haemorrhage.' },
      { g: 'CM', d: 'Combined mechanism; LC/VS the commonest.' }
    ],
    notes: ['The book lists posterior disruption (APC-III, VS, LC-III) as associated with higher mortality.'],
    src: { ref: HF, ch: 'Ch. 25 Pelvis Fractures' }
  },
  {
    id: 'judet-letournel', name: 'Judet-Letournel (acetabulum)', also: ['Letournel', 'Judet', 'acetabular fracture', 'both column', 'posterior wall', 'T-shaped'],
    region: 'pelvis', site: 'Acetabulum',
    use: 'Describes the fracture pattern: five elementary and five associated patterns.',
    grades: [
      { g: 'Elementary', d: 'Posterior wall; posterior column; anterior wall; anterior column; transverse.' },
      { g: 'Associated', d: 'T-shaped; posterior column and posterior wall; transverse and posterior wall; anterior column or wall with posterior hemitransverse; associated both columns.' }
    ],
    notes: [
      'Posterior wall: the ilioischial line is not broken; often with posterior hip dislocation; best seen on the obturator oblique view; marginal impaction is seen in about 25% of posterior fracture-dislocations needing open reduction, best on CT.',
      'Posterior column: the ischium is disrupted and the ilioischial line is broken.'
    ],
    src: { ref: HF, ch: 'Ch. 26 Acetabulum Fractures' }
  },
  {
    id: 'salter-harris', name: 'Salter-Harris (physeal fractures)', also: ['Salter Harris', 'Peterson', 'physis', 'growth plate', 'Thurston-Holland'],
    region: 'paeds', site: 'Physis',
    use: 'Five-part classification of growth plate fractures. Peterson later added two patterns: type I (transverse metaphyseal fracture with a longitudinal extension to the physis) and type VI (partial physeal loss).',
    grades: [
      { g: 'SH I', d: 'Entirely within the physis (Peterson III). Excellent prognosis; X-ray may look normal, so diagnosis is clinical.' },
      { g: 'SH II', d: 'Physis into the metaphysis (Peterson II); the metaphyseal piece is the Thurston-Holland fragment; periosteal hinge intact on that side. Excellent prognosis.' },
      { g: 'SH III', d: 'Physis into the epiphysis and out through the joint surface (Peterson IV). Needs anatomic reduction and fixation without crossing the physis; prognosis guarded.' },
      { g: 'SH IV', d: 'Across epiphysis, physis and metaphysis (Peterson V). Same: anatomic reduction without violating the physis; prognosis guarded.' },
      { g: 'SH V', d: 'Crush injury to the physis; usually diagnosed in retrospect.' }
    ],
    notes: ['Displaced fractures of any type may cause partial or complete growth arrest.'],
    src: { ref: HF, ch: 'Ch. 42 Pediatric Orthopaedic Surgery: General Principles' }
  },
  {
    id: 'delbet', name: 'Delbet (paediatric hip fractures)', also: ['Delbet', 'paediatric femoral neck', 'pediatric hip fracture'],
    region: 'paeds', site: 'Proximal femur (child)',
    use: 'Classifies hip fractures in children by level, which predicts the risk of osteonecrosis.',
    grades: [
      { g: 'Type I', d: 'Transepiphyseal; 8% of paediatric hip fractures; osteonecrosis approaches 100%, especially with dislocation.' },
      { g: 'Type II', d: 'Transcervical; 45% (commonest); 80% displaced; osteonecrosis up to 50%.' },
      { g: 'Type III', d: 'Cervicotrochanteric; 30%; osteonecrosis 20% to 30%.' },
      { g: 'Type IV', d: 'Intertrochanteric; 10% to 15%; fewer complications because the blood supply is more abundant.' }
    ],
    src: { ref: HF, ch: 'Ch. 47 Pediatric Hip Fractures and Dislocations' }
  }
];

export const CLASS_MAP = Object.fromEntries(CLASSIFICATIONS.map((c) => [c.id, c])) as Record<string, Classification>;
