import { dodont, facts, link, pack, quickFig, sequence } from './kit';
import { MCRAE_FIG } from '../courtesy';

export const traumaCastsExtra = pack({
  id: "trauma-casts-extra-guide", title: "More Casts: Shoulder Spica, PTB Cast, Walking Heel and Radial Gutter", place: 'traumaCasts', updated: '2027-01-01',
  summary: "Draft notes for shoulder spica, patellar tendon bearing cast, walking heel or iron, and radial gutter splint",
  aliases: ["shoulder spica", "ptb cast", "patellar tendon bearing cast", "sarmiento cast", "walking heel", "walking iron", "radial gutter splint", "boot cast"],
  badges: ['Draft, source to confirm'],
  basis: 'Written from general orthopaedic clinical knowledge on 1 Jan 2027 because no opened book or guideline gave steps for these items. Source to confirm: every line is flagged. No doses, sizes, weights or angles are given. Consultant to verify before clinical use',
  tagline: "General principles that apply to each: position, padding, moulding, check, aftercare. Details to confirm with a source.",
  stats: [['Draft', 'Clinical-knowledge page, source to confirm', 'info', "Clinical knowledge, source to confirm."]],
  look: [["Shoulder spica after shoulder fusion or reconstruction. PTB cast for tibial shaft fractures once swelling settles. Walking heel or iron to let a below-knee cast bear weight. Radial gutter for thumb side and index or middle finger injuries.", "Clinical knowledge, source to confirm."]],
  act: [["Follow the general cast rules first: stockinette, padding over bony points, smooth layers, mould, hold position until set, check the limb, give cast care advice.", "Clinical knowledge, source to confirm."]],
  flags: [["A shoulder spica and a hip spica are heavy and hard to nurse. Check skin, breathing and pressure areas.", "Clinical knowledge, source to confirm."]],
  numbers: ['No numbers given: source to confirm'],
  key: [["Shoulder spica holds the arm in a set position on a chest and pelvis frame. Position is set by the surgeon, not by default.", "Clinical knowledge, source to confirm."]],
  glance: [
    sequence("Any cast in order", "Position set by the surgeon", "Stockinette", "Padding, extra over bony points", "Layers without tension", "Mould and hold", "Check the limb", "Cast care advice"),
    dodont(["Pad bony points", "Mould with the palms", "Check circulation after"], ["Press with fingertips", "Leave a tight cast on a swollen limb", "Forget follow-up"])
  ],
  mistakes: [
    ["Using a full cast on a swollen limb", "Swelling increases pressure inside the cast.", "Use a slab first, then convert (McRae ch. 4)."],
    ["Fixed position not written in the notes", "Others cannot check the correct position.", "Write the position and the reason in the notes."],
    ["Skipping check after the cast", "Missed ischaemia or pressure injury.", "Check the extremity and skin before the patient leaves."]
  ],
  from: 'General orthopaedic clinical knowledge, draft.',
  refs: ['clinical-draft-1jan', 'mcrae4-ch4'],
  verify: ['Source to confirm: written from clinical knowledge, not from an opened source. Compare with your unit protocol and a textbook before use.', 'The figure is a related sourced figure, not a picture of every item on this page.'],
  parts: [
    { id: "spica", title: "Shoulder spica", refs: ['clinical-draft-1jan'], blocks: [
      quickFig('tr-fullcast', 'Related figure: full-cast technique, stockinette, wool, wet roll, plaster, bandage.', MCRAE_FIG(4, 'Closed management of fractures', '4.18', '74')),
      facts(
        ["Used after some shoulder fusions or reconstructions to hold the arm in a set position. The surgeon names the position.", "Clinical knowledge, source to confirm."],
        ["The cast covers the chest and part of the pelvis, with the arm on a support. Build the chest and pelvis base first, then the arm.", "Clinical knowledge, source to confirm."],
        ["Leave room for breathing and eating, and keep the skin under the cast protected.", "Clinical knowledge, source to confirm."],
        ["The arm abduction pillow is an alternative when hygiene matters (Essential Orthopedics, shoulder arthrodesis).", "Clinical knowledge, source to confirm."]
      )
    ] },
    { id: "ptb", title: "Patellar tendon bearing cast", refs: ['clinical-draft-1jan'], blocks: [
      facts(
        ["Used for a tibial shaft fracture after early swelling has settled, to allow weight bearing through the patellar tendon.", "Clinical knowledge, source to confirm."],
        ["The cast is a below-knee type, moulded over the patellar tendon and the sides of the tibia, with the foot in the chosen position.", "Clinical knowledge, source to confirm."],
        ["Check the knee and ankle can move, and that the heel does not press.", "Clinical knowledge, source to confirm."]
      ),
      link("/topic/trauma-tibial-shaft-guide", "Tibial shaft fractures")
    ] },
    { id: "walk", title: "Walking heel and walking iron", refs: ['clinical-draft-1jan'], blocks: [
      facts(
        ["A walking heel or iron fixes under a below-knee cast so the patient can weight bear, when the surgeon allows it.", "Clinical knowledge, source to confirm."],
        ["Fit it only after the cast is fully dry and firm.", "Clinical knowledge, source to confirm."],
        ["Advise that weight bearing is allowed only as instructed.", "Clinical knowledge, source to confirm."]
      )
    ] },
    { id: "radial", title: "Radial gutter splint", refs: ['clinical-draft-1jan'], blocks: [
      facts(
        ["Used for injuries on the thumb side, such as index or middle finger metacarpal and phalanx injuries.", "Clinical knowledge, source to confirm."],
        ["Same method as the ulnar gutter splint on the radial side. The steps are on the ulnar gutter page and are not repeated.", "Clinical knowledge, source to confirm."]
      ),
      link("/topic/ortho-ulnar-gutter-guide", "Ulnar gutter splint steps")
    ] }
  ]
});
