import { EO_FIG, MCRAE_FIG, RG10_CH } from '../courtesy';
import { cards, dodont, facts, fig, ifthen, link, pack, quickFig, sequence, table, warn } from './kit';

const S = (f: string, page: string) => MCRAE_FIG(5, 'Operative management of fractures', f, page);
const T = (what: string, page: string) => `Courtesy: White TO, Mackenzie SP. McRae’s Orthopaedic Trauma and Emergency Fracture Management, 4th ed. (Elsevier, 2024), chapter 5 (Operative management of fractures), ${what}, p. ${page}.`;

export const traumaFixStability = pack({
  id: 'trauma-fixation-stability-guide', title: 'Fixation Principles: Stability, Reduction, Choosing the Implant', place: 'traumaFixStability', updated: '2026-12-24',
  summary: 'How to fix a fracture: reduce (open or closed), hold (absolute or relative stability, moment arm, comminution, fracture gap and strain) and move; which implant for which fracture',
  aliases: ['absolute stability', 'relative stability', 'primary bone healing', 'secondary bone healing', 'callus', 'moment arm', 'load sharing', 'load bearing', 'Perren strain', 'fracture gap', 'open reduction', 'closed reduction', 'scale of stability', 'which implant', 'plate or nail', 'construct stability', 'micromotion'],
  badges: ['Rockwood ch. 12', 'McRae ch. 5'],
  basis: 'McRae 4e ch. 5 (Operative management of fractures): reduce, hold (construct stability, implant choice). Cross-checked against Rockwood and Green 10e ch. 12 (see the Rockwood section)',
  tagline: 'Reduce, hold, move. Joint surfaces need an exact reduction and absolute stability. Shafts need length, rotation and alignment and relative stability.',
  stats: [
    ['2 kinds', 'Absolute stability (no callus) and relative stability (callus)', 'info', 'McRae ch. 5, Key points.'],
    ['10%', 'Strain above which a fracture gap forms fibrous tissue and fails to unite', 'warn', 'McRae ch. 5, fracture gaps (Perren).'],
    ['2%', 'Strain below which bone forms directly (primary healing)', 'op', 'McRae ch. 5, fracture gaps (Perren).'],
    ['8 steps', 'Scale of stability: lag screw, compression plate, tension band, bridge plate, nail, ex-fix, cast, splint', 'info', 'McRae ch. 5, Fig. 5.1.']
  ],
  look: [
    ['Joint surface displaced? It needs an anatomical (usually open) reduction.', 'McRae ch. 5, reduce.'],
    ['Shaft fracture? Aim for length, rotation and alignment; a closed reduction is enough.', 'McRae ch. 5, reduce.'],
    'Comminuted or simple? Is the opposite cortex intact?'
  ],
  act: [
    ['Joint fracture: open reduction, compression with screws or plate, or a tension band. Absolute stability.', 'McRae ch. 5, absolute stability.'],
    ['Shaft: nail, bridge plate or fixator. Relative stability, callus healing.', 'McRae ch. 5, relative stability.'],
    ['Put the device near the mechanical axis (nail, ring) or on the tension side with an intact opposite cortex.', 'McRae ch. 5, moment arm.']
  ],
  flags: [
    ['A plate with a small gap and no compression gets 100% strain and risks non-union and implant failure.', 'McRae ch. 5, Fig. 5.4.'],
    ['Locked screws on both sides of a gap can make the construct too rigid, with delayed or non-union.', 'McRae ch. 5, locked plating.']
  ],
  numbers: ['Strain under 2%: bone', '2 to 10%: cartilage', 'Over 10%: fibrous tissue'],
  key: [
    ['Absolute stability means primary bone healing without callus; relative stability means secondary healing with callus.', 'McRae ch. 5, key points.'],
    ['Compression is the key to absolute stability: it locks the fragments and stimulates bone.', 'McRae ch. 5, absolute stability.'],
    ['A comminuted fracture spreads the strain over many small gaps, so it tolerates relative stability better than a simple fracture.', 'McRae ch. 5, fracture comminution and gaps.']
  ],
  glance: [
    cards('Two ways to heal', ['Absolute', 'Compressed and rigid; no motion', 'Primary healing, no callus', 'info'], ['Relative', 'Small controlled motion', 'Secondary healing with callus', 'info'], ['Wrong match', 'Rigid fix of a small gap, or loose fix of a joint', 'Non-union, failure, malreduction', 'warn']),
    sequence('Reduce, hold, move', 'Reduce: open or closed', 'Hold: pick the stability', 'Move: early and safe', 'Review union'),
    dodont(['Use compression for joint surfaces', 'Use nails, bridge plates or fixators for comminuted shafts', 'Place the device near the axis'], ['Fix a small simple gap with a bridging plate and no compression', 'Use rigid locked screws on both sides of a gap', 'Put a plate on the tension side if the opposite cortex is missing'])
  ],
  mistakes: [
    ['Bridging a simple fracture without compression', 'A small gap gets 100% strain and the bone does not unite.', 'Compress a simple pattern or use the right mechanics (McRae ch. 5, Fig. 5.4).'],
    ['Plating the compression side when the opposite cortex is missing', 'The long moment arm collapses the construct.', 'Restore the cortex or use a device near the axis (McRae ch. 5, moment arm).'],
    ['Fixing a joint surface by closed means', 'Ligamentotaxis does not reduce die-punch fragments.', 'Open reduction and compression (McRae ch. 5, reduce).']
  ],
  from: 'McRae 4e ch. 5.',
  refs: ['rg10-ch12', 'mcrae4-c5'],
  verify: ['ATLS is not among our sources.', 'McRae gives no fracture gap size in millimetres and no fixed rule for choosing between a nail and a plate; the choice table below only restates its text.', 'Rockwood and Green 10e ch. 12 was read for the key facts in the Rockwood section; where it differs from McRae both numbers are shown. Not every sentence of the chapter was compared.'],
  parts: [
    { id: 'reduce', title: 'Reduce: open or closed', refs: ['mcrae4-c5'], blocks: [
      facts(
        ['Surgery is considered when the fracture cannot be reduced, the reduction cannot be held, or early movement gives a big functional gain.', 'McRae ch. 5, introduction.'],
        ['Open reduction: direct view and bone clamps. Needed for an anatomical reduction, e.g. a displaced intra-articular fracture. It is followed by fixation with compression (screws, plates, tension band).', 'McRae ch. 5, fracture reduction.'],
        ['Closed reduction: traction and manipulation, checked on X-ray. Used when the aim is length, rotation and alignment, as in most long bone fractures. It avoids stripping soft tissue and devascularising fragments.', 'McRae ch. 5, fracture reduction.'],
        ['Periarticular injuries: traction works through ligamentotaxis. It is rarely perfect and cannot reduce die-punch fragments with no ligament attached.', 'McRae ch. 5, fracture reduction.']
      )
    ] },
    { id: 'hold', title: 'Hold: absolute and relative stability', refs: ['mcrae4-c5'], blocks: [
      quickFig('tr-fx-stability', 'The scale of stability, from lag screw (most) to splintage (least).', S('5.1', '84')),
      facts(
        ['Absolute stability: fragments compressed and held rigidly, no movement at the fracture under load. Used after open anatomical reduction of joint fractures. Primary bone healing, no callus.', 'McRae ch. 5, absolute stability.'],
        ['Compression brings fragments into contact so the interstices lock mechanically, and stimulates bone biologically (Wolff law). Tools: lag screw, compression plate, tension band wire.', 'McRae ch. 5, absolute stability.'],
        ['Relative stability: a small controlled motion (micromotion) heals with callus. Tools: intramedullary nail, external fixator, bridge plate, cast.', 'McRae ch. 5, relative stability.']
      ),
      link('/topic/trauma-fixation-screws-guide', 'Screws and lag screw steps'),
      link('/topic/trauma-fixation-plates-guide', 'Plates'),
      link('/topic/trauma-fixation-nails-guide', 'Nails, fixators and tension band')
    ] },
    { id: 'factors', title: 'What makes a construct stable', refs: ['mcrae4-c5'], blocks: [
      quickFig('tr-fx-moment', 'Moment arm: A, nail on the axis (none); B, plate; C, external fixator (longest).', S('5.2', '84')),
      quickFig('tr-fx-comminution', 'Fracture comminution: A-type simple (load-sharing) to C-type (load-bearing).', S('5.3', '85')),
      quickFig('tr-fx-gaps', 'Fracture gaps and strain (Perren): small gaps, large gaps, comminution and bridging.', S('5.4', '86')),
      facts(
        ['Moment arm: distance between the device and the mechanical axis of the bone. A nail or a ring on the axis has none. A plate on the surface has a short one. An external fixator has the longest, so it is the least stable.', 'McRae ch. 5, moment arm.'],
        ['A plate on the tension side is fine if the opposite cortex is intact. If that cortex is missing, the moment arm collapses the construct.', 'McRae ch. 5, moment arm.'],
        ['A-type fracture: intrinsically stable, fixed and load-sharing. C-type comminuted: no stability of its own, so the implant is load-bearing and can fail by fatigue.', 'McRae ch. 5, fracture comminution.'],
        ['Perren strain: strain is the change in gap divided by the original gap. Under 2%, bone forms; 2 to 10%, cartilage; over 10%, fibrous tissue.', 'McRae ch. 5, fracture gaps.'],
        ['Simple fracture, small gap: rigid fixation with compression works; a bridging plate with no compression puts 100% strain on one gap and fails. Comminuted fracture: strain is shared over ten small gaps (about 10% each), so relative stability works.', 'McRae ch. 5, fracture gaps.']
      ),
      table('Strain and what forms', ['Strain', 'Tissue'], [
        ['Under 2%', 'Bone'], ['2 to 10%', 'Cartilage, then bone'], ['Over 10%', 'Fibrous tissue']
      ], T('text on fracture gaps (Perren strain theory)', '86'))
    ] },
    { id: 'choose', title: 'Which one, and when: the implant', refs: ['mcrae4-c5'], blocks: [
      ifthen('Which implant?', [
        ['Displaced intra-articular fracture', 'Open reduction, lag screws and plate (absolute stability)', 'McRae ch. 5, absolute stability.'],
        ['Oblique fracture of a bone', 'Lag screw plus a neutralisation plate', 'McRae ch. 5, plates.'],
        ['Simple diaphyseal fracture, forearm', 'Compression plate', 'McRae ch. 5, Fig. 5.9.'],
        ['Shear at the metaphysis (tibial plateau, distal radius)', 'Buttress plate', 'McRae ch. 5, buttress plating.'],
        ['Comminuted shaft or metaphysis', 'Bridge plate (locking plate allowed), nail or external fixator: relative stability', 'McRae ch. 5, bridge plating.'],
        ['Fragile fragment or high tension (olecranon, patella, medial malleolus)', 'Tension band wire', 'McRae ch. 5, tension band wire.'],
        ['Osteoporotic bone or metadiaphyseal comminution', 'Locked plate', 'McRae ch. 5, locked plating.'],
        ['Diaphyseal fracture of the lower limb', 'Intramedullary nail (standard of care)', 'McRae ch. 5, intramedullary nails.'],
        ['Soft tissue injury or polytrauma, definitive fixation unsafe', 'External fixator as temporary stabilisation', 'McRae ch. 5, external fixators.'],
        ['Severe soft tissue and bone loss, especially the tibia', 'Ring fixator', 'McRae ch. 5, ring external fixation.']
      ]),
      facts(
        ['Gaps: McRae gives no cut-off for choosing a plate or a nail in a particular bone. Each fracture page gives the choice for that bone.', 'Stated in verify.']
      ),
      link('/topic/trauma-open-fracture-guide', 'Open fracture'),
      link('/topic/trauma-tibial-shaft-guide', 'Tibial shaft'),
      link('/topic/trauma-femoral-shaft-guide', 'Femoral shaft')
    ] },
    { id: 'rockwood', title: 'Cross-check: Rockwood and Green 10e', refs: ['rg10-ch12'], blocks: [
      table('Rockwood and Green against this page', ['Point', 'Rockwood and Green 10e', 'This page (McRae)'], [
        ['Strain theory', 'Perren strain theory: high strain gives granulation and fibrous tissue, intermediate strain gives cartilage, small strain gives bone. Strain is motion divided by gap; a simple fracture has high strain for the same motion, a comminuted one has low', 'Under 2% bone, 2 to 10% cartilage, over 10% fibrous tissue; a small gap gets 100% strain. The percentages are not given in the chapter text read'],
        ['Strain changes with time', 'Strain is dynamic: it falls as granulation and then cartilage form. Zero strain does not give maximum bone formation; some load is needed', 'Not covered on this page'],
        ['Rigid fixation of simple fractures', 'Compression with rigid fixation is right after anatomical reduction; rigid bridge plating of a simple fracture that is not anatomically reduced can lead to non-union (seen with locked bridge plates in the distal femur)', 'A bridge plate without compression on a simple fracture fails. Same message'],
        ['Working length', 'Stability falls as working length rises; bending stiffness is inversely proportional to the square of working length', 'Moment arm and working length mentioned'],
        ['Nail stiffness', 'Bending stiffness rises with the fourth power of the radius', 'Same (radius to the 4th)']
      ], RG10_CH(12, 'Principles and Biomechanics of Internal Fixation', 'Julius A. Bishop, L. Henry Goodnough, and Michael J. Gardner')),
      warn('Not compared: Healing times, primary against secondary healing percentages and nail stiffness values beyond the table.')
    ] }
  ]
});

export const traumaFixScrews = pack({
  id: 'trauma-fixation-screws-guide', title: 'Screws: Types, Sizes, the Lag Screw Steps', place: 'traumaFixScrews', updated: '2026-12-24',
  summary: 'Screw anatomy, cortical and cancellous screws, lag and position screws, AO screw and drill sizes, and the step-by-step technique of inserting a screw and a cortical lag screw',
  aliases: ['lag screw', 'cortical screw', 'cancellous screw', 'position screw', 'locking screw', 'self-tapping', 'cannulated screw', 'core diameter', 'thread pitch', 'gliding hole', 'pilot hole', 'countersink', 'depth gauge', 'tap', 'AO screw sizes', '3.5 mm screw', '4.5 mm screw', '6.5 mm screw'],
  badges: ['Rockwood ch. 12', 'McRae ch. 5'],
  basis: 'McRae 4e ch. 5 (Operative management of fractures): screws, Table 5.1, Figs 5.5 to 5.8. Cross-checked against Rockwood and Green 10e ch. 12 (see the Rockwood section)',
  tagline: 'A screw turns torque into compression. Gliding hole in the near cortex, thread hole in the far cortex, and the thread must grip only the far fragment.',
  stats: [
    ['3.5 / 4.5 mm', 'Common cortical screw diameters (small and large fragment sets)', 'info', 'McRae ch. 5, Table 5.1.'],
    ['4.0 / 6.5 mm', 'Cancellous screw diameters (small and large)', 'info', 'McRae ch. 5, Table 5.1.'],
    ['7 steps', 'Cortical lag screw technique', 'op', 'McRae ch. 5, Fig. 5.8.'],
    ['3 tools', 'Drill, depth gauge, tap (self-tapping screws skip the tap)', 'info', 'McRae ch. 5, inserting a screw.']
  ],
  look: [
    ['Cortical screw: fine pitch, full thread, for dense bone. Cancellous screw: deep coarse thread, for metaphyseal bone.', 'McRae ch. 5, types of screw.'],
    ['Lag screw: thread grips only the far fragment so tightening pulls the fragments together.', 'McRae ch. 5, Fig. 5.8.'],
    'Head: hexagon or star socket'
  ],
  act: [
    ['Drill the near cortex to the thread diameter (gliding hole), the far cortex to the core diameter.', 'McRae ch. 5, Table 5.1 and Fig. 5.8.'],
    ['Countersink, measure the length with the depth gauge, tap the far cortex, insert.', 'McRae ch. 5, Fig. 5.8.'],
    ['Protect a lag screw with a neutralisation plate.', 'McRae ch. 5, Fig. 5.8, step 7.']
  ],
  flags: [
    ['A rounded head without a countersink can crack the cortex.', 'McRae ch. 5, inserting a lag screw.'],
    ['Keep the drill guide in place until the depth gauge is ready, to keep the trajectory.', 'McRae ch. 5, technical tip.']
  ],
  numbers: ['Gliding hole = thread diameter', 'Pilot hole = core diameter', '3.5, 4.5 mm cortical; 4.0, 6.5 mm cancellous'],
  key: [
    ['Lag screw: any screw that gives compression across a fracture. A position screw holds fragments without compression. A blocking screw redirects a nail.', 'McRae ch. 5, types of screw.'],
    ['Most screws today are self-tapping so no tap is needed; the thread cuts its own channel.', 'McRae ch. 5, inserting a screw.'],
    ['Cannulated screws go over a guide wire; locking screws have threads in the head to lock into a plate.', 'McRae ch. 5, types of screw.']
  ],
  glance: [
    cards('Screw jobs', ['Lag', 'Compresses two fragments', 'Gliding hole near, thread hole far', 'op'], ['Position', 'Holds fragments or plate', 'No compression', 'info'], ['Locking', 'Head locks into the plate', 'Fixed-angle', 'info']),
    sequence('Lag screw', 'Drill gliding hole', 'Centre and drill far cortex', 'Countersink', 'Measure and tap', 'Insert', 'Add neutralisation plate'),
    dodont(['Keep the drill guide in until the depth gauge is ready', 'Countersink under the head', 'Use a neutralisation plate over a lag screw'], ['Drill both cortices the same size for a lag screw', 'Let the thread engage the near fragment', 'Pass a rounded head through a bare cortex'])
  ],
  mistakes: [
    ['Drilling the near cortex to the core diameter', 'The thread bites in both fragments and gives no compression.', 'Use the gliding hole size = thread diameter (McRae ch. 5, Fig. 5.8).'],
    ['Skipping the countersink', 'A rounded head on bare cortex cracks it.', 'Countersink so the head sits flat (McRae ch. 5, inserting a lag screw).'],
    ['Leaving a lag screw unprotected', 'Shear and torsion can make it fail.', 'Add a neutralisation plate (McRae ch. 5, plates).']
  ],
  from: 'McRae 4e ch. 5.',
  refs: ['rg10-ch12', 'mcrae4-c5'],
  verify: ['ATLS is not among our sources.', 'McRae ch. 5 only. Table 5.1 shows common AO set sizes; other manufacturers may differ and the pilot hole values for the compact and small sets were read from the table image, which is shown on the page.', 'Rockwood and Green 10e ch. 12 was read for the key facts in the Rockwood section; where it differs from McRae both numbers are shown. Not every sentence of the chapter was compared.'],
  parts: [
    { id: 'anatomy', title: 'Anatomy and types', refs: ['mcrae4-c5'], blocks: [
      quickFig('tr-fx-cortscrew', 'Cortical screw: head (hexagon or star socket), shaft, thread, pitch, core and outer diameter, tip, region of purchase.', S('5.5', '87')),
      quickFig('tr-fx-cancscrew', 'Cancellous screw: larger pitch and deeper thread, often partially threaded.', S('5.6', '87')),
      facts(
        ['A screw turns torque into compression along its length. Parts: head (socket), shaft, thread, tip. Pitch is the distance between threads.', 'McRae ch. 5, anatomy of a screw.'],
        ['By form: cortical or cancellous, partially or fully threaded, self-tapping, cannulated (over a guide wire), locking, variable pitch. By function: lag, compression, position, blocking.', 'McRae ch. 5, Box 5.1.'],
        ['Cancellous screws are often used for scaphoid fixation; common outer diameters are 3.5 mm and 4.5 mm for cortical screws.', 'McRae ch. 5, types of screw.']
      ),
      fig('tr-fx-screwtable', 'Table 5.1 Common AO screw diameters and drill sizes.', T('Table 5.1', '88'))
    ] },
    { id: 'steps', title: 'Inserting a screw and a lag screw', refs: ['mcrae4-c5'], blocks: [
      quickFig('tr-fx-insertscrew', 'Inserting a screw: 1 drill, 2 measure, 3 tap, 4 insert.', S('5.7', '88')),
      quickFig('tr-fx-lagsteps', 'Cortical lag screw in seven steps: gliding hole, centring device, small drill, countersink, measure, tap, insert.', S('5.8', '89')),
      facts(
        ['Drill with a guide: the drill size equals the core diameter of the screw.', 'McRae ch. 5, inserting a screw.'],
        ['Measure with a depth gauge; tap the thread (taps are cut as clockwise turns forward, then anticlockwise to release swarf) unless the screw is self-tapping.', 'McRae ch. 5, inserting a screw.'],
        ['Lag screw: (1) drill a gliding hole equal to the thread diameter in the near fragment, (2) place a drill-centring device and (3) drill the far cortex with the core-diameter drill, (4) countersink, (5) measure, (6) tap the far cortex, (7) insert. Protect it with a neutralisation plate.', 'McRae ch. 5, inserting a cortical lag screw.'],
        ['Technical tip: keep one instrument in the correct trajectory at all times. Keep the drill guide in place until the depth gauge is ready, and the depth gauge until the screw is mounted.', 'McRae ch. 5, technical tip.']
      ),
      link('/topic/trauma-fixation-plates-guide', 'Plates')
    ] },
    { id: 'cannulated', title: 'Cannulated screws, step by step', refs: ['mcrae4-c17', 'varshney-2016'], blocks: [
      quickFig('imp-screw-cann-herbert', 'Cannulated screws (Fig. 101) and a Herbert screw (Fig. 102).', EO_FIG(127, '101 and 102', '1960')),
      facts(
        ['A cannulated screw has a narrow hole along its whole length so it can run over a guide wire for exact placement. Usual sizes are 4 mm and 7 mm, with a 32 mm or 16 mm thread.', 'Essential Orthopedics ch. 127, p. 1959.'],
        ['Step 1: place the threaded guide wire or wires and check them in two views. In a hip fracture the first wire goes low in the neck just above the calcar, the second against the back of the neck, the third forward and up, well apart.', 'McRae ch. 17, cannulated screw technique.'],
        ['Step 2: slide the measuring device over each wire to read the screw length.', 'McRae ch. 17, step 2.'],
        ['Step 3: pass a cannulated drill over the wire to open the near cortex only. The screws cut their own thread, so you need not ream the whole length.', 'McRae ch. 17, step 3: the screws are self-cutting and self-tapping.'],
        ['Step 4: insert every screw before you pull the wires out. Washers are often used. Compression comes mainly from weight-bearing.', 'McRae ch. 17, step 4.']
      ),
      link('/topic/trauma-hip-fracture-guide', 'Hip fracture page', 'The three-wire picture (Fig. 17.9) and the start point')
    ] },
    { id: 'headless', title: 'Headless and Herbert screws', refs: ['varshney-2016', 'mcrae4-c17'], blocks: [
      facts(
        ['A Herbert screw is a headless compression screw. It has threads of different diameter at its two ends and a smooth middle. It is used for scaphoid fixation.', 'Essential Orthopedics ch. 127, Fig. 102.'],
        ['Headless screws can also hold a femoral head fragment (Pipkin) if the fragment has enough depth of subchondral bone.', 'McRae ch. 17, Pipkin fractures.'],
        ['Mini-fragment and headless screws are commonly used for talar body fractures, and 1.5 mm or 2 mm screws or headless screws for articular fragments of the distal humerus.', 'McRae ch. 22 (talar body fractures) and ch. 10 (distal humerus).']
      ),
      link('/topic/trauma-scaphoid-guide', 'Scaphoid page')
    ] },
    { id: 'choose', title: 'Which one, and when: the screw job', refs: ['mcrae4-c5'], blocks: [
      ifthen('Which screw?', [
        ['Compress two fragments of an oblique or spiral fracture', 'Lag screw, then protect with a plate', 'McRae ch. 5, lag screw.'],
        ['Metaphyseal cancellous bone, fragment close to the joint', 'Cancellous screw (partially threaded)', 'McRae ch. 5, types of screw.'],
        ['Hold a plate to the bone without compression', 'Position screw (central placement in the hole)', 'McRae ch. 5, Fig. 5.11.'],
        ['Osteoporotic bone or a fixed-angle construct', 'Locking screw with a locking plate', 'McRae ch. 5, locked plating.'],
        ['Proximal or distal metaphyseal nailing where the nail floats in cancellous bone', 'Blocking (poller) screws', 'McRae ch. 5, blocking screws.']
      ]),
      facts(['Gaps: McRae gives no rule for the number of screws or the number of cortices needed.', 'Stated in verify.']),
      link('/topic/trauma-fixation-stability-guide', 'Stability and implant choice')
    ] },
    { id: 'rockwood', title: 'Cross-check: Rockwood and Green 10e', refs: ['rg10-ch12'], blocks: [
      table('Rockwood and Green against this page', ['Point', 'Rockwood and Green 10e', 'This page (McRae)'], [
        ['Lag screw by technique', 'Drill a gliding hole in the near fragment equal to or larger than the screw major diameter, a tight hole in the far fragment, both co-linear and perpendicular to the fracture; use a top-hat guide; countersink to spread the load and reduce cracking', 'Gliding hole equal to thread diameter, drill-centring device, core drill far cortex, countersink. Same'],
        ['Lag screw by design', 'Partially threaded screw: only a core-diameter drill is needed and the threads must lie wholly in the far fragment', 'Not covered'],
        ['Locking screws', 'Threaded head locks in the plate and gives no compression between plate and bone; finer pitch and a larger core diameter', 'Locking screws described on the plate page'],
        ['Cannulated screws', 'Core diameter is larger, so thread depth and pull-out strength fall', 'Not stated'],
        ['Screw fatigue', 'Torsional fatigue strength is proportional to the fourth power of the radius', 'Not stated']
      ], RG10_CH(12, 'Principles and Biomechanics of Internal Fixation', 'Julius A. Bishop, L. Henry Goodnough, and Michael J. Gardner')),
      warn('Not compared: Screw diameter and drill size table (McRae Table 5.1) was not compared; Rockwood describes screw design but did not give an equivalent table in the text read.')
    ] }
  ]
});

export const traumaFixPlates = pack({
  id: 'trauma-fixation-plates-guide', title: 'Plates: Compression, Neutralisation, Buttress, Bridge, Locking', place: 'traumaFixPlates', updated: '2026-12-24',
  summary: 'The four functions of a plate, the dynamic compression plate technique, plate contouring, oblique fracture compression, compression devices, buttress and bridge plating, fixed-angle devices and locked plates',
  aliases: ['dynamic compression plate', 'DCP', 'LCP', 'locking plate', 'neutralisation plate', 'protection plate', 'buttress plate', 'bridge plate', 'compression plate', 'plate contouring', 'pre-bend', 'MIPPO', 'blade plate', 'dynamic condylar screw', 'DCS', 'DHS', 'Verbrugge clamp', 'articulated compression device', 'cold welding', 'locked screw failure', 'plate function'],
  badges: ['Rockwood ch. 12', 'McRae ch. 5'],
  basis: 'McRae 4e ch. 5 (Operative management of fractures): plates, fixed-angle devices, locked plating, Figs 5.9 to 5.19. Cross-checked against Rockwood and Green 10e ch. 12 (see the Rockwood section)',
  tagline: 'Every plate has one job: compress, neutralise, buttress or bridge. Say the job before you pick the plate.',
  stats: [
    ['4 jobs', 'Compression, neutralisation (protection), buttress, bridging', 'info', 'McRae ch. 5, plates.'],
    ['6 cortices', 'Three screws either side of a diaphyseal fracture in the upper limb (forearm)', 'info', 'McRae ch. 5, compression plating text.'],
    ['8 cortices', 'Four screws either side in the lower limb (femur, tibia)', 'info', 'McRae ch. 5, compression plating text.'],
    ['10 x cost', 'A locked plate often costs an order of magnitude more than a conventional plate', 'warn', 'McRae ch. 5, locked plating.']
  ],
  look: [
    ['Simple diaphyseal pattern? Compression plate (or lag screw plus neutralisation plate if oblique).', 'McRae ch. 5, compression plating.'],
    ['Shear at a metaphysis? Buttress plate. Comminuted segment? Bridge plate.', 'McRae ch. 5, buttress and bridge plating.'],
    'Weak bone or no cortical contact? Think locked plate'
  ],
  act: [
    ['Pre-bend the plate so the far cortex is compressed as well as the near cortex.', 'McRae ch. 5, plate contouring.'],
    ['Compress through an eccentric hole in a DCP: the compression screw is placed at the end of the slot.', 'McRae ch. 5, Fig. 5.11.'],
    ['For a bridge plate, spare the soft tissue: indirect reduction, small incision, plate under the muscle.', 'McRae ch. 5, bridge plating and locked plating.']
  ],
  flags: [
    ['Locked screws on both sides of a fracture make a rigid construct: a tiny stable gap can go to non-union.', 'McRae ch. 5, locked plating.'],
    ['Locked screw heads can cold-weld to the plate and need burring out at removal.', 'McRae ch. 5, locked plating.']
  ],
  numbers: ['3 screws (6 cortices) upper limb', '4 screws (8 cortices) lower limb', 'Locked plate: ten times the cost'],
  key: [
    ['A neutralisation plate protects a lag screw from shear and torsion, e.g. in ankle fracture fixation.', 'McRae ch. 5, plates.'],
    ['A buttress plate resists shear at a metaphysis (distal radius, tibial plateau).', 'McRae ch. 5, plates.'],
    ['In conventional plating, stability is friction between plate and bone; in locked plating, the screws lock into the plate, so failure takes the whole bone block with it.', 'McRae ch. 5, locked plating.']
  ],
  glance: [
    cards('Plate jobs', ['Compression', 'Squeeze a simple fracture', 'Diaphysis, e.g. forearm', 'op'], ['Neutralisation', 'Protect a lag screw', 'Ankle, oblique fractures', 'info'], ['Buttress', 'Resist shear', 'Tibial plateau, distal radius', 'info'], ['Bridge', 'Span comminution', 'Femur shaft', 'warn']),
    sequence('Compression plating', 'Fix plate to one fragment', 'Drill eccentric hole', 'Tighten compression screw', 'Fill the rest'),
    dodont(['Name the plate job first', 'Use a bridge plate for comminution', 'Use MIPPO only with skill'], ['Lock both sides of a simple gap', 'Plate the tension side if the cortex is missing', 'Over-tighten a locking screw head'])
  ],
  mistakes: [
    ['Straight plate with the gap opening on the far cortex', 'Only the near cortex is compressed and the far cortex gaps.', 'Pre-bend about 1 to 2 mm (McRae ch. 5, plate contouring).'],
    ['Plating an oblique fracture without a lag screw', 'The plate alone gives weak compression.', 'Lag screw across the fracture, then a neutralisation plate (McRae ch. 5, oblique fractures).'],
    ['Locking screws on both sides of a gap', 'Rigid; the small gap does not move and may not heal.', 'Use bridging with a longer working length or hybrid fixation (McRae ch. 5, locked plating).']
  ],
  from: 'McRae 4e ch. 5.',
  refs: ['rg10-ch12', 'mcrae4-c5'],
  verify: ['ATLS is not among our sources.', 'McRae ch. 5 only. The 1 to 2 mm pre-bend and the cortex counts (six upper limb, eight lower limb) are the text values; other sources may differ.', 'Locking plates: McRae gives no screw spacing or working length numbers.', 'Rockwood and Green 10e ch. 12 was read for the key facts in the Rockwood section; where it differs from McRae both numbers are shown. Not every sentence of the chapter was compared.'],
  parts: [
    { id: 'functions', title: 'The four jobs of a plate', refs: ['mcrae4-c5'], blocks: [
      quickFig('tr-fx-platefunc', 'Four plate functions: neutralisation (fibula), compression (radius and ulna), buttress (tibial plateau), bridging (femur).', S('5.9', '90')),
      table('Plate types (Box 5.2)', ['Function', 'Form'], [
        ['Compression', 'Dynamic compression (DCP)'],
        ['Neutralisation (protection)', 'Locking compression (LCP)'],
        ['Buttress', 'LC-DCP (low contact)'],
        ['Bridging', 'Plate size, e.g. 3.5 set, 4.5 set, 1/3 tubular; locking plates; site-specific and shaped plates']
      ], T('Box 5.2', '90')),
      facts(
        ['A plate maintains alignment and reduction during healing. Plates are described by form (shape) and by function.', 'McRae ch. 5, plates.'],
        ['Neutralisation: with a lag screw, controls shear and torsion. Compression: compresses bone fragments, typically a diaphyseal fracture. Buttress: resists shear at a metaphysis. Bridging: spans comminution.', 'McRae ch. 5, plates.']
      )
    ] },
    { id: 'compression', title: 'Compression plating', refs: ['mcrae4-c5'], blocks: [
      quickFig('tr-fx-dcp', 'Dynamic compression plate: the contoured slot slides a screw head along a ramp.', S('5.10', '90')),
      quickFig('tr-fx-dcptech', 'DCP technique: 1 position screw in the central hole; 2 compression screw in an eccentric hole; 3 final tightening.', S('5.11', '91')),
      quickFig('tr-fx-contour', 'Plate contouring: a straight plate gaps the far cortex; a pre-bent plate compresses both cortices.', S('5.12', '92')),
      quickFig('tr-fx-oblique', 'Oblique fracture: lag screw through or beside the plate (1, 2 right) versus wrong position (3, 4).', S('5.13', '92')),
      quickFig('tr-fx-compdev', 'Compression devices: A Verbrugge clamp, B articulated compression device.', S('5.14', '93')),
      facts(
        ['DCP: contoured slots allow interfragmentary compression of simple fractures. Fix the plate to one fragment first through a position screw in the neutral position.', 'McRae ch. 5, dynamic compression plate.'],
        ['The compression screw goes in an eccentric hole drilled at the end of the slot. As it is tightened, its head slides down the ramp and pulls the fragment along.', 'McRae ch. 5, Fig. 5.11.'],
        ['Contouring: a straight DCP compresses only the near cortex and gaps the far cortex. Bend the plate so the middle lifts about 1 to 2 mm, so the far cortex is compressed first.', 'McRae ch. 5, plate contouring.'],
        ['Oblique fracture: fix with a lag screw plus a neutralisation plate, or compress the fracture with the DCP and add a lag screw; do not compress an oblique fracture with plate screws only.', 'McRae ch. 5, oblique fractures.'],
        ['Without a plate, compression can use a Verbrugge clamp or an articulated compression device, which needs a unicortical screw for purchase.', 'McRae ch. 5, compression devices.'],
        ['Screws needed: in the upper limb, six cortices (three screws) on either side of a fracture; in the lower limb, eight cortices (four screws).', 'McRae ch. 5, compression plating.']
      )
    ] },
    { id: 'buttress', title: 'Buttress, bridge and mixed principles', refs: ['mcrae4-c5'], blocks: [
      quickFig('tr-fx-buttress', 'Tibial buttress plate resists shear at the plateau (arrow).', S('5.15', '93')),
      quickFig('tr-fx-mixed', 'Mixed plate principles: A, a bridge plate used on a simple fracture was a mistake; B to D, revision with compression and lag screw.', S('5.16', '94')),
      facts(
        ['Buttress plating: some periarticular fractures, such as a Smith fracture of the distal radius or a tibial plateau fracture, tend to displace through shear and are held by a buttress (anti-glide) plate. The buttress plate holds the reduction at the apex of the fragment and allows joint compression.', 'McRae ch. 5, buttress plating.'],
        ['Bridge plating: for a highly comminuted shaft or metaphyseal fracture where the fragments are best left undisturbed. The plate spans the comminution, fixed to the proximal and distal main fragments. The plate can be slid under the skin without opening the fracture.', 'McRae ch. 5, bridge plating.'],
        ['Mixing principles: Key point: define the function. In the example, a bridge plate (relative stability) was used on a fracture that needed compression; healing failed. Revision with compression and lag screw plus absolute stability succeeded.', 'McRae ch. 5, key point and Fig. 5.16.']
      )
    ] },
    { id: 'locked', title: 'Fixed-angle devices and locked plates', refs: ['mcrae4-c5'], blocks: [
      quickFig('tr-fx-fixedangle', 'Fixed-angle devices: blade plate (proximal femur) and dynamic condylar screw (distal femur).', S('5.17', '95')),
      quickFig('tr-fx-nonlock', 'Non-locking screw failure: screws toggle, loosen one after another and back out.', S('5.18', '96')),
      quickFig('tr-fx-lockfail', 'Locking screw failure: the whole block fails at once.', S('5.19', '96')),
      table('Locked or conventional plate', ['Question', 'Answer'], [
        ['When to lock?', 'Osteoporotic bone (poor screw grip); metadiaphyseal fractures where joint orientation must be kept, especially with comminution'],
        ['How it fails', 'Conventional: screws loosen one by one over weeks. Locked: all screws fail together, destroying the bone block (needs far more force)'],
        ['Advantage', 'No friction on bone needed; plate can sit off the bone; MIPPO through a small incision spares soft tissue (internal external fixation)'],
        ['Disadvantages', 'About ten times the cost; MIPPO needs expertise and has high malreduction rates; too rigid if locked both sides of a gap; screw heads may cold-weld'],
      ], T('text on locked plating', '95 to 96')),
      link('/topic/trauma-fixation-stability-guide', 'Stability and implant choice')
    ] },
    { id: 'tension', title: 'Plate on the tension side, and shapes of plate', refs: ['varshney-2016'], blocks: [
      quickFig('imp-plate-compression-static', 'Static compression: an eccentric screw in an oval hole pulls the fragments together (lower drawing).', EO_FIG(127, '92', '1957')),
      facts(
        ['Two kinds of compression: static compression is made when the plate goes on; dynamic compression comes when the plate sits on the tension side of the bone and acts as a tension band, turning body forces into compression.', 'Essential Orthopedics ch. 127.'],
        ['Compression plating suits transverse and short oblique fractures.', 'Essential Orthopedics ch. 127.']
      )
    ], more: [
      fig('imp-plate-precontoured', 'Pre-contoured (anatomical) plates for the distal tibia, distal humerus and clavicle.', EO_FIG(127, '90', '1957')),
      facts(
        ['Pre-contoured plates have the bone shape built in, for the distal radius, humerus, proximal and distal tibia, distal femur and clavicle. Variable-angle locking holes let the locking screw go in at several angles.', 'Essential Orthopedics ch. 127.'],
        ['Avoid bending a plate over a locking hole.', 'Essential Orthopedics ch. 127, plate benders.']
      )
    ] },
    { id: 'choose', title: 'Which one, and when: the plate', refs: ['mcrae4-c5'], blocks: [
      ifthen('Which plate?', [
        ['Simple transverse or short oblique diaphyseal fracture', 'DCP compression plating (pre-bent); lag screw as well if oblique', 'McRae ch. 5, compression plating.'],
        ['Lag screw used across a fracture', 'Neutralisation plate over it', 'McRae ch. 5, plates.'],
        ['Metaphyseal shear fracture', 'Buttress plate', 'McRae ch. 5, buttress plating.'],
        ['Comminuted segment', 'Bridge plate through a small incision; do not open the fracture', 'McRae ch. 5, bridge plating.'],
        ['Proximal or distal femur or hip needing fixed angle', 'Blade plate or dynamic condylar or hip screw (open reduction needed)', 'McRae ch. 5, fixed-angle devices.'],
        ['Osteoporosis or metadiaphyseal comminution', 'Locked plate; avoid locking both sides of a small gap', 'McRae ch. 5, locked plating.']
      ]),
      facts(['Gaps: McRae gives no plate length ratio (plate to fracture length) and no screw density rule for bridge plates.', 'Stated in verify.']),
      link('/topic/trauma-fixation-screws-guide', 'Screws')
    ] },
    { id: 'rockwood', title: 'Cross-check: Rockwood and Green 10e', refs: ['rg10-ch12'], blocks: [
      table('Rockwood and Green against this page', ['Point', 'Rockwood and Green 10e', 'This page (McRae)'], [
        ['Pre-bending', 'When plating a transverse pattern, slightly overcontour or pre-tension the plate so the far cortex is not distracted when the near cortex is compressed (flat plate on flat bone gaps the far cortex)', 'Pre-bend about 1 to 2 mm (McRae). The millimetres are not in Rockwood'],
        ['Oblique fractures', 'Fix the plate to the right fragment first to make an axilla; the wrong fragment first causes shear. A lag screw through the plate can add compression', 'Lag screw then neutralisation plate, DCP steps. Compatible'],
        ['Buttress plate', 'Under-contoured plate at the apex of a vertical partial articular fracture; the antiglide feature stops translation', 'Buttress listed among plate types'],
        ['Screws on each side of the fracture', 'Locked plates need at least two screws in each segment, some surgeons use three; bridge plate working length matters more than the number of screws or cortices', '3 screws (6 cortices) upper limb, 4 screws (8 cortices) lower limb (McRae). Rockwood gives a looser rule for locked plates'],
        ['Bicortical locking screws', 'Preferred over unicortical in osteoporotic bone for torsional stability', 'Not stated']
      ], RG10_CH(12, 'Principles and Biomechanics of Internal Fixation', 'Julius A. Bishop, L. Henry Goodnough, and Michael J. Gardner')),
      warn('Not compared: Plate length-to-fracture ratios for bridge plating are given as unknown in Rockwood; the page does not claim them.')
    ] }
  ]
});

export const traumaFixNails = pack({
  id: 'trauma-fixation-nails-guide', title: 'Nails, External Fixators and Tension Band Wiring', place: 'traumaFixNails', updated: '2026-12-24',
  summary: 'Intramedullary nailing principles, nail rigidity and working length, reaming, blocking screws, external fixators (frame stability, pin care, ring and Taylor frame), tension band wiring, and weight-bearing and movement restrictions',
  aliases: ['intramedullary nail', 'IM nail', 'reaming', 'working length', 'nail rigidity', 'cross screws', 'blocking screw', 'poller screw', 'entry point', 'fat embolism reaming', 'external fixator', 'pin site', 'near near far far', 'ring fixator', 'Ilizarov', 'Taylor spatial frame', 'tension band wire', 'tension band wiring', 'TBW', 'weight bearing', 'toe-touch', 'partial weight bearing', 'range of motion restriction'],
  badges: ['Rockwood ch. 12', 'McRae ch. 5'],
  basis: 'McRae 4e ch. 5 (Operative management of fractures): external fixators, tension band wire, intramedullary nails, move (activity and weight-bearing), Figs 5.20 to 5.26. Cross-checked against Rockwood and Green 10e ch. 12 (see the Rockwood section)',
  tagline: 'The nail shares the load and keeps length with cross-screws. The fixator holds a limb while soft tissue heals. The tension band turns pull into compression.',
  stats: [
    ['1st instrument', 'Gives the greatest fat embolisation (the guide wire), little difference reamed or unreamed', 'warn', 'McRae ch. 5, reaming.'],
    ['4th power', 'Nail rigidity rises with the fourth power of the radius', 'info', 'McRae ch. 5, biomechanics.'],
    ['Near-near, far-far', 'Two pins per fragment, one near and one far, plus a bar', 'op', 'McRae ch. 5, mechanical stability.'],
    ['4 options', 'Weight-bearing: non, toe-touch, partial, full', 'info', 'McRae ch. 5, weight-bearing.']
  ],
  look: [
    ['Diaphyseal fracture of a lower limb long bone: nail is the standard of care.', 'McRae ch. 5, intramedullary nails.'],
    ['Soft tissue injury or a damage control patient: external fixator as portable traction.', 'McRae ch. 5, external fixators.'],
    'Olecranon or patella: tension band wire'
  ],
  act: [
    ['Nail: set up for the entry point and the image; incision a few centimetres away from the entry point.', 'McRae ch. 5, set-up and entry point.'],
    ['Ex-fix: near-near, far-far, add a bar; pins parallel; pilot holes drilled first; keep pins away from the future incision.', 'McRae ch. 5, temporary external fixation.'],
    ['TBW: k-wires hold the fragments, a figure-of-eight wire is pulled to tighten, then twisted to hold.', 'McRae ch. 5, tension band wire.']
  ],
  flags: [
    ['Reamer thermal necrosis: keep the tip moving and never use a tourniquet when reaming.', 'McRae ch. 5, reaming.'],
    ['Fat embolus syndrome concern: consider damage control orthopaedics.', 'McRae ch. 5, reaming.']
  ],
  numbers: ['Nail rigidity grows with radius to the 4th', 'Near-near, far-far, add a bar', 'Weight-bearing: non, toe-touch, partial, full'],
  key: [
    ['The nail controls translation and angulation; the cross-screws control length and rotation.', 'McRae ch. 5, intramedullary nails.'],
    ['Working length is the distance between the two sets of cross-screws in modern locked nailing; shorter is stiffer.', 'McRae ch. 5, Fig. 5.26.'],
    ['A tension band converts the distracting force at the olecranon and patella into compression at the joint surface, as long as the surface is not comminuted.', 'McRae ch. 5, tension band wire.']
  ],
  glance: [
    cards('Three devices', ['Nail', 'Shares the load, closest to the axis', 'Shaft; early weight-bearing', 'op'], ['Ex-fix', 'Outside the skin, adjustable', 'Temporary, ring for limb salvage', 'info'], ['TBW', 'Wire turns pull into compression', 'Olecranon, patella, malleolus', 'info']),
    sequence('Nailing', 'Set up and plan the entry', 'Reduce indirectly', 'Guide wire and ream', 'Nail and lock', 'Mobilise'),
    dodont(['Keep the reamer moving', 'Pull the TBW wire then twist', 'Keep pins away from the definitive incision'], ['Use a tourniquet with reaming', 'Twist a loose wire', 'Fix a comminuted articular fracture with a TBW only'])
  ],
  mistakes: [
    ['Placing a tension band on a comminuted joint surface', 'The surface collapses under compression and the construct fails.', 'Use a plate (McRae ch. 5, tension band wire).'],
    ['Ex-fix pins through the future incision', 'Infection of the definitive surgery.', 'Plan the pin sites away from later incisions (McRae ch. 5, anatomical considerations).'],
    ['Nailing a metaphyseal fracture with no blocking screw', 'The nail floats like a broomstick in a bucket and the fracture malunites.', 'Add blocking (poller) screws (McRae ch. 5, blocking screws).']
  ],
  from: 'McRae 4e ch. 5.',
  refs: ['rg10-ch12', 'mcrae4-c5'],
  verify: ['ATLS is not among our sources.', 'McRae ch. 5 only. Nail entry points and nail technique for each bone are on the bone pages, not here.', 'McRae gives no wire gauge and no pin sizes for external fixators.', 'Rockwood and Green 10e ch. 12 was read for the key facts in the Rockwood section; where it differs from McRae both numbers are shown. Not every sentence of the chapter was compared.'],
  parts: [
    { id: 'nails', title: 'Intramedullary nails', refs: ['mcrae4-c5'], blocks: [
      quickFig('tr-fx-nailrigid', 'Factors affecting nail rigidity: solid, thick walled, contoured, thin wall.', S('5.25', '100')),
      quickFig('tr-fx-worklength', 'Working length: A unreamed, B reaming, C reamed, D with cross-screws.', S('5.26', '100')),
      facts(
        ['Principles: indirect reduction (length, angulation, rotation) via a traction device; percutaneous surgery away from the fracture so periosteum and blood supply are preserved; the nail controls translation and angulation, the cross-screws control length and rotation; micromotion allows callus; strength allows early weight-bearing.', 'McRae ch. 5, intramedullary nails.'],
        ['Rigidity rises with diameter (to the fourth power) and wall thickness. Solid and thick-walled nails are stiff; cannulated and contoured nails are more flexible. Titanium is more flexible than steel. The longer the working length, the more flexible.', 'McRae ch. 5, biomechanics.'],
        ['Entry point and trajectory are the key: the incision lies a few centimetres from the entry point following the path of the wire. A poor entry point produces deformity.', 'McRae ch. 5, entry point and trajectory.'],
        ['Reaming: increases working length so a bigger nail fits; increases blood flow (the periosteal supply is stimulated); acts as local bone graft; healing is faster with reamed nails.', 'McRae ch. 5, reaming.'],
        ['Reaming drawbacks: thermal necrosis (blunt or spinning reamer; keep it moving and do not use a tourniquet), and fat intravasation leading to fat embolism and ARDS, mainly from the first instrument, so consider damage control orthopaedics if at risk.', 'McRae ch. 5, reaming.'],
        ['Blocking (poller) screws: in proximal or distal metaphyseal fractures the nail sits in weak cancellous bone; blocking screws redirect it. Most common in proximal tibial shaft fractures.', 'McRae ch. 5, blocking screws.']
      ),
      link('/topic/trauma-femoral-shaft-guide', 'Femoral shaft'),
      link('/topic/trauma-tibial-shaft-guide', 'Tibial shaft')
    ] },
    { id: 'exfix', title: 'External fixators', refs: ['mcrae4-c5'], blocks: [
      quickFig('tr-fx-exfix', 'External fixator: a bar, thicker pins, bar close to bone, more pins and bars, cross-struts.', S('5.23', '98')),
      quickFig('tr-fx-tsf', 'Taylor spatial frame: ring fixator with six struts.', S('5.24', '99')),
      table('Uses and stability', ['Use or rule', 'Detail'], [
        ['Portable traction', 'Temporary stabilisation where a soft tissue injury or dislocation stops early definitive fixation'],
        ['Damage control', 'Polytrauma with the lethal triad: definitive femoral fixation not safe yet'],
        ['Definitive', 'Some juxta-articular fractures (distal radius); complex fractures, non-union, malunion with a ring (Ilizarov method)'],
        ['Stability', 'Near-near, far-far, add a bar: two pins per fragment, one near and one far; pins parallel; thicker pins, bar closer to bone, more pins and bars, other planes with cross-struts'],
        ['Pin care', 'Pin loosening and infection are more likely after thermal necrosis, so drill pilot holes; coat long-term pins with hydroxyapatite'],
        ['Safe corridors', 'Stab incisions where the bone is subcutaneous (anteromedial tibia); dissect near nerves, e.g. lateral humerus pins near the axillary and radial nerves; avoid muscle transfixion']
      ], T('text on external fixators', '97 to 99')),
      facts(
        ['Ring fixator: multiaxial stability and gradual correction of length and angulation by compression or distraction. In acute trauma, mainly for severe soft tissue and bone loss, especially the tibia. Acute shortening can allow primary wound closure; limb length is restored by distraction osteogenesis.', 'McRae ch. 5, ring external fixation.'],
        ['Taylor spatial frame uses six articulated struts rather than threaded rods and nuts of the Ilizarov frame.', 'McRae ch. 5, ring external fixation.'],
        ['For periarticular fractures, locking plates and nails with distal locking options usually carry a lower risk of intra-articular infection than fine wires.', 'McRae ch. 5, ring external fixation.']
      ),
      link('/topic/trauma-open-fracture-guide', 'Open fracture'),
      link('/topic/trauma-pilon-fracture-guide', 'Pilon fracture')
    ] },
    { id: 'tbw', title: 'Tension band wire', refs: ['mcrae4-c5'], blocks: [
      quickFig('tr-fx-patellaforce', 'Forces at a patella fracture: the extensor pull distracts the front, the knee acts as fulcrum.', S('5.20', '96')),
      quickFig('tr-fx-tbwforce', 'Tension band forces: tension on the anterior surface becomes compression at the joint.', S('5.21', '97')),
      quickFig('tr-fx-wiretwist', 'Wire twisting for a tension band: correct (tick) pulling evenly, wrong (cross) pulling to one side.', S('5.22', '97')),
      facts(
        ['Use for fragile fragments or high tension loads (olecranon, patella, medial malleolus). K-wires stop fragment translation; the flexible wire gives compression and resists distraction.', 'McRae ch. 5, tension band wire.'],
        ['Mechanics: the other side of the joint (trochlea or femur) is a fulcrum. The oblique distracting muscle forces, resisted by the wire, create compression at the joint surface.', 'McRae ch. 5, tension band wire.'],
        ['Fails if there is a significant defect or comminution at the joint surface because the fracture will not resist compression.', 'McRae ch. 5, tension band wire.'],
        ['Technique: pull the wire to tighten, then twist to hold. The angle of pull gives a double helix; pulling to one side makes a weak twist. Too loose and the fracture gaps; too tight and the wire breaks. When the shiny wire turns dull it has reached its tensile limit.', 'McRae ch. 5, tension band wire.']
      ),
      link('/topic/trauma-olecranon-guide', 'Olecranon fracture'),
      link('/topic/trauma-patella-guide', 'Patella fracture')
    ] },
    { id: 'move', title: 'Move: movement and weight-bearing', refs: ['mcrae4-c5'], blocks: [
      table('Movement and weight-bearing options', ['Option', 'Meaning'], [
        ['Active', 'Patient moves the joint by own muscle effort, usually within pain'],
        ['Active assisted', 'Other limb helps; may protect a muscle repair'],
        ['Passive', 'Another person moves the joint'],
        ['Resisted', 'Moves against resistance to build muscle'],
        ['Non-weight-bearing', 'The foot never touches the floor when walking'],
        ['Toe-touch', 'Toes and ball of foot rest on the floor; used for the acetabulum because muscle pull creates big joint forces'],
        ['Partial', 'Some weight through the limb; inexact and often means as much as is comfortable'],
        ['Full', 'Nails and circular frames usually allow immediate full weight-bearing']
      ], T('text on activity restriction and weight-bearing', '100 to 102')),
      facts(
        ['Restrictions are not prescribed lightly: they lengthen stay and recovery. Write the arc of motion, e.g. 0 to 90 degrees of knee flexion, and enforce it with a brace.', 'McRae ch. 5, range of motion.'],
        ['Reasons to restrict weight-bearing: comminution (no cortical apposition, device load-bearing, fatigue failure), poor bone quality, plates or monolateral fixators, intra-articular fractures.', 'McRae ch. 5, weight-bearing.']
      ),
      link('/topic/trauma-acetabulum-guide', 'Acetabular fracture')
    ] },
    { id: 'choose', title: 'Which one, and when: nail, fixator or wire', refs: ['mcrae4-c5'], blocks: [
      ifthen('Which device?', [
        ['Diaphyseal fracture of a lower limb long bone', 'Intramedullary nail', 'McRae ch. 5, intramedullary nails.'],
        ['Metaphyseal fracture, nail does not fit', 'Plate, or nail with blocking screws', 'McRae ch. 5, blocking screws.'],
        ['Severe soft tissue injury, joint dislocation, or an unwell polytrauma patient', 'Temporary external fixator, convert later', 'McRae ch. 5, external fixators.'],
        ['Severe soft tissue and bone loss in the tibia; non-union; malunion; limb reconstruction', 'Ring fixator (Ilizarov or Taylor)', 'McRae ch. 5, ring external fixation.'],
        ['Olecranon or patella with a good joint surface', 'Tension band wire', 'McRae ch. 5, tension band wire.'],
        ['Olecranon or patella with comminuted surface', 'Plate (a tension band would fail)', 'McRae ch. 5, tension band wire.']
      ]),
      facts(['Gaps: McRae does not compare nail with plate for the tibia or distal radius here, and gives no time limit for how long a temporary fixator may stay on.', 'Stated in verify.']),
      link('/topic/trauma-fixation-stability-guide', 'Stability and implant choice')
    ] },
    { id: 'rockwood', title: 'Cross-check: Rockwood and Green 10e', refs: ['rg10-ch12'], blocks: [
      table('Rockwood and Green against this page', ['Point', 'Rockwood and Green 10e', 'This page (McRae)'], [
        ['Nail stiffness', 'Torsional and bending stiffness rises with radius to the fourth power; interlocking screws determine working length in the metaphysis', 'Radius to the 4th. Same'],
        ['Rigidity and callus', 'In a femoral study, rods with 12% of intact torsional stiffness made much more callus than rods with 42%', 'Not covered'],
        ['Reaming and non-union', 'In femoral shaft fractures, non-reamed nails had a 4.5 times higher non-union risk than reamed nails (one series)', 'Not covered on this page']
      ], RG10_CH(12, 'Principles and Biomechanics of Internal Fixation', 'Julius A. Bishop, L. Henry Goodnough, and Michael J. Gardner')),
      warn('Not compared: External fixator and tension band wire details sit in Rockwood ch. 11 (external fixation) and the regional chapters and were not compared; the Rockwood nail technique chapters were not read.')
    ] }
  ]
});
