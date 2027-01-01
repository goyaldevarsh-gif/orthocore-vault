// Rockwood and Wilkins' Fractures in Children 9e figures added to paediatric trauma pages (Jan 1 2027).
// Each entry: [section id, chapter, figure number, caption]. Files are public/figures/rw-<chapter>-<number>.webp.
export const RW_CH: Record<number, [title: string, authors: string]> = {
  2: ["The Injured Immature Skeleton", "Karl E. Rathjen, Harry K. W. Kim, and Benjamin A. Alman"],
  8: ["Fractures of the Distal Radius and Ulna", "William L. Hennrikus and Donald S. Bae"],
  9: ["Diaphyseal Radius and Ulna Fractures", "Charles T. Mehlman and Eric J. Wall"],
  10: ["Radial Neck and Olecranon Fractures", "Mark A. Erickson and Sumeet Garg"],
  11: ["Monteggia Fracture Dislocation in Children", "Apurva S. Shah and Julie Balch Samora"],
  12: ["Evaluation of the Injured Pediatric Elbow", "Peter M. Waters"],
  13: ["Supracondylar Fractures of the Distal Humerus", "David L. Skaggs and John M. Flynn"],
  15: ["Dislocations of the Elbow and Medial Epicondylar Humerus Fractures", "Anthony Stans and Todd Milbrandt"],
  16: ["Lateral Condylar and Capitellar Fractures of the Distal Humerus", "Derek M. Kelly and Jeffrey R. Sawyer"],
  17: ["Distal Humeral Physeal, Medial Condyle, Lateral Epicondylar, and Other Uncommon Elbow Fractures", "Michael Glotzbecker"],
  23: ["Fractures and Traumatic Dislocations of the Hip in Children", "Rachel Y. Goldstein and Young-Jo Kim"],
  24: ["Femoral Shaft Fractures", "John M. Flynn and David L. Skaggs"],
  25: ["Fractures of the Distal Femoral Physis", "Lindsay Andras and Brian G. Smith"],
  26: ["Proximal Tibial Physeal Fractures", "Benjamin J. Shore and Eric W. Edmonds"],
  28: ["Fractures of the Shaft of the Tibia and Fibula", "Christine A. Ho and James F. Mooney"],
  29: ["Ankle Fractures", "Kevin G. Shea and Steven L. Frick"],
  30: ["Fractures, Dislocations, and Other Injuries of the Foot", "Amy L. McIntosh and Haemish Crawford"]
};

export const RW_FIGS: Record<string, [sec: string, ch: number, n: number, caption: string][]> = {
  'trauma-paeds-principles-guide': [
    ['physis', 2, 4, "When each growth plate and secondary ossification centre appears and closes (age and sex)."],
    ['physis', 2, 16, "Growth plate zones; a Salter–Harris II fracture runs through the physis and exits through the metaphysis."],
    ['types', 2, 17, "Physeal arrest after a distal radius physeal fracture: the growth plate at injury and one year later."],
    ['types', 2, 19, "Salter–Harris III fracture of the distal femur, fixed with a cannulated screw across the epiphysis."],
    ['types', 2, 33, "Resecting a physeal bar through a metaphyseal window, with a dental mirror to see the cavity."]
  ],
  'trauma-paeds-supracondylar-guide': [
    ['classify', 12, 17, "Elbow radiographic angles: Baumann angle, humeral–ulnar angle and metaphyseal–diaphyseal angle."],
    ['classify', 13, 18, "Supracondylar fracture on the lateral view: posterior fat pad sign and the anterior humeral line missing the capitellum."],
    ['classify', 13, 22, "Gartland type IV: unstable in both flexion and extension (lateral view)."],
    ['classify', 13, 37, "Baumann angle: perpendicular to the humeral shaft against the physeal line of the lateral condyle."],
    ['technique', 13, 30, "Torn lateral periosteum in a posteromedially displaced fracture: the medial hinge is intact."],
    ['technique', 13, 35, "Reduction: flex the elbow while the thumb pushes the olecranon forwards."],
    ['technique', 13, 38, "Fluoroscopy: oblique views to check that the medial column is in continuity after pinning."],
    ['technique', 13, 41, "Checking alignment under the image intensifier: lateral view for sagittal alignment, then both obliques."],
    ['technique', 13, 43, "Skin protected from the pins with felt squares."]
  ],
  'trauma-paeds-elbow-guide': [
    ['lateral', 16, 3, "Stage I lateral condyle fracture on arthrogram: articular surface intact."],
    ['lateral', 16, 4, "Lateral condyle fracture that looks stable on plain films in a 10-year-old."],
    ['lateral', 16, 15, "Lateral condyle fracture with minimal displacement at injury and the later varus deformity."],
    ['medial', 15, 2, "Lateral ligament complex of the elbow (annular ligament and lateral collateral ligament)."],
    ['medial', 15, 3, "Medial collateral ligament complex of the elbow (anterior and posterior bands)."],
    ['medial', 15, 19, "Posterior elbow dislocation in a 9-year-old: before and after closed reduction, with pin fixation of a fragment."],
    ['medial', 17, 21, "Lateral epicondyle avulsion in an adolescent (arrows)."],
    ['radial', 10, 4, "Radiocapitellar view: beam tilted 45 degrees to show the radial head and neck."],
    ['radial', 10, 6, "Radial neck fracture in a child whose radial head is not yet ossified."],
    ['radial', 10, 8, "Valgus type C injury: the fracture line is wholly metaphyseal and oblique."],
    ['radial', 10, 14, "Ossification of the radial head: oval nucleus at 5 years, growing to a disc."],
    ['radial', 10, 19, "Flexion–pronation (Israeli) reduction of a radial neck fracture."],
    ['radial', 10, 24, "Operating position: head secured to the table so the elbow can be placed on the hand table for fluoroscopy."],
    ['radial', 10, 26, "Oblique pin used to lever a displaced radial neck fracture back into place."]
  ],
  'trauma-paeds-forearm-guide': [
    ['shaft', 9, 3, "Radius and ulna fractured at the same level: no significant rotation between the fragments."],
    ['shaft', 9, 8, "Practical classification of forearm shaft fractures: three levels and four patterns (bow, greenstick, complete, comminuted)."],
    ['shaft', 9, 18, "Reducing a plastic bow deformity: pressure over a fulcrum."],
    ['shaft', 9, 24, "Clinical forearm rotation after elastic stable intramedullary nailing of a both-bone fracture."],
    ['shaft', 9, 30, "Both-bone forearm fracture in a 7-year-old: injury radiographs."],
    ['monteggia', 11, 25, "Bado type I Monteggia: correct angulation, traction with supination, then flexion 90 to 100 degrees."],
    ['monteggia', 11, 34, "Bado type III Monteggia reduction: extend and abduct, press over the radial head, supinate, immobilise."],
    ['wrist', 8, 13, "Volarly displaced physeal fracture of the distal radius (lateral view)."],
    ['wrist', 8, 14, "Occult distal radius fracture: swelling and volar displacement of the soft tissue line."],
    ['wrist', 8, 15, "Navicular fat stripe: drawing and radiographs of the sign that hints at an occult fracture."],
    ['wrist', 8, 27, "Reducing a distal radius fracture: thumb pushes the distal fragment into hyperdorsiflexion, then it is brought back."],
    ['wrist', 8, 36, "Distal radius physeal fracture pinned with a single pin: before and after."],
    ['wrist', 8, 38, "Crossed pins for an unstable distal radial metaphyseal fracture."]
  ],
  'trauma-paeds-hip-guide': [
    ['dislocation', 23, 20, "Anterior (inferior) dislocation of a child’s hip on the AP pelvis."],
    ['dislocation', 23, 26, "Hip dislocation in an 11-year-old wrestler: injury, reduction, MRI and later films."]
  ],
  'trauma-paeds-femur-guide': [
    ['choose', 24, 4, "Low-energy spiral femoral shaft fracture in a 7-month-old treated in a spica cast: before and after."],
    ['choose', 24, 5, "Spiral femoral shaft fracture in a 2-year-old: the type that suits a walking spica."],
    ['choose', 24, 13, "Applying a spica cast: child on a spica frame, padding, knees flexed, hip position."],
    ['tens', 24, 15, "Titanium elastic nails in a midshaft femoral fracture: before and after."],
    ['tens', 24, 22, "Lateral-entry rigid nail in an older child: before and after."],
    ['tens', 24, 23, "Trochanteric entry point for an intramedullary nail, with the fracture before and after."],
    ['tens', 24, 25, "Blood supply of the femoral head and the safe starting point for a paediatric antegrade nail."]
  ],
  'trauma-paeds-knee-guide': [
    ['femur', 24, 35, "Unstable supracondylar fracture of the femur in a 6-year-old: injury and fixation."],
    ['femur', 25, 6, "Salter–Harris II fracture of the distal femur in a 10-year-old: injury films and pinned fixation."],
    ['tibia', 26, 5, "Displaced proximal tibial physeal fracture with a large posterior metaphyseal (Thurston Holland) fragment."],
    ['tibia', 26, 7, "3-D CT of a proximal tibial fracture involving the joint surface."]
  ],
  'trauma-paeds-tibia-ankle-guide': [
    ['shaft', 28, 21, "Flexible nails: both nails inserted, leaving 1 cm proximal to the physis."],
    ['shaft', 28, 25, "External fixator with an anterior frame: rubber bands hold the ankle out of equinus."],
    ['shaft', 28, 26, "External fixator with proximal and distal pins independently mobile, so the frame can be adjusted later."],
    ['ankle', 29, 5, "Patterns of distal tibial physeal injury (drawings A to D)."],
    ['ankle', 29, 43, "Medial malleolus fracture: two parallel pins or a cannulated screw across the fracture."],
    ['ankle', 29, 53, "Intramalleolar fracture lines, types A to C, in the immature distal tibia."],
    ['transitional', 29, 22, "Juvenile Tillaux fracture: coronal and axial CT and 3-D reconstructions."],
    ['transitional', 29, 34, "Triplane fracture: radiograph, percutaneous reduction and pin fixation."],
    ['transitional', 29, 50, "Two-part lateral triplane fracture (left ankle), drawn from the front and from above."],
    ['transitional', 29, 51, "Four-part lateral triplane fracture (left ankle): the anterior epiphysis has split in two."],
    ['transitional', 29, 66, "Juvenile Tillaux fixation: advance a guide pin across the reduced fragment."],
    ['transitional', 29, 67, "Percutaneous 4-mm cannulated screw over the advanced pin."],
    ['foot', 30, 35, "Normal apophysis at the base of the fifth metatarsal (AP and oblique)."],
    ['foot', 30, 36, "Fifth metatarsal base pain in an 11-year-old: radiographs of the apophysis."]
  ]
};
