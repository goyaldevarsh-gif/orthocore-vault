/**
 * Visual classification tables and "in 10 seconds" boxes for fracture cards.
 * The factory picks these up by topic id. Grades come from the same Handbook chapter as the card;
 * the plan column is the usual first-line choice and stays Draft until a consultant reviews it.
 */
export interface ClassTable { name: string; head: string[]; rows: string[][]; note?: string }

export const CLASSES: Record<string, ClassTable> = {
  'clavicle-fracture': { name: 'Allman groups', head: ['Group', 'Where', 'Usual plan'], rows: [
    ['I', 'Middle third (most common)', 'Sling; fix if shortened, comminuted or displaced in an active adult'],
    ['II', 'Distal third; type II lies medial to the coracoclavicular ligaments', 'Higher nonunion: surgery is considered when displaced'],
    ['III', 'Proximal (medial) third', 'Usually sling; check for chest and mediastinal injury']
  ] },
  'proximal-humerus-fracture': { name: 'Neer parts', head: ['Parts', 'Meaning', 'Usual plan'], rows: [
    ['One-part', 'No fragment displaced over 1 cm or 45 degrees (the majority)', 'Sling, early motion'],
    ['Two-part', 'One segment displaced: surgical neck, greater or lesser tuberosity, anatomical neck', 'Depends on age, bone quality and displacement'],
    ['Three-part', 'Surgical neck plus one tuberosity', 'Fixation in the fit; arthroplasty considered in the frail'],
    ['Four-part', 'Head, both tuberosities and shaft all separated', 'Fixation or arthroplasty; osteonecrosis risk']
  ] },
  'radial-head-fracture': { name: 'Mason (modified)', head: ['Type', 'Meaning', 'Usual plan'], rows: [
    ['I', 'Nondisplaced', 'Sling, early motion'],
    ['II', 'Marginal fracture with displacement', 'Fix if there is a mechanical block'],
    ['III', 'Comminuted whole head', 'Fixation or replacement per consultant'],
    ['IV', 'Any pattern with elbow dislocation', 'Treat the unstable elbow; check the ligaments']
  ] },
  'tibial-plateau-fracture': { name: 'Schatzker', head: ['Type', 'Pattern', 'Remember'], rows: [
    ['I', 'Lateral split', 'Young bone'],
    ['II', 'Lateral split with depression', 'Commonest'],
    ['III', 'Lateral pure depression', 'Check stability on stress'],
    ['IV', 'Medial plateau', 'High energy: look for vascular and ligament injury'],
    ['V', 'Bicondylar', 'Metaphysis still joined to the shaft'],
    ['VI', 'Bicondylar with shaft dissociation', 'High energy, soft tissues decide timing']
  ] },
  'ankle-fracture': { name: 'Weber (Danis-Weber)', head: ['Type', 'Fibula fracture', 'Syndesmosis'], rows: [
    ['A', 'Below the syndesmosis', 'Intact'],
    ['B', 'At the syndesmosis', 'May be injured: stress test'],
    ['C', 'Above the syndesmosis (includes Maisonneuve)', 'Disrupted, medial injury present']
  ], note: 'Lauge-Hansen names the foot position and force: SAD, SER, PAB, PER.' },
  'ac-sc-joint-injury': { name: 'Rockwood (AC joint)', head: ['Type', 'Injury', 'Usual plan'], rows: [
    ['I', 'AC sprain', 'Sling, early motion'],
    ['II', 'AC torn, coracoclavicular intact', 'Non-operative'],
    ['III', 'Both torn: clavicle above the acromion', 'Mostly non-operative; fix in heavy overhead workers'],
    ['IV', 'Clavicle displaced posteriorly into trapezius', 'Surgery'],
    ['V', 'Gross superior displacement with muscle detachment', 'Surgery'],
    ['VI', 'Clavicle below the coracoid (rare)', 'Surgery']
  ] },
  'intertrochanteric-fracture': { name: 'Stable or unstable', head: ['Pattern', 'Posteromedial cortex', 'Implant idea'], rows: [
    ['A1 (stable)', 'Intact', 'Sliding hip screw or nail'],
    ['A2 (unstable)', 'Comminuted posteromedial', 'Nail favoured'],
    ['A3 (reverse oblique)', 'Lateral wall and subtrochanteric extension', 'Nail; a sliding screw slides medially']
  ], note: 'Basicervical fractures behave as intertrochanteric.' },
  'scaphoid-fracture': { name: 'Location and stability', head: ['Site', 'Union', 'Usual plan'], rows: [
    ['Tuberosity / distal', 'Good', 'Cast or splint'],
    ['Waist', 'Moderate', 'Cast if nondisplaced; fix if displaced'],
    ['Proximal pole', 'Poor (blood supply from distal)', 'Fixation often chosen']
  ], note: 'Unstable if over 1 mm displaced, over 10 degrees angulated, comminuted, or scapholunate angle over 60.' },
  'perilunate-injury': { name: 'Mayfield stages', head: ['Stage', 'Ligament injury', 'Picture'], rows: [
    ['I', 'Scapholunate', 'Scapholunate gap'],
    ['II', 'Lunocapitate', 'Capitate off the lunate'],
    ['III', 'Lunotriquetral', 'Perilunate dislocation'],
    ['IV', 'Lunate dislocated volarly', 'Lunate in the carpal tunnel: median nerve at risk']
  ] },
  'paediatric-fracture-principles': { name: 'Salter-Harris', head: ['Type', 'Line of fracture', 'Remember'], rows: [
    ['I', 'Through the physis', 'Separation'],
    ['II', 'Physis plus metaphyseal fragment', 'Commonest'],
    ['III', 'Physis and epiphysis', 'Intra-articular: reduce anatomically'],
    ['IV', 'Epiphysis, physis and metaphysis', 'Intra-articular, growth arrest risk'],
    ['V', 'Crush of the physis', 'Often diagnosed late by growth arrest']
  ] },
  'pelvic-ring-fracture': { name: 'Young-Burgess', head: ['Type', 'Mechanism', 'Stability'], rows: [
    ['LC I', 'Lateral compression: sacral impaction', 'Stable'],
    ['LC II', 'Crescent fracture of the ilium', 'Rotationally unstable'],
    ['LC III', 'Windswept pelvis', 'Unstable'],
    ['APC I', 'Symphysis widening under 2.5 cm', 'Stable'],
    ['APC II', 'Open book, anterior SI widened', 'Rotationally unstable, vertically stable'],
    ['APC III', 'Complete posterior disruption', 'Unstable: severe bleeding'],
    ['VS', 'Vertical shear', 'Unstable']
  ] },
  'talus-fracture': { name: 'Hawkins (neck)', head: ['Type', 'Displacement', 'Osteonecrosis risk'], rows: [
    ['I', 'Undisplaced', 'Low'],
    ['II', 'Subtalar subluxed or dislocated', 'Moderate'],
    ['III', 'Subtalar and ankle dislocated', 'High'],
    ['IV', 'Plus talonavicular dislocation', 'Highest']
  ] },
  'olecranon-fracture': { name: 'Mayo', head: ['Type', 'Meaning', 'Usual plan'], rows: [
    ['I', 'Undisplaced', 'Splint or brace, early motion'],
    ['II', 'Displaced, stable', 'Tension band for simple transverse; plate if oblique or comminuted'],
    ['III', 'Displaced, unstable (fracture-dislocation)', 'Plate; check the coronoid and ligaments']
  ] },
  'distal-radius-fracture': { name: 'Eponyms', head: ['Name', 'Pattern', 'Remember'], rows: [
    ['Colles', 'Dorsal angulation and shortening', 'Commonest'],
    ['Smith', 'Volar angulation (reverse Colles)', 'Unstable, usually fixed'],
    ['Barton', 'Rim fracture with carpal subluxation', 'Fixed: unstable'],
    ['Chauffeur', 'Radial styloid', 'Look for scapholunate injury']
  ] }
};

export const TEN: Record<string, string> = {
  'clavicle-fracture': 'Most clavicle fractures heal in a sling. Fix the shortened, comminuted or displaced ones in active adults, and watch the lateral end.',
  'proximal-humerus-fracture': 'Most are one-part and heal in a sling. Count the parts, check the axillary nerve, and weigh age and bone quality before surgery.',
  'radial-head-fracture': 'Nondisplaced heads need motion, not a cast. Any mechanical block or elbow instability changes the plan.',
  'tibial-plateau-fracture': 'Know the Schatzker type, check the compartments and vessels, and stage surgery by the skin.',
  'ankle-fracture': 'Ask if the ankle is stable: look at the medial side and syndesmosis, not just the fibula.',
  'ac-sc-joint-injury': 'Rockwood I and II heal without surgery; posterior SC dislocation can threaten airway and great vessels.',
  'intertrochanteric-fracture': 'Stable means an intact posteromedial cortex. Reverse oblique needs a nail.',
  'scaphoid-fracture': 'Suspect it with snuffbox tenderness even if the first X-ray is normal. Proximal pole heals poorly.',
  'perilunate-injury': 'A broken Gilula line with a triangular lunate is a perilunate injury. Check the median nerve and call early.',
  'paediatric-fracture-principles': 'Children heal fast and remodel, but the physis is the weak link: Salter-Harris type decides the plan.',
  'pelvic-ring-fracture': 'Unstable pelvic fracture with shock: binder, blood, and call for help before anything else.',
  'talus-fracture': 'Displaced talar neck is urgent; osteonecrosis risk follows the Hawkins type.',
  'olecranon-fracture': 'Cannot extend against gravity means the extensor mechanism is gone: fix it.',
  'distal-radius-fracture': 'Reduce, splint, check the median nerve. Decide surgery from radial length, tilt and the joint surface.'
};

Object.assign(CLASSES, {
  'pilon-fracture': { name: 'Rüedi-Allgöwer', head: ['Type', 'Meaning', 'Remember'], rows: [
    ['I', 'Cleavage fracture, no displacement', 'Best outcome'],
    ['II', 'Displaced, minimal impaction', 'Fix after soft tissues settle'],
    ['III', 'Displaced with articular comminution and metaphyseal impaction', 'Staged: span first, definitive later']
  ] },
  'calcaneus-fracture': { name: 'Sanders (CT)', head: ['Type', 'Posterior facet', 'Remember'], rows: [
    ['I', 'Undisplaced', 'Non-operative'],
    ['II', 'Two parts', 'Often fixed if displaced'],
    ['III', 'Three parts', 'Fixation is hard; outcome guarded'],
    ['IV', 'Four or more parts', 'Poor result; fusion often needed later']
  ], note: 'A flattened Boehler angle tells you the heel has collapsed.' },
  'elbow-dislocation': { name: 'Coronoid (Regan-Morrey)', head: ['Type', 'Fragment', 'Remember'], rows: [
    ['I', 'Tip avulsion', 'Small, but think instability'],
    ['II', 'Up to 50% of coronoid', 'Fix if unstable'],
    ['III', 'Over 50%', 'Fix: key to stability']
  ], note: 'Terrible triad: dislocation, radial head and coronoid fractures.' },
  'forearm-shaft-fracture': { name: 'Bado (Monteggia)', head: ['Type', 'Radial head', 'Ulna'], rows: [
    ['I', 'Anterior dislocation', 'Anterior angulation'],
    ['II', 'Posterior dislocation', 'Posterior angulation'],
    ['III', 'Lateral dislocation', 'Metaphyseal fracture'],
    ['IV', 'Anterior dislocation', 'Both-bone fracture']
  ], note: 'Galeazzi: radial shaft fracture with DRUJ disruption. Both need fixation in adults.' },
  'metatarsal-forefoot-fracture': { name: 'Fifth metatarsal zones', head: ['Zone', 'Where', 'Usual plan'], rows: [
    ['1', 'Tuberosity avulsion (pseudo-Jones)', 'Walking shoe or boot'],
    ['2', 'Metaphyseal-diaphyseal junction (Jones)', 'Cast, or screw in athletes'],
    ['3', 'Proximal diaphyseal stress fracture', 'Often fixed: nonunion risk']
  ] },
  'hip-dislocation': { name: 'Thompson-Epstein', head: ['Type', 'Pattern', 'Remember'], rows: [
    ['I', 'Simple, no or minor fragment', 'Reduce within hours'],
    ['II', 'Single large posterior wall fragment', 'Fix after reduction'],
    ['III', 'Comminuted wall', 'Fix'],
    ['IV', 'Acetabular floor', 'Fix'],
    ['V', 'Femoral head fracture (Pipkin)', 'Urgent consultant plan']
  ], note: 'Reduce a dislocated hip urgently: osteonecrosis risk rises with delay.' },
  'femoral-shaft-fracture': { name: 'Winquist', head: ['Grade', 'Comminution', 'Nail'], rows: [
    ['I', 'Minimal', 'Dynamic locking works'],
    ['II', 'Over half the width intact', 'Statically locked'],
    ['III', 'Less than half intact', 'Statically locked'],
    ['IV', 'No cortical contact', 'Statically locked']
  ] },
  'shoulder-dislocation': { name: 'Direction', head: ['Direction', 'Frequency', 'Remember'], rows: [
    ['Anterior (subcoracoid)', 'Over 95%', 'Axillary nerve and Hill-Sachs lesion'],
    ['Posterior', 'Rare', 'Seizure, electric shock; easy to miss on AP'],
    ['Inferior (luxatio erecta)', 'Very rare', 'Arm held overhead; vascular and nerve injury']
  ] },
  'paediatric-elbow-fractures': { name: 'Lateral condyle (Jakob)', head: ['Stage', 'Meaning', 'Usual plan'], rows: [
    ['I', 'Undisplaced', 'Cast with close follow-up'],
    ['II', 'Moderate displacement', 'Often pinned'],
    ['III', 'Complete displacement with rotation', 'Open reduction and pinning']
  ], note: 'Medial epicondyle trap: it can be trapped in the joint.' },
  'hand-fracture': { name: 'Thumb base', head: ['Name', 'Pattern', 'Remember'], rows: [
    ['Bennett', 'Partial articular with a volar fragment', 'Unstable: fix'],
    ['Rolando', 'Comminuted, complete articular', 'Fix or fixator'],
    ['Boxer (5th neck)', 'Metacarpal neck', 'Accept angulation; check rotation']
  ] }
});

Object.assign(TEN, {
  'pilon-fracture': 'Respect the soft tissues: span first, fix the fibula and articular surface when the skin wrinkles.',
  'calcaneus-fracture': 'Fall from height: check the spine and the other heel. Sanders on CT tells you how bad the joint is.',
  'elbow-dislocation': 'Reduce, check the ligaments and fractures. A terrible triad is a surgical injury.',
  'forearm-shaft-fracture': 'Both-bone fractures are fixed in adults. Always check the elbow and the wrist.',
  'metatarsal-forefoot-fracture': 'Zone 2 and 3 fifth metatarsal fractures heal poorly: send to the clinic.',
  'hip-dislocation': 'A dislocated hip is a surgical emergency: reduce within hours and check the sciatic nerve.',
  'femoral-shaft-fracture': 'Femoral shaft means major blood loss and a nail. Resuscitate first.',
  'shoulder-dislocation': 'Almost all are anterior. Check the axillary nerve before and after reduction.',
  'paediatric-elbow-fractures': 'Look at the fat pads and the radiocapitellar line. Lateral condyle is the one that surprises.',
  'hand-fracture': 'Check rotation and tendon function. Bennett and Rolando need an expert.',
  'cervical-spine-fracture': 'Collar, in-line stabilisation, CT. Odontoid type II in the elderly needs the on-call orthopaedic consultant.',
  'thoracolumbar-spine-fracture': 'Burst or flexion-distraction with a neurological sign is an emergency. Score it with TLICS.',
  'tibial-shaft-fracture': 'Check compartments every few hours. Wound cover and fixation are urgent when the skin is broken.',
  'subtrochanteric-fracture': 'High stress zone: use a cephalomedullary nail and protect the posteromedial support.',
  'patella-fracture': 'If the knee cannot extend against gravity, the extensor mechanism is broken.',
  'hip-fracture-femoral-neck': 'Displaced in the old: arthroplasty. Young and displaced: fix urgently. Operate within 36 hours.',
  'humeral-shaft-fracture': 'Most heal in a functional brace. Always check the radial nerve before and after.',
  'distal-humerus-fracture': 'Two columns, joint surface, ulnar nerve. Plan for stable fixation and early motion.',
  'distal-femur-fracture': 'Look for a coronal Hoffa split and for a knee implant. Locking plate or retrograde nail.',
  'scapula-fracture': 'It signals high energy: look for chest injury. Most heal without surgery.'
});
