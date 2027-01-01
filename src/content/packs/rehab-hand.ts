import { MCRAE_FIG } from '../courtesy';
import type { Pack } from './kit';
import { fig, ifthen } from './kit';
import { mk } from './rehab-pathology';

const EO111 = (fig: string, page: string) => `Courtesy: Varshney MK (ed). Essential Orthopedics (Principles and Practice), 2 vols (Jaypee, 2016), chapter 111 (Tendon injuries of hand and management), ${fig}, p. ${page}.`;
const FROM = 'White TO, Mackenzie SP. McRae\u2019s Orthopaedic Trauma and Emergency Fracture Management 4e, ch. 12 (Wrist) and ch. 13 (Hand); Varshney MK (ed). Essential Orthopedics 2016, ch. 111 (Tendon injuries of hand and management).';
const L = (to: string, label: string, sub: string): [string, string, string] => [to, label, sub];

export const REHAB_HAND_PACKS: Pack[] = [
  mk({
    id: 'rehab-hand-wrist-guide', title: 'Hand and Wrist Rehabilitation: What to Advise', place: 'rehabPathUpper', badge: 'McRae, Essential Orthopedics', basis: 'McRae 4e ch. 12 and 13 (splints, fractures) and Essential Orthopedics ch. 111 (flexor tendon protocol)', from: FROM, refs: ['mcrae4-c12', 'mcrae4-c13', 'eo-ch111-tendon'],
    summary: 'Position of safety, buddy strapping, mallet splint, high-elevation sling, how long to immobilise common hand fractures, and the Indiana flexor tendon protocol week by week',
    aliases: ['hand rehabilitation', 'hand therapy after fracture', 'flexor tendon repair rehab', 'Indiana protocol', 'Kleinert protocol', 'dorsal blocking splint', 'position of safety hand', 'buddy strapping', 'mallet finger splint', 'metacarpal fracture advice', 'boxer fracture splint', 'Bennett fracture aftercare', 'scaphoid splint advice', 'finger stiffness after injury', 'high elevation sling hand', 'tenodesis exercises', 'hath ki chot ke baad kya karein', 'ungli ka tendon repair rehab', 'tendon repair splint weeks'],
    tagline: 'Keep the hand in the position of safety, keep it raised, and move every joint that the injury allows. After a flexor tendon repair the splint and exercise plan runs by the week.',
    stats: [
      ['90\u00b0 and 0\u00b0', 'Position of safety: MCP joints at 90\u00b0, IP joints straight', 'ok', 'McRae ch. 13, key point: 90\u00b0 of flexion at the metacarpophalangeal joints, full extension at the interphalangeal joints, slight wrist extension.'],
      ['3 weeks', 'Rest in a splint after a reduced metacarpal fracture before moving', 'op', 'McRae ch. 13: fractures needing closed reduction are rested for 3 weeks before mobilisation.'],
      ['6 weeks', 'Minimally displaced Bennett fracture in a cast or removable splint', 'op', 'McRae ch. 13.'],
      ['14 weeks', 'Unrestricted use of the hand after flexor tendon repair (Indiana protocol)', 'info', 'Essential Orthopedics ch. 111, Table 1.']
    ],
    look: [
      ['Which injury is it: bone (stable or reduced), joint, tendon, or after surgery? The plan follows from that and from the surgeon\u2019s notes.', 'McRae ch. 13; Essential Orthopedics ch. 111.'],
      ['Are the fingertips visible and pink, the splint not constricting, and is the hand raised?', 'McRae ch. 13: tips visible; a high-elevation sling is used for hand injuries.']
    ],
    act: [
      ['Splint in the position of safety. Buddy-strap simple stable finger fractures. Use a high-elevation sling. Do not use a broad arm sling or collar and cuff for hand injuries: the hand hangs down and swells.', 'McRae ch. 13.'],
      ['After flexor tendon repair follow the surgeon\u2019s protocol. The Indiana protocol is shown in the table below as a worked example.', 'Essential Orthopedics ch. 111.']
    ],
    flags: [
      ['A splint too tight, a cold or blue finger, or increasing pain and swelling: loosen it and call the surgeon.', 'McRae ch. 13: splints must not constrict.'],
      ['A finger that cannot actively flex or extend, or a rotated finger that overlaps when making a fist, needs the surgeon.', 'Essential Orthopedics ch. 111; McRae ch. 13: rotational deformity needs early recognition and intervention.']
    ],
    numbers: ['MCP 90\u00b0, IP straight, wrist slightly extended', 'Metacarpal neck: accept up to 20\u00b0 (index, middle) and 45\u00b0 (ring, little)', 'Tendon loses strength in the first 2 weeks and gliding by 10 days'],
    key: [
      ['The position of safety keeps the collateral ligaments of the knuckles long, so the joints do not stiffen: knuckles bent, finger joints straight.', 'McRae ch. 13, key point: minimises the risk of stiffness and contractures.'],
      ['Simple stable fractures and finger joint dislocations can be treated with buddy strapping (the injured finger taped to its neighbour with a gauze pad between).', 'McRae ch. 13.'],
      ['After a tendon repair, finger joint (IP) flexion is critical to prevent adhesions, and the tendon needs to glide early.', 'Essential Orthopedics ch. 111.'],
      ['A suspected scaphoid fracture is splinted for comfort. A thumb-enclosing cast has not been shown to change the outcome. Review in clinic within a week.', 'McRae ch. 12, scaphoid fractures.']
    ],
    allow: ['Movement of every joint the splint does not hold', 'Hand raised above the heart', 'Active finger movement as told by the surgeon or therapist'], avoid: ['A broad arm sling or collar and cuff for a hand injury', 'A tight splint or tape', 'Passive stretching of a repaired tendon'],
    mistakes: [
      ['Using an arm sling that lets the hand hang down', 'The hand swells and the wrist is constricted. Swelling causes stiffness.', 'Use a high-elevation sling and teach finger movement.'],
      ['Splinting the knuckles in extension', 'The ligaments shorten and the finger joints stiffen.', 'Splint the knuckles at 90\u00b0 and the finger joints straight.'],
      ['Using the Indiana table as an order for every tendon repair', 'It is one protocol for a four-strand repair with an epitendinous suture. The repair strength and the zone change the plan.', 'Ask for the operating surgeon\u2019s protocol and use the table as an example of how it runs.']
    ],
    phases: [
      ['Day 0 to 3 after flexor tendon repair', 'Dorsal blocking splint with the wrist at 20\u00b0 and the MCP at 50\u00b0 flexion. A tenodesis splint allows 30\u00b0 wrist extension and full wrist flexion with the MCP kept at 50\u00b0.', 'Essential Orthopedics ch. 111, Table 1.'],
      ['Weeks 0 to 4', 'In the blocking splint: passive DIP extension with PIP and MCP flexion, and passive PIP extension with DIP and MCP flexion (15 repetitions every 2 hours). Tenodesis exercises within the hinged splint.', 'Essential Orthopedics ch. 111, Table 1.'],
      ['Week 4 to 5', 'Splint is removed for exercise. Week 5: active IP flexion with MCP extension, then full digital extension.', 'Essential Orthopedics ch. 111, Table 1.'],
      ['Week 6', 'Blocking exercise if the active fingertip is still more than 3 cm from the distal palmar crease.', 'Essential Orthopedics ch. 111, Table 1.'],
      ['Week 8 to 14', 'Progressive resistive exercises begin at week 8. Unrestricted use of the hand at 14 weeks.', 'Essential Orthopedics ch. 111, Table 1.'],
      ['Hand fractures', 'Metacarpal fracture reduced in the emergency department: malleable splint for 3 weeks, then mobilise. Bennett fracture, minimally displaced: cast or removable splint 6 weeks; if wired, thumb immobilised for 3 weeks and wires removed in clinic before mobilising. Undisplaced metacarpal shaft fractures: mobilise as pain allows with buddy strapping for comfort.', 'McRae ch. 13.']
    ],
    fig: ['rh-hand-safety', 'Position of safety: knuckles (MCP) at 90\u00b0, finger joints (IP) straight, wrist slightly extended.', MCRAE_FIG(13, 'Hand', '13.11', '272')],
    tableRows: { cap: 'Which splint or strapping, for what', head: ['Splint', 'For', 'Key instruction'], rows: [
      ['Buddy strapping', 'Simple stable finger fractures and joint dislocations', 'Gauze between the fingers, zinc oxide tape above and below the finger joints, snug but not constricting. (McRae ch. 13)'],
      ['Mallet splint', 'Mallet finger, and tuft fractures', 'Size correctly. At tape change rest the fingertip on a surface so the DIP joint stays straight. (McRae ch. 13)'],
      ['Malleable splint or volar slab', 'Unstable phalangeal fractures and metacarpal fractures', 'Position of safety. The bend of the splint sits at the distal palmar crease. Fingertips visible. (McRae ch. 13)'],
      ['Thumb slab or Bennett cast', 'Thumb metacarpal base fractures', 'Minimally displaced Bennett fracture: 6 weeks. (McRae ch. 13)'],
      ['Wrist splint or below-elbow backslab', 'Suspected or confirmed scaphoid fracture', 'For comfort. Clinic in 1 week. (McRae ch. 12)'],
      ['Dorsal blocking splint and tenodesis splint', 'Flexor tendon repair', 'See the phase table. (Essential Orthopedics ch. 111)']
    ] },
    facts: [['Tendon loses its tensile strength in the first 2 weeks and its gliding function by 10 days after repair.', 'Essential Orthopedics ch. 111, observations from the Kleinert regime.'], ['Combined MCP flexion with wrist extension puts the least tension on the repair.', 'Essential Orthopedics ch. 111.']],
    extra: [
      ifthen('Which one, and when', [
        ['Simple stable finger fracture or finger joint dislocation', 'Buddy strapping with gauze between the fingers.', 'McRae ch. 13.'],
        ['Mallet finger or tuft fracture', 'Mallet splint; keep the DIP joint straight at tape change.', 'McRae ch. 13.'],
        ['Unstable phalangeal or reduced metacarpal fracture', 'Malleable splint or volar slab in the position of safety, 3 weeks.', 'McRae ch. 13.'],
        ['Thumb metacarpal base (Bennett) fracture', 'Thumb slab or cast, 6 weeks if minimally displaced.', 'McRae ch. 13.'],
        ['Suspected scaphoid fracture', 'Wrist splint for comfort, clinic in 1 week.', 'McRae ch. 12.'],
        ['Flexor tendon repair', 'Dorsal blocking splint then the surgeon\u2019s protocol (Indiana example below).', 'Essential Orthopedics ch. 111.']
      ], 'McRae ch. 12 and 13; Essential Orthopedics ch. 111.'),
      fig('rh-hand-indiana', 'Indiana protocol for flexor tendon repair, as printed in the chapter.', EO111('Table 1', '1786')),
      fig('rh-hand-splints', 'Splints after flexor tendon repair: zone 1 to 4 injury (top two) and zone 5 injury only (bottom).', EO111('Fig. 16', '1786')),
      fig('rh-hand-malleable', 'Malleable splint: size it on the uninjured hand; the bend sits at the distal palmar crease.', MCRAE_FIG(13, 'Hand', '13.12', '272'))
    ],
    verify: ['The Indiana table is one author\u2019s preferred protocol for four-strand repair with an epitendinous suture.', 'Carpal tunnel, extensor tendon repair and CRPS now have their own pages. Not covered because no opened source gives it: hand stiffness exercises and scar management, grip strengthening, return to work.', 'Hand therapy is a specialty. The surgeon\u2019s and the hand therapist\u2019s plan overrides this page.'],
    links: [L('/topic/rehab-fx-distal-radius-guide', 'Distal radius fracture', 'Cast care and free fingers'), L('/topic/rehab-fx-arm-shaft-guide', 'Humeral shaft and forearm shaft fractures', 'Above the wrist'), L('/topic/rehab-orders-guide', 'Rehab orders', 'How to write motion and weight-bearing'), L('/topic/rehab-phases-guide', 'Phases of rehabilitation', 'Four-phase framework'), L('/topic/rehab-extensor-tendon-guide', 'Extensor tendon repair', 'Splint and motion plans'), L('/topic/rehab-carpal-tunnel-guide', 'Carpal tunnel', 'Before and after release'), L('/topic/rehab-crps-guide', 'CRPS', 'Spot it and act early')]
  })
];
