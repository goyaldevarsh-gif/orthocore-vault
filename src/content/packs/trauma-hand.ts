import { KOVAL_CH, MCRAE_FIG, RG10_CH } from '../courtesy';
import { cards, dodont, facts, fig, ifthen, link, p, pack, quickFig, sequence, table, warn } from './kit';

const C = (fig: string, page: string) => MCRAE_FIG(13, 'Hand', fig, page);

export const traumaHandAssess = pack({
  id: 'trauma-hand-assess-guide', title: 'Hand Injury: Examine, X-ray and Splint in the Position of Safety', place: 'traumaHand', updated: '2026-12-24',
  summary: 'Hand cascade, rotation, FDS and FDP tests, hand and finger X-rays, position of safety, mallet splint, buddy strapping, hand and thumb slabs',
  aliases: ['hand examination', 'position of safety', 'rotation finger', 'cascade', 'FDP FDS test', 'malleable splint', 'Zimmer splint', 'buddy strapping', 'volar slab hand', 'thumb slab', 'mallet splint', 'hand X-ray', 'fight bite', 'glass wound', 'intrinsic plus'],
  badges: ['Rockwood ch. 45', 'McRae ch. 13'],
  basis: 'McRae 4e ch. 13 (Hand: general principles and immobilization). Cross-checked against Rockwood and Green 10e ch. 45 and the Handbook of Fractures 6e (see the cross-check sections)',
  tagline: 'Check rotation and tendons first. Splint with the knuckles at 90° and the finger joints straight.',
  stats: [
    ['90°', 'MCP flexion in the position of safety (fingers straight)', 'op', 'McRae ch. 13.'],
    ['4 seconds', 'Wet a plaster slab in tepid water', 'info', 'McRae ch. 13.'],
    ['8 layers', 'Hand slab thickness (8 to 10 cm wide)', 'info', 'McRae ch. 13.'],
    ['72 hours', 'Soft tissue contraction begins: start motion by then', 'warn', 'Handbook of Fractures ch. 24.']
  ],
  look: [
    ['Fingers at rest fall in a cascade. A straight finger with the wrist extended means a flexor tendon injury.', 'McRae ch. 13, Fig. 13.4.'],
    ['Rotation: flexed fingers should point at the scaphoid; if they cannot flex, check nail alignment.', 'McRae ch. 13, Fig. 13.6.'],
    'Wound type: glass, fight bite, crush, penetrating'
  ],
  act: [
    ['Test each tendon: FDP bends the distal joint alone, FDS bends the proximal joint with the neighbours held straight.', 'McRae ch. 13, Fig. 13.5.'],
    ['Hand series (PA, oblique, lateral) or finger views (PA and lateral) of the single digit.', 'McRae ch. 13.'],
    ['Splint in the position of safety; high-elevation sling, not a broad arm sling or collar and cuff.', 'McRae ch. 13.']
  ],
  flags: [
    ['Rotational deformity needs early recognition: it is easy to miss on X-ray.', 'McRae ch. 13.'],
    ['A small wound over the knuckle after a punch is a tooth injury until proved otherwise.', 'McRae ch. 13.']
  ],
  numbers: ['MCPJ 90°, IPJ straight, wrist slightly extended', 'Slab: tip of middle finger to mid-forearm', 'Mallet splint: tip rests on a table during changes'],
  key: [
    ['Collateral ligaments are longest at 90° MCP flexion and in IPJ extension: immobilise there or the joints stiffen.', 'McRae ch. 13.'],
    ['Each finger has a name: thumb, index, middle, ring, little.', 'McRae ch. 13.'],
    ['Check the neurovascular state of both sides of each digit.', 'McRae ch. 13.']
  ],
  glance: [
    sequence('Hand assessment', 'History: hand dominance, job, wound type', 'Look: cascade, rotation', 'Move: FDP, FDS, extension', 'Feel: bones, joints', 'Digital nerves and capillary refill', 'X-ray series'),
    cards('Splints', ['Mallet splint', 'DIPJ straight', 'Tip on a table at changes', 'info'], ['Buddy strap', 'Stable fractures, IPJ dislocations', 'Gauze between fingers', 'info'], ['Hand slab', 'Position of safety', 'Wool around the slab', 'op']),
    dodont(['Name the finger', 'Remove rings before swelling', 'Elevate high with active shoulder and elbow movement'], ['Use a broad arm sling', 'Splint with straight knuckles', 'Treat a knuckle cut as a simple laceration'])
  ],
  mistakes: [
    ['Splinting with straight knuckles', 'The collateral ligaments shorten and the joints become permanently stiff.', 'Hold the MCP joints at 90° and the IPJs straight (McRae ch. 13).'],
    ['Missing rotation', 'It may not show on the X-ray.', 'Flex the fingers and see if they point toward the scaphoid; compare nails (McRae ch. 13).'],
    ['Letting the hand hang in a collar and cuff', 'The hand swells and the wrist is constricted.', 'High-elevation sling or hold the hand on the opposite shoulder (McRae ch. 13).']
  ],
  from: 'McRae 4e ch. 13; Handbook of Fractures 6e ch. 24.',
  refs: ['rg10-ch45', 'koval-hof6', 'mcrae4-c13'],
  verify: ['ATLS is not among our sources.', 'McRae ch. 13 and Handbook of Fractures 6e ch. 24 were used. Antibiotic choice for bite wounds follows local protocol.', 'Rockwood and Green 10e ch. 45 was read for the key facts in the Rockwood section; where it differs from McRae both numbers are shown. Not every sentence of the chapter was compared.'],
  parts: [
    { id: 'exam', title: 'Examine the hand', refs: ['mcrae4-c13'], blocks: [
      quickFig('tr-ha-casc', 'The hand cascade: at rest, with wrist extension and wrist flexion. A flexor tendon injury leaves a finger straight.', C('13.4', '269')),
      fig('tr-ha-tendon', 'Flexor tendon assessment: FDP bends the distal joint; FDS bends the proximal joint with the other fingers held straight.', C('13.5', '269')),
      fig('tr-ha-rot', 'Rotational assessment: flexed fingers point toward the scaphoid; nails line up in the position of safety.', C('13.6', '269')),
      facts(
        ['Ask about dominance, work and hobbies, and what caused the injury.', 'McRae ch. 13.'],
        ['Glass wounds look benign but the soft tissue injury can be significant; only bone stops glass.', 'McRae ch. 13.'],
        ['A tooth injury over the MCP joint looks harmless with the fingers straight; the fist shows the true depth into the extensor hood and joint.', 'McRae ch. 13.'],
        ['Check sensation along the radial and ulnar borders of each digit and nailbed capillary refill.', 'McRae ch. 13.']
      )
    ] },
    { id: 'xray', title: 'X-rays', refs: ['mcrae4-c13'], blocks: [
      fig('tr-ha-handxr', 'Hand series: PA, oblique and lateral views.', C('13.7', '270')),
      fig('tr-ha-fingerxr', 'Finger series: PA and lateral of the single digit.', C('13.8', '270')),
      p('Take specific finger views for a phalangeal injury. The hand series lies palm down, in mid-pronation and with the ulnar side down (McRae ch. 13).')
    ] },
    { id: 'splint', title: 'Splints', refs: ['mcrae4-c13'], blocks: [
      fig('tr-ha-safety', 'Position of safety: 90° at the MCP joints, interphalangeal joints straight, wrist slightly extended.', C('13.11', '272')),
      fig('tr-ha-mallet-sp', 'Mallet splint. Rest the fingertip on a flat surface while changing the tape.', C('13.9', '271')),
      fig('tr-ha-buddy', 'Buddy strapping with a gauze pad between the fingers and zinc oxide tape above and below the IPJs.', C('13.10', '271')),
      fig('tr-ha-malleable', 'Malleable (Zimmer) splint: the right-angle bend sits at the transverse palmar crease.', C('13.12', '272')),
      fig('tr-ha-volar', 'Volar hand slab in six steps: prepare, wet, girder, apply, bandage, appraise.', C('13.13', '273')),
      fig('tr-ha-thumbslab', 'Thumb slab: from the base of the thumbnail to mid-forearm, as if holding a glass.', C('13.14', '274')),
      facts(
        ['Slab length: tip of the middle finger to mid-forearm; apply wool around the slab, not the hand, then wet it for 4 seconds and add a girder.', 'McRae ch. 13.'],
        ['Check the first web space for rubbing, rotation, capillary refill and sensation afterwards.', 'McRae ch. 13.'],
        ['Ulnar slab: a narrower strip for little or ring finger and metacarpal injuries.', 'McRae ch. 13.']
      ),
      link('/topic/trauma-slab-upper-guide', 'Upper limb slabs: arm backslab and more')
    ] },
    { id: 'rockwood', title: 'Cross-check: Rockwood and Green 10e', refs: ['rg10-ch45', 'koval-hof6'], blocks: [
      table('Rockwood and Green against this page', ['Point', 'Rockwood and Green 10e', 'This page (McRae)'], [
        ['Rotation', 'A spiral fracture of a digit often needs surgery because of malrotation; malrotation over 10° is not tolerated by any digit', 'Check rotation and tendons first. Same'],
        ['X-ray views', 'A 30° pronated lateral view is needed for the ring and small finger metacarpals; a semi-pronated PA shows the ulnar side of the hand', 'Specific finger views and a hand series. Same']
      ], RG10_CH(45, 'Hand Fractures and Dislocations', 'Michael B. Gottschalk, Philipp N. Streubel, Marco Rizzo, and John T. Capo')),
      warn('Not compared: The splint position of safety (MCP 90°, IP straight) was not found in the Rockwood chapter text we searched; it stays with McRae and the Handbook.')
    ] },
    { id: 'koval', title: 'Cross-check: Handbook of Fractures 6e', refs: ['koval-hof6', 'mcrae4-c13'], blocks: [
      table('Handbook of Fractures against McRae', ['Point', 'Handbook of Fractures', 'McRae'], [
        ['Protected position', 'MCP flexion over 70°', 'MCP 90°, IPJ straight, wrist slightly extended'],
        ['Rotation', 'Fingers point to the scaphoid tubercle; tenodesis in an unconscious patient; 10° rotation can cause 2 cm of overlap', 'Fingers point to the scaphoid; check nails'],
        ['Timing', 'Soft tissue contraction from about 72 hours; start motion by then', 'Early mobilisation'],
        ['Buddy taping', 'Not for the first treatment of diaphyseal or unstable articular fractures; fine for rehabilitation', 'Used for simple stable fractures and IPJ dislocations'],
        ['Open fractures', 'Swanson type I (clean) infection 1.4%; type II (bite, dirt, delay over 24 hours, systemic illness) 14%', 'Not graded'],
        ['Fight bite', 'Treat as contaminated; broad-spectrum antibiotics and debridement', 'Look for joint and extensor hood penetration']
      ], KOVAL_CH(24, 'Hand Fractures and Dislocations'))
    ] }
  ]
});

export const traumaMetacarpal = pack({
  id: 'trauma-metacarpal-guide', title: 'Metacarpal Fractures: Boxer, Shaft, Bennett and Rolando', place: 'traumaHand', updated: '2026-12-24',
  summary: 'Neck, shaft, base and thumb metacarpal fractures: what angulation is acceptable, rotation, wires and plates',
  aliases: ['metacarpal', 'boxer fracture', 'metacarpal neck', 'metacarpal shaft', 'Bennett fracture', 'Rolando fracture', 'thumb metacarpal', 'transverse wiring', 'intramedullary wire', 'mini plate', 'carpometacarpal', 'hand fracture', 'metacarpal head'],
  badges: ['Rockwood ch. 45', 'McRae ch. 13'],
  basis: 'McRae 4e ch. 13 (Metacarpal fractures). Cross-checked against Rockwood and Green 10e ch. 45 and the Handbook of Fractures 6e (see the cross-check sections)',
  tagline: 'Angulation is forgiven in the ring and little fingers. Rotation is not forgiven anywhere.',
  stats: [
    ['20°', 'Accepted angulation, index and middle metacarpal neck', 'info', 'McRae ch. 13.'],
    ['45°', 'Accepted angulation, ring and little metacarpal neck', 'info', 'McRae ch. 13.'],
    ['3 weeks', 'Splint after a closed reduction; thumb wires out at 3 weeks', 'info', 'McRae ch. 13.'],
    ['6 weeks', 'Bennett cast if minimally displaced', 'info', 'McRae ch. 13.']
  ],
  look: [
    ['Punch or axial load; swelling over the metacarpal; dorsal angulation.', 'McRae ch. 13.'],
    ['Rotation: fingers must not cross when flexed. Spiral fractures of the index and little metacarpals rotate most.', 'McRae ch. 13.'],
    'Check the thumb for Bennett and Rolando'
  ],
  act: [
    ['Neck and shaft: more than the accepted angulation can be corrected under a metacarpal block.', 'McRae ch. 13.'],
    ['Splint in the position of safety and give a high-elevation sling. Follow up in fracture clinic.', 'McRae ch. 13.'],
    ['Open, grossly displaced, comminuted or rotated: orthopaedic referral.', 'McRae ch. 13.']
  ],
  flags: [
    ['Residual angulation over 20° or any rotational deformity: orthopaedic review.', 'McRae ch. 13.'],
    ['Finger base fractures can hide CMC dislocation, often with the hamate.', 'McRae ch. 13.']
  ],
  numbers: ['Neck: 20° index/middle, 45° ring/little', 'Shaft: 20° dorsal angulation', 'Bennett: wire at 3 weeks'],
  key: [
    ['Rotational deformity that blocks a fist needs surgery.', 'McRae ch. 13.'],
    ['Spiral fractures shorten and rotate.', 'McRae ch. 13.'],
    ['Plates can cause extensor tendon adhesion.', 'McRae ch. 13.']
  ],
  glance: [
    cards('Metacarpal', ['Neck (boxer)', 'Fifth neck, dorsal angulation', 'Block, reduce if over limits', 'info'], ['Shaft', 'Transverse or spiral', 'Watch rotation', 'warn'], ['Bennett', 'Thumb base, partial articular', 'Wire it', 'op'], ['Rolando', 'Complete articular', 'Unstable: wire it', 'op']),
    dodont(['Examine for rotation', 'Immobilise in the position of safety', 'Wire thumb base fractures'], ['Accept scissoring of the fingers', 'Leave a spiral fracture without review', 'Forget the CMC joint at the base'])
  ],
  mistakes: [
    ['Ignoring rotation', 'A rotated metacarpal scissors the fingers.', 'Check flexed fingers and operate for evident rotation (McRae ch. 13).'],
    ['Reducing a small angulation', 'The ring and little finger carpometacarpal joints compensate.', 'Accept up to the stated angles (McRae ch. 13).'],
    ['Treating a Bennett as a minor thumb injury', 'The shaft pulls away from the volar lip fragment.', 'Reduce with traction and pressure; wire (McRae ch. 13).']
  ],
  from: 'McRae 4e ch. 13; Handbook of Fractures 6e ch. 24.',
  refs: ['rg10-ch45', 'koval-hof6', 'mcrae4-c13'],
  verify: ['ATLS is not among our sources.', 'McRae ch. 13 and Handbook of Fractures 6e ch. 24 were used. The two books give different acceptable angles (both shown).', 'Rockwood and Green 10e ch. 45 was read for the key facts in the Rockwood section; where it differs from McRae both numbers are shown. Not every sentence of the chapter was compared.'],
  parts: [
    { id: 'neck', title: 'Neck and shaft', refs: ['mcrae4-c13'], blocks: [
      quickFig('tr-ha-boxer', 'Boxer fracture: fifth metacarpal neck fracture.', C('13.15', '275')),
      fig('tr-ha-mcred', 'Neck and shaft reduction: flex the MCP joint and push on the metacarpal head through the proximal phalanx.', C('13.16', '275')),
      fig('tr-ha-shaft', 'Shaft fracture patterns: A transverse, B spiral.', C('13.17', '276')),
      facts(
        ['Head fractures often have a small osteochondral chip and need no reduction; refer open or displaced ones.', 'McRae ch. 13.'],
        ['Neck: 20° accepted in index and middle, 45° in ring and little.', 'McRae ch. 13.'],
        ['Shaft: up to 20° of dorsal angulation can be accepted, more in ring and little fingers and non-manual workers.', 'McRae ch. 13.'],
        ['A closed reduction needs 3 weeks in a splint before motion.', 'McRae ch. 13.']
      ),
      ifthen('Surgery for shaft fractures', [
        ['Unacceptable angulation or evident rotation', 'Operate', 'McRae ch. 13.'],
        ['Transverse and spiral patterns', 'Transverse K-wires splinting to the next ray; or longitudinal K-wires', 'McRae ch. 13.'],
        ['Cannot reduce or hold', 'Mini-plate through a longitudinal incision beside the extensor tendon', 'McRae ch. 13.']
      ]),
      fig('tr-ha-tkw', 'Transverse K-wire technique.', C('13.18', '277')),
      fig('tr-ha-tkw2', 'Transverse K-wires: a shortened and angulated fifth metacarpal, then stabilised by wires to the fourth.', C('13.19', '277')),
      fig('tr-ha-longkw', 'Longitudinal intramedullary K-wire.', C('13.20', '277')),
      fig('tr-ha-plate', 'Metacarpal plating: displaced fourth metacarpal fixed with a dorsal hand plate.', C('13.21', '278'))
    ] },
    { id: 'base', title: 'Base and thumb', refs: ['mcrae4-c13'], blocks: [
      p('Finger metacarpal base fractures follow axial loading, usually fourth and fifth rays. Displaced fractures with CMC dislocation are treated by closed reduction and K-wire fixation (McRae ch. 13).'),
      fig('tr-ha-bennett', 'Bennett fracture: the volar lip stays with the trapezium while the shaft is pulled proximally by abductor pollicis longus and adducted by adductor pollicis.', C('13.22', '279')),
      fig('tr-ha-rolando', 'Rolando fracture: a complete articular fracture, usually highly unstable.', C('13.23', '279')),
      fig('tr-ha-benkw', 'Bennett reduction: longitudinal traction with direct pressure over the metacarpal base, then K-wire.', C('13.24', '280')),
      fig('tr-ha-benkw2', 'Bennett fixation with a transverse and a transfixion wire; one is usually enough.', C('13.25', '280')),
      ifthen('Thumb metacarpal base', [
        ['Extra-articular, transverse or short oblique', 'Stable; modest angulation needs no reduction (the trapeziometacarpal joint compensates)', 'McRae ch. 13.'],
        ['Minimally displaced Bennett', 'Thumb slab or removable splint; Bennett cast for 6 weeks', 'McRae ch. 13.'],
        ['Displaced Bennett or Rolando', 'Closed reduction and K-wire; thumb immobilised 3 weeks, wires out in clinic', 'McRae ch. 13.']
      ])
    ] },
    { id: 'rockwood', title: 'Cross-check: Rockwood and Green 10e', refs: ['rg10-ch45', 'koval-hof6'], blocks: [
      table('Rockwood and Green against this page', ['Point', 'Rockwood and Green 10e', 'This page (McRae)'], [
        ['Neck fractures', 'Fifth metacarpal neck most common; the index tolerates the least angulation, the small finger up to 50°; treat without surgery if within tolerance; fix if angulation exceeds it or there is shortening or malrotation (percutaneous pins or intramedullary screw)', '20° index and middle, 45° ring and little (McRae). Handbook: 30° and 40° for 4th and 5th. Rockwood: up to 50° in the small finger'],
        ['Shaft fractures', 'Sagittal angulation tolerated less moving from ulnar to radial: index and middle about 10°, ring about 25°, small finger up to 45°; more proximal fractures tolerate less', 'Up to 20° accepted, more in ring and little (McRae). Handbook: operate over 10° (2nd, 3rd) or over 20° (4th, 5th). Rockwood agrees with the Handbook'],
        ['Rotation', 'Least tolerated deformity: over 10° (a finger crossing or impinging on its neighbour) needs surgery; no digit tolerates it', 'Any rotational deformity: review. Handbook: about 10° is the upper limit'],
        ['Extensor lag', 'Extensor lag becomes a problem with more than 6 mm of shortening', 'Not stated'],
        ['Thumb base', 'Bennett: intra-articular base fracture with a volar piece held by the palmar oblique ligament; Rolando: Y-type split, higher energy', 'Bennett and Rolando described. Same'],
        ['View', 'A 30° pronated lateral is needed for the ring and small finger metacarpals', 'Handbook: true lateral and 30° pronated lateral. Same']
      ], RG10_CH(45, 'Hand Fractures and Dislocations', 'Michael B. Gottschalk, Philipp N. Streubel, Marco Rizzo, and John T. Capo')),
      warn('Not compared: Thumb base treatment (wires against screws) was not compared line by line.')
    ] },
    { id: 'koval', title: 'Cross-check: Handbook of Fractures 6e', refs: ['koval-hof6', 'mcrae4-c13'], blocks: [
      table('Handbook of Fractures against McRae', ['Point', 'Handbook of Fractures', 'McRae'], [
        ['Neck angulation', 'Under 10° for 2nd and 3rd; under 30° and 40° for 4th and 5th', '20° index and middle; 45° ring and little'],
        ['Shaft angulation', 'Operate for dorsal angulation over 10° (2nd and 3rd) or over 20° (4th and 5th)', 'Up to 20° accepted; more in ring and little'],
        ['Rotation', 'Not tolerated; about 10° is the upper limit (up to 2 cm overlap)', 'Evident rotation needs surgery'],
        ['Head fractures', 'Most need anatomic reduction; K-wires or headless screws', 'No reduction for small chips'],
        ['Thumb extra-articular', '30° to 40° of angulation is tolerated', 'Modest angulation compensated by the TMJ'],
        ['Reverse Bennett', 'Fifth metacarpal base fracture-dislocation; ECU pulls the shaft proximally; needs surgery', 'Not described'],
        ['Finger CMC injury', 'Get a true lateral and a 30° pronated lateral; CT if hamate involved', 'Look for hamate fracture; K-wire if displaced']
      ], KOVAL_CH(24, 'Hand Fractures and Dislocations'))
    ] }
  ]
});

export const traumaPhalanxDislocation = pack({
  id: 'trauma-phalanx-dislocation-guide', title: 'Phalanx Fractures, Mallet, Gamekeeper and Finger Dislocations', place: 'traumaHand', updated: '2026-12-24',
  summary: 'Phalangeal fractures, mallet and rugger jersey finger, tuft fracture, thumb ulnar collateral ligament, MCP, PIP and DIP dislocations, central slip',
  aliases: ['phalanx fracture', 'mallet finger', 'rugger jersey finger', 'tuft fracture', 'gamekeeper thumb', 'skier thumb', 'Stener lesion', 'MCP dislocation', 'PIP dislocation', 'DIP dislocation', 'boutonniere', 'central slip', 'swan neck', 'volar plate', 'finger sprain', 'Brunner cast', 'stepladder'],
  badges: ['Rockwood ch. 45', 'McRae ch. 13'],
  basis: 'McRae 4e ch. 13 (Phalangeal fractures; mallet, rugger jersey, dislocations). Cross-checked against Rockwood and Green 10e ch. 45 and the Handbook of Fractures 6e (see the cross-check sections)',
  tagline: 'Most are managed with a splint. Look for the finger that cannot bend its tip, the unstable thumb, and the PIP joint "sprain".',
  stats: [
    ['6 weeks', 'Continuous mallet splint, then 2 weeks of night and sport splinting', 'op', 'McRae ch. 13.'],
    ['3 weeks', 'Brunner cast for thumb ulnar collateral ligament injury', 'info', 'McRae ch. 13.'],
    ['6 weeks', 'Extension splint for a central slip injury, PIPJ straight', 'op', 'McRae ch. 13.'],
    ['40%', 'Volar lip fracture beyond which a blocking wire is considered', 'warn', 'McRae ch. 13.']
  ],
  look: [
    ['Cannot actively flex the tip: rugger jersey (FDP avulsion). Drooped tip: mallet.', 'McRae ch. 13.'],
    ['Thumb pinch weak and joint opens on radial stress: ulnar collateral ligament.', 'McRae ch. 13.'],
    'A finger sprain that was reduced on the pitch'
  ],
  act: [
    ['Lateral X-ray for every PIP or DIP injury; repeat after reduction.', 'McRae ch. 13.'],
    ['Reduce under a ring or metacarpal block; buddy strap stable joints 2 weeks.', 'McRae ch. 13.'],
    ['Rugger jersey, irreducible, incongruent or unstable: orthopaedics.', 'McRae ch. 13.']
  ],
  flags: [
    ['Dimple in the palm and incongruent joint: volar plate in the MCP joint.', 'McRae ch. 13.'],
    ['Rugger jersey fragment can retract to the palm; look at the lateral view.', 'McRae ch. 13.']
  ],
  numbers: ['Mallet: keep the tip straight at all times', 'PIPJ dislocation: buddy strap 2 weeks', 'Bony rugger jersey: operate'],
  key: [
    ['A mallet splint must keep the DIP joint straight, even for cleaning.', 'McRae ch. 13.'],
    ['A central slip injury only shows with the PIPJ flexed to 90° and weak extension.', 'McRae ch. 13.'],
    ['Start with the uninjured thumb to judge normal looseness.', 'McRae ch. 13.']
  ],
  glance: [
    cards('Finger injuries', ['Mallet', 'Extensor avulsion, tip droops', 'Splint straight 6 weeks', 'info'], ['Rugger jersey', 'FDP avulsion, cannot bend tip', 'Surgery', 'warn'], ['PIPJ', 'Common dislocation, dorsal', 'Reduce, buddy strap', 'info'], ['Gamekeeper', 'Thumb UCL tear', 'Test with stress; cast or repair', 'op']),
    dodont(['Check congruence on the lateral X-ray', 'Test thumb UCL against the other side', 'Keep the mallet tip extended'], ['Call a dislocated PIPJ a sprain without X-ray', 'Let the DIP droop during a splint change', 'Pull hard on an MCP dislocation'])
  ],
  mistakes: [
    ['Missing a central slip injury', 'A boutonniere deformity develops in days or weeks.', 'Test extension with the PIPJ at 90° and splint the PIPJ straight for 6 weeks (McRae ch. 13).'],
    ['Letting the mallet finger flex during care', 'The tendon heals long.', 'Rest the tip on a table and keep it straight (McRae ch. 13).'],
    ['Stressing the injured thumb first', 'There is normal laxity; you will misjudge it.', 'Compare with the uninjured side (McRae ch. 13).']
  ],
  from: 'McRae 4e ch. 13; Handbook of Fractures 6e ch. 24.',
  refs: ['rg10-ch45', 'koval-hof6', 'mcrae4-c13'],
  verify: ['ATLS is not among our sources.', 'McRae ch. 13 and Handbook of Fractures 6e ch. 24 were used.', 'Rockwood and Green 10e ch. 45 was read for the key facts in the Rockwood section; where it differs from McRae both numbers are shown. Not every sentence of the chapter was compared.'],
  parts: [
    { id: 'frac', title: 'Phalanx fractures and the fingertip', refs: ['mcrae4-c13'], blocks: [
      quickFig('tr-ha-mallet', 'Mallet finger: soft tissue mallet and bony mallet (fracture of the distal phalanx).', C('13.29', '282')),
      fig('tr-ha-p1red', 'Proximal phalanx reduction: a pen in the web space acts as a fulcrum; buddy strap the same two fingers.', C('13.26', '280')),
      fig('tr-ha-phscrew', 'Unstable oblique extra-articular phalangeal fracture fixed with a lag screw.', C('13.27', '281')),
      fig('tr-ha-pilon', 'Comminuted intra-articular (pilon) fracture and spanning external fixation.', C('13.28', '281')),
      fig('tr-ha-rugger', 'Rugger jersey finger: the retracted fragment and the defect at the base of the distal phalanx.', C('13.30', '282')),
      ifthen('Phalanx decisions', [
        ['Extra-articular undisplaced', 'Buddy strap for 3 weeks then early motion', 'McRae ch. 13.'],
        ['Persistent angulation or rotation', 'Wires, screws or small plates', 'McRae ch. 13.'],
        ['Intra-articular minimally displaced', 'Buddy strap 3 to 4 weeks', 'McRae ch. 13.'],
        ['Intra-articular displaced', 'Wires, screws or T-plates; pilon: traction or mini external fixator', 'McRae ch. 13.'],
        ['Mallet, joint congruent', 'Continuous extension splint 6 weeks, then night and sport 2 weeks', 'McRae ch. 13.'],
        ['Mallet with a big fragment and DIPJ subluxed', 'Dorsal blocking wire (with or without a transfixion wire) 4 weeks', 'McRae ch. 13.'],
        ['Rugger jersey', 'Surgery: screws, plate or suture (anchor or over a button)', 'McRae ch. 13.'],
        ['Tuft fracture', 'Mallet splint for comfort; drain a painful subungual haematoma', 'McRae ch. 13.']
      ])
    ] },
    { id: 'disloc', title: 'Dislocations and the thumb', refs: ['mcrae4-c13'], blocks: [
      fig('tr-ha-ucl', 'Testing the thumb ulnar collateral ligament: stabilise the metacarpal and apply a radial force; compare with the other side.', C('13.31', '283')),
      fig('tr-ha-stener', 'Stener lesion: the torn ligament lies on the adductor pollicis aponeurosis and cannot heal.', C('13.32', '284')),
      fig('tr-ha-mcpd', 'MCP joint dislocation: simple (A), reduction (B), complex with volar plate interposed (C).', C('13.33', '284')),
      fig('tr-ha-pip-xr', 'Stepladder finger: dislocations of the distal and proximal interphalangeal joints.', C('13.34', '285')),
      fig('tr-ha-pip-red', 'PIPJ reduction: longitudinal traction and flexion with pressure over the phalangeal base.', C('13.35', '285')),
      fig('tr-ha-dip', 'DIPJ dislocation.', C('13.36', '286')),
      table('Which joint, which treatment', ['Injury', 'ED and clinic management'], [
        ['Thumb UCL (gamekeeper)', 'Sprain if firm end point; Brunner cast 3 weeks; surgery for a large fragment, persistent laxity or Stener lesion'],
        ['MCP dislocation', 'Reduce under a metacarpal block (gentle traction, flex wrist and finger, push the phalangeal base); buddy strap 2 weeks; open reduction if the volar plate blocks'],
        ['PIPJ dislocation', 'Reduce under a ring block; buddy strap 2 weeks; blocking splint 6 weeks if dorsal subluxation; blocking K-wire if volar lip fracture is over 40%'],
        ['Central slip', 'PIPJ extension splint 6 weeks; keep bending the DIPJ'],
        ['DIPJ', 'Closed reduction under digital block; mallet splint 3 weeks; K-wire if unstable'],
        ['CMC dislocation', 'Often with hamate or metacarpal base fracture; K-wire if displaced']
      ], 'Courtesy: McRae 4e ch. 13, Dislocations.')
    ] },
    { id: 'rockwood', title: 'Cross-check: Rockwood and Green 10e', refs: ['rg10-ch45', 'koval-hof6'], blocks: [
      table('Rockwood and Green against this page', ['Point', 'Rockwood and Green 10e', 'This page (McRae)'], [
        ['Mallet fracture', 'Splint with the DIP fully extended for 6 weeks; no splint is shown to be better; check X-ray after splinting; transarticular K-wire if the joint subluxates or the patient cannot do 6 weeks of splinting', 'Continuous splint 6 weeks, then night and sport 2 weeks (McRae). Handbook: 3 weeks. Rockwood agrees with 6 weeks'],
        ['PIP volar base fracture', 'Over 40% of the articular surface: increasing risk of dorsal instability and operation; 30% to 50% is tenuous, over 50% unstable. Stable in under 30° of flexion: dorsal extension-blocking splint; volar base 3 weeks in a dorsal blocking splint', 'Blocking K-wire if the volar lip is over 40%. Same threshold'],
        ['Dorsal PIP dislocation', 'Reduce, then buddy strap or splint for a short period; closed injuries seen beyond 1 to 3 weeks are less likely to reduce; chronic after about 3 weeks', 'Buddy strap 2 weeks. Handbook: chronic after 3 weeks. Same'],
        ['DIP dislocation', 'Reduced; volar gutter splint in 20° flexion for dorsal dislocations or straight for volar for 2 weeks, then 2 weeks of an extension splint in 20° flexion; pins out at 4 weeks', 'Closed reduction, splint 3 weeks (Handbook). Similar'],
        ['Gamekeeper thumb', 'Complete tear has no end point; test in 30° to 40° of flexion; 15° more laxity than the other side is significant; a Stener lesion needs surgery and MRI or ultrasound when suspected', 'Complete if opens over 30° or 15° more than the other side (Handbook); Brunner cast 3 weeks if sprain. Same 15° rule'],
        ['Distal and middle phalanx fractures', 'Tuft, shaft and dorsal base fractures: volar splint for 4 weeks; middle phalanx neck and condyle: closed or pinned, pins out 4 to 5 weeks; mild shortening or angulation of the shaft in a buddy tape is accepted; malrotation is not', 'Buddy strap 3 to 4 weeks. Same direction']
      ], RG10_CH(45, 'Hand Fractures and Dislocations', 'Michael B. Gottschalk, Philipp N. Streubel, Marco Rizzo, and John T. Capo')),
      warn('Not compared: Sling and position for individual injuries are not repeated in Rockwood.')
    ] },
    { id: 'koval', title: 'Cross-check: Handbook of Fractures 6e', refs: ['koval-hof6', 'mcrae4-c13'], blocks: [
      table('Handbook of Fractures against McRae', ['Point', 'Handbook of Fractures', 'McRae'], [
        ['Thumb MCP collateral', 'Complete injury if it opens over 30°, or over 15° more than the other side, at 30° flexion: surgery; partial: spica 6 weeks', 'Brunner cast 3 weeks; surgery for fragment or persistent laxity'],
        ['MCP dislocation', 'Reduce with hyperextension, then translate and flex; avoid excessive longitudinal traction; sesamoid in the joint = complex dislocation', 'Gentle traction; irreducible means open reduction'],
        ['PIPJ', 'Often missed as a sprain; 50% in the long finger; lateral view congruence is key; volar dislocations need 4 to 6 weeks extension splinting plus night splinting 2 weeks', 'Buddy strap 2 weeks; central slip splint 6 weeks'],
        ['DIPJ', 'Chronic after 3 weeks; unstable dorsal: 20° flexion for up to 3 weeks; K-wire for recurrent instability', 'Mallet splint 3 weeks'],
        ['Complications', 'Malunion, nonunion, infection, MCP extension contracture if splinted wrong, stiffness from tendon adherence', 'Stiffness, contracture']
      ], KOVAL_CH(24, 'Hand Fractures and Dislocations'))
    ] }
  ]
});

export const traumaHandSoft = pack({
  id: 'trauma-hand-soft-tissue-guide', title: 'Hand Tendons, Fingertips and Infections', place: 'traumaHand', updated: '2026-12-24',
  summary: 'Extensor and flexor tendon injury, nailbed repair, paronychia and felon, Kanavel signs and flexor sheath infection, septic joint, trigger finger',
  aliases: ['flexor tendon injury', 'extensor tendon injury', 'zones of injury', 'Brunner incision', 'Adelaide suture', 'nailbed', 'subungual haematoma', 'paronychia', 'felon', 'Kanavel signs', 'flexor sheath infection', 'fight bite', 'septic arthritis hand', 'trigger finger'],
  badges: ['Rockwood ch. 45', 'McRae ch. 13'],
  basis: 'McRae 4e ch. 13 (Soft tissue injuries and infections of the hand). Cross-checked against Rockwood and Green 10e ch. 45 and the Handbook of Fractures 6e (see the cross-check sections)',
  tagline: 'Flexor sheath infection and flexor tendon division are not for the ED. Refer early.',
  stats: [
    ['50%', 'Extensor tendon division above which you refer', 'warn', 'McRae ch. 13.'],
    ['4 weeks', 'Extension splint after extensor repair', 'info', 'McRae ch. 13.'],
    ['4', 'Kanavel signs', 'warn', 'McRae ch. 13.'],
    ['4 weeks', 'Nail kept as a spacer, then discarded', 'info', 'McRae ch. 13.']
  ],
  look: [
    ['Position of the hand at the time of injury; examine in that position so the skin and tendon wound line up.', 'McRae ch. 13.'],
    ['Active extension against resistance; flexion of FDP and FDS in each digit.', 'McRae ch. 13.'],
    'Digital nerve and artery injury is common with flexor injury'
  ],
  act: [
    ['Under 50% extensor division, no joint involvement: clean and suture the skin, no activity limits.', 'McRae ch. 13.'],
    ['Over 50% or joint penetrated: orthopaedics for formal exploration and irrigation.', 'McRae ch. 13.'],
    ['Flexor division: refer to orthopaedics or hand surgery; zone II is the most demanding.', 'McRae ch. 13.']
  ],
  flags: [
    ['Kanavel signs: urgent surgical drainage; do not start antibiotics before swabs are taken in theatre.', 'McRae ch. 13.'],
    ['Tooth wound: treat as highly contaminated.', 'McRae ch. 13.']
  ],
  numbers: ['Zones I to V flexor injury', 'Adelaide suture: 4 strands, 3/0 core, 5/0 epitendinous', 'Felon: incision 5 mm distal to the DIPJ crease'],
  key: [
    ['Incisions must not cross flexor creases directly: use Brunner incisions.', 'McRae ch. 13.'],
    ['Do not delay flexor sheath drainage: stiffness and adhesions follow.', 'McRae ch. 13.'],
    ['A nailbed injury with a tuft fracture is an open fracture.', 'McRae ch. 13.']
  ],
  glance: [
    cards('Kanavel', ['1', 'Fusiform swelling', 'Whole digit', 'warn'], ['2', 'Tenderness along the flexor sheath', 'Even at the sides', 'warn'], ['3', 'Flexed posture', 'Rests bent', 'warn'], ['4', 'Pain on passive extension', 'Severe', 'warn']),
    dodont(['Examine in the position of injury', 'Take swabs before antibiotics for deep infection', 'Use Brunner incisions'], ['Cross a flexor crease straight', 'Leave a sheath infection overnight', 'Start empirical antibiotics for septic joint before swabs'])
  ],
  mistakes: [
    ['Calling a partial extensor division with joint penetration trivial', 'Joint infection and extensor failure follow.', 'Explore and irrigate joint wounds (McRae ch. 13).'],
    ['Treating a flexor sheath infection as cellulitis', 'Adhesions and permanent stiffness.', 'Look for Kanavel signs; urgent referral (McRae ch. 13).'],
    ['Discarding the nail after nailbed repair', 'The nail is a useful dressing and spacer.', 'Clean it and replace it under the nail fold (McRae ch. 13).']
  ],
  from: 'McRae 4e ch. 13; Handbook of Fractures 6e ch. 24 (open injuries, bites).',
  refs: ['rg10-ch45', 'koval-hof6', 'mcrae4-c13'],
  verify: ['ATLS is not among our sources.', 'McRae ch. 13 was the main source. Handbook of Fractures 6e ch. 24 covers open fractures and bites only. Antibiotic regimens follow local protocol.', 'Rockwood and Green 10e ch. 45 was read for the key facts in the Rockwood section; where it differs from McRae both numbers are shown. Not every sentence of the chapter was compared.'],
  parts: [
    { id: 'tendon', title: 'Tendon injuries', refs: ['mcrae4-c13'], blocks: [
      quickFig('tr-ha-zones', 'Flexor tendon injury zones and the Brunner incision.', C('13.37', '287')),
      fig('tr-ha-adelaide', 'Adelaide four-strand core suture in steps.', C('13.38', '288')),
      facts(
        ['Extensor injuries under 50% not over a joint need no tendon repair; over 50% or joint penetration need exploration with a 5/0 non-absorbable suture and extension splinting for 4 weeks.', 'McRae ch. 13.'],
        ['Flexor repairs strength depends on the number of core strands. A 3/0 core with a 5/0 epitendinous suture is usual in zone II.', 'McRae ch. 13.'],
        ['Rehabilitation protects the repair with a dorsal splint and starts supervised early movement; complications are rupture and adhesion.', 'McRae ch. 13.']
      )
    ] },
    { id: 'tip', title: 'Fingertip injuries', refs: ['mcrae4-c13'], blocks: [
      fig('tr-ha-nail', 'Nail-tip anatomy: nail plate, nailbed, matrix, eponychium and hyponychium.', C('13.39', '289')),
      fig('tr-ha-nailrep', 'Nailbed repair in four steps: remove the nail, K-wire the fracture if needed, repair the nailbed with 6/0 absorbable suture, replace the nail.', C('13.40', '290')),
      ifthen('Fingertip', [
        ['Simple subungual haematoma', 'Trephine for relief; no ring block needed', 'McRae ch. 13.'],
        ['Nailbed laceration or root avulsion', 'Orthopaedic or hand surgery referral', 'McRae ch. 13.'],
        ['Nailbed injury with tuft fracture', 'Open fracture', 'McRae ch. 13.']
      ])
    ] },
    { id: 'infection', title: 'Hand infections', refs: ['mcrae4-c13'], blocks: [
      fig('tr-ha-felon', 'Fingertip infections: paronychia and felon drainage.', C('13.41', '291')),
      fig('tr-ha-kanavel', 'Kanavel signs of a flexor sheath infection: fusiform swelling, sheath tenderness, flexed posture, pain on passive extension.', C('13.42', '292')),
      facts(
        ['Paronychia: drain superficial pus with an 11 blade under ring block; oral antibiotics.', 'McRae ch. 13.'],
        ['Felon: pulp incision 5 mm distal to the DIPJ crease, break the septa with an artery clip.', 'McRae ch. 13.'],
        ['Flexor sheath infection is an emergency: drainage under general anaesthesia with irrigation through the sheath, wounds left open.', 'McRae ch. 13.'],
        ['Septic arthritis of a small hand joint cannot be aspirated; arthrotomy and lavage are usual.', 'McRae ch. 13.'],
        ['Trigger finger: swelling of the flexor tendon at the A1 pulley; non-urgent hand clinic referral.', 'McRae ch. 13.']
      )
    ] },
    { id: 'rockwood', title: 'Cross-check: Rockwood and Green 10e', refs: ['rg10-ch45', 'koval-hof6'], blocks: [
      table('Rockwood and Green against this page', ['Point', 'Rockwood and Green 10e', 'This page (McRae)'], [
        ['Fingertip with fracture', 'Disruption of the pulp and nail bed is frequent with distal phalanx fractures; a nail bed laceration gives direct access to the fracture; the nail plate often dislocates over the nail fold and the nail bed is repaired', 'Nailbed repair in four steps: remove the nail, wire the fracture if needed, repair the nailbed with 6/0 absorbable, replace the nail. Same idea']
      ], RG10_CH(45, 'Hand Fractures and Dislocations', 'Michael B. Gottschalk, Philipp N. Streubel, Marco Rizzo, and John T. Capo')),
      warn('Not compared: Tendon repair strands, felon and paronychia steps and the Swanson infection rates are not in Rockwood chapter 45 text we searched, so they stay with McRae and the Handbook.')
    ] },
    { id: 'koval', title: 'Cross-check: Handbook of Fractures 6e', refs: ['koval-hof6', 'mcrae4-c13'], blocks: [
      table('Handbook of Fractures against McRae', ['Point', 'Handbook of Fractures', 'McRae'], [
        ['Bite wounds', 'Short curved laceration over a joint is a tooth injury until proved otherwise; broad-spectrum antibiotics and debridement; animal bites also need cover for Pasteurella and Eikenella', 'Fight bite: look through a flexed fist'],
        ['Open hand fracture', 'Swanson I: infection 1.4%; II: 14%; primary fixation is not linked to more infection', 'Open fractures to orthopaedics'],
        ['Soft tissue', 'Not covered in the chapter', 'Tendon, nailbed, infection detailed']
      ], KOVAL_CH(24, 'Hand Fractures and Dislocations'))
    ] }
  ]
});
