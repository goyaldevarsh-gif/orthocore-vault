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
    'Screw lengths, drill sizes and tap sizes for each plate are not given in this chapter and are not shown here.',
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
      link('/topic/trauma-tibia-guide', 'Tibia')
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
