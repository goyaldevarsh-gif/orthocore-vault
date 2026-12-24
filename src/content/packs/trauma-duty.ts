import { MCRAE_FIG } from '../courtesy';
import { cards, dodont, facts, link, pack, quickFig, sequence, table } from './kit';

const MAP = 'Courtesy: OrthoCore Vault page index; each linked page carries its own sources.';

export const traumaDuty = pack({
  id: 'trauma-on-call-guide', title: 'On Call in Casualty: Quick Sequence and Where to Look', place: 'traumaDuty', updated: '2026-12-24',
  summary: 'Duty-time quick page for the casualty orthopaedic call: first-minutes order, which page for major trauma, cold limb, open fracture, compartment syndrome, pelvis, spine, dislocation, splint, pain relief and child injuries',
  aliases: ['duty mode', 'on call', 'casualty call', 'emergency orthopaedics quick', 'night duty', 'trauma call', 'what to do first', 'casualty checklist', 'orthopaedic emergency list', 'on-call quick page'],
  badges: ['Duty', 'Map'],
  basis: 'Navigation page. The order follows the primary survey page (McRae ch. 2 and Rockwood ch. 14); each emergency is covered on its own linked page',
  tagline: 'On call: resuscitate first, find the limb and life threats, stabilise, relieve pain, then plan. Open the page for the emergency in front of you.',
  stats: [
    ['5 sites', 'A trauma patient can bleed: chest, belly, pelvis and retroperitoneum, thighs, and the floor', 'warn', 'Primary survey page (McRae ch. 2, Fig. 2.1).'],
    ['Stability', 'Skeletal stability is needed for haemodynamic stability: binder, traction or splint early', 'warn', 'Primary survey page (McRae ch. 2).'],
    ['Cold limb', 'A pulseless limb is a surgical emergency: see the limb-threat page', 'warn', 'Limb-threat page.'],
    ['Open fracture', 'Antibiotics, debridement and cover: see the open fracture page', 'warn', 'Open fracture page.']
  ],
  look: [
    'Airway, breathing, circulation first',
    'Then limb: pulse, colour, compartments, wounds',
    'Then the bone and joint injury'
  ],
  act: [
    'Stop bleeding and stabilise the pelvis and long bones early',
    'Relieve pain with analgesia or a block',
    'Splint, image and plan; tell the senior'
  ],
  flags: [
    'Cold limb or tense compartment: act at once',
    'Open fracture: antibiotics and early wash'
  ],
  numbers: ['5 bleeding sites', 'Binder at the trochanters', 'Six Ps in the limb'],
  key: [
    ['Substantial ongoing blood loss can come from mobile pelvic or long-bone fractures; a binder, traction or splint is part of the primary survey.', 'Primary survey page, McRae ch. 2 key point.'],
    ['Each emergency has its own page; this page only points to them.', 'Page index.'],
    ['Keep the senior informed; use the handover details on the secondary survey page.', 'Secondary survey page.']
  ],
  glance: [
    cards('First 10 minutes', ['Resuscitate', 'Airway, breathing, circulation, bleeding', 'Primary survey', 'warn'], ['Find threats', 'Cold limb, compartment, open wound', 'Limb pages', 'warn'], ['Hold', 'Binder, traction, splint', 'Splint pages', 'info'], ['Relieve', 'Analgesia and blocks', 'Pain relief page', 'info']),
    sequence('Call from casualty', 'Primary survey', 'Stop bleeding, binder and splint', 'Limb check: pulse, compartments, wounds', 'Pain relief', 'Images and secondary survey', 'Plan and tell senior'),
    dodont(['Do the primary survey before the X-ray', 'Check pulses before and after every manipulation', 'Document the neurovascular state'], ['Reduce a hip or long bone without a plan for analgesia', 'Leave a tense limb in a cast', 'Delay antibiotics in an open fracture'])
  ],
  mistakes: [
    ['Focusing on the fracture before the primary survey', 'Missed bleeding or airway problems kill; the fracture rarely does.', 'Primary survey first (McRae ch. 2, Rockwood ch. 14).'],
    ['Not rechecking the limb after splinting or reduction', 'Vascular compromise and compartment syndrome can follow.', 'Recheck pulses, colour and tension after every step (limb-threat and compartment pages).'],
    ['Leaving pain untreated', 'Pain adds to the stress response.', 'Use the analgesia and blocks page (McRae ch. 2).']
  ],
  from: 'Map of existing pages; each carries its own references.',
  refs: ['mcrae4-c2', 'rg10-ch14'],
  verify: ['ATLS is not among our sources.', 'Navigation only: no new clinical content. Duty-time order follows the primary survey page; adapt to local protocol and call structure.', 'Handover format is not specified in the sources opened; the secondary survey page carries what was found.'],
  parts: [
    { id: 'first', title: 'First minutes', refs: ['mcrae4-c2'], blocks: [
      quickFig('tr-haem-sources', 'The five places a trauma patient can bleed: chest, belly, retroperitoneum (pelvis), thighs, and the floor.', MCRAE_FIG(2, 'Management of the injured patient', '2.1', '23')),
      facts(
        ['Substantial ongoing blood loss can come from mobile fractures of the pelvis or long bones: movement stops clot forming. Skeletal stability is needed for haemodynamic stability, so a pelvic binder, traction or splintage are part of the primary survey.', 'McRae ch. 2, key point.'],
        ['Brisk arterial bleeding from a limb can need indirect pressure over the femoral or brachial artery while direct pressure and dressings are applied.', 'McRae ch. 2, floor and open wounds.']
      )
    ] },
    { id: 'map', title: 'Which page for which call', refs: ['mcrae4-c2'], blocks: [
      table('Call to page', ['Call', 'Open'], [
        ['Major trauma arriving', 'Primary survey, shock and resuscitation'],
        ['Cold or pulseless limb, mangled limb', 'Limb-threat page'],
        ['Tense swollen limb, pain on passive stretch', 'Compartment syndrome'],
        ['Open fracture', 'Open fracture page, debridement and wash'],
        ['Unstable pelvis, bleeding', 'Pelvic binder, pelvic ring'],
        ['Neck or back injury', 'Spine first care'],
        ['Dislocated hip, shoulder or elbow', 'The dislocation pages'],
        ['Need a splint, slab or traction', 'Splints, casts and traction section'],
        ['Pain, a reduction or a procedure', 'Casualty pain relief and local blocks'],
        ['Injured child', 'Paediatric principles'],
        ['Head to toe check after stabilising', 'Secondary survey']
      ], MAP)
    ] },
    { id: 'open', title: 'Open the page', refs: ['mcrae4-c2'], blocks: [
      link('/topic/trauma-primary-survey-guide', 'Primary survey'),
      link('/topic/trauma-shock-resuscitation-guide', 'Shock and resuscitation'),
      link('/topic/trauma-limb-threat-guide', 'Cold limb, mangled limb'),
      link('/topic/trauma-compartment-guide', 'Compartment syndrome'),
      link('/topic/trauma-open-fracture-guide', 'Open fracture'),
      link('/topic/trauma-pelvic-binder-guide', 'Pelvic binder'),
      link('/topic/trauma-spine-first-guide', 'Spine first care'),
      link('/topic/trauma-hip-dislocation-guide', 'Hip dislocation'),
      link('/topic/trauma-shoulder-dislocation-guide', 'Shoulder dislocation'),
      link('/topic/trauma-elbow-dislocation-guide', 'Elbow dislocation'),
      link('/topic/trauma-reduction-guide', 'Closed reduction'),
      link('/topic/trauma-analgesia-blocks-guide', 'Pain relief and local blocks'),
      link('/topic/trauma-paeds-principles-guide', 'Paediatric principles'),
      link('/topic/trauma-secondary-survey-guide', 'Secondary survey'),
      link('/topic/trauma-ward-map-guide', 'Ward and wound map'),
      link('/topic/trauma-classification-library-guide', 'Classifications')
    ] }
  ]
});
