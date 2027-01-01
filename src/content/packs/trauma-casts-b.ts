import { APLEY_FIG, KOVAL_CH, MCRAE_FIG, RG10_CH } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, p, pack, quickFig, sequence, table, warn } from './kit';

const C = (fig: string, page: string) => MCRAE_FIG(4, 'Closed management of fractures', fig, page);

export const traumaFullCast = pack({
  id: 'trauma-full-cast-guide', title: 'Full Casts, Moulding and Three-Point Fixation', place: 'traumaCasts', updated: '2026-12-24',
  summary: 'When a full cast is used, how to roll it, how to mould it with three points of pressure, and plaster versus synthetic',
  aliases: ['full cast', 'plaster cast', 'three point fixation', 'three-point moulding', 'cast moulding', 'fibreglass cast', 'synthetic cast', 'plaster of Paris', 'cast technique', 'cast padding', 'wrist cast'],
  badges: ['Rockwood ch. 10', 'McRae ch. 4'],
  basis: 'McRae 4e ch. 4 (Full casts, moulding and three-point fixation, synthetic casts). Cross-checked against Rockwood and Green 10e ch. 10 and the Handbook of Fractures 6e (see the cross-check sections)',
  tagline: 'Not for the first hours. A bent cast holds a straight bone. Use the flat of the hand.',
  stats: [
    ['Not in ED', 'A full cast is not recommended for acute treatment in the emergency department', 'warn', 'McRae ch. 4: swelling makes it hard to remove if circulation is compromised.'],
    ['3 points', 'Three points of pressure, so three hands: an assistant is essential', 'op', 'McRae ch. 4.'],
    ['2–3 layers', 'Over the shaft; 4 to 5 over the wrist', 'info', 'McRae ch. 4.']
  ],
  look: [
    ['Definitive treatment of many fractures, once swelling is controlled.', 'McRae ch. 4.'],
    ['A full cast supports better than a slab and allows three-point fixation.', 'McRae ch. 4.']
  ],
  act: [
    ['Wool two layers, extra at bony points and the ends.', 'McRae ch. 4.'],
    ['Smooth every layer so it becomes one mass of plaster.', 'McRae ch. 4: excludes trapped air.'],
    ['Mould with the heel of the hand and thenar eminence, never the fingertips.', 'McRae ch. 4: small-area pressure causes skin damage.']
  ],
  flags: [
    ['Swelling expected: do not use synthetic material.', 'McRae ch. 4: removal is harder than plaster.'],
    ['Any change in colour, refill or sensation: remove or split at once.', 'McRae ch. 4.']
  ],
  numbers: ['Plaster roll: 8 to 10 cm upper limb, 15 cm lower limb', 'Check X-ray after every cast', 'Mould until the plaster has set'],
  key: [
    ['A well-moulded cast is never flat on the outside.', 'McRae ch. 4: a bent cast is needed to hold a straight bone.'],
    ['Three-point moulding uses the intact periosteal hinge on the compression side.', 'McRae ch. 4: in a Colles fracture the dorsal periosteum is intact and the volar torn.'],
    ['Judge your moulding from the X-ray: look at where the wool is compressed.', 'McRae ch. 4.']
  ],
  glance: [
    sequence('Full cast in order', 'Stockinette, extra length', 'Wool, half overlapped', 'Wet the roll until bubbles stop', 'Roll plaster from the straightest part, smooth each layer', 'Mould with three-point pressure', 'Fold edges back, checks, X-ray'),
    cards('Plaster or synthetic?', ['Plaster', 'Moulds well, cheap, heavy', 'Easier to remove', 'ok'], ['Synthetic', 'Light, strong, can get wet', 'Harder to mould and remove; gloves', 'info']),
    dodont(['Moulding with the flat of the hand', 'Ease your hand back and forth over a long area', 'Hold the mould until the plaster sets'], ['Press with fingertips', 'Use synthetic when swelling is expected', 'Leave the edges unprotected'])
  ],
  mistakes: [
    ['Pressing with fingertips', 'High pressure under a small area damages skin.', 'Use the heel of the hand and thenar eminence (McRae ch. 4).'],
    ['Full cast in the acute phase', 'Harder to remove if swelling compromises circulation.', 'Backslab first, full cast later (McRae ch. 4).'],
    ['Leaving a hard plaster edge at the thumb base', 'Abrasion at the thumb web.', 'Trim the bandage and roll the stockinette and wool back over the edge (McRae ch. 4).']
  ],
  from: 'McRae 4e ch. 4.',
  refs: ['rg10-ch10', 'koval-hof6', 'mcrae4-c4'],
  verify: ['ATLS is not among our sources.', 'The full ankle cast for unstable ankle fractures is described in McRae ch. 21 and is not copied here.', 'Rockwood and Green 10e ch. 10 was read for the key facts in the Rockwood section; where it differs from McRae both numbers are shown. Not every sentence of the chapter was compared.'],
  parts: [
    { id: 'technique', title: 'Rolling the cast', refs: ['mcrae4-c4'], blocks: [
      quickFig('tr-fullcast', 'Full-cast technique: stockinette, wool, wet roll, plaster, bandage. Layers: three over the shaft, five over the wrist.', C('4.18', '74')),
      how(
        ['Prepare', 'Plaster rolls (8 to 10 cm arm, 15 cm leg), stockinette, wool, tepid water, rings off. Everything to hand: it cures in minutes.', 'McRae ch. 4.'],
        ['Stockinette and wool', 'Two layers of wool, each half over the last, extra at bony points and both ends, a pad at the thumb base.', 'McRae ch. 4.'],
        ['Wet the roll', 'Hold roll and tail so the tail is not lost. Tepid water until the bubbles stop. Squeeze gently.', 'McRae ch. 4.'],
        ['Roll', 'Start at the straightest part. Use only enough tension to compress the wool to half thickness. Catch the edge with the other thumb for neat tucks.', 'McRae ch. 4.'],
        ['Smooth every layer', 'Two or three layers on the shaft, four or five over the wrist. Care at the thumb web.', 'McRae ch. 4.'],
        ['Finish', 'Roll the stockinette and wool back before the last turn so the edge is padded. Check elbow, fingers and thumb move to 90 degrees. Colour, refill, sensation. Check X-ray.', 'McRae ch. 4.']
      )
    ] },
    { id: 'mould', title: 'Moulding: three-point fixation', refs: ['mcrae4-c4'], blocks: [
      fig('tr-3point', 'Three-point fixation of a Colles fracture: 1 volar fulcrum at the fracture, 2 and 3 dorsal pressure proximal and distal.', C('4.19', '75')),
      facts(
        ['The periosteum is torn on the tension side of the fracture and intact on the compression side. Use the intact side as a hinge.', 'McRae ch. 4.'],
        ['Press on the volar side at the fracture (1), then on the dorsum proximal (2) and distal (3). The dorsal periosteum comes under tension and gives stability.', 'McRae ch. 4, Fig. 4.19.'],
        ['Use the heel of the hand and thenar eminence. Ask the assistant to use a flat hand and to ease back and forth over a long area, for example the back of the thigh.', 'McRae ch. 4.'],
        ['Keep the mould until the plaster sets.', 'McRae ch. 4.']
      ),
      ifthen('Plaster or synthetic?', [
        ['Swelling expected', 'Plaster. A synthetic cast is harder to remove', 'McRae ch. 4.'],
        ['Fracture clinic, swelling settled', 'Synthetic is usually preferred: lighter, stronger, water resistant', 'McRae ch. 4.'],
        ['Using synthetic', 'Wear gloves, it irritates skin. It moulds less well and the edges are more abrasive', 'McRae ch. 4.']
      ])
    ] },
    { id: 'rockwood', title: 'Cross-check: Rockwood and Green 10e', refs: ['rg10-ch10', 'koval-hof6'], blocks: [
      table('Rockwood and Green against this page', ['Point', 'Rockwood and Green 10e', 'This page (McRae)'], [
        ['Padding and overlap', 'Two layers of wool, the second with 50% overlap; excess padding allows redisplacement of a reduced fracture, too little causes skin problems and compartment syndrome', '50% overlap, at least two layers (Handbook), extra over prominences. Same'],
        ['Cast bandage and moulding', 'Keep bandages flat; mould while the cast hardens without indenting it; do not block joint motion; X-ray afterwards', 'Moulding and three-point fixation described. Same'],
        ['Three-point fixation', 'Works through a soft tissue hinge, for example a transverse tibial fracture or a young patient with a distal radius fracture; in an older patient the periosteum is thin and the hinge unreliable', 'Colles: volar fulcrum at the fracture, dorsal pressure proximal and distal, using the dorsal periosteum. Rockwood adds that this fails in older patients'],
        ['Long arm cast', 'Elbow 90 degrees, wrist 30 degrees dorsiflexion, from below the axilla to just proximal to the MCP joints with the thumb free', 'Not given in this form'],
        ['Hand cast position', 'Burkhalter cast: wrist 40 degrees dorsiflexion, MCP joints 70 to 90 degrees flexion. James cast also keeps IP joints in full extension', 'MCP flexed 70 to 90 degrees, IP joints extended (Handbook). Same'],
        ['Long-leg cast', 'Below-knee cast first, then flex the knee to about 10 degrees; patellar tendon bearing cast after a few weeks for tibial shaft fractures', 'Knee 5 to 20 degrees (Handbook). Same range']
      ], RG10_CH(10, 'Principles of Nonoperative Management of Fractures', 'Benjamin J. Ollivere and Andrew D. Duckworth')),
      warn('Not compared: Plaster temperature and widths (Handbook numbers) are not given in Rockwood.')
    ] },
    { id: 'koval', title: 'Cross-check: Handbook of Fractures 6e', refs: ['koval-hof6', 'mcrae4-c4'], blocks: [
      table('Casting details', ['Point', 'Handbook of Fractures'], [
        ['Goal', 'Semirigid immobilisation with no pressure or skin complications; use with caution in acute fractures because of swelling'],
        ['Padding', 'Distal to proximal, 50% overlap, at least two layers, extra at fibular head, malleoli, patella, condyles, olecranon'],
        ['Plaster', 'Cold water gives longer moulding time; hot water can burn. Room temperature preferred. Widths: thigh 6 in, leg 4 to 6 in, arm 4 to 6 in, forearm 2 to 4 in'],
        ['Fibreglass', 'Harder to mould, more resistant to moisture, two to three times stronger for a given thickness'],
        ['Below-knee cast', 'Support the metatarsal heads, ankle neutral, toes free, pad the fibular head and sole; build up the sole for walking'],
        ['Above-knee cast', 'Below-knee first, knee 5 to 20° flexion, mould the supracondylar femur, extra padding in front of the patella'],
        ['Short and long arm', 'MCP joints free (not beyond the proximal palmar crease), thumb free to the metacarpal base; mould with the heels of the palm only'],
        ['Position of function', 'Ankle neutral; hand with MCP flexed 70 to 90° and IP joints extended']
      ], KOVAL_CH(1, 'Closed Reduction, Casting, and Traction'))
    ] }
  ]
});

export const traumaSling = pack({
  id: 'trauma-sling-guide', title: 'Slings and Limb Elevation', place: 'traumaCasts', updated: '2026-12-24',
  summary: 'Broad arm sling, elevation sling, collar and cuff and the Bradford sling: which sling for which injury, and why hands must not hang',
  aliases: ['broad arm sling', 'elevation sling', 'collar and cuff', 'Bradford sling', 'triangular bandage', 'arm sling', 'limb elevation', 'Braun frame', 'hand swelling', 'clavicle sling', 'proximal humerus sling'],
  badges: ['Rockwood ch. 10', 'McRae ch. 4'],
  basis: 'McRae 4e ch. 4 (Limb elevation). Cross-checked against Rockwood and Green 10e ch. 10 (see the Rockwood section)',
  tagline: 'Swelling follows gravity. Raise the hand above the elbow, and the foot above the heart.',
  stats: [
    ['Broad sling', 'Supports elbow to wrist: clavicle, AC joint, proximal humerus', 'info', 'McRae ch. 4.'],
    ['Elevation sling', 'Hand on the opposite shoulder: for hand injuries', 'op', 'McRae ch. 4.'],
    ['Foot above heart', 'Lower limb elevation, not just a chair', 'warn', 'McRae ch. 4: a leg at hip level in a chair will swell.']
  ],
  look: [
    ['Clavicle or AC injury: broad arm sling.', 'McRae ch. 4: more comfortable if the elbow is supported.'],
    ['Hand injury: elevation sling or collar and cuff held up. Not a broad sling.', 'McRae ch. 4: a broad sling lets the hand hang and constricts the wrist.']
  ],
  act: [
    ['Reef knot behind the shoulder, never over the fingers.', 'McRae ch. 4.'],
    ['Inpatient with swelling: Bradford sling.', 'McRae ch. 4: made from a pillowcase, string and a drip stand.'],
    ['Leg: pillows or a Braun frame, foot above heart level.', 'McRae ch. 4.']
  ],
  flags: [
    ['Hand hanging in a dependent position.', 'McRae ch. 4: it encourages hand swelling.'],
    ['Stiff shoulder in a Bradford sling.', 'McRae ch. 4: give short periods out of the sling.']
  ],
  numbers: ['Elbow at 90 degrees in a broad sling', 'Collar-and-cuff keeps the hand above the elbow', 'Foot above the heart for leg elevation'],
  key: [
    ['A collar-and-cuff does not support the elbow. The arm weight gives gentle traction in proximal humeral fractures.', 'McRae ch. 4.'],
    ['Position the cuff so the hand and wrist stay above the elbow.', 'McRae ch. 4: a dependent position must be avoided.']
  ],
  glance: [
    cards('Which sling', ['Broad', 'Clavicle, AC joint', 'Supports the elbow', 'ok'], ['Elevation', 'Hand injury, swelling', 'Hand on opposite shoulder', 'op'], ['Collar and cuff', 'Proximal humerus, hand if raised', 'Cuff keeps hand above elbow', 'info'], ['Bradford', 'Inpatient, hand or forearm swelling', 'Pillowcase and drip stand', 'info']),
    dodont(['Hand higher than the elbow', 'Reef knot behind the shoulder', 'Foot above the heart for leg injuries'], ['Broad sling for a swollen hand', 'Tie the knot over the fingers', 'Rest the leg at hip level in a chair'])
  ],
  mistakes: [
    ['Putting a swollen hand in a broad arm sling', 'The hand hangs and swelling worsens.', 'Use an elevation sling or Bradford sling (McRae ch. 4).'],
    ['Leaving a leg injury resting in a chair', 'The leg at hip level swells.', 'Raise the foot above the heart on pillows or a Braun frame (McRae ch. 4).'],
    ['A collar and cuff with the hand hanging below the elbow', 'Dependent hand and wrist constriction.', 'Place the cuff so the hand and wrist are above the elbow (McRae ch. 4).']
  ],
  from: 'McRae 4e ch. 4.',
  refs: ['rg10-ch10', 'mcrae4-c4'],
  verify: ['ATLS is not among our sources.', 'Rockwood and Green 10e ch. 10 was read for the key facts in the Rockwood section; where it differs from McRae both numbers are shown. Not every sentence of the chapter was compared.'],
  parts: [
    { id: 'broad', title: 'Broad arm sling', refs: ['mcrae4-c4'], blocks: [
      quickFig('tr-sling-broad', 'Application of a broad arm sling.', C('4.21', '77')),
      how(
        ['1', 'Hand across the abdomen, elbow at 90 degrees. Place the triangular bandage under the forearm and shoulder, apex towards the elbow, the long edge hanging vertically.', 'McRae ch. 4.'],
        ['2', 'Bring the lower point up over the elbow and around the neck. Tie a reef knot with the other corner.', 'McRae ch. 4.'],
        ['3', 'Pin the loose apex behind the point of the elbow.', 'McRae ch. 4.']
      ),
      p('Use it for clavicle fractures and AC joint sprains, which are more comfortable with the elbow supported. Avoid it for hand injuries.')
    ] },
    { id: 'elevation', title: 'Elevation sling, collar and cuff, Bradford sling', refs: ['mcrae4-c4'], blocks: [
      fig('tr-sling-elev', 'Application of an elevation sling. The last picture shows the dependent position to avoid.', C('4.22', '78')),
      fig('tr-sling-collar', 'Limb elevation: A, hand on the opposite shoulder. B, collar and cuff.', C('4.20', '76')),
      fig('tr-sling-bradford', 'Making a Bradford sling from a pillowcase.', C('4.23', '79')),
      how(
        ['Elevation sling', 'Hand on the opposite shoulder, triangular bandage over forearm and shoulder, apex at the elbow. Lower point under the elbow and across the back, reef knot just behind the shoulder, not over the fingers. Pin the apex.', 'McRae ch. 4.'],
        ['Bradford sling', 'Pillowcase, opening to the ceiling. Pinch one lower corner and push it into the opposite corner. Bring the top corners together. Rest the elbow in the new corner. Tie string to the top and attach to a drip stand.', 'McRae ch. 4.']
      ),
      facts(
        ['The Bradford sling is highly effective, but the shoulder may feel stiff: allow short periods out of the sling. Change the drip stand height so the elbow rests on the bed or chair arm.', 'McRae ch. 4.'],
        ['Lower limb: the foot must be above the level of the heart, in bed or chair. Pillows or a Braun frame are enough.', 'McRae ch. 4.']
      ),
      link('/topic/trauma-cast-care-guide', 'Cast care, constriction and removal')
    ] },
    { id: 'rockwood', title: 'Cross-check: Rockwood and Green 10e', refs: ['rg10-ch10'], blocks: [
      table('Rockwood and Green against this page', ['Point', 'Rockwood and Green 10e', 'This page (McRae)'], [
        ['Which fractures', 'Clavicle, scapula, proximal humerus, radial head and neck: a sling until comfort allows motion', 'Sling for the arm at 90 degrees. Same use'],
        ['How long', 'Sling for about 2 weeks, then physiotherapy and mobilisation. Longer immobilisation does not help', 'Duration not stated on this page'],
        ['Figure-of-eight bandage', 'Loosens quickly and is no better than a sling; the sling gives less discomfort and fewer complications', 'Not covered'],
        ['Elevation', 'Not discussed as a numbered recommendation in the chapter text read', 'Foot above the heart on pillows or a Braun frame (McRae)']
      ], RG10_CH(10, 'Principles of Nonoperative Management of Fractures', 'Benjamin J. Ollivere and Andrew D. Duckworth')),
      warn('Not compared: Cuff and elevation details, Bradford sling, and Rockwood advice on elevation were not found in the chapter text.')
    ] }
  ]
});

export const traumaCastCare = pack({
  id: 'trauma-cast-care-guide', title: 'Cast Care, Constriction and Removal', place: 'traumaCasts', updated: '2026-12-24',
  summary: 'What to tell the patient, how to act on a tight cast, how to remove a slab or saw a cast, ring removal, and when to choose an orthosis',
  aliases: ['cast care', 'cast constriction', 'tight cast', 'cast removal', 'plaster saw', 'bivalve', 'ring removal', 'orthosis', 'moon boot', 'cast checks', 'swelling in cast', 'split the cast', 'plaster shears', 'cast window'],
  badges: ['Rockwood ch. 10', 'McRae ch. 4'],
  basis: 'McRae 4e ch. 4 (Cast aftercare, constriction, removal, orthoses). Cross-checked against Rockwood and Green 10e ch. 10 and the Handbook of Fractures 6e (see the cross-check sections)',
  tagline: 'Pain or numbness under a cast: split it to skin first, think about the fracture second.',
  stats: [
    ['To skin', 'Split the cast and padding from end to end, down to skin', 'warn', 'McRae ch. 4 key point.'],
    ['15–20 min', 'Elevate and reassess mild tightness', 'info', 'McRae ch. 4: if better, continue elevation. If not, split.'],
    ['3 questions', 'Comfortable? Loose? Joints free?', 'ok', 'McRae ch. 4: ask at every clinic visit.']
  ],
  look: [
    ['Pain, swelling, discolouration, paraesthesia, numbness: return at once.', 'McRae ch. 4: tell patients this in words and in writing.'],
    'Move the fingers or toes and the joints above and below',
    'Keep the cast dry and raised; nothing down the cast'
  ],
  act: [
    ['Mild tightness: elevate high and reassess at 15 to 20 minutes.', 'McRae ch. 4.'],
    ['Worse or neurovascular change: split from end to end to skin.', 'McRae ch. 4: loss of fracture position is a secondary concern.'],
    ['Still bad after splitting: urgent senior review.', 'McRae ch. 4: think compartment syndrome, vessel entrapment, arterial dissection.']
  ],
  flags: [
    ['Not relieved by splitting: delay is limb-threatening.', 'McRae ch. 4.'],
    ['Plaster saw plunging beyond the cast.', 'McRae ch. 4: burns and cuts if used wrongly.']
  ],
  numbers: ['Reassess after 15 to 20 minutes of elevation', 'Saw: move 2 cm between cuts', 'Rings off before swelling'],
  key: [
    ['A split cast needs a light crepe bandage to hold it, and acts as a splint.', 'McRae ch. 4.'],
    ['Cut a window if the patient has pain, and replace the window. Otherwise skin swells through it.', 'McRae ch. 4.'],
    ['A loose cast gives no support. Exchange it unless the reduction was difficult.', 'McRae ch. 4.']
  ],
  glance: [
    sequence('Tight cast in order', 'Elevate high, reassess in 15 to 20 minutes', 'No better: split cast, padding and skin layer to skin, end to end', 'Elevate, crepe bandage on top', 'Still symptoms: senior now', 'Think compartment syndrome, vessel injury'),
    dodont(['Split every layer to skin', 'Move the blade up and down, 2 cm steps', 'Cut a window, then replace it'], ['Wait for the fracture position', 'Slide the saw sideways', 'Leave a window off'])
  ],
  mistakes: [
    ['Worrying about fracture position when the limb is compromised', 'Time lost in a limb-threatening situation.', 'Split first. Position is secondary (McRae ch. 4).'],
    ['Splitting only the cast', 'Wool and stockinette still constrict.', 'Cut all padding and dressings down to skin (McRae ch. 4).'],
    ['Leaving a window out', 'Skin swells through the window and is injured on the sawn edge.', 'Replace the window every time (McRae ch. 4).']
  ],
  from: 'McRae 4e ch. 4.',
  refs: ['rg10-ch10', 'koval-hof6', 'mcrae4-c4', 'mcrae4-c3'],
  verify: ['ATLS is not among our sources.', 'Compartment syndrome after a cast is on its own page.', 'Rockwood and Green 10e ch. 10 was read for the key facts in the Rockwood section; where it differs from McRae both numbers are shown. Not every sentence of the chapter was compared.'],
  parts: [
    { id: 'aftercare', title: 'Aftercare and constriction', refs: ['mcrae4-c4'], blocks: [
      facts(
        ['Give verbal and written instructions: return for pain, excessive swelling, discolouration, paraesthesia or numbness.', 'McRae ch. 4.'],
        ['Move the neighbouring joints and keep fingers or toes mobile. Stretch the elbow and shoulder, or hip and knee, for about 5 minutes every waking hour.', 'McRae ch. 4.'],
        ['Keep the cast clean and dry. Water under it macerates the skin. Nothing is pushed down inside. Keep it elevated.', 'McRae ch. 4.']
      ),
      ifthen('Tight cast', [
        ['Mild: modest swelling and some discomfort', 'High elevation, reassess after 15 to 20 minutes. If better, continue', 'McRae ch. 4.'],
        ['Not improved, severe, or any new neurovascular change', 'Split cast, padding and dressings from end to end to skin', 'McRae ch. 4.'],
        ['Splitting does not help', 'Urgent senior review for compartment syndrome, vessel entrapment, arterial dissection', 'McRae ch. 4.']
      ]),
      link('/topic/trauma-compartment-guide', 'Acute compartment syndrome')
    ] },
    { id: 'removal', title: 'Removing a slab or cast', refs: ['mcrae4-c4'], blocks: [
      quickFig('tr-cast-remove', 'Backslab removal with bandage scissors.', C('4.24', '80')),
      how(
        ['Backslab', 'Cut the bandages, wool and stockinette until skin is fully visible, with bandage scissors. Ease back the plaster edges. Check hardened blood-stained dressings: they constrict too.', 'McRae ch. 4.'],
        ['Plaster saw', 'Sharp blade. Choose a padded line, not over a bony prominence (volar wrist and forearm, anterior leg). Cut straight down until the noise changes and resistance falls, lift, move 2 cm, repeat. Never slide sideways. Pain means you are plunging too deep. Spread the cast, then cut all padding to skin.', 'McRae ch. 4.'],
        ['Bivalve', 'A leg cast can be divided completely into two shells with two longitudinal cuts.', 'McRae ch. 4.'],
        ['Shears', 'Start at one end between the plaster and the wool, lower blade parallel to the limb. Lift the upper blade and push forward so the plaster fills the throat of the shears. Cut with the upper blade. Spread, then cut the padding.', 'McRae ch. 4.']
      ),
      fig('tr-cast-saw', 'Using a plaster saw: the blade oscillates and moves up and down, not sideways.', C('4.25', '80')),
      warn('Warn the patient: the saw and vacuum are noisy (McRae ch. 4).')
    ] },
    { id: 'clinic', title: 'Clinic checks, rings and orthoses', refs: ['mcrae4-c4'], blocks: [
      table('Three questions at every visit', ['Question', 'If the answer is a problem'], [
        ['Is the cast comfortable?', 'Remove it, or cut a window and replace it. Consider an orthosis'],
        ['Is it loose?', 'Test by moving it up and down. Exchange it, unless a lost reduction would be worse'],
        ['Does it allow the next joint to move?', 'Trim or replace']
      ], 'McRae 4e ch. 4, cast checks in the outpatient clinic.'),
      fig('tr-ring-remove', 'Ring removal with twine.', C('4.26', '81')),
      facts(
        ['Remove rings as early as possible after injury, before swelling.', 'McRae ch. 4.'],
        ['A tight ring: oil or washing-up liquid. Still stuck: compress the finger distally with twine and ease the ring over it. Otherwise a ring cutter.', 'McRae ch. 4.'],
        ['Orthoses (walker boot, hinged knee brace, wrist splint, mallet splint) let the patient adjust, wash and wean. Preferred to a cast for stable injuries and after surgery, where possible.', 'McRae ch. 4.']
      )
    ] },
    { id: 'rockwood', title: 'Cross-check: Rockwood and Green 10e', refs: ['rg10-ch10', 'koval-hof6'], blocks: [
      table('Rockwood and Green against this page', ['Point', 'Rockwood and Green 10e', 'This page (McRae)'], [
        ['Main complication', 'Raised intracompartmental pressure, leading to compartment syndrome, nerve injury, muscle wasting and pressure sores; also blisters and allergy', 'Constriction is the main cause of limb loss in cast care. Same message'],
        ['If swelling', 'If there is swelling the cast should be cut', 'Split first, position is secondary; cut padding to skin (McRae); univalve about 30%, bivalve about 60% pressure drop (Handbook)'],
        ['Patient advice', 'Warn about complications, keep the cast dry, put nothing down it', 'Move neighbouring joints; stretch every hour. Same direction'],
        ['Wedging', 'Hinge of 2 to 3 cm left intact when opening a window to correct angulation', 'Window replaced after use (McRae)']
      ], RG10_CH(10, 'Principles of Nonoperative Management of Fractures', 'Benjamin J. Ollivere and Andrew D. Duckworth')),
      warn('Not compared: Saw technique, elevation timing (15 to 20 minutes), and pressure drops on this page are not in the Rockwood chapter text read.')
    ] },
    { id: 'koval', title: 'Cross-check: Handbook of Fractures 6e', refs: ['koval-hof6', 'mcrae4-c4'], blocks: [
      table('Complications of casts and splints', ['Problem', 'Handbook of Fractures'], [
        ['Pressure necrosis', 'Can start as early as 2 hours after application'],
        ['Tight cast', 'Univalving alone drops pressure about 30%, bivalving about 60%; cutting the padding reduces it further; cast spreaders help'],
        ['Thermal injury', 'Avoid plaster over 10 ply and water hotter than 24°C; unusual with fibreglass'],
        ['Removal injuries', 'Cuts and burns from poor saw technique'],
        ['Thrombosis', 'More with lower limb immobilisation, prophylaxis debated; upper limb up to 0.7%'],
        ['Stiffness', 'Leave joints free where possible; otherwise position of function']
      ], KOVAL_CH(1, 'Closed Reduction, Casting, and Traction'))
    ] }
  ]
});

export const traumaTraction = pack({
  id: 'trauma-traction-guide', title: 'Traction: Skin, Skeletal Pins and Tongs', place: 'traumaCasts', updated: '2026-12-24',
  summary: 'Buck skin traction limits, skeletal traction weights, tibial, femoral, calcaneal and olecranon pins, Gardner-Wells tongs, halo, spanning external fixator',
  aliases: ['traction', 'skin traction', 'Buck traction', 'skeletal traction', 'tibial pin', 'femoral pin', 'calcaneal pin', 'Steinmann pin', 'Gardner-Wells tongs', 'halo', 'external fixator', 'Thomas splint', 'traction weight'],
  badges: ['Rockwood ch. 10', 'Handbook of Fractures ch. 1'],
  basis: 'Handbook of Fractures 6e ch. 1 (Closed reduction, casting and traction). Cross-checked against Rockwood and Green 10e ch. 10 and the Handbook of Fractures 6e (see the cross-check sections)',
  tagline: 'Skin traction up to 7 to 10 lb. Skeletal traction up to 15% to 20% of body weight.',
  stats: [
    ['7 to 10 lb', 'Skin traction maximum', 'warn', 'Handbook of Fractures ch. 1: limited force; skin problems in the elderly.'],
    ['15 to 20%', 'Body weight, skeletal traction (lower limb)', 'info', 'Handbook of Fractures ch. 1.'],
    ['2 cm / 1 cm', 'Tibial pin: behind and below the tubercle', 'op', 'Handbook of Fractures ch. 1: lateral to medial.'],
    ['5 lb steps', 'Gardner-Wells: start 5 lb, add 5 lb with films', 'info', 'Handbook of Fractures ch. 1.']
  ],
  look: [
    ['Use traction for temporary stabilisation of long bone, pelvic and acetabular fractures until surgery.', 'Handbook of Fractures ch. 1.'],
    ['Skin or skeletal is a case decision. Skin traction cannot control length and rotation in theatre.', 'Handbook of Fractures ch. 1.'],
    'Check skin, pin sites and neurovascular status every shift'
  ],
  act: [
    ['Skeletal pin: local anaesthetic down to the periosteum. Insert from the side that keeps the pin away from the nerve or vessel.', 'Handbook of Fractures ch. 1.'],
    ['Tibia: lateral to medial. Femur: medial to lateral. Calcaneus: medial to lateral.', 'Handbook of Fractures ch. 1.'],
    ['Release skin at entry and exit; pad sharp ends.', 'Handbook of Fractures ch. 1.']
  ],
  flags: [
    ['Skin traction in elderly or rheumatoid skin: watch for breakdown.', 'Handbook of Fractures ch. 1.'],
    ['Distal femoral pin: spread down to bone to protect the superficial femoral artery.', 'Handbook of Fractures ch. 1.']
  ],
  numbers: ['Skin 7 to 10 lb; never over 10 lb', 'Skeletal 15% to 20% of body weight', 'Halo pins 6 to 8 inch-pounds (about 0.7 to 0.9 N·m); retighten once at 24 hours'],
  key: [
    ['Femoral skeletal traction is the method of choice for pelvic, acetabular and many femoral shaft fractures, especially with ligament-injured knees.', 'Handbook of Fractures ch. 1.'],
    ['A smooth pin is stronger but can slide; a threaded pin does not slide but bends more. Choose the largest pin (5 to 6 mm) if threaded.', 'Handbook of Fractures ch. 1.'],
    ['Pin direction matters: always away from the neurovascular bundle.', 'Handbook of Fractures ch. 1.']
  ],
  glance: [
    cards('Which pin', ['Tibia', '2 cm behind, 1 cm below the tubercle, lateral to medial', 'Away from peroneal nerve', 'info'], ['Femur', 'Adductor tubercle, medial to lateral', 'Away from the vessels', 'info'], ['Calcaneus', '2 to 2.5 cm behind and below the medial malleolus, medial to lateral', 'Traveling traction with a fixator', 'info'], ['Olecranon', '1.5 cm from the tip, medial to lateral', 'Rarely used today', 'info']),
    dodont(['Infiltrate down to periosteum', 'Check the pin site daily', 'Add weight in steps with films (tongs)'], ['Go over 10 lb with skin traction', 'Put a pin through the anterior compartment', 'Leave sharp pin ends uncovered'])
  ],
  mistakes: [
    ['Putting too much weight on skin traction', 'Skin breaks down, especially in the elderly.', 'Keep to 7 to 10 lb or use skeletal traction (Handbook of Fractures ch. 1).'],
    ['Inserting the tibial pin from medial to lateral', 'The common peroneal nerve is at risk.', 'Go lateral to medial (Handbook of Fractures ch. 1).'],
    ['Not spreading to bone at the distal femur', 'Superficial femoral artery injury.', 'Spread through soft tissue to bone (Handbook of Fractures ch. 1).']
  ],
  from: 'Handbook of Fractures 6e ch. 1.',
  refs: ['rg10-ch10', 'koval-hof6', 'mcrae4-c18'],
  verify: ['ATLS is not among our sources.', 'Handbook of Fractures 6e ch. 1; the skin-or-skeletal choice also uses McRae ch. 18 (femur). Check local policy for weights and pin care.', 'Rockwood and Green 10e ch. 10 was read for the key facts in the Rockwood section; where it differs from McRae both numbers are shown. Not every sentence of the chapter was compared.'],
  parts: [
    { id: 'skin', title: 'Skin traction (Buck)', refs: ['koval-hof6', 'mcrae4-c18'], blocks: [
      p('Skin traction pulls through tapes stuck to the skin of the leg, so the pull is shared over a large area. That is why it is weak but safe. It is meant for hours to a few days, until the bone is fixed.'),
      how(
        ['Pain relief first', 'Give analgesia. Shave the skin if needed so the tapes can stick.'],
        ['Spreader bar', 'Set the spreader bar about 10 cm below the heel. The cords run toward the foot of the bed.', 'The gap keeps the bar off the heel and the foot.'],
        ['Tapes', 'Put one tape on the medial side and one on the lateral side of the leg, reaching as high up the limb as possible. Peel the backing gradually and press the tape on from below upward.', 'A long tape spreads the load. A short one shears the skin.'],
        ['Secure', 'Wrap a crepe bandage over the tapes. Attach the weight to the cords. Usually a Thomas splint is added to support the limb.'],
        ['Check', 'Weight 7 to 10 lb at most. If the traction is needed for longer than a few days, or the skin is damaged, change to skeletal traction (see "Skin or skeletal, and when").']
      ),
      facts(
        ['Limited force, generally not above 10 lb; a soft dressing around calf and foot attached to a weight at the foot of the bed.', 'Handbook of Fractures ch. 1.'],
        ['Temporary comfort in some femoral fractures and some paediatric fractures. Maximum 7 to 10 lb.', 'Handbook of Fractures ch. 1.'],
        ['Not as powerful as skeletal traction for length and rotation in theatre.', 'Handbook of Fractures ch. 1.']
      )
    ] },
    { id: 'which', title: 'Skin or skeletal, and when', refs: ['mcrae4-c18', 'koval-hof6'], blocks: [
      table('Choose the traction', ['Situation', 'Choice', 'Source'], [
        ['Short-term comfort, ED or ward, no equipment, no anaesthetic', 'Skin traction (up to about 10 lb)', 'McRae ch. 18; Handbook ch. 1'],
        ['Traction needed for more than a few days', 'Skeletal traction', 'McRae ch. 18'],
        ['Skin already damaged', 'Skeletal traction (tapes would not stick or would worsen it)', 'McRae ch. 18'],
        ['Expected delay of hours with a webbing ankle-strap splint', 'Convert to skin or skeletal traction, to avoid skin necrosis', 'McRae ch. 18'],
        ['High-energy femoral fracture in the resuscitation room', 'Definitive skin or skeletal traction is preferred over a temporary splint, to avoid skin problems and a later change of splint', 'McRae ch. 18'],
        ['Pelvic, acetabular or many femoral shaft fractures needing strong pull', 'Skeletal traction through a distal femoral pin (more force, up to 15% to 20% of body weight)', 'Handbook ch. 1']
      ], 'Courtesy: McRae 4e ch. 18 (Femur), Traction; Egol et al., Handbook of Fractures 6e, ch. 1.')
    ] },
    { id: 'skeletal', title: 'Skeletal traction: pins and sites', refs: ['koval-hof6', 'mcrae4-c18'], blocks: [
      p('Skeletal traction is a pin through the bone, so the pull goes directly to the bone and is much stronger. A proximal tibial pin is the usual one for a femoral shaft fracture. A smooth Schanz pin is passed through the bone. A Denholm pin has threads in the middle, which hold better. Do it with aseptic technique, a skin prep and local drapes.'),
      how(
        ['Find the point', 'Feel for the proximal tibia. The pin point is 2 cm posterior to the tibial tuberosity (the pages below give the landmarks for other sites).'],
        ['Anaesthetise', 'If the patient is not under general anaesthesia, infiltrate local anaesthetic on the lateral side from skin to periosteum.'],
        ['Stab incision', 'A small cut at the point.'],
        ['Drive the pin', 'Chuck handle, gentle rotation, through the lateral cortex and the canal until it meets the medial cortex.', 'Check the line of the pin before you go through the second cortex.'],
        ['Anaesthetise the exit', 'Infiltrate the medial side where the pin will come out.'],
        ['Advance through the medial cortex', 'Keep your hand away from the exit point. The pin is very sharp and can jump out suddenly.'],
        ['Release the skin, dress, attach', 'Make a small stab so the tented skin is free, apply a dressing, put a stirrup or Tulloch Brown loop on the pin, and cap the sharp ends.']
      ),
      quickFig('tr-tx-sites', 'Skeletal traction sites: olecranon, distal radius area, calcaneus, and skull tongs.', KOVAL_CH(1, 'Closed Reduction, Casting, and Traction') + ' Fig. 1.3.'),
      fig('tr-tx-femoral', 'Inserting a femoral traction pin: A, pin placed medial to lateral at the distal femur. B, padded pin with traction bow attached.', KOVAL_CH(1, 'Closed Reduction, Casting, and Traction') + ' Fig. 1.4.'),
      table('Pin sites', ['Site', 'Landmark and direction', 'Use'], [
        ['Tibia', '2 cm posterior and 1 cm distal to the tibial tubercle (more distal in osteopenic bone); lateral to medial; avoid the anterior compartment', 'Temporising long bone fractures'],
        ['Distal femur', 'At the adductor tubercle, slightly proximal to the epicondyle; medial to lateral; locate on the AP knee X-ray using the patella', 'Method of choice: pelvic, acetabular, many femoral shaft fractures'],
        ['Calcaneus', '2 to 2.5 cm posterior and inferior to the medial malleolus; medial to lateral', 'Traveling traction with a fixator; irreducible ankle and some pilon fractures; ipsilateral long bone fractures'],
        ['Olecranon', '1.5 cm from the tip, medial to lateral; forearm in skin traction, elbow at 90°', 'Rarely used']
      ], KOVAL_CH(1, 'Closed Reduction, Casting, and Traction')),
      facts(
        ['Skeletal traction pulls up to 15% to 20% of body weight in the lower limb and controls fragments better than skin traction.', 'Handbook of Fractures ch. 1.'],
        ['K-wire needs a tension bow. Steinmann pin: smooth is stronger but can slide, threaded does not slide but bends with weight.', 'Handbook of Fractures ch. 1.']
      )
    ] },
    { id: 'balanced', title: 'Fixed, balanced and Hamilton Russell traction', refs: ['mcrae4-c18'], blocks: [
      p('Fixed traction holds the limb against a fixed point, so the pull stays even when the patient slides. Balanced traction hangs the weight over pulleys so the pull stays on the limb whatever the patient does. Hamilton Russell is the classic balanced set-up with the skin traction at the leg and a sling under the knee (McRae ch. 18).'),
      fig('tr-tx-fixed-bed', 'Fixed traction on a Thomas splint. A: the weight slowly pulls the patient to the foot of the bed until the splint meets the pulley (a) or the weight reaches the floor (b), and the pull is lost. B: raise the foot of the bed.', MCRAE_FIG(18, 'Femur', '18.12', '396')),
      how(
        ['Fixed traction on a Thomas splint', 'The ring pushes against the ischial tuberosity. Keep the pull on by adding about 3 kg to the end of the splint so the perineum does not get a pressure sore.', 'McRae ch. 18.'],
        ['Stop the patient sliding', 'The weight pulls the patient toward the foot of the bed. Once the splint meets the pulley or the weight touches the floor, traction stops. Raise the foot of the bed slightly.', 'McRae ch. 18.'],
        ['Check every day', 'Check the apparatus and the skin of the perineum, behind the upper thigh where it rests on the ring, over the bony points (especially the fibular neck) and at the heel.', 'McRae ch. 18.']
      ),
      fig('tr-tx-hamrussell', 'Hamilton Russell traction. (a) A canvas sling lifts the thigh forwards. (b) Pulleys on the skin traction tape double the pull along the leg. R is the combined pull, which lies along the femur.', MCRAE_FIG(18, 'Femur', '18.13', '397')),
      how(
        ['Why balanced traction', 'The upper femoral fragment tends to flex at the hip (iliopsoas). Traction should bring the lower fragment into line with it.', 'McRae ch. 18.'],
        ['Sling under the thigh (a)', 'A canvas sling around the thigh lifts it forwards. A fixed splint is not needed.', 'McRae ch. 18.'],
        ['Pulleys on the leg (b)', 'Skin traction runs through pulleys on the bed frame, which doubles the force. The two pulls add up to a force in the line of the femur.', 'McRae ch. 18.']
      ),
      warn('Balanced traction was developed for definitive femoral shaft treatment and may still be chosen for temporary traction. Most femoral shaft fractures are now nailed (McRae ch. 18).')
    ] },
    { id: 'pictures', title: 'Skin and skeletal traction in pictures', refs: ['mcrae4-c18'], blocks: [
      fig('mcrae-18-6-skin-traction', 'Skin traction. A: tapes on the medial and lateral sides of the limb. B: crepe bandage over the tapes. C: the finished traction.', MCRAE_FIG(18, 'Femur', '18.6', '393')),
      how(
        ['A. Tapes', 'Medial and lateral tapes, reaching as high up the limb as possible, to spread the pull and reduce shear on the skin.', 'McRae ch. 18.'],
        ['B. Bandage', 'Secure the tapes with a crepe bandage.', 'McRae ch. 18.'],
        ['C. Weight', 'Weights can hang directly from the cords. Usually a Thomas splint is added for extra support.', 'McRae ch. 18.']
      ),
      fig('mcrae-18-7-skeletal-traction-pin', 'Skeletal traction through the proximal tibia, in seven steps from finding the entry point to the stirrup.', MCRAE_FIG(18, 'Femur', '18.7', '393')),
      how(
        ['1. Find the point', 'Feel the proximal tibia and find a point 2 cm posterior to the tibial tuberosity. Skin preparation and draping are aseptic.', 'McRae ch. 18.'],
        ['2. Local anaesthetic', 'Infiltrate the lateral proximal tibia from skin down to periosteum, if the patient is not under general anaesthesia.', 'McRae ch. 18.'],
        ['3. Stab incision', 'Make a small stab incision.', 'McRae ch. 18.'],
        ['4. Pin through the lateral cortex', 'Drive the pin on a chuck handle through the lateral cortex and the canal with gentle rotation until it meets the medial cortex.', 'McRae ch. 18.'],
        ['5. Assess the line', 'Judge the line of the pin and infiltrate the medial side.', 'McRae ch. 18.'],
        ['6. Out through the medial cortex', 'Advance the pin through the medial cortex. Keep your hand away from the exit point: the pin is sharp and may jump as it leaves the bone. Make a small stab incision over the tented skin.', 'McRae ch. 18.'],
        ['7. Stirrup', 'Apply a stirrup or Tulloch Brown loop. Cap the sharp ends. Dress the pin sites.', 'McRae ch. 18.']
      ),
      warn('A Schanz pin is smooth. A Denham pin has threads on its middle section for a firmer grip (McRae ch. 18).'),
      link('/topic/traction-thomas-splint', 'Thomas splint: sizing, application and padding')
    ] },
    { id: 'weight', title: 'Setting up the weight, countertraction and bed position', refs: ['ao-skeletal-traction', 'koval-hof6'], blocks: [
      how(
        ['Stirrup free', 'Keep the stirrup freely mobile around the pin so the pin does not rotate. Rotation raises the risk of infection.', 'AO Surgery Reference, skeletal traction.'],
        ['Weight', 'Use the limits on this page: 7 to 10 lb at most for skin traction, up to 15% to 20% of body weight for skeletal traction. The AO page gives no weight.', 'Handbook of Fractures ch. 1; AO Surgery Reference.'],
        ['Check the pull', 'Adjust weight and direction so the knee is lifted about one fist-width off the bed.', 'AO Surgery Reference.'],
        ['Countertraction', 'Tilt the foot of the bed up (blocks at the foot, or Trendelenburg) so the body weight pulls back.', 'AO Surgery Reference.'],
        ['Position', 'Padded sling behind the slightly flexed knee, pillows under the calf so the knee does not flex too much and the heel stays off the bed.', 'AO Surgery Reference.'],
        ['X-ray', 'Take a film after set-up and adjust.', 'AO Surgery Reference.'],
        ['Pin site', 'Slit gauze around the pin, changed only when saturated. Start assisted active movement and chest physiotherapy from day one.', 'AO Surgery Reference.']
      ),
      facts(
        ['Do: keep the weights hanging free, raise the foot of the bed for countertraction, take a film after set-up.', 'AO Surgery Reference; McRae ch. 18.'],
        ['Do not: rest the weights on the bed or floor, lift the weights off to move the patient, or let the stirrup bind on the pin.', 'McRae ch. 18 (weights on the floor end the traction); AO Surgery Reference.']
      ),
      link('/topic/pin-site-care', 'Pin site care')
    ] },
    { id: 'complications', title: 'Complications of traction and what to check', refs: ['apley10-ch23', 'mcrae4-c18'], blocks: [
      fig('apley-23-13-methods-of-traction', 'Methods of traction: (a) by gravity; skin traction (b) fixed, (c) balanced, (d) Russell; (e) skeletal traction with a splint and a knee-flexion piece.', APLEY_FIG('23.13', '746')),
      table('Complications and the check for each', ['Problem', 'Check or prevent', 'Source'], [
        ['Circulatory embarrassment', 'Tapes and circular bandages can constrict the limb, especially in children. Gallows traction should never be used for children over 12 kg.', 'Apley ch. 23'],
        ['Nerve injury', 'In older people leg traction can cause peroneal nerve injury and foot drop. Check repeatedly that the limb does not roll into external rotation.', 'Apley ch. 23'],
        ['Pin site infection', 'Keep pin sites clean and check them daily.', 'Apley ch. 23'],
        ['Skin necrosis', 'A webbing ankle strap left for hours: convert to skin or skeletal traction.', 'McRae ch. 18'],
        ['Perineal pressure sore', 'On a fixed Thomas splint, add a traction weight (about 3 kg) so the ring does not rest on the perineum.', 'McRae ch. 18'],
        ['Traction lost', 'The weight reaches the floor or the splint reaches the pulley as the patient slides. Raise the foot of the bed.', 'McRae ch. 18']
      ], 'Courtesy: Apley and Solomon, System of Orthopaedics and Trauma, 10th ed., ch. 23 (Complications of traction), p. 746; McRae 4e ch. 18.')
    ] },
    { id: 'neck', title: 'Neck traction and external fixation', refs: ['koval-hof6'], blocks: [
      table('Spine and fixator', ['Device', 'Key points'], [
        ['Gardner-Wells tongs', 'Unicortical screws one fingerbreadth above the pinna, slightly behind the external auditory meatus. Start 5 lb, add 5 lb with serial films and examination'],
        ['Halo', 'Pin problems and respiratory compromise are the disadvantages. Pins above the eyebrow (avoid supraorbital vessels and nerve) and behind the ear. Tighten to 6 to 8 inch-pounds (about 0.7 to 0.9 N·m); retighten once at 24 hours'],
        ['Spanning external fixator', 'Damage control: stabilises long bones, allows transfer, avoids raised compartment pressure. Half pins in ilium, femur, tibia, calcaneus, talus or forefoot']
      ], KOVAL_CH(1, 'Closed Reduction, Casting, and Traction'))
    ] },
    { id: 'rockwood', title: 'Cross-check: Rockwood and Green 10e', refs: ['rg10-ch10', 'koval-hof6'], blocks: [
      table('Rockwood and Green against this page', ['Point', 'Rockwood and Green 10e', 'This page (McRae)'], [
        ['Femoral traction today', 'Braun skin traction is still used for temporary traction before femoral shaft surgery; Thomas splint or K-splint traction for transfers. Prolonged traction and cast brace have essentially disappeared', 'Skin traction 7 to 10 lb for temporary comfort; skeletal 15% to 20% of body weight. Same use, no Rockwood weights'],
        ['Tibial traction', 'Not indicated as definitive treatment. Excessive traction raises the risk of compartment syndrome; no indication for prolonged tibial traction unless fixation is unavailable', 'Calcaneal and tibial tubercle pin sites given. Keep it short'],
        ['Cervical traction weight', 'Start 10 lb; about 5 lb per segment as a guide, for example about 40 lb for C5 to C6, with serial lateral films', 'Gardner-Wells: start 5 lb and add 5 lb with films. Starting weights differ'],
        ['Pin torque', 'Spring-loaded tong pins: insertion torque 6 to 8 inch-pounds', 'Halo pins 6 to 8 inch-pounds too. Our source prints “ft-lb”, which would be about 12 times more and is not possible for skull pins: use the torque driver supplied with the device'],
        ['Halo rings', 'Closed or open halo rings are the more popular choice now; they tolerate higher loads than tongs', 'Halo and tongs both covered']
      ], RG10_CH(10, 'Principles of Nonoperative Management of Fractures', 'Benjamin J. Ollivere and Andrew D. Duckworth')),
      warn('Not compared: Rockwood gives no skin traction weight limit (7 to 10 lb) and no pin site distances for femur, tibia, calcaneus or olecranon; those stay McRae and Handbook.')
    ] }
  ]
});
