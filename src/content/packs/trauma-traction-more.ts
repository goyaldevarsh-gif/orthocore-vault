import { dodont, facts, link, pack, quickFig, sequence } from './kit';
import { APLEY_FIG } from '../courtesy';

export const traumaTractionMore = pack({
  id: 'trauma-traction-more-guide', title: 'More Traction: Sliding, Upper Femoral, Tibial, Metacarpal, Braun Frame, Stirrup and VAC', place: 'traumaCasts', updated: '2027-01-01',
  summary: 'Draft notes for less common traction types, the Böhler-Braun frame, tensioner, Böhler stirrup and the GS Kulkarni VAC',
  aliases: ['sliding traction','perkins traction','lateral upper femoral traction','distal tibial traction','metacarpal traction','bohler braun splint','braun frame','tensioner','bohler stirrup','gs kulkarni vac','special traction'],
  badges: ['Draft, source to confirm'],
  basis: 'Written from general orthopaedic knowledge on 1 Jan 2027. Source to confirm: no opened source gave steps for these. No weights, angles or pin positions are given. Consultant to verify before use',
  tagline: 'Principles only: pin clear of nerves and vessels, weight hangs free, daily pin-site and neurovascular check. Details per unit protocol.',
  stats: [['Draft', 'Clinical-knowledge page, source to confirm', 'info', "Clinical knowledge, source to confirm."]],
  look: [['Use when the surgeon orders a less common traction, or when a unit uses a frame or stirrup you have not seen.', "Clinical knowledge, source to confirm."]],
  act: [['Follow the traction checklist and the main traction guide for set-up and daily checks.', "Clinical knowledge, source to confirm."]],
  flags: [['Pin direction, weight and safe zone are not written on this page. Confirm from the AO Surgery Reference or the unit protocol before any pin.', "Clinical knowledge, source to confirm."]],
  numbers: ['No numbers given: source to confirm'],
  key: [['Weight hangs free. Pin sites and neurovascular status are checked every round.', "Clinical knowledge, source to confirm."]],
  glance: [
    sequence('Traction in order', 'Analgesia and consent', 'Sterile pin placement', 'Fit stirrup or bow', 'Rope over pulley, weight hangs free', 'X-ray', 'Daily pin-site and neurovascular check'),
    dodont(['Cap pin ends', 'Check toes hourly at first', 'Keep the heel off the bed'], ['Let the weight rest on the floor', 'Over-tension the wire', 'Skip pin care'])
  ],
  mistakes: [
    ['Pin through the wrong site', 'Nerve, vessel or joint injury.', 'Confirm the safe zone in the AO Surgery Reference first.'],
    ['Over-tensioned wire or bow', 'Wire bends or cuts out.', 'Tension per manufacturer instructions.'],
    ['No daily check', 'Missed infection or foot drop.', 'Use the traction checklist at every round.']
  ],
  from: 'General orthopaedic clinical knowledge, draft.',
  refs: ['clinical-draft-1jan', 'apley10-ch23', 'ao-skeletal-traction'],
  verify: ['Source to confirm: written from clinical knowledge. Compare with the AO Surgery Reference skeletal traction page and your unit protocol before use.', 'The figure is Apley 23.13 and shows methods of traction in general.'],
  parts: [
    { id: "sliding", title: "Sliding and Perkins-type traction", refs: ['clinical-draft-1jan'], blocks: [
      quickFig('apley-23-13-methods-of-traction', 'Related figure: methods of traction.', APLEY_FIG('23.13', '746')),
      facts(
        ["Sliding traction pulls through skin or a pin while the patient can move the limb in the bed. The weight hangs free over a pulley at the foot of the bed.", "Clinical knowledge, source to confirm."],
        ["Balanced traction supports the limb on a splint and slings so the patient can move and the bed can be raised. The balanced and Russell types are on the traction guide and are linked, not repeated.", "Clinical knowledge, source to confirm."],
        ["Weight, pin site and position are ordered by the surgeon per unit protocol. No weights are given here.", "Clinical knowledge, source to confirm."]
      ),
      link('/topic/trauma-traction-guide', 'Traction guide')
    ] },
    { id: "upper", title: "Lateral upper femoral and distal tibial traction", refs: ['clinical-draft-1jan'], blocks: [
      facts(
        ["Lateral upper femoral traction uses a pin through the upper femur from the lateral side, used in some hip and acetabular injuries to pull laterally. Site, pin type and weight: source to confirm.", "Clinical knowledge, source to confirm."],
        ["Distal tibial traction uses a pin through the distal tibia above the ankle joint when calcaneal or proximal tibial pins are unsuitable. Pin direction and safe zones: source to confirm from the AO Surgery Reference.", "Clinical knowledge, source to confirm."],
        ["For both: local anaesthetic, sterile technique, pin clear of the neurovascular structures, stirrup or bow fitted, pin ends capped, pin site care daily.", "Clinical knowledge, source to confirm."]
      )
    ] },
    { id: "meta", title: "Metacarpal traction", refs: ['clinical-draft-1jan'], blocks: [
      facts(
        ["Used rarely for hand and forearm injuries, with a pin through the metacarpals and the arm held on a frame. Indications, pin site and weight: source to confirm.", "Clinical knowledge, source to confirm."],
        ["Check the hand circulation and pin sites at each round.", "Clinical knowledge, source to confirm."]
      )
    ] },
    { id: "splints", title: "Böhler-Braun splint and tensioner", refs: ['clinical-draft-1jan'], blocks: [
      facts(
        ["The Böhler-Braun frame is a padded frame that holds the leg bent and raised, used with skeletal traction so the knee and hip can move. The McRae text describes the Braun frame for elevation (ch. 4).", "Clinical knowledge, source to confirm."],
        ["A tensioner (wire strainer) is the tool that tightens a traction bow or K-wire so the wire does not bend or slip. Use it as the manufacturer instructs. Do not over-tension.", "Clinical knowledge, source to confirm."],
        ["Set-up: pad the frame, rest the calf and foot in the sling, keep the heel free, and keep the toes visible. Weights and knee angle: per unit protocol.", "Clinical knowledge, source to confirm."]
      )
    ] },
    { id: "stirrup", title: "Böhler stirrup set-up", refs: ['clinical-draft-1jan'], blocks: [
      facts(
        ["The Böhler stirrup attaches to a transfixing pin and carries the rope to the weight. Fit it so the pin is straight and the stirrup does not press the skin.", "Clinical knowledge, source to confirm."],
        ["Order: pin placed, skin relieved around the pin ends, stirrup clipped on, tension set, rope over the pulley, weight hangs free.", "Clinical knowledge, source to confirm."],
        ["Check the pin sites and stirrup at every round.", "Clinical knowledge, source to confirm."]
      )
    ] },
    { id: "vac", title: "GS Kulkarni VAC machine", refs: ['clinical-draft-1jan'], blocks: [
      facts(
        ["The GS Kulkarni VAC is an Indian negative-pressure machine. This app has no opened source for its settings, so they are not written.", "Clinical knowledge, source to confirm."],
        ["Generic negative pressure wound therapy steps, contraindications and checks are on the NPWT page. Use the manufacturer leaflet for this machine.", "Clinical knowledge, source to confirm."]
      ),
      link('/topic/npwt', 'Negative pressure wound therapy')
    ] }
  ]
});
