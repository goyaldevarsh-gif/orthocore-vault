import { KOVAL_CH, MCRAE_FIG, RG10_CH } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, p, pack, quickFig, sequence, table, warn } from './kit';

const C = (fig: string, page: string) => MCRAE_FIG(20, 'Tibia', fig, page);

export const traumaTibialPlateau = pack({
  id: 'trauma-tibial-plateau-guide', title: 'Tibial Plateau Fracture', place: 'traumaTibia', updated: '2026-12-24',
  summary: 'Tibial plateau fracture: Schatzker and three-column, lipohaemarthrosis, CT, compartment syndrome, approaches, percutaneous screws, buttress plates, double plating, spanning fixator',
  aliases: ['tibial plateau', 'Schatzker', 'bicondylar plateau', 'split depression', 'lipohaemarthrosis', 'three column', 'posteromedial approach', 'anterolateral approach', 'dead bone sandwich', 'B3.3', 'plateau buttress plate', 'raft screws', 'knee spanning external fixator'],
  badges: ['Rockwood ch. 62', 'McRae ch. 20', 'Handbook ch. 36'],
  basis: 'McRae 4e ch. 20 (Tibial plateau fractures) and Handbook of Fractures 6e ch. 36. Cross-checked against Rockwood and Green 10e ch. 62 and the Handbook of Fractures 6e (see the cross-check sections)',
  tagline: 'Restore the joint surface and the limb axis, and protect the soft tissues. Image with CT, then choose the approach by the fracture column.',
  stats: [
    ['Over 2 mm', 'Articular step or gap widely regarded as the limit (Handbook: over 2 mm to 1 cm is quoted)', 'op', 'McRae ch. 20; Handbook ch. 36.'],
    ['Up to 30%', 'Cruciate or collateral ligament injury; meniscal tears up to 50% (Handbook)', 'warn', 'Handbook ch. 36.'],
    ['Under 5%', 'Later knee replacement after skilful fixation', 'info', 'McRae ch. 20.'],
    ['8 to 12 weeks', 'Protected weight-bearing after plating (Handbook)', 'op', 'Handbook ch. 36.']
  ],
  look: [
    ['Bimodal: high energy in the young, insufficiency fracture in the old. A blow on the lateral side of the knee in sport is common.', 'McRae ch. 20.'],
    ['Swollen knee, tender proximal tibia, bruising developing; check the soft tissue envelope.', 'McRae ch. 20, clinical features.'],
    'Think compartment syndrome and popliteal artery injury after high energy'
  ],
  act: [
    ['AP and lateral knee; a fat-fluid level on the lateral view proves an intra-articular fracture.', 'McRae ch. 20.'],
    ['CT for nearly every complex fracture; MRI when ligament or meniscal injury is expected.', 'McRae ch. 20; Handbook ch. 36.'],
    ['Above-knee backslab if realigned, otherwise a removable extension splint; refer all to orthopaedics.', 'McRae ch. 20.']
  ],
  flags: [
    ['High-energy type VI fractures carry the most compartment syndrome and wound problems.', 'McRae ch. 20, complications.'],
    ['Handbook: medial plateau fractures are often spontaneously reduced knee dislocations; check the artery.', 'Handbook ch. 36.']
  ],
  numbers: ['Schatzker I to III low energy, IV to VI high energy (Handbook)', 'Lateral plateau fractures 55% to 70%', 'Never excise the meniscus to gain exposure (Handbook)'],
  key: [
    ['Restoring coronal alignment and axial stability has the greatest effect on outcome.', 'McRae ch. 20, operative.'],
    ['Plating both condyles through one midline incision strips both flaps: the "dead bone sandwich".', 'McRae ch. 20, key point.'],
    ['Most fractures that look like type III on X-ray are really type II on CT.', 'McRae ch. 20, Schatzker classification.']
  ],
  glance: [
    cards('Schatzker', ['I', 'Lateral split', 'Young, valgus', 'info'], ['II', 'Lateral split-depression', 'Most common', 'warn'], ['III', 'Lateral depression', 'Rare, fragile bone', 'info'], ['IV', 'Medial plateau', 'High energy, varus', 'warn'], ['V and VI', 'Bicondylar', 'VI: metaphysis separated', 'op']),
    sequence('Plateau fracture', 'X-ray, lipohaemarthrosis', 'CT and neurovascular check', 'Backslab, admit', 'Swelling down: plan approach', 'Fix, early motion, protect load'),
    dodont(['Get a CT', 'Choose the approach by column', 'Check for compartment syndrome'], ['Excise the meniscus for exposure', 'Plate both sides through one midline cut', 'Treat a young plateau without a ligament exam'])
  ],
  mistakes: [
    ['Fixing a bicondylar fracture through one midline incision', 'Both skin flaps are stripped and wounds break down.', 'Use separate posteromedial and anterolateral incisions (McRae ch. 20).'],
    ['Skipping the posterior column', 'Posteromedial fragments are missed on AP and lateral films.', 'Read the CT with the three-column concept (McRae ch. 20).'],
    ['Operating on swollen skin', 'Wound dehiscence and infection follow.', 'Use a spanning fixator and wait for the skin (McRae ch. 20; Handbook ch. 36).']
  ],
  from: 'McRae 4e ch. 20; Handbook of Fractures 6e ch. 36.',
  refs: ['rg10-ch62', 'koval-hof6', 'mcrae4-c20'],
  verify: ['ATLS is not among our sources.', 'McRae ch. 20 and Handbook of Fractures 6e ch. 36 were used. They give different acceptable articular depression (2 mm in McRae; 2 mm to 1 cm in the Handbook) and different weight-bearing times; both are shown.', 'Rockwood and Green 10e ch. 62 was read for the key facts in the Rockwood section; where it differs from McRae both numbers are shown. Not every sentence of the chapter was compared.'],
  parts: [
    { id: 'classify', title: 'Classify', refs: ['mcrae4-c20', 'koval-hof6'], blocks: [
      quickFig('tr-tb-schatzker', 'Schatzker classification of tibial plateau fractures (I to VI) with radiographs.', C('20.2', '449')),
      fig('tr-tb-b33', 'AO 41B3.3: medial condylar fracture exiting into the lateral compartment (a fracture dislocation).', C('20.3', '450')),
      fig('tr-tb-3col', 'Three-column concept: medial, lateral and posterior columns.', C('20.4', '450')),
      table('Schatzker', ['Type', 'Pattern', 'Patient and energy', 'Note'], [
        ['I', 'Lateral split', 'Young, valgus injury; low energy', 'Medial collateral injury is associated (Handbook)'],
        ['II', 'Lateral split-depression', 'Middle-aged and old; most common', ''],
        ['III', 'Lateral depression', 'Rare; fragile bone', 'Often type II on CT'],
        ['IV', 'Medial plateau', 'High energy, varus', 'Peroneal and artery injury more likely'],
        ['V', 'Bicondylar', 'Rare, tibial spines kept', 'Posterior column may need its own plate'],
        ['VI', 'Bicondylar with metaphysis separated', 'High energy', 'Highest soft-tissue complication rate']
      ], C('20.2 and text', '449 to 450')),
      link('/classifications/schatzker', 'Schatzker classification'),
      fig('tr-tb-ptxr', 'Schatzker II fracture: loss of the smooth joint line is the clue.', C('20.5', '451')),
      fig('tr-tb-lipo', 'Lipohaemarthrosis: the fat-blood level on a lateral view proves an intra-articular fracture.', C('20.6', '451')),
      facts(
        ['Hohl and Moore classify medial plateau fractures into five types (Handbook): split, entire condyle, rim avulsion (high neurovascular injury rate), rim compression, four-part.', 'Handbook ch. 36.'],
        ['Soft-tissue injury occurs in about 90% of plateau fractures.', 'Handbook ch. 36.']
      )
    ] },
    { id: 'choose', title: 'Which one, and when', refs: ['mcrae4-c20', 'koval-hof6'], blocks: [
      ifthen('Treatment', [['Undisplaced or minimally displaced (usually I to III), or advanced osteoporosis', 'Hinged brace, non-weight-bearing; early motion', 'McRae ch. 20; Handbook ch. 36.'], ['Step or gap over 2 mm, instability, open fracture, vascular injury or compartment syndrome', 'Operate', 'McRae ch. 20; Handbook ch. 36.'], ['Contaminated open wound, vascular injury, poor skin', 'Spanning external fixator, definitive fixation later', 'McRae ch. 20; Handbook ch. 36.'], ['Simple split or depression, intact rim (I, II)', 'Percutaneous elevation and cannulated screws; cement or graft for the void', 'McRae ch. 20.'], ['Displaced I to IV needing open reduction', 'Buttress plate with raft screws; separate medial plate for IV', 'McRae ch. 20; Handbook ch. 36.'], ['V and VI', 'Posteromedial keystone plate then lateral (often locked) plate: double plating', 'McRae ch. 20; Handbook ch. 36 (locked plates reduce the need for double plating).'], ['Severe soft-tissue injury, extensive comminution', 'Fine-wire or hybrid frame with limited internal fixation', 'McRae ch. 20; Handbook ch. 36.']]),
      table('Approach by pattern', ['Pattern', 'Approach', 'Fixation'], [
        ['I', 'Percutaneous (anterolateral if open)', 'Cannulated screws; lateral buttress plate if open'],
        ['II to III', 'Percutaneous, or anterolateral', 'Screws with cement; raft of screws under a lateral buttress plate'],
        ['IV', 'Posteromedial', 'Medial buttress plate'],
        ['B3.3', 'Posteromedial, plus anterolateral', 'CT shows incarcerated fragments; remove, then compress with a buttress plate'],
        ['V and VI', 'Posteromedial, then anterolateral', 'Keystone plate, lag screws, lateral locked plate; third plate for avulsed tuberosity'],
        ['Posterior column', 'Extended posteromedial', 'Patient prone; true posterior approach rarely']
      ], C('Table 20.1', '455 to 456')),
      facts(
        ['Percutaneous reduction under arthroscopic view is possible in minimally displaced I to IV fractures.', 'McRae ch. 20, arthroscopic surgery.'],
        ['Handbook: an avulsed ACL with a large fragment may be repaired; reconstruction is delayed if the fragment is small.', 'Handbook ch. 36.']
      )
    ] },
    { id: 'approach', title: 'Approaches and fixation', refs: ['mcrae4-c20'], blocks: [
      fig('tr-tb-setup', 'Patient set-up on the table for plateau surgery: knees flexed over the table end.', C('20.7', '452')),
      fig('tr-tb-alapp', 'Anterolateral approach: midline incision, sub-meniscal arthrotomy.', C('20.8', '453')),
      fig('tr-tb-pmapp', 'Posteromedial approach: protect the saphenous nerve and vein; pes anserinus.', C('20.9', '453')),
      fig('tr-tb-extpm', 'Extended posteromedial approach: elevate popliteus, separate the gastrocnemius heads.', C('20.10', '454')),
      fig('tr-tb-bicond', 'Bicondylar plating through two incisions.', C('20.11', '454')),
      fig('tr-tb-percscrew', 'Percutaneous screw for a Schatzker I split.', C('20.12', '457')),
      fig('tr-tb-percseq', 'Percutaneous fixation of a Schatzker II fracture: punch elevation (A), guide-wire (B), cannulated screws (C), cement (D).', C('20.13', '457')),
      fig('tr-tb-plateVI', 'Plate fixation of a Schatzker VI fracture: posterior buttress, lag screws, lateral locked plate (A to D).', C('20.14', '459')),
      fig('tr-tb-kneefix', 'Transarticular external fixator for an open plateau fracture.', C('20.31', '472')),
      facts(
        ['Anterolateral: supine, knee 90°, tourniquet, midline incision, lateral parapatellar through the extensor mechanism, sub-meniscal arthrotomy via the coronary ligament.', 'McRae ch. 20.'],
        ['Posteromedial: incision over the posterior tibial edge; blunt dissection to protect the great saphenous nerve and vein; retract or divide the pes anserinus (mark with sutures).', 'McRae ch. 20.'],
        ['Handbook: elevate depressed fragments en masse with a bone tamp and fill the void with graft or substitute.', 'Handbook ch. 36.'],
        ['Hinged brace 0 to 90°; up to 12 weeks non-weight-bearing for complex fractures, shorter for simple ones; elderly patients are often allowed weight-bearing after type II percutaneous fixation.', 'McRae ch. 20, outpatient management.']
      ),
      link('/topic/trauma-compartment-guide', 'Compartment syndrome')
    ] },
    { id: 'rg-steps', title: 'The operation, step by step (Rockwood)', refs: ['rg10-ch62'], blocks: [
      p('Minimally Invasive Limited Fixation of Simple Tibial Plateau Fractures. Key surgical steps from Rockwood and Green 10e, ch. 62.'),
      how([ 'Obtain adequate preoperative imaging including imaging of the contralateral knee and usually a CT scan' ],[ 'Confirm position of placement of the reduction clamp' ],[ 'Assess reduction critically intraoperatively' ],[ 'Placement of subchondral screws with or without washers' ],[ 'Remove reduction clamps and confirm maintenance of reduction' ]),
      p('Reduction and Buttress Plate Fixation and Void Filling for Displaced Tibial Plateau Fractures. Key surgical steps from Rockwood and Green 10e, ch. 62.'),
      how([ 'Expose the proximal lateral tibia' ],[ 'Perform a submeniscal arthrotomy' ],[ 'Apply femoral distractor' ],[ 'Carefully book open the split portion of the fracture, and preserve the posterior soft tissue attachment' ],[ 'Carefully “free-up” the depressed articular surface and the surrounding bone with osteotomes' ],[ 'Reduce the depressed articular segment and provisionally stabilize with K-wires; these K-wires may have to be drilled through so as to come out from the medial side' ],[ 'Support the reduced articular fragments with a void filler' ],[ 'Reduce the split, provisionally fix with additional K-wires if required, use large bone clamps to restore condylar width during this step' ],[ 'Apply lateral plate, provisionally use K-wires to hold the plate, confirm the position with C-arm before definitive fixation with “rafting” screws' ]),
      p('s With Arthroscopic or Fluoroscopic Assessment of Reduction and Screw or Plate Fixation and Void Filling of Depressed Lateral-Side Fractures. Key surgical steps from Rockwood and Green 10e, ch. 62.'),
      how([ 'Obtain adequate preoperative imaging, including x-rays of the contralateral knee' ],[ 'Confirm location of depressed articular fragment' ],[ 'Aim a guidewire toward depressed fragment' ],[ 'Cannulated drill system to open the cortex and target the depressed fragment' ],[ 'Elevate articular surface (osteotome, bone tamp)' ],[ 'Apply bone void filler' ],[ 'Assess reduction in orthogonal plane' ],[ 'Provisionally stabilize with K-wires' ],[ 'Apply plate or screws to support the reduced articular surface' ]),
      p('Medial Antiglide Plating via a Posteromedial Surgical Approach for Isolated Medial-Side Fractures. Key surgical steps from Rockwood and Green 10e, ch. 62.'),
      how([ 'Open interval between posterior pes and medial gastrocnemius' ],[ 'Avoid saphenous vein and nerve' ],[ 'Expose posteromedial tibia in a subperiosteal manner' ],[ 'Place a retractor along the posterior tibia to protect the popliteal structures' ],[ 'Reduce the fracture. Keep leg extended, use a ball spike pusher if needed' ],[ 'Apply clamps as needed' ],[ 'Provisional fixation with wires' ],[ 'Confirm reduction of the fracture and overall joint alignment fluoroscopically' ],[ 'Fix with an antiglide plate and interfragmentary screws as appropriate' ]),
      p('Dual Plating for Bicondylar or Metaphyseal–Diaphyseal Dissociation Tibial Plateau Fractures. Key surgical steps from Rockwood and Green 10e, ch. 62.'),
      how([ 'Expose proximal posteromedial tibia' ],[ 'Reduce and fix the medial-side fracture with buttress plate(s)' ],[ 'Be conservative in number of screws used and avoid interfering with subsequent lateral fixation' ],[ 'Expose proximal lateral tibia' ],[ 'Consider submeniscal arthrotomy if there is joint depression' ],[ 'Use femoral distractor if necessary' ],[ 'Open the lateral split portion of the fracture, preserving the posterior soft tissue attachment' ],[ 'Reduce the lateral joint component and provisionally fix with K-wires' ],[ 'Reduce the lateral split component and provisionally stabilize with K-wires' ],[ 'Restore condylar width with a clamp across condyles' ],[ 'Assess reduction and overall limb alignment' ],[ 'Apply lateral plate and use bone void filler as needed' ],[ 'Add additional medial screws as needed' ]),
      p('Lateral Locked Plating for Bicondylar or Metaphyseal–Diaphyseal Dissociation Tibial Plateau Fractures. Key surgical steps from Rockwood and Green 10e, ch. 62.'),
      how([ 'Expose proximal lateral tibia' ],[ 'Small incision in the anterior compartment fascia preserving cuff of tissue for fascial closure' ],[ 'Use femoral distractor if needed' ],[ 'Achieve accurate limb alignment in coronal and sagittal planes' ],[ 'Slide the lateral plate along the lateral tibial cortex with the external targeting device attached to the plate' ],[ 'Keep tip of the plate against the bone' ],[ 'Pin the plate proximally and distally once optimum plate location and limb alignment is achieved' ],[ 'Compress the plate to the bone proximally and distally with nonlocking screws or clamp(s)' ],[ 'Assure accurate alignment in both planes once initial screws are placed' ],[ 'Place proximal and distal screws favoring locking screws proximally and nonlocking screws distally' ],[ 'Assure that the medial fragment is adequately supported' ]),
      p('External Fixation of Bicondylar or Metaphyseal–Diaphyseal Dissociation Tibial Plateau Fractures. Key surgical steps from Rockwood and Green 10e, ch. 62.'),
      how([ 'Identify and mark potential pin or wire sites' ],[ 'For pins, make longitudinal stab incisions' ],[ 'Carefully spread down to bone' ],[ 'Carefully drill or place pin in the center of the bone or place tensioned wires' ],[ 'Attach clamps or rings and provisionally tighten' ],[ 'Reduce fracture and then complete final tightening' ])
    ] },
    { id: 'rockwood', title: 'Cross-check: Rockwood and Green 10e', refs: ['rg10-ch62', 'koval-hof6'], blocks: [
      table('Rockwood and Green against this page', ['Point', 'Rockwood and Green 10e', 'This page (McRae)'], [
        ['Classification', 'Schatzker (easy to remember, type II most common 48 of 127) and OTA/AO; Schatzker does not cover fracture-dislocations, and pure type III may be rare; the three-column concept is advised for reading the CT', 'Schatzker and AO 41B3.3; three-column CT. Same'],
        ['How much step is acceptable?', 'Controversial: consensus that over 10 mm is not acceptable; limits quoted are 10, 8, 5 or 2 mm. Under 2.5 mm gave better motion and scores in one series; under 5 mm gave good results in others; 3 mm step and 5 mm widening tolerated in another', 'Over 2 mm step or gap is the widely accepted limit (Handbook: 2 mm to 1 cm). Rockwood says no single value is proven'],
        ['Operate when', 'One series: more than 2 mm articular incongruence, open fracture, more than 5 mm condylar widening, more than 5° varus-valgus instability', 'Step or gap over 2 mm, instability, open, vascular injury or compartment syndrome. Same; Rockwood adds 5 mm widening and 5° instability'],
        ['Soft tissue and ligaments', 'Ligament injury in 71% (Stannard); knee dislocation pattern in 46% of Schatzker IV; high-energy patterns (IV, V, VI) carry the compartment syndrome risk, medial condyle fractures especially (67% in one series for fractures extending into the joint)', 'Soft tissue injury about 90%; meniscal tears up to 50% (Handbook). Same; Rockwood gives 71% for ligaments'],
        ['Weight-bearing', 'Non-weight-bearing or minimal weight bearing; duration depends on the fracture, most surgeons do not progress before about 8 to 12 weeks; the non-operative series kept non-weight-bearing at least 10 weeks, with early motion in a hinged brace', 'Hinged brace; non-weight-bearing to 30 to 50 lb for 8 to 12 weeks (Handbook). Same'],
        ['Compartment syndrome', 'Serial examinations for the first days; intact arteries do not protect against compartment syndrome', 'Anticipate it. Same']
      ], RG10_CH(62, 'Tibial Plateau Fractures', 'Hemil Maniar and Daniel S. Horwitz')),
      warn('Not compared: Surgical approaches and fixation options (plates, circular frames) were not compared in detail.')
    ] },
    { id: 'koval', title: 'Cross-check: Handbook of Fractures 6e', refs: ['koval-hof6', 'mcrae4-c20'], blocks: [
      table('Handbook of Fractures against McRae', ['Point', 'Handbook of Fractures', 'McRae'], [
        ['Imaging', 'AP, lateral, 40° obliques, 5 to 10° caudal tilt; stress views; traction view; CT and MRI', 'AP, lateral; CT for complex; MRI for ligament or meniscus'],
        ['Acceptable depression', 'Over 2 mm to 1 cm quoted; instability over 10° in extension is an indication', 'Over 2 mm step or gap is the widely accepted limit'],
        ['Closed treatment', 'Hinged brace; non-weight-bearing to 30 to 50 lb for 8 to 12 weeks', 'Brace, non-weight-bearing'],
        ['Fixation', 'Percutaneous screws or periarticular plate; locked plates reduce double plating; ring or hybrid fixator for V and VI', 'Screws; buttress and double plating; frame for complications'],
        ['Meniscus', 'Never excise to facilitate exposure; preserve or repair', 'Sub-meniscal arthrotomy'],
        ['Complications', 'Arthrofibrosis common; popliteal artery intervention within 6 to 8 hours', 'Rule of thirds for nerve palsy; arthroplasty under 5%']
      ], KOVAL_CH(36, 'Tibial Plateau Fractures'))
    ] }
  ]
});

export const traumaTibialShaft = pack({
  id: 'trauma-tibial-shaft-guide', title: 'Tibial Shaft Fracture: Cast, Nail, Plate, Fixator', place: 'traumaTibia', updated: '2026-12-24',
  summary: 'Tibial shaft fracture: reduction, above-knee backslab, cast, nailing set-up and steps, proximal and distal fractures, plating, external fixators, compartment syndrome, complications',
  aliases: ['tibia fracture', 'tibial nail', 'intramedullary nail tibia', 'suprapatellar nail', 'blocking screw', 'stitch plate', 'plaster wedging', 'patellar tendon bearing cast', 'PTB cast', 'segmental tibia', 'intact fibula', 'monoaxial fixator', 'A-frame fixator', 'tibia compartment syndrome', 'knee pain after nailing'],
  badges: ['Rockwood ch. 63', 'McRae ch. 20', 'Handbook ch. 37'],
  basis: 'McRae 4e ch. 20 (Tibial shaft fractures) and Handbook of Fractures 6e ch. 37. Cross-checked against Rockwood and Green 10e ch. 63 and the Handbook of Fractures 6e (see the cross-check sections)',
  tagline: 'Check for compartment syndrome and an open wound first. Nail most shafts; for proximal and distal fractures control alignment before you ream.',
  stats: [
    ['16 weeks', 'Average union of a closed tibial shaft fracture', 'info', 'McRae ch. 20; Handbook ch. 37 (16 plus or minus 4).'],
    ['Under 1%', 'Non-union after closed nailing; exchange nailing works in 95%', 'info', 'McRae ch. 20, complications.'],
    ['About 40%', 'Of patients have knee pain after tibial fracture; nailing most', 'warn', 'McRae ch. 20, complications.'],
    ['Under 5° / 10°', 'Cast limits: under 5° varus or valgus, under 10° front-to-back and rotation, under 10 mm shortening, over 50% cortical contact (Handbook). McRae allows up to 10° in any plane.', 'op', 'Handbook ch. 37; McRae ch. 20. Where they differ, use the stricter Handbook limit for varus and valgus.']
  ],
  look: [
    ['Direct blow, fall, twist; deformity, skin wounds. Mark pulses with ink.', 'McRae ch. 20, clinical features.'],
    ['Compartment syndrome: pain out of proportion, pain on passive toe stretch, paraesthesia, weakness, tense compartment.', 'McRae ch. 20, clinical features.'],
    'Normal saphenous sensation does not exclude compartment syndrome'
  ],
  act: [
    ['AP and lateral tibia including knee and ankle; check for intra-articular extension.', 'McRae ch. 20, radiological features.'],
    ['Realign under sedation with traction; above-knee backslab with 20° knee flexion, first web in line with the patella.', 'McRae ch. 20, closed reduction.'],
    ['Open fractures, vascular injury or compartment syndrome are emergencies: refer urgently.', 'McRae ch. 20.']
  ],
  flags: [
    ['A below-knee backslab does not control rotation.', 'McRae ch. 20, immobilization.'],
    ['Tibia fractured with an intact fibula tends to varus and has higher non-union: consider fixing it.', 'McRae ch. 20; Handbook ch. 37 (varus malunion 25%).']
  ],
  numbers: ['Cast: above-knee 4 to 6 weeks, PTB 6 weeks, below-knee 4 weeks', 'Nail 1 mm smaller than the last reamer', 'Fasciotomy: four compartments, do not close the fascia'],
  key: [
    ['If you ream in a malreduced tibia, the nail follows it: get the reduction before reaming.', 'McRae ch. 20, nailing.'],
    ['Placing the distal wire in the centre of the metaphysis causes valgus; aim at the physeal scar in line with the talus centre.', 'McRae ch. 20, nailing.'],
    ['Do not plate the fibula in a distal fracture routinely: it adds stiffness and non-union risk.', 'McRae ch. 20, operative.']
  ],
  glance: [
    cards('Which method', ['Cast', 'Closed, undisplaced, under 10°', 'Long, then PTB, then below-knee', 'info'], ['Nail', 'Almost every other shaft', 'Reamed, locked', 'op'], ['Plate', 'Near or into the joint', 'Locked, careful soft tissue', 'warn'], ['Fixator', 'Open, contaminated, damage control', 'Convert early', 'warn']),
    sequence('Tibial shaft', 'Pulses, skin, compartments', 'Reduce, above-knee slab', 'Admit', 'Nail (or cast if suitable)', 'Review at 2, 6, 16 weeks'),
    dodont(['Check the four compartments', 'Reduce before reaming', 'Lock proximal and distal fragments with two or more screws'], ['Use a below-knee slab for a displaced fracture', 'Leave a monoaxial frame as definitive', 'Close the fascia after a fasciotomy'])
  ],
  mistakes: [
    ['Missing compartment syndrome', 'Anterior compartment pain on passive toe flexion is easy to miss after sedation.', 'Reassess often, consider a monitor, fasciotomy all four compartments (McRae ch. 20; Handbook ch. 37).'],
    ['Nailing a proximal fracture without a plan', 'It falls into valgus and flexion.', 'Lateral start point, blocking screws, stitch plate or semi-extended nailing (McRae ch. 20).'],
    ['Treating a distal tibia with a plain cast and ignoring ankle extension', 'A fracture line may reach the ankle joint.', 'Check ankle films; lag screws first, then nail (McRae ch. 20).']
  ],
  from: 'McRae 4e ch. 20; Handbook of Fractures 6e ch. 37.',
  refs: ['rg10-ch63', 'koval-hof6', 'mcrae4-c20'],
  verify: ['ATLS is not among our sources.', 'McRae ch. 20 and Handbook of Fractures 6e ch. 37 were used. The Handbook gives a fuller reduction-acceptance list (5° varus/valgus, 10° AP, under 1 cm shortening); McRae uses under 10° for all planes. Both are shown.', 'Rockwood and Green 10e ch. 63 was read for the key facts in the Rockwood section; where it differs from McRae both numbers are shown. Not every sentence of the chapter was compared.'],
  parts: [
    { id: 'first', title: 'First care and cast', refs: ['mcrae4-c20', 'koval-hof6'], blocks: [
      quickFig('tr-tb-shaftxr', 'Tibial shaft fracture: simple transverse fractures of both bones.', C('20.15', '460')),
      fig('tr-tb-reduce', 'Closed reduction: gentle traction, then thumbs on the tibial crest to check the reduction.', C('20.16', '461')),
      fig('tr-tb-ptbplan', 'Cast plan: above-knee, PTB, below-knee over 16 weeks; weight-bearing from week 6.', C('20.17', '462')),
      fig('tr-tb-wedge', 'Plaster wedging: mark the apex, leave a hinge, cut seven-eighths, open 2 cm.', C('20.18', '462')),
      facts(
        ['Reduction need not be anatomical: length, alignment, neutral rotation, no skin prominence.', 'McRae ch. 20, closed reduction.'],
        ['Handbook limits: under 5° varus/valgus, under 10° AP (under 5° preferred), under 10° rotation, under 1 cm shortening, over 50% cortical contact.', 'Handbook ch. 37.'],
        ['Stress fracture: short leg cast and partial weight-bearing; the "dreaded black line" in a dancer is pathognomonic; fibula fractures weight-bear as tolerated.', 'Handbook ch. 37.']
      ),
      link('/topic/trauma-compartment-guide', 'Compartment syndrome'),
      link('/topic/trauma-open-fracture-guide', 'Open fracture'),
      link('/tools/gustilo', 'Gustilo-Anderson calculator')
    ] },
    { id: 'choose', title: 'Which one, and when', refs: ['mcrae4-c20', 'koval-hof6'], blocks: [
      ifthen('Method', [['Closed, undisplaced, intact neurovascularly, under 10° and under 10 mm shortening', 'Above-knee cast 4 to 6 weeks, then PTB 6 weeks, then below-knee 4 weeks', 'McRae ch. 20; Handbook ch. 37 (long leg cast, exchange to PTB at 3 to 6 weeks).'], ['Most displaced, comminuted or unstable shafts, open fractures', 'Reamed locked intramedullary nail (suprapatellar or infrapatellar)', 'McRae ch. 20; Handbook ch. 37.'], ['Fracture extending into the metaphysis or joint', 'Locked plate (percutaneous if possible)', 'McRae ch. 20; Handbook ch. 37.'], ['Severe open injury, remote evacuation, damage control', 'Monoaxial external fixator, convert early to nail or circular frame', 'McRae ch. 20; Handbook ch. 37.'], ['Bone or soft-tissue loss needing shortening or transport', 'Fine-wire circular frame', 'McRae ch. 20.'], ['Intact fibula, undisplaced', 'Cast with close varus watch, or nail even if undisplaced', 'Handbook ch. 37; McRae ch. 20.'], ['Compartment syndrome or critical ischaemia', 'Emergency fasciotomy or revascularisation, fix at the same sitting', 'McRae ch. 20; Handbook ch. 37.']]),
      table('Nail variants', ['Question', 'McRae', 'Handbook'], [
        ['Reamed or not', 'Reaming almost always, larger stronger nail, higher union', 'Reamed for most closed and open; unreamed acceptable in closed and where periosteal supply is lost'],
        ['Approach', 'Suprapatellar in semi-extended, or infrapatellar on traction or triangle', 'Suprapatellar reduces knee pain, helps proximal fractures'],
        ['Flexible nails', 'Not described', 'Only children or very narrow canals'],
        ['Fibula', 'Ignore it; plating adds non-union risk', 'Fibula plating or blocking screws help distal alignment']
      ], C('Text', '463 to 464')),
      facts(
        ['Proximal fractures: tend to flex and valgus; use a lateral start point, bicortical blocking screws (lateral against valgus, posterior against flexion), a stitch plate, or semi-extended nailing.', 'McRae ch. 20, proximal tibial fractures.'],
        ['Distal fractures: two or more multiplanar locking screws; lag screws into articular extensions first.', 'McRae ch. 20, distal tibial fractures.'],
        ['Segmental fractures nail well; one level may need exchange nailing later.', 'McRae ch. 20.']
      )
    ] },
    { id: 'nail', title: 'Nailing step by step', refs: ['rg10-ch63', 'mcrae4-c20'], blocks: [
      p('The nail follows the path you reamed. So the three things that decide the result are the start point, the angle of the first wire, and keeping the fracture reduced while you ream. Check each one on a true AP and a true lateral view of the knee.'),
      table('Before you start: which start?', ['Start', 'Knee position', 'Good for', 'Trouble'], [
        ['Infrapatellar (below the patella): medial parapatellar, tendon split or lateral parapatellar', 'Bent (hyperflexed) over a radiolucent triangle, or semi-extended', 'The usual method. Nothing enters the knee joint.', 'The patella and tendon push the wire too far medially, which gives valgus in a proximal fracture. Tendon split: wire tends to angle backward. Needs knee flexion.'],
        ['Suprapatellar (above the patella): split the quadriceps tendon, use a cannula', 'Semi-extended on a foam ramp', 'Easy start point and easy X-rays, leg supported, reduction easier. Fewer malalignments in reports.', 'Needs a patellofemoral joint with room (not tight or arthritic). Cannula can mark the joint cartilage. The lateral view can be hard.'],
        ['Parapatellar extra-articular, semi-extended', 'Semi-extended', 'Same benefits as suprapatellar without entering the joint', 'More proximal skin incision, patella has to be moved aside']
      ], 'Rockwood ch. 63, Surgical Approaches. Surgeon preference and familiarity matter most; studies do not show a consistent difference in function or knee pain.'),
      how(
        ['Plan and position', 'Supine on a table that lets you image the knee to the ankle, with a bump under the hip so the leg does not roll outward. Radiolucent triangle (bent knee) or foam ramp (semi-extended). C-arm on either side. No tourniquet if you will ream. Check the canal is clear (no knee replacement or old implants) and that you have a nail small enough (usually 8.5 or 9 mm is the smallest).', 'Tourniquet and reaming: heat injury is reported, though rarely. If a tourniquet is needed for debridement, put it lower on the thigh so you do not forget it is up (Rockwood ch. 63).'],
        ['Get a true AP of the knee', 'The lateral edge of the tibial plateau should cut the fibula in half. The leg usually lies in outward rotation, which makes the start point look further lateral than it is (a rotated view can mislead by up to 15 mm).', 'Without a true AP you will put the wire too medial or too lateral.'],
        ['Find the start point', 'Just medial to the lateral tibial spine on the true AP. On the lateral view, just anterior to the joint edge, between the joint line and the tibial tubercle, in line with the front cortex. Not too high (menisci) and not too low (the tubercle gets reamed away).', 'Too medial: valgus. Too far back: apex-anterior deformity in a proximal fracture.'],
        ['Place the starting wire', 'In line with the tibial shaft on AP, and parallel to the front cortex on the lateral view. Suprapatellar: a parallel wire guide ("Gatling gun") helps, or take off the cannula while you aim the wire. Then ream the entry with the opening reamer and protect the patellar tendon or the patellofemoral joint.'],
        ['Reduce the fracture', 'Traction, large clamps, Schanz pins as joysticks, a femoral distractor or a temporary external fixator. For distal fractures, fix the fibula first if it helps to hold length. Look for a hidden posterior malleolus fracture: clamp or screw it first so the nail does not displace it.', 'Rockwood: up to 43 to 69% of distal quarter fractures have a joint extension on CT, and 14% are missed on X-ray.'],
        ['Pass the ball-tip guidewire', 'A small bend in the tip of the wire lets you steer it across the fracture by twisting it. A big bend gives more control but stops the reamers from going as far distally. End: centre of the distal tibia on the lateral view, and just lateral of the centre of the plafond on AP (McRae: in line with the centre of the talus). Wire tip at the old growth plate scar.', 'A wire that is off-centre in a distal fracture gives angulation when the nail goes in.'],
        ['Measure and ream', 'Choose a nail slightly shorter than the measured length. Ream from 9.0 or 9.5 mm in steps of 0.5 or 1 mm, with the fracture held reduced, until cortical chatter. Ream 1 to 1.5 mm more than the nail you plan to use.', 'Eccentric reaming in a loose fracture makes the nail follow a bad path.'],
        ['Pass the nail', 'Over the wire. Keep the fracture reduced as it crosses. Seat the nail to the right depth and check length, alignment and rotation.'],
        ['Lock', 'Remove the guidewire first, or the screws will not pass. Proximal: through the jig. Fractures near the knee need several screws (at least three for the most proximal). Distal: freehand using "perfect circles". Anterior-to-posterior distal screws: make a small open cut and protect the tendons, the artery and the deep peroneal nerve. An oblique anteromedial-to-posterolateral proximal screw can reach the common peroneal nerve around the fibula head.'],
        ['Confirm', 'On the image intensifier check that every screw goes through the nail hole. Then check alignment on the final films.']
      ),
      warn('If the first wire is too medial, reaming creates a slanted channel and the nail will push the tibia into valgus. A blocking screw (Poller screw) placed on the side you want the nail not to go, then re-reaming, corrects it (Rockwood ch. 63, Fig. 63-15).'),
      fig('tr-tb-nailxr', 'The fracture of Fig. 20.15 fixed with a locked intramedullary nail.', C('20.19', '463')),
      fig('tr-tb-nailset', 'Set-up: semi-extended (A), traction table (B), radiolucent triangle (C).', C('20.20', '466')),
      fig('tr-tb-nailred', 'Reduction aids: mallet pressure (A) or a percutaneous clamp (B).', C('20.21', '466')),
      fig('tr-tb-nailinc', 'Transverse incision in Langer lines; split the quadriceps tendon.', C('20.22', '467')),
      fig('tr-tb-nailstart', 'Start point and trajectory: thumb and finger on the crest.', C('20.23', '467')),
      fig('tr-tb-nailproc', 'Nailing procedure in eight steps.', C('20.24', '467')),
      fig('tr-tb-prox', 'Proximal fractures: lateral entry, blocking screws, stitch plate.', C('20.25', '469')),
      fig('tr-tb-xlock', 'Multiplanar cross-locking screws in a distal fracture.', C('20.26', '470')),
      fig('tr-tb-distext', 'Distal intra-articular extensions: screws first, then nail.', C('20.27', '470')),
      facts(
        ['Start point: AP mid-point of the proximal metaphysis; lateral at the corner between plateau and anterior cortex. Re-check the other view after every wire move.', 'McRae ch. 20, start point.'],
        ['Wire tip at the physeal scar in line with the talus centre, not the centre of the metaphysis (that causes valgus).', 'McRae ch. 20, nailing.'],
        ['Sequential sharp reamers at full speed until cortical chatter at the isthmus; choose a nail 1 mm smaller.', 'McRae ch. 20, reaming.'],
        ['Cross-lock for length and rotation; freehand perfect circles distally; full weight-bearing allowed unless unstable.', 'McRae ch. 20, locking and postoperative restrictions.']
      )
    ] },
    { id: 'other', title: 'Plate and fixator', refs: ['mcrae4-c20'], blocks: [
      fig('tr-tb-plate', 'Plating of a distal tibial fracture with an anterolateral locking plate.', C('20.28', '471')),
      fig('tr-tb-safe', 'Safe corridors for pins in the tibia.', C('20.29', '471')),
      fig('tr-tb-monofix', 'Monoaxial external fixator: near-near-far-far pins.', C('20.30', '471')),
      fig('tr-tb-aframe', 'A-frame external fixator spanning the ankle.', C('20.32', '472')),
      facts(
        ['Plating needs a bigger incision, dissection at the fracture and may not allow weight-bearing; very rare in the shaft.', 'McRae ch. 20, plating.'],
        ['Monoaxial frames are temporary: high pin-track infection, convert early.', 'McRae ch. 20, external fixation.'],
        ['Handbook: external fixation union rate up to 90%, average 3.6 months, pin-tract infection 10% to 15%.', 'Handbook ch. 37.']
      )
    ] },
    { id: 'after', title: 'Follow-up and complications', refs: ['mcrae4-c20', 'koval-hof6'], blocks: [
      table('Follow-up', ['Week', 'Check', 'Films'], [
        ['2', 'Wound, neurovascular status; early weight-bearing if stable', 'AP and lateral tibia'],
        ['6', 'Knee and ankle motion (may be omitted for a simple fracture)', 'AP and lateral tibia'],
        ['16', 'Motion; discharge if united and walking without pain', 'AP and lateral ankle']
      ], C('Outpatient summary', '473')),
      facts(
        ['Compartment syndrome: anticipate; four-compartment fasciotomy at once; Handbook threshold within 30 mm Hg of diastolic pressure, deep posterior compartment can hide behind a soft superficial one.', 'McRae ch. 20; Handbook ch. 37.'],
        ['Vascular: three vessels injured needs emergency revascularisation; two vessels is a relative indication.', 'McRae ch. 20, complications.'],
        ['Non-union: rare after closed nailing; exchange nailing succeeds in 95%; Handbook lists intact fibula, open Gustilo III and infection as risks.', 'McRae ch. 20; Handbook ch. 37.'],
        ['Knee pain after nailing is most common; half settle after nail removal. Cast treatment gives malunion and hindfoot stiffness.', 'McRae ch. 20.']
      )
    ] },
    { id: 'rg-steps', title: 'The operation, step by step (Rockwood)', refs: ['rg10-ch63'], blocks: [
      p('Plate Fixation of Extra-Articular Tibia Fractures. Key surgical steps from Rockwood and Green 10e, ch. 63.'),
      how([ 'Expose tibia diaphysis (see above)' ],[ 'Take care to protect soft tissue attachments' ],[ 'Reduce fracture either directly or indirectly' ],[ 'Direct reduction. Use lag screw if fracture is simple and of sufficient obliquity' ],[ 'Indirect reduction. Consider femoral distractor to restore length and alignment' ],[ 'Apply long plate with appropriate contour' ],[ 'Provisional K-wires may be used' ],[ 'Check reduction and plate placement with fluoroscopy' ],[ 'Place screws into plate' ],[ 'Radiographs to confirm alignment' ],[ 'Close wound' ]),
      p('External Fixation of Tibia Shaft Fractures. Key surgical steps from Rockwood and Green 10e, ch. 63.'),
      how([ 'Place pins proximal and distal to fracture' ],[ 'Reduce fracture' ],[ 'Traditional frame. Reduction must be achieved in operating room' ],[ 'Computer-assisted ring fixator. Reduction may be either adjusted in operating room or clinic using frame' ],[ 'Radiographs to confirm alignment' ])
    ] },
    { id: 'rockwood', title: 'Cross-check: Rockwood and Green 10e', refs: ['rg10-ch63', 'koval-hof6'], blocks: [
      table('Rockwood and Green against this page', ['Point', 'Rockwood and Green 10e', 'This page (McRae)'], [
        ['Acceptable alignment (Table 63-3)', 'Varus or valgus under 5°; apex anterior or posterior under 5° to 10°; rotation under 0° to 10°; shortening under 10 to 12 mm (authors prefer 5 to 10 mm as a shoe lift corrects it). There is little proof for any of these numbers', 'Under 10° in all planes and under 10 mm (McRae, Handbook). Handbook: under 5° varus-valgus, under 10° AP, under 10° rotation, under 1 cm. Rockwood is stricter in the coronal plane'],
        ['Closed treatment results', 'Sarmiento: 1,000 fractures, non-union 1.1%, 2.4% failed from progressive angulation; others could not repeat this (non-union up to 40%, stiff ankle and subtalar joint; a systematic review gave 32% malunion and 4.1% non-union). Overall the tibia has the highest non-union rate of any bone (about 5%)', 'Cast plan above-knee, PTB, below-knee. Rockwood: functional brace or PTB cast after the long leg splint; early weight bearing is encouraged'],
        ['Compartment syndrome', 'Reported in 1.5% to 11% of tibia fractures', 'Reassess often; fasciotomy of all four compartments. Same'],
        ['Non-union after nailing', 'Reaming lowers non-union (2% against 10% in a comparison of nailing against plating, union time 18 against 26 weeks in one trial); SPRINT supports reamed nailing; non-union with non-operative treatment 0% to 13%', 'Under 1% after closed nailing on this page (McRae); Rockwood quotes higher rates in comparisons'],
        ['Open fractures', 'Gustilo grading is the standard; type IIIB and IIIC have the limb-salvage decision', 'Handled on the open fracture page'],
        ['Nail choice', 'Infrapatellar against suprapatellar, reamed against unreamed and plate against nail discussed at length; the proximal third fracture can displace during nailing and needs clamp or blocking screws', 'Lateral start point, blocking screws, semi-extended nailing. Same']
      ], RG10_CH(63, 'Tibia and Fibula Shaft Fractures', 'Bennet Butler, Christina L. Boulton, and Robert V. O’Toole')),
      warn('Not compared: Rotation and exchange nailing (95% success on the page) were not found in the Rockwood text searched.')
    ] },
    { id: 'koval', title: 'Cross-check: Handbook of Fractures 6e', refs: ['koval-hof6', 'mcrae4-c20'], blocks: [
      table('Handbook of Fractures against McRae', ['Point', 'Handbook of Fractures', 'McRae'], [
        ['Casting', 'Long leg cast 0 to 15° knee flexion; to PTB or fracture brace at 3 to 6 weeks; union rates to 97%', 'Above-knee cast 20° flexion for 4 to 6 weeks, then PTB 6 weeks, then below-knee 4 weeks'],
        ['Acceptable alignment', 'Under 5° varus/valgus, under 10° AP, under 10° rotation, under 1 cm shortening', 'Under 10° in all planes and under 10 mm shortening'],
        ['Nailing', 'Recommended for most; reamed for most open and closed; unreamed acceptable', 'Almost universal; reaming almost always'],
        ['Bifocal', 'About 5% of tibial fractures', 'Segmental fractures nail well'],
        ['Hinge points', 'Fasciotomy: do not reapproximate fascia', 'Same'],
        ['Delayed union', 'Over 20 weeks', 'Review at 4-week intervals']
      ], KOVAL_CH(37, 'Tibia and Fibula Shaft Fractures'))
    ] }
  ]
});
