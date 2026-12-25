import { MCRAE_FIG, RG10_CH } from '../courtesy';
import { cards, dodont, facts, fig, how, link, p, pack, quickFig, sequence, table, warn } from './kit';

const C = (fig: string, page: string) => MCRAE_FIG(4, 'Closed management of fractures', fig, page);

export const traumaReduction = pack({
  id: 'trauma-reduction-guide', title: 'Closed Reduction: Reduce, Hold, Move', place: 'traumaCasts', updated: '2026-12-24',
  summary: 'The four steps of a closed reduction, shown on a Colles fracture: disimpact, unlock, reduce with the hinge, hold',
  aliases: ['closed reduction', 'manipulation', 'reduce hold move', 'Colles reduction', 'disimpaction', 'periosteal hinge', 'cotton loader', 'distal radius reduction', 'fracture manipulation'],
  badges: ['Rockwood ch. 10', 'McRae ch. 4'],
  basis: 'McRae 4e ch. 4 (Closed management of fractures: closed reduction). Cross-checked against Rockwood and Green 10e ch. 10 (see the Rockwood section)',
  tagline: 'Reduce, hold, move. Know the deformity, undo it in reverse order, and hold it with the hinge.',
  stats: [
    ['Reduce–Hold–Move', 'The sequence for every fracture, open or closed', 'info', 'McRae ch. 4 opening statement.'],
    ['Disimpact', 'Firm traction in the line of the limb, with counter-traction', 'op', 'McRae ch. 4: fragments cannot move until they are separated.'],
    ['Hinge', 'An intact periosteal hinge stops over-reduction and holds the reduction', 'ok', 'McRae ch. 4, Fig. 4.5.']
  ],
  look: [
    ['Reduce only if the position is not acceptable.', 'McRae ch. 4: many fractures are acceptable at presentation and need no reduction.'],
    ['Reduce at once if skin, soft tissue or nerves and vessels are at risk.', 'McRae ch. 4: urgent reduction; it need not be anatomical if surgery is planned.'],
    'List the displacement: shortening, impaction, translation, angulation, rotation'
  ],
  act: [
    ['Analgesia or anaesthesia first.', 'McRae ch. 4: needed for definitive reduction.'],
    ['Disimpact, unlock by exaggerating, reduce, then correct translation.', 'McRae ch. 4: the order for the Colles example.'],
    ['Hold at once in a backslab. Repeat the X-ray.', 'McRae ch. 4: the fracture slips unless it is supported promptly.']
  ],
  flags: [
    ['Reduction lost when traction is released: unstable.', 'McRae ch. 4: such fractures are not suitable for closed management.'],
    ['Cotton-loader position (full flexion): acute carpal tunnel syndrome.', 'McRae ch. 4.']
  ],
  numbers: ['Reduce–Hold–Move', 'Three people for three-point moulding (see casts page)', 'X-ray after every reduction'],
  key: [
    ['Do not apply excessive traction. The reduction is lost when you let go.', 'McRae ch. 4 common mistake in distal radius casting.'],
    ['Do not hold the wrist in extreme flexion.', 'McRae ch. 4: high rate of acute carpal tunnel syndrome.'],
    ['Check the dorsal skin during reduction. It can be trapped.', 'McRae ch. 4 assessment.']
  ],
  glance: [
    sequence('Colles reduction in order', 'Analgesia, assistant for counter-traction', 'Disimpact: firm traction in the line of the limb', 'Unlock: exaggerate the deformity, thumbs as fulcrum', 'Flex the fragment back, with ulnar deviation', 'Lateral push for any translation', 'Backslab, check X-ray'),
    cards('A Colles deformity has four parts', ['Tilt', 'Dorsal tilt', 'Flex the distal fragment back', 'op'], ['Short', 'Shortening and impaction', 'Traction to disimpact', 'op'], ['Radial', 'Loss of radial inclination', 'Ulnar deviation', 'op'], ['Shift', 'Radial translation', 'Push towards the ulna', 'op']),
    dodont(['Grip the thumb and fingers, not frail skin', 'Support the reduction at once', 'Repeat the X-ray'], ['Pull hard and long', 'Cast in full flexion', 'Leave the dorsal skin trapped'])
  ],
  mistakes: [
    ['Pulling too hard during the cast', 'The reduction falls apart when traction stops.', 'Use enough traction to disimpact, then rely on the hinge and moulding (McRae ch. 4).'],
    ['Casting in the cotton-loader position', 'Pressure on the median nerve.', 'Wrist slightly flexed and in ulnar deviation (McRae ch. 4).'],
    ['Gripping frail skin on the back of the hand', 'Tears and degloving, especially in the elderly.', 'Hold the thumb and fingers as shown in Fig. 4.4A (McRae ch. 4).']
  ],
  from: 'McRae 4e ch. 4.',
  refs: ['rg10-ch10', 'mcrae4-c4'],
  verify: ['ATLS is not among our sources.', 'Only the Colles fracture is described in McRae as the worked example. Other fracture patterns are in their own pages.', 'Rockwood and Green 10e ch. 10 was read for the key facts in the Rockwood section; where it differs from McRae both numbers are shown. Not every sentence of the chapter was compared.'],
  parts: [
    { id: 'when', title: 'When to reduce', refs: ['mcrae4-c4'], blocks: [
      p('Many fractures are acceptable as they are. Reduce when the position is not acceptable.'),
      facts(
        ['Urgent reduction: skin, soft tissue or nerve and vessel compromise. Swelling over the first hours can make a satisfactory look worse.', 'McRae ch. 4.'],
        ['If a surgical reduction is planned later, an urgent reduction does not have to be perfect.', 'McRae ch. 4.'],
        ['Definitive reduction: fractures such as Colles are treated by closed reduction and cast, often planned within a few days.', 'McRae ch. 4.'],
        ['Before you start, say what the displacement is and what steps will undo each part.', 'McRae ch. 4: a Colles fracture has dorsal tilt, shortening, loss of radial inclination and radial translation.']
      )
    ] },
    { id: 'steps', title: 'The steps, on a Colles fracture', refs: ['mcrae4-c4'], blocks: [
      quickFig('tr-red-unlock', 'Unlocking the fragment: exaggerate the deformity, use the thumbs as a fulcrum, then flex the distal fragment back into place.', C('4.4', '63')),
      how(
        ['1. Disimpact with traction', 'Firm traction in the line of the limb, with an assistant for counter-traction. A gentle give tells you the fragments have separated. Grip the thumb and fingers, not the dorsal skin.', 'McRae ch. 4, Figs 4.2 and 4.3.'],
        ['2. Unlock', 'Exaggerate the deformity so the spikes disengage. Put your thumbs over the fracture as a fulcrum and feel the dorsal cortices line up.', 'McRae ch. 4, Fig. 4.4.'],
        ['3. Reduce', 'Keep traction, flex the distal fragment back, and add ulnar deviation for the translation.', 'McRae ch. 4.'],
        ['4. Use the hinge', 'If the periosteum is intact it prevents over-reduction and stabilises the fracture when three-point pressure is kept. Pressure in the wrong place does the opposite.', 'McRae ch. 4, Fig. 4.5.'],
        ['5. Check and correct', 'The skin should move freely over the bone. Remaining translation: push towards the ulna and repeat exaggerate and reduce.', 'McRae ch. 4, Fig. 4.6.'],
        ['6. Hold', 'Hold the thumb in one hand and three fingers in the other, hand pronated, wrist slightly flexed and in ulnar deviation. Apply a backslab at once.', 'McRae ch. 4, Fig. 4.7.']
      ),
      fig('tr-red-hinge', 'Reduction with the periosteal hinge. A, pressure in the correct places. B, pressure in the wrong place.', C('4.5', '64')),
      fig('tr-red-disimpact', 'Disimpaction with traction, and a successful disimpaction.', C('4.2 and 4.3', '63')),
      warn('A reduction that is not held by this position is unstable and not suitable for closed management (McRae ch. 4).'),
      link('/topic/trauma-slab-upper-guide', 'Backslabs for the arm')
    ] },
    { id: 'rockwood', title: 'Cross-check: Rockwood and Green 10e', refs: ['rg10-ch10'], blocks: [
      table('Rockwood and Green against this page', ['Point', 'Rockwood and Green 10e', 'This page (McRae)'], [
        ['Three ways a cast holds a fracture', 'Three principles: use the intact soft tissue hinge, three-point fixation, and hydrostatic pressure', 'Reduce, hold with the hinge and moulding (McRae). Same idea'],
        ['When the hinge fails', 'The hinge is likely intact in a transverse low-energy fracture of a younger patient; it is unlikely to be intact after high-energy injury, in older patients with thin periosteum, or with spiral, butterfly, segmental or comminuted patterns, and when the ends overlap', 'Page says an unstable reduction is not suitable for closed management. Rockwood gives the reasons'],
        ['Holding unstable fractures', 'Cast treatment of unstable fractures is labour intensive; follow up closely until callus forms. If position slips, correct it without delay because soft tissue contracture makes late reduction harder. If the cast cannot hold position, think of surgery', 'Check and correct (step 5). No follow-up interval given'],
        ['Fixing angulation later', 'Wedging: cut the cast at the fracture level, leave a 2 to 3 cm hinge on the side of the deformity and open the window. Rotation is hard to correct by cutting; often better to remove and reapply', 'Not covered on this page']
      ], RG10_CH(10, 'Principles of Nonoperative Management of Fractures', 'Benjamin J. Ollivere and Andrew D. Duckworth')),
      warn('Not compared: Specific reduction manoeuvres for each fracture (Rockwood describes them in the regional chapters, which are compared on the fracture pages).')
    ] }
  ]
});

export const traumaSlabUpper = pack({
  id: 'trauma-slab-upper-guide', title: 'Backslabs for the Arm', place: 'traumaCasts', updated: '2026-12-24',
  summary: 'U-slab for the humeral shaft, above-elbow slab, wrist (Colles) slab: what each is for, materials, steps and safety checks',
  aliases: ['U-slab', 'backslab', 'above elbow slab', 'Colles backslab', 'wrist slab', 'plaster of Paris', 'humeral shaft splint', 'coaptation splint', 'thumb spica', 'volar slab', 'how to apply a slab', 'stockinette'],
  badges: ['Rockwood ch. 10', 'McRae ch. 4'],
  basis: 'McRae 4e ch. 4 (Backslabs, Table 4.1). Cross-checked against Rockwood and Green 10e ch. 10 (see the Rockwood section)',
  tagline: 'A backslab is quick and safe in the acute phase. Prepare everything first: plaster sets in minutes.',
  stats: [
    ['8 layers', 'Plaster slab thickness for U-slab and above-elbow slab', 'info', 'McRae ch. 4: 15 cm wide, eight layers.'],
    ['4 seconds', 'Soak time in tepid water', 'op', 'McRae ch. 4: hot water speeds setting and raises burn risk.'],
    ['6–8 layers', 'Wrist backslab, about 10 cm wide', 'info', 'McRae ch. 4.']
  ],
  look: [
    ['U-slab: humeral shaft fracture.', 'McRae ch. 4, Table 4.1.'],
    ['Above-elbow slab: distal humerus, elbow dislocation, forearm fracture.', 'McRae ch. 4, Table 4.1.'],
    ['Wrist slab: distal radius, scaphoid.', 'McRae ch. 4, Table 4.1.']
  ],
  act: [
    ['Rings off first. Everything ready before the slab is wet.', 'McRae ch. 4: plaster cures within a few minutes of wetting.'],
    ['Pad the edges and bony points. No bare plaster on the skin.', 'McRae ch. 4: plaster against skin can burn while curing.'],
    ['Check pulse, refill, sensation, then repeat the X-ray.', 'McRae ch. 4: any change means entrapment or a tight cast: remove it.']
  ],
  flags: [
    ['Change in pulse, refill or sensation after moulding: remove the slab.', 'McRae ch. 4 safety checks.'],
    ['A bandage does not allow for swelling.', 'McRae ch. 4: this cannot be relied on.']
  ],
  numbers: ['U-slab: hand’s-breadth below the axilla, around the elbow, over the shoulder', 'Wrist slab: metacarpal heads to three fingers below the elbow crease', 'Elbow free to 90 degrees; fingers and thumb free'],
  key: [
    ['The U-slab must pass over the shoulder.', 'McRae ch. 4: one that does not will slip down the arm.'],
    ['Wrist slab: do not go beyond the metacarpal necks. Put wool at the thumb base.', 'McRae ch. 4: the thumb base is the commonest place of later abrasion.'],
    ['Check sensation in median, radial and ulnar territories.', 'McRae ch. 4: index fingertip, dorsum of the index MCP joint, ulnar little finger.']
  ],
  glance: [
    sequence('Slab in order', 'Rings off, collect material', 'Stockinette', 'Wool, two layers, extra at bony points', 'Wet the slab 4 seconds, squeeze', 'Place slab, bandage', 'Checks, then repeat X-ray'),
    dodont(['Fold the stockinette back over the slab edges', 'Keep elbow, fingers and thumb free', 'Support the slab until it hardens'], ['Use hot water', 'Let plaster touch the skin', 'Extend beyond the metacarpal necks'])
  ],
  mistakes: [
    ['Slab edge abrading the thumb base', 'Most common abrasion site.', 'A small wool pad at the base of the thumb and folded-back stockinette (McRae ch. 4).'],
    ['U-slab that stops at the shoulder tip', 'It slides down the arm.', 'Run it over the point of the shoulder (McRae ch. 4).'],
    ['Not repeating the X-ray', 'You do not know if the reduction held.', 'Repeat radiographs are mandatory after any cast or slab (McRae ch. 4).']
  ],
  from: 'McRae 4e ch. 4.',
  refs: ['rg10-ch10', 'mcrae4-c4'],
  verify: ['ATLS is not among our sources.', 'Hand and finger splints, taping and thumb spica technique are described in McRae ch. 13 and are not copied here.', 'Rockwood and Green 10e ch. 10 was read for the key facts in the Rockwood section; where it differs from McRae both numbers are shown. Not every sentence of the chapter was compared.'],
  parts: [
    { id: 'which', title: 'Which slab', refs: ['mcrae4-c4'], blocks: [
      table('Which slab for which injury', ['Slab', 'Common indications'], [
      ['U-slab', 'Humeral shaft fracture'],
      ['Above-elbow', 'Distal humerus fracture, elbow dislocation, forearm fracture'],
      ['Wrist', 'Distal radius fracture, scaphoid fracture'],
      ['Volar hand slab', 'Metacarpal and phalangeal fracture'],
      ['Thumb spica', 'Base of thumb fracture, thumb MCP joint injury']
    ], 'Courtesy: McRae 4e ch. 4, Table 4.1 (upper limb).'),
      p('Hand injuries are covered in McRae ch. 13. Plaster cures within minutes, so prepare everything first.')
    ] },
    { id: 'uslab', title: 'U-slab (humeral shaft)', refs: ['mcrae4-c4'], blocks: [
      quickFig('tr-uslab', 'U-slab application, steps 1 to 6.', C('4.8', '66')),
      how(
        ['Measure', 'Eight layers of 15 cm slab, from a hand’s-breadth below the axilla, around the elbow, to over the point of the shoulder.', 'McRae ch. 4.'],
        ['Wool', 'Two thicknesses from the top of the shoulder to a third of the way down the forearm. Two extra turns at the elbow. No stockinette.', 'McRae ch. 4.'],
        ['Wet and place', 'Concertina, 4 seconds in tepid water, squeeze. Lateral arm, under the flexed elbow, up the medial side.', 'McRae ch. 4.'],
        ['Bandage and mould', 'Crepe bandage firm but not constricting. Mould gently against the deforming forces.', 'McRae ch. 4.'],
        ['Safety', 'Collar and cuff. Protect skin on the medial arm and chest wall. Check pulse, refill, sensation. Repeat X-ray.', 'McRae ch. 4.']
      ),
      p('Cumbersome, but it gives excellent pain relief (McRae ch. 4).')
    ] },
    { id: 'aeslab', title: 'Above-elbow slab', refs: ['mcrae4-c4'], blocks: [
      quickFig('tr-aeslab', 'Above-elbow backslab application: stockinette, wool, wet the slab, slab, bandage.', C('4.9', '67')),
      how(
        ['Position', 'Patient supports their own wrist, elbow at 90 degrees, forearm in mid-rotation (thumb up).', 'McRae ch. 4.'],
        ['Measure', 'Eight layers of 15 cm slab from the mid-humerus to the metacarpal necks. A 5 cm cut on each side at the elbow so it folds, not crumples.', 'McRae ch. 4.'],
        ['Steps', 'Stockinette from axilla to fingers (hole for the thumb). Wool two turns, extra at the elbow. Slab down the back of the arm, resting on the ulnar side of the hand. Bandage. Collar and cuff.', 'McRae ch. 4.'],
        ['Safety and X-ray', 'Same checks as above, and repeat X-ray while the anaesthetic is still working.', 'McRae ch. 4.']
      )
    ] },
    { id: 'wrist', title: 'Wrist (Colles) backslab', refs: ['mcrae4-c4'], blocks: [
      fig('tr-colles-slab', 'Colles backslab application: stockinette, wool, wet slab, slab, bandage.', C('4.11', '69')),
      how(
        ['Material', 'Slab about 10 cm wide, 6 to 8 layers, from the metacarpal heads to three fingers’ breadth below the elbow crease. Cut a V for the thumb and round the edges.', 'McRae ch. 4.'],
        ['Stockinette and wool', 'Measure elbow to fingertip, it shortens. Two layers of wool, half overlapped, extra at the wrist and ends, a small pad at the thumb base.', 'McRae ch. 4.'],
        ['Place the slab', 'Metacarpal heads just clear, V over the thumb base, up the back of the forearm slightly radial. It must not touch the skin directly.', 'McRae ch. 4.'],
        ['Fold and bandage', 'Fold the stockinette and wool back over the edges. Free movement of the MCP joints. Bandage snugly. Hold the slab until it hardens.', 'McRae ch. 4.'],
        ['Checks', 'Elbow, fingers and thumb move to 90 degrees. Colour and refill. Sensation: index fingertip (median), dorsum of index MCP joint (radial), ulnar side of little finger (ulnar).', 'McRae ch. 4.']
      ),
      warn('Time matters. The patient tires, the assistant tires, the fracture can slip, and the plaster cures within minutes (McRae ch. 4).'),
      link('/topic/trauma-reduction-guide', 'Closed reduction: reduce, hold, move')
    ] },
    { id: 'rockwood', title: 'Cross-check: Rockwood and Green 10e', refs: ['rg10-ch10'], blocks: [
      table('Rockwood and Green against this page', ['Point', 'Rockwood and Green 10e', 'This page (McRae)'], [
        ['Which slab for which fracture', 'Humeral shaft: lateral U slab. Elbow and forearm: posterior backslab. Distal radius and carpus: dorsal slab', 'Backslab wrist and U-slab described step by step'],
        ['Padding', 'Stockinette, then synthetic wool applied distal to proximal with 50% overlap, bony prominences padded (Table 10-4)', 'Wool pad at the thumb base, stockinette folded back. Compatible'],
        ['Stockinette length', 'Measure it to extend about 10 cm beyond the proposed cast length', 'Not stated for the upper limb; the leg slab page says 30 cm longer (McRae)'],
        ['Swelling', 'If swelling is expected, use a slab, not a full cast; a full cast is rarely applied immediately after injury because of compartment syndrome', 'Slab first, full cast later. Same'],
        ['After application', 'Check the joints above and below can move; get an X-ray; if there is swelling the cast should be cut; warn the patient of complications', 'Move elbow, fingers and thumb; check colour, refill and sensation; repeat radiographs mandatory. Same']
      ], RG10_CH(10, 'Principles of Nonoperative Management of Fractures', 'Benjamin J. Ollivere and Andrew D. Duckworth')),
      warn('Not compared: Rockwood gives no slab widths, layer counts or soaking time, so those numbers on this page rest on McRae only.')
    ] }
  ]
});

export const traumaSlabLower = pack({
  id: 'trauma-slab-lower-guide', title: 'Backslabs for the Leg', place: 'traumaCasts', updated: '2026-12-24',
  summary: 'Below-knee and above-knee slabs: stirrup, ankle in neutral, knee at 30 degrees, and why the Z-shape controls rotation',
  aliases: ['below knee backslab', 'above knee backslab', 'stirrup', 'ankle slab', 'tibial shaft splint', 'equinus', 'plantigrade', 'Z shape slab', 'knee 30 degrees', 'ankle fracture splint', 'tibial plateau splint'],
  badges: ['Rockwood ch. 10', 'McRae ch. 4'],
  basis: 'McRae 4e ch. 4 (below-knee and above-knee backslabs, reinforcement). Cross-checked against Rockwood and Green 10e ch. 10 (see the Rockwood section)',
  tagline: 'Ankle neutral. Knee bent to 30 degrees for tibial injuries. Do not lose the little toe.',
  stats: [
    ['Neutral', 'Ankle at 90 degrees, plantigrade', 'op', 'McRae ch. 4 key point: a neutral ankle shows the ankle is reduced and allows proper X-ray.'],
    ['30°', 'Knee flexion in an above-knee slab', 'op', 'McRae ch. 4: the knee must be flexed to 30 degrees when the plaster sets.'],
    ['2 x', 'The stirrup is twice the backslab length', 'info', 'McRae ch. 4: 10 cm slab, four layers.']
  ],
  look: [
    ['Below-knee: ankle fracture, foot injury.', 'McRae ch. 4, Table 4.1.'],
    ['Above-knee: tibial plateau, tibial shaft, knee dislocation.', 'McRae ch. 4, Table 4.1.']
  ],
  act: [
    ['Bend the knee while the plaster cures, so gastrocnemius relaxes.', 'McRae ch. 4: a straight knee pulls the foot into equinus.'],
    ['Align the patella with the first web space for correct rotation.', 'McRae ch. 4.'],
    ['Check all toes: the little toe is often lost in the slab.', 'McRae ch. 4 safety check.']
  ],
  flags: [
    ['Unable to move the toes, or numb foot: remove and re-check.', 'McRae ch. 4: sensation of the dorsum, first web space and sole.'],
    ['Rough plaster behind the thigh or no support under the metatarsal heads.', 'McRae ch. 4: the most common errors.']
  ],
  numbers: ['Below-knee slab: metatarsal heads to just above the calf belly', 'Above-knee slab: metatarsal heads to three-quarters up the thigh', 'Stockinette 30 cm longer than the limb'],
  key: [
    ['A below-knee slab does not stop the foot rotating around the tibia.', 'McRae ch. 4 key point.'],
    ['The Z-shape (ankle neutral, knee bent 30 degrees) prevents rotation around the tibia.', 'McRae ch. 4, Fig. 4.17.'],
    ['Reinforce with a stirrup or side slabs, not by thickening the whole slab.', 'McRae ch. 4: the ankle and knee are the weak points.']
  ],
  glance: [
    sequence('Leg slab in order', 'Measure on the other leg', 'Stockinette 30 cm longer, wool', 'Wet slab, place under foot, heel, calf', 'Stirrup', 'Bandage; sole against your abdomen, knee bent', 'Toes, refill, sensation, X-ray'),
    dodont(['Rest the sole against your abdomen to hold the ankle neutral', 'Elevate on pillows, extra under the knee', 'Support the metatarsal heads'], ['Cast with the knee straight', 'Leave the ankle in equinus', 'Leave rough plaster behind the thigh'])
  ],
  mistakes: [
    ['Applying the below-knee slab with the knee straight', 'The foot goes into equinus.', 'Support the leg with the knee bent so the calf muscle relaxes (McRae ch. 4).'],
    ['Little toe compressed in the slab', 'Pressure and refill problems go unnoticed.', 'Check every toe and ask the patient to move them (McRae ch. 4).'],
    ['Treating a tibial shaft with a below-knee slab alone', 'The foot rotates and the soft tissues are under tension.', 'Above-knee in the Z-position: ankle neutral, knee 30 degrees (McRae ch. 4).']
  ],
  from: 'McRae 4e ch. 4.',
  refs: ['rg10-ch10', 'mcrae4-c4'],
  verify: ['ATLS is not among our sources.', 'Traction splints and skeletal traction are covered on their own pages.', 'Rockwood and Green 10e ch. 10 was read for the key facts in the Rockwood section; where it differs from McRae both numbers are shown. Not every sentence of the chapter was compared.'],
  parts: [
    { id: 'bk', title: 'Below-knee slab', refs: ['mcrae4-c4'], blocks: [
      table('Backslab materials, leg', ['Slab', 'Slab width and layers', 'Stirrup', 'Bandage'], [
      ['Below-knee', '15 cm, 8 layers', '10 cm, 4 layers', '12 cm'],
      ['Above-knee', '15 cm, 8 layers', '10 cm, 4 layers', '12 cm']
    ], 'Courtesy: McRae 4e ch. 4.'),
      quickFig('tr-bk-steps', 'Below-knee backslab application: stockinette, wool, backslab, stirrup, bandage.', C('4.15', '71')),
      fig('tr-bk-position', 'Leg position for a below-knee slab: assistant holding the leg (A) or a thigh support (B).', C('4.13', '70')),
      how(
        ['Measure', 'On the other limb, from the metatarsal heads to just above the widest part of the calf. The stirrup is twice that length and can be thinner.', 'McRae ch. 4.'],
        ['Stockinette and wool', 'Stockinette toes to patella, generous. Two turns of wool, extra at the ankle, fibular head, and slab ends.', 'McRae ch. 4.'],
        ['Slab then stirrup', 'Assistant supports behind the knee and holds the great toe. Slab from metatarsal heads to the calf. Stirrup down the inside, under the heel, up the outside.', 'McRae ch. 4.'],
        ['Fold, bandage, mould', 'Fold the stockinette and wool back. Bandage. Rest the sole against your abdomen and push gently: the knee bends and the ankle stays neutral while it cures.', 'McRae ch. 4.'],
        ['Checks', 'Padding behind the calf and at the metatarsal heads. All toes visible with refill. Sensation: dorsum (superficial peroneal), first web (deep peroneal), sole (tibial). Repeat X-ray.', 'McRae ch. 4.']
      ),
      fig('tr-bk-stirrup', 'Below-knee backslab and stirrup, prepared.', C('4.14', '70'))
    ] },
    { id: 'ak', title: 'Above-knee slab and the Z-shape', refs: ['mcrae4-c4'], blocks: [
      quickFig('tr-z-shape', 'The importance of the Z-shape: ankle in neutral and knee bent to 30 degrees stops rotation around the tibia.', C('4.17', '73')),
      how(
        ['Who', 'Tibial plateau and shaft fractures and knee injuries. Uncomfortable: analgesia or sedation. At least two assistants, one for the foot and fracture, one for the thigh and knee.', 'McRae ch. 4.'],
        ['Measure', 'Metatarsal heads to three-quarters of the way up the thigh, on the other leg. Stockinette toes to groin, at least 30 cm longer.', 'McRae ch. 4.'],
        ['Place and reinforce', 'Smooth under the foot, heel and calf, then up the back of the knee and thigh. Stirrup, one U or one on each side. Add smaller pieces at weak points.', 'McRae ch. 4.'],
        ['Hold the position', 'Patella aligned with the first web space, ankle neutral, knee 30 degrees. Rest on pillows with an extra one behind the knee.', 'McRae ch. 4.']
      ),
      warn('The most common errors are rough exposed plaster behind the thigh and no support for the metatarsal heads (McRae ch. 4).'),
      link('/topic/trauma-full-cast-guide', 'Full casts and three-point moulding')
    ] },
    { id: 'rockwood', title: 'Cross-check: Rockwood and Green 10e', refs: ['rg10-ch10'], blocks: [
      table('Rockwood and Green against this page', ['Point', 'Rockwood and Green 10e', 'This page (McRae)'], [
        ['Backslab in the leg', 'Lower limb backslabs or dorsal slabs are applied to the posterior leg and calf to support the fracture until a full cast or surgery', 'Backslab to the metatarsal heads. Same'],
        ['Ankle position', 'Below-knee cast: ankle at 90 degrees, foot plantigrade, from below the fibular neck to the metatarsal heads', 'Ankle neutral or 90 degrees, plantigrade. Same'],
        ['Knee flexion', 'Long-leg cast: put on a below-knee cast, then flex the knee to about 10 degrees and add the thigh extension', 'Knee bent to 30 degrees for the above-knee slab (McRae), 5 to 20 degrees in the full cast (Handbook). Rockwood is in the lower range'],
        ['Stockinette length', 'Measure it to extend about 10 cm beyond the proposed cast length', '30 cm longer than the limb (McRae). Differs'],
        ['Peroneal nerve', 'Avoid pressure over the common peroneal nerve at the fibular neck, especially in a patellar-tendon-bearing cast', 'Do not lose the little toe; check toes. Fibular neck pressure is worth adding when you pad']
      ], RG10_CH(10, 'Principles of Nonoperative Management of Fractures', 'Benjamin J. Ollivere and Andrew D. Duckworth')),
      warn('Not compared: Rockwood gives no layer counts for lower limb slabs.')
    ] }
  ]
});
