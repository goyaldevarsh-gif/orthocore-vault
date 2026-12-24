import { cards, dodont, link, pack, quickFig, sequence, table } from './kit';

const WC = 'Courtesy: Wound Care Made Incredibly Visual!, 2nd ed. (Lippincott Williams & Wilkins, 2012), Dressing moisture scale, p. 167.';

export const traumaWardMap = pack({
  id: 'trauma-ward-map-guide', title: 'Ward and Wound Map: Dressings, Round, Trolley, Splints, Traction', place: 'traumaWardMap', updated: '2026-12-24',
  summary: 'One map of the ward and wound pages: dressing solutions and materials (saline, povidone, hydrogen peroxide, Oxum, Placentrex), dressing round and trolley, ward round, NPWT, pin sites, splints and slabs, traction, VTE cover; which page to open for which job',
  aliases: ['dressing trolley', 'dressing round', 'ward round', 'dressing materials', 'betadine', 'povidone iodine', 'hydrogen peroxide', 'H2O2', 'Oxum', 'Placentrex', 'hypochlorous', 'saline wash', 'gel dressing', 'splints and traction', 'ward map', 'ward and wound', 'post op ward'],
  badges: ['Ward', 'Map'],
  basis: 'Navigation page. Content sits on the linked pages: the dressing and ward pages (NICE NG125, WHO SSI 2018, product labels, Wound Care Made Incredibly Visual), the trauma debridement page (McRae ch. 3, Rockwood ch. 16) and the splint and traction pages (McRae ch. 4)',
  tagline: 'Open the right page for the job: solutions and dressings, dressing round and trolley, ward round, wash and debridement, splints, traction.',
  stats: [
    ['Saline', 'First choice to clean and irrigate a wound', 'info', 'Wounds and dressings page, solutions table (NICE NG125, WHO SSI 2018).'],
    ['Clean first', 'Dress clean post-operative wounds before contaminated ones', 'info', 'Wounds and dressings page, dressing round.'],
    ['Low pressure', 'Wash an open fracture at low pressure with plain saline', 'info', 'Debridement and wash page (Rockwood ch. 16, McRae ch. 3).'],
    ['28 days', 'Minimum drug prophylaxis in high-risk fractures in one algorithm', 'warn', 'VTE page (Rockwood ch. 26, Algorithm 26-1).']
  ],
  look: [
    'Which job is this: wash, dress, round, splint or traction?',
    'Open the page named for the job below',
    'Each linked page carries its own sources'
  ],
  act: [
    'Wash and debride: the trauma debridement page',
    'Solutions, materials, trolley: the wounds and dressings page',
    'Splints, slabs and traction: the casts and traction pages'
  ],
  flags: [
    'This page gives no clinical doses or settings',
    'Product pages cite labels or manufacturer information'
  ],
  numbers: ['6 jobs, 6 pages', 'Saline first', 'No additives in open fracture wash'],
  key: [
    ['Antiseptics belong mainly on the skin around a wound; the wound bed itself is cleaned with saline.', 'Wounds and dressings page, solutions table.'],
    ['Oxum and Placentrex are covered on the wounds and dressings page with their label limits; independent evidence is limited.', 'Wounds and dressings page, solutions table.'],
    ['For open fractures use the trauma pages, not the general dressing page: they cover timing, wash volume and cover.', 'Debridement and wash page.']
  ],
  glance: [
    cards('Where to look', ['Wash and debride', 'Open fractures and dirty wounds', 'Debridement and wash page', 'warn'], ['Dress', 'Solutions, materials, trolley, round', 'Wounds and dressings page', 'info'], ['Hold', 'Slabs, casts, slings, traction', 'Splints section', 'info'], ['Ward', 'Round, VTE cover, pin sites, fever', 'Ward pages', 'info']),
    sequence('A wound on the ward', 'Look and classify', 'Wash with saline', 'Debride if dead tissue', 'Choose dressing', 'Review on the round', 'Escalate if worse'),
    dodont(['Use saline for the wound bed', 'Dress clean wounds first on the round', 'Check the label before using a branded solution'], ['Put antiseptic in the wound as routine', 'Add soap or antibiotic to open fracture wash', 'Use the general dressing page for a type III open fracture'])
  ],
  mistakes: [
    ['Using the general dressing page for an open fracture', 'Open fractures need timed debridement, a set wash and early cover.', 'Open the debridement and wash page and the open fracture page.'],
    ['Treating a branded product as proven', 'Placentrex is marketed to support granulation and is not an antiseptic; Oxum evidence is limited.', 'Read the solutions table on the wounds and dressings page.'],
    ['Skipping the trolley and hand-hygiene steps', 'The dressing round sequence exists to avoid carrying infection between wounds.', 'Follow the dressing round steps (NICE NG125).']
  ],
  from: 'Map of existing pages; each page carries its own references.',
  refs: ['rg10-ch16', 'nice-ng125'],
  verify: ['ATLS is not among our sources.', 'This is a navigation page: no new clinical content was added. The dressing, ward round, NPWT, pin site, pressure ulcer and traction pages are older pages with their own references and may not yet carry the newer Handbook cross-check or Which-one-and-when blocks.', 'Product pages (Oxum, Placentrex) rely on labels and manufacturer information, not independent trials.'],
  parts: [
    { id: 'map', title: 'Which page for which job', refs: ['nice-ng125'], blocks: [
      quickFig('wcmiv-dressing-moisture-scale', 'Dressing moisture scale: absorb a wet wound, maintain a balanced one, add moisture to a dry one.', WC),
      table('Job to page', ['Job', 'Open'], [
        ['Wash an open or dirty wound, debride', 'Debridement and wash (trauma)'],
        ['Solutions: saline, povidone, hydrogen peroxide, Oxum, Placentrex', 'Wounds and dressings: common solutions and products'],
        ['Materials: choose a dressing for the wound', 'Wounds and dressings: choosing a dressing'],
        ['Dressing round and trolley', 'Wounds and dressings: the dressing round'],
        ['Ward round', 'Ward round'],
        ['Negative pressure', 'NPWT'],
        ['Pin sites', 'Pin site care'],
        ['Pressure sores', 'Pressure ulcers'],
        ['Fever after surgery', 'Post-operative fever'],
        ['Clot prevention', 'VTE and fat embolism (trauma) and VTE prophylaxis (ward)'],
        ['Backslabs, casts, slings', 'Splints, casts and slings section'],
        ['Traction', 'Traction page and Thomas splint']
      ], 'Courtesy: OrthoCore Vault page index; each linked page carries its own sources.'),
      link('/topic/trauma-debridement-irrigation-guide', 'Debridement and wound wash'),
      link('/topic/wound-dressings', 'Wounds and dressings: solutions, materials, round, trolley'),
      link('/topic/ward-round', 'Ward round'),
      link('/topic/npwt', 'Negative pressure wound therapy'),
      link('/topic/pin-site-care', 'Pin site care'),
      link('/topic/pressure-ulcers', 'Pressure ulcers'),
      link('/topic/postop-fever', 'Post-operative fever'),
      link('/topic/vte-prophylaxis', 'VTE prophylaxis (ward)'),
      link('/topic/trauma-vte-fat-embolism-guide', 'VTE and fat embolism (trauma)'),
      link('/topic/trauma-open-fracture-guide', 'Open fracture')
    ] },
    { id: 'hold', title: 'Splints and traction', refs: ['mcrae4-c4'], blocks: [
      link('/topic/trauma-reduction-guide', 'Closed reduction: reduce, hold, move'),
      link('/topic/trauma-slab-upper-guide', 'Backslabs for the arm'),
      link('/topic/trauma-slab-lower-guide', 'Backslabs for the leg'),
      link('/topic/trauma-full-cast-guide', 'Full casts'),
      link('/topic/trauma-sling-guide', 'Slings and elevation'),
      link('/topic/trauma-cast-care-guide', 'Cast care and removal'),
      link('/topic/trauma-traction-guide', 'Traction: skin, skeletal pins, tongs'),
      link('/topic/traction-thomas-splint', 'Thomas splint and weights')
    ] }
  ]
});
