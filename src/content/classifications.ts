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
      { g: 'Type IV', d: 'Definition not captured from the source text.' }
    ],
    notes: ['The same chapter warns that valgus instability may follow type IV fractures, so test the medial collateral ligament, and examine the distal radioulnar joint for an Essex-Lopresti lesion.'],
    flag: 'The type IV line could not be read cleanly from the supplied text. Check it in the book before relying on it.',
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
