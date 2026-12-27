import { CAMPBELL_HIP_FIG, EO_FIG } from '../courtesy';
import { cards, dodont, facts, fig, ifthen, link, pack, quickFig, sequence } from './kit';
import { tool } from './instr-kit';

const C = CAMPBELL_HIP_FIG;
const EO = (f: string, pg: string) => EO_FIG(127, f, pg);
const CEM = (n: string) => `Courtesy: Satalich JR, Lombardo DJ, Newman S, Golladay GJ, Patel NK. Cementation in total hip arthroplasty: history, principles, and technique. EFORT Open Rev 2022;7(11):747–757, Figure ${n}. Licence CC BY-NC 4.0 (open access, PMC9780613).`;

export const thrInstruments = pack({
  id: 'thr-instruments-guide', title: 'THR Instruments: What Each Tool Does and When to Use It', place: 'hipSurgery', updated: '2026-12-27',
  summary: 'Every instrument in a total hip tray, from retractors and reamers to broaches, cement tools and revision extractors, with a picture of each',
  aliases: ['thr instruments', 'tha instruments', 'hip replacement instruments', 'hip replacement tray', 'acetabular reamer', 'cup impactor', 'cup positioner', 'anteversion guide', 'liner inserter', 'cement restrictor', 'cement plug', 'canal plug', 'cement gun', 'cement pressurizer', 'cup pressurizer', 'box osteotome', 'femoral reamer', 'canal finder', 'broach', 'rasp', 'calcar planer', 'calcar reamer', 'trial head', 'trial neck', 'offset instruments', 'hip retractors', 'Charnley retractor', 'Hohmann retractor', 'cobra retractor', 'leg length device', 'Gigli saw', 'gallbladder clamp', 'femoral extractor', 'cup extractor', 'explant blades', 'ultrasonic cement removal', 'centering sleeve', 'moreland', 'trochanteric osteotomy', 'hip trial'],
  badges: ['Campbell ch. 3', 'Hoppenfeld approaches'],
  basis: 'Campbell’s Operative Orthopaedics, 14th ed. ch. 3 Arthroplasty of the Hip (Harkess, Crockarell)',
  tagline: 'Hip tools follow the operation: expose, ream the socket, seat the cup, ream and broach the stem, trial, then fix and close. Know the step and you know the tool.',
  stats: [
    ['1 to 2 mm', 'Press-fit: cup larger than the last reamer', 'op', 'Campbell ch. 3: a cup the same size as the last reamer has no intrinsic stability; one 1 to 2 mm larger can be press-fit.'],
    ['2 sizes', 'Start broaching two sizes below the templated stem', 'op', 'Campbell ch. 3: begin with a broach at least two sizes smaller than the anticipated stem.'],
    ['> 25 mm', 'Screw length safe in the back-upper quadrant', 'info', 'Campbell ch. 3 (Wasielewski quadrants): screws longer than 25 mm can often be placed through strong bone in the posterosuperior quadrant.'],
    ['4', 'Acetabular quadrants for screw safety', 'info', 'Campbell ch. 3, Fig. 3.46: a line from the ASIS through the acetabular centre, and a perpendicular line, make four quadrants.']
  ],
  look: [
    ['In true lateral position with the table level and the pelvis not rolled, before the cup goes in.', 'Campbell ch. 3: if the pelvis has been rotated forward by strong retraction, the cup is easily placed retroverted.'],
    'Cup trial, broach and trial neck of the templated sizes are on the trolley'
  ],
  act: [
    ['Cup size comes from the last reamer: the same size, or 1 to 2 mm larger for a press-fit.', 'Campbell ch. 3.'],
    ['Ream the femur from the piriformis fossa and lateralise to the greater trochanter to avoid varus.', 'Campbell ch. 3, Fig. 3.52.'],
    ['Broach in the same line as the last reamer, and never use more force if a broach stops.', 'Campbell ch. 3: reassess size, reaming, alignment and rotation.']
  ],
  flags: [
    ['A broach that stops short of its depth with a smaller than templated size.', 'Campbell ch. 3: the broach may be in varus. Lateralise further.'],
    ['Screws placed in the front-upper or front-lower quadrant.', 'Campbell ch. 3: these risk the external iliac vessels and the obturator nerve and vessels.']
  ],
  numbers: ['Cup: last reamer or +1 to 2 mm. Broach: begin 2 sizes below the plan.', 'Safe screws: back-upper quadrant. Avoid front-upper.'],
  key: [
    ['The cup is sized from the last reamer, not from the templating alone.', 'Campbell ch. 3: the implant size is determined by the diameter of the last reamer used.'],
    ['Screw direction is by quadrant. Back-upper is safest. Front-upper is the most dangerous.', 'Campbell ch. 3: front-upper screws come out near the external iliac artery and vein.'],
    ['Femoral reaming and broaching must be lateralised into the greater trochanter.', 'Campbell ch. 3: failure to lateralise puts the component in varus and undersizes it.'],
    ['Never force a broach that has stopped.', 'Campbell ch. 3: forcing it risks fracture. Recheck size, reaming and alignment.']
  ],
  glance: [
    cards('Tools by step', ['Eye', 'Expose', 'Retractors, leg-length device', 'info'], ['CircleDot', 'Socket', 'Reamers, impactor, anteversion guide, liner inserter', 'op'], ['Bone', 'Stem', 'Reamers, box osteotome, broaches, calcar planer, trials', 'op'], ['Layers', 'Cement', 'Plug, gun, pressurizer', 'ok']),
    sequence('Order of instruments', 'Retractors and leg-length pin', 'Acetabular reamers, trial cup, cup impactor', 'Box osteotome, femoral reamers, broaches', 'Calcar planer, trial head and neck', 'Plug, cement gun, pressurizer (if cemented)', 'Final components'),
    dodont(['Keep the patient in true lateral', 'Ream and broach on the same line', 'Measure leg length before dislocation and after trial'], ['Force a broach', 'Place screws in the front-upper quadrant', 'Change the hip position between leg-length readings'])
  ],
  mistakes: [
    ['Putting the cup in while the pelvis has been rolled forward by retraction', 'The cup is retroverted and the hip is more likely to dislocate.', 'Check the patient is still in true lateral and the table level before the cup goes in.'],
    ['Broaching or reaming the femur without lateralising into the greater trochanter', 'The stem goes in varus and is undersized, and the lateral cortex can be perforated.', 'Lateralise each reamer and broach into the trochanter so that the line is neutral.'],
    ['Using a long screw in the front-upper acetabular quadrant', 'The tip lies against the external iliac artery and vein.', 'Use the back-upper quadrant for screws, with the quadrant lines from the ASIS.']
  ],
  from: 'Campbell’s Operative Orthopaedics ch. 3, Arthroplasty of the Hip.',
  refs: ['campbell-2021-ch3', 'varshney-2016', 'satalich-2022'],
  verify: [
    'The cement-tool and cup-holder photographs come from an open review under a non-commercial licence (CC BY-NC). The retractor, Hohmann and Gigli photographs come from Varshney, Essential Orthopedics ch. 127.',
    'No photograph was found of the acetabular screw drill guide or depth gauge. Campbell Fig. 3.46 only draws the safe screw quadrants. This tool is left without a picture.',
    'Campbell’s captions name makers for some instruments. The pages here use generic names only.',
    'Our copy of Campbell gives no cup angle numbers in the text we used for this page, so none are given here. See the cup page for positioning.',
    'The picture of the reamer, broach and trial are redrawn by the book from one maker. The same steps apply to other systems.'
  ],
  parts: [
    { id: 'which', title: 'Which one, and when', refs: ['campbell-2021-ch3'], blocks: [
      quickFig('instr-camp-3-47a-cup-impactor', 'Cup positioning in abduction with the impactor and positioning rod.', C('3.47A', '211')),
      ifthen('Which one, and when', [
        ['Cup fixation', 'Press-fit: cup 1 to 2 mm bigger than the last reamer. Same size as the reamer: add screws, fins or spikes.', 'Campbell ch. 3: a cup the same size as the last reamer has no intrinsic stability.'],
        ['Screws', 'Place in the back-upper quadrant. Avoid the front-upper.', 'Campbell ch. 3, Wasielewski quadrants.'],
        ['Stem not going down in the canal', 'Check for varus. Lateralise into the greater trochanter and re-broach.', 'Campbell ch. 3.'],
        ['Extensively porous-coated straight stem', 'Ream so 10 to 40 mm of the stem fits tight in the diaphysis, 0.5 mm under the stem diameter.', 'Campbell ch. 3.'],
        ['Cemented stem', 'Use a canal plug, retrograde cement gun and a pressurizer.', 'Campbell ch. 3, Figs. 3.57 to 3.59.'],
        ['Hip is stiff after dislocation and hard to deliver', 'Use offset instruments and a lighted retractor array.', 'Campbell ch. 3, Figs. 3.67 and 3.69.'],
        ['Revision: well-fixed cup', 'Use thin curved blades or an explant system to cut the bone-implant interface.', 'Campbell ch. 3, Figs. 3.164 and 3.165.']
      ])
    ] },
    tool('retractors', 'Retractors and the lighted array', { file: 'instr-camp-3-69a-retractor-array', cap: 'Array of retractors with long handles, an angled acetabular insertion device and fibre-optic lighting for minimally invasive hip surgery.', credit: C('3.69A', '226') }, [
      ['What it is', 'Blades, forks and hooks that hold muscle and capsule away so you can see the socket and femur. A large self-retaining retractor (Charnley type) holds the incision open.', 'Campbell ch. 3.'],
      ['How it works', 'Placed on bone around the socket or femur, they hold tissue by levering against the pelvis.', 'Campbell ch. 3.'],
      ['Use', 'Take care not to trap the sciatic nerve under the retractor behind.', 'Campbell ch. 3, Technique 3.2.'],
      ['Choose', 'Long-handled, angled and lighted instruments help in small incisions.', 'Campbell ch. 3, Fig. 3.69.']
    ], ['campbell-2021-ch3', 'varshney-2016'], [
      fig('instr-camp-3-69b-lighted-retractor', 'Lighted retractor (fibre-optic), part B of the same figure.', C('3.69B', '226')),
      fig('instr-eo-127-111-charnley-retractor', 'Charnley’s hip retractor: a self-retaining retractor used for hip surgery.', EO('111', '1961')),
      fig('instr-eo-127-38-hohmann', 'A Hohmann retractor.', EO('38', '1948')),
      link('/topic/thr-approaches-guide', 'Approaches', 'Where each retractor goes')
    ]),
    tool('leg-length', 'Leg-length and offset device', { file: 'instr-camp-3-44-leg-length', cap: 'Device for intraoperative leg-length measurement. A sharp pin is placed in the pelvis above the acetabulum or in the iliac crest, and measurements are made at a fixed point on the greater trochanter.', credit: C('3.44', '208') }, [
      ['What it is', 'A pin in the pelvis and a calibrated arm that reads a distance to a mark on the trochanter.', 'Campbell ch. 3.'],
      ['How it works', 'Record the distance before dislocation. After the trials, measure again with the limb in the identical position.', 'Campbell ch. 3: all later measurements are made with the limb in the same position.'],
      ['Use', 'Check length and offset with trial components before the final implants.', 'Campbell ch. 3.'],
      ['Watch', 'A small change in abduction makes an apparent change in length.', 'Campbell ch. 3.']
    ], ['campbell-2021-ch3']),
    tool('acetabular-reamer', 'Acetabular reamers', { file: 'instr-camp-3-45-acetabular-reaming', cap: 'Reaming of the acetabulum.', credit: C('3.45', '209'), quick: true }, [
      ['What it is', 'A hemispherical, sharp-toothed cutter on a power drill, in graded sizes.', 'Campbell ch. 3.'],
      ['How it works', 'Reaming goes progressively larger and removes cartilage and some subchondral bone until a bleeding bed of the right shape is made.', 'Campbell ch. 3.'],
      ['Use', 'The last reamer fixes the cup size for a cementless socket. Curet remaining soft tissue and cysts and fill cysts with graft from the head or reamings.', 'Campbell ch. 3.'],
      ['Watch', 'Do not ream through the medial wall. A cup much larger than the reamer can fracture the acetabulum.', 'Campbell ch. 3: attempts to impact a much larger component diminish congruency and might fracture the acetabulum.']
    ], ['campbell-2021-ch3']),
    tool('cup-impactor', 'Cup impactor, positioning rod and anteversion guide', { file: 'instr-camp-3-47b-anteversion-guide', cap: 'Anteversion of the socket set with the guide.', credit: C('3.47B', '211') }, [
      ['What it is', 'A handle that holds the cup, with a rod or guide that shows its angles.', 'Campbell ch. 3, Technique 3.3.'],
      ['How it works', 'A rod on the positioning device is oriented parallel or perpendicular to the floor, which gives a known angle if the table is level and the patient is in true lateral.', 'Campbell ch. 3, Technique 3.3.'],
      ['Use', 'Expose the acetabulum circumferentially, remove redundant soft tissue, attach the cup to the device and impact.', 'Campbell ch. 3, Technique 3.3.'],
      ['Watch', 'Know how your system orients the socket. A tilted table or a rolled pelvis gives a wrong angle.', 'Campbell ch. 3, Technique 3.3.']
    ], ['campbell-2021-ch3', 'satalich-2022'], [
      fig('instr-camp-3-47a-cup-impactor', 'Socket positioning in abduction (A).', C('3.47A', '211')),
      fig('instr-cem-8-cup-holder', 'Insertion of the cup with a holder. The photograph is from a cemented-cup technique; the holder works in the same way for a press-fit cup.', CEM('8')),
      link('/topic/thr-cup-guide', 'Cup position', 'Safe zones and angles')
    ]),
    tool('liner', 'Liner inserter', { file: 'instr-camp-3-47c-liner-insertion', cap: 'Insertion of the liner into the shell.', credit: C('3.47C', '211') }, [
      ['What it is', 'A handle with a seat that pushes a polyethylene or ceramic liner into a metal shell.', 'Campbell ch. 3.'],
      ['Use', 'Seat the liner in the shell after the shell is fixed, as shown in Fig. 3.47 C.', 'Campbell ch. 3, Fig. 3.47.'],
      ['Watch', 'Check it is fully seated and locked.', 'Our own point: a liner that does not lock can dislodge. The locking is designed by the maker.']
    ], ['campbell-2021-ch3']),
    tool('cup-cement', 'Cup pressurizer (cemented cup)', { file: 'instr-camp-3-49-cup-pressurizer', cap: 'Acetabular cement pressurizer. A flexible soft rubber dam seals the rim of the acetabulum while manual pressure is applied.', credit: C('3.49', '213') }, [
      ['What it is', 'A flexible dam with a handle placed over the socket rim.', 'Campbell ch. 3.'],
      ['How it works', 'It seals the rim so that pressure forces cement into the bone.', 'Campbell ch. 3.'],
      ['Use', 'Cemented sockets only.', 'Campbell ch. 3, Technique 3.4.']
    ], ['campbell-2021-ch3', 'satalich-2022'], [
      fig('instr-cem-4-cement-hole-drill', 'The drill used to make cement holes (anchor holes) in the acetabulum.', CEM('4'))
    ]),
    tool('box-osteotome', 'Box osteotome', { file: 'instr-camp-3-51-box-osteotome', cap: 'Removal of the remaining lateral edge of the femoral neck and the medial portion of the greater trochanter with a box osteotome.', credit: C('3.51', '214') }, [
      ['What it is', 'A box-shaped chisel.', 'Campbell ch. 3.'],
      ['How it works', 'It opens a lateral path into the canal.', 'Campbell ch. 3.'],
      ['Use', 'Used before reaming, so that tools reach the canal centre and the stem is not forced into varus.', 'Campbell ch. 3: if the reamer cannot be aimed down the femur, remove more bone from the medial greater trochanter.']
    ], ['campbell-2021-ch3']),
    tool('femoral-reamer', 'Femoral reamers', { file: 'instr-camp-3-52-femoral-reamer', cap: 'Reaming the femoral canal. Hand or power reamers must be lateralised into the greater trochanter to keep the alignment neutral.', credit: C('3.52', '215'), quick: true }, [
      ['What it is', 'Cylindrical cutters in graded sizes, marked with depth lines.', 'Campbell ch. 3.'],
      ['How it works', 'Insert the smallest reamer at the piriformis fossa (slightly posterior and lateral on the cut neck), turn the handle toward the trochanter, aim at the medial condyle, and go up in size until you feel diaphyseal cortex.', 'Campbell ch. 3, Technique 3.5.'],
      ['Use', 'No tip deflection in any plane should be possible when the reamer is in the canal.', 'Campbell ch. 3.'],
      ['Choose', 'Extensively porous-coated straight stem: 10 to 40 mm tight in the diaphysis, with the canal 0.5 mm smaller than the cylindrical stem part.', 'Campbell ch. 3.'],
      ['Watch', 'A wrong start point does not reach the canal centre.', 'Campbell ch. 3.']
    ], ['campbell-2021-ch3']),
    tool('broach', 'Broaches', { file: 'instr-camp-3-53-broach', cap: 'Femoral broaching. Progressively larger broaches are inserted, lateralising each one to keep neutral alignment.', credit: C('3.53', '215') }, [
      ['What it is', 'A rasp-like tool shaped like the stem, in graded sizes.', 'Campbell ch. 3.'],
      ['How it works', 'It cuts the proximal canal to the stem shape. Cutting teeth should seat at least to the level of the neck cut.', 'Campbell ch. 3, Technique 3.5.'],
      ['Use', 'Start two sizes below the plan, in the same line as the last reamer. Go up with even mallet blows, each blow advancing the broach a little.', 'Campbell ch. 3.'],
      ['Watch', 'A broach larger than the last reamer should never be used. If it stops, do not force it. If a small broach will not go, it may be in varus.', 'Campbell ch. 3.']
    ], ['campbell-2021-ch3']),
    tool('calcar', 'Calcar planer', { file: 'instr-camp-3-55-calcar-planer', cap: 'Planing of the calcar with a precision reamer placed over the broach trunnion.', credit: C('3.55', '216') }, [
      ['What it is', 'A small cutter that fits on the broach neck.', 'Campbell ch. 3.'],
      ['How it works', 'It shaves the cut surface of the neck flat so that a collared or modular stem seats on bone.', 'Campbell ch. 3.'],
      ['Use', 'Only after the broach is fully seated.', 'Campbell ch. 3.']
    ], ['campbell-2021-ch3']),
    tool('trials', 'Trial head and neck', { file: 'instr-camp-3-56-trial-head-neck', cap: 'Assembly of trial head and neck segments, with sizes determined from pre-operative templating.', credit: C('3.56', '217') }, [
      ['What it is', 'Plastic or metal copies of heads and necks in several lengths, attached to the broach.', 'Campbell ch. 3.'],
      ['How it works', 'They let you test length, offset and stability before the real parts go in.', 'Campbell ch. 3.'],
      ['Use', 'Reduce the hip, test stability, measure leg length with the device, and change the neck length if needed.', 'Campbell ch. 3.']
    ], ['campbell-2021-ch3'], [
      fig('instr-camp-3-67-offset-instruments', 'Femoral instrumentation: after elevation of the femur, preparation is made easier with instruments with an offset.', C('3.67', '225'))
    ]),
    tool('cement-tools', 'Canal plug, cement gun and pressurizer', { file: 'instr-camp-3-58-cement-gun', cap: 'Retrograde injection of cement with a gun. A long nozzle injects semiliquid cement; the distal canal is filled first and the tip is slowly withdrawn.', credit: C('3.58', '220') }, [
      ['What it is', 'A plug that closes the canal, a gun with a long nozzle, and a flexible pressurizing seal.', 'Campbell ch. 3.'],
      ['How it works', 'The plug blocks the canal. The gun fills it from the bottom. The seal over the neck lets you push cement into bone under pressure.', 'Campbell ch. 3, Figs. 3.57 to 3.59.'],
      ['Use', 'Insert the plug, inject retrograde, pressurize, then insert the stem.', 'Campbell ch. 3.']
    ], ['campbell-2021-ch3', 'satalich-2022'], [
      fig('instr-camp-3-57-canal-plug', 'Occlusion of the medullary canal with a plastic plug with thin flexible flanges.', C('3.57', '219')),
      fig('instr-camp-3-59-cement-pressurizer', 'Cement pressurization. A flexible pressurizing nozzle is placed over the end of the gun and firm pressure is applied as more cement is injected.', C('3.59', '220')),
      fig('instr-cem-12-canal-brush', 'Mechanical cleaning of the femoral canal with a manual brush (left) or a brush-tipped pulsed lavage (right).', CEM('12')),
      fig('instr-cem-13-restrictor', 'A cement restrictor on its inserter. The depth is marked against a set point on the stem so that a 1.5 to 2 cm cement mantle remains below it.', CEM('13')),
      fig('instr-cem-14-dry-canal', 'Drying the femoral canal: a sponge with suction, or packing with epinephrine-soaked gauze.', CEM('14')),
      fig('instr-cem-17-pressurizer', 'Pressurizing the femoral cement: after retrograde insertion with a cement gun, the long nozzle is broken off and a pressurizer seals the top of the canal.', CEM('17')),
      link('/topic/cementing-guide', 'Cementing in full')
    ]),
    tool('gigli', 'Gigli saw and gallbladder clamp (trochanteric osteotomy)', { file: 'instr-camp-3-71-gallbladder-clamp', cap: 'A gallbladder clamp is inserted into the joint and pushed through the capsule behind the gluteus medius insertion to grasp a Gigli saw.', credit: C('3.71', '229') }, [
      ['What it is', 'A flexible wire saw and a long curved clamp.', 'Campbell ch. 3.'],
      ['How it works', 'The clamp is passed around the neck and pulls the wire saw through.', 'Campbell ch. 3.'],
      ['Use', 'For a trochanteric osteotomy.', 'Campbell ch. 3.']
    ], ['campbell-2021-ch3', 'varshney-2016'], [
      fig('instr-eo-127-67-gigli', 'Gigli saw wires with T-handles.', EO('67', '1952'))
    ]),
    { id: 'revision', title: 'Revision tools: extractors, osteotomes, ultrasonic and cup removal', refs: ['campbell-2021-ch3'], blocks: [
      fig('instr-camp-3-147-moreland-extractor', 'Femoral component extractor.', C('3.147', '290'))
    ], more: [
      facts(
        ['Femoral extractors grip the stem and are attached to a slap hammer to pull it out.', 'Campbell ch. 3, Figs. 3.147 and 3.148: the modular-neck extractor is tightened around the neck and attached to a slap hammer.'],
        ['Osteotomes (V-shaped for lateral cement over the shoulder of the implant, thin and flexible for in-growth at the top of a porous stem) break the bond between implant and bone or cement before extraction.', 'Campbell ch. 3, Figs. 3.149 and 3.150.'],
        ['A centering sleeve guides a drill into the middle of a cement plug. An ultrasonic tip softens and removes a loose plug in the distal canal.', 'Campbell ch. 3, Figs. 3.159 and 3.160.'],
        ['To take out a cemented cup, break the cup-cement interface with a thin curved osteotome, then pry the cup out. For a well-fixed cementless cup, thin blades cut the bone interface.', 'Campbell ch. 3, Figs. 3.161, 3.164 and 3.165.']
      ),
      fig('instr-camp-3-148-modular-extractor', 'Extractor for a modular femoral component. Bolts are tightened around the modular neck and the device is attached to a slap hammer.', C('3.148', '290')),
      fig('instr-camp-3-149-v-osteotome', 'V-shaped osteotome to remove lateral cement over the shoulder of the implant.', C('3.149', '291')),
      fig('instr-camp-3-150-flexible-osteotome', 'Thin flexible osteotome that disrupts bone in-growth at the top of a porous-coated stem.', C('3.150', '291')),
      fig('instr-camp-3-159-centering-sleeve', 'A centering sleeve is used as a drill guide to place the drill in the middle of a cement plug.', C('3.159', '298')),
      fig('instr-camp-3-160-ultrasonic-tip', 'Ultrasonic tip for removing a loose cement plug from the distal canal.', C('3.160', '299')),
      fig('instr-camp-3-161-cup-extraction', 'Removal of a polyethylene cup. A curved thin osteotome breaks the cup-cement interface (A) and the cup is pried out (B).', C('3.161', '300')),
      fig('instr-camp-3-164-explant-system', 'A system to remove well-fixed cementless sockets.', C('3.164', '301')),
      fig('instr-camp-3-165-explant-blades', 'Two blades: a short blade (left) and a full-radius blade (right).', C('3.165', '301')),
      link('/topic/revision-thr-guide', 'Revision THR', 'When these tools are needed')
    ] }
  ]
});
