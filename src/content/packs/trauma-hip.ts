import { KOVAL_CH, MCRAE_FIG } from '../courtesy';
import { cards, dodont, facts, fig, ifthen, link, pack, quickFig, sequence, table } from './kit';

const C = (fig: string, page: string) => MCRAE_FIG(17, 'Hip', fig, page);

export const traumaHipFracture = pack({
  id: 'trauma-hip-fracture-guide', title: 'Hip Fracture: Neck of Femur, Trochanteric, Subtrochanteric', place: 'traumaHip', updated: '2026-12-24',
  summary: 'Painful hip assessment, Shenton line, occult fracture, Garden and Pauwels, Evans, intracapsular choice (screws, hemiarthroplasty, total hip replacement), DHS versus nail, tip-apex distance',
  aliases: ['neck of femur', 'NOF', 'femoral neck fracture', 'intertrochanteric', 'subtrochanteric', 'Garden classification', 'Pauwels', 'Evans classification', 'dynamic hip screw', 'DHS', 'cephalomedullary nail', 'hemiarthroplasty', 'tip apex distance', 'cannulated screws', 'occult hip fracture', 'Shenton line', 'reverse oblique', 'basicervical', 'hip fracture elderly'],
  badges: ['McRae ch. 17', 'Handbook ch. 29 to 31'],
  basis: 'McRae 4e ch. 17 (Hip) and Handbook of Fractures 6e ch. 29 to 31',
  tagline: 'Displaced neck in the elderly: replace. Trochanteric: sliding screw or nail by stability. Operate within 24 to 48 hours.',
  stats: [
    ['24 to 48 h', 'Single definitive operation, after optimising the patient', 'op', 'McRae ch. 17, orthopaedic management.'],
    ['30%', 'Of elderly hip fracture patients die within a year; 25% of the rest do not return to independent living', 'warn', 'McRae ch. 17, hip fractures.'],
    ['Under 25 mm', 'Tip-apex distance (AP plus lateral) to prevent lag-screw cut-out', 'op', 'McRae ch. 17, dynamic hip screw.'],
    ['>10°', 'Posterior tilt on the lateral view: treat as displaced', 'warn', 'McRae ch. 17, Garden classification.']
  ],
  look: [
    ['Shortened, externally rotated leg, groin tenderness, pain on pin-rolling, cannot straight-leg raise.', 'McRae ch. 17, Fig. 17.8.'],
    ['Why did they fall? Look for infection, cardiac or neurological cause, and previous hip surgery.', 'McRae ch. 17, emergency department management.'],
    'Check Shenton line on the AP pelvis and displacement on the lateral view'
  ],
  act: [
    ['AP pelvis and lateral hip; if the AP is poor, repeat with the foot internally rotated (coned view). If nothing shows and the patient cannot walk: MRI or CT.', 'McRae ch. 17, radiology.'],
    ['No traction or splint is needed for most hip fractures.', 'McRae ch. 17, immobilisation.'],
    ['Plan one definitive operation within 24 to 48 hours.', 'McRae ch. 17, orthopaedic management.']
  ],
  flags: [
    ['Intracapsular displaced fractures threaten the head blood supply: avascular necrosis and non-union.', 'McRae ch. 17, anatomy and vascular supply.'],
    ['Metastases favour the lesser trochanter and subtrochanteric region; take AP and lateral femur if suspicious.', 'McRae ch. 17, radiology.']
  ],
  numbers: ['Garden 1 and 2 undisplaced; 3 and 4 displaced', 'Pauwels 3 (over 70°) is shear: use fixed-angle fixation', 'TAD under 25 mm'],
  key: [
    ['Intracapsular fractures disrupt retinacular vessels; extracapsular fractures rarely do.', 'McRae ch. 17, Fig. 17.4 and 17.5.'],
    ['Garden is unreliable between types: reduce it to undisplaced (1, 2) versus displaced (3, 4).', 'McRae ch. 17, Garden classification.'],
    ['Reverse oblique and subtrochanteric fractures need a nail; a sliding screw will collapse them.', 'McRae ch. 17, Evans classification.']
  ],
  glance: [
    cards('Regions', ['Intracapsular', 'Head blood supply at risk', 'Fix or replace', 'warn'], ['Intertrochanteric', 'Most common', 'DHS or nail', 'info'], ['Subtrochanteric', 'Within 5 cm of the lesser trochanter', 'Nail', 'info'], ['Basicervical', 'Extracapsular, base of neck', 'DHS with anti-rotation screw', 'info']),
    sequence('Hip fracture pathway', 'Analgesia, AP pelvis and lateral', 'Medical optimisation, find the cause of the fall', 'Classify: region, displacement, stability', 'Choose implant (decision table)', 'Surgery 24 to 48 hours, full weight-bearing'),
    dodont(['Check Shenton line', 'Repeat a poor AP with internal rotation', 'Look for the cause of the fall'], ['Fix a displaced neck in an elderly patient', 'Put a DHS in a reverse oblique fracture', 'Place a lag screw high or anterior in the head'])
  ],
  mistakes: [
    ['Fixing a displaced neck fracture in an elderly patient', 'Avascular necrosis, non-union and construct failure are much commoner.', 'Replace the joint (McRae ch. 17; Handbook ch. 29).'],
    ['Using a sliding hip screw for a reverse oblique fracture', 'The fracture line is unstable and keeps displacing.', 'Use a cephalomedullary nail (McRae ch. 17).'],
    ['Accepting a bad AP film', 'External rotation hides a fracture line.', 'Analgesia, internally rotate the foot and repeat (McRae ch. 17).']
  ],
  from: 'McRae 4e ch. 17; Handbook of Fractures 6e ch. 29 to 31.',
  refs: ['mcrae4-c17', 'koval-hof6'],
  verify: ['ATLS is not among our sources.', 'McRae ch. 17 and Handbook of Fractures 6e ch. 29 to 31 were used. Garden is also on /classifications. Surgical steps for hemiarthroplasty, DHS and nailing are not copied here; they will go on a technique page. Time to surgery and mortality figures are McRae wording.'],
  parts: [
    { id: 'read', title: 'Assess and image', refs: ['mcrae4-c17'], blocks: [
      quickFig('tr-hp-exam', 'Clinical signs of a displaced hip fracture: short, externally rotated leg (a), groin tenderness (b), pain on pin-rolling (c).', C('17.8', '358')),
      fig('tr-hp-shenton', 'AP pelvis: Shenton arcs (A); lateral view: head aligned centrally on the neck (B).', C('17.2', '354')),
      fig('tr-hp-xr', 'A subtle valgus-impacted fracture on AP (A); the lateral view shows displacement better (B).', C('17.3', '355')),
      facts(
        ['Comfortable active hip movement usually excludes a hip or acetabular fracture.', 'McRae ch. 17, move.'],
        ['Pin-rolling and axial loading hurt in a hip fracture and much less in a ramus fracture.', 'McRae ch. 17, move.'],
        ['MRI and CT are highly sensitive for occult fracture; bone scan is unreliable in the first 3 days.', 'McRae ch. 17, occult hip fracture.'],
        ['An ambulant patient with normal films may go home with return advice; a non-ambulant one needs MRI or CT.', 'McRae ch. 17, occult hip fracture.']
      ),
      link('/topic/trauma-hip-dislocation-guide', 'Hip dislocation and femoral head fracture')
    ] },
    { id: 'classify', title: 'Classify', refs: ['mcrae4-c17', 'koval-hof6'], blocks: [
      fig('tr-hp-vasc', 'Blood supply of the femoral head: circumflex arteries (a, b), ring (c), retinacular vessels (d), ligamentum teres (e).', C('17.4', '355')),
      fig('tr-hp-regions', 'Regions of the proximal femur: intracapsular, basicervical, intertrochanteric, subtrochanteric (within 5 cm of the lesser trochanter).', C('17.5', '356')),
      fig('tr-hp-garden', 'Garden classification: 1 impacted, 2 complete undisplaced, 3 partly displaced, 4 fully displaced.', C('17.6', '356')),
      fig('tr-hp-pauwel', 'Pauwels classification: 30°, 50°, 70° from the horizontal.', C('17.7', '357')),
      fig('tr-hp-evans', 'Modified Evans classification of extracapsular fractures (1 to 5).', C('17.19', '368')),
      table('Classifications', ['System', 'Types', 'Use'], [
        ['Garden', '1 valgus impacted; 2 undisplaced; 3 partly displaced; 4 displaced', 'Group as undisplaced or displaced'],
        ['Pauwels', '1 under 30°; 2 about 50°; 3 about 70°', 'Type 3 shears: fixed-angle device (McRae); Handbook uses 30, 31 to 50, over 50'],
        ['Modified Evans', '1 basicervical; 2 simple intertrochanteric; 3 comminuted; 4 reverse oblique; 5 subtrochanteric', 'Guides DHS versus nail'],
        ['AO', 'A1 simple, A2 comminuted, A3 reverse oblique and subtrochanteric', 'Grouping']
      ], C('17.6, 17.7, 17.19', '356 to 368'))
    ] },
    { id: 'choose', title: 'Which one, and when', refs: ['mcrae4-c17', 'koval-hof6'], blocks: [
      fig('tr-hp-cann', 'Cannulated screws: low guide wire above the calcar, posterior wire, and an anterosuperior wire; start at the upper lesser trochanter.', C('17.9', '360')),
      fig('tr-hp-arthro', 'Arthroplasty for hip fracture: total hip replacement (A), unipolar (B) and bipolar (C) hemiarthroplasty.', C('17.10', '361')),
      ifthen('Intracapsular fractures', [['Undisplaced or valgus impacted', 'Fix in situ: cannulated screws or DHS (or arthroplasty by preference)', 'McRae ch. 17; Handbook: 3 screws, up to 40% displace if not fixed.'], ['Undisplaced but poor bone (rheumatoid, renal failure, osteomalacia) or painful hip arthritis', 'Arthroplasty, not screws', 'McRae ch. 17; Handbook ch. 29 (pathological, arthritis, Paget).'], ['Displaced, under 55, high energy', 'Urgent reduction and fixation: DHS plus anti-rotation screw for Pauwels 3', 'McRae ch. 17; Handbook ch. 29.'], ['Displaced, elderly, active and independent', 'Total hip replacement', 'McRae ch. 17; Handbook ch. 29.'], ['Displaced, elderly, low demand, dependent', 'Cemented hemiarthroplasty', 'McRae ch. 17; Handbook ch. 29.'], ['Severely ill, bedridden, demented', 'Consider non-operative care or replacement for pain', 'Handbook ch. 29.']]),
      ifthen('Extracapsular fractures', [['Simple intertrochanteric (Evans 2)', 'Dynamic hip screw', 'McRae ch. 17, Box 17.1.'], ['Basicervical (Evans 1)', 'DHS plus an anti-rotation screw or wire', 'McRae ch. 17.'], ['Comminuted intertrochanteric (Evans 3)', 'DHS, or nail to limit shortening', 'McRae ch. 17.'], ['Reverse oblique (Evans 4)', 'Cephalomedullary nail (Handbook: 95° fixed-angle device or nail)', 'McRae ch. 17; Handbook ch. 30.'], ['Subtrochanteric (Evans 5)', 'Cephalomedullary nail', 'McRae ch. 17.']]),
      table('DHS or nail', ['', 'Dynamic hip screw', 'Cephalomedullary nail'], [
        ['Lever arm', 'Long', 'Short: better for comminuted or subtrochanteric fractures'],
        ['Sliding of the lag screw', 'Larger: more neck shortening', 'Reduced'],
        ['Incision', 'Open, muscle-splitting', 'Can be percutaneous'],
        ['Downsides', 'Collapse in unstable patterns', 'More implant-related fracture at the nail tip (short nails), more expensive, technically harder'],
        ['Evidence', 'Lowest cost implant (Handbook)', 'Not shown to be better for stable intertrochanteric fractures']
      ], C('17.24', '369')),
      facts(
        ['A lag screw sits centrally near the apex of the head; keep tip-apex distance (Xap plus Xlat) under 25 mm. A slightly inferior and posterior tip is acceptable; superior or anterior is not.', 'McRae ch. 17, DHS.'],
        ['Cannulated screws: start at the upper lesser trochanter level; distal to it creates a stress riser.', 'McRae ch. 17; Handbook ch. 29.'],
        ['Cemented stems are preferred in hip fracture: survival is higher; uncemented stems carry a fracture risk in weak bone.', 'McRae ch. 17; Handbook ch. 29 (cemented: less thigh pain, hypotension risk with pressurisation).'],
        ['Full weight-bearing is allowed after DHS, nail, screws or hemiarthroplasty; toe-touch for 6 weeks after fixation of a displaced neck in the young.', 'McRae ch. 17.']
      )
    ] },
    { id: 'tech', title: 'Implants and set-up', refs: ['mcrae4-c17'], blocks: [
      fig('tr-hp-young', 'Surgery for a displaced intracapsular fracture in the young: reduction, joystick wires, DHS with anti-rotation screw.', C('17.18', '367')),
      fig('tr-hp-dhs', 'Dynamic hip screw on X-ray.', C('17.20', '368')),
      fig('tr-hp-dhsparts', 'DHS: lag screw and barrel plate components.', C('17.21', '369')),
      fig('tr-hp-tad', 'Tip-apex distance of Baumgaertner: Xap plus Xlat under 25 mm.', C('17.22', '369')),
      fig('tr-hp-cmn', 'Cephalomedullary nail.', C('17.23', '369')),
      fig('tr-hp-dhsnail', 'DHS (left) against nail (right): shorter lever arm (a) and sliding distance (b).', C('17.24', '369')),
      fig('tr-hp-setup', 'Set-up on a radiolucent traction table; uninjured limb out of the beam.', C('17.25', '370')),
      fig('tr-hp-fluoro', 'Image intensifier positioning: AP and true lateral.', C('17.26', '371')),
      facts(
        ['Extracapsular reduction: traction then internal rotation of the foot until the patella points up.', 'McRae ch. 17, DHS technique.'],
        ['For nailing, the "banana position" brings the trunk away from the hip to reach the entry point.', 'McRae ch. 17, set-up.']
      )
    ] },
    { id: 'koval', title: 'Cross-check: Handbook of Fractures 6e', refs: ['koval-hof6', 'mcrae4-c17'], blocks: [
      table('Handbook of Fractures against McRae', ['Point', 'Handbook of Fractures', 'McRae'], [
        ['Classification use', 'Poor reliability: describe as nondisplaced or displaced', 'Same: undisplaced (Garden 1, 2) or displaced (3, 4)'],
        ['Pauwels', 'Under 30°, 31 to 50°, over 50°', 'Types 1 to 3 at about 30°, 50°, 70°'],
        ['Nondisplaced neck', 'In situ 2 to 3 cancellous screws; up to 40% displace if unfixed; 5% to 15% osteonecrosis', 'Cannulated screws or DHS, or arthroplasty'],
        ['Displaced, young', 'Urgent closed or open reduction and fixation; fixed angle may help', 'Urgent reduction and fixation; DHS with anti-rotation screw for Pauwels 3'],
        ['Displaced, elderly', 'High demand: nearly all total hip replacement; ORIF has about 40% reoperation; low demand: cemented unipolar hemiarthroplasty', 'High demand total hip replacement; low demand hemiarthroplasty'],
        ['Bipolar head', 'No proven benefit over unipolar; unipolar cheaper', 'Bipolar theoretically reduces acetabular wear, not proven'],
        ['Complications of ORIF', 'Non-union up to 5% (undisplaced) and 25% (displaced); osteonecrosis up to 10% and 30%', 'AVN and non-union higher in displaced fractures'],
        ['Reverse oblique', 'Treat as subtrochanteric: 95° fixed-angle device or nail', 'Cephalomedullary nail']
      ], KOVAL_CH(29, 'Femoral Neck Fractures'))
    ] }
  ]
});

export const traumaHipDislocation = pack({
  id: 'trauma-hip-dislocation-guide', title: 'Hip Dislocation, Femoral Head and Periprosthetic Fractures', place: 'traumaHip', updated: '2026-12-24',
  summary: 'Posterior and anterior hip dislocation, closed reduction, dislocated hip replacement, Pipkin femoral head fractures, Vancouver periprosthetic hip fractures',
  aliases: ['hip dislocation', 'posterior dislocation hip', 'dashboard injury', 'hip reduction', 'Allis', 'Pipkin', 'femoral head fracture', 'dislocated hip replacement', 'dislocated THR', 'Vancouver classification', 'periprosthetic fracture hip', 'sciatic nerve palsy'],
  badges: ['McRae ch. 17', 'Handbook ch. 27 and 28'],
  basis: 'McRae 4e ch. 17 (Hip: dislocation, Pipkin, periprosthetic) and Handbook of Fractures 6e ch. 27 and 28',
  tagline: 'Reduce a native hip as soon as it is recognised, with full relaxation. Then CT, check the nerve, and look for a head fracture.',
  stats: [
    ['6 hours', 'Reduction within 6 hours lowers avascular necrosis', 'warn', 'McRae ch. 17, complications.'],
    ['10%', 'Sciatic nerve palsy after a native hip dislocation (Handbook: 10% to 20%)', 'warn', 'McRae ch. 17, complications; Handbook ch. 27.'],
    ['Up to 10%', 'Avascular necrosis after native dislocation (Handbook: 2% to 17%)', 'info', 'McRae ch. 17, complications; Handbook ch. 27.'],
    ['6 weeks', 'Flexion limited to 90° in neutral rotation after native dislocation', 'op', 'McRae ch. 17, outpatient management.']
  ],
  look: [
    ['Native hip: high-energy injury; shortened, flexed, internally rotated limb in the common posterior type.', 'McRae ch. 17, Fig. 17.35.'],
    ['Dashboard injury: look for patella, femoral shaft, hip and posterior wall injury, and the sciatic nerve.', 'McRae ch. 17, Fig. 17.33.'],
    'Hip replacement: low energy, flexion and internal rotation (shoes, low seat)'
  ],
  act: [
    ['AP pelvis diagnoses; look for associated acetabular, head or neck fractures.', 'McRae ch. 17, radiological features.'],
    ['Reduce native hip on recognition under full muscle relaxation; check stability after.', 'McRae ch. 17, closed reduction.'],
    ['CT after reduction for the head, socket and loose bodies; knee extension splint until awake.', 'McRae ch. 17.']
  ],
  flags: [
    ['Femoral neck or shaft fracture, large posterior wall fragment, loose body or incongruent reduction: open reduction.', 'McRae ch. 17, open reduction.'],
    ['Do not dislocate the hip again while testing stability; it scuffs the cartilage.', 'McRae ch. 17, closed reduction.']
  ],
  numbers: ['Pipkin 1 below the fovea, 2 above, 3 with neck fracture, 4 with acetabular fracture', 'Vancouver A trochanter, B around stem, C below stem', 'Native dislocation 10% sciatic palsy'],
  key: [
    ['Posterior is the common direction; the femoral head looks small and the lesser trochanter small on the AP pelvis.', 'McRae ch. 17, Fig. 17.36.'],
    ['A "clunk" after reducing a hip replacement may only be the head touching the cup rim: check limb length and position.', 'McRae ch. 17, dislocated THR.'],
    ['Periprosthetic fractures: classify first by position and implant stability.', 'McRae ch. 17, Vancouver classification.']
  ],
  glance: [
    cards('Pipkin', ['Type 1', 'Head fracture below the fovea', 'Non-weight-bearing part', 'info'], ['Type 2', 'Above the fovea', 'Weight-bearing: fix', 'warn'], ['Type 3', 'With neck fracture', 'Poor outlook', 'warn'], ['Type 4', 'With acetabular fracture', 'Treat both', 'info']),
    sequence('Dislocated native hip', 'Resuscitate, full survey', 'AP pelvis', 'Reduce under relaxation', 'Stability and nerve check, repeat X-ray', 'CT, refer to orthopaedics'),
    dodont(['Reduce early with full relaxation', 'CT after reduction', 'Record sciatic nerve before and after'], ['Leave a native hip out overnight', 'Re-dislocate to test stability', 'Treat a clunk as proof of reduction in a replacement'])
  ],
  mistakes: [
    ['Delay to reduction', 'Avascular necrosis is lower if reduced within 6 hours.', 'Reduce on recognition (McRae ch. 17).'],
    ['No CT after reduction', 'Loose bodies and head fractures are missed.', 'CT every reduced native hip (McRae ch. 17).'],
    ['Nailing a Vancouver C fracture', 'The stem is in the canal; two implants close together create a stress riser.', 'Plate it with overlap of the stem (McRae ch. 17).']
  ],
  from: 'McRae 4e ch. 17; Handbook of Fractures 6e ch. 27 and 28.',
  refs: ['mcrae4-c17', 'koval-hof6'],
  verify: ['ATLS is not among our sources.', 'McRae ch. 17 and Handbook of Fractures 6e ch. 27 and 28 were used. Sedation drugs and doses are not given in either source and are not included. Anterior dislocation reduction is described only briefly in McRae.'],
  parts: [
    { id: 'native', title: 'Native hip dislocation', refs: ['mcrae4-c17', 'koval-hof6'], blocks: [
      fig('tr-hp-dash', 'Dashboard injury: knee strike can break the patella (a), femur (b), hip (c), posterior wall (d) and injure the sciatic nerve (e).', C('17.33', '378')),
      quickFig('tr-hp-postapp', 'Posterior dislocation: shortened, internally rotated leg; less evident if the femur is broken (a).', C('17.35', '378')),
      fig('tr-hp-dislxr', 'AP pelvis of a posterior dislocation.', C('17.36', '379')),
      fig('tr-hp-reduce', 'Closed reduction of a posterior dislocation: flex to 90° and lift (1), or use the floor and knees for leverage (2).', C('17.37', '379')),
      facts(
        ['Up to 50% have a fracture elsewhere; most are men aged 16 to 40 in road crashes.', 'Handbook ch. 27, epidemiology.'],
        ['Anterior dislocations are 10% to 15%; reduce with flexion and correcting abduction and external rotation, which can convert to posterior.', 'McRae ch. 17; Handbook ch. 27.'],
        ['After reduction, bring the hip slowly back toward 90° and press down on the knee to test stability; instability suggests posterior wall fixation.', 'McRae ch. 17, closed reduction.'],
        ['A small fragment in the cotyloid fossa with soft tissue attachment may be left; loose fragments need exploration.', 'McRae ch. 17, radiological features.'],
        ['Full weight-bearing but active flexion to 90° in neutral rotation for 6 weeks; protected weight-bearing 6 weeks if a posterior wall was fixed.', 'McRae ch. 17, outpatient management.']
      ),
      ifthen('Which one, and when', [['Congruent after closed reduction, stable', 'Closed management, restricted flexion for 6 weeks', 'McRae ch. 17.'], ['Cannot reduce, incongruent, loose body, or associated head, neck or posterior wall fracture', 'Open reduction (Kocher-Langenbeck exposes the head, wall and sciatic nerve)', 'McRae ch. 17.'], ['Femoral neck or shaft fracture also present', 'Fix the femoral fracture first, then reduce the head', 'McRae ch. 17.'], ['New sciatic palsy after reduction', 'Urgent exploration (Handbook: surgical urgency)', 'Handbook ch. 26.']]),
      link('/topic/trauma-acetabulum-guide', 'Acetabular fractures (posterior wall)')
    ] },
    { id: 'pipkin', title: 'Femoral head fractures (Pipkin)', refs: ['mcrae4-c17', 'koval-hof6'], blocks: [
      fig('tr-hp-pipkin', 'Pipkin classification of femoral head fractures (1 to 4).', C('17.38', '381')),
      facts(
        ['Small or comminuted fragments are excised; large suprafoveal fragments are reduced and fixed.', 'McRae ch. 17, orthopaedic management.'],
        ['Approach: Smith-Peterson, trochanteric osteotomy or surgical dislocation; fix with 2-mm titanium or headless screws.', 'McRae ch. 17.'],
        ['Pipkin 1 and 2 have the prognosis of a simple dislocation; type 3 has about 50% osteonecrosis; type 4 follows the acetabular fracture.', 'Handbook ch. 28.'],
        ['Type 2 can only be treated non-operatively if CT and repeat films show an anatomic reduction.', 'Handbook ch. 28.']
      ),
      ifthen('Which one, and when', [['Pipkin 1, anatomic or small fragment', 'Non-operative if reduction is congruent; excise small fragments that do not lose stability', 'Handbook ch. 28.'], ['Pipkin 2', 'Open reduction and internal fixation, anterior approach', 'Handbook ch. 28; McRae ch. 17.'], ['Pipkin 3', 'Treat the neck fracture and head together; poor prognosis', 'Handbook ch. 28.'], ['Pipkin 4', 'Treat in tandem with the acetabular fracture', 'Handbook ch. 28.']])
    ] },
    { id: 'thr', title: 'Dislocated hip replacement', refs: ['mcrae4-c17'], blocks: [
      fig('tr-hp-thrdis', 'Dislocated total hip replacement.', C('17.34', '378')),
      facts(
        ['Reduce under procedural sedation; complete relaxation is not normally needed.', 'McRae ch. 17, dislocated THR.'],
        ['Perseverance usually works; if not, general anaesthesia with relaxation; rarely open reduction, where malposition can be revised.', 'McRae ch. 17, dislocated THR.'],
        ['Knee extension splint while recovering from sedation; check the components are seated on repeat X-ray.', 'McRae ch. 17.'],
        ['Teach at-risk positions (flexion, internal rotation); recurrent instability: consider revision.', 'McRae ch. 17, outpatient management.']
      )
    ] },
    { id: 'peri', title: 'Periprosthetic fractures (Vancouver)', refs: ['mcrae4-c17'], blocks: [
      fig('tr-hp-vancouver', 'Vancouver classification: A (trochanters), B1, B2, B3 (around the stem), C (below the stem).', C('17.39', '382')),
      table('Vancouver management', ['Type', 'Implant and bone', 'Treatment'], [
        ['A', 'Stable', 'Conservative'],
        ['B1', 'Stable, well fixed', 'Open reduction and internal fixation; be cautious of transverse fractures at the tip; consider revision, double plates or allograft'],
        ['B2', 'Loose, good bone', 'Revision, usually a long stem; a loose polished tapered cemented stem may be reconstructed'],
        ['B3', 'Loose, poor bone', 'Long-stem revision with graft, or proximal femoral endoprosthesis'],
        ['C', 'Shaft fracture below a stable stem', 'Plate overlapping the stem; avoid a nail ("kissing implants")']
      ], C('Table 17.1', '383')),
      facts(
        ['History of thigh pain before the fall suggests a loose stem.', 'McRae ch. 17, clinical features.'],
        ['Fixation: cerclage wires then a lateral plate; screws through the cement mantle give better grip; if cement or bone is deficient, revision is more appropriate.', 'McRae ch. 17, surgical technique.'],
        ['Aim for one operation that allows full weight-bearing without delay.', 'McRae ch. 17.']
      )
    ] },
    { id: 'koval', title: 'Cross-check: Handbook of Fractures 6e', refs: ['koval-hof6', 'mcrae4-c17'], blocks: [
      table('Handbook of Fractures against McRae', ['Point', 'Handbook of Fractures', 'McRae'], [
        ['Sciatic nerve palsy', '10% to 20% of posterior dislocations', 'About 10% of native dislocations; one third recover fully, one third partly, one third not'],
        ['Avascular necrosis', '2% to 17%', 'Up to 10%; reduction within 6 hours lowers it'],
        ['Osteoarthritis', '16% after dislocation', 'About 25% within 8 years'],
        ['Pipkin prognosis', 'Types 1 and 2 as simple dislocation (1% to 10% osteonecrosis if reduced under 6 hours); type 3 about 50%', 'Not quantified']
      ], KOVAL_CH(27, 'Hip Dislocations'))
    ] }
  ]
});
