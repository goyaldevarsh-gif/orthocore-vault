import { AOP3_FIG } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, pack, quickFig, sequence, table, warn } from './kit';

const PL = (f: string, page: string) => AOP3_FIG('chapter 3.2.2 (Plates; Lee MA)', f, page);

/* ------------------------------------------------------------------ Plating step by step */
export const traumaPlatingSteps = pack({
  id: 'trauma-plating-steps-guide', title: 'Plating Step by Step: Drill Guides, Compression, Bending', place: 'traumaImplants', updated: '2027-01-01',
  summary: 'How to apply a plate in the right order: the dynamic compression hole, green and gold drill guides, the universal guide, the tension device, prebending, contouring tools, and the locking-screw order (reduce and lag first, lock second).',
  aliases: ['plating technique', 'plate application', 'LC-DCP', 'DCP', 'dynamic compression plate', 'drill guide', 'green gold drill guide', 'universal drill guide', 'eccentric screw', 'load screw', 'neutral screw', 'tension device', 'articulated tension device', 'prebending', 'overbending', 'plate bender', 'plate contouring', 'reconstruction plate', 'one third tubular plate', 'combi hole', 'LCP', 'locking screw order', 'threaded drill guide', 'reduce and lag first lock second', 'bridge plate length', 'screw hole ratio'],
  badges: ['AO Principles ch. 3.2.2'],
  basis: 'AO Principles of Fracture Management 3e, ch. 3.2.2 (Plates; Lee MA): LC-DCP technique, drill guides, tension device, overbending, contouring, locking plate technique, plate functions',
  tagline: 'You, not the plate, decide how it works. Tell each screw its job before you drill: neutral (green), load (gold, arrow to the fracture), buttress (universal guide), or locking (threaded guide).',
  stats: [
    ['0.1 mm', 'Green guide: hole off centre (neutral)', 'info', 'AO Principles ch. 3.2.2: the neutral position is 0.1 mm off-centre and still adds a small amount of compression.'],
    ['1.0 mm', 'Gold guide: hole off centre (load)', 'op', 'AO Principles ch. 3.2.2: the gold load guide has a hole 1.0 mm off-centre; the arrow points toward the fracture.'],
    ['Over 2 mm', 'Use the tension device, not just the holes', 'op', 'AO Principles ch. 3.2.2: for axial compression over more than 2.0 mm, use the articulated tension device.'],
    ['Lag first', 'Reduce and lag first, lock second', 'warn', 'AO Principles ch. 3.2.2, locking plates: once a locking screw is in a fragment, add only locking screws on that side.']
  ],
  look: [
    'What is this plate for: compression, protection of a lag screw, buttress, tension band or bridge?',
    ['Is the fracture transverse (prebend the plate) or oblique (put the loose spike in the plate-fragment axilla)?', 'AO Principles ch. 3.2.2, Figs 19 to 21.'],
    'Will you use a locking screw? If yes, the reduction must be final before the first one goes in.'
  ],
  act: [
    ['Fix the plate to one main fragment, reduce, hold with forceps, then compress.', 'AO Principles ch. 3.2.2, tension device.'],
    ['Pick the drill guide by the screw job: green neutral, gold load, universal for a buttress.', 'AO Principles ch. 3.2.2, Fig. 6.'],
    ['Lock last: a threaded drill guide, fully seated, then a torque screwdriver.', 'AO Principles ch. 3.2.2, locking plate technique.']
  ],
  flags: [
    ['A locking screw cannot reduce a fracture or move the plate. After the first one, the position is fixed.', 'AO Principles ch. 3.2.2.'],
    ['A straight plate tensioned on a straight bone opens a gap at the far cortex.', 'AO Principles ch. 3.2.2, Fig. 20.']
  ],
  numbers: ['Gold guide arrow points to the fracture', 'Tension device: 100 to 120 kp', 'Bridge: plate over 3 times the fracture length'],
  key: [
    ['The LC-DCP hole is shaped like an inclined, transverse cylinder. As the screw head slides down it, the plate moves horizontally and the bone moves with it, so the fracture is compressed.', 'AO Principles ch. 3.2.2, Fig. 3.'],
    ['Plate and screw size go together: the LC-DCP 4.5 takes 4.5 mm cortex and 6.5 mm cancellous screws; the LC-DCP 3.5 takes 3.5 mm screws.', 'AO Principles ch. 3.2.2.'],
    ['A lag screw correctly inserted in good bone generates forces up to 3,000 N. None of the other ways of compressing with a plate matches that, so use a lag screw whenever the fracture pattern allows.', 'AO Principles ch. 3.2.2, absolute stability.']
  ],
  glance: [
    cards('Drill guide by job', ['CircleDot', 'Neutral', 'Green end, concentric hole', 'info'], ['ArrowRightToLine', 'Load (compress)', 'Gold end, arrow to the fracture', 'op'], ['Shield', 'Buttress', 'Universal guide, screw at the far end of the hole', 'info'], ['Lock', 'Locking', 'Threaded guide screwed into the hole', 'warn']),
    sequence('Compression plating', 'Fix plate to one main fragment', 'Reduce and hold with forceps', 'Tension device or load screws', 'Lag screw through the plate', 'Remaining screws', 'Remove the device'),
    dodont(['Prebend a plate for a transverse fracture', 'Lag first, lock second', 'Bend between holes, not across them'], ['Use a locking screw to reduce', 'Add a conventional screw after a locking screw in the same fragment', 'Bend a plate back and forth'])
  ],
  mistakes: [
    ['Tensioning a straight plate on a straight transverse fracture', 'Compression is highest under the plate and a gap opens at the far cortex.', 'Prebend the plate slightly at the fracture site before you apply it (AO Principles ch. 3.2.2, Figs 20 and 21).'],
    ['Using a locking screw to pull the fragment to the plate', 'A locking screw will not realign the fracture or move the plate, and once it is in, position is fixed.', 'Reduce and hold first, use a conventional screw to bring the plate down, lock after (AO Principles ch. 3.2.2).'],
    ['Putting the tension device on the wrong end of an oblique fracture', 'The loose spike slides away instead of locking in the angle between plate and fragment.', 'Apply it so the spike is pressed into the axilla formed by the plate and the other main fragment (AO Principles ch. 3.2.2, Fig. 19).']
  ],
  from: 'AO Principles of Fracture Management 3e, ch. 3.2.2.',
  refs: ['aop3-3-2-2'],
  verify: [
    'Every step, number and instrument here is from AO Principles 3e ch. 3.2.2 (Lee). That chapter describes the LC-DCP and LCP systems, and the green and gold guide colours belong to that system. Other systems differ; check the instrument set in your own tray.',
    'Drill and tap sizes for the conventional screws are from a manufacturer chart (Synthes screw reference chart, reseller-hosted) and the AO Foundation screws handout, not from the AO Principles chapter. Source to confirm against the set you use. Locking screw drill sizes are per system and are not shown.',
    'The chapter says the biomechanics of mixing lag and locking principles in one fragment are untested; it gives the order (lag first, lock second) as advice, not as a trial result.',
    'Plate concepts (compression, neutralisation, buttress, bridge, locked) are already on the plates page; this page adds only the instruments and the order of steps.'
  ],
  parts: [
    { id: 'dc', title: 'How a compression plate squeezes the fracture', refs: ['aop3-3-2-2'], blocks: [
      quickFig('imp-pl-dc-principle', 'The dynamic compression principle. The hole is an inclined cylinder; the screw head slides down it, the plate moves sideways, and the bone is pulled toward the fracture. The second screw compresses further.', PL('3.2.2-3a–f', '187')),
      facts(
        ['The hole design allows a displacement of up to 1.0 mm. The oval holes allow 25° inclination of the screws along the bone and 7° across it.', 'AO Principles ch. 3.2.2, Figs 3 and 5.'],
        ['After one compression screw is in, one more eccentric screw can add compression before the first is fully tightened.', 'AO Principles ch. 3.2.2, Fig. 4.']
      )
    ], more: [
      fig('imp-pl-compress-steps', 'One compression screw on each side of the fracture (a). If a gap remains, a third eccentric screw: loosen the first screw so the plate can slide (b), then tighten the first screw again (c).', PL('3.2.2-4a–c', '188')),
      facts(['For axial compression over more than 2.0 mm use the articulated tension device.', 'AO Principles ch. 3.2.2.'])
    ] },
    { id: 'guides', title: 'Drill guides: neutral, load, universal', refs: ['aop3-3-2-2'], blocks: [
      quickFig('imp-pl-drill-guides', 'Drill guides. Neutral (green end), compression (gold end), and the universal guide for a buttress.', PL('3.2.2-6a–c', '189')),
      facts(
        ['There are two DCP drill guides for each plate size: a green collar with a concentric (neutral) hole, and a gold collar with an eccentric (load) hole.', 'AO Principles ch. 3.2.2.'],
        ['The green hole is 0.1 mm off centre and still adds a little compression. The gold hole is 1.0 mm off centre: keep the arrow pointing toward the fracture, so tightening pulls the bone against the plate.', 'AO Principles ch. 3.2.2.'],
        ['For a buttress, use the universal guide and put the screw at the opposite end of the hole, so the plate cannot glide.', 'AO Principles ch. 3.2.2, Fig. 6c.']
      )
    ], more: [
      fig('imp-pl-spring-guide', 'The spring-loaded universal guide. Without pressure the inner tube is extended and gives an eccentric hole (a). Pressed on the bone, the tube retracts and the guide sits neutral (b).', PL('3.2.2-7a–b', '190')),
      facts(['Extended inner tube against the end of the hole: eccentric hole. Guide pressed onto the bone: neutral hole.', 'AO Principles ch. 3.2.2.'])
    ] },
    { id: 'tension', title: 'Tension device and prebending', refs: ['aop3-3-2-2'], blocks: [
      quickFig('imp-pl-tension-device', 'The articulated tension device. In an oblique fracture the loose fragment locks in the axilla between plate and the other fragment as compression is applied (a, b). In c the device is in the wrong position.', PL('3.2.2-19a–c', '200')),
      how(['Open both branches of the device completely'], ['Fix the plate to one main fragment'], ['Reduce and hold with a reduction forceps'], ['Hook the device into the notch at the plate end'], ['Fix it to the bone with a short cortex screw'], ['Tighten, then add a lag screw through the plate']),
      facts(
        ['Use it in transverse or short oblique diaphyseal fractures where a lag screw cannot be placed, and when the gap to close is over 1 to 2 mm (femur, humerus), and for osteotomies and nonunions. It gives more than 100 kp.', 'AO Principles ch. 3.2.2, section 3.2.'],
        ['For forces of 100 to 120 kp, or in osteoporotic bone, use bicortical fixation of the device.', 'AO Principles ch. 3.2.2.'],
        ['Add a lag screw through the plate once axial compression is established: bending and rotational stability improve greatly.', 'AO Principles ch. 3.2.2.']
      )
    ], more: [
      fig('imp-pl-prebend', 'A slightly prebent plate (a): as tension is applied the gap at the far cortex closes (b), and the whole fracture is closed and compressed (c).', PL('3.2.2-21a–c', '201')),
      fig('imp-pl-tension-wrong', 'Wrong: a straight plate on a straight bone, tensioned. A gap opens at the far cortex.', PL('3.2.2-20', '200')),
      facts(['For a transverse fracture the plate must be prebent at the fracture site to prevent eccentric tensioning and a gap at the opposite cortex.', 'AO Principles ch. 3.2.2, Figs 20 and 21.']),
      link('/topic/trauma-fixation-screws-guide', 'Lag screw steps')
    ] },
    { id: 'shape', title: 'Shape the plate: pliers, press, irons, templates', refs: ['aop3-3-2-2'], blocks: [
      quickFig('imp-pl-bending-pliers', 'Hand-held plate bending pliers.', PL('3.2.2-22', '201')),
      facts(
        ['A straight plate often needs contouring before it goes on. If it is not done, reduction may be lost, especially without lag screws across the fracture.', 'AO Principles ch. 3.2.2, section 3.5.'],
        ['Use hand-held bending pliers, the bending press or bending irons. For a complex 3-D shape, use a flexible template modelled to the bone first.', 'AO Principles ch. 3.2.2.'],
        ['Avoid bending back and forth: it weakens the plate. Bend an LCP in an area away from the threaded hole.', 'AO Principles ch. 3.2.2.']
      )
    ], more: [
      fig('imp-pl-templates', 'Flexible templates are modelled on the bone, then the plate is bent to match.', PL('3.2.2-23a–b', '202')),
      fig('imp-pl-recon-bender', 'A reconstruction plate, and the special bending pliers for it. Bending irons can also twist the plate.', PL('3.2.2-10a–b', '192')),
      facts(
        ['Reconstruction plates have deep notches on the edge so they can be contoured in all planes. They are not as strong as the LC-DCP, and heavy contouring weakens them: avoid sharp bends. Use them for pelvis, acetabulum, distal humerus, distal tibia and clavicle.', 'AO Principles ch. 3.2.2, section 2.3.'],
        ['The one-third tubular plate is 1.0 mm thick and exists only in a 3.5 version. It suits areas with little soft tissue (lateral malleolus, distal ulna) and acts well as an antiglide plate at the apex of an oblique fracture. It is too thin to bridge a multifragmentary fracture.', 'AO Principles ch. 3.2.2, sections 2.2 and introduction.']
      )
    ] },
    { id: 'locking', title: 'Locking plate: the order of steps', refs: ['aop3-3-2-2'], blocks: [
      quickFig('imp-pl-combi-hole', 'The combination hole of the LCP takes a conventional screw or a locking screw in the same hole, but not both at once.', PL('3.2.2-11', '193')),
      how(['Final reduction first'], ['Conventional or lag screw to bring the plate down'], ['Screw a threaded drill guide fully into the hole'], ['Drill, then measure'], ['Locking screw with the torque screwdriver']),
      facts(
        ['A locking screw is not a reduction tool. Once one locking screw is in a fragment, the plate and that fragment cannot be adjusted.', 'AO Principles ch. 3.2.2.'],
        ['Drill only after a threaded drill guide is screwed on to the chosen hole. Full seating prevents cross-threading of the locking screw.', 'AO Principles ch. 3.2.2.'],
        ['Screw length can be measured three ways: remove the guide and use the standard measuring device, use a special device through the guide, or measure directly from the drill shaft.', 'AO Principles ch. 3.2.2.'],
        ['Use the correct torque screwdriver to avoid overtightening.', 'AO Principles ch. 3.2.2.'],
        ['Once a locking screw is in a fragment, do not add conventional screws on that side. Rule of thumb: reduce and lag first, lock second.', 'AO Principles ch. 3.2.2.'],
        ['Variable-angle screws: aim for the nominal axis (0°) for the most stability; near the maximum angle the angular stability may be much reduced.', 'AO Principles ch. 3.2.2.']
      )
    ], more: [
      fig('imp-pl-locking-load', 'Load sharing. (a) Conventional screws toggle and concentrate load at one bone-screw interface. (b) Locking screws spread the load more evenly.', PL('3.2.2-12a–b', '193')),
      link('/topic/trauma-fixation-plates-guide', 'Plate types and the locked-plate idea')
    ] },
    { id: 'sizes', title: 'Drill, glide hole and tap by screw size', refs: ['aop3-3-2-2', 'synthes-screw-chart', 'aofoundation-screws-handout'], blocks: [
      table('Conventional screws: drill and tap sizes (mm)', ['Screw', 'Threaded-hole (pilot) drill', 'Glide-hole drill (lag)', 'Tap', 'Driver'], [
        ['2.7 cortex', '2.0', '2.7', '2.7', '2.5 hex'],
        ['3.5 cortex', '2.5', '3.5', '3.5', '2.5 hex'],
        ['4.0 cancellous', '2.9', 'none (thread both sides)', '4.0', 'hex'],
        ['4.5 cortex', '3.2', '4.5', '4.5', '3.5 hex'],
        ['6.5 cancellous', '3.2', 'none', '6.5', 'hex']
      ], 'Synthes screw reference chart (threaded-hole drill, glide-hole drill, tap). AO Foundation screws handout for the 4.5 mm screw: glide hole 4.5 mm, far-cortex pilot hole 3.2 mm. Driver column: source to confirm.'),
      facts(
        ['The glide hole is slightly wider than the screw thread and is drilled first, at 90 degrees to the fracture line. The pilot (thread) hole is drilled to the core diameter of the screw, through the drill guide in the glide hole. A tap cuts the thread; it is left out with self-tapping screws.', 'AO Principles ch. 3.2.1, Fig. 3.2.1-10.'],
        ['The near-cortex rule: the glide hole is the thread (outer) diameter, the pilot hole is the core diameter. So a 4.5 mm cortex screw: 4.5 mm glide, 3.2 mm pilot.', 'AO Foundation screws handout; AO Principles ch. 3.2.1.'],
        ['Cancellous screws: the pilot hole is the core diameter and, in dense bone, a tap is used; in soft metaphyseal bone tapping the near cortex only is enough.', 'AO Principles ch. 3.2.1 (tap for the near cortex); source to confirm for bone quality.']
      ),
      warn('These are the conventional AO/Synthes sizes from a reseller-hosted manufacturer chart. Other systems and all locking screws use their own drill and tap: check the chart of the plate system in the set before you drill.'),
      link('/topic/trauma-fixation-screws-guide', 'Screw types and function', 'Lag, position, cortex and cancellous')
    ] },
    { id: 'functions', title: 'Buttress, tension band and bridge: the rules', refs: ['aop3-3-2-2'], blocks: [
      quickFig('imp-pl-buttress-dcp', 'A DCP used as a buttress plate at the proximal tibia. The screw goes as proximal as possible in the hole, so the plate cannot slide.', PL('3.2.2-24a–b', '203')),
      table('Plate function: the rule from the chapter', ['Function', 'Rule', 'Source'], [
        ['Buttress', 'First screw eccentric, at the end of the hole nearest the apex, so the plate cannot glide. Combine with lag screws in a metaphyseal split or shear.', 'Section 4.2'],
        ['Tension band', 'Eccentrically loaded bone, plate on the tension (convex) side, plate strong enough, and the opposite cortex anatomically reduced to take compression.', 'Section 4.3'],
        ['Bridge', 'Fix only the two main fragments, leave the fracture zone alone. Plate longer than 3 times the fracture length if multifragmentary, 8 to 10 times if simple. Fewer screws, screw to plate hole ratio under 0.5, and 2 or 3 holes left empty over the fracture.', 'Section 4.4']
      ], 'Source: AO Principles 3e ch. 3.2.2, sections 4.2 to 4.4.'),
      link('/topic/trauma-fixation-plates-guide', 'The four jobs of a plate')
    ] },
    { id: 'choose', title: 'Which one, and when', refs: ['aop3-3-2-2'], blocks: [
      ifthen('Which step or instrument?', [
        ['Compress a simple fracture by the plate holes', 'Gold guide, arrow toward the fracture', 'AO Principles ch. 3.2.2, Fig. 6.'],
        ['Hold the plate without sliding (buttress)', 'Universal guide, screw at the far end of the hole', 'AO Principles ch. 3.2.2, section 4.2.'],
        ['Need more than 2 mm of compression, or femur or humeral shaft', 'Articulated tension device, plus a lag screw through the plate', 'AO Principles ch. 3.2.2, section 3.2.'],
        ['Transverse fracture, straight plate', 'Prebend the plate at the fracture', 'AO Principles ch. 3.2.2, Fig. 21.'],
        ['Oblique fracture with a loose spike', 'Put the spike in the axilla formed by plate and fragment', 'AO Principles ch. 3.2.2, Fig. 19.'],
        ['Plate must follow a curved or 3-D bone', 'Flexible template, then bend; reconstruction plate if needed', 'AO Principles ch. 3.2.2, sections 2.3 and 3.5.'],
        ['Poor bone quality', 'Lag screws first, then locking screws', 'AO Principles ch. 3.2.2, section 2.4.2.'],
        ['Multifragmentary fracture', 'Bridge plate: long plate, few screws, fracture left alone', 'AO Principles ch. 3.2.2, section 4.4.']
      ]),
      warn('Lag screws create force that no plate step can match. Use them whenever the fracture pattern allows (AO Principles ch. 3.2.2).'),
      link('/topic/trauma-fracture-instruments-guide', 'Plate benders, compression clamp, Muller device: the instrument pictures'),
      link('/topic/trauma-fixation-plates-guide', 'Plate concepts and choice')
    ] }
  ]
});

/* ------------------------------------------------------------------ External fixator parts and steps */
const XF = (f: string, page: string) => AOP3_FIG('chapter 3.3.3 (External fixator; Hoentzsch D)', f, page);

export const traumaExfixSteps = pack({
  id: 'trauma-exfix-steps-guide', title: 'External Fixator: Pins, Clamps, Frame and Pin Care', place: 'traumaImplants', updated: '2027-01-01',
  summary: 'The parts of a modular external fixator (Schanz screw, Steinmann pin, rod, clamp), how to put pins in safely, the modular reduction steps, what makes a frame stiffer, pin-track care, and when to convert to internal fixation.',
  aliases: ['external fixator', 'ex fix', 'exfix', 'Schanz screw', 'Schanz pin', 'Steinmann pin', 'pin clamp', 'tube to tube clamp', 'modular external fixator', 'modular reduction technique', 'unilateral frame', 'delta frame', 'A frame', 'spanning fixator', 'joint bridging', 'hybrid fixator', 'ring fixator', 'hinged fixator', 'pin track infection', 'pin site care', 'pin holiday', 'safe zone pins', 'frame stiffness', 'damage control fixator'],
  badges: ['AO Principles ch. 3.3.3'],
  basis: 'AO Principles of Fracture Management 3e, ch. 3.3.3 (External fixator; Hoentzsch D): elements, pin insertion, safe zones, frame construction, modular reduction, aftercare',
  tagline: 'Two pins per main fragment, spread wide, bar close to the bone, and pins outside the zone of injury and of the future incision. Drill first, insert by hand, and convert within 2 weeks if you are going to convert.',
  stats: [
    ['2 pins', 'At least, in each main fragment', 'info', 'AO Principles ch. 3.3.3: at least two pins in each main fragment through a safe zone.'],
    ['6 vs 5 mm', '6 mm pin doubles the bending stiffness of a 5 mm pin', 'op', 'AO Principles ch. 3.3.3, stiffness factors.'],
    ['Within 2 weeks', 'Convert to internal fixation early', 'warn', 'AO Principles ch. 3.3.3: a change within 2 weeks has a much lower complication rate than a later one; ideally within 10 days.'],
    ['10 days', 'Pin holiday, at least, if the pin sites are doubtful', 'warn', 'AO Principles ch. 3.3.3: a pin holiday of at least 10 days after sterile debridement before new internal fixation.']
  ],
  look: [
    'Is this damage control, a bridge over a joint, or the definitive fixation?',
    ['Where is the zone of injury and the zone of any later incision? Keep the pins out of both.', 'AO Principles ch. 3.3.3, pin positions.'],
    'Which safe zone is free of nerve, vessel and tendon at this level?'
  ],
  act: [
    ['Drill the cortex first and insert the pin by hand, to avoid heat.', 'AO Principles ch. 3.3.3, pin insertion.'],
    ['Put two pins in each main fragment, wide apart, then connect each pair to a bar and join the bars with tube-to-tube clamps.', 'AO Principles ch. 3.3.3, modular technique.'],
    ['Reduce while the tube clamps are open, check, then tighten them.', 'AO Principles ch. 3.3.3, Fig. 11.']
  ],
  flags: [
    ['Never put a pin into a joint or into the fracture haematoma.', 'AO Principles ch. 3.3.3, pin insertion.'],
    ['A pin that is persistently infected has usually lost its grip. Take it out and put a new one at another site.', 'AO Principles ch. 3.3.3, pin-track infection.']
  ],
  numbers: ['2 pins per fragment', 'Predrill, insert by hand', 'Convert within 2 weeks'],
  key: [
    ['Stiffness: pins closer to the fracture, pins wider apart in each fragment, bar closer to the bone, two bars instead of one, and thicker pins all make the frame stiffer. Too stiff can also delay healing.', 'AO Principles ch. 3.3.3, Fig. 1.'],
    ['Schanz screws are partly threaded and standard ones always need predrilling. Self-drilling, self-tapping ones are for metaphyseal bone. Steinmann pins are smooth transosseous pins with a trocar tip and need predrilling in cortical bone.', 'AO Principles ch. 3.3.3, section 4.1.'],
    ['A bilateral (transfixing) frame is now seldom used, and the A-frame is not for definitive fracture treatment.', 'AO Principles ch. 3.3.3, Fig. 1e and section 5.1.2.']
  ],
  glance: [
    cards('Frame types', ['PanelLeft', 'Unilateral', 'Most common for a fresh diaphyseal fracture', 'info'], ['Link', 'Spanning', 'Joint bridging, damage control', 'op'], ['CircleDashed', 'Ring or hybrid', 'Near a joint, lengthening, bone loss', 'info'], ['RotateCw', 'Hinged', 'Elbow, keeps motion', 'info']),
    sequence('Modular frame', 'Two pins in each main fragment', 'Clamp each pair to its own bar', 'Link the two bars with open tube clamps', 'Reduce in all planes and check', 'Tighten the clamps', 'Add a third bar if needed'),
    dodont(['Predrill and insert by hand', 'Pins outside the zone of injury and surgery', 'Convert within 2 weeks'], ['Put a pin in a joint or haematoma', 'Use high-speed drilling in thick cortex', 'Leave a loose pin in place'])
  ],
  mistakes: [
    ['Burning the bone with a fast drill in dense cortex', 'Heat causes a ring sequestrum, early pin loosening and infection.', 'Use sharp drill bits, predrill, go slowly and insert the pin by hand (AO Principles ch. 3.3.3).'],
    ['Placing pins where the definitive plate or nail will go', 'Pin sites colonise after 10 to 14 days and then sit in the surgical field.', 'Keep pins outside the zone of injury and the zone of surgery (AO Principles ch. 3.3.3).'],
    ['Converting to internal fixation late, through old pin sites', 'Complication rates are much higher after 2 weeks.', 'Convert early, clean the pin sites first (two-stage if needed) or use a pin holiday (AO Principles ch. 3.3.3).']
  ],
  from: 'AO Principles of Fracture Management 3e, ch. 3.3.3.',
  refs: ['aop3-3-3-3'],
  verify: [
    'Everything here is from AO Principles 3e ch. 3.3.3 (Hoentzsch). Rod and pin sizes in that chapter belong to the AO tube-rod system (large 11 mm rods with 4 to 6 mm Schanz screws, medium 8 mm with 3 to 6 mm, small 4 mm with 1.8 to 4 mm, mini 2 mm for fingers); other systems differ.',
    'Step-by-step pin insertion for every segment, frame build for the pelvis, and torque or tightening values are not given in this chapter and are not shown.',
    'Ring and hexapod systems are described there only briefly (“specialised textbooks”). The Taylor frame and Ilizarov basics are on the fixation nails-and-fixators page.',
    'The overview of what an external fixator is, and its damage-control use, is already on the nails and external fixators page; this page does not repeat it.'
  ],
  parts: [
    { id: 'parts', title: 'The parts: Schanz screw, rod, clamp', refs: ['aop3-3-3-3'], blocks: [
      quickFig('imp-xf-schanz', 'Schanz screws: (a) standard trocar tip, always predrilled; (b) self-drilling tip for metaphyseal bone.', XF('3.3.3-3a–b', '260')),
      facts(
        ['Schanz screws are partly threaded pins in several diameters and lengths. Standard ones have a trocar tip and always need predrilling. Self-drilling, self-tapping ones cut their own thread in one pass and are for metaphyseal bone.', 'AO Principles ch. 3.3.3, section 4.1.1.'],
        ['Hydroxyapatite-coated pins let bone grow up to the pin and reduce loosening. Use them when the fixator will be on for a long time.', 'AO Principles ch. 3.3.3.'],
        ['Steinmann pins are smooth transosseous pins with a trocar tip. They always need predrilling in cortical bone.', 'AO Principles ch. 3.3.3, section 4.1.2.']
      )
    ], more: [
      fig('imp-xf-clamps', 'Clamps: (a) self-holding clamp for a Schanz screw with a tube or rod; (b) combination clamp for two rods or tubes or screws; (c) universal multipin clamp; (d) closed tube-to-tube clamp.', XF('3.3.3-5a–d', '261')),
      facts(
        ['The newer clamps are open on one side and snap onto a rod. They can be moved along and around it without being tightened, which makes the modular reduction technique easy.', 'AO Principles ch. 3.3.3, section 4.1.4.'],
        ['Tube-rod systems come in four sizes: large 11 mm (Schanz 4 to 6 mm), medium 8 mm (3 to 6 mm), small 4 mm (1.8 to 4 mm) and mini 2 mm for fingers.', 'AO Principles ch. 3.3.3, section 4.1.3.']
      )
    ] },
    { id: 'pins', title: 'Putting the pins in', refs: ['aop3-3-3-3'], blocks: [
      quickFig('imp-xf-safe-tibia', 'Safe zones for pins in the tibia: the arrows show the range of angles that avoid nerves, vessels and tendons at each level.', XF('3.3.3-2b', '258')),
      how(['Know the cross-section anatomy at that level: nerves, vessels and tendons'], ['Keep out of joints, the fracture haematoma and degloved or contused skin'], ['Predrill the cortex with a sharp bit to avoid burning the bone'], ['Insert the pin by hand, to bicortical purchase but not far past the far cortex'], ['Choose a screw length that fits the frame you plan'], ['Release skin tension around each pin before you leave theatre']),
      facts(
        ['Thermal damage leads to a ring sequestrum, early loosening or infection. Sharper bits and slower insertion mean less heat.', 'AO Principles ch. 3.3.3, section 3.2.1.'],
        ['In metaphyseal bone heat is less of a problem; self-drilling screws are safer there because a predrilled hole is easy to miss. Avoid the joint capsule: pin-track infection can spread into a joint.', 'AO Principles ch. 3.3.3, section 3.2.2.'],
        ['Tibia: in a uniplanar frame you need not place pins at the anterior crest. Drilling the thick crest makes heat, and the bit can slip. Use the anteromedial safe zone. The most distal pin sites carry the highest infection rate.', 'AO Principles ch. 3.3.3, section 3.2.3.']
      )
    ], more: [
      fig('imp-xf-safe-femur', 'Safe zones for pins in the femur, with the cross-sections at two levels.', XF('3.3.3-2a', '257')),
      fig('imp-xf-child-physis', 'In a child the growth plate is about 4 mm thick. Insert Schanz screws by hand about 1 to 2 cm from it in the metaphysis, so the plate does not overheat. In the epiphysis, fine wires and Schanz screws can go in by hand without harming the plate.', AOP3_FIG('chapter 4.4 (Paediatric fractures; Slongo T, Hunter J)', '4.4-4', '393')),
      link('/topic/trauma-tibial-shaft-guide', 'Tibial shaft')
    ] },
    { id: 'frame', title: 'Build the frame: stiffness and types', refs: ['aop3-3-3-3'], blocks: [
      quickFig('imp-xf-stiffness', 'Constructions of a tubular fixator, from the least to the most stable: (a) single tube; (b) modular with three tubes; (c) double tube; (d) biplanar delta frame; (e) bilateral frame, now seldom used.', XF('3.3.3-1a–e', '255')),
      table('What makes a frame stiffer', ['Factor', 'Stiffer when'], [
        ['Pin distance from the fracture', 'Closer'],
        ['Distance between pins in one fragment', 'Further apart'],
        ['Distance of the bar from the bone', 'Closer'],
        ['Number of bars', 'Two bars are stiffer than one'],
        ['Configuration', 'Uniplanar, then A-frame, then biplanar'],
        ['Pin thickness', '6 mm pins give double the bending stiffness of 5 mm']
      ], 'Source: AO Principles 3e ch. 3.3.3, Fig. 1 and text.'),
      facts(
        ['Unstable external fixation delays healing. Too rigid a frame may also delay it.', 'AO Principles ch. 3.3.3.'],
        ['Mixing a lag screw with an external fixator is only rarely indicated; it is for temporary use, because it mixes elastic with stable fixation.', 'AO Principles ch. 3.3.3.']
      )
    ], more: [
      fig('imp-xf-hybrid', 'A hybrid fixator on a tibial plateau fracture: a tensioned fine-wire ring at the joint, Schanz screws in the shaft, with a V-frame.', XF('3.3.3-7', '261')),
      table('Frame types in the chapter', ['Type', 'Use'], [
        ['Unilateral', 'Most common for a fresh diaphyseal fracture. Tibia: anteromedial or medial. Femur: anterolateral or lateral.'],
        ['A-frame (bilateral)', 'A pin through both sides. Temporary fixation only, not definitive.'],
        ['Spanning (joint bridging)', 'Damage control, severe soft-tissue injury, complex articular fracture-dislocations. Pins outside the zone of injury and of later surgery.'],
        ['Hybrid', 'Fractures near a joint. Tensioned fine wires in a 3/4 ring, Schanz screws in the shaft. Mainly proximal and distal tibia.'],
        ['Ring (Ilizarov)', 'Lengthening, segment transport, complex deformity. For acute fractures the authors prefer simpler unilateral frames.'],
        ['Hinged', 'Keeps a dislocated joint reduced and allows some motion. Mainly the elbow; the axis wire must be placed precisely under the image intensifier.']
      ], 'Source: AO Principles 3e ch. 3.3.3, sections 4.3 to 5.1.4.')
    ] },
    { id: 'modular', title: 'Modular reduction technique, step by step', refs: ['aop3-3-3-3'], blocks: [
      quickFig('imp-xf-modular', 'The modular reduction technique on a tibia: (a) type B fracture; (b) two pins in each main fragment outside the zone of injury; (c) bars with universal clamps create two handles that help reduction; (d) after reduction the tube-to-tube clamps of the third tube are tightened.', XF('3.3.3-11a–d', '264')),
      how(['Two Schanz screws into each main fragment, the one nearest the fracture in a slightly different plane'], ['Connect the screws in one fragment firmly to a bar: a partial frame for each main fragment'], ['Join the two partial frames with tube-to-tube clamps, left open'], ['Reduce in all planes using the bars as handles, and check clinically and on the image'], ['Tighten the clamps: the frame is now stable']),
      facts(
        ['With single-pin clamps the position and direction of each Schanz screw is unrestricted, so you can choose the best anatomical site.', 'AO Principles ch. 3.3.3, section 5.2.1.'],
        ['The fixator can also be an indirect reduction tool for minimally invasive plating or nailing: lock it after reduction and leave it in for a short time as extra support if needed.', 'AO Principles ch. 3.3.3, section 2.2.6.'],
        ['For a tibial nail, Steinmann pins in the proximal tibia (behind the entry point) and the calcaneus joined by long tubes give distraction with length, alignment and rotation controlled.', 'AO Principles ch. 3.3.3, section 2.2.6.']
      ),
      link('/topic/trauma-fixation-nails-guide', 'What an external fixator is, and damage control')
    ] },
    { id: 'after', title: 'Pin care, dynamization and conversion', refs: ['aop3-3-3-3'], blocks: [
      facts(
        ['Pin-track care starts with correct insertion: predrill, insert by hand, release any soft-tissue tension around the pin.', 'AO Principles ch. 3.3.3, section 7.2.'],
        ['Infection and loosening fall with careful insertion (no heat, no haematoma) and with an alcoholic antiseptic and an occlusive pressure dressing on the pin sites. Hospitals need a clear protocol and nurses who teach patients to care for the pins.', 'AO Principles ch. 3.3.3, section 7.1.'],
        ['A pin with a persistent infection has usually lost its hold: you see a seam of bone resorption on the x-ray and it feels loose. Take it out and put a new one at another site.', 'AO Principles ch. 3.3.3, section 7.2.'],
        ['Partial then full weight bearing in the frame is the best dynamization. It is not necessary to build extra dynamization elements. Exceptions: bridging, emergencies, tensioning.', 'AO Principles ch. 3.3.3, section 7.3.']
      ),
      table('Converting to internal fixation', ['Rule', 'Detail'], [
        ['When', 'Early: within 2 weeks gives a much lower complication rate. Ideally within 10 days, once soft tissues allow.'],
        ['Pin sites', 'Must be clean. Pin sites older than 10 to 14 days are assumed colonised and need sterile debridement before new internal fixation near them. This can be a two-stage procedure.'],
        ['Pin holiday', 'If sterility is doubtful or a pin site was infected: at least 10 days without the fixator, sites cleaned and debrided, limb splinted, antibiotics, then surgery.'],
        ['Antibiotics', 'Cover the organism of any earlier pin-site infection.'],
        ['Follow-up', 'Close follow-up for the first 6 weeks.'],
        ['Keep the fixator?', 'If skin cover is poor and open reduction risks infection, the fixator can be the definitive treatment. Watch union; change the plan if it does not progress.']
      ], 'Source: AO Principles 3e ch. 3.3.3, section 8.'),
      link('/topic/trauma-open-fracture-guide', 'Open fracture')
    ] },
    { id: 'choose', title: 'Which one, and when', refs: ['aop3-3-3-3'], blocks: [
      ifthen('Which frame?', [
        ['Fresh diaphyseal fracture, need a simple stable frame', 'Unilateral frame: tibia anteromedial or medial, femur anterolateral or lateral', 'AO Principles ch. 3.3.3, section 5.1.1.'],
        ['Polytrauma or bad soft tissue, not ready for definitive fixation', 'Spanning (joint-bridging) frame, pins outside the injury zone and future surgery zone', 'AO Principles ch. 3.3.3, section 5.1.3.'],
        ['Need to reduce a fracture before plating or nailing', 'Modular frame as a reduction tool', 'AO Principles ch. 3.3.3, section 5.2.'],
        ['Fracture close to a joint, very short articular fragment', 'Hybrid fixator: tensioned wires in a ring, Schanz screws in the shaft', 'AO Principles ch. 3.3.3, section 4.3.'],
        ['Bone loss, shortening or deformity to correct', 'Ring fixator (or hexapod) for lengthening and transport', 'AO Principles ch. 3.3.3, section 4.4.'],
        ['Unstable elbow after repair', 'Hinged fixator, axis wire placed under the image intensifier', 'AO Principles ch. 3.3.3, section 6.5.'],
        ['Infected fracture or nonunion', 'External fixator: pins can go far from the infected focus', 'AO Principles ch. 3.3.3, section 6.2.']
      ]),
      link('/topic/trauma-fixation-nails-guide', 'Nails, external fixators and tension band wiring'),
      link('/topic/trauma-pins-wires-guide', 'Which pin or wire')
    ] }
  ]
});

/* ------------------------------------------------------------------ Nailing: length, entry, reduction aids, checks, locking */
const NL = (f: string, page: string) => AOP3_FIG('chapter 3.3.1 (Intramedullary nailing; Hessmann MH)', f, page);

export const traumaNailTechnique = pack({
  id: 'trauma-nail-technique-guide', title: 'Nailing Technique: Length, Entry, Reduction Aids, Rotation, Locking', place: 'traumaImplants', updated: '2027-01-01',
  summary: 'The instruments and checks of femoral and tibial nailing: measuring nail length and diameter, stab incision and entry point, reaming, Schanz screws and distractor as reduction aids, Poller screws, backstroke, and the length, axis and rotation checks before locking.',
  aliases: ['intramedullary nailing technique', 'nail length measurement', 'nail diameter', 'entry point', 'piriformis fossa', 'trochanteric entry', 'stab incision', 'suprapatellar nailing', 'retrograde femoral nail', 'reamer', 'reaming heat', 'Schanz screw reduction', 'distractor', 'femoral distractor', 'Poller screw', 'blocking screw', 'backstroke', 'distal locking first', 'lesser trochanter shape sign', 'cortical step sign', 'cable technique', 'malrotation check', 'interlocking screws', 'dynamization', 'exchange nailing'],
  badges: ['AO Principles ch. 3.3.1'],
  basis: 'AO Principles of Fracture Management 3e, ch. 3.3.1 (Intramedullary nailing; Hessmann MH): nail selection, insertion technique, reduction, alignment control, locking',
  tagline: 'A nail only gives what the entry point, the reduction and the checks allow. Measure with the image, open the bone in line with the canal, reduce with Schanz screws or a distractor, lock distally first, then check length, axis and rotation before proximal locking.',
  stats: [
    ['Ruler parallel', 'Nail length: ruler parallel to the bone, C-arm centred', 'op', 'AO Principles ch. 3.3.1, Fig. 1: a tilted ruler reads too long, an off-centre C-arm reads too short.'],
    ['3 to 5 cm', 'Femoral stab incision, about 10 cm above the trochanter tip', 'info', 'AO Principles ch. 3.3.1, section 4.2.2.'],
    ['2 or more', 'Distal locking screws', 'op', 'AO Principles ch. 3.3.1: at least two distal screws, because one allows toggling.'],
    ['Distal first', 'Lock distally first in type C and spiral fractures', 'info', 'AO Principles ch. 3.3.1, section 4.3.5.']
  ],
  look: [
    'Where is the fracture: diaphysis (simple reduction) or metaphysis (malalignment risk, plan Poller screws)?',
    ['Which entry point does this nail design need: piriformis or trochanteric fossa, tip of the greater trochanter, or lateral to it?', 'AO Principles ch. 3.3.1, Fig. 4.'],
    'Store the opposite lesser trochanter view before you start, so you can check rotation later.'
  ],
  act: [
    ['Look at the entry point on AP and lateral images before you open the bone.', 'AO Principles ch. 3.3.1, section 4.2.2.'],
    ['Reduce with Schanz screws, a distractor or Poller screws; then lock distally.', 'AO Principles ch. 3.3.1, section 4.3.'],
    ['Check length, axis and rotation before the proximal screws.', 'AO Principles ch. 3.3.1, section 4.3.5.']
  ],
  flags: [
    ['A poor entry point gives malalignment and can cause a fracture during insertion: too posterior loses reduction, too anterior bursts the proximal femur.', 'AO Principles ch. 3.3.1, section 4.2.2.'],
    ['Blunt reamers, small flutes and heavy force raise pressure and temperature in the canal.', 'AO Principles ch. 3.3.1, section 4.2.6.']
  ],
  numbers: ['Ruler parallel to the shaft', 'Two or more distal screws', 'Reamer: sharp, light force'],
  key: [
    ['Nail length can be measured on the image with a radiolucent ruler, or by marking landmarks on the skin. Femur: tip of the greater trochanter to the lateral knee joint space or the top of the patella. Tibia: medial and lateral knee joint spaces to the front of the ankle joint with the foot dorsiflexed.', 'AO Principles ch. 3.3.1, section 4.1.'],
    ['Nail diameter can be read with a special ruler. The reamer head can also be used as a probe for the canal diameter.', 'AO Principles ch. 3.3.1.'],
    ['Locking is strongly advised in reamed nailing and mandatory in unreamed nailing, because unreamed nails are thinner. Stable patterns can be dynamically locked: axial compression, no rotation.', 'AO Principles ch. 3.3.1, section 4.4.1.']
  ],
  glance: [
    cards('Reduction aids', ['Wrench', 'Schanz screws', 'Close to the fracture; monocortical in the proximal fragment', 'info'], ['MoveHorizontal', 'Distractor', 'For shortening in delayed nailing', 'op'], ['Target', 'Poller screw', 'Perpendicular to the direction the nail could drift', 'info'], ['Hand', 'Hands, forceps', 'Tibia: hands and pointed forceps first', 'info']),
    sequence('Nailing, in order', 'Measure length and diameter', 'Stab incision and entry point', 'Reduce', 'Ream and pass the nail', 'Lock distally', 'Check length, axis, rotation', 'Proximal locking'),
    dodont(['Check the entry point on two views', 'Lock distally first in C and spiral fractures', 'Check rotation against the stored good side'], ['Open the bone before you see the entry point', 'Accept a nail that sticks out because it was too long', 'Lock proximally before checking rotation'])
  ],
  mistakes: [
    ['Measuring nail length with a tilted ruler or an off-centre C-arm', 'A tilted ruler reads too long; an eccentric C-arm reads too short.', 'Centre the C-arm, keep the ruler parallel to the bone (AO Principles ch. 3.3.1, Fig. 1).'],
    ['Aiming the tibial opening at the crest', 'The tibia is triangular: the entry should be medial to the crest, slightly lateral from the midline in the AP view.', 'Follow the entry portal in Fig. 3 (AO Principles ch. 3.3.1).'],
    ['Nailing a metaphyseal fracture with nothing to stop the nail drifting', 'A wide canal and muscle pull let the nail move sideways along the interlocking screws.', 'Put a Poller screw before the nail goes in, perpendicular to the direction of drift (AO Principles ch. 3.3.1, Fig. 7).']
  ],
  from: 'AO Principles of Fracture Management 3e, ch. 3.3.1.',
  refs: ['aop3-3-3-1'],
  verify: [
    'Every step here is from AO Principles 3e ch. 3.3.1 (Hessmann). Instrument names in that chapter (cheese cutter, universal chuck with T-handle, large distractor) are generic; your set may call them otherwise.',
    'Reamer numbers are from the AO Foundation nailing handout and the AO Surgery Reference femur page (0.5 mm steps, final reamer 1 mm over the nail, start at 9 mm) and AO Principles (exchange nailing 0.5 to 1.5 mm). Proximal femoral nail reamers and other system sizes are per system chart. Nail-specific steps for the proximal femur are on the cephalomedullary nail steps page.',
    'The chapter recommends at least two distal screws and full locking in the distal tibia; it does not give a number of proximal screws for each fracture.',
    'The complete concept of nails (working length, rigidity) is on the nails and external fixators page; this page adds technique and checks only.'
  ],
  parts: [
    { id: 'measure', title: 'Measure the nail: length and diameter', refs: ['aop3-3-3-1'], blocks: [
      quickFig('imp-nl-length', 'Nail length with the image intensifier. (a) Correct: ruler parallel to the femur, C-arm centred. (b) Error: a tilted ruler measures too long. (c) Error: an off-centre C-arm measures too short.', NL('3.3.1-1a–c', '224')),
      facts(
        ['Centre the proximal and distal ends of the bone in the beam and put the ruler parallel to the shaft to limit projection error.', 'AO Principles ch. 3.3.1, section 4.1.'],
        ['Skin method: draw the landmarks on the skin with a sterile pen and measure. Femur: tip of the greater trochanter (palpated) to the lateral knee joint space or the top of the patella. Tibia: both knee joint spaces to the front of the ankle, foot dorsiflexed.', 'AO Principles ch. 3.3.1.'],
        ['Nail diameter: use the special ruler. The reamer head also works as a probe of the canal.', 'AO Principles ch. 3.3.1.']
      )
    ] },
    { id: 'entry', title: 'Stab incision and entry point', refs: ['aop3-3-3-1'], blocks: [
      quickFig('imp-nl-femur-entry', 'Entry points for different nails: red, piriformis or trochanteric fossa; blue, tip of the greater trochanter; green, lateral to the greater trochanter.', NL('3.3.1-4a–c', '226')),
      facts(
        ['Femur, antegrade: flex and adduct the hip to reach the trochanter. Make a 3 to 5 cm stab incision about 10 cm proximal to the tip, in line with the femoral curve. Do not put it too far back: abductor weakness has been recorded.', 'AO Principles ch. 3.3.1, section 4.2.2.'],
        ['Femur, retrograde: knee flexed about 30°. A guide wire is lined up on the canal midline on the image; the wire goes just medial to the patellar ligament. Lateral view: keep in front of the origin of the posterior cruciate, using the Blumensaat line.', 'AO Principles ch. 3.3.1, section 4.2.3.'],
        ['Tibia: 15 to 20 mm incision from the lower pole of the patella, through or just medial to the patellar tendon. A 4.0 mm guide wire on a T-handle chuck goes in the direction of the canal. Suprapatellar: nail in semi-extension, easier in proximal and segmental fractures.', 'AO Principles ch. 3.3.1, section 4.2.4.'],
        ['Use a soft protection sleeve when passing instruments through the knee joint.', 'AO Principles ch. 3.3.1, section 4.2.4.']
      )
    ], more: [
      fig('imp-nl-tibia-entry', 'Tibial nailing approach: the skin incision (1) in line with the nail path; the opening is medial to the anterior tibial crest (2), at the centre of the canal (3).', NL('3.3.1-3a–c', '225')),
      facts(['A multi-hole wire guide lets you put in a second guide wire in a corrected position. A sleeve protects the abductors from the 3.0 mm cannulated drill bit.', 'AO Principles ch. 3.3.1, section 4.2.2.']),
      link('/topic/trauma-cmn-steps-guide', 'Proximal femoral nail steps')
    ] },
    { id: 'reamer', title: 'Reamer and nail sizes: what is fixed and what is per system', refs: ['aop3-3-3-1', 'aop3-5-3', 'aop3-6-6', 'ao-sr-femur-antegrade', 'ao-imn-handout'], blocks: [
      table('Reaming: the numbers that are sourced', ['Point', 'Rule', 'Source'], [
        ['Step size', 'Ream in 0.5 mm increments with sharp, deep-fluted reamer heads: less heat and less pressure in the canal', 'AO Principles ch. 6.6.2 (femur, shaft)'],
        ['Start', 'Reaming usually begins with a 9 mm reamer; the guide wire must be centred so the reaming is not eccentric', 'AO Surgery Reference, femur antegrade nailing'],
        ['Final reamer', 'The last reamer head is 1 mm larger than the chosen nail diameter (example: a 10 mm nail, reamers up to 10.5 or 11 mm)', 'AO Foundation intramedullary nailing handout; AO Surgery Reference'],
        ['Stop rule', 'Stop at chatter from cancellous bone: the inner cortex has been reached. Tight fit before the planned size: use a smaller nail; re-ream another 0.5 mm rather than forcing the nail', 'AO Surgery Reference'],
        ['Nail diameter', 'Read the canal with the special ruler at the mid femur, the narrowest part; the reamer head also works as a probe of the canal', 'AO Principles ch. 3.3.1; AO Surgery Reference'],
        ['Exchange nailing (infected or non-union nail)', 'Ream to 0.5 to 1.5 mm larger than the nail that was removed, or until cortical contact', 'AO Principles ch. 5.3 (infection)'],
        ['DHS lag screw reamer', 'Triple reamer: 8 mm for the pilot and 12.6 mm for the screw shaft with a 12.5 mm screw, as in the hip set', 'Essential Orthopedics ch. 127; see the DHS page']
      ], 'AO Principles of Fracture Management 3e; Varshney, Essential Orthopedics 2016.'),
      facts(
        ['Rule for a primary reamed nail: go up in 0.5 mm steps to 1 mm over the nail diameter, and stop at cortical chatter if that comes first.', 'AO Foundation nailing handout; AO Surgery Reference.'],
        ['Narrow canals (9 mm or less at mid shaft) heat up more: go slowly, leave time between steps, use sharp reamers.', 'AO Surgery Reference.']
      ),
      warn('The 1 mm rule is the AO general teaching. Each nail system states its own over-ream, nail range and proximal reamer in its technique guide: check it for the nail you use.')
    ] },
    { id: 'reduce', title: 'Reduction aids: Schanz screws, distractor, Poller screws', refs: ['aop3-3-3-1'], blocks: [
      quickFig('imp-nl-schanz-reduce', 'Temporary Schanz screws as joysticks: monocortical in the proximal fragment, bicortical in the distal, each with a universal chuck and T-handle.', NL('3.3.1-5', '228')),
      facts(
        ['Femoral fractures are harder to reduce than tibial: thicker soft tissue, stronger deforming muscles, hidden entry point, and an iliotibial tract that shortens the leg if it is adducted.', 'AO Principles ch. 3.3.1, section 4.3.1.'],
        ['Tibia: hands are the gentlest tool. Pointed reduction forceps can be used percutaneously.', 'AO Principles ch. 3.3.1, section 4.3.2.'],
        ['Schanz screws: as close to the fracture as possible; monocortical in the proximal fragment so they do not block the nail; use a universal chuck with T-handle.', 'AO Principles ch. 3.3.1, section 4.3.3.'],
        ['Delayed nailing with shortening: a large distractor, or a tube-to-tube fixator with a distraction tool. A single Schanz screw bends and rotates under strain.', 'AO Principles ch. 3.3.1, section 4.3.3.']
      )
    ], more: [
      fig('imp-nl-distractor', 'The large distractor. (a) The AP Schanz screw just above the lesser trochanter, medial to the canal. (b) Both screws lateral: the distractor must come off before the nail is fully in.', NL('3.3.1-6a–b', '229')),
      fig('imp-nl-poller', 'Poller (blocking) screws: placed perpendicular to the direction the nail could drift, they prevent malalignment and add stiffness.', NL('3.3.1-7a–d', '230')),
      fig('imp-nl-poller-revision', 'A Poller screw used to block an old nail path in a malunited tibia, so the new nail takes the new path.', NL('3.3.1-8a–d', '231')),
      facts(
        ['Poller screws narrow the metaphyseal canal, push the nail to the centre and add stiffness. Place the screw perpendicular to the direction in which the nail could displace.', 'AO Principles ch. 3.3.1, section 4.3.3.'],
        ['Use them in oblique metaphyseal fractures (shear becomes compression) and in revisions where the new nail would slip into the old path.', 'AO Principles ch. 3.3.1.']
      ),
      link('/topic/trauma-fixation-nails-guide', 'Blocking screws: the concept')
    ] },
    { id: 'lock', title: 'Lock, then check length, axis and rotation', refs: ['aop3-3-3-1'], blocks: [
      quickFig('imp-nl-backstroke', 'Backstroke technique. (a, b) Nail insertion distracts the fracture. (c) Lock distally first. (d) Gentle backstrokes under the image until the fragments meet. (e) Then proximal locking.', NL('3.3.1-9a–e', '232')),
      how(['Lock the distal end first (type C, spiral A1 and distal metaphyseal fractures)'], ['Backstroke with the sliding hammer to close any distraction, under the image'], ['Check length against the opposite side (femoral head to lateral condyle, clip marked)'], ['Check the coronal axis with the cable technique'], ['Check rotation with the lesser trochanter shape sign against the stored good side'], ['Lock proximally, static or dynamic as the pattern needs']),
      facts(
        ['Lock at least two screws distally, because a single screw toggles and the nail can drift into malalignment. Fatigue strength rises with screw diameter and number, and distal screws are the weakest part of the construct.', 'AO Principles ch. 3.3.1, section 4.4.1.'],
        ['Dynamize by removing static screws from a round hole while a screw in an oval hole holds alignment and rotation. In the femur this is rarely advised except in transverse fractures.', 'AO Principles ch. 3.3.1, section 4.4.2.']
      )
    ], more: [
      fig('imp-nl-length-check', 'Control of length after distal locking with the sliding hammer and insertion instruments in place.', NL('3.3.1-10', '233')),
      fig('imp-nl-cable', 'Cable technique for coronal alignment: mark the centre of the femoral head and of the ankle, span a cable between them, and on the knee image it should pass slightly medial to the joint centre.', NL('3.3.1-11', '234')),
      fig('imp-nl-lesser-troch', 'Lesser trochanter shape sign. Store the good side (a), rotate the proximal fragment until it matches (b). External malrotation makes the trochanter smaller (c); internal malrotation makes it larger (d).', NL('3.3.1-12a–d', '235')),
      fig('imp-nl-malrotation', 'Cortical step sign (a) and diameter difference sign (b). Less reliable than the lesser trochanter sign.', NL('3.3.1-13a–b', '236')),
      facts(
        ['Rotation: check after temporary locking with the insertion handle removed. Tibia: knee flexed, foot dorsiflexed, and compare the range of foot rotation as well as foot position. Drape both limbs.', 'AO Principles ch. 3.3.1, section 4.3.5.'],
        ['Preoperatively establish rotation of the intact limb with hip and knee flexed to 90°.', 'AO Principles ch. 3.3.1.']
      )
    ] },
    { id: 'choose', title: 'Which one, and when', refs: ['aop3-3-3-1'], blocks: [
      ifthen('Which tool or step?', [
        ['Fresh tibial fracture, simple pattern', 'Hands and pointed forceps, manual reduction during nail passage', 'AO Principles ch. 3.3.1, section 4.3.2.'],
        ['Femoral fracture, hard to hold length', 'Temporary Schanz screws with T-handle chucks', 'AO Principles ch. 3.3.1, section 4.3.3.'],
        ['Delayed nailing with shortening', 'Large distractor or a tube-to-tube fixator with a distraction tool', 'AO Principles ch. 3.3.1, section 4.3.3.'],
        ['Metaphyseal fracture, wide canal', 'Poller screws before nail insertion', 'AO Principles ch. 3.3.1, Fig. 7.'],
        ['Malunion, new nail follows the old path', 'Poller screw to block the old path', 'AO Principles ch. 3.3.1, Fig. 8.'],
        ['Nail opens the fracture gap on insertion', 'Lock distally, then backstroke', 'AO Principles ch. 3.3.1, Fig. 9.'],
        ['Need to check rotation of a femur', 'Lesser trochanter shape sign against the stored good side', 'AO Principles ch. 3.3.1, Fig. 12.'],
        ['Need to check the coronal axis', 'Cable from femoral head centre to ankle centre', 'AO Principles ch. 3.3.1, Fig. 11.']
      ]),
      link('/topic/trauma-fixation-nails-guide', 'Nail concepts: rigidity, working length, reaming'),
      link('/topic/trauma-fracture-instruments-guide', 'Mallet, impactor, guide wire handle')
    ] }
  ]
});

/* ------------------------------------------------------------------ MIPO */
const MI = (f: string, page: string) => AOP3_FIG('chapter 3.1.3 (Minimally invasive osteosynthesis; Babst R)', f, page);

export const traumaMipoGuide = pack({
  id: 'trauma-mipo-guide', title: 'Minimally Invasive Plating (MIPO): Plan, Reduce, Plate, Check', place: 'traumaImplants', updated: '2027-01-01',
  summary: 'Plating through small incisions: when MIPO is the right tool, the planning checklist, danger zones, indirect reduction tools (traction table, distractor, Schanz screws, collinear forceps, cerclage passer), plate length and contouring, rotation checks, and the back-up plan.',
  aliases: ['MIPO', 'minimally invasive plate osteosynthesis', 'MIO', 'minimally invasive osteosynthesis', 'submuscular plating', 'bridge plate MIPO', 'percutaneous plating', 'indirect reduction', 'collinear forceps', 'cerclage wire passer', 'MIO wire passer', 'epiperiosteal tunnel', 'biological osteosynthesis', 'plate length three times fracture', 'rotational malalignment MIPO', 'danger zones plate', 'axillary nerve 5 to 7 cm', 'saphenous nerve medial malleolus', 'implant removal locking screw'],
  badges: ['AO Principles ch. 3.1.3'],
  basis: 'AO Principles of Fracture Management 3e, ch. 3.1.3 (Minimally invasive osteosynthesis; Babst R): definition, indications, planning, reduction, plate choice, aftercare',
  tagline: 'MIPO is not the smallest scar; it is a plate slid under the muscle, fixed away from the fracture, after an indirect reduction that you check on the C-arm for length, axis and rotation. Have a back-up plan to open up.',
  stats: [
    ['3 times', 'Plate at least three times the fracture length', 'op', 'AO Principles ch. 3.1.3: as a rule the plate length should be three times the fracture length.'],
    ['10 to 14 holes', 'Tibia and humerus: plate length', 'info', 'AO Principles ch. 3.1.3: conventional plates long, 10 to 14 holes in the tibia and humerus, 16 to 24 in the femur.'],
    ['Up to 25%', 'Rotational malalignment reported after MIPO', 'warn', 'AO Principles ch. 3.1.3: the literature shows rotational malalignment in as many as 25% of cases.'],
    ['1 to 2 years', 'Earliest reasonable implant removal', 'info', 'AO Principles ch. 3.1.3: removal may be considered after 1 to 2 years in young patients, the lower limb, or if the implant irritates.']
  ],
  look: [
    'Is this a metaphyseal or multifragmentary fracture, or a case where soft tissue, canal, or an implant in the canal rules out a nail?',
    ['Relative stability (long bridge plate) for multifragmentary fractures, or absolute stability (lag screw plus protection plate) for a simple type A fracture?', 'AO Principles ch. 3.1.3, section 4.4.'],
    'Where are the danger zones at this level, and can you draw both legs free for a length, axis and rotation template?'
  ],
  act: [
    ['Plan position, C-arm, instruments, reduction tactic, plate contour and the back-up plan before you start.', 'AO Principles ch. 3.1.3, section 4.1.'],
    ['Reduce indirectly, make a stable operative field with traction, and slide the plate under the muscle.', 'AO Principles ch. 3.1.3, section 4.3.'],
    ['Check length, alignment and rotation on the C-arm before the final fixation.', 'AO Principles ch. 3.1.3, section 4.6.']
  ],
  flags: [
    ['Rotational malalignment is the typical hidden error of MIPO: check it against the other leg.', 'AO Principles ch. 3.1.3, section 4.4.'],
    ['Without imaging MIPO is not feasible. Keep your hands out of the beam with traction tools.', 'AO Principles ch. 3.1.3, section 4.6.']
  ],
  numbers: ['Plate over 3 times fracture length', 'Tibia and humerus 10 to 14 holes', 'Femur 16 to 24 holes'],
  key: [
    ['Minimally invasive osteosynthesis (MIO) is internal fixation through small incisions, using indirect reduction and an implant put in away from the fracture zone. It includes external fixators, nails, percutaneous K-wires and screws, and MIPO.', 'AO Principles ch. 3.1.3, section 2.'],
    ['The aim is biological: avoid devascularising fragments. It is not to make the smallest scar. Extend the wound by a few millimetres rather than stretch the skin.', 'AO Principles ch. 3.1.3, section 4.3.'],
    ['A locking plate does not need exact contouring, because the angular stability keeps the reduction. A conventional plate does: the first screw pulls the bone to the plate and can lose reduction.', 'AO Principles ch. 3.1.3, section 4.5, Fig. 3.'],
    ['MIPO is too dangerous for general use in the distal humerus and the forearm, because of the close nerves and vessels.', 'AO Principles ch. 3.1.3, section 5.']
  ],
  glance: [
    cards('When MIPO', ['Layers', 'Metaphysis', 'Fractures with joint extension or a wide canal', 'info'], ['Bandage', 'Soft tissue', 'When an open approach is unsafe', 'op'], ['Ban', 'Nail not possible', 'Implant or deformity in the canal, open growth plates', 'info'], ['HeartPulse', 'Polytrauma', 'Avoid the reaming insult', 'warn']),
    sequence('MIPO in order', 'Plan and position, both legs free', 'Stable operative field: traction, distractor or fixator', 'Indirect reduction, check on C-arm', 'Slide the plate under the muscle, fix it to one main fragment', 'Check length, axis, rotation', 'Fix the other main fragment, then the remaining screws'),
    dodont(['Check rotation against the good leg', 'Use a plate over three times the fracture length', 'Have a plan to open up'], ['Stretch skin over a small incision', 'Bend the plate at a locking hole', 'Expose the fracture unless the back-up plan needs it'])
  ],
  mistakes: [
    ['Accepting a reduction on the AP view only', 'Rotation is the most common hidden error: up to 25% in the literature.', 'Drape both legs free and compare length, axis and rotation with the good side (AO Principles ch. 3.1.3, section 4).'],
    ['A short plate for a long fracture zone', 'Strain concentrates over a short span and the plate fatigues.', 'Use a plate at least three times the fracture length, running from one metaphysis to the other (AO Principles ch. 3.1.3, section 4.5).'],
    ['Placing the plate off centre on the shaft', 'The screw goes tangentially through the bone and loses fixation.', 'Centre the plate on the shaft (AO Principles ch. 3.1.3, Fig. 16).']
  ],
  from: 'AO Principles of Fracture Management 3e, ch. 3.1.3.',
  refs: ['aop3-3-1-3'],
  verify: [
    'Everything here is from AO Principles 3e ch. 3.1.3 (Babst). The chapter gives the principles; segment-by-segment technique (incisions, tunnels, plate type) is in that chapter and in the approach pages, and is not repeated here.',
    'The plate lengths (10 to 14 holes in tibia and humerus, 16 to 24 in femur) are for conventional plates as stated in the chapter; locking plates of other systems differ.',
    'The chapter gives no percentage of success for MIPO compared with open plating, and none is shown.',
    'The tibial MIPO incisions and tunnel are on the tibial approaches page: this page links there.'
  ],
  parts: [
    { id: 'plan', title: 'When, and how to plan', refs: ['aop3-3-1-3'], blocks: [
      table('MIPO is used when', ['Situation', 'Why'], [
        ['Metaphyseal fracture', 'Biological advantage over open reduction'],
        ['Soft tissue does not allow an open procedure', 'Protects the envelope'],
        ['Pattern unsuitable for a nail', 'Intra-articular extension, or a narrow or deformed canal'],
        ['Something blocks the canal', 'A prosthesis or a femoral nail'],
        ['Open growth plates', 'A nail would cross the physis'],
        ['General condition (polytrauma, lung contusion)', 'Avoids the extra insult of reaming']
      ], 'Source: AO Principles 3e ch. 3.1.3, section 3.'),
      facts(
        ['Plan: position of the patient and staff, instruments and implants, C-arm position and a radiolucent table, draping, the biomechanical concept, approach, sequence, how to reduce, fixation steps, closure and aftercare.', 'AO Principles ch. 3.1.3, section 4.1.'],
        ['Drape both legs free so the healthy leg is a template for length, alignment and rotation.', 'AO Principles ch. 3.1.3, section 4.'],
        ['Decide early: bridge plate (relative stability) or lag screw and protection plate (absolute stability), and how the reduction will be held.', 'AO Principles ch. 3.1.3, section 4.1.']
      )
    ], more: [
      table('Danger zones named in the chapter', ['Segment', 'Structure at risk'], [
        ['Proximal humerus', 'Axillary nerve 5 to 7 cm below the acromion tip, from behind to in front'],
        ['Humeral shaft', 'Radial nerve (back, then front lateral, between brachialis and brachioradialis); musculocutaneous nerve under the biceps'],
        ['Femoral shaft', 'Superficial femoral artery in the adductor canal, at the junction of the middle and distal third, close to the medial and posterior femur'],
        ['Distal tibial shaft', 'Anterior tibial artery and deep peroneal nerve, crossing the distal third from back to front'],
        ['Medial malleolus', 'Saphenous nerve and vein']
      ], 'Source: AO Principles 3e ch. 3.1.3, section 4.2.'),
      link('/topic/trauma-approach-tibia-guide', 'Tibial approaches, including the MIPO tunnel')
    ] },
    { id: 'reduce', title: 'Reduce without touching the fracture', refs: ['aop3-3-1-3'], blocks: [
      quickFig('imp-mi-collinear', 'Collinear reduction forceps with different tips (a): for shaft, pelvic and proximal femur, and articular fractures. They go through a short skin incision (b) and hold a reduction against the plate (c, d).', MI('3.1.3-1a–d', '151')),
      facts(
        ['Closed indirect reduction is the main idea. Use the soft-tissue envelope and traction along the limb axis. Complete muscle relaxation may be needed.', 'AO Principles ch. 3.1.3, section 4.3.'],
        ['A stable operative field: traction table, one or two large femoral distractors, or an external fixator. The plate itself, fixed first to one fragment, can help align the fracture.', 'AO Principles ch. 3.1.3.'],
        ['Fine-tune with bumps or radiolucent triangles, Schanz screws, percutaneous ball-spike pushers, manipulators, collinear forceps or an intramedullary rod.', 'AO Principles ch. 3.1.3.']
      )
    ], more: [
      fig('imp-mi-wirepasser', 'The MIO cerclage set: a tunnelling device (a), a passer that closes around the bone (b, c, d to f), a wire cutter (g) and a trocar (h).', AOP3_FIG('chapter 3.1.1 (Surgical reduction; Pesantez R)', '3.1.1-17a–h', '131')),
      fig('imp-mi-limited-open', 'A 16-year-old with a simple tibial fracture: a joystick did not give an anatomical reduction, so a limited open approach was used before the plate was slid in (a); bridging plate (b); healed at one year (c).', MI('3.1.3-2a–c', '152')),
      facts(
        ['Cerclage is a simple centripetal reduction tool for simple spiral or oblique fractures and for fragments around a prosthesis. The periosteal blood supply must not be stripped at the fracture; the MIO wire passer goes around the bone without damaging soft tissue.', 'AO Principles ch. 3.1.3, section 4.3.'],
        ['Displaced articular fractures and simple metaphyseal or diaphyseal fractures need anatomical reduction and lag screws. Use a limited open approach if closed reduction cannot give it.', 'AO Principles ch. 3.1.3.']
      )
    ] },
    { id: 'plate', title: 'Plate: length, contour, position', refs: ['aop3-3-1-3'], blocks: [
      quickFig('imp-mi-lcp-contour', 'Conventional screws pull the bone to the plate (a): reduction is lost if the plate is not contoured exactly. Locking screws keep the reduction even if the plate is not exactly contoured (b).', MI('3.1.3-3a–b', '153')),
      facts(
        ['For most MIPO, relative stability is the principle: a long plate bridging a multifragmentary fracture from one metaphysis to the other. For simple type A fractures use a lag screw and protection plate.', 'AO Principles ch. 3.1.3, section 4.4.'],
        ['Conventional plates: 10 to 14 holes in the tibia and humerus, 16 to 24 in the femur; as a rule three times the fracture length.', 'AO Principles ch. 3.1.3, section 4.5.'],
        ['Precontour a conventional plate on a plastic bone model and send it for sterilisation. Straight LCPs need only minimal contouring, so the plate does not stick out under the skin. Do not bend in a threaded hole.', 'AO Principles ch. 3.1.3, section 4.5.'],
        ['Subcutaneous plates must be contoured and placed to avoid pressure necrosis of the wound (a problem with tibial plates at the medial malleolus).', 'AO Principles ch. 3.1.3, section 4.3.']
      )
    ], more: [
      fig('imp-mi-screw-density', 'Centre the plate on the shaft. A plate off centre sends the screw tangentially through the bone, which loses fixation.', MI('3.1.3-16a–b', '171'))
    ] },
    { id: 'after', title: 'Imaging, back-up plan, aftercare, removal', refs: ['aop3-3-1-3'], blocks: [
      facts(
        ['Use the image intensifier for AP and lateral checks of the reduction, with a stable field so you can take pictures without your hands in the beam.', 'AO Principles ch. 3.1.3, section 4.6.'],
        ['Back-up plan: a small opening at the fracture to place an instrument; or expose the fracture as for conventional plating; or get help.', 'AO Principles ch. 3.1.3, section 4.7.'],
        ['Aftercare is as for other fixation. Elevate and splint; an ankle and foot U-slab prevents contracture. Mobilise joints early, especially after articular fractures. Limit weight bearing by bone quality and fixation stability. Antibiotic and thromboembolic prophylaxis.', 'AO Principles ch. 3.1.3, section 4.8.'],
        ['Removal: consider after 1 to 2 years if the patient is young, in the lower limb, or the plate irritates. Keep extraction screws and special drill bits for jammed locking screw heads. Advise against contact sports and heavy work for 2 to 4 months after removal. Warn that a broken screw may be left in.', 'AO Principles ch. 3.1.3, section 6 and 7.']
      ),
      link('/topic/trauma-plating-steps-guide', 'Plate steps and drill guides'),
      link('/topic/trauma-fixation-plates-guide', 'Bridge plate concept')
    ] },
    { id: 'choose', title: 'Which one, and when', refs: ['aop3-3-1-3'], blocks: [
      ifthen('MIPO, nail or open plating?', [
        ['Metaphyseal fracture with a wide canal or joint extension', 'MIPO (or nail with blocking screws if the canal fits)', 'AO Principles ch. 3.1.3, section 3.'],
        ['Canal blocked by a prosthesis or nail', 'MIPO', 'AO Principles ch. 3.1.3, section 3.'],
        ['Multifragmentary fracture, soft tissue in poor condition', 'Bridge plate by MIPO, relative stability', 'AO Principles ch. 3.1.3, section 4.4.'],
        ['Simple type A fracture', 'Lag screw through a small incision plus protection plate, absolute stability', 'AO Principles ch. 3.1.3, section 4.4.'],
        ['Closed reduction does not work', 'Limited open reduction, then plate', 'AO Principles ch. 3.1.3, section 4.3.'],
        ['Distal humerus, forearm', 'Not MIPO: nerves and vessels too close', 'AO Principles ch. 3.1.3, section 5.'],
        ['Locking plate, plate shape not exact', 'Acceptable: angular stability keeps the reduction', 'AO Principles ch. 3.1.3, Fig. 3.']
      ]),
      link('/topic/trauma-nail-technique-guide', 'Nailing technique and checks'),
      link('/topic/trauma-exfix-steps-guide', 'External fixator as a reduction frame')
    ] }
  ]
});
