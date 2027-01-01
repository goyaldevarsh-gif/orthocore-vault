import { dodont, facts, fig, how, link, p, pack, quickFig, sequence, table, warn } from './kit';

const WC = (what: string, page: string) => `Courtesy: Wound Care Made Incredibly Visual!, 2nd ed. (Lippincott Williams & Wilkins, 2012), ${what}, p. ${page}.`;

export const traumaDressingApply = pack({
  id: 'trauma-dressing-apply-guide', title: 'Applying a Dressing, Step by Step: Hydrocolloid, Hydrogel, Saline Gauze, Film, Wound Pouch', place: 'traumaWardMap', updated: '2026-12-31',
  summary: 'How to apply each dressing type on the ward, with how often to change it, plus the six steps of a wound pouch for a heavily draining wound',
  aliases: ['apply dressing', 'how to apply hydrocolloid', 'hydrogel dressing', 'alginate dressing', 'foam dressing', 'moist saline gauze', 'wet to dry', 'transparent film dressing', 'wound pouch', 'wound drainage bag', 'dressing change', 'dressing materials', 'dressing frequency', 'how often change dressing'],
  badges: ['Ward', 'WCMIV ch. 4'],
  basis: 'Wound Care Made Incredibly Visual! 2nd ed., chapter 4 (Step-by-step wound dressing, Applying a wound pouch). The book says to follow your facility protocol or the manufacturer instructions first',
  tagline: 'Pick the dressing by the wound (see the dressings page), then apply it by the steps below. The edges of the dressing should overlap the wound by about 2.5 cm.',
  stats: [
    ['2.5 cm', 'Overlap beyond the wound edge for hydrocolloid and hydrogel sheets (2.5 to 5 cm for film)', 'info', 'WCMIV ch. 4.'],
    ['2 to 7 days', 'Hydrocolloid: change sooner if pain, it lifts or it leaks', 'info', 'WCMIV ch. 4.'],
    ['3 to 5 days', 'Transparent film: change sooner if the seal is lost', 'info', 'WCMIV ch. 4.'],
    ['1 cm', 'Pouch wafer opening: 1 cm larger than the wound', 'op', 'WCMIV ch. 4.']
  ],
  look: [['The dressing should match the wound: dry, moist or heavily draining.', 'See the choosing-a-dressing table on the dressings page.']],
  act: [
    ['Follow your facility protocol or the maker instructions, then these steps.', 'WCMIV ch. 4.'],
    ['Smooth out wrinkles and do not stretch a hydrocolloid or film. Stretching shears the skin.', 'WCMIV ch. 4.'],
    ['Do not pack gauze tightly into a wound.', 'WCMIV ch. 4: tight packing damages tissue.']
  ],
  flags: [['If the wound is heavily draining and leaking, use a wound pouch rather than changing gauze again and again.', 'WCMIV ch. 4.']],
  numbers: ['Alginate: stop when the wound is dry', 'Hydrocolloid: 2 to 7 days', 'Film: 3 to 5 days', 'Pouch: change only if it leaks or lifts'],
  key: [
    ['Alginate is for heavy drainage. When the drainage stops or the bed looks dry, stop it.', 'WCMIV ch. 4.'],
    ['Warm the hydrocolloid with your hand for a moment so it moulds to the skin.', 'WCMIV ch. 4.'],
    ['Do not change a pouch more often than needed: frequent changes irritate the skin.', 'WCMIV ch. 4.']
  ],
  glance: [
    sequence('Dressing change in order', 'Wash hands, gloves', 'Remove old dressing, look at the wound', 'Clean as ordered', 'Apply the primary dressing', 'Cover with the secondary dressing', 'Write the date on it'),
    dodont(['Overlap the wound edge', 'Hold a hydrocolloid on with your warm hand', 'Protect the skin around with sealant or barrier'], ['Stretch a film or hydrocolloid', 'Pack gauze tightly', 'Use alginate on a dry wound'])
  ],
  mistakes: [
    ['Stretching a film or hydrocolloid over the wound', 'Shear force blisters the skin and the dressing lifts.', 'Lay it on without tension and press the edges down (WCMIV ch. 4).'],
    ['Packing wet gauze tightly', 'Damages the tissues.', 'Guide it gently between opposing surfaces without pressure (WCMIV ch. 4).'],
    ['Changing a pouch too often', 'Irritates the skin.', 'Change only if it leaks or fails to stick (WCMIV ch. 4).']
  ],
  from: 'Wound Care Made Incredibly Visual! 2nd ed., chapter 4.',
  refs: ['wcmiv2', 'stellenbosch-gips'],
  verify: ['Every number is the book figure and the book follows the US 2012 practice. Local protocol and product labels decide. The book gives no brand names, so Indian brands are not matched here.'],
  parts: [
    { id: 'which', title: 'Which one, and when', refs: ['wcmiv2'], blocks: [
      table('Pick the dressing first', ['Wound', 'Dressing'], [
        ['Heavy drainage, cavity', 'Alginate, with a secondary dressing'],
        ['Moderate drainage', 'Foam'],
        ['Light drainage, shallow', 'Hydrocolloid'],
        ['Dry wound to be kept moist, or painful', 'Hydrogel'],
        ['Needs moist packing', 'Moist saline gauze'],
        ['Closed or very shallow, want to see it', 'Transparent film'],
        ['Very heavy drainage that leaks', 'Wound pouch']
      ], WC('Step-by-step wound dressing', '48 to 49')),
      p('This table repeats only the choice. The full list of materials and their uses is on the dressings page, so look there for the reasons.'),
      link('/topic/wound-dressings', 'Wounds and dressings: solutions, materials, round, trolley'),
      table('How often to change', ['Dressing', 'Change'], [
      ['Alginate, heavy drainage', 'Once or twice daily for the first 3 to 5 days, then every 2 to 4 days, then stop when dry'],
      ['Foam', 'When it no longer absorbs'],
      ['Hydrocolloid', 'Every 2 to 7 days; at once if pain, lifting or leak'],
      ['Hydrogel', 'Daily, or as needed to keep the bed moist'],
      ['Moist saline gauze', 'Often enough to keep it moist'],
      ['Transparent film', 'Every 3 to 5 days; at once if the seal is lost']
    ], WC('Step-by-step wound dressing', '48 to 49'))
    ] },
    { id: 'apply', title: 'Hydrocolloid, hydrogel and saline gauze', refs: ['wcmiv2'], blocks: [
      quickFig('wcmiv-dress-hydrocolloid', 'Hydrocolloid: hold it with your hand for a short while. The warmth moulds the dressing to the skin.', WC('Hydrocolloid application', '48')),
      how(
        ['Hydrocolloid: size', 'Pick a clean dry presized dressing, or cut one to overlap the wound by about 2.5 cm.', 'WCMIV ch. 4.'],
        ['Peel and place', 'Pull off the release paper from the sticky side. Apply it, smoothing out wrinkles and without stretching it.', 'WCMIV ch. 4.'],
        ['Mould', 'Hold it with your hand so the warmth moulds it to the skin.', 'WCMIV ch. 4.'],
        ['Tape if needed', 'Put skin sealant on the intact skin around the wound, wait until dry, then tape without tension.', 'WCMIV ch. 4: sealant prevents tape burns and skin stripping.']
      ),
      fig('wcmiv-dress-hydrogel', 'Hydrogel: squeeze a moderate amount of gel onto the wound bed.', WC('Hydrogel application', '49')),
      how(
        ['Hydrogel: gel on', 'Apply a moderate amount of gel to the wound bed.', 'WCMIV ch. 4.'],
        ['Cover', 'Cover with gauze, transparent film or foam.', 'WCMIV ch. 4.'],
        ['Sheet form', 'Cut a sheet to overlap the wound by 2.5 cm and apply it like a hydrocolloid. Prepacked saturated gauze fills a cavity, so follow the maker directions.', 'WCMIV ch. 4.']
      ),
      fig('wcmiv-dress-salinegauze', 'Moist saline gauze: wring out the excess, then mould the gauze around the wound. Do not pack tightly.', WC('Moist saline gauze', '49')),
      how(
        ['Moisten', 'Wet the gauze with normal saline and wring out the excess.', 'WCMIV ch. 4.'],
        ['Place', 'Lay it on the wound surface and mould it around the wound. To separate opposing wound surfaces, guide the gauze between them gently.', 'WCMIV ch. 4.'],
        ['Protect the skin', 'Apply a sealant or barrier to the surrounding skin and change often enough to keep the gauze moist.', 'WCMIV ch. 4.']
      )
    ] },
    { id: 'others', title: 'Alginate, foam and transparent film', refs: ['wcmiv2'], blocks: [
      facts(
        ['Alginate: lay it on the wound, cover it with a secondary dressing (gauze or film), secure with tape or netting.', 'WCMIV ch. 4.'],
        ['Alginate timing: heavy drainage, change once or twice daily for the first 3 to 5 days, then every 2 to 4 days. Stop when the drainage stops or the bed looks dry.', 'WCMIV ch. 4.'],
        ['Foam: lay it gently over the wound, hold it with tape, netting or gauze, and change it when it no longer absorbs.', 'WCMIV ch. 4.'],
        ['Transparent film: overlap the wound by 2.5 to 5 cm, lay it without wrinkles, do not stretch it, press the edges down. Change every 3 to 5 days or when the seal is lost.', 'WCMIV ch. 4.']
      ),
      warn('No photographs for these three in the source. A figure will be added when a sourced one is found.')
    ] },
    { id: 'rjones', title: 'Robert Jones bandage (bulky compression)', refs: ['stellenbosch-gips'], blocks: [
      facts(
        ['A Robert Jones bandage is three alternating layers of cotton wool and crepe bandage. Plaster slabs may be added at the sides for more rigidity.', 'Stellenbosch University Orthopaedics, plaster basics.'],
        ['Apply padding evenly to all fresh fractures and avoid hot water if slabs are added.', 'Stellenbosch University Orthopaedics, plaster basics.']
      ),
      warn('Source to confirm: the only human source found gives the layer plan in one line. A veterinary guide gives detailed steps but is for animals, so none are copied here. Local protocol decides the number of layers and the tension.')
    ] },
    { id: 'pouch', title: 'Wound pouch for heavy drainage: six steps', refs: ['wcmiv2'], blocks: [
      p('Wear a gown, a face shield or mask and goggles, in case the drainage splashes, and follow standard precautions.'),
      fig('wcmiv-pouch-cut', 'Steps 1 to 3: measure the wound, cut the wafer opening about 1 cm bigger than the wound, add skin protectant if needed.', WC('Applying a wound pouch', '50')),
      fig('wcmiv-pouch-press', 'Step 4: press the pouch opening around the wound, from the lowest edge up, with the drainage port closed.', WC('Applying a wound pouch', '51')),
      fig('wcmiv-pouch-empty', 'Step 5: empty the pouch into a graduated container.', WC('Applying a wound pouch', '51')),
      how(
        ['1. Measure', 'Measure length and width with a disposable tape.', 'WCMIV ch. 4.'],
        ['2. Cut the wafer', 'The opening should be 1 cm larger than the wound.', 'WCMIV ch. 4.'],
        ['3. Protect the skin', 'Apply a skin protectant as needed. Some wafers have it built in.', 'WCMIV ch. 4.'],
        ['4. Press on', 'Start at the lowest edge to catch drainage. Close the drainage port firmly. Be gentle and firm. Offer to hold the wafer while the patient presses.', 'WCMIV ch. 4.'],
        ['5. Empty', 'Put the bottom half in a graduated biohazard container, open the port, note colour, consistency, smell and amount. Send a culture if ordered. Wipe the port and reseal it.', 'WCMIV ch. 4.'],
        ['6. Change only if needed', 'Change only if it leaks or does not stick. More frequent changes irritate the skin.', 'WCMIV ch. 4.']
      )
    ] }
  ]
});
