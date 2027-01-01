// Rockwood and Green 10e figures added to trauma pages (generated list, edit by hand if needed).
// Each entry: [section id, chapter, figure number, caption]. Files are public/figures/rg-<chapter>-<number>.webp.
export const RG_CH: Record<number, [title: string, authors: string]> = {
  10: ["Principles of Nonoperative Management of Fractures", "Benjamin J. Ollivere and Andrew D. Duckworth"],
  12: ["Principles and Biomechanics of Internal Fixation", "Julius A. Bishop, L. Henry Goodnough, and Michael J. Gardner"],
  19: ["Soft Tissue Coverage for Injuries and Fractures", "Umraz Khan, Michael B. Kelly, Eva O’Grady, and Khalid Al-Hourani"],
  20: ["Principles of Nerve Injuries and Their Management", "Tim E. J. Hems"],
  32: ["Acromioclavicular and Sternoclavicular Joint Injuries", "Jonah Hebert-Davies, Jhase Sniderman, and Aaron Nauth"],
  34: ["Clavicle Fractures", "Sarah Woltz and Michael D. McKee"],
  35: ["Glenohumeral Instability", "Xinning Li, Stephen A. Parada, Josef K. Eichinger, and Richard Ma"],
  36: ["Proximal Humeral Fractures", "Antonio M. Foruria, Natalia Martinez-Catalan, and Joaquin Sanchez-Sotelo"],
  37: ["Humeral Shaft Fractures", "Dominique M. Rouleau, Claire Bastard, Rocio Branes, and Julien Chapleau"],
  39: ["Distal Humerus Fractures", "George S. Athwal and Ryan Gao"],
  40: ["Elbow Dislocations and Terrible Triad Injuries", "Graham J. W. King, Daphne M. Beingessner, and J. Whitcomb Pollock"],
  42: ["Diaphyseal Fractures of the Radius and Ulna", "Philipp N. Streubel and Leonid S. Grossman"],
  43: ["Fractures of the Distal Radius and Ulna", "Marc J. Richard and David S. Ruch"],
  44: ["Carpal Fractures and Dislocations", "Eric R. Wagner, Sanjeev Kakar, and Michael B. Gottschalk"],
  45: ["Hand Fractures and Dislocations", "Michael B. Gottschalk, Philipp N. Streubel, Marco Rizzo, and John T. Capo"],
  47: ["Principles of Spine Trauma Care", "Harry M. Lightsey, Mitchel B. Harris, and Daniel G. Tobert"],
  48: ["Cervical Spine Fractures and Dislocations", "Hai V. Le, Andrew J. Schoenfeld, Wyatt D. Vander Voort, and Christopher M. Bono"],
  49: ["Thoracolumbar Spine Fractures and Dislocations", "Alex Kitto, Owen Edwards, and Chadi Tannoury"],
  50: ["Pelvic Ring Injuries", "Reza Firoozabadi"],
  51: ["Acetabulum Fractures", "Joshua L. Gary and Kevin D. Phelps"],
  52: ["Hip Dislocations and Femoral Head Fractures", "Michael S. Kain and Paul Tornetta III"],
  53: ["Femoral Neck Fractures", "Xavier L. Griffin, Jennifer C. E. Lane, Iain Moppett, and Hannah Seymour"],
  54: ["Trochanteric Hip Fractures", "Martin J. Heetveld and Elvira R. Flikweert"],
  57: ["Femoral Shaft Fractures", "John D. Adams, Jr, and Kyle J. Jeray"],
  58: ["Distal Femur Fractures", "Cory A. Collinge and Lydia G. Roward"],
  60: ["Patellar Fractures and Dislocations and Extensor Mechanism Injuries", "Philip K. Lim, Christen E. Chalmers, and John A. Scolaro"],
  61: ["Knee Dislocations", "James P. Stannard and Jarod A. Richards"],
  62: ["Tibial Plateau Fractures", "Hemil Maniar and Daniel S. Horwitz"],
  63: ["Tibia and Fibula Shaft Fractures", "Bennet Butler, Christina L. Boulton, and Robert V. O’Toole"],
  64: ["Tibial Pilon Fractures", "Roy W. Sanders and Christopher D. Flanagan"],
  65: ["Ankle Fractures", "Timothy O. White and Tom Carter"],
  66: ["Fractures and Dislocations of the Talus", "David W. Sanders and Clayton I. Inculet"],
  67: ["Calcaneus Fractures", "Roy W. Sanders and Christopher D. Flanagan"],
  68: ["Fractures and Dislocations of the Midfoot and Forefoot", "Kaan Irgit, Thomas A. Schildhauer, Martin F. Hoffmann, and Robert F. Ostrum"]
};

export const RG_FIGS: Record<string, [sec: string, ch: number, n: number, caption: string][]> = {
  'trauma-ac-joint-guide': [
    ['grades', 32, 19, "Schematic drawings of the AC joint injury types: ligament sprain, AC tear with partial and complete coracoclavicular tear, and the displaced variants."],
    ['grades', 32, 9, "Zanca view: the beam is tilted 10° cephalad to see the AC joint without the spine of the scapula overlapping it."],
    ['grades', 32, 10, "Measuring AC joint displacement on a Zanca view with both sides on one film, compared with the normal shoulder."],
    ['rg-steps', 32, 40, "Coracoclavicular ligament reconstruction: patient positioning with the shoulder free and the scapula supported."],
    ['rg-steps', 32, 42, "Tunnel positions are measured and marked on the clavicle and coracoid before drilling."],
    ['rg-steps', 32, 43, "The graft is looped around the coracoid base and passed through the clavicle tunnels."],
    ['scj', 32, 4, "Mechanisms of anterior and posterior sternoclavicular dislocation."],
    ['scj', 32, 15, "Serendipity (cephalic tilt) view: positioning for both sternoclavicular joints."],
    ['scj', 32, 33, "Closed reduction of a posterior sternoclavicular dislocation: supine with a sandbag between the shoulders, traction on the arm, then extension."]
  ],
  'trauma-clavicle-guide': [
    ['classify', 34, 13, "Robinson classification of clavicle fractures."],
    ['classify', 34, 5, "Muscle and gravity forces on a fractured clavicle: the shoulder drops, shortens and rotates inwards, the medial fragment rides up."],
    ['first', 34, 11, "Added value of a tilted view: a standard AP film compared with a cephalic-tilt view of the same clavicle."],
    ['first', 34, 18, "Where the subclavian artery and vein lie behind the midshaft of the clavicle; this is why drilling is done carefully."],
    ['surgery', 34, 24, "A completely displaced transverse midshaft fracture treated with a lockable intramedullary nail, before and after."],
    ['surgery', 34, 22, "Intramedullary fixation with a headed, distally threaded pin."],
    ['surgery', 34, 32, "A lateral clavicle fracture with dislocation fixed with a precontoured lateral plate."]
  ],
  'trauma-prox-humerus-guide': [
    ['anatomy', 36, 11, "The classic cleavage planes between the four parts of the proximal humerus."],
    ['classify', 36, 3, "The trauma series: Grashey AP, scapular Y and axillary views of the shoulder."],
    ['classify', 36, 12, "Neer classification of proximal humerus fractures, with how common each type is and the average age."],
    ['classify', 36, 13, "Mayo/FJD classification: patterns to consider for surgery shown in red."],
    ['classify', 36, 18, "Varus posteromedial fracture, with and without a tuberosity fracture."],
    ['classify', 36, 20, "Valgus fracture with an associated greater tuberosity fracture."],
    ['plating', 36, 28, "Deltopectoral approach: skin incision, the interval, and the interval developed."],
    ['plating', 36, 29, "Deltoid-split approach from the tip of the acromion, with the stay suture 5 cm distal to protect the axillary nerve."],
    ['plating', 36, 33, "First step of plating: traction sutures at the cuff–tuberosity junction."],
    ['plating', 36, 34, "Varus posteromedial fracture: K-wires in the head used as joysticks to reduce it."],
    ['plating', 36, 35, "Valgus fracture: an elevator through the fracture site lifts the impacted head under fluoroscopy."]
  ],
  'trauma-humeral-shaft-guide': [
    ['first', 37, 8, "OTA/AO classification of humeral shaft fractures."],
    ['first', 37, 4, "The Holstein–Lewis fracture: a distal third spiral fracture in which the radial nerve can be trapped."],
    ['first', 37, 3, "Clinical picture of a radial nerve palsy: wrist drop."],
    ['first', 37, 9, "Neurovascular anatomy of the upper arm."],
    ['first', 37, 10, "Non-operative options: Velpeau bandage, U-slab, hanging cast and functional brace."],
    ['surgery', 37, 12, "Anterolateral approach to the humerus: incision and retraction."],
    ['surgery', 37, 14, "Posterior approach to the distal humerus."],
    ['surgery', 37, 20, "Anterior minimally invasive plating (MIPO) of the humerus."],
    ['surgery', 37, 25, "Antegrade nailing of a proximal shaft fracture: entry portal and nail insertion."]
  ],
  'trauma-shoulder-dislocation-guide': [
    ['diagnose', 35, 10, "Anterior apprehension test, done supine."],
    ['diagnose', 35, 15, "Radiographic views: AP, Grashey true AP and scapular Y views of the shoulder."],
    ['diagnose', 35, 17, "Scapular Y view and Velpeau axillary view."],
    ['diagnose', 35, 22, "Bipolar bone loss: CT showing both glenoid bone loss and a Hill–Sachs humeral head defect."],
    ['diagnose', 35, 25, "OTA classification of glenohumeral instability by direction."]
  ],
  'trauma-shoulder-posterior-guide': [
    ['post', 35, 12, "The posterior jerk test, done sitting."],
    ['post', 35, 18, "Modified Velpeau axillary view for a painful shoulder."],
    ['post', 35, 39, "Arthroscopic posterior labral repair in the beach chair position."],
    ['post', 35, 42, "Open posterior Bankart or capsular shift: patient position and incision."]
  ],
  'trauma-distal-humerus-guide': [
    ['assess', 39, 13, "The median, ulnar and radial nerves cross the elbow; test each before and after surgery."],
    ['classify', 39, 3, "OTA/AO classification of distal humerus fractures."],
    ['classify', 39, 4, "Mehne and Matta classification of distal humerus fractures."],
    ['classify', 39, 5, "The medial and lateral columns support the articular segment (the triangle of fixation)."],
    ['rg-steps', 39, 17, "Olecranon osteotomy: posterior incision and chevron osteotomy."],
    ['rg-steps', 39, 19, "Paratricipital approach through a posterior incision."],
    ['rg-steps', 39, 21, "Triceps-splitting approach (Campbell)."],
    ['rg-steps', 39, 22, "Triceps-reflecting anconeus pedicle (TRAP) approach."]
  ],
  'trauma-radial-head-guide': [
    ['class', 40, 6, "The non-articular portion of the radial head (the safe zone) where a plate may be applied."],
    ['rg-steps', 40, 8, "Kocher approach between the anconeus and extensor carpi ulnaris."]
  ],
  'trauma-olecranon-guide': [
    ['class', 40, 20, "Mayo classification of olecranon fractures."],
    ['choose', 40, 23, "Transolecranon fracture-dislocation."],
    ['fix', 40, 21, "Tension band fixation: two K-wires engage the far cortex and a figure-of-eight wire is tightened."],
    ['fix', 40, 22, "A simple olecranon fracture without dislocation, before and after open reduction and plate fixation."]
  ],
  'trauma-elbow-dislocation-guide': [
    ['reduce', 40, 2, "A simple elbow dislocation, and the closed reduction done under conscious sedation."],
    ['classify', 40, 1, "Elbow dislocation is thought to progress from lateral to medial as the soft tissues tear."],
    ['classify', 40, 13, "O'Driscoll classification of coronoid fractures."],
    ['classify', 40, 16, "Terrible triad injury: elbow dislocation with radial head and coronoid fractures."],
    ['surgery', 40, 4, "Lateral collateral ligament repair through bone tunnels at the centre of the capitellum."],
    ['surgery', 40, 14, "Three medial approaches to fix the coronoid."]
  ],
  'trauma-forearm-ring-guide': [
    ['ring', 42, 13, "Soft tissue connections between the radius and ulna: the interosseous membrane."],
    ['ring', 42, 14, "Measuring the radial bow on a forearm film."],
    ['galeazzi', 42, 7, "Galeazzi fracture-dislocation: distal radial shaft fracture with distal radioulnar joint disruption."],
    ['henry', 42, 25, "Anterior (Henry) approach to the radius."],
    ['henry', 42, 26, "Posterior (Thompson) approach to the radius."]
  ],
  'trauma-both-bones-guide': [
    ['plan', 42, 4, "A both-bone forearm fracture at the same level, before and after plating."],
    ['plan', 42, 24, "Surgical approach to the ulna."],
    ['plan', 42, 29, "A both-bone forearm fracture: before and after closed reduction and closed nailing."],
    ['nightstick', 42, 3, "Nightstick fracture: an isolated, minimally displaced ulna shaft fracture."],
    ['nightstick', 42, 19, "A functional brace made for a non-displaced ulna shaft fracture."]
  ],
  'trauma-monteggia-guide': [
    ['bado', 42, 12, "Bado's classification of Monteggia fractures."],
    ['bado', 42, 5, "Monteggia fracture-dislocation with apex-anterior ulna deformity and radial head dislocation."],
    ['fix', 42, 30, "Monteggia fracture-dislocation fixed with plate and screws."]
  ],
  'trauma-dr-fracture-guide': [
    ['patterns', 43, 4, "OTA/AO classification of distal radius and ulna fractures."],
    ['decide', 43, 5, "Agee manoeuvre: traction, then palmar translation and flexion with the thumb on the lunate."],
    ['rg-steps', 43, 8, "A serrated bone-holding clamp on the radial shaft helps to centre the plate during volar plating."],
    ['rg-steps', 43, 9, "A needle as soft tissue protector and wire guide for a K-wire."],
    ['rg-steps', 43, 12, "Volar locking plate for a distal radius fracture, before and after."]
  ],
  'trauma-dr-treatment-guide': [
    ['surgery', 43, 15, "Spanning plate fixed to the metacarpal and clamped to the radius, then reduced with elbow flexion, traction and supination."],
    ['surgery', 43, 16, "Passive flexion of the digits confirms that the spanning plate is not too tight."],
    ['surgery', 43, 18, "Mini-fragment T-plate with a tension band for an unstable distal ulna fracture."]
  ],
  'trauma-wrist-xray-guide': [
    ['angles', 43, 1, "Dorsal tangential view to see screw tips through the dorsal cortex."],
    ['angles', 43, 2, "Radial height, inclination and tilt measured on AP and lateral films."],
    ['angles', 43, 3, "Measuring the teardrop angle with the arc method."],
    ['angles', 43, 10, "Sigmoid notch view: a true AP of the distal radius."],
    ['carpus', 44, 12, "Gilula lines: three smooth arcs on a normal AP wrist."],
    ['carpus', 44, 13, "Carpal height ratio (L2/L1)."],
    ['carpus', 44, 14, "Scapholunate angle between the scaphoid axis and a line perpendicular to the lunate."]
  ],
  'trauma-scaphoid-guide': [
    ['diagnosis', 44, 10, "The four scaphoid views: PA, true lateral, radial oblique and ulnar oblique."],
    ['diagnosis', 44, 11, "Ziter view: an additional view that helps diagnose scaphoid fractures."],
    ['diagnosis', 44, 17, "Blood supply of the scaphoid: two vascular pedicles, mostly from distal to proximal."],
    ['diagnosis', 44, 21, "Herbert and Fisher classification of scaphoid fractures."],
    ['treatment', 44, 25, "Percutaneous screw fixation of a scaphoid waist fracture."],
    ['treatment', 44, 27, "Screw fixation of a proximal pole fracture."],
    ['treatment', 44, 32, "Russe bone graft technique for a scaphoid nonunion."]
  ],
  'trauma-perilunate-guide': [
    ['read', 44, 15, "Carpal instability: normal alignment compared with DISI and VISI patterns."],
    ['mayfield', 44, 35, "Mayfield stages of progressive perilunar instability."],
    ['mayfield', 44, 44, "Different types of perilunate dislocation and fracture-dislocation."],
    ['surgery', 44, 47, "Volar exposure through an extended carpal tunnel release incision to reach the palmar ligaments in a perilunate injury."],
    ['surgery', 44, 48, "Fluoroscopy of a diamond K-wire configuration for stout control of the midcarpus."]
  ],
  'trauma-carpal-tunnel-guide': [
    ['carpals', 44, 1, "The wrist is two rows of bones that move and transfer force."],
    ['carpals', 44, 2, "Extrinsic palmar and dorsal ligaments of the carpus."]
  ],
  'trauma-metacarpal-guide': [
    ['neck', 45, 58, "Pseudoclawing: the imbalance of MP hyperextension and PIP flexion."],
    ['neck', 45, 59, "Retrograde cross pins for a metacarpal fracture with dorsal angulation."],
    ['base', 45, 61, "Metacarpal base fractures."],
    ['base', 45, 69, "Patterns of thumb metacarpal base intra-articular fractures (Bennett, Rolando)."],
    ['base', 45, 70, "Bennett fracture: the abductor pollicis longus displaces the shaft."]
  ],
  'trauma-phalanx-dislocation-guide': [
    ['frac', 45, 1, "Distal phalanx fracture shapes: longitudinal split, transverse shaft, tuft and others."],
    ['frac', 45, 10, "Deforming forces on middle phalanx fractures: the pull of the tendons shapes the displacement."],
    ['frac', 45, 35, "Clinical malrotation: check for scissoring when the fingers are flexed."],
    ['disloc', 45, 11, "PIP joint stability falls as the volar base fracture gets larger."],
    ['disloc', 45, 33, "Rotatory PIP joint dislocation."],
    ['disloc', 45, 52, "Thumb UCL stress views compared with the normal side."]
  ],
  'trauma-pelvic-ring-guide': [
    ['anatomy', 50, 24, "Bony pelvis with the landmarks: ASIS, AIIS, pubic tubercle, ischial spine and others."],
    ['anatomy', 50, 26, "Ligament structures of the pelvis, with the left hemipelvis made transparent."],
    ['anatomy', 50, 27, "Neurovascular structures within the pelvis."],
    ['classify', 50, 10, "Direction of the x-ray beam for the inlet and outlet projections."],
    ['classify', 50, 21, "CT of a zone I sacral fracture: lateral to the foramen."],
    ['classify', 50, 22, "CT of a zone II sacral fracture: through the foramen."],
    ['classify', 50, 23, "CT of a zone III sacral fracture: through the S1 body and central canal."],
    ['resus', 50, 38, "Provisional reduction techniques for closing down APC-type injuries."],
    ['fix', 50, 66, "Lateral sacral fluoroscopy showing the safe zone for a sacroiliac screw."],
    ['fix', 50, 68, "Technique for iliosacral screw placement: K-wire on inlet and outlet views."],
    ['fix', 50, 70, "Farabeuf clamp placed over screws to reduce the symphysis or SI joint."],
    ['rg-steps', 50, 49, "Percutaneous placement of an antegrade anterior column screw."],
    ['rg-steps', 50, 56, "Anterior approach to the SI joint."]
  ],
  'trauma-acetabulum-guide': [
    ['read', 51, 7, "The acetabulum is supported by two columns in the shape of an inverted Y."],
    ['read', 51, 9, "Radiographic lines of the acetabulum on AP, obturator oblique and iliac oblique views."],
    ['classify', 51, 16, "Letournel classification of acetabular fractures."],
    ['classify', 51, 24, "Transverse fracture subgroups: infratectal, juxtatectal and transtectal."],
    ['classify', 51, 29, "The gull wing sign: impaction of the acetabular roof, a poor prognostic sign."],
    ['classify', 51, 40, "An algorithm to help classify the fracture."],
    ['choose', 51, 14, "Dynamic examination of hip stability under anaesthesia."],
    ['approaches', 51, 45, "Kocher–Langenbeck approach."],
    ['approaches', 51, 50, "Ilioinguinal approach."],
    ['approaches', 51, 53, "Iliofemoral approach."],
    ['approaches', 51, 60, "Modified Stoppa intrapelvic approach."],
    ['rg-steps', 51, 44, "Instruments available for acetabular fracture reduction: pointed clamps, Farabeuf, Jungbluth and more."]
  ],
  'trauma-hip-dislocation-guide': [
    ['native', 52, 1, "The position of the hip during axial loading determines the type of injury."],
    ['native', 52, 18, "The Allis reduction technique for posterior hip dislocations."],
    ['native', 52, 19, "The Allis manoeuvre for anterior hip dislocations."],
    ['pipkin', 52, 8, "Pipkin classification of hip dislocation with femoral head fracture."],
    ['pipkin', 52, 9, "Brumback classification of hip dislocations with femoral head fractures."],
    ['pipkin', 52, 11, "The femoral head fracture line is typically 25 to 45 degrees off the coronal axis."],
    ['rg-steps', 52, 30, "Smith-Petersen (direct anterior) and Watson-Jones (anterolateral) approaches to the hip."],
    ['rg-steps', 52, 41, "Trochanteric osteotomy for surgical dislocation of the hip."],
    ['rg-steps', 52, 42, "Z-shaped capsulotomy for a surgical dislocation."]
  ],
  'trauma-hip-fracture-guide': [
    ['read', 53, 9, "Vascular anatomy of the femoral head and neck."],
    ['classify', 53, 4, "Garden classification of femoral neck fractures."],
    ['classify', 53, 5, "Pauwels classification: based on the angle of the fracture line."],
    ['classify', 53, 6, "OTA/AO classification of femoral neck fractures."],
    ['classify', 54, 1, "Basic classification of proximal femur fractures."],
    ['classify', 54, 2, "Classification of trochanteric hip fractures (A1, A2, A3)."],
    ['choose', 53, 13, "Garden alignment index: 160 to 180 degrees on both AP and lateral images is acceptable."],
    ['tech', 54, 22, "Patient on the fracture table: injured leg in traction, uninjured leg flexed and abducted."],
    ['tech', 54, 23, "Fracture reduction: never fix the fracture in varus; traction pulls it out to slight valgus first."],
    ['tech', 54, 15, "Proper position of a sliding hip screw in an A1 trochanteric fracture."],
    ['tech', 54, 29, "Method to calculate the tip-to-apex distance."],
    ['tech', 54, 33, "Cut-out of a cephalomedullary nail lag screw after varus collapse: the screw no longer slides and acts as a fixed implant."]
  ],
  'trauma-femoral-shaft-guide': [
    ['first', 57, 2, "An emergency (Hare-type) traction splint."],
    ['first', 57, 3, "Winquist–Hansen classification of femoral shaft fractures."],
    ['first', 57, 7, "Expected deformity from muscle attachments at each level of the fracture."],
    ['choose', 57, 4, "Association for the Study of Internal Fixation (AO) classification of femoral shaft fractures."],
    ['choose', 57, 14, "Supine position for closed nailing on a fracture table."],
    ['choose', 57, 16, "Lateral position for closed nailing on a fracture table."],
    ['nail', 57, 17, "Temporary Schanz pins used as joysticks to reduce the fracture."],
    ['nail', 57, 20, "Checking rotation by comparing cortical widths."],
    ['nail', 57, 22, "Entry location and direction for a piriformis nail."],
    ['nail', 57, 27, "Starting point for a trochanteric entry nail: AP and lateral."],
    ['nail', 57, 30, "The starting point for a retrograde nail confirmed under imaging."],
    ['other', 57, 12, "Femoral plating for a simple fracture pattern: plate length and screw density."]
  ],
  'trauma-distal-femur-guide': [
    ['classify', 58, 1, "Typical distal femur fracture pattern and the deforming muscle forces."],
    ['classify', 58, 3, "OTA/AO classification of distal femur fractures."],
    ['choose', 58, 6, "Distal femur fracture treated with a 95-degree angled blade plate."],
    ['choose', 58, 8, "Distal femur fracture treated with a LISS locking plate."],
    ['plating', 58, 18, "Modern locking plate on the distal femur: plate position and screw placement."],
    ['plating', 58, 20, "Applying a 95-degree blade plate more accurately with a summation pin; misapplication predictably causes deformity."],
    ['rg-steps', 58, 12, "Operative set-up for distal femur fracture surgery."],
    ['rg-steps', 58, 13, "Lateral open approach to the distal femur."],
    ['rg-steps', 58, 14, "Anterolateral approach to the articular distal femur."],
    ['rg-steps', 58, 16, "Medial approach to the distal femur, sparing the vastus medialis."]
  ],
  'trauma-knee-dislocation-guide': [
    ['anatomy', 61, 11, "Medial-side structures of the knee."],
    ['anatomy', 61, 14, "Posterolateral anatomy of the knee."],
    ['anatomy', 61, 19, "Popliteal artery anatomy."],
    ['first', 61, 9, "Ankle–brachial index measurement."],
    ['first', 61, 3, "Irreducible knee dislocation with medial skin dimpling."],
    ['first', 61, 8, "Fluoroscopic varus stress imaging of a normal joint and a lateral joint opening."],
    ['choose', 61, 20, "External fixator placed to maintain knee joint reduction."],
    ['single', 61, 38, "Anatomic fibular collateral ligament and posterolateral corner reconstruction."],
    ['single', 61, 41, "Preferred reconstructions of ACL, PCL, posteromedial and posterolateral corners."]
  ],
  'trauma-extensor-mechanism-guide': [
    ['assess', 60, 3, "Patellar height: the patellar tendon length should approximate the patellar length."],
    ['repair', 60, 10, "Acute quadriceps tendon repair."],
    ['repair', 60, 11, "Suture technique of patellar tendon repair."],
    ['repair', 60, 12, "Suture anchor repair of the patellar tendon."]
  ],
  'trauma-patella-guide': [
    ['fracture', 60, 4, "Descriptive classification of patellar fractures."],
    ['fracture', 60, 5, "Arterial blood supply of the patella."],
    ['tension', 60, 6, "Patellar fracture fixation constructs: standard tension band, modified tension band and others."],
    ['tension', 60, 9, "Modified tension band wiring through cannulated screws."],
    ['choose', 60, 8, "Modified minifragment plate fixation of a comminuted open patella fracture."]
  ],
  'trauma-tibial-plateau-guide': [
    ['classify', 62, 10, "Schatzker classification of tibial plateau fractures."],
    ['classify', 62, 19, "Luo's three-column concept."],
    ['classify', 62, 20, "Hohl and Moore classification of tibial plateau fractures."],
    ['choose', 62, 24, "Proper AP (15-degree caudal tilt) and lateral views to confirm the articular reduction."],
    ['choose', 62, 30, "Anteriorly based temporising external fixator for soft tissue management before definitive fixation."],
    ['approach', 62, 33, "Positioning for lateral tibial plateau fixation with a wedge-shaped positioner."],
    ['approach', 62, 34, "Anterolateral approach and location for plate placement (specimen)."],
    ['approach', 62, 38, "Anterolateral and posteromedial skin incisions and the skin bridge."],
    ['approach', 62, 40, "Posterolateral approach: superficial and deep dissection in a cadaver."],
    ['rg-steps', 62, 23, "Submeniscal arthrotomy with femoral distractor gives excellent articular visualisation."],
    ['rg-steps', 62, 25, "A 3.5-mm plate with rafting screws for subchondral support."],
    ['rg-steps', 62, 26, "Antiglide plate to buttress a posterior fragment."]
  ],
  'trauma-tibial-shaft-guide': [
    ['first', 63, 4, "Tscherne classification of closed fractures."],
    ['first', 63, 5, "The four compartments of the leg."],
    ['choose', 63, 9, "A patellar tendon-bearing cast."],
    ['nail', 63, 12, "Set-up for infrapatellar intramedullary nailing of the tibia."],
    ['nail', 63, 15, "Starting point too medial or too lateral: the wrong reaming channel."],
    ['nail', 63, 17, "Suprapatellar set-up for tibial nailing."],
    ['nail', 63, 18, "Correct nail starting point: medial to the lateral tibial spine on the AP view."],
    ['nail', 63, 23, "Perfect circles: true lateral of the distal screw hole for interlocking."],
    ['other', 63, 26, "Distal tibia fracture treated with a medial plate."],
    ['other', 63, 31, "A temporary external fixator holds the reduction while nailing (\"traveling traction\")."],
    ['other', 63, 37, "Clamp through small percutaneous incisions to help reduce the fracture."]
  ],
  'trauma-pilon-fracture-guide': [
    ['classify', 64, 6, "Rüedi–Allgöwer classification of tibial plafond fractures."],
    ['classify', 64, 7, "The three major types of distal tibia fractures in the OTA/AO classification."],
    ['classify', 64, 11, "Column theory of the distal tibial pilon."],
    ['choose', 64, 14, "Highly comminuted 43C fracture treated with a spanning external fixator then definitive fixation."],
    ['choose', 64, 16, "Full-thickness skin slough after long parallel incisions, even though the skin bridge between them was adequate."],
    ['approach', 64, 17, "Standard anteromedial approach."],
    ['approach', 64, 19, "Anterolateral approach."],
    ['approach', 64, 20, "Posterolateral approach."],
    ['approach', 64, 21, "Posteromedial approach."]
  ],
  'trauma-ankle-fracture-guide': [
    ['classify', 65, 3, "The tibiofibular syndesmotic ligaments."],
    ['first', 65, 14, "Radiographic measurements of the ankle."],
    ['first', 65, 15, "The ball sign on the AP view."],
    ['first', 65, 19, "Gravity stress view: lateral decubitus with the ankle hanging."],
    ['technique', 65, 22, "Tension band wiring of the medial malleolus."],
    ['technique', 65, 23, "Fibular intramedullary nailing technique."],
    ['technique', 65, 24, "Percutaneous fixation of the posterior malleolus."]
  ],
  'trauma-talus-guide': [
    ['classify', 66, 16, "Hawkins classification of talar neck fractures."],
    ['classify', 66, 17, "The three zones of the talus: body, neck and head."],
    ['classify', 66, 20, "Vascular anatomy of the talus."],
    ['reduce', 66, 11, "Canale and Kelly view of the foot."],
    ['reduce', 66, 12, "Intraoperative fluoroscopic views to check the reduction."],
    ['choose', 66, 24, "Medial incision for treatment of talar neck and body fractures."],
    ['choose', 66, 29, "Medial malleolar osteotomy for a talar neck or body fracture."],
    ['disloc', 66, 49, "Lateral subtalar dislocation irreducible by closed means because of an impacted structure."],
    ['disloc', 66, 50, "Medial subtalar dislocation with the foot in plantarflexion."]
  ],
  'trauma-calcaneus-guide': [
    ['classify', 67, 1, "Mechanism of injury according to Essex-Lopresti: joint depression and tongue types."],
    ['classify', 67, 7, "Anatomic angles for evaluating fracture displacement and reduction (Böhler and Gissane)."],
    ['classify', 67, 9, "Sanders classification of calcaneus fractures."],
    ['choose', 67, 13, "Modified sinus tarsi approach."],
    ['rg-steps', 67, 12, "Essex-Lopresti technique as modified by Tornetta: guide pins and reduction."],
    ['rg-steps', 67, 14, "ORIF of a displaced intra-articular fracture through an extensile lateral approach."],
    ['rg-steps', 67, 19, "Lateral positioning and the matching fluoroscopic view."],
    ['rg-steps', 67, 20, "Reduction sequence when securing and applying the plate."]
  ],
  'trauma-midfoot-lisfranc-guide': [
    ['midfoot', 68, 1, "Ligament structure of the midfoot."],
    ['midfoot', 68, 3, "Classification of navicular fractures."],
    ['lisfranc', 68, 2, "Three-column system of the tarsometatarsal joint complex."],
    ['lisfranc', 68, 19, "Lisfranc ligament bundles: dorsal, interosseous and plantar."],
    ['lisfranc', 68, 24, "Clinical tests for a tarsometatarsal joint injury: the squeeze test and others."],
    ['lisfranc', 68, 26, "The fleck sign on an AP foot x-ray after a Lisfranc injury."],
    ['lisfranc', 68, 30, "Quénu and Küss classification of tarsometatarsal injuries."],
    ['choose', 68, 33, "A pointed reduction clamp placed on the medial side of the medial cuneiform under fluoroscopy."]
  ],
  'trauma-forefoot-guide': [
    ['metatarsal', 68, 40, "Anatomy of the fifth metatarsal."],
    ['metatarsal', 68, 43, "The three zones of proximal fifth metatarsal fractures."],
    ['compartment', 68, 58, "The plantar compartments of the foot."],
    ['compartment', 68, 59, "Recommended method of foot fasciotomy."],
    ['rg-steps', 68, 45, "Tension band wiring of a displaced fifth metatarsal base fracture."]
  ],
  'trauma-foot-assess-guide': [
    ['anatomy', 68, 18, "The keystone formation of the midfoot arch (illustration and radiograph)."]
  ],
  'trauma-spine-first-guide': [
    ['first', 47, 3, "NEXUS criteria compared with the Canadian C-spine rule."],
    ['clear', 47, 2, "Lateral cervical radiograph: the cervicothoracic junction is often not seen."],
    ['cord', 47, 1, "ASIA standards worksheet for the neurological examination."]
  ],
  'trauma-spine-cervical-guide': [
    ['read', 48, 1, "Power's ratio: basion to posterior arch of C1 over opisthion to anterior arch of C1."],
    ['read', 48, 3, "The atlanto-dens interval."],
    ['read', 48, 7, "Radiographic lines and measurements on a lateral cervical spine film."],
    ['upper', 48, 34, "Classification of occipitoatlantal dislocations."],
    ['upper', 48, 38, "Classification of occipital condyle fractures."],
    ['upper', 48, 39, "Anderson and D’Alonzo classification of odontoid fractures."],
    ['upper', 48, 40, "Classification of C2 hangman’s fractures (traumatic spondylolisthesis)."],
    ['subaxial', 48, 23, "Gardner-Wells tongs can be used to reduce fractures and dislocations."],
    ['subaxial', 48, 24, "Reduction manoeuvre for a unilateral facet dislocation."],
    ['subaxial', 48, 42, "The five stages of compression-flexion injuries."],
    ['subaxial', 48, 43, "The three stages of vertical compressive injuries."],
    ['subaxial', 48, 44, "The four stages of distractive-flexion injuries."]
  ],
  'trauma-spine-thoracolumbar-guide': [
    ['ao', 49, 17, "Revised AOSpine thoracolumbar fracture classification."],
    ['ao', 49, 14, "Denis three-column model of spinal stability."],
    ['tlics', 49, 15, "Treatment algorithm for thoracolumbar injuries according to TLICS."],
    ['tlics', 49, 16, "Load-sharing classification for thoracolumbar fractures."],
    ['minor', 49, 8, "Radiographic method for evaluating deformity in a thoracolumbar fracture."]
  ],
  'trauma-reduction-guide': [
    ['when', 10, 7, "Three-point fixation: the intact soft tissue hinge holds a valgus-angulated fracture in the cast."],
    ['when', 10, 8, "Use of an intact soft tissue hinge and three-point fixation in a distal radius fracture."],
    ['steps', 10, 12, "Wedging a cast to straighten a diaphyseal fracture of the tibia and fibula."]
  ],
  'trauma-full-cast-guide': [
    ['technique', 10, 9, "The hydrostatic pressure principle in cast use."]
  ],
  'trauma-slab-upper-guide': [
    ['wrist', 10, 17, "A Burkhalter cast: a forearm cast combined with a dorsal slab."],
    ['wrist', 10, 18, "A James slab: a volar slab that can be supplemented with a forearm cast."]
  ],
  'trauma-traction-guide': [
    ['skeletal', 10, 3, "Six methods of skeletal traction."],
    ['neck', 10, 4, "Cranial tongs used to apply traction."],
    ['neck', 10, 5, "A halo ring."],
    ['neck', 10, 6, "A halo vest."]
  ],
  'trauma-fixation-stability-guide': [
    ['hold', 12, 1, "Basic forces on a bone: axial load, bending, torsion and shear."],
    ['factors', 12, 23, "Perren's strain theory: a narrow gap tolerates little strain."]
  ],
  'trauma-fixation-screws-guide': [
    ['anatomy', 12, 5, "Nomenclature of a screw: root diameter, outer diameter, pitch and lead."],
    ['steps', 12, 6, "A screw converts torque into compression between objects."],
    ['steps', 12, 34, "Factors that determine the pullout strength of a screw: outer diameter and length of engagement."]
  ],
  'trauma-fixation-plates-guide': [
    ['functions', 12, 9, "A conventional plate and screw construct works by friction between the plate and the bone."],
    ['compression', 12, 12, "Dynamic compression principle of the DC-plate."],
    ['buttress', 12, 16, "Antiglide plating of an unstable lateral malleolus fracture."],
    ['locked', 12, 8, "A conventional screw compared with a locking screw."],
    ['locked', 12, 29, "Force transfer in the internal fixator principle takes place through the locking screws."],
    ['tension', 12, 19, "A simple tension failure olecranon fracture treated with tension band fixation."]
  ],
  'trauma-fixation-nails-guide': [
    ['tbw', 12, 21, "Tension band fixation of the olecranon with two K-wires and a figure-of-eight wire."]
  ],
  'trauma-soft-tissue-guide': [
    ['wound', 19, 3, "The boundary between split-thickness and full-thickness skin grafts."],
    ['choose', 19, 1, "The reconstructive ladder: options available at the time of surgery."],
    ['choose', 19, 7, "Fasciocutaneous flaps of the leg."],
    ['choose', 19, 14, "Medial gastrocnemius flap and its anatomy."],
    ['choose', 19, 16, "Soleus muscle flap: area covered and vascular anatomy."]
  ],
  'trauma-nerve-injury-guide': [
    ['seddon', 20, 2, "Microanatomy of the peripheral nerve trunk."],
    ['seddon', 20, 3, "Events after transection of a myelinated axon in a peripheral nerve."],
    ['exam', 20, 4, "A patient with complete axillary nerve palsy."],
    ['peripheral', 20, 12, "Nerves of the brachial plexus, anterior view."],
    ['peripheral', 20, 8, "Direct epineurial suture of an ulnar nerve laceration."],
    ['choose', 20, 10, "Nerve grafting of the brachial plexus."],
    ['choose', 20, 11, "Tendon transfers for a radial nerve palsy."]
  ]
};
