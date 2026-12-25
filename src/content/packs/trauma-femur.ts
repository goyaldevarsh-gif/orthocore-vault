import { KOVAL_CH, MCRAE_FIG, RG10_CH } from '../courtesy';
import { cards, dodont, facts, fig, ifthen, link, pack, quickFig, sequence, table, warn } from './kit';

const C = (fig: string, page: string) => MCRAE_FIG(18, 'Femur', fig, page);

export const traumaFemoralShaft = pack({
  id: 'trauma-femoral-shaft-guide', title: 'Femoral Shaft Fracture: Traction, Nail, Plate', place: 'traumaFemur', updated: '2026-12-24',
  summary: 'Femoral shaft fracture: blood loss, traction, damage control, antegrade and retrograde nailing, plating, external fixation, ipsilateral neck fracture, follow-up and complications',
  aliases: ['femur shaft', 'femoral nail', 'intramedullary nail femur', 'antegrade nail', 'retrograde nail', 'Thomas splint', 'skin traction', 'skeletal traction', 'ipsilateral neck and shaft', 'Winquist', 'femur plate', 'femur external fixator', 'fat embolism', 'rotation check femur', 'back-slap'],
  badges: ['Rockwood ch. 57', 'McRae ch. 18', 'Handbook ch. 32'],
  basis: 'McRae 4e ch. 18 (Femur: shaft) and Handbook of Fractures 6e ch. 32. Cross-checked against Rockwood and Green 10e ch. 57 and the Handbook of Fractures 6e (see the cross-check sections)',
  tagline: 'A broken femur bleeds a litre or more. Realign and splint, search the neck, then nail it. Check rotation before leaving the table.',
  stats: [
    ['Over 1 litre', 'Blood loss in a closed femoral fracture; more if open', 'warn', 'McRae ch. 18, clinical assessment.'],
    ['Up to 5%', 'Occult femoral neck fracture with a shaft fracture (Handbook: 3% to 5%)', 'warn', 'McRae ch. 18; Handbook ch. 32.'],
    ['24 hours', 'Aim to stabilise within 24 hours if possible', 'op', 'Handbook ch. 32.'],
    ['Over 10°', 'Rotational difference between legs on the table: revise', 'op', 'McRae ch. 18, post procedure.']
  ],
  look: [
    ['Deformity, thigh swelling, open wounds; check the hip, knee and acetabulum for associated injury.', 'McRae ch. 18, examination.'],
    ['Mark the dorsalis pedis and posterior tibial pulses with ink and record femoral and sciatic nerve function.', 'McRae ch. 18, neurovascular assessment.'],
    'Young man after high energy, or an elderly person after a fall: the first needs a full survey, the second a medical work-up'
  ],
  act: [
    ['AP and lateral femur including hip and knee, repeat after traction; CT the neck if unsure.', 'McRae ch. 18, radiological features.'],
    ['Reduce under sedation or a femoral nerve block and apply traction (skin traction in the resus room) to cut bleeding, pain and fat embolism.', 'McRae ch. 18, closed reduction.'],
    ['Admit for nailing; the standard of care is an intramedullary nail.', 'McRae ch. 18; Handbook ch. 32.']
  ],
  flags: [
    ['An ankle-strap traction splint that stays on for more than a few hours causes skin necrosis: convert to skin or skeletal traction.', 'McRae ch. 18, non-operative.'],
    ['Severely injured or in extremis: damage control with external fixation, nail later.', 'Handbook ch. 32.']
  ],
  numbers: ['Check rotation by hip and knee flexion to 90°: over 10° difference needs revision', 'Traction 11% to 15% of body weight (Handbook)', 'Average union time 40 weeks after nailing'],
  key: [
    ['Traction restores length and alignment and the limb realigns; anatomical reduction is not needed.', 'McRae ch. 18, traction.'],
    ['Stable transverse patterns allow full weight-bearing at once; comminuted patterns make the nail load-bearing, so some surgeons wait for callus.', 'McRae ch. 18, postoperative restrictions.'],
    ['Nonunion and infection after closed nailing are rare (under 1% each).', 'McRae ch. 18, complications.']
  ],
  glance: [
    cards('Fixation', ['Nail', 'Standard of care', 'Antegrade or retrograde', 'op'], ['Plate', 'Narrow canal, malunion, open wound exposed', 'Needs long plate', 'info'], ['External fixator', 'Damage control or contamination', 'Convert to nail later', 'warn'], ['Traction', 'Temporary only', 'Skin or skeletal', 'info']),
    sequence('Femoral shaft', 'Survey, resuscitate, mark pulses', 'Reduce and apply traction', 'Image femur, hip and knee, search the neck', 'Nail within 24 hours if possible', 'Check rotation, length, pulses on the table'),
    dodont(['Mark the pulses with ink', 'Image the femoral neck', 'Check rotation before leaving the table'], ['Leave an ankle-strap splint on for days', 'Plate by habit', 'Miss an ipsilateral hip fracture'])
  ],
  mistakes: [
    ['Missing an ipsilateral femoral neck fracture', 'Up to 5% have one and it needs a different plan.', 'Look at the neck on every film and again after nailing; CT if doubt (McRae ch. 18).'],
    ['Leaving the rotation unchecked', 'Malrotation is the commonest nailing error and cannot be fixed later.', 'Flex hip and knee to 90°, compare rotation, over 10° revise (McRae ch. 18).'],
    ['Trochanteric nail started too lateral', 'The nail goes into varus.', 'Start at the tip of the greater trochanter in line with the canal (McRae ch. 18).']
  ],
  from: 'McRae 4e ch. 18; Handbook of Fractures 6e ch. 32.',
  refs: ['rg10-ch57', 'koval-hof6', 'mcrae4-c18'],
  verify: ['ATLS is not among our sources.', 'McRae ch. 18 and Handbook of Fractures 6e ch. 32 were used. The traction pages already cover Thomas splints; this page links to them. Reamed or unreamed nailing and timing in polytrauma are discussed in the Handbook as controversial.', 'Rockwood and Green 10e ch. 57 was read for the key facts in the Rockwood section; where it differs from McRae both numbers are shown. Not every sentence of the chapter was compared.'],
  parts: [
    { id: 'first', title: 'Emergency care and traction', refs: ['mcrae4-c18'], blocks: [
      fig('tr-fe-xr', 'Femur before (A) and after (B) traction.', C('18.4', '390')),
      fig('tr-fe-splint', 'Emergency traction splint with ankle strap: for a short transfer only.', C('18.5', '391')),
      fig('tr-fe-blood', 'Blood supply of the femur: profunda perforators and the superficial femoral artery.', C('18.3', '390')),
      facts(
        ['Traction relieves pain, reduces bleeding and prevents complications by balancing quadriceps and hamstring pull.', 'McRae ch. 18, traction.'],
        ['Repeated movement of the bone ends can dislodge clot, increase pain, release fat and break the skin.', 'McRae ch. 18, closed reduction.'],
        ['Realigning the limb straightens a kinked femoral artery and improves distal flow.', 'McRae ch. 18, closed reduction.'],
        ['Use skin traction if short term and skeletal traction if more than a few days or the skin is poor; the Handbook uses 11% to 15% of body weight.', 'McRae ch. 18; Handbook ch. 32.']
      ),
      link('/topic/trauma-traction-guide', 'Traction: skin, skeletal, Thomas splint')
    ] },
    { id: 'choose', title: 'Which one, and when', refs: ['mcrae4-c18', 'koval-hof6'], blocks: [
      ifthen('Fixation', [['Most closed shaft fractures', 'Intramedullary nail (antegrade or retrograde)', 'McRae ch. 18; Handbook ch. 32: standard of care.'], ['Very proximal fracture, or elderly with high risk of later hip fracture', 'Cephalomedullary nail', 'McRae ch. 18.'], ['Ipsilateral neck, acetabular, patellar or tibial fracture; bilateral femur; obesity; pregnancy', 'Retrograde nail', 'McRae ch. 18; Handbook ch. 32.'], ['Extremely narrow canal, previous malunion, open wound already exposing the bone', 'Plate: reduce anatomically, lag, long plate', 'McRae ch. 18; Handbook ch. 32.'], ['Gross contamination, in extremis, or arterial repair first', 'Temporary external fixator, convert to nail later', 'McRae ch. 18; Handbook ch. 32.']]),
      table('Antegrade or retrograde', ['', 'Antegrade', 'Retrograde'], [
        ['Entry', 'Piriformis fossa or greater trochanter tip', 'Medial side of intercondylar notch, just anterior to Blumensaat line'],
        ['Position', 'Supine "banana" or lateral', 'Supine, knee flexed 45° on a bolster'],
        ['Good for', 'Most shafts', 'Distal fractures; bilateral; floating knee; neck fracture; obese; pregnant'],
        ['Watch', 'Start too lateral: varus; too anterior: blowout fracture', 'Nail proud in the knee; proximal locking near anterior thigh vessels; knee sepsis (Handbook)']
      ], C('18.14 and text', '398 to 406')),
      ifthen('Neck and shaft together', [['Neck undisplaced, recognised before surgery', 'Cephalomedullary nail for both', 'McRae ch. 18.'], ['Recognised after nailing, undisplaced', 'Cannulated screws around the nail, or revise to a cephalomedullary nail', 'McRae ch. 18.'], ['Neck displaced', 'Fix the neck first: open reduction, DHS, then retrograde nail or plate for the shaft; overlap the implants', 'McRae ch. 18.']]),
      facts(
        ['After nailing: reassess pulses, rotation (hip and knee 90°), length at the medial malleoli, and knee ligaments.', 'McRae ch. 18, post procedure.'],
        ['In the polytrauma patient, early external fixation then delayed nailing may lessen the surgical impact in extremis; nailing and reaming is debated.', 'Handbook ch. 32.']
      )
    ] },
    { id: 'nail', title: 'Nailing technique', refs: ['mcrae4-c18'], blocks: [
      quickFig('tr-fe-nails', 'Femoral nails: piriformis entry (A), trochanteric tip entry (B), lateral entry (C), lag screw cephalomedullary (D), reconstruction (E), retrograde (F).', C('18.14', '398')),
      fig('tr-fe-adjunct', 'Adjuncts to reduction: reduction device, wire pusher, external pressure, clamps.', C('18.21', '404')),
      fig('tr-fe-rsetup', 'Retrograde nail set-up: knee on a bolster; centre of canal and Blumensaat line.', C('18.23', '407')),
      fig('tr-fe-rclosed', 'Retrograde: correcting varus and valgus by moving the foot; flexion by moving the bolster.', C('18.24', '407')),
      fig('tr-fe-rinc', 'Retrograde nail: incision.', C('18.25', '407')),
      fig('tr-fe-rfluoro', 'Retrograde nail procedure on fluoroscopy (A to H).', C('18.26', '408')),
      facts(
        ['Rotation: knee epicondyle line horizontal and patella up; confirm fragments, spike alignment and cortical thickness on fluoroscopy.', 'McRae ch. 18, antegrade nailing.'],
        ['Back-slap the nail after distal locking if a gap remains.', 'McRae ch. 18, antegrade nailing.'],
        ['In osteoporotic bone use locking bolts instead of screws.', 'McRae ch. 18.']
      )
    ] },
    { id: 'other', title: 'Plate, fixator, neck and shaft', refs: ['mcrae4-c18', 'koval-hof6'], blocks: [
      fig('tr-fe-exfix', 'Temporary external fixation of a contaminated femur.', C('18.27', '409')),
      fig('tr-fe-plate', 'Femoral plating: spiral fracture with butterfly fragment (A); anatomical reduction, lag screw and neutralisation plate (B).', C('18.28', '410')),
      fig('tr-fe-neckshaft', 'Ipsilateral neck and shaft fractures: DHS with anti-rotation screw and a retrograde nail; the implants overlap (B).', C('18.29', '411')),
      facts(
        ['An external fixator is rarely definitive: pin infection, loss of reduction and a tethered quadriceps; convert to a nail early, in stages if in place over a week.', 'McRae ch. 18, external fixation.'],
        ['Plate lengths should leave four to five screw holes beyond each side of the fracture as comminution increases.', 'Handbook ch. 32.']
      )
    ] },
    { id: 'after', title: 'Follow-up and complications', refs: ['mcrae4-c18'], blocks: [
      table('Follow-up after nailing', ['Week', 'Check', 'Films'], [
        ['2', 'Wound, hip and knee motion, neurovascular state; start physiotherapy', 'AP and lateral femur'],
        ['6', 'Motion; start weight-bearing if it was restricted', 'Early callus'],
        ['16', 'Motion; physiotherapy continuing', 'Healing'],
        ['40', 'Discharge if united', 'Union (average 40 weeks)']
      ], C('Outpatient summary', '411')),
      facts(
        ['Fat embolism: 30% of long bone fractures have a hypoxic period; ARDS under 1%.', 'McRae ch. 18, complications.'],
        ['Nonunion under 1% after closed nailing; exchange nailing works in 80%.', 'McRae ch. 18, complications.'],
        ['Knee stiffness: manipulation, arthroscopic arthrolysis, quadricepsplasty if physiotherapy fails.', 'McRae ch. 18, complications.']
      )
    ] },
    { id: 'rockwood', title: 'Cross-check: Rockwood and Green 10e', refs: ['rg10-ch57', 'koval-hof6'], blocks: [
      table('Rockwood and Green against this page', ['Point', 'Rockwood and Green 10e', 'This page (McRae)'], [
        ['Timing', 'Stabilise within 24 hours in the multiply injured patient is the usual rule, but the timing of fixation in patients with head or chest injury is still debated; damage control (external fixator or traction first) is for patients who cannot tolerate nailing; one study found no difference between early total care and external fixation', 'Nail within 24 hours if possible. Same; Rockwood adds damage control for the unstable patient'],
        ['Neck fracture with shaft', 'Ipsilateral femoral neck fracture occurs in 1% to 9% (also given as 1% to 10%) of high-energy shaft fractures, whether occult or obvious; image the neck before and after nailing', '3% to 5% (Handbook). Rockwood range is wider'],
        ['Rotation check', 'A CT study of 76 nailed femurs found almost half had a rotational deformity of 20° that the clinical rotation examination missed; examine the other hip rotation before starting', 'Check rotation by hip and knee flexion to 90°; over 10° difference needs revision. Same method, but a normal clinical exam can still hide a large error'],
        ['Non-union', 'Reamed locked nails: 0.9% to 1.1%; reaming 1.7% against 7.5% without reaming; small nails have a 4.5 times higher risk of non-union', 'Under 1% after closed nailing. Same'],
        ['Antegrade starting point', 'Piriformis fossa or trochanter; a starting point only 6 mm anterior can cause a bursting fracture', 'Tip of the greater trochanter in line with the canal. Same'],
        ['Traction before surgery', 'Compared 15 lb of Buck traction with skeletal traction in patients operated within 24 hours (in the study cited, no advantage of skeletal)', '11% to 15% of body weight; skin if short term, skeletal if more than a few days (Handbook). Rockwood is less sure traction is needed']
      ], RG10_CH(57, 'Femoral Shaft Fractures', 'John D. Adams, Jr, and Kyle J. Jeray')),
      warn('Not compared: Plate fixation and external fixation outcomes (nonunion 2% to 8%, infection 0% to 7%) were not compared.')
    ] },
    { id: 'koval', title: 'Cross-check: Handbook of Fractures 6e', refs: ['koval-hof6', 'mcrae4-c18'], blocks: [
      table('Handbook of Fractures against McRae', ['Point', 'Handbook of Fractures', 'McRae'], [
        ['Timing', 'Within 24 hours if possible, after resuscitation', 'Single definitive procedure; nail most shafts'],
        ['Neck with shaft', '3% to 5%', 'Up to 5%'],
        ['Traction weight', '11% to 15% of body weight; distal femoral pins extracapsular', 'Skin traction with tapes; skeletal via tibial pin 2 cm behind the tuberosity'],
        ['Ex-fix indications', 'Temporary bridge in the severely injured, arterial repair, severe contamination', 'Portable traction for contamination or physiologically unstable patients'],
        ['Plates', 'Narrow canal, previous malunion, medial approach during open wound', 'Open fracture where exposure already made'],
        ['Winquist-Hansen', 'Comminution grade I to IV (older, before locked nails)', 'AO type used']
      ], KOVAL_CH(32, 'Femoral Shaft Fractures'))
    ] }
  ]
});

export const traumaDistalFemur = pack({
  id: 'trauma-distal-femur-guide', title: 'Distal Femoral (Supracondylar) Fracture', place: 'traumaFemur', updated: '2026-12-24',
  summary: 'Distal femur AO classification, gastrocnemius deformity, retrograde nail, lateral locked plate, double plate, nail plus plate, replacement, locked plating technique',
  aliases: ['supracondylar femur', 'distal femur', 'Hoffa fracture', 'locked plate femur', 'retrograde nail supracondylar', 'broomstick in a bucket', 'periprosthetic distal femur', 'distal femoral replacement', 'AO 33', 'dynamic condylar screw', 'blade plate'],
  badges: ['Rockwood ch. 58', 'McRae ch. 18', 'Handbook ch. 33'],
  basis: 'McRae 4e ch. 18 (Femur: distal) and Handbook of Fractures 6e ch. 33. Cross-checked against Rockwood and Green 10e ch. 58 and the Handbook of Fractures 6e (see the cross-check sections)',
  tagline: 'Almost always operative. Fix the joint first, then the metaphysis. Pick nail or plate by the size of the distal fragment.',
  stats: [
    ['10° to 20°', 'Slope of the lateral femoral metaphysis: the plate must sit square on it', 'info', 'McRae ch. 18, locked plating.'],
    ['95°', 'Angle of distal locking screws to the plate (mechanical axis)', 'info', 'McRae ch. 18, locked plating.'],
    ['6 to 12 weeks', 'Protected weight-bearing until healing is visible (Handbook)', 'op', 'Handbook ch. 33.'],
    ['12 weeks', 'Average time to union after plating', 'info', 'McRae ch. 18, outpatient management.']
  ],
  look: [
    ['Bimodal: high energy in the young; fragility fractures in the old, often around a knee replacement.', 'McRae ch. 18, distal femoral fractures.'],
    ['The distal fragment tilts apex-posterior from the gastrocnemius; the sharp proximal spike threatens skin and quadriceps.', 'McRae ch. 18, Fig. 18.30.'],
    'Popliteal artery and common peroneal nerve are at risk'
  ],
  act: [
    ['AP and lateral knee and femur; CT for intra-articular extension.', 'McRae ch. 18, radiological features.'],
    ['Realign under sedation; knee extension splint if minimal shortening, traction if comminuted.', 'McRae ch. 18, closed reduction.'],
    ['Admit for surgery; treat the old as you treat a hip fracture patient.', 'McRae ch. 18.']
  ],
  flags: [
    ['Check pulses and the peroneal nerve before and after reduction.', 'McRae ch. 18, complications.'],
    ['Periprosthetic: a posterior-stabilised knee design may block nailing; check the implant.', 'McRae ch. 18.']
  ],
  numbers: ['AO A extra-articular, B partial articular, C complete articular', 'Lag the joint, then bridge the metaphysis (C to A)', 'Pin-pin, lag-lag, lock-lock'],
  key: [
    ['Angular deformity close to the knee is tolerated poorly and cancellous bone holds screws badly, so fixation is hard in the elderly.', 'McRae ch. 18, orthopaedic management.'],
    ['Retrograde nails fail by the "broomstick in a bucket" effect: use several distal locking bolts.', 'McRae ch. 18, Fig. 18.33.'],
    ['A Hoffa fracture (B3) is a posterior condylar shear: lag it.', 'McRae ch. 18, AO classification.']
  ],
  glance: [
    cards('AO 33', ['A', 'Extra-articular metaphysis', 'Nail or plate', 'info'], ['B', 'One condyle sheared', 'Lag screws or antiglide plate', 'warn'], ['C', 'Joint and metaphysis', 'Lag the joint, then bridge', 'op']),
    sequence('Locked plating', 'Reduce: traction, bolster at 45°', 'Pin-pin: wires check varus and valgus', 'Lag-lag if simple', 'Lock-lock: bridge or rigid', 'Check axis and rotation'),
    dodont(['Reduce the joint anatomically first', 'Use more than one distal bolt with a nail', 'Plan for the old: expeditious surgery'], ['Accept varus in a locked plate', 'Nail past a closed-box knee prosthesis', 'Treat without CT when the joint is split'])
  ],
  mistakes: [
    ['Accepting malreduction before locking the plate', 'Varus, valgus or flexion malalignment is hard to fix afterwards.', 'Check with distal and proximal guide wires, enlarge the exposure if needed (McRae ch. 18).'],
    ['One distal screw in a nail', 'The nail toggles in the capacious metaphysis.', 'Use bolts and more than one, or add a plate (McRae ch. 18).'],
    ['Missing a Hoffa fracture', 'A coronal shear of the posterior condyle looks small on AP.', 'Obtain CT when a fracture reaches the joint (McRae ch. 18).']
  ],
  from: 'McRae 4e ch. 18; Handbook of Fractures 6e ch. 33.',
  refs: ['rg10-ch58', 'koval-hof6', 'mcrae4-c18'],
  verify: ['ATLS is not among our sources.', 'McRae ch. 18 and Handbook of Fractures 6e ch. 33 were used. The two sources agree on the main options; the Handbook gives more detail on non-operative care.', 'Rockwood and Green 10e ch. 58 was read for the key facts in the Rockwood section; where it differs from McRae both numbers are shown. Not every sentence of the chapter was compared.'],
  parts: [
    { id: 'classify', title: 'Look and classify', refs: ['mcrae4-c18'], blocks: [
      fig('tr-fe-dfdeform', 'Gastrocnemius pulls the distal fragment into extension; the proximal spike presses on the quadriceps and skin.', C('18.30', '413')),
      quickFig('tr-fe-ao', 'AO classification of the distal femur: A extra-articular, B partial articular, C complete articular.', C('18.31', '414')),
      fig('tr-fe-dfxr', 'Low supracondylar fracture with a simple intra-articular extension: AO 33 C2.', C('18.32', '414')),
      table('AO 33', ['Type', 'Meaning', 'Plan'], [
        ['A1 to A3', 'Simple, wedge or complex metaphyseal fracture', 'Secure metaphysis to shaft'],
        ['B1', 'Lateral condyle shear', 'Lag screws or antiglide plate'],
        ['B2', 'Medial condyle shear', 'Lag screws or antiglide plate'],
        ['B3', 'Posterior condyle shear (Hoffa)', 'Lag screws'],
        ['C1 to C3', 'Articular and metaphyseal; simple to complex', 'Lag the joint, then bridge the metaphysis']
      ], C('18.31', '414'))
    ] },
    { id: 'choose', title: 'Which one, and when', refs: ['mcrae4-c18', 'koval-hof6'], blocks: [
      ifthen('Fixation', [['Extra-articular or simple intra-articular, good canal access', 'Retrograde nail (lag the joint first to make C an A)', 'McRae ch. 18.'], ['Small or split distal fragment, or canal blocked by an implant', 'Angle-stable lateral plate (locked plate; blade plate or DCS if surgeon prefers)', 'McRae ch. 18; Handbook ch. 33.'], ['Medial comminution or instability against medial collapse', 'Add a medial plate (combined plating)', 'McRae ch. 18.'], ['Nail with weak metaphysis (broomstick in a bucket risk)', 'Combined nail and locking plate', 'McRae ch. 18.'], ['Fixation not feasible: comminution or poor bone', 'Distal femoral replacement, immediate weight-bearing', 'McRae ch. 18.'], ['Non-displaced, severe osteopenia or medically unfit', 'Hinged brace and partial weight-bearing; deformity accepted', 'Handbook ch. 33.'], ['Fixation of the displaced fracture in the polytrauma or unstable patient', 'Spanning external fixator as a temporary measure', 'Handbook ch. 33.']]),
      table('Plate or nail', ['', 'Retrograde nail', 'Lateral locked plate'], [
        ['Strength', 'Mechanically stronger than a plate', 'Fixed-angle; blade plate and DCS equally good but more dissection'],
        ['Surgery', 'Percutaneous; lag intra-articular split first', 'Percutaneous bridging for C2, C3; open and compress for A and C1'],
        ['Pitfall', 'Broomstick in a bucket; knee sepsis (Handbook); some knee prostheses block access', 'Malreduction if the plate is put on before reduction is checked'],
        ['Periprosthetic', 'Open-box designs only', 'Plating treats most periprosthetic fractures (Handbook)']
      ], C('18.33 to 18.38', '415 to 420')),
      fig('tr-fe-broom', 'Broomstick in a bucket: the nail stays fixed proximally while the wide metaphysis loosens.', C('18.33', '415')),
      fig('tr-fe-dfr', 'Distal femoral replacement for a comminuted fracture.', C('18.34', '416'))
    ] },
    { id: 'plating', title: 'Locked plating step by step', refs: ['mcrae4-c18'], blocks: [
      fig('tr-fe-lpapp', 'Distal femoral locked plating: approach and plate position (A, B) and jig (C).', C('18.35', '419')),
      fig('tr-fe-pinpin', 'Pin-pin: guide wires parallel to the joint line show correct alignment (anatomical) against varus and valgus.', C('18.36', '419')),
      fig('tr-fe-lagA', 'Lag-lag: pulling the fracture back onto the plate.', C('18.37', '420')),
      fig('tr-fe-lagB', 'Lock-lock: bridging fixation (long working length) or rigid fixation (compression).', C('18.38', '420')),
      facts(
        ['Pin-pin: reduce, fix the plate with a wire proximally and distally, confirm alignment in two planes.', 'McRae ch. 18, locked plating.'],
        ['Converging distal wire and joint line means varus; diverging means valgus.', 'McRae ch. 18, locked plating.'],
        ['Lag-lag: plate to bone, then compress simple A fractures for absolute stability; comminuted fractures are bridged.', 'McRae ch. 18, locked plating.'],
        ['Full weight-bearing for stable fixation is permitted, but comminuted fractures need protected weight-bearing until callus (6 to 12 weeks, Handbook).', 'McRae ch. 18; Handbook ch. 33.']
      )
    ] },
    { id: 'rockwood', title: 'Cross-check: Rockwood and Green 10e', refs: ['rg10-ch58', 'koval-hof6'], blocks: [
      table('Rockwood and Green against this page', ['Point', 'Rockwood and Green 10e', 'This page (McRae)'], [
        ['Elderly mortality', 'Elderly frail patients with a low-energy distal femur fracture have mortality like a hip fracture; delay over 2 days raised 30-day, 6-month and 1-year mortality; short delays to optimise do not', 'Not given on this page; treat the elderly patient as a hip fracture patient'],
        ['Hoffa fracture', 'A coronal plane (Hoffa) fracture accompanies 40% of intercondylar fractures in one series and is often missed on plain films; get a CT', 'Hoffa (B3) posterior condylar shear: lag it. Same; CT when the joint is involved'],
        ['Non-operative', 'Nondisplaced fracture in a compliant patient, severe comorbidity, non-ambulatory patient, austere setting', 'Brace and partial weight-bearing for the elderly with impacted fractures (Handbook). Same'],
        ['Implants', 'Condylar fixation with fixed-angle locking plates beats the older 95° angled blade plate and dynamic condylar screw (the blade plate and DCS are still described); modern retrograde nails for extra-articular fractures', '95° blade plate demanding, DCS bulky, locking plate alternative (Handbook). Rockwood treats locking plates and retrograde nails as the modern standard'],
        ['Periprosthetic', 'Periprosthetic distal femur fracture is the commonest periprosthetic fracture site; if the femoral component is loose, revision with a stem; if stable, fix', 'Not on this page']
      ], RG10_CH(58, 'Distal Femur Fractures', 'Cory A. Collinge and Lydia G. Roward')),
      warn('Not compared: AO type thresholds for plate against nail were not compared line by line.')
    ] },
    { id: 'koval', title: 'Cross-check: Handbook of Fractures 6e', refs: ['koval-hof6', 'mcrae4-c18'], blocks: [
      table('Handbook of Fractures against McRae', ['Point', 'Handbook of Fractures', 'McRae'], [
        ['Non-operative', 'Nondisplaced or impacted in the elderly, osteopenia, medical illness: brace and partial weight-bearing; 6 to 12 weeks in displaced fractures with accepted deformity', 'Almost always operative'],
        ['Fixed-angle plate', '95° condylar blade plate (demanding), DCS (bulky, less rotational control), locking plate (alternative)', 'Blade plate and DCS as good as locked plating but larger exposure; locked plates most used'],
        ['Retrograde nail', 'Better distal fixation; knee joint insult and sepsis risk; bypass isthmus', 'Percutaneous, stronger than a plate; bolts reduce failure'],
        ['Periprosthetic', 'Retrograde nail (open box), plate, or revision for loose implants', 'Check the box shape; nail, plate, nail plus plate, or replacement'],
        ['Rehab', 'Active motion; touch weight-bearing; advance with healing at 6 to 12 weeks', 'Full weight-bearing if stable; protected for comminuted fractures until callus']
      ], KOVAL_CH(33, 'Distal Femur Fractures'))
    ] }
  ]
});
