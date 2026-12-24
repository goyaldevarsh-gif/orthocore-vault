import { MCRAE_FIG } from '../courtesy';
import { cards, dodont, link, pack, quickFig, sequence, table } from './kit';

const MAP = 'Courtesy: OrthoCore Vault page index; each linked page carries its own sources.';

export const traumaAfter = pack({
  id: 'trauma-after-surgery-map-guide', title: 'After Fracture Surgery: Orders, Rehab and Follow-up Map', place: 'traumaAfter', updated: '2026-12-24',
  summary: 'Where to find post-operative orders, weight-bearing and motion plans, fracture rehabilitation pages, cast and pin care, clot prevention, pain syndrome and complications after trauma surgery',
  aliases: ['post op orders', 'post-operative care fracture', 'follow up after fracture', 'weight bearing after surgery', 'rehab after fracture', 'discharge advice fracture', 'what to advise after fracture surgery', 'fracture follow up'],
  badges: ['After surgery', 'Map'],
  basis: 'Navigation page. Content sits on the linked pages: the fracture rehabilitation pages (McRae 4e, Handbook of Fractures 6e), the fracture pages, cast care, VTE (Rockwood ch. 26) and the complication pages (Rockwood ch. 27 to 31)',
  tagline: 'After surgery, open the page for the job: write the orders, choose the rehab page, care for cast or pins, prevent clots, and know the late complications.',
  stats: [
    ['8', 'Fracture rehabilitation pages so far: clavicle, proximal humerus, distal radius, hip, femoral shaft, tibial plateau, tibial shaft, ankle', 'info', 'Rehabilitation, fractures category.'],
    ['28 days', 'Minimum drug prophylaxis in high-risk fractures in one algorithm', 'warn', 'VTE page (Rockwood ch. 26, Algorithm 26-1).'],
    ['2 to 3 months', 'VTE risk after injury lasts this long', 'warn', 'VTE page (Rockwood ch. 26).'],
    ['1 year', 'Follow-up before calling a deep infection in remission', 'warn', 'Fracture infection page (Rockwood ch. 29).']
  ],
  look: [
    'What did the operation allow: motion and weight-bearing',
    'Which fracture: open its rehab page if one exists',
    'Who is at risk: clots, infection, stiffness, nonunion'
  ],
  act: [
    'Write clear orders: motion, weight-bearing, aids, review date',
    'Open the rehab page for that fracture',
    'Book follow-up and tell the patient what to report'
  ],
  flags: [
    'No rehab page yet for pelvis, spine, elbow, forearm, foot or children',
    'Weight-bearing times differ between sources: the pages show both'
  ],
  numbers: ['8 rehab pages', 'VTE cover: 28 days in high risk', 'Infection follow-up: 1 year'],
  key: [
    ['Write orders as motion allowed, weight-bearing allowed and when to review: the rehab orders page shows how.', 'Rehab orders page.'],
    ['Prophylaxis should not stop at discharge by default; many VTE events happen after discharge.', 'VTE page, Rockwood ch. 26.'],
    ['Prolonged immobilisation and fear of movement feed CRPS; early active movement helps.', 'CRPS page, Rockwood ch. 27.']
  ],
  glance: [
    cards('After surgery', ['Orders', 'Motion, weight-bearing, aids', 'Rehab orders page', 'info'], ['Rehab', 'By fracture', '8 pages so far', 'info'], ['Safety', 'Clots, wound, pins, cast', 'VTE, pin site, cast care', 'warn'], ['Late problems', 'Union, infection, malalignment, pain', 'Complication pages', 'warn']),
    sequence('Discharge', 'Write the orders', 'Open the rehab page', 'Clot plan with an end date', 'Wound, pin and cast advice', 'Booked review', 'Red flags explained'),
    dodont(['Write what is allowed, not only what is forbidden', 'Give an end date for clot prevention', 'Explain when to call'], ['Leave weight-bearing unspecified', 'Stop prophylaxis at the door by default', 'Keep a limb immobilised longer than the plan'])
  ],
  mistakes: [
    ['Orders without motion or weight-bearing instructions', 'The physiotherapist and patient then guess.', 'Use the rehab orders page to write them.'],
    ['No end date for clot prevention', 'VTE events continue for 2 to 3 months, often after discharge.', 'Plan the duration (VTE page, Rockwood ch. 26).'],
    ['Missing a late complication', 'Nonunion, infection, malunion and pain syndromes appear after discharge.', 'Know the complication pages and review at set times.']
  ],
  from: 'Map of existing pages; each carries its own references.',
  refs: ['mcrae4-c4', 'rg10-ch26'],
  verify: ['ATLS is not among our sources.', 'Navigation only; no new clinical content. Rehabilitation exists for 8 fractures only; the rest are gaps until sources are opened.', 'Follow-up times differ per fracture; use the follow-up part of each fracture page.'],
  parts: [
    { id: 'map', title: 'Which page for which job', refs: ['mcrae4-c4'], blocks: [
      quickFig('tr-sling-broad', 'Application of a broad arm sling.', MCRAE_FIG(4, 'Closed management of fractures', '4.21', '77')),
      table('Fracture to rehab page', ['Fracture', 'Rehab page', 'Fracture page'], [
        ['Clavicle', 'Clavicle rehab', 'Clavicle'],
        ['Proximal humerus', 'Proximal humerus rehab', 'Proximal humerus'],
        ['Distal radius', 'Distal radius rehab', 'Distal radius'],
        ['Hip fracture', 'Hip fracture rehab', 'Hip fracture'],
        ['Femoral shaft', 'Femoral shaft rehab', 'Femoral shaft'],
        ['Tibial plateau', 'Tibial plateau rehab', 'Tibial plateau'],
        ['Tibial shaft', 'Tibial shaft rehab', 'Tibial shaft'],
        ['Ankle', 'Ankle rehab', 'Ankle fracture'],
        ['Pelvis, acetabulum, spine, elbow, forearm, foot, children', 'Not yet', 'Use the fracture page']
      ], MAP),
      link('/topic/rehab-orders-guide', 'Rehab orders: how to write motion and weight-bearing'),
      link('/topic/rehab-phases-guide', 'Phases of rehabilitation'),
      link('/topic/rehab-fx-clavicle-guide', 'Clavicle rehab'), link('/topic/rehab-fx-prox-humerus-guide', 'Proximal humerus rehab'), link('/topic/rehab-fx-distal-radius-guide', 'Distal radius rehab'), link('/topic/rehab-fx-hip-guide', 'Hip fracture rehab'), link('/topic/rehab-fx-femoral-shaft-guide', 'Femoral shaft rehab'), link('/topic/rehab-fx-tibial-plateau-guide', 'Tibial plateau rehab'), link('/topic/rehab-fx-tibial-shaft-guide', 'Tibial shaft rehab'), link('/topic/rehab-fx-ankle-guide', 'Ankle rehab')
    ] },
    { id: 'safety', title: 'Safety and late complications', refs: ['rg10-ch26'], blocks: [
      table('Problem to page', ['Problem', 'Page'], [
        ['Cast tight or painful', 'Cast care, constriction and removal'],
        ['Pin sites', 'Pin site care'],
        ['Wound, dressing, wash', 'Ward and wound map'],
        ['Clots and fat embolism', 'VTE and fat embolism'],
        ['Infection after fixation', 'Fracture-related infection'],
        ['Not healing', 'Nonunion'],
        ['Healed crooked', 'Malunion'],
        ['Pain out of proportion, stiff swollen limb', 'CRPS'],
        ['Numb or weak limb', 'Nerve injury']
      ], MAP),
      link('/topic/trauma-cast-care-guide', 'Cast care'), link('/topic/pin-site-care', 'Pin site care'), link('/topic/trauma-ward-map-guide', 'Ward and wound map'), link('/topic/trauma-vte-fat-embolism-guide', 'VTE and fat embolism'), link('/topic/trauma-fracture-infection-guide', 'Fracture infection'), link('/topic/trauma-nonunion-guide', 'Nonunion'), link('/topic/trauma-malunion-guide', 'Malunion'), link('/topic/trauma-crps-guide', 'CRPS'), link('/topic/trauma-nerve-injury-guide', 'Nerve injury')
    ] }
  ]
});
