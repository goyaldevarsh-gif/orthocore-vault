import { dodont, facts, how, link, p, pack, quickFig, sequence, warn } from './kit';
import { APLEY_FIG } from '../courtesy';

export const traumaTractionExtras = pack({
  id: 'trauma-traction-extras-guide', title: 'Dunlop Traction and Care of a Child on Skin Traction', place: 'traumaCasts', updated: '2027-01-01',
  summary: 'Dunlop (side-arm) traction for a child supracondylar fracture, plus the nursing and doctor checks for a child on lower-limb skin traction',
  aliases: ['dunlop traction', 'dunlop', 'side arm traction', 'care of patient on traction', 'traction nursing', 'skin traction child', 'traction daily check', 'sliding traction', 'special traction'],
  badges: ['Stellenbosch', 'RCH Melbourne'],
  basis: 'Stellenbosch University orthopaedics traction notes (Dunlop) and the Royal Children\'s Hospital Melbourne skin traction nursing guideline (updated Dec 2022), both opened 1 Jan 2027. Source to confirm: web sources, not textbooks. No book or guideline opened gives steps or weights for sliding, metacarpal, lateral upper femoral or distal tibial traction, so they are not written',
  tagline: 'Dunlop: skin traction along the forearm plus a sling on the upper arm, for a swollen supracondylar fracture. Skin traction care: weight hangs free, neurovascular check hourly.',
  stats: [
    ['10%', 'Default skin traction weight as a share of body weight (RCH)', 'op', 'RCH Melbourne.'],
    ['Hourly', 'Neurovascular check on skin traction (RCH)', 'info', 'RCH Melbourne.'],
    ['Each shift', 'Remove stirrup and bandage to check skin (RCH)', 'info', 'RCH Melbourne.']
  ],
  look: [['Dunlop: supracondylar fracture in a child with a swollen elbow, or when the fracture cannot be reduced above 90° of elbow flexion.', 'Stellenbosch.'], ['Skin traction: femoral fracture before definitive surgery, from about 24 hours to several weeks.', 'RCH Melbourne.']],
  act: [
    ['Dunlop: skin traction on the forearm along its axis, with a broad sling around the upper arm at right angles to the humerus.', 'Stellenbosch.'],
    ['Skin traction: confirm the ordered weight, two nurses, stirrup even on both sides, crepe from ankle upward in a figure of 8, rope taut and vertical.', 'RCH Melbourne.']
  ],
  flags: [['Not for open fractures or skin defects (Dunlop), or large abrasions or lacerations (skin traction).', 'Stellenbosch; RCH Melbourne.'], ['Traction alone does not reduce the fracture, so manipulation is still needed (Dunlop).', 'Stellenbosch.']],
  numbers: ['Default weight 10% of body weight', 'Neurovascular check hourly', 'Skin check every shift'],
  key: [
    ['The weight bag must hang free, never on the bed or floor.', 'RCH Melbourne.'],
    ['A bandage that is too tight impairs circulation: remove and reapply. If compromise persists, call the orthopaedic team.', 'RCH Melbourne.'],
    ['Watch for compartment syndrome in the thigh.', 'RCH Melbourne.']
  ],
  glance: [
    sequence('Skin traction set-up in order', 'Confirm weight order', 'Check skin and neurovascular status both limbs', 'Stirrup at the arch of the foot', 'Crepe bandage figure of 8, no wrinkles', 'Rope over pulley, weight bag clear of floor', 'Recheck foot'),
    dodont(['Keep the rope in the pulley tracks and vertical', 'Rolled towel under the heel', 'Reposition four-hourly'], ['Let the weight rest on the bed or floor', 'Leave a frayed rope', 'Reuse the stirrup and bandage on another patient'])
  ],
  mistakes: [
    ['Weight resting on the floor or bed', 'The pull is lost.', 'Trim the rope so the bag hangs clear (RCH Melbourne).'],
    ['Bandage wrinkled or too tight', 'Pressure injury and poor circulation.', 'Apply smooth from the ankle up and recheck hourly (RCH Melbourne).'],
    ['Treating Dunlop traction as a reduction', 'It holds and lets swelling settle; it does not reduce.', 'Manipulate first (Stellenbosch).']
  ],
  from: 'Stellenbosch University orthopaedics; RCH Melbourne skin traction guideline.',
  refs: ['stellenbosch-traction-dunlop', 'rch-skin-traction', 'apley10-ch23'],
  verify: ['Source to confirm: both are web sources. Dunlop weights and timing are not given by the opened page, so none are written.', 'The figure is Apley 23.13 (methods of traction). Dunlop traction itself has no sourced figure yet.', 'Pain-relief drug names and doses in the RCH page are not reproduced here.'],
  parts: [
    { id: 'dunlop', title: 'Dunlop traction', refs: ['stellenbosch-traction-dunlop'], blocks: [
      quickFig('apley-23-13-methods-of-traction', 'Methods of traction. Dunlop is the arm version of skin traction.', APLEY_FIG('23.13', '746')),
      facts(
        ['Use: to hold a supracondylar fracture in a child and let the swollen elbow settle.', 'Stellenbosch.'],
        ['Skin traction goes on the forearm with a frame at the side of the bed. The pull runs along the forearm and at right angles to the humerus, through a broad sling around the upper arm. Bed blocks go on the fracture side.', 'Stellenbosch.'],
        ['Alternative when the fracture cannot be reduced beyond 90° of elbow flexion, to avoid percutaneous wires. Manipulation is still needed.', 'Stellenbosch.'],
        ['Not for open fractures or skin defects.', 'Stellenbosch.']
      ),
      p('Supracondylar fracture decisions and grading are on the paediatric supracondylar page, linked and not repeated.'),
      link('/topic/trauma-paeds-supracondylar-guide', 'Paediatric supracondylar fracture')
    ] },
    { id: 'care', title: 'Child on lower-limb skin traction', refs: ['rch-skin-traction'], blocks: [
      how(
        ['Confirm the order', 'Weight in kg from the orthopaedic team, at least two nurses. Default is 10% of body weight unless told otherwise.', 'RCH Melbourne.'],
        ['Assess', 'Skin and neurovascular status of both limbs, documented. Analgesia adequate, equipment at the bedside.', 'RCH Melbourne.'],
        ['Weight bag', 'Add the ordered water. Tie the rope to the stirrup with a strong knot.', 'RCH Melbourne.'],
        ['Stirrup', 'Child flat. Foam stirrup around the arch of the foot, even on both sides.', 'RCH Melbourne.'],
        ['Hold the leg', 'Second nurse lifts the leg in natural alignment with gentle manual traction.', 'RCH Melbourne.'],
        ['Bandage', 'Crepe from the ankle upward in a figure of 8, tape to secure, free of wrinkles and bumps.', 'RCH Melbourne.'],
        ['Rope and weight', 'Over the pulley, weight bag hanging clear of the floor, rope taut and vertical in line with the limb.', 'RCH Melbourne.']
      ),
      facts(
        ['Skin: rolled towel or pillow under the heel, pressure care four-hourly, remove stirrup and bandage once per shift to check skin.', 'RCH Melbourne.'],
        ['Neurovascular check hourly. Swollen thigh: think compartment syndrome.', 'RCH Melbourne.'],
        ['The bed may be tilted for counter-traction if the weight still hangs free.', 'RCH Melbourne.'],
        ['Transport to theatre in traction.', 'RCH Melbourne.'],
        ['Complications: skin breakdown, neurovascular impairment, compartment syndrome, joint contracture, constipation.', 'RCH Melbourne.']
      ),
      warn('Stirrup, bandage and rope are single-patient use (RCH Melbourne).'),
      link('/topic/trauma-traction-guide', 'Traction guide: skin and skeletal'),
      link('/checklists/traction-checklist', 'Traction checklist')
    ] }
  ]
});
