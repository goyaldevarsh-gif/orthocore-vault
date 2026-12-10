import { fractureTopic } from './factory';

export const handFracture = fractureTopic({
  id: 'hand-fracture',
  title: 'Hand Fractures: Metacarpals, Thumb & Phalanges',
  summary: 'Rotation is the rule: check scissoring, accept limited angulation in the 4th and 5th metacarpals, fix Bennett and Rolando, and splint in the protected position with early motion.',
  aliases: ['metacarpal', 'boxer fracture', 'Bennett', 'Rolando', 'phalanx', 'mallet finger', 'jersey finger', 'PIP fracture dislocation', 'protected position', 'intrinsic plus', 'hand splint', 'CMC dislocation', 'malrotation'],
  region: 'Wrist & hand', order: 3, chapter: 'Ch. 24 Metacarpal and Phalangeal Fractures and Dislocations',
  related: ['wrist-hand-examination'],
  glance: [
    'Aim: stable fixation, no malrotation, and early finger motion. Hand fractures stiffen fast: avoid long immobilisation.',
    'Protected (intrinsic-plus) position: wrist extended, MCP joints flexed over 70 degrees, IP joints straight. It protects the collateral ligaments from shortening.',
    'Rotation matters more than angulation: 10 degrees of malrotation can cause up to 2 cm of finger overlap at the tip.'
  ],
  assess: [
    'Look at the fingers in flexion for scissoring or overlap and compare with the other hand; check nail plane alignment.',
    'Neurovascular: digital sensation and capillary refill; look for a fight-bite (tooth wound over a knuckle) and open wounds (follow the casualty pathway).',
    'X-ray: PA, true lateral and oblique of the hand or finger; a 30 degree pronated lateral for fifth CMC. Do not rely on a single oblique.'
  ],
  classify: { name: 'Site and stability', key: 'Head, neck (boxer), shaft, base; thumb: extra-articular, Bennett (partial articular), Rolando (comminuted/complete articular); phalanx: head, neck, shaft, base; intra- or extra-articular; open or closed.' },
  manage: {
    head: ['Injury', 'Usual treatment'],
    rows: [
      ['Metacarpal neck (boxer), acceptable angulation', 'Index and middle: under 10 degrees; ring up to about 30; little about 40 degrees. Splint in the protected position about 3 weeks, then buddy tape and motion. Reduce rotation.'],
      ['Metacarpal shaft, stable', 'Reduce and splint (central 3rd and 4th are more stable). Operative: any rotational deformity, dorsal apex angulation over 10 degrees (2nd, 3rd) or over 20 degrees (4th, 5th), unstable, multiple, open.'],
      ['Metacarpal head, displaced or intra-articular', 'ORIF with K-wires or headless screws; early motion.'],
      ['Thumb metacarpal shaft', 'Forgiving: 30 to 40 degrees of angulation is tolerated.'],
      ['Bennett and Rolando (thumb base)', 'Unstable: closed reduction with percutaneous pinning or ORIF (APL pulls the shaft proximal and radial; adductor pulls it into the palm).'],
      ['Finger CMC fracture-dislocation (including reverse Bennett of the 5th)', 'Pinning or ORIF; not holdable in a cast.'],
      ['Phalanx shaft, stable', 'Buddy tape or splint with early motion; unstable or displaced: pins or plate. Intra-articular displaced: ORIF or pinning.'],
      ['PIP fracture-dislocation', 'Under about 30 to 35% of the joint, stable: dorsal block splint and early motion with weekly lateral X-rays. 40% or more: unstable; dynamic external fixation, ORIF, volar plate or hemi-hamate arthroplasty (specialist).'],
      ['Mallet finger (dorsal lip or tendon)', 'Full-time extension splint of the DIP for 6 to 8 weeks; pinning for displaced base fractures with subluxation or if splinting is not tolerated.'],
      ['Volar lip avulsion (jersey finger)', 'Primary flexor digitorum profundus repair, especially with a large fragment.'],
      ['Distal phalanx tuft or shaft', 'Splint across the DIP (PIP free) 3 to 4 weeks; repair the nail bed.']
    ]
  },
  technique: [
    'Percutaneous pins (crossed, intramedullary or intermetacarpal) are used widely; plates or screws for long oblique or multiple fractures.',
    'Reduce a finger dislocation by flexing the joint; avoid strong longitudinal traction that can trap the volar plate.'
  ],
  aftercare: [
    'Start movement as early as stability allows (often within days); hand therapy for stiffness.',
    'Warn about stiffness and the 4th/5th knuckle loss ("loss of the knuckle") after boxer fractures.'
  ],
  complications: [
    'Stiffness and extensor lag, malunion with rotation, nonunion (rare), infection (especially fight-bite), CMC arthritis, tendon adhesions.'
  ],
  pitfalls: [
    'Missing malrotation because the fingers were not flexed on examination.',
    'Treating a fight bite as a simple boxer fracture.',
    'Immobilising with MCP joints extended (stiff, shortened collaterals).'
  ],
  quiz: [
    { q: 'A man punched a wall: boxer fracture of the fifth metacarpal with 35 degrees of neck angulation and no rotation. What is acceptable?', options: ['Up to about 40 degrees angulation is acceptable in the little finger', 'Always operate', 'Cast with fingers straight', 'Excision'], answer: 0, explain: 'The fifth metacarpal tolerates up to about 40 degrees; the index and middle only under 10.' },
    { q: 'What is the protected position of the hand?', options: ['Wrist extended, MCP joints flexed over 70 degrees, IP joints straight', 'Wrist flexed, fingers straight', 'Full fist', 'Wrist neutral, MCP extended'], answer: 0, explain: 'Keeps the collateral ligaments lengthened and reduces stiffness.' },
    { q: 'Thumb base: a fracture with the shaft pulled proximal and radial by APL, with a small volar lip fragment. What is it and how is it treated?', options: ['Bennett fracture: closed reduction and pinning or ORIF', 'Rolando: cast', 'Mallet finger', 'Boxer fracture'], answer: 0, explain: 'Bennett fractures are unstable and are fixed.' }
  ]
});
