import { fractureTopic } from './factory';

export const femoralNeckFracture = fractureTopic({
  id: 'hip-fracture-femoral-neck',
  title: 'Femoral Neck Fractures',
  summary: 'Displaced or not, young or old: fix the young, replace the fit elderly, and do not miss the impacted and stress fractures.',
  aliases: ['neck of femur', 'NOF', 'hip fracture', 'Garden', 'Pauwels', 'hemiarthroplasty', 'total hip replacement', 'cannulated screws', 'osteonecrosis', 'impacted fracture', 'stress fracture hip', 'hip fracture elderly'],
  region: 'Pelvis & hip', order: 1, chapter: 'Ch. 29 Femoral Neck Fractures',
  glance: [
    'Mostly low-energy falls in the elderly (average age about 72). In young adults it is a high-energy injury and an emergency.',
    'Intracapsular: the blood supply is fragile and there is no periosteum, so union depends on bone healing from within. Displaced fractures risk nonunion and osteonecrosis.',
    'Treatment is decided by displacement, age and function: nondisplaced fixation, young displaced reduction and fixation, elderly displaced replacement.'
  ],
  assess: [
    'Displaced: cannot walk, leg short and externally rotated. Impacted or stress fracture: may walk, groin pain, pain on axial compression or hip rotation.',
    'Treat as a patient first: fluid status, pain (nerve block), anticoagulants, comorbidity, pre-injury mobility and cognition, then early theatre.',
    'High-energy injury in a young patient: full trauma assessment first, look for ipsilateral femoral shaft fracture.',
    'X-ray: AP pelvis, AP and cross-table lateral of the hip, internal-rotation view. If X-rays are normal and pain persists, MRI (or CT if MRI cannot be done).'
  ],
  classify: { name: 'Displaced or nondisplaced (Garden and Pauwels in the hub)', key: 'Because Garden and Pauwels are poorly reproducible, the working split is nondisplaced (impacted valgus, stress) versus displaced (any visible displacement). Check posterior comminution on the lateral.' },
  manage: {
    head: ['Situation', 'Usual treatment'],
    rows: [
      ['Impacted or nondisplaced', 'In situ fixation with two to three cancellous screws (up to 40% would displace if left; 5 to 15% osteonecrosis). Replacement if pathological, severe arthritis, Paget or metabolic disease.'],
      ['Tension-side stress fracture (superolateral neck)', 'Urgent in situ screw fixation: high risk of displacement.'],
      ['Compression-side stress fracture (inferior neck)', 'Protected weight bearing on crutches until pain-free; surgery only if painful and refractory.'],
      ['Displaced, young, good bone, high-energy', 'Urgent reduction (closed or open) with capsulotomy and fixation, with a fixed-angle implant if needed. Quality of reduction matters most.'],
      ['Displaced, elderly, active, good bone', 'Total hip replacement (better function than hemiarthroplasty; fixation has about a 40% reoperation rate).'],
      ['Displaced, elderly, low demand or poor bone', 'Hemiarthroplasty, cemented unipolar (bipolar has no proven benefit).'],
      ['Extreme medical risk, demented non-walker with little pain', 'Non-operative: early bed to chair, pain control, pressure care.']
    ]
  },
  technique: [
    'Reduction: flex the hip with gentle traction and external rotation, then slowly extend and internally rotate. Confirm on AP and lateral: valgus or anatomic alignment, anteversion kept, no posterior translation.',
    'Three parallel cancellous screws in an inverted triangle (one along the inferior neck, one along the posterior neck), threads crossing the fracture. More screws add nothing and risk joint penetration.',
    'Do not place screws distal to the lesser trochanter (stress riser, subtrochanteric fracture).',
    'Sliding screw and side plate with an extra anti-rotation screw is the alternative, especially for high Pauwels angles (shear).',
    'Cement lowers the risk of intraoperative fracture and thigh pain but pressurisation can drop the blood pressure: warn anaesthetist.'
  ],
  aftercare: [
    'Get out of bed to chair within a day. Prolonged lying causes chest infection, thrombosis and pressure sores.',
    'Thromboprophylaxis, bone health and falls assessment (fragility fracture pathway), orthogeriatric review.',
    'Check X-ray after fixation for loss of reduction; follow for 12 to 24 months.'
  ],
  complications: [
    'Nonunion: up to 5% of nondisplaced and 25% of displaced fractures with fixation; groin or buttock pain by 12 months.',
    'Osteonecrosis: up to 10% (nondisplaced) and 30% (displaced) after fixation.',
    'Fixation failure from osteoporosis or malreduction. More than 20 to 40% of fixed displaced fractures need another operation.',
    'After replacement: dislocation, blood loss, cement hypotension, infection.'
  ],
  pitfalls: [
    'Dismissing hip pain with normal X-rays in an elderly patient without MRI or CT.',
    'Delaying a young patient with a displaced fracture.',
    'Missing an ipsilateral femoral shaft fracture.',
    'Too many screws or screws below the lesser trochanter.'
  ],
  quiz: [
    { q: 'An 82-year-old fit, active woman falls and has a displaced femoral neck fracture. Which operation fits best?', options: ['Cannulated screws', 'Total hip replacement', 'Skin traction for 6 weeks', 'Proximal femoral osteotomy'], answer: 1, explain: 'In active elderly patients with good bone, total hip replacement gives better function than hemiarthroplasty or fixation.' },
    { q: 'A 30-year-old falls from a roof: displaced femoral neck fracture. What matters most?', options: ['Wait for swelling to settle', 'Urgent anatomic reduction and fixation', 'Hemiarthroplasty', 'Traction for 3 weeks'], answer: 1, explain: 'High-energy fractures in young patients need urgent anatomic reduction and fixation; quality of reduction matters most.' },
    { q: 'A marathon runner has groin pain and a superolateral neck stress line on the internal rotation view. What now?', options: ['Rest and return to running', 'Urgent in situ screw fixation', 'Total hip replacement', 'Crutches only'], answer: 1, explain: 'Tension-side stress fractures are at significant risk of displacement and need fixation.' }
  ]
});

export const intertrochantericFracture = fractureTopic({
  id: 'intertrochanteric-fracture',
  title: 'Intertrochanteric Fractures',
  summary: 'Extracapsular hip fracture: stable or unstable, sliding hip screw or cephalomedullary nail, and the tip-apex distance.',
  aliases: ['IT fracture', 'trochanteric fracture', 'peritrochanteric', 'DHS', 'sliding hip screw', 'cephalomedullary nail', 'PFN', 'gamma nail', 'tip apex distance', 'reverse oblique', 'basicervical', 'Evans'],
  region: 'Pelvis & hip', order: 2, chapter: 'Ch. 30 Intertrochanteric Fractures',
  glance: [
    'About half of proximal femur fractures. Elderly, osteoporotic, usually a simple fall; women 2 to 8 times more often than men.',
    'Cancellous, well-vascularised bone: nonunion and osteonecrosis are uncommon. The problem is collapse, varus and implant cutout.',
    'They may bleed up to a full unit into the thigh and the patient may have lain on the floor for hours: check for dehydration, pressure sores, VTE.'
  ],
  assess: [
    'Shortened, externally rotated leg; thigh swelling. Full medical optimisation: hydration, anaemia, anticoagulants, comorbidities.',
    'X-ray: AP pelvis, AP and cross-table lateral of the hip; gentle internal rotation view helps define the pattern. MRI for occult fractures.',
    'Decide stable or unstable: posteromedial cortex comminution, subtrochanteric extension or reverse oblique pattern means unstable.'
  ],
  classify: { name: 'Stable versus unstable (Evans, AO/OTA 31-A)', key: 'A1 stable (intact posteromedial cortex); A2 and A3 unstable (comminuted posteromedial, reverse oblique, subtrochanteric extension). Basicervical fractures behave as intertrochanteric; reverse oblique fractures are treated like subtrochanteric.' },
  manage: {
    head: ['Situation', 'Usual treatment'],
    rows: [
      ['Stable pattern', 'Sliding hip screw (130 to 150 degree plate) or cephalomedullary nail: no clinical advantage of a nail in stable fractures; SHS is cheapest.'],
      ['Unstable, subtrochanteric extension, reverse oblique', 'Cephalomedullary nail preferred (less collapse, lower bending load).'],
      ['Basicervical', 'Treat as intertrochanteric; beware rotation of the head during insertion (extra anti-rotation wire).'],
      ['Failed fixation, unsuitable for refixation', 'Prosthetic replacement.'],
      ['Extreme medical risk or demented non-walker with little pain', 'Non-operative: early sit out, nursing care. Deformity is accepted.']
    ]
  },
  technique: [
    'Operate promptly once the patient is medically stabilised.',
    'Lag screw within 1 cm of subchondral bone and central in the head on both views. Tip-apex distance (sum of AP and lateral) under 25 mm (corrected for magnification) cuts the risk of cutout.',
    'Reduce residual varus and posterior sag before fixing. Impact the fragments when inserting the screw.',
    'Two screws are as good as four in the side plate. Older nails risk a fracture at the nail tip or distal locking screw site.'
  ],
  aftercare: [
    'Weight bear as tolerated, ortho-geriatric care, VTE prophylaxis, bone health and falls prevention.',
    'Watch for loss of fixation (4 to 12%), commonest in unstable fractures.'
  ],
  complications: [
    'Cutout, varus collapse and implant failure (technical: screw position or poor impaction).',
    'Excess shortening and deformity with SHS in unstable patterns.',
    'Medical complications of lying on the floor and surgery; periprosthetic or peri-implant femur fracture.'
  ],
  pitfalls: [
    'Using an SHS in a reverse oblique or subtrochanteric fracture.',
    'Accepting a lag screw high or anterior in the head (tip-apex over 25 mm).',
    'Forgetting hydration, rhabdomyolysis and pressure sores in a long-lie patient.'
  ],
  quiz: [
    { q: 'What tip-apex distance reduces lag screw cutout?', options: ['Under 25 mm', '35 to 45 mm', 'Over 50 mm', 'It does not matter'], answer: 0, explain: 'TAD (AP + lateral, corrected for magnification) should be under 25 mm.' },
    { q: 'A reverse oblique intertrochanteric fracture is best fixed with:', options: ['Sliding hip screw alone', 'Cephalomedullary nail (treat as subtrochanteric)', 'Cannulated screws', 'Cast'], answer: 1, explain: 'Reverse oblique fractures are unstable (medial shaft displacement) and behave like subtrochanteric fractures.' },
    { q: 'An 86-year-old arrives after 10 hours on the floor with a stable IT fracture. Before theatre you should:', options: ['Operate immediately without bloods', 'Resuscitate, check hydration, kidney, CK and skin, then operate promptly once stabilised', 'Wait a week', 'Discharge'], answer: 1, explain: 'Long lie causes dehydration and pressure injury; stabilise, then do not delay surgery.' }
  ]
});

export const femoralShaftFracture = fractureTopic({
  id: 'femoral-shaft-fracture',
  title: 'Femoral Shaft Fractures',
  summary: 'Resuscitate, splint, then nail within 24 hours when the patient allows: antegrade or retrograde entry, static locking, and the damage-control alternative.',
  aliases: ['femur shaft', 'femoral nail', 'IM nail', 'retrograde nail', 'Thomas splint', 'damage control', 'open femur', 'fat embolism', 'femoral neck ipsilateral', 'floating knee'],
  region: 'Thigh & knee', order: 1, chapter: 'Ch. 32 Femoral Shaft Fractures',
  related: ['thomas-splint-traction', 'polytrauma', 'open-fractures'],
  glance: [
    'High-energy injury in the young; low-energy in the elderly. Thigh swelling can hide a large blood loss.',
    'Intramedullary nailing is the standard of care: more than 95% union, low infection, early mobilisation.',
    'Surgery within 24 hours if the patient allows; stabilise after resuscitation. In the unstable polytrauma patient, a temporary external fixator is the damage-control option.'
  ],
  assess: [
    'ATLS first. Estimate blood loss; look for shock; check the skin for an open fracture (an open femoral shaft is automatically severe).',
    'Neurovascular exam of the limb (the artery is tethered at the adductor hiatus); compartment syndrome of the thigh is rare and needs significant bleeding.',
    'Examine the hip and knee: ipsilateral femoral neck fracture occurs in 3 to 5% (look at the neck on a dedicated hip view or CT); ipsilateral tibial fracture ("floating knee").',
    'X-ray: AP and lateral of the whole femur including hip and knee.'
  ],
  classify: { name: 'Descriptive and Winquist (hub)', key: 'Describe site (proximal, middle, distal third), pattern (transverse, oblique, spiral, comminuted, segmental), open or closed and Gustilo grade. Winquist grades the comminution.' },
  manage: {
    head: ['Situation', 'Usual treatment'],
    rows: [
      ['Initial care', 'Analgesia (femoral nerve block), splint (traction splint if available), fluids, blood as needed. Document neurovascular status before and after.'],
      ['Stable patient, closed or open type I to IIIA', 'Reamed intramedullary nail, statically locked, within 24 hours when possible.'],
      ['Distal fracture, ipsilateral femoral neck, pelvic or acetabular injury, bilateral femurs, obese, pregnant, periprosthetic above TKA', 'Retrograde nail (needs knee flexion over 60 degrees; avoid patella baja).'],
      ['Polytrauma in extremis or under-resuscitated', 'Damage control: spanning external fixator in under 30 minutes, then convert to nail when stable and pin sites are clean.'],
      ['Narrow canal, previous malunion, canal obliteration, periarticular extension, or vascular repair needing medial exposure', 'Plate fixation (long plate, 4 to 5 holes on each side of the fracture).'],
      ['Open fracture with gross contamination', 'Urgent debridement and stabilisation as soon as the patient allows; nail if clean, external fixation if heavily contaminated.']
    ]
  },
  technique: [
    'Position: supine on a fracture table or radiolucent table with or without skeletal traction; lateral eases the piriformis start but is a problem in lung injury.',
    'Entry: piriformis fossa (in line with the canal) or tip of the greater trochanter (easier; needs a nail with a valgus proximal bend).',
    'Reaming is supported by most studies; it raises marrow pressures and fat embolism risk, which matters in lung injury.',
    'Statically lock every nail to hold length and rotation. Check length, alignment and rotation before locking (lesser trochanter profile, cortical thickness match, knee flexion check).',
    'In an ipsilateral neck fracture, protect the neck first (screws) then nail, or use a reconstruction nail; sequence varies.'
  ],
  aftercare: [
    'Get out of bed early; knee range of motion from day one.',
    'Weight bearing depends on associated injuries, implant, comminution and fracture location; the nail often allows early loading.',
    'VTE prophylaxis; follow union on X-rays.'
  ],
  complications: [
    'Fat embolism, ARDS, haemorrhage; infection under 1% in closed fractures.',
    'Malunion (varus, internal rotation, shortening), delayed union (over 6 months), nonunion; heterotopic ossification.',
    'Nerve injury mostly from traction (pudendal neuropraxia on a fracture table); compartment syndrome of the thigh.',
    'Refracture after plate or ex-fix removal.'
  ],
  pitfalls: [
    'Missing the ipsilateral femoral neck fracture.',
    'Nailing a haemodynamically unstable patient with major chest injury at once instead of damage control.',
    'Malrotation: check on the table before locking.',
    'Leaving a nail dynamic or undersized screws in an unstable pattern.'
  ],
  quiz: [
    { q: 'A 25-year-old motorcyclist has a closed femoral shaft fracture, BP low but responding to blood, with chest contusion. What is the sensible plan?', options: ['Immediate reamed nail whatever the physiology', 'Resuscitate, splint; nail within 24 hours if stable, or damage control with an external fixator if in extremis', 'Cast for 12 weeks', 'Wait one week'], answer: 1, explain: 'Stabilisation follows resuscitation; high-risk patients may get a temporary external fixator and delayed nail.' },
    { q: 'A femoral shaft fracture is nailed. What injury must be actively looked for before and after nailing?', options: ['Ipsilateral femoral neck fracture', 'Scaphoid fracture', 'Rib fracture only', 'Clavicle fracture'], answer: 0, explain: '3 to 5% have an ipsilateral femoral neck fracture; it is easily missed.' },
    { q: 'Which is the main reason to choose a retrograde nail?', options: ['Ipsilateral femoral neck fracture, bilateral femurs, obesity or pregnancy', 'Patella baja', 'Knee stiffness under 60 degrees', 'Isolated proximal third fracture'], answer: 0, explain: 'These are the relative indications; restricted knee flexion and patella baja are contraindications.' }
  ]
});

export const distalFemurFracture = fractureTopic({
  id: 'distal-femur-fracture',
  title: 'Distal Femur Fractures',
  summary: 'Supracondylar and intercondylar fractures: restore the joint first, then fix it to the shaft with a locked plate or retrograde nail; replacement in the frail.',
  aliases: ['supracondylar femur', 'condylar fracture', 'Hoffa', 'periprosthetic femur', 'locking plate distal femur', 'retrograde nail', 'blade plate', 'DCS', 'distal femoral replacement', 'AO 33'],
  region: 'Thigh & knee', order: 2, chapter: 'Ch. 33 Distal Femur Fractures',
  glance: [
    'Two groups: young men with high-energy injury (often intra-articular, with other injuries) and elderly women with a low-energy fall in osteoporotic bone.',
    'Joint reconstruction with lag screws, then fixation to the shaft with a fixed-angle implant; the typical deformity is varus and extension of the distal segment.',
    'About 2% have an arterial injury; knee motion loss is the commonest complication.'
  ],
  assess: [
    'Swollen, shortened knee; check skin (open fracture can communicate with the joint) and distal pulses.',
    'Knee ligament and patella exam when possible, and the ipsilateral hip and tibia.',
    'X-ray: AP and lateral of the femur and knee; traction view or CT to plan the articular fracture; coronal Hoffa fragment is easily missed.',
    'Abnormal pulses or ABI under 0.9: CT angiography or exploration (do not delay).'
  ],
  classify: { name: 'AO/OTA 33 (A extra-articular, B partial articular, C complete articular)', key: 'Describe the articular component and metaphyseal comminution; always look for a coronal (Hoffa) split and for a prosthesis above or below (periprosthetic).' },
  manage: {
    head: ['Situation', 'Usual treatment'],
    rows: [
      ['Undisplaced, or poor operative candidate', 'Hinged knee brace or cast-brace, partial weight bearing, close X-ray follow-up; accept some deformity in the frail.'],
      ['Extra-articular or simple intra-articular, adequate distal bone', 'Locking plate (fixed-angle) or retrograde nail with extra distal locking options.'],
      ['Complete articular (C types)', 'Anatomic joint reconstruction with lag screws, then fixed-angle plate to the shaft restoring length, alignment and rotation.'],
      ['Severe osteopenia, low demand, comminuted', 'Distal femoral replacement is an option; or fixation with cement augmentation for screws.'],
      ['Arterial injury (about 2%)', 'Temporary stabilisation (external fixator), then vascular repair, then definitive fixation; fasciotomy of the leg.'],
      ['Periprosthetic above a TKA', 'Retrograde nail through an open-box prosthesis, locking plate, or revision if the implant is loose.']
    ]
  },
  technique: [
    'Plates: locking plates have replaced non-locking condylar buttress plates; blade plate and DCS are fixed-angle options that are harder to insert or bulkier.',
    'Antegrade nailing is limited to supracondylar fractures with a large distal segment; retrograde nailing improves distal fixation but violates the knee joint.',
    'In shortened fractures a tibial pin for traction or a spanning external fixator holds length while soft tissue recovers.',
    'Bone grafting is needed less often with biological (indirect) techniques.'
  ],
  aftercare: [
    'Active range of motion early; touch-down weight bearing from 2 to 3 days if fixation is stable; hinged brace to limit varus/valgus.',
    'Advance weight bearing as X-rays show healing (6 to 12 weeks; the elderly may need longer).'
  ],
  complications: [
    'Loss of knee motion (most common): anatomic reduction, early motion and pain control prevent it.',
    'Malunion (varus), nonunion (more in elderly), fixation failure in osteoporotic bone.',
    'Post-traumatic arthritis, infection (open fractures into the knee need formal debridement).'
  ],
  pitfalls: [
    'Missing the Hoffa (coronal) fragment.',
    'Accepting varus or extension malalignment of the distal fragment.',
    'Delaying vascular assessment in a high-energy knee injury.'
  ],
  quiz: [
    { q: 'A 78-year-old woman with a TKA has a supracondylar femoral fracture. The prosthesis is well fixed. What are the common fixation options?', options: ['Retrograde nail (if open-box design) or locking plate', 'Cast only in all cases', 'Antegrade nail only', 'Amputation'], answer: 0, explain: 'If the implant is stable, nail or plate fixation is used; loose implants may need revision.' },
    { q: 'Which is the most common complication of distal femur fractures?', options: ['Loss of knee motion', 'Nonunion', 'Nerve palsy', 'Infection'], answer: 0, explain: 'Scarring, quadriceps damage and articular injury cause stiffness; early motion helps.' },
    { q: 'In a high-energy distal femur fracture with an absent foot pulse, what is the usual order?', options: ['Definitive plate first, vascular later', 'Temporary stabilisation, vascular repair, then definitive fixation', 'Vascular repair without stabilising', 'Amputate'], answer: 1, explain: 'Temporary stabilisation protects the repair; fasciotomy is done.' }
  ]
});

export const subtrochantericFracture = fractureTopic({
  id: 'subtrochanteric-fracture',
  title: 'Subtrochanteric Femur Fractures',
  summary: 'High-stress fractures below the lesser trochanter: nail with a cephalomedullary device in most; watch varus and flexion malreduction, and think of atypical fractures in long-term bisphosphonate users.',
  aliases: ['subtrochanteric', 'Russell-Taylor', 'reconstruction nail', 'cephalomedullary', '95 degree plate', 'atypical femoral fracture', 'bisphosphonate', 'reverse oblique'],
  region: 'Pelvis & hip', order: 6, chapter: 'Ch. 31 Subtrochanteric Fractures',
  related: ['intertrochanteric-fracture', 'femoral-shaft-fracture'],
  glance: [
    'The region between the lesser trochanter and 5 cm below it carries the highest stress in the femur. Deforming forces: the proximal fragment is flexed, abducted and externally rotated; the shaft is pulled medially and proximally.',
    'Healing is slower and risk of varus malunion and nonunion is higher than for trochanteric fractures.',
    'Low-energy fractures in older patients may be atypical femoral fractures (long-term bisphosphonates).'
  ],
  assess: [
    'As for femoral shaft and neck fractures: ATLS, blood loss, neurovascular exam, other injuries, full-length femur X-ray including the neck.',
    'Cephalomedullary nail planning: full-length AP and lateral, contralateral comparison for length and neck-shaft angle; check for a lateral cortical beak or transverse line (atypical fracture).'
  ],
  classify: { name: 'Russell-Taylor (historical), AO/OTA 32', key: 'Russell-Taylor: I fracture with intact piriformis fossa (A lesser trochanter attached, B detached); II extends into the piriformis fossa (A stable medial construct, B comminuted). Now chosen by posteromedial support and reverse obliquity.' },
  manage: {
    head: ['Situation', 'Usual treatment'],
    rows: [
      ['Most adults', 'Cephalomedullary (reconstruction or second-generation) nail, trochanteric entry; reduce before nailing to avoid varus and flexion of the proximal fragment.'],
      ['Both trochanters intact, fracture simple', 'First-generation centromedullary nail may be used.'],
      ['Fractures involving both trochanters (no nail option)', '95-degree fixed-angle plate (with an accessory calcar screw).'],
      ['Elderly who cannot undergo surgery, and children', 'Traction and spica or cast-brace (historical, higher morbidity).']
    ]
  },
  technique: [
    'Watch the nail exit posterior out of the proximal fragment, and for anterior perforation of the distal cortex from a radius-of-curvature mismatch.',
    'Indirect reduction preserves biology; open reduction is occasionally needed to reduce the proximal fragment.'
  ],
  aftercare: [
    'Early mobilisation with weight bearing as allowed by fracture pattern and implant; follow healing closely.',
    'Atypical fractures: bone health review and stopping bisphosphonate per the specialist.'
  ],
  complications: [
    'Varus malunion, nonunion, implant failure, rotation malunion, infection.',
    'Femoral fracture at the nail tip or distal screw sites.'
  ],
  pitfalls: [
    'Nailing without reducing the proximal fragment (varus and flexion).',
    'Missing a femoral neck fracture alongside.',
    'Using a short implant in a fracture that extends distally.'
  ],
  quiz: [
    { q: 'What is the usual nail choice for a subtrochanteric fracture with loss of the posteromedial cortex?', options: ['Cephalomedullary (second-generation) nail', 'Plain antegrade nail without head fixation', 'Cast only', 'Dynamic hip screw'], answer: 0, explain: 'Second-generation cephalomedullary nails are indicated for all fractures, especially with posteromedial loss.' },
    { q: 'What deformity commonly occurs in the proximal fragment?', options: ['Flexion and abduction (varus tendency)', 'Extension and adduction', 'None', 'Internal rotation only'], answer: 0, explain: 'Muscle pull flexes and abducts the proximal fragment; control it at reduction.' }
  ]
});

export const pelvicRingFracture = fractureTopic({
  id: 'pelvic-ring-fracture',
  title: 'Pelvic Ring Fractures: Classify and Fix',
  summary: 'After the emergency (binder, resuscitation: see Pelvic Trauma), this is the definitive card: Young-Burgess patterns, which ones are stable, and how the ring is fixed.',
  aliases: ['pelvic fracture', 'Young Burgess', 'APC', 'lateral compression', 'vertical shear', 'open book', 'symphysis diastasis', 'sacroiliac dislocation', 'iliosacral screw', 'sacral fracture', 'Denis', 'Tile', 'inlet outlet view', 'Morel-Lavallee', 'pubic ramus fracture'],
  region: 'Pelvis & hip', order: 7, chapter: 'Ch. 25 Pelvic Ring Fractures',
  related: ['pelvic-trauma', 'acetabulum-patterns', 'polytrauma'],
  glance: [
    'Stability comes from the posterior sacroiliac ligament complex (short and long posterior ligaments) plus the sacrotuberous and sacrospinous ligaments. The symphysis alone adds little.',
    'Symphyseal diastasis under 2.5 cm: symphysis alone. Over 2.5 cm: sacrospinous ligaments torn too (rotationally unstable). All posterior ligaments torn: vertically unstable.',
    'Elderly patients break the pelvis with minimal trauma (mostly rami); young patients with high energy. Mortality of unstable fractures is high (stable patients about 3%, unstable about 38%).'
  ],
  assess: [
    'Emergency first: see the Pelvic Trauma card (binder at the greater trochanters, haemorrhage control, major haemorrhage protocol).',
    'Perineum for open wounds, rectal examination, vaginal examination in women, blood at the urethral meatus or a high-riding prostate (urethral injury: retrograde urethrogram). Do not miss a missed rectal or vaginal tear.',
    'Neurology: L5 and S1 are most commonly affected.',
    'X-ray: AP pelvis, inlet (tube 60 degrees caudal) for anteroposterior displacement and rotation, outlet (45 degrees cephalad) for vertical displacement. CT for the posterior ring and sacrum.',
    'Instability signs: sacroiliac displacement over 5 mm in any plane, posterior gap rather than impaction, avulsion of the L5 transverse process, lateral sacrum or ischial spine.'
  ],
  classify: { name: 'Young-Burgess (mechanism)', key: 'LC I sacral impaction (stable); LC II crescent iliac wing fracture; LC III windswept (contralateral open book). APC I symphysis under 2.5 cm; APC II over 2.5 cm, anterior SI joint widened (open book, vertically stable); APC III complete posterior disruption. VS vertical displacement. CM combined.' },
  manage: {
    head: ['Situation', 'Usual treatment'],
    rows: [
      ['Most LC-I and APC-I (symphysis under 2.5 cm)', 'Non-operative: protected weight bearing with a frame or crutches; serial X-rays after mobilisation. If the posterior ring displaces over 1 cm, stop weight bearing and consider surgery.'],
      ['Absolute surgical indications', 'Open pelvic fracture or visceral perforation; open-book or vertically unstable fracture with haemodynamic instability.'],
      ['Relative indications', 'Symphyseal diastasis over 2.5 cm, leg-length discrepancy over 1.5 cm, rotational deformity, sacral displacement over 1 cm, intractable pain.'],
      ['Resuscitative stage', 'Binder or anterior external fixator (iliac crest pins or supra-acetabular pins) controls the ring in an unstable patient; external fixation cannot definitively treat posteriorly unstable injuries.'],
      ['Definitive fixation', 'Symphysis: plate. Iliac wing: lag screws and neutralisation plates. Sacroiliac dislocation: iliosacral screws or anterior SI plate. Sacral fracture: noncompressive iliosacral screws or plate (transiliac bar can compress nerves). Bilateral posterior injuries: posterior screws or lumbopelvic fixation.']
    ]
  },
  technique: [
    'Percutaneous posterior fixation lowers infection risk when there is a Morel-Lavallée lesion (degloving, colonised in up to a third): debride thoroughly first.',
    'Open injuries: priority is haemorrhage control, then rectum, anus, vagina and urogenital evaluation; colostomy if the faecal stream contacts an open wound.'
  ],
  aftercare: [
    'Pulmonary hygiene and early mobilisation; VTE prophylaxis (mechanical plus chemical if allowed; caval filter in high-risk patients who cannot be anticoagulated).',
    'Partial weight bearing on the affected side for at least 6 weeks, full weight bearing by about 12 weeks (weight bearing as tolerated is supported for low-energy LC-I).'
  ],
  complications: [
    'Haemorrhage (APC injuries bleed the most), urological injury (up to 20%), neurological injury (Denis I sacral fractures 6%, II 28%, III 57%).',
    'VTE, infection, malunion and nonunion (chronic pain, limb length difference, sitting problems), long-term sexual and urinary dysfunction.',
    'Mortality drivers: posterior disruption (APC III, VS, LC III), head or abdominal injury, shock, transfusion volume, open injury.'
  ],
  pitfalls: [
    'Rocking or springing the pelvis (re-starts bleeding).',
    'Missing urethral, rectal or vaginal injury.',
    'Treating "just rami fractures" in the elderly without checking the posterior ring on CT.',
    'Using an anterior external fixator as definitive treatment for a posteriorly unstable pelvis.'
  ],
  quiz: [
    { q: 'A pedestrian has symphyseal diastasis of 3.5 cm with widened anterior SI joints, posterior ligaments intact and stable haemodynamics. Which Young-Burgess type?', options: ['APC I', 'APC II (open book, vertically stable)', 'LC I', 'VS'], answer: 1, explain: 'More than 2.5 cm of diastasis with intact posterior ligaments is APC II.' },
    { q: 'A man has blood at the meatus after a pelvic fracture. What next?', options: ['Pass a urinary catheter immediately', 'Retrograde urethrogram before catheterisation (urethral injury suspected)', 'Ignore', 'CT head'], answer: 1, explain: 'Blood at the meatus suggests urethral injury; catheterising blindly can worsen it.' },
    { q: 'Which is NOT an indication for pelvic surgery?', options: ['Open pelvic fracture', 'Symphyseal diastasis of 4 cm', 'LC-I sacral impaction with stable ring', 'Vertically unstable fracture with shock'], answer: 2, explain: 'Most LC-I fractures are stable and managed non-operatively.' }
  ]
});
