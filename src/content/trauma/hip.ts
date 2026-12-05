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
