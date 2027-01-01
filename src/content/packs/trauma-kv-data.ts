// Handbook of Fractures 6e (Egol, Koval, Zuckerman) figures added to trauma pages (Koval is the second source after Rockwood).
// Each entry: [section id, chapter, figure number, caption]. Files are public/figures/kv-<chapter>-<number>.webp.
export const KV_CH: Record<number, string> = {
  9: "Cervical Spine",
  10: "Thoracolumbar Spine",
  11: "Clavicle Fractures",
  14: "Glenohumeral Dislocation",
  15: "Proximal Humerus Fractures",
  17: "Distal Humerus",
  18: "Elbow Dislocation",
  19: "Olecranon",
  20: "Radial Head",
  22: "Distal Radius Fractures",
  23: "Wrist Fractures",
  24: "Fractures and Dislocations of the Hand",
  25: "Pelvis Fractures",
  26: "Acetabulum Fractures",
  27: "Hip Dislocations",
  29: "Femoral Neck Fractures",
  30: "Intertrochanteric Fractures",
  32: "Femoral Shaft Fractures",
  35: "Patella and Extensor Mechanism Injuries",
  38: "Injuries about the Ankle",
  39: "Calcaneus Fractures",
  41: "Fractures of the Midfoot and Forefoot",
  42: "Pediatric Orthopaedic Surgery: General Principles",
  44: "Pediatric Elbow",
  45: "Pediatric Forearm",
  46: "Pediatric Wrist and Hand",
  47: "Pediatric Hip Fractures and Dislocations",
  48: "Pediatric Femoral Shaft Fractures",
  49: "Pediatric Knee",
  50: "Pediatric Tibia and Fibula",
  51: "Pediatric Ankle",
  52: "Pediatric Foot"
};

export const KV_FIGS: Record<string, [sec: string, ch: number, n: number, caption: string][]> = {
  'trauma-ankle-fracture-guide': [
    ['classify', 38, 8, "Danis-Weber classification: infrasyndesmotic (A), at the syndesmosis (B) and suprasyndesmotic (C)."]
  ],
  'trauma-dr-fracture-guide': [
    ['patterns', 22, 3, "Frykman classification of distal radius fractures."],
    ['patterns', 22, 4, "Eponymic types of distal radius fracture: Colles, Barton, Smith, Chauffeur."]
  ],
  'trauma-calcaneus-guide': [
    ['classify', 39, 2, "The critical angle of Gissane."],
    ['classify', 39, 3, "Radiographic technique for the Harris (axial) view of the calcaneus."]
  ],
  'trauma-midfoot-lisfranc-guide': [
    ['lisfranc', 41, 5, "AP view of the tarsometatarsal joint: normal alignment."],
    ['lisfranc', 41, 6, "Medial oblique view of the tarsometatarsal joint: normal alignment."]
  ],
  'trauma-forefoot-guide': [
    ['toes', 41, 10, "A method of closed reduction for a displaced proximal phalanx fracture of the toe."]
  ],
  'trauma-patella-guide': [
    ['dislocation', 35, 5, "Patellofemoral views: Hughston and Merchant views."]
  ],
  'trauma-extensor-mechanism-guide': [
    ['assess', 35, 6, "Insall–Salvati ratio for patellar height."]
  ],
  'trauma-femoral-shaft-guide': [
    ['first', 32, 2, "The thigh has three compartments: check for compartment syndrome."]
  ],
  'trauma-hip-fracture-guide': [
    ['read', 29, 1, "Cross-table lateral view of the hip: the uninjured hip and knee are flexed and the beam is aimed into the groin."],
    ['classify', 30, 3, "Reverse oblique intertrochanteric fracture."]
  ],
  'trauma-hip-dislocation-guide': [
    ['native', 27, 4, "Thompson and Epstein classification of posterior hip dislocations."],
    ['native', 27, 5, "Epstein classification of anterior hip dislocations."],
    ['native', 27, 7, "The Stimson gravity method of reduction."]
  ],
  'trauma-acetabulum-guide': [
    ['read', 26, 3, "Iliac oblique view of the acetabulum."],
    ['read', 26, 4, "Obturator oblique view of the acetabulum."],
    ['choose', 26, 6, "Treatment algorithm for acetabular fractures."]
  ],
  'trauma-pelvic-ring-guide': [
    ['classify', 25, 6, "Young and Burgess classification of pelvic ring fractures."],
    ['classify', 25, 4, "Inlet view: the beam is directed caudally at 45 degrees."],
    ['classify', 25, 5, "Outlet view: the beam is directed cephalad at 45 degrees."]
  ],
  'trauma-perilunate-guide': [
    ['read', 23, 8, "Vulnerable zones of the carpus: the lesser arc and greater arc injury paths."]
  ],
  'trauma-metacarpal-guide': [
    ['neck', 24, 2, "Reduction of metacarpal fractures: use the digit to control the fragment, with the PIP joint extended rather than flexed."]
  ],
  'trauma-phalanx-dislocation-guide': [
    ['disloc', 24, 8, "Simple MCP joint dislocation."],
    ['disloc', 24, 9, "The Stener lesion: the adductor aponeurosis gets caught between the torn ulnar collateral ligament and its attachment."]
  ],
  'trauma-radial-head-guide': [
    ['class', 20, 2, "Modified Mason classification of radial head and neck fractures."]
  ],
  'trauma-olecranon-guide': [
    ['class', 19, 2, "Schatzker classification of olecranon fractures."]
  ],
  'trauma-elbow-dislocation-guide': [
    ['classify', 18, 3, "Elbow dislocation classified by the direction of displacement."],
    ['classify', 18, 4, "Regan and Morrey classification of coronoid fractures."],
    ['classify', 18, 5, "Posterolateral rotatory instability occurs in stages."]
  ],
  'trauma-distal-humerus-guide': [
    ['classify', 17, 4, "Classification of condylar fractures according to Milch."]
  ],
  'trauma-prox-humerus-guide': [
    ['anatomy', 15, 1, "Displacement of the fracture fragments depends on the pull of the muscles attached to each part."]
  ],
  'trauma-shoulder-dislocation-guide': [
    ['diagnose', 14, 4, "Testing axillary nerve function: with the arm adducted, the patient tries to abduct it."],
    ['diagnose', 14, 6, "AP and true AP (Grashey) radiographs of the shoulder."],
    ['diagnose', 14, 7, "The axillary lateral view."],
    ['diagnose', 14, 9, "West Point view for a glenoid rim lesion."],
    ['diagnose', 14, 10, "Stryker notch view: patient position."],
    ['diagnose', 14, 3, "Hill-Sachs lesion associated with an anterior shoulder dislocation."],
    ['reduce', 14, 11, "Closed reduction of the shoulder with traction against countertraction."],
    ['reduce', 14, 12, "The Stimson technique for closed shoulder reduction."]
  ],
  'trauma-clavicle-guide': [
    ['classify', 11, 2, "Classification of group II (distal third) clavicle fractures."]
  ],
  'trauma-spine-cervical-guide': [
    ['read', 9, 2, "Prevertebral soft tissue shadow on the lateral cervical film."],
    ['read', 9, 3, "Radiographic indications of instability: more than 3.5 mm translation or 11 degrees angulation."],
    ['upper', 9, 6, "Levine classification of atlas fractures."],
    ['subaxial', 9, 15, "Lateral flexion injuries: blunt trauma from the side."],
    ['subaxial', 9, 16, "Closed reduction technique: cranial tong traction for maintaining alignment."]
  ],
  'trauma-spine-first-guide': [
    ['cord', 10, 4, "Sacral sparing: perianal sensation, rectal tone and toe flexion."],
    ['cord', 10, 5, "The bulbocavernosus reflex arc."]
  ],
  'trauma-paeds-principles-guide': [
    ['physis', 42, 1, "Organisation of the physis: germinal, proliferative, hypertrophic and provisional calcification zones."],
    ['physis', 42, 2, "Salter-Harris classification of physeal fractures."],
    ['physis', 42, 3, "Peterson classification of physeal fractures."]
  ],
  'trauma-paeds-supracondylar-guide': [
    ['classify', 44, 3, "Elevated anterior and posterior fat pads."]
  ],
  'trauma-paeds-elbow-guide': [
    ['lateral', 44, 5, "Milch type I and type II lateral condyle fracture patterns."],
    ['radial', 44, 6, "Types of valgus injury: Wilkins types A, B and C."],
    ['radial', 44, 8, "Flexion–pronation (Israeli) reduction technique."]
  ],
  'trauma-paeds-forearm-guide': [
    ['shaft', 45, 1, "Deforming muscle forces in both-bone forearm fractures."],
    ['shaft', 45, 4, "Moulding the cast while it hardens."],
    ['wrist', 45, 7, "Walsh classification of Galeazzi fractures."],
    ['wrist', 46, 4, "Classification of thumb metacarpal fractures in children."]
  ],
  'trauma-paeds-hip-guide': [
    ['fracture', 47, 3, "Delbet classification of hip fractures in children."],
    ['fracture', 47, 4, "Patterns of avascular necrosis of the paediatric hip."],
    ['fracture', 47, 2, "Arterial supply of the proximal femur in a child."]
  ],
  'trauma-paeds-femur-guide': [
    ['choose', 48, 1, "Fracture level and the position of the proximal fragment."],
    ['choose', 48, 2, "Application of a 90/90 spica cast."]
  ],
  'trauma-paeds-knee-guide': [
    ['patella', 49, 8, "Osteochondral fractures associated with patellar dislocation."]
  ],
  'trauma-paeds-tibia-ankle-guide': [
    ['shaft', 50, 1, "The muscles in the anterior and lateral compartments of the lower leg."],
    ['ankle', 51, 1, "Dias-Tachdjian classification of physeal injuries of the distal tibia."],
    ['transitional', 51, 4, "Closure of the distal tibial physis: centrally, then medially, then laterally."],
    ['foot', 52, 3, "Schmidt and Weiner classification of calcaneal fractures in children."]
  ]
};
