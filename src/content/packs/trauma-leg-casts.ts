import { facts, fig, how, link, p, pack, quickFig, table, warn, dodont, sequence } from './kit';
import { MCRAE_FIG } from '../courtesy';

const AOC = (what: string, sec: string) => `Courtesy: AO Foundation. AO Surgery Reference, ${sec}, ${what}. Copyright by AO Foundation, Switzerland. Used with credit; page opened 31 Dec 2026.`;
const CYL = (w: string) => AOC(w, 'Pediatric trauma, Proximal tibia, Basic technique: cylinder cast');
const SPI = (w: string) => AOC(w, 'Pediatric trauma, Femoral shaft, Basic technique: spica casting');

export const traumaLegCasts = pack({
  id: 'ortho-leg-casts-guide', title: 'Short Leg, Cylinder and Hip Spica Casts: Steps', place: 'traumaCasts', updated: '2026-12-31',
  summary: 'Step-by-step application of a short leg cast, a cylinder cast for the knee and a hip spica, with padding, layers, positions and the pitfalls',
  aliases: ['short leg cast', 'below knee cast', 'cylinder cast', 'knee cast', 'hip spica', 'spica cast', 'single leg spica', 'one and a half spica', 'walking cast', 'walking heel', 'spica box', 'toddler fracture cast', 'cast layers', 'how many layers plaster', 'cast padding', 'felt padding', 'spica breathing space'],
  badges: ['MSD Manual', 'AO Surgery Reference', 'McRae'],
  basis: 'MSD Manual (short leg cast), AO Surgery Reference (cylinder cast, spica casting) and McRae 4e ch. 21 and 25 figures. Web sources opened 31 Dec 2026. Source to confirm: no ortho textbook in our library gives these steps, so a consultant should check them',
  tagline: 'Pad well, no creases, smooth with the palm not the fingertips, mould before it sets, check toes, never go beyond 90° of hip or knee flexion in a spica.',
  stats: [
    ['8 to 10', 'Plaster layers for a short leg cast (fibreglass 2 to 4)', 'info', 'MSD Manual, short leg cast.'],
    ['20 to 30°', 'Knee flexion for a cylinder cast', 'op', 'AO Surgery Reference, cylinder cast.'],
    ['< 90°', 'Keep hip and knee flexion below this in a spica', 'warn', 'AO Surgery Reference, spica casting.'],
    ['5 to 7 days', 'Wait for swelling to settle before a short leg cast, use a splint first', 'warn', 'MSD Manual.']
  ],
  look: [['A leg cast needs a leg that is not too swollen. If it is swollen, splint first.', 'MSD Manual.']],
  act: [
    ['Pad without creases, half overlap, extra over bony points.', 'MSD Manual; AO Surgery Reference.'],
    ['Smooth with the palms, not the fingertips, so no indentations form.', 'MSD Manual.'],
    ['Fold the stockinette and padding back over the edge before the last layer.', 'MSD Manual; AO Surgery Reference.']
  ],
  flags: [
    ['Hot water or hard pressure can burn or cause a pressure sore. Use lukewarm water.', 'MSD Manual; AO Surgery Reference.'],
    ['Do not cast the knee in hyperextension: it strains the ACL and can cause pre-patellar skin necrosis.', 'AO Surgery Reference, cylinder cast.']
  ],
  numbers: ['Short leg: 4 layers padding, plaster 8 to 10 layers', 'Cylinder: knee 20 to 30°, water 22 to 25 °C', 'Spica: single leg usually enough, below 90°'],
  key: [
    ['Short leg cast runs from just behind the metatarsal heads to 5 cm below the fibular head.', 'MSD Manual.'],
    ['A cylinder cast runs from just below the groin to the malleoli.', 'AO Surgery Reference.'],
    ['A spica runs from the nipple line (or just below) to above the ankle, with a folded towel as a breathing space.', 'AO Surgery Reference.']
  ],
  glance: [
    sequence('Any leg cast in order', 'Stockinette', 'Padding with half overlap', 'Wet the roll in lukewarm water', 'Roll from distal to proximal', 'Smooth with palms and hold the position', 'Fold back the edges, final layer', 'Check toes, pulses and sensation'),
    dodont(['Check toe colour and refill at the end', 'Keep the ankle at 90° in a short leg cast until hard', 'Leave a perineal opening in a spica'], ['Wring out plaster', 'Press with fingertips', 'Put anything between cast and skin'])
  ],
  mistakes: [
    ['Casting a swollen leg', 'Swelling raises the risk of compartment syndrome.', 'Splint first and cast after 5 to 7 days (MSD Manual).'],
    ['Pressing with the fingertips', 'Indentations become pressure ulcers.', 'Smooth with the palms (MSD Manual).'],
    ['Flexing the hip or knee over 90° in a spica', 'Compartment syndrome risk goes up.', 'Keep both below 90° (AO Surgery Reference).']
  ],
  from: 'MSD Manual; AO Surgery Reference; McRae 4e figures.',
  refs: ['merck-short-leg', 'ao-cylinder-cast', 'ao-spica', 'stellenbosch-gips', 'mcrae4-ch4'],
  verify: ['Source to confirm: web sources opened 31 Dec 2026, no textbook source. The walking heel is not described in any source: the MSD page says only that a short cast needs a walking heel and extra material to bear weight, so no heel steps are written.', 'Cylinder and spica pictures are from the AO Surgery Reference, credited on each figure. The short-leg figure is McRae 21.22 (below-knee cast).'],
  parts: [
    { id: 'which', title: 'Which cast, and when', refs: ['merck-short-leg', 'ao-cylinder-cast', 'ao-spica'], blocks: [
      table('Pick the cast', ['Cast', 'Used for', 'Source'], [
        ['Short leg cast', 'Minimally displaced metatarsal shaft fractures, isolated malleolus fractures, toddler fractures (undisplaced spiral distal tibia)', 'MSD Manual'],
        ['Cylinder cast', 'Knee region fractures, for example proximal tibia in children, with the knee in slight flexion', 'AO Surgery Reference'],
        ['Hip spica (single leg)', 'Femoral shaft fractures in young children', 'AO Surgery Reference'],
        ['One-and-a-half or two-leg spica', 'More stability needed, especially in young children', 'AO Surgery Reference']
      ], 'Source: MSD Manual short leg cast; AO Surgery Reference cylinder and spica pages. Opened 31 Dec 2026.'),
      p('Slabs for the leg and the full below-knee cast steps are on other pages, so look there instead of repeating them here.'),
      link('/topic/trauma-slab-lower-guide', 'Backslabs for the leg'),
      link('/topic/trauma-full-cast-guide', 'Full casts, moulding and three-point fixation'),
      link('/topic/trauma-cast-care-guide', 'Cast care, constriction and removal')
    ] },
    { id: 'short', title: 'Short leg cast, step by step', refs: ['merck-short-leg', 'mcrae4-ch4'], blocks: [
      quickFig('tr-an-castapp', 'Below-knee cast in five steps: position, wool, plaster to calf, plaster to ankle, reduce and mould. The steps for a plain short leg cast follow the same order.', MCRAE_FIG(21, 'Ankle', '21.22', '491')),
      how(
        ['Position', 'Patient sitting with the leg dangling and the ankle held at 90°, or prone with the knee flexed 90° so gravity brings the ankle to 90°.', 'MSD Manual.'],
        ['Stockinette', 'Apply it 5 to 10 cm beyond the area to be cast. The cast runs from just behind the metatarsal heads to 5 cm below the fibular head.', 'MSD Manual.'],
        ['Padding', 'About 4 layers, wrapped distal to proximal, half overlap, firm and gap-free but not tight. Tear away padding to smooth wrinkles. Extra over bony points.', 'MSD Manual.'],
        ['Wet the roll', 'Lukewarm water. Squeeze gently, do not wring out plaster.', 'MSD Manual.'],
        ['Roll', 'Circumferentially from the metatarsal joints to just below the fibular head, half overlap.', 'MSD Manual.'],
        ['Smooth', 'With the palms, not the fingertips.', 'MSD Manual.'],
        ['Layers', 'Plaster: 8 to 10 layers (2 to 3 passes). Fibreglass: 2 to 4 layers, as the maker says.', 'MSD Manual.'],
        ['Edges', 'Before the last layer, fold back the stockinette and padding at the edges and secure them under the casting material.', 'MSD Manual.'],
        ['Check and hold', 'Check capillary refill, sensation and movement. Hold the ankle at 90° until hard, usually 10 to 15 minutes.', 'MSD Manual.']
      ),
      facts(
        ['Short casts are generally not strong enough to bear weight unless built with a walking cast heel and extra material.', 'MSD Manual: no steps given for the heel.'],
        ['Aftercare: keep dry, no weight-bearing until review, crutches and teaching, nothing pushed inside the cast, report worse pain, numbness, tingling or toe colour change.', 'MSD Manual.']
      ),
      warn('Contraindicated with significant swelling. Splint first and consider casting 5 to 7 days later. Fractures needing surgery are splinted, not casted (MSD Manual).')
    ] },
    { id: 'cylinder', title: 'Cylinder cast', refs: ['ao-cylinder-cast'], blocks: [
      how(
        ['Gather', 'Stockinette of the right size, cast padding, felt, casting material. Water 22 to 25 °C.', 'AO Surgery Reference.'],
        ['Support', 'An assistant supports the ankle with the knee at 30° flexion. A second assistant or a triangle supports the thigh. The assistant holds the toes, not the stockinette, with the ankle neutral.', 'AO Surgery Reference.'],
        ['Stockinette', 'Cut slightly longer than the final cast. The distal edge reaches the malleoli and the proximal edge sits just below the groin.', 'AO Surgery Reference.'],
        ['Padding', 'Thick felt or extra padding at the free edges and over the fibular head, patella, tibial crest and malleoli. Cast padding without creases, 50% overlap. More padding means less support at the injury.', 'AO Surgery Reference.'],
        ['Casting', 'Knee at 20 to 30° flexion. First layer down to the malleoli, 50% overlap. Add layers until stable. Avoid sharp edges.', 'AO Surgery Reference.'],
        ['Finish', 'Fold the stockinette and padding over the lower edge before the final layer. Check toe colour and capillary refill.', 'AO Surgery Reference.']
      ),
      fig('ao-cyl-padding', 'Cylinder cast: stockinette and padding on, an assistant holds the ankle and the knee is supported, padding thickest at the free edges.', CYL('padding step')),
      fig('ao-cyl-casting', 'Casting layers are rolled on with 50% overlap while the assistant holds the toes with the knee slightly flexed.', CYL('casting step')),
      fig('ao-cyl-fold', 'Before the last layer, the stockinette and padding are folded over the lower edge.', CYL('edge step')),
      fig('ao-cyl-check', 'Hold the position until it sets; check toe colour and refill.', CYL('final check')),
      fig('ao-cyl-final', 'The finished cylinder cast: from just below the groin to the malleoli.', CYL('finished cast')),
      facts(
        ['Do not immobilise the leg in hyperextension: it strains the ACL and can cause pre-patellar skin necrosis.', 'AO Surgery Reference.'],
        ['Tell the carer: elevate the foot to heart level, check daily for swelling, discolouration and toe circulation, report skin irritation or a soiled cast, keep the padding dry and put nothing between cast and skin.', 'AO Surgery Reference.']
      ),
      p('The AO page gives no plaster moulding details and no layer count for this cast.')
    ] },
    { id: 'spica', title: 'Hip spica', refs: ['ao-spica'], blocks: [
      quickFig('tr-pd-spica', 'Hip spica cast.', MCRAE_FIG(25, 'Lower limb paediatric trauma', '25.2', '597')),
      how(
        ['Plan', 'A single-leg spica is usually enough. Some extend to the other leg for stability in young children. Use stockinette sized for the leg and a larger one for the body, felt, a hip spica box or table and a folded towel.', 'AO Surgery Reference.'],
        ['Dress', 'Generous stockinette on the leg and a larger tube on the trunk, taped together so they do not separate.', 'AO Surgery Reference.'],
        ['On the box', 'Back support against the skin under the stockinette. Anaesthetised child on the box with enough helpers: sacrum on the support, perineum on the padded post, shoulders supported. Talk to the anaesthetist about the airway first.', 'AO Surgery Reference.'],
        ['Breathing space', 'A folded towel over the central abdomen, inside the stockinette, tail toward the neck so it can be pulled out.', 'AO Surgery Reference.'],
        ['Padding', 'Wider for the body, narrower for the leg, from the nipple line (or just below) to just above the ankle. Felt at the chest and leg edges.', 'AO Surgery Reference.'],
        ['First layer', 'Casting material on the leg and the body, joined firmly in a figure of eight (spica). End above the ankle to check pulses and foot movement.', 'AO Surgery Reference.'],
        ['Reinforce and finish', 'Optional reinforcing slabs between body and leg. Fold back the edges and apply the last layer.', 'AO Surgery Reference.'],
        ['After it sets', 'Lift the child off, take out the towel and back support, trim the edges to allow flexion of the other hip and perineal access. Optional waterproof tape on the perineal edge.', 'AO Surgery Reference.'],
        ['Too tight', 'If the belly part is tight, split it down the side and spread it open, or remove and reapply.', 'AO Surgery Reference.']
      ),
      fig('ao-spica-towel', 'A folded towel over the abdomen gives breathing space; the tail stays toward the neck so it can be pulled out.', SPI('creating breathing space')),
      fig('ao-spica-padding', 'Padding applied wider on the body and narrower on the leg.', SPI('application of padding')),
      fig('ao-spica-layer', 'The first layer joins leg and body in a figure of eight; the cast ends above the ankle so pulses and foot movement can be checked.', SPI('first cast layer')),
      fig('ao-spica-types', 'Single-leg and two-leg spica.', SPI('single-leg and two-leg spica')),
      fig('ao-spica-15', 'One-and-a-half and two-leg spica; the other leg is included to the knee or ankle.', SPI('one-and-a-half and two-leg spica')),
      fig('ao-spica-flex90', 'Do not flex the hip and knee beyond 90°: this raises the risk of compartment syndrome.', SPI('avoid flexion beyond 90 degrees')),
      facts(
        ['One-and-a-half or two-leg spica: extend the other leg cast to knee or ankle, add reinforcing slabs across the hips, optional bar between the legs.', 'AO Surgery Reference.'],
        ['Keep hip and knee flexion below 90°, because extreme flexion raises the risk of compartment syndrome. Avoid hard force and hard pressure while holding the reduction.', 'AO Surgery Reference.'],
        ['Complications listed: loss of reduction, compartment syndrome, pressure sore.', 'AO Surgery Reference.']
      ),
      p('The AO page gives no aftercare, no moulding details and no layer count for the spica.')
    ] }
  ]
});
