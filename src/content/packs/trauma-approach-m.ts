import { HOPPENFELD_FIG as HOP } from '../courtesy';
import { cards, dodont, facts, fig, ifthen, link, p, pack, quickFig, table, warn } from './kit';

const H5 = 'Courtesy: Hoppenfeld S, deBoer P, Buckley R. Surgical Exposures in Orthopaedics: The Anatomic Approach, 4th ed. (Lippincott Williams & Wilkins, 2009), chapter 5 (The Wrist and Hand).';

export const traumaApproachM = pack({
  id: 'trauma-approach-hand-infection-guide', title: 'Approaches: Draining Hand Infections', place: 'traumaApproachM', updated: '2026-12-25',
  summary: 'Where and how to drain hand infections: paronychia, felon (pulp space), web space, flexor tendon sheath, midpalmar and thenar spaces, radial and ulnar bursae. When to operate, the rules of the theatre, the incision for each space, and the nerves that cross the line, with the book figures.',
  aliases: ['paronychia drainage', 'felon drainage', 'pulp space infection', 'web space abscess', 'collar button abscess', 'flexor tenosynovitis', 'kanavel signs', 'deep palmar space infection', 'thenar space abscess', 'midpalmar space infection', 'radial bursa infection', 'ulnar bursa infection', 'horseshoe abscess', 'hand abscess incision', 'hand infection surgery'],
  badges: ['Approach', 'Operative'],
  basis: 'Hoppenfeld, deBoer and Buckley, Surgical Exposures in Orthopaedics, 4th ed., chapter 5 (single anatomical source)',
  tagline: 'Localise the infection, time it right, never cut blindly: know the space, make the one incision that opens it, protect the digital nerves, leave the wound open.',
  stats: [
    ['Timing', 'Too early you cut cellulitis and spread it; too late the pus damages the tendon: judge it carefully', 'warn', 'Hoppenfeld ch. 5, hand infections.'],
    ['Under 24 hours', 'Infections of less than 24 hours are unlikely to have developed pus', 'info', 'Hoppenfeld ch. 5.'],
    ['Kanavel', 'Four cardinal signs of acute suppurative tenosynovitis; pain on slight passive extension of the finger is the key', 'warn', 'Hoppenfeld ch. 5.'],
    ['Splint', 'Functional position: MCP 80 degrees flexion, PIP and DIP 10 degrees', 'info', 'Hoppenfeld ch. 5.']
  ],
  look: [
    'Which space: nail fold, pulp, web, flexor sheath, midpalmar, thenar, radial or ulnar bursa?',
    'Is there pus? Seen subcutaneously, longer than a day, night pain, pain on passive extension (sheath)',
    'If in doubt: elevate, IV antibiotics and warm soaks, re-examine often; if signs settle fast, do not operate'
  ],
  act: [
    'General anaesthesia or a distal or proximal nerve block: never local anaesthetic at the site',
    'Tourniquet, but elevate the arm 3 minutes rather than squeezing it with a bandage',
    'Make the one incision for that space, spread rather than cut near nerves, leave the wound open and splint in the functional position'
  ],
  flags: [
    'Never inject local anaesthetic into the infected site: it spreads the infection along fascial planes',
    'Never exsanguinate with a bandage: it spreads infection',
    'Identify the neurovascular bundles before you incise a space'
  ],
  numbers: ['Web space incision about 5 mm proximal to the web, curved transverse', 'Thenar space incision about 4 cm, ulnar to the thenar crease'],
  key: [
    ['Of eight major infection sites the first three listed are seen most often, and the lateral (thenar) and medial (midpalmar) spaces are among them.', 'Hoppenfeld ch. 5, hand infections.'],
    ['Leave all wounds open after incision; immobilise in the functional position; elevate; continue IV antibiotics until inflammation subsides; mobilise as soon as it does; rehabilitation may last months.', 'Hoppenfeld ch. 5.'],
    ['Web spaces communicate through the lumbrical canal into the palm, so a neglected web space abscess spreads to the palm.', 'Hoppenfeld ch. 5.']
  ],
  glance: [
    cards('Where to drain', ['Paronychia', 'Nail fold pus', 'Nail bed ridge if damaged', 'info'], ['Felon', 'Pulp space; septa loculate pus', 'Digital nerve, flexor sheath if too proximal', 'warn'], ['Web space', 'Dorsal swelling, fingers spread apart', 'Digital nerves and vessels', 'info'], ['Tendon sheath', 'Kanavel signs', 'Digital bundle, A1 pulley', 'warn']),
    cards('Palm', ['Midpalmar', 'Under flexor tendons and lumbricals', 'Digital nerves to little and ring fingers cross the incision', 'warn'], ['Thenar', 'Lateral to the septum', 'Digital nerves to the index finger; thenar motor branch', 'warn'], ['Bursae', 'Radial bursa (thumb), ulnar bursa (little finger)', 'Median nerve, thenar branch', 'warn']),
    dodont(['Elevate 3 minutes then tourniquet', 'Spread tissue along the line of nerves', 'Leave wounds open'], ['Inject local anaesthetic at the site', 'Cut blindly into the palm', 'Cut the palmar aponeurosis transversely before the digital nerves are out'])
  ],
  mistakes: [
    ['Incising too early', 'Cutting an area of cellulitis spreads the infection.', 'Wait for localisation; if unsure elevate, give IV antibiotics and warm soaks and re-examine often (Hoppenfeld ch. 5).'],
    ['Midpalmar incision across the digital nerves', 'The digital nerves to the ring and little fingers run immediately under the palmar aponeurosis and cross the incision line.', 'Dissect the nerves out before incising the aponeurosis transversely (Hoppenfeld ch. 5).'],
    ['Felon incision carried too proximally', 'A painful neuroma, contamination of the joint, or opening the flexor sheath.', 'Stay dorsal and distal to the DIP crease; do not go more than about 1 cm distal to the crease with the deep dissection (Hoppenfeld ch. 5).']
  ],
  from: 'Hoppenfeld, deBoer and Buckley, Surgical Exposures in Orthopaedics, 4th ed. (2009), chapter 5, text and figures.',
  refs: ['hop4-ch5'],
  verify: [
    'ATLS is not among our sources.',
    'Single source: one anatomical atlas; no antibiotic choice, no bite or high-pressure injection injuries, no necrotising infection.',
    'The deep palmar space, the thumb sheath and the horseshoe abscess details beyond the figures are summarised from the book, not cross-checked.',
    'Not cross-checked against Green or a hand surgery text.'
  ],
  parts: [
    { id: 'choose', title: 'Which one, and when', refs: ['hop4-ch5'], blocks: [
      ifthen('Hand infection', [
        ['Nail fold pus (paronychia)', 'Short longitudinal incision at one or both nail fold corners; raise the flap; excise part of the nail if pus is under it', 'Damaging the nail bed leaves a ridge.'],
        ['Pulp space pus (felon)', 'Lateral incision, small if pointing, or a through-the-pulp release of the septa if deep', 'Avoid ulnar thumb and radial index and long finger scars: they interfere with pinch.'],
        ['Web space abscess', 'Curved transverse palmar incision 5 mm proximal to the web (plus a dorsal incision if pointing)', 'Longitudinal incisions spoil the web spread.'],
        ['Kanavel signs, flexor sheath', 'Small incision proximal to the distal palmar crease and a second over the middle phalanx for irrigation', 'Open A1 pulley; through-and-through irrigation.'],
        ['Midpalmar space', 'Curved transverse incision proximal to the distal palmar crease', 'Digital nerves cross the line.'],
        ['Thenar space', 'About 4 cm curved incision ulnar to the thenar crease', 'Index finger digital nerves in line; thenar motor branch.'],
        ['Radial or ulnar bursa', 'Separate incisions for the bursa', 'Radial bursa: finger sheath of the thumb and wrist incision; ulnar bursa: little finger and hypothenar incisions.']
      ], H5),
      table('Limits', ['Space', 'Note'], [
        ['Paronychia, felon', 'The approach cannot be enlarged usefully'],
        ['Web space', 'Dorsal incision optional to improve drainage'],
        ['Tendon sheath', 'Cannot be enlarged effectively; bursa infections need separate incisions']
      ], H5),
      p('Single source: no disagreement to show. Antibiotic choice is not covered here.'),
      link('/topic/trauma-approach-hand-guide', 'Approaches: hand, finger tendons and ulnar nerve'),
      link('/topic/trauma-approach-wrist-scaphoid-guide', 'Approaches: wrist and scaphoid')
    ] },
    { id: 'rules', title: 'Rules and timing', refs: ['hop4-ch5'], blocks: [
      facts(
        ['Accurately localise; each space has characteristic physical signs. Time the drainage: too early spreads cellulitis, too late leaves pus around the tendon, which damages it.', 'Hoppenfeld ch. 5.'],
        ['Signs of pus: seen subcutaneously; more than 24 hours; cannot sleep because of the pain; pain along the finger and palm on slight passive extension means tendon sheath.', 'Hoppenfeld ch. 5.'],
        ['Anaesthesia: general or a distal nerve block; local at the site is ineffective and spreads the infection. Tourniquet after 3 minutes elevation, no bandage exsanguination.', 'Hoppenfeld ch. 5.'],
        ['After: leave open, splint MCP 80 degrees, PIP/DIP 10 degrees, elevate, IV antibiotics until inflammation subsides, mobilise early, rehabilitate for months.', 'Hoppenfeld ch. 5.']
      ),
      warn('Draining a hand abscess is not like draining one elsewhere: boldly cutting into a space without careful approach is condemned.')
    ] },
    { id: 'nail', title: 'Paronychia and felon', refs: ['hop4-ch5'], blocks: [
      quickFig('tr-ap-hd-in-felon', 'Pulp space abscess with loculated pus between the septa and the flexor sheath behind.', HOP('5-61', '235')),
      fig('tr-ap-hd-in-paro', 'Paronychia: raise the flap at the base of the nail; excise a corner or half the nail if pus is under it; a nick in the soft cuticle in some cases.', HOP('5-60', '234')),
      facts(
        ['Felon incision on the lateral side of the terminal phalanx, dorsal and distal to the distal end of the DIP crease, not beyond the corner of the nail.', 'Hoppenfeld ch. 5.'],
        ['Deepen transversely across the pulp on the volar side of the phalanx to the opposite side without penetrating that skin, then free the septa from the bone distally; proximally stop 1 cm short of the DIP crease.', 'Hoppenfeld ch. 5.'],
        ['Unsuccessfully treated deep felons lead to osteomyelitis of the distal phalanx.', 'Hoppenfeld ch. 5.']
      ),
      warn('Too proximal an incision damages the digital nerve (painful neuroma), contaminates the joint, or opens the flexor sheath.')
    ] },
    { id: 'web', title: 'Web space', refs: ['hop4-ch5'], blocks: [
      quickFig('tr-ap-hd-in-web-inc', 'Curved transverse incision on the palm about 5 mm proximal to the web.', HOP('5-63', '236')),
      fig('tr-ap-hd-in-web', 'Dorsal swelling, the two fingers pushed apart.', HOP('5-62', '236')),
      fig('tr-ap-hd-in-web-anat', 'Web space anatomy: natatory ligament, digital bundle, lumbrical canal, deep transverse ligament.', HOP('5-64', '237')),
      facts(
        ['Web abscesses point dorsally; look for dorsal oedema of the hand and fingers spread apart. They communicate along the lumbrical canal into the palm.', 'Hoppenfeld ch. 5.'],
        ['Longitudinal incisions avoid the bundle but scarring reduces finger spread: use a transverse incision.', 'Hoppenfeld ch. 5.'],
        ['The thumb web has no transverse ligaments; it is filled by the adductor pollicis transverse head and the first dorsal interosseous.', 'Hoppenfeld ch. 5.']
      ),
      warn('The natatory ligament lies just under the skin, superficial to the digital nerves and vessels: spread deep to it.')
    ] },
    { id: 'sheath', title: 'Flexor tendon sheath', refs: ['hop4-ch5'], blocks: [
      quickFig('tr-ap-hd-in-ts', 'Small incision proximal to the distal palmar crease, aponeurosis fibres separated, A1 pulley opened, second incision over the middle phalanx.', HOP('5-65', '239')),
      facts(
        ['Kanavel signs: pain on slight passive extension; swelling around the sheath; flexion deformity; tenderness along the sheath.', 'Hoppenfeld ch. 5.'],
        ['Incision 1.5 to 2 cm just proximal to the distal palmar crease over the tendon; if turbid fluid, add a midlateral incision over the distal middle phalanx for through-and-through irrigation.', 'Hoppenfeld ch. 5.'],
        ['Separate the fibres of the palmar aponeurosis with an opening haemostat, parallel to the bundles.', 'Hoppenfeld ch. 5.']
      ),
      warn('Digital nerves and vessels are at risk in both incisions; keep the finger incision just dorsal to the dorsal ends of the creases.')
    ] },
    { id: 'deep', title: 'Midpalmar and thenar spaces', refs: ['hop4-ch5'], blocks: [
      quickFig('tr-ap-hd-in-spaces', 'Deep palmar spaces, the septum from the middle finger sheath to the third metacarpal, and the routes between web spaces and the palm.', HOP('5-66', '241')),
      fig('tr-ap-hd-in-mid', 'Midpalmar space incision proximal to the distal palmar crease over the swelling.', HOP('5-67', '242')),
      fig('tr-ap-hd-in-them', 'Thenar space incision about 4 cm, on the ulnar side of the thenar crease.', HOP('5-71', '245')),
      fig('tr-ap-hd-in-them2', 'Palmar aponeurosis spread in line with its fibres over the flexor tendon of the index finger.', HOP('5-72', '245')),
      facts(
        ['The deep palmar space lies deep to the flexor tendons and lumbricals, superficial to the metacarpals and the adductor pollicis and interossei, divided by a septum into a lateral (thenar) and a medial (midpalmar) space.', 'Hoppenfeld ch. 5.'],
        ['Midpalmar: do not incise the palmar aponeurosis transversely until the digital nerves to the little and ring fingers are dissected out.', 'Hoppenfeld ch. 5.'],
        ['Thenar: the index digital nerves are directly in line with the incision; the thenar motor branch of the median nerve hooks around the distal end of the flexor retinaculum, and its origin varies.', 'Hoppenfeld ch. 5.']
      ),
      warn('Deep palmar infections are extremely serious and often lead to poor hand function.')
    ] },
    { id: 'bursa', title: 'Radial and ulnar bursae', refs: ['hop4-ch5'], blocks: [
      quickFig('tr-ap-hd-in-rb', 'Flexor synovial sheaths, the radial bursa (thumb and flexor pollicis longus) and the ulnar bursa (little finger and the common sheath).', HOP('5-75', '248')),
      fig('tr-ap-hd-in-rb-inc', 'Radial bursa drained through a wrist incision at the medial thenar eminence, with a distal incision at the thumb.', HOP('5-76', '248')),
      fig('tr-ap-hd-in-ub', 'Ulnar bursa: midline incision on the ulnar side of the little finger over the middle phalanx, plus a lateral hypothenar incision at the wrist.', HOP('5-78', '251')),
      facts(
        ['Radial bursa: two incisions, a small longitudinal one on the lateral side of the proximal phalanx of the thumb just dorsal to the IP crease, and one over the medial aspect of the thenar eminence at the volar wrist.', 'Hoppenfeld ch. 5.'],
        ['Ulnar bursa: a short midline incision on the ulnar side of the little finger over the distal middle phalanx, dorsal to the creases, and a second longitudinal incision on the hypothenar eminence at wrist level.', 'Hoppenfeld ch. 5.'],
        ['General or regional block, nonexsanguinating tourniquet, excellent lighting.', 'Hoppenfeld ch. 5.']
      ),
      warn('The median nerve and its thenar branch lie beside the wrist incision for the radial bursa.')
    ] }
  ]
});
