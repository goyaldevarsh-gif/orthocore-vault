import { HOPPENFELD_FIG as HOP } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, p, pack, quickFig, table, warn } from './kit';

const H5 = 'Courtesy: Hoppenfeld S, deBoer P, Buckley R. Surgical Exposures in Orthopaedics: The Anatomic Approach, 4th ed. (Lippincott Williams & Wilkins, 2009), chapter 5 (The Wrist and Hand).';

export const traumaApproachL = pack({
  id: 'trauma-approach-hand-guide', title: 'Approaches: Hand, Finger Tendons and Ulnar Nerve', place: 'traumaApproachL', updated: '2026-12-25',
  summary: 'Surgical exposures of the digit and ulnar wrist: the volar zigzag approach to flexor tendons and digital nerves, the midlateral approach to the finger, and the volar approach to the ulnar nerve and the canal of Guyon. Position, skin marking, plane, dangers, with the book figures.',
  aliases: ['volar zigzag incision finger', 'bruner incision', 'flexor tendon exposure', 'flexor tendon repair approach', 'midlateral approach finger', 'digital nerve exposure', 'guyon canal release', 'ulnar nerve at the wrist', 'canal of guyon approach', 'dupuytren fasciectomy incision', 'phalangeal fracture approach', 'grayson ligament', 'hand approaches', 'finger exposure'],
  badges: ['Approach', 'Operative'],
  basis: 'Hoppenfeld, deBoer and Buckley, Surgical Exposures in Orthopaedics, 4th ed., chapter 5 (single anatomical source)',
  tagline: 'Zigzag on the palm side of the finger for the tendons, midlateral for the bone and sheath, and at the wrist keep the ulnar nerve and artery in view all the way through Guyon canal.',
  stats: [
    ['Volar zigzag', 'Best exposure of the flexor tendons in their sheaths and both digital bundles; extends into the palm, wrist and forearm', 'info', 'Hoppenfeld ch. 5, volar approach to the flexor tendons.'],
    ['Angles', 'About 90 degrees: sharper angles risk necrosis of the corners', 'warn', 'Hoppenfeld ch. 5.'],
    ['Midlateral', 'Popular for the sheath, the nerve and bone; difficult to extend into the palm', 'info', 'Hoppenfeld ch. 5, midlateral approach.'],
    ['Guyon', 'Volar approach decompresses the canal and is freely extensile proximally', 'info', 'Hoppenfeld ch. 5, volar approach to the ulnar nerve.']
  ],
  look: [
    'What is it: tendon or digital nerve repair (zigzag), bone or sheath of one side of the finger (midlateral), or ulnar nerve at the wrist (Guyon)?',
    'Is there a laceration? Fold it into the skin incision',
    'Tourniquet and bandage exsanguination are fine here, but not in infection: see the hand infection page'
  ],
  act: [
    'Mark the zigzag with methylene blue between the creases, about 90 degree angles, before you cut',
    'Lift the flaps thick with fat; widen them only when you reach the sheath',
    'Open Grayson ligament by spreading closed scissors along the nerve to free the neurovascular bundle'
  ],
  flags: [
    'Preserve the A2 and A4 pulleys',
    'Do not extend the zigzag too far dorsally or you reach the neurovascular bundle',
    'Open the volar flexor sheath and strip the periosteum off the volar bone and adhesions follow: use a midlateral or dorsal incision for bone'
  ],
  numbers: ['Zigzag corners about 90 degrees', 'Guyon incision 5 to 6 cm, crossing the wrist crease at about 60 degrees'],
  key: [
    ['Volar zigzag: no true internervous plane; the skin is supplied from both sides so no area is numb.', 'Hoppenfeld ch. 5.'],
    ['The neurovascular bundle is separated from the volar subcutaneous flap by Grayson ligament, which must be opened to expose the bundle.', 'Hoppenfeld ch. 5.'],
    ['Guyon canal: no internervous plane; a true anatomic dissection preserving nerve and vessels. The ulnar nerve is at risk when the fascia on the radial side of flexor carpi ulnaris is cut and when the volar carpal ligament is incised.', 'Hoppenfeld ch. 5.']
  ],
  glance: [
    cards('Digit and ulnar wrist', ['Volar zigzag', 'Flexor tendons, digital nerves, sheath, Dupuytren', 'Digital bundle if too dorsal; corner necrosis', 'info'], ['Midlateral', 'Phalangeal fracture, sheath, bundle on one side', 'Dorsal branch of the digital nerve; hard to extend to the palm', 'info'], ['Guyon canal', 'Ulnar nerve compression, trauma', 'Ulnar nerve and artery', 'warn']),
    dodont(['Fold lacerations into the zigzag', 'Keep flaps thick', 'Deflate the tourniquet and secure haemostasis before closing'], ['Cross flexion creases at 90 degrees', 'Cut sharp acute-angle corners', 'Open the sheath and strip volar periosteum to reach the bone'])
  ],
  mistakes: [
    ['Flap corners too sharp or too thin', 'Acute-angled or thin corners die.', 'About 90 degree angles, flaps with some fat, mobilised only when you reach the sheath (Hoppenfeld ch. 5).'],
    ['Zigzag placed too far dorsally', 'The neurovascular bundle is injured as the flap is lifted.', 'Keep the apices of the zigzag at the creases and reflect flaps from the apex with a skin hook (Hoppenfeld ch. 5).'],
    ['Approaching phalangeal bone through the flexor sheath', 'Incising the sheath and the volar periosteum causes adhesions and loss of finger function.', 'Reach the bone through a midlateral or dorsal incision (Hoppenfeld ch. 5).']
  ],
  from: 'Hoppenfeld, deBoer and Buckley, Surgical Exposures in Orthopaedics, 4th ed. (2009), chapter 5, text and figures.',
  refs: ['hop4-ch5'],
  verify: [
    'ATLS is not among our sources.',
    'Single source: one anatomical atlas; no outcome comparison, and no tendon repair technique (core suture, zones, rehabilitation).',
    'The carpal tunnel and the palm incisions are covered on the wrist page; dorsal finger incisions are not described here.',
    'Not cross-checked against Green or Rockwood.'
  ],
  parts: [
    { id: 'choose', title: 'Which one, and when', refs: ['hop4-ch5'], blocks: [
      ifthen('Finger and ulnar wrist', [
        ['Flexor tendon repair, digital nerve and artery repair, sheath drainage, Dupuytren', 'Volar zigzag approach', 'Best exposure of tendons in their sheaths and both bundles; can run into palm, wrist and forearm.'],
        ['Phalangeal fracture fixation, exposing the sheath and one bundle', 'Midlateral approach', 'Safer for bone than the volar route; difficult to extend into the palm.'],
        ['Ulnar nerve compression at Guyon canal, ulnar nerve trauma at the wrist', 'Volar approach to the ulnar nerve', 'Extend proximally to the elbow if needed.']
      ], H5),
      table('Limits', ['Approach', 'Limit'], [
        ['Volar zigzag', 'No true internervous plane; flap necrosis if angles are acute or flaps thin'],
        ['Midlateral', 'Exposes one side only; hard to take into the palm'],
        ['Guyon', 'True dissection around the nerve and artery; no internervous plane']
      ], H5),
      p('Single source: no disagreement to show.'),
      link('/topic/trauma-approach-hand-infection-guide', 'Approaches: draining hand infections'),
      link('/topic/trauma-approach-wrist-scaphoid-guide', 'Approaches: wrist and scaphoid')
    ] },
    { id: 'zigzag', title: 'Volar zigzag approach to the flexor tendons', refs: ['hop4-ch5'], blocks: [
      quickFig('tr-ap-hd-fx-sheath', 'Flexor sheath with the A1, A2 and A4 pulleys, the palmar aponeurosis, the digital nerve and the common digital nerve.', HOP('5-41', '218')),
      facts(
        ['Uses: tendon exploration and repair, digital nerve and vessel repair, sheath drainage, tumour in the sheath, Dupuytren excision.', 'Hoppenfeld ch. 5.'],
        ['Supine, arm on an arm board, sit on the ulnar side; exsanguinating bandage, tourniquet and good light.', 'Hoppenfeld ch. 5.'],
        ['Mark between the creases: distal phalangeal, proximal phalangeal and palmar digital; the zigzag runs diagonally between them.', 'Hoppenfeld ch. 5.']
      ),
      fig('tr-ap-hd-fx-land', 'Landmarks: digital and palmar creases, the palmar markings of the hand.', HOP('5-36', '215')),
      fig('tr-ap-hd-fx-zig', 'Zigzag incision from one crease to the next.', HOP('5-38', '216')),
      fig('tr-ap-hd-fx-mod', 'Adapting to a laceration; improper corners cause necrosis.', HOP('5-39', '216')),
      fig('tr-ap-hd-fx-flap', 'Flaps reflected thick with a skin hook.', HOP('5-40', '217')),
      fig('tr-ap-hd-fx-nv', 'Neurovascular bundle freed from the flexor sheath by spreading scissors along the nerve.', HOP('5-42', '218')),
      how(['Superficial', 'Reflect each flap from the apex with a skin hook, taking some fat; widen the flaps only when the sheath is reached.']),
      how(['Deep', 'Incise the subcutaneous tissue in the midline: the tendons lie in their fibrous sheath right below. For the bundle, separate tissue at the lateral edge of the sheath and open Grayson ligament with closed scissors that you open along the line of the nerve.']),
      warn('Digital nerves and vessels are at risk if the skin mobilisation goes too far dorsally. Remove the tourniquet and secure haemostasis before closing. Extend into the palm, wrist and forearm along a curved line parallel to the thenar crease.')
    ] },
    { id: 'midlateral', title: 'Midlateral approach to the finger', refs: ['hop4-ch5'], blocks: [
      quickFig('tr-ap-hd-ml-inc', 'Incision at the dorsal end of the interphalangeal creases; the cross-section and lateral anatomy of the finger.', HOP('5-43', '219')),
      facts(
        ['For phalangeal fixation, the sheath and its contents, and the neurovascular bundle on the cut side.', 'Hoppenfeld ch. 5.'],
        ['Longitudinal incision starting at the most dorsal point of the proximal finger crease to the DIP joint, passing just dorsal to the end of the flexion crease, then toward the lateral nail corner; or flex the finger and join the dorsal ends of the creases. It lies between the proper digital nerve and its dorsal branch.', 'Hoppenfeld ch. 5.'],
        ['If swelling hides the creases, use the junction between wrinkled dorsal and smooth volar skin.', 'Hoppenfeld ch. 5.']
      ),
      fig('tr-ap-hd-ml-sheath', 'Flap lifted with the bundle; fibrous flexor sheath exposed.', HOP('5-44', '221')),
      fig('tr-ap-hd-ml-open', 'Sheath opened to show the flexor tendons.', HOP('5-45', '221')),
      warn('Placing the incision too far volar endangers the neurovascular bundle; stay just dorsal to the dorsal ends of the interphalangeal creases.')
    ] },
    { id: 'ulnar', title: 'Volar approach to the ulnar nerve (Guyon canal)', refs: ['hop4-ch5'], blocks: [
      quickFig('tr-ap-hd-un-open', 'Roof of the canal incised: ulnar nerve and artery exposed beside flexor carpi ulnaris.', HOP('5-27', '204')),
      facts(
        ['Used mainly to decompress the canal of Guyon; also ulnar nerve exploration in trauma; freely extensile proximally.', 'Hoppenfeld ch. 5.'],
        ['Supine, hand supinated on a hand table, exsanguinate and tourniquet.', 'Hoppenfeld ch. 5.'],
        ['Curved 5 to 6 cm incision along the radial border of the hypothenar eminence, crossing the wrist at about 60 degrees, up onto the distal forearm.', 'Hoppenfeld ch. 5.']
      ),
      fig('tr-ap-hd-un-inc', 'Curved incision along the hypothenar border and across the wrist.', HOP('5-24', '202')),
      fig('tr-ap-hd-un-fcu', 'Flexor carpi ulnaris identified at the proximal end of the wound.', HOP('5-25', '203')),
      fig('tr-ap-hd-un-roof', 'Fascia on the radial side of flexor carpi ulnaris incised, tendon retracted ulnar-ward: nerve and artery under the volar carpal ligament.', HOP('5-26', '203')),
      fig('tr-ap-hd-un-prox', 'Proximal extension along the middle of the volar forearm between flexor carpi ulnaris and flexor digitorum superficialis.', HOP('5-28', '205')),
      how(['Deep', 'Trace the nerve and artery distally, cutting the volar carpal ligament and fibrous tissue over them with great care; the nerve is then exposed across the wrist and the canal is decompressed.']),
      warn('The ulnar nerve is vulnerable at two moments: cutting the fascia on the radial side of flexor carpi ulnaris to retract it, and incising the volar carpal ligament.')
    ] }
  ]
});
