import type { Topic } from '../types';

const MCRAE = (fig: string, page: string) => `Courtesy: White TO, Mackenzie SP. McRae’s Orthopaedic Trauma and Emergency Fracture Management, 4th ed. (Elsevier, 2024), Figure ${fig}, p. ${page}.`;

export const handFractures: Topic = {
  id: 'metacarpal-fracture',
  title: 'Hand Fractures and Finger Dislocations',
  area: 'trauma',
  category: 'upper-limb',
  region: 'Wrist & Hand',
  crumb: 'Trauma / Upper Limb / Wrist & Hand',
  summary: 'Metacarpal, thumb base, phalanx, mallet finger and finger joint injuries: accept or reduce, splint, and when to refer',
  aliases: ['metacarpal fracture', 'boxer fracture', 'boxers fracture', 'Bennett fracture', 'Rolando fracture', 'mallet finger', 'phalanx fracture', 'finger fracture', 'finger dislocation', 'PIP dislocation', 'MCP dislocation', 'gamekeeper thumb', 'skier thumb', 'rugger jersey finger', 'tuft fracture', 'buddy strapping', 'position of safety', 'hand splint', 'metacarpal block', 'boutonniere', 'central slip', 'rotational deformity'],
  status: 'full',
  review: { status: 'draft' },
  verify: [
    'No AAOS, ASSH-graded, BOA or NICE guideline was read for hand fractures; content is McRae 4e (book only), no evidence levels. Check ASSH and BSSH (BEST guidelines) for a graded source.',
    'All content is from one textbook chapter (McRae 4e, chapter 13, pp. 263–288). No ASSH, BSSH or other guideline was opened.',
    'Angulation limits (20° and 45°) are the book’s ED rules. Hand surgeons may accept different limits.',
    'Not covered: flexor tendon injuries, nailbed injuries, fight bite treatment, hand infections and the carpus. Fight bite is only named as a warning.',
    'Sedation or block doses are not given.'
  ],
  updated: '2026-12-11',
  badges: ['McRae 4e'],
  quickCard: {
    basis: 'McRae’s Orthopaedic Trauma and Emergency Fracture Management, 4th ed. (2024), chapter 13',
    look: [
      'Check rotation first: with fingers flexed, each finger points to the scaphoid. Compare the nails if a fist is not possible.',
      'Check skin (open fracture, fight bite over the knuckle), tendon function, capillary refill and the digital nerves on both sides of each finger.',
      'X-ray: PA, oblique and lateral of the hand; a true lateral of the finger for phalanx injuries.'
    ],
    act: [
      'Position of safety: MCP joints 90°, finger joints straight, wrist slightly extended.',
      'Accepted angulation, metacarpal neck: index and middle 20°, ring and little 45°. Shaft: 20° (more in ring and little).',
      'Any rotational deformity, open fracture, or an intra-articular fracture with displacement: refer to orthopaedics.',
      'Mallet finger with a congruent joint: continuous extension splint 6 weeks, then night and sport splint 2 more.',
      'Dislocated finger joint: reduce under a block, check X-ray, buddy strap 2 weeks.'
    ],
    flags: [
      'Spiral shaft fractures shorten and rotate. Index and little finger metacarpals rotate most.',
      'PIP injury: check the central slip (weak extension with the PIP flexed to 90°).'
    ],
    numbers: [
      'Bennett: 6 weeks splint if minimal displacement. Displaced: closed reduction and k-wire, thumb immobilised 3 weeks.'
    ]
  },
  keyPoints: [
    'Most hand fractures are stable and need a splint, early movement and a review at 1 week.',
    'Rotation is the key thing you cannot see on the X-ray. Always check it.',
    'Splint in the position of safety to avoid stiffness.',
    'Thumb base fractures: Bennett (partial joint) and Rolando (complete joint) are unstable and need k-wires if displaced.',
    'Mallet finger needs continuous splinting. Keep the tip straight even when changing tape.'
  ],
  refs: ['mcrae4-ch13'],
  sections: [
    {
      kind: 'fundamentals',
      quick: [
        { t: 'list', items: [
          'Most hand injuries are managed without surgery, with a simple splint.',
          'Ask about hand dominance, job, sport and previous hand problems (rheumatoid arthritis, psoriatic arthritis, gout).',
          'Crush: tuft fracture, subungual haematoma, nailbed injury.',
          'Twist or pull: tendon avulsions (mallet finger, rugger jersey finger), collateral ligament or volar plate avulsion, spiral fractures.',
          'Axial blow (ball on the tip): joint dislocation or articular fracture.',
          'Glass: the skin wound can look minor but the damage underneath is often large.',
          'Fight bite: a wound over the knuckle from a fist hitting a tooth. It looks minor with the hand straight. Flex the fingers into a fist and the deep wound shows.'
        ], always: true }
      ],
      refs: ['mcrae4-ch13']
    },
    {
      kind: 'evaluation',
      quick: [
        { t: 'pathway', id: 'hand-fracture-pathway', label: 'Hand or finger injury: step-by-step', always: true },
        { t: 'list', items: [
          'Look: bruising, swelling, wounds, deformity. Note the cascade: the normal, partly flexed position of the fingers at rest.',
          'Rotation: when the fingers are flexed each one should point to the scaphoid. If the patient cannot flex, look at the nails.',
          'Feel: tenderness, swelling, crepitus over each bone and joint.',
          'Move: ask the patient to flex and extend each finger. Loss of active movement means tendon division or pain from a joint injury or infection.',
          'Extensor tendons: ask for all fingers straight, palm down.',
          'Flexor tendons: FDP alone flexes the tip joint (hold the middle phalanx still). FDS alone flexes the proximal finger joint (hold the other fingertips straight).',
          'Stability: gently stress the joint and compare with the other side.',
          'Nerves and blood: check both sides of each digit (the larger volar digital nerves) and the nailbed capillary refill.'
        ], always: true },
        { t: 'figure', src: 'figures/mcrae-13-6-rotation.webp', caption: 'Rotation check: with the fingers flexed each finger points toward the scaphoid (A). If the patient cannot flex, look at the orientation of the nails (B).', credit: MCRAE('13.6', '269'), always: true }
      ],
      refs: ['mcrae4-ch13']
    },
    {
      kind: 'imaging',
      quick: [
        { t: 'list', items: [
          'Hand series: PA (hand flat, palm down), oblique (mid-pronation, shows subtle fractures) and lateral (ulnar side down).',
          'Finger injury: take a PA and a true lateral of the finger itself.',
          'Mallet fracture: repeat the X-ray in the splint to confirm the fragment is reduced.',
          'After a joint reduction: repeat X-ray to confirm congruence.',
          'Look at the lateral view for a fragment lost in the palm in rugger jersey finger.'
        ], always: true },
        { t: 'figure', src: 'figures/mcrae-13-15-boxer.webp', caption: 'Boxer’s fracture: fifth metacarpal neck.', credit: MCRAE('13.15', '275'), always: true }
      ],
      refs: ['mcrae4-ch13']
    },
    {
      kind: 'classification',
      quick: [
        { t: 'table', head: ['Injury', 'Type', 'Key feature'], rows: [
          ['Metacarpal neck', 'Often boxer’s (fifth)', 'Dorsal angulation, volar comminution'],
          ['Metacarpal shaft', 'Transverse or spiral', 'Spiral shortens and rotates'],
          ['Finger metacarpal base', 'Fourth and fifth rays most', 'Axial blow. CMC fracture-dislocation unstable'],
          ['Thumb metacarpal base, extra-articular', 'Transverse or short oblique', 'Relatively stable. Some angulation compensated at the joint'],
          ['Thumb metacarpal base, Bennett', 'Partial articular (small volar lip)', 'Shaft pulled proximally by abductor pollicis longus and into adduction by adductor pollicis'],
          ['Thumb metacarpal base, Rolando', 'Complete articular', 'Highly unstable'],
          ['Phalanx shaft', 'Extra-articular', 'Often stable'],
          ['Phalanx condylar', 'Intra-articular', 'Joint instability and displacement'],
          ['Distal phalanx', 'Mallet (tendon avulsion), rugger jersey (FDP avulsion), tuft (crush)', 'Mallet: droop of tip. Rugger jersey: cannot flex the tip']
        ], credit: 'McRae 4e, chapter 13, pp. 274–284. Summarised.', always: true },
        { t: 'figure', src: 'figures/mcrae-13-22-bennett.webp', caption: 'Bennett’s fracture: the volar lip stays with the trapezium while the shaft is pulled proximally and into adduction.', credit: MCRAE('13.22', '279'), always: true },
        { t: 'figure', src: 'figures/mcrae-13-23-rolando.webp', caption: 'Rolando fracture: a complete articular fracture of the thumb metacarpal base.', credit: MCRAE('13.23', '279'), always: true },
        { t: 'figure', src: 'figures/mcrae-13-29-mallet.webp', caption: 'Mallet finger injuries: soft tissue mallet (tendon tear) and bony mallet (distal phalanx fragment).', credit: MCRAE('13.29', '282'), always: true }
      ],
      refs: ['mcrae4-ch13']
    },
    {
      kind: 'decision',
      quick: [
        { t: 'table', head: ['Injury', 'Plan'], rows: [
          ['Metacarpal head', 'No reduction. Buddy strap, high-elevation sling. Open, grossly displaced or comminuted: orthopaedics. Others: fracture clinic'],
          ['Metacarpal neck', 'Accept up to 20° (index, middle) or 45° (ring, little). More: reduce under a metacarpal block, hold in position-of-safety splint, sling, fracture clinic. Review at 1 week. Reduced: splint 3 weeks'],
          ['Metacarpal shaft', 'Accept up to 20° dorsal angulation (more in ring and little, or non-manual workers). Buddy strap. More than 20° after reduction, or any rotation: orthopaedics. Reduced: slab 3 weeks'],
          ['Finger metacarpal base', 'Undisplaced: removable splint, fracture clinic. Displaced or CMC dislocation: orthopaedics. Surgery: reduction and k-wire'],
          ['Thumb base, extra-articular', 'Thumb splint. Surgery only for very displaced fractures'],
          ['Bennett or Rolando, minimal displacement', 'Thumb slab or removable splint in ED. Bennett’s cast or removable splint for 6 weeks'],
          ['Bennett or Rolando, displaced', 'Orthopaedics. Closed reduction with traction and pressure over the metacarpal base, then 1 or 2 k-wires (to the second metacarpal, or into the trapezium). Thumb immobilised 3 weeks, wires out in clinic'],
          ['Proximal and middle phalanx shaft', 'Undisplaced: buddy strap 3 weeks. Minor angulation: correct under a block. Persistent angulation or rotation: orthopaedics, wires, screws or plates'],
          ['Phalanx condylar (intra-articular)', 'Splint. Minimal displacement: fracture clinic, buddy strap 3 to 4 weeks. Displaced: orthopaedics'],
          ['Mallet finger', 'Congruent joint: mallet splint, continuous extension 6 weeks then night and sport 2 weeks. Large bony fragment with subluxation: surgery, dorsal blocking wire 4 weeks'],
          ['Rugger jersey finger', 'Refer to orthopaedics. Surgical reattachment'],
          ['Tuft fracture', 'Symptomatic. Mallet splint to protect. Drain very painful subungual haematoma. Complex nailbed injury: further assessment']
        ], credit: 'McRae 4e, chapter 13, pp. 274–286. Summarised.', always: true },
        { t: 'warn', text: 'Always check rotation. A rotational deformity that is clear, or that stops a fist, usually needs reduction and fixation.', always: true }
      ],
      refs: ['mcrae4-ch13']
    },
    {
      kind: 'surgical',
      quick: [
        { t: 'steps', items: [
          { title: 'Metacarpal neck or shaft reduction (under a metacarpal block)', text: 'Put one finger over the apex of the fracture. Flex the MCP joint and use the patient’s finger to push the metacarpal head backward (dorsally). Hold in a position-of-safety splint.' },
          { title: 'Phalanx reduction', text: 'Put a pen in the web space as a fulcrum. Apply a gentle corrective force to the finger under a metacarpal or ring block. Buddy strap the same two fingers to hold the force.' },
          { title: 'PIP dorsal dislocation', text: 'Ring block. Longitudinal traction and flexion with pressure over the base of the phalanx. Volar dislocation: traction, flexion, then push the base dorsally. Check stability and exclude a central slip injury.' },
          { title: 'MCP dislocation', text: 'Metacarpal block. Gentle traction, flex the wrist and finger, and push the base of the proximal phalanx into place. Irreducible: the volar plate or metacarpal head is trapped. Needs open reduction.' },
          { title: 'DIP dislocation', text: 'Digital block. Traction and push the phalanx base into position. Mallet splint 3 weeks.' }
        ], always: true },
        { t: 'figure', src: 'figures/mcrae-13-16-reduction.webp', caption: 'Metacarpal neck and shaft reduction: flex the MCP joint and push the head backward with the patient’s own finger.', credit: MCRAE('13.16', '275'), always: true },
        { t: 'figure', src: 'figures/mcrae-13-35-pipj-reduction.webp', caption: 'PIP joint dislocation reduction manoeuvre.', credit: MCRAE('13.35', '285'), always: true },
        { t: 'list', items: [
          'Metacarpal shaft operative options: transverse k-wires to the neighbouring metacarpal (two in the distal fragment, one just proximal), intramedullary k-wires, or a mini-fragment plate when closed reduction fails. Plates can cause extensor tendon adhesion.',
          'Thumb base: wires from the metacarpal across to the second metacarpal, or into the trapezium.',
          'Phalanx: wires, screws or mini T-plates. Comminuted “pilon” fractures can be spanned with a mini external fixator.',
          'PIP with a large volar lip fragment (over 40%): dorsal blocking k-wire. A very large fragment may need open fixation.'
        ], always: true }
      ],
      refs: ['mcrae4-ch13']
    },
    {
      kind: 'postop',
      quick: [
        { t: 'table', head: ['Injury', 'Immobilise', 'Then'], rows: [
          ['Reduced metacarpal neck or shaft', '3 weeks', 'Mobilise'],
          ['Bennett, minimal displacement', '6 weeks', 'Mobilise'],
          ['Wired Bennett or Rolando', 'Thumb 3 weeks', 'Wires out in clinic, then mobilise'],
          ['Phalanx shaft, undisplaced', 'Buddy strap 3 weeks', 'Early movement'],
          ['Phalanx condylar, minimal', 'Buddy strap 3 to 4 weeks', 'Mobilise'],
          ['Mallet, congruent', 'Continuous 6 weeks', 'Night and sport splint 2 more weeks, then active movement'],
          ['Mallet, wired', 'Wire 4 weeks', 'Wire out in clinic, then physiotherapy'],
          ['PIP dislocation, stable', 'Buddy strap 2 weeks', 'Active movement'],
          ['MCP dislocation, reduced', 'Buddy strap 2 weeks', 'Active movement'],
          ['Central slip injury', 'PIP in extension 6 weeks, DIP free', 'Encourage active DIP flexion']
        ], credit: 'McRae 4e, chapter 13, pp. 274–286. Summarised.', always: true },
        { t: 'figure', src: 'figures/mcrae-13-11-position-of-safety.webp', caption: 'Position of safety: 90° flexion at the MCP joints, finger joints straight, wrist slightly extended.', credit: MCRAE('13.11', '272'), always: true },
        { t: 'list', items: [
          'Hand volar slab: 8 to 10 cm plaster, 8 layers, from the middle fingertip to mid-forearm. Wrap in wool, wet, add a girder, set the hand at the bend of the distal palmar crease. Tips of fingers visible. Trim or pad the first web space.',
          'Elevate. Use a high-elevation arm sling. Avoid a broad arm sling or collar and cuff: the hand hangs and swells.',
          'Mallet splint: size correctly. Too small constricts, too large lets the tip flex. For tape changes, rest the fingertip on a flat surface so the tip stays straight.'
        ], always: true }
      ],
      refs: ['mcrae4-ch13']
    },
    {
      kind: 'rehab',
      quick: [
        { t: 'list', items: [
          'Most simple fractures: early movement as pain allows. Buddy strapping for comfort.',
          'Position of safety reduces stiffness and contracture.',
          'Review at 1 week for simple fractures.',
          'No detailed hand-therapy protocol was found in the source.'
        ] }
      ],
      refs: ['mcrae4-ch13']
    },
    {
      kind: 'complications',
      quick: [
        { t: 'list', items: [
          'Stiffness: reduce by using the position of safety and early movement.',
          'Rotational or angular malunion: check rotation at every visit.',
          'Extensor tendon adhesion after plating.',
          'Mallet: a small extensor lag at the tip after healing is common and does not cause a functional problem.',
          'Boutonnière deformity (PIP flexed, DIP extended) after a central slip injury. Develops over days to weeks. Swan-neck deformity can follow a stretched volar plate.',
          'Infection: a wound over the knuckle after a punch is a fight bite until proved otherwise.'
        ] }
      ],
      refs: ['mcrae4-ch13']
    },
    {
      kind: 'guidelines',
      quick: [
        { t: 'p', text: 'No guideline-body document for hand fractures was opened. Content is from McRae 4e only.' },
        { t: 'link', to: '/topic/casts-and-slabs', label: 'Casts and slabs', sub: 'How to apply a slab', always: true }
      ],
      refs: ['mcrae4-ch13']
    },
    { kind: 'references', quick: [] }
  ]
};
