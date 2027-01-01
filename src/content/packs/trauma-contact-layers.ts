import { facts, quickFig, how, link, p, pack, table, warn, dodont, sequence } from './kit';

const WC = 'Courtesy: Wound Care Made Incredibly Visual!, 2nd ed. (Lippincott Williams & Wilkins, 2012), Dressing moisture scale, p. 167.';

export const traumaContactLayers = pack({
  id: 'ortho-contact-layers-guide', title: 'Paraffin Gauze (Jelonet), Magnesium Sulphate Paste and Oxoferin: What They Are and How to Use Them', place: 'traumaWardMap', updated: '2026-12-31',
  summary: 'Three local dressing items used on Indian wards: paraffin gauze contact layer, magnesium sulphate glycerine paste and Oxoferin solution, from the maker leaflets, with the warnings',
  aliases: ['jelonet', 'paraffin gauze', 'tulle gras', 'contact layer', 'non adherent dressing', 'magsulf', 'magnesium sulphate paste', 'MgSO4 glycerine dressing', 'drawing paste', 'oxoferin', 'tetrachlorodecaoxide', 'TCDO', 'collawound', 'wound dressing products india'],
  badges: ['Ward', 'Product leaflets'],
  basis: 'Product leaflets and drug information pages opened 31 Dec 2026: Jelonet leaflet (Smith+Nephew), Magnesium sulphate paste leaflet (Boots, electronic Medicines Compendium), Oxoferin page (1mg). Source to confirm: maker information, not a guideline; Indian brand labels differ. Collawound was not found in any source',
  tagline: 'Jelonet is a contact layer, changed daily. Magnesium sulphate paste is a drawing paste for the skin, not for deep wounds. Oxoferin: leave uncovered per the listing.',
  stats: [
    ['1 day', 'Change Jelonet daily: it dries and sticks if left longer', 'warn', 'Jelonet leaflet.'],
    ['47.76%', 'Dried magnesium sulphate in the paste (with phenol 0.49%, glycerol)', 'info', 'Magnesium sulphate paste leaflet.'],
    ['0.002%', 'Oxoferin solution (tetrachlorodecaoxygen anion)', 'info', '1mg listing.']
  ],
  look: [['Which item is for what: Jelonet protects a wound bed, the paste draws a boil, Oxoferin is an antiseptic solution.', 'Product leaflets.']],
  act: [
    ['Jelonet: one layer, size to just cover the wound, cover with a secondary dressing.', 'Jelonet leaflet.'],
    ['Paste: stir, apply liberally to the skin lesion, cover with a clean dressing.', 'Magnesium sulphate paste leaflet.'],
    ['Oxoferin: clean and dry first, wash hands before and after.', '1mg listing.']
  ],
  flags: [
    ['Do not use Jelonet if the patient is allergic to paraffin.', 'Jelonet leaflet.'],
    ['The paste is for the skin only. Do not use it where the patient is allergic to any ingredient.', 'Magnesium sulphate paste leaflet.']
  ],
  numbers: ['Jelonet sheets 5x5, 10x7, 10x10, 10x40 cm', 'Paste: store below 25 °C', 'Oxoferin: not an antibiotic'],
  key: [
    ['Overlap of Jelonet onto the skin can macerate it. Multiple layers make the wound too wet.', 'Jelonet leaflet.'],
    ['The paste leaflet gives no set frequency. See a doctor if it does not settle or is needed often.', 'Magnesium sulphate paste leaflet.'],
    ['The 1mg listing says Oxoferin should not be covered with a bandage, because this may increase absorption.', '1mg listing, a retail drug database.']
  ],
  glance: [
    sequence('Jelonet in order', 'Clean the wound with sterile saline', 'Dry the skin around', 'Cut to just cover the wound', 'One layer on the wound bed', 'Cover dressing for the expected exudate', 'Change daily'),
    dodont(['Cut to size and remove loose fibres', 'Protect the skin around with a barrier if needed', 'Change daily'], ['Overlap on to the skin', 'Stack layers', 'Use on known paraffin allergy'])
  ],
  mistakes: [
    ['Leaving Jelonet on for days', 'It dries and sticks to the wound bed.', 'Change daily (Jelonet leaflet).'],
    ['Using several layers of Jelonet', 'The wound gets too wet.', 'One layer, then a cover dressing (Jelonet leaflet).'],
    ['Putting the drawing paste into a deep wound', 'The leaflet is for minor skin infections such as boils.', 'Use it on the skin only (magnesium sulphate paste leaflet).']
  ],
  from: 'Product leaflets and drug information pages opened 31 Dec 2026.',
  refs: ['jelonet-leaflet', 'magnesium-paste-pil', 'oxoferin-1mg', 'wcmiv2'],
  verify: ['Source to confirm: the first two are UK maker leaflets, and the Oxoferin page is a retail database that says the manufacturer discontinued it. Indian labels and local protocol decide. None is a guideline recommendation.', 'Collawound: no source was found, so nothing is written.', 'The figure is the WCMIV dressing moisture scale and is not product-specific.'],
  parts: [
    { id: 'which', title: 'Which one, and when', refs: ['jelonet-leaflet', 'magnesium-paste-pil', 'oxoferin-1mg', 'wcmiv2'], blocks: [
      quickFig('wcmiv-dressing-moisture-scale', 'Dressing moisture scale from the wound care textbook: match the dressing to the wound moisture. Not product-specific.', WC),
      table('The three items', ['Item', 'What it is', 'Use', 'Source'], [
        ['Jelonet', 'Paraffin-impregnated gauze, a contact layer', 'Prevents wound bed trauma by reducing sticking of the cover dressing', 'Jelonet leaflet'],
        ['Magnesium sulphate paste (Magsulf type)', 'Drawing paste: dried magnesium sulphate 47.76%, phenol 0.49%, glycerol', 'Minor skin infections such as boils; skin only', 'Boots leaflet'],
        ['Oxoferin 0.002% solution', 'Tetrachlorodecaoxygen anion antiseptic, not an antibiotic', 'The page says to prevent wound infection and promote healing', '1mg listing']
      ], 'Source: product leaflets and drug pages opened 31 Dec 2026.'),
      p('Saline, povidone, hydrogen peroxide and Placentrex are on the dressings page, so they are linked and not repeated.'),
      link('/topic/wound-dressings', 'Wounds and dressings: solutions, materials, round, trolley'),
      link('/topic/trauma-dressing-apply-guide', 'Applying a dressing, step by step')
    ] },
    { id: 'jelonet', title: 'Jelonet (paraffin gauze)', refs: ['jelonet-leaflet'], blocks: [
      how(
        ['Clean', 'Sterile normal saline or the agency approved cleanser. Dry the skin around the wound.', 'Jelonet leaflet.'],
        ['Protect', 'Skin barrier on the peri-wound skin if needed.', 'Jelonet leaflet.'],
        ['Size', 'Choose a size that just covers the wound, cut if needed.', 'Jelonet leaflet.'],
        ['Apply', 'Remove the opaque covering. Single layer over the wound bed.', 'Jelonet leaflet.'],
        ['Cover', 'Add a cover dressing to suit the expected exudate.', 'Jelonet leaflet.'],
        ['Remove', 'Lift away carefully. If it was cut, take out all loose fibres from the wound bed.', 'Jelonet leaflet.']
      ),
      facts(
        ['Sizes: 5 x 5, 10 x 7, 10 x 10 and 10 x 40 cm.', 'Jelonet leaflet.'],
        ['On meshed grafts or after facial resurfacing, too much pressure can leave an imprint.', 'Jelonet leaflet.']
      )
    ] },
    { id: 'paste', title: 'Magnesium sulphate paste and Oxoferin', refs: ['magnesium-paste-pil', 'oxoferin-1mg'], blocks: [
      facts(
        ['Paste: stir it well, apply liberally to the affected skin and cover with a clean dressing. For skin only. Store below 25 °C, out of reach of children.', 'Magnesium sulphate paste leaflet.'],
        ['Oxoferin: clean and dry the area, wash hands before and after, apply as the doctor directs, do not cover with a bandage, keep it out of the eyes and mouth. Burning and itching are the common side effects.', '1mg listing.']
      ),
      warn('Both pages are patient or retail information. A consultant should confirm local use, especially for open fracture wounds. Collawound is not covered because no source was found.')
    ] }
  ]
});
