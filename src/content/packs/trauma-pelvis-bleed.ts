import { MCRAE_FIG, RG10_CH } from '../courtesy';
import { cards, dodont, facts, fig, ifthen, link, p, pack, pearl, quickFig, sequence, table, warn } from './kit';

export const traumaPelvisBleed = pack({
  id: 'trauma-pelvic-binder-guide', title: 'Pelvic Binder and Pelvic Bleeding', place: 'traumaCasualty', updated: '2026-12-23',
  summary: 'Unstable patient with a possible pelvic fracture: put the binder on at the trochanters, then decide between packing and embolisation',
  aliases: ['pelvic binder', 'pelvic bleeding', 'sheet binder', 'pelvic packing', 'embolisation', 'angiography', 'C-clamp', 'Ganz clamp', 'vertical shear', 'open book pelvis', 'APC', 'pelvic fracture haemorrhage', 'binder at trochanters'],
  badges: ['Rockwood ch. 50', 'McRae ch. 15', 'Rockwood & Green ch. 14'],
  basis: 'McRae 4e ch. 15 (Pelvis: emergency department management, algorithm) · Rockwood and Green 10e ch. 14. Cross-checked against Rockwood and Green 10e ch. 50 (see the Rockwood section)',
  tagline: 'Trauma plus shock: binder on first, X-ray later. Stable bone, stable clot.',
  stats: [
    ['Trochanters', 'Level for the binder, not the iliac crest', 'op', 'McRae ch. 15: circumferential compression is applied at the level of the trochanters.'],
    ['Traction first', 'In vertical shear, correct the shortening before the binder', 'warn', 'McRae ch. 15 and Fig. 15.20.'],
    ['Venous', 'Most pelvic bleeding is from the low-pressure venous plexus', 'info', 'McRae ch. 15: venous ooze from the presacral plexus and bone surfaces; arterial branches of the internal iliac artery less often.']
  ],
  look: [
    ['Hypotensive after high-energy trauma: assume a pelvic fracture until excluded.', 'McRae ch. 15.'],
    'Do not wait for an X-ray before the binder'
  ],
  act: [
    ['Binder or sheet at the trochanters.', 'McRae ch. 15: the binder gives the skeletal stability for the retroperitoneal clot and a tamponade effect.'],
    'Do not log roll or spring the pelvis',
    ['Non-responder: packing in theatre or embolisation, by local protocol.', 'McRae ch. 15, Fig. 15.21.']
  ],
  flags: [
    ['Still shocked after the binder.', 'McRae ch. 15: a non-responder needs packing or embolisation.'],
    ['Open pelvic fracture, or rectal, vaginal or urethral injury.', 'McRae ch. 15: open fractures and urological injury are indications for surgery.']
  ],
  numbers: ['Binder at the greater trochanters', 'Responder: X-ray out of the binder (McRae)', 'Vertical shear: traction before binder (McRae)'],
  key: [
    ['Haemodynamic stability needs skeletal stability.', 'McRae ch. 15 key point.'],
    ['A binder on a lateral compression fracture is considered safe, so one protocol fits all pelvic ring fractures.', 'McRae ch. 15: not shown to cause visceral injury.'],
    ['Venous bleeding is best treated by retroperitoneal packing. Arterial bleeding on contrast CT by embolisation.', 'McRae ch. 15.']
  ],
  glance: [
    sequence('Pelvic bleeding in order', 'Resuscitate (ABC)', 'Binder at the trochanters', 'Responder: X-ray out of binder, then plan', 'Non-responder: packing or embolisation', 'Concurrent laparotomy or thoracotomy: packing'),
    cards('Which rescue', ['Scalpel', 'Theatre packing', 'Venous bleeding, or other surgery needed, or no angiography', 'op'], ['Radiology', 'Embolisation', 'Active arterial blush on contrast CT and nothing else needs surgery', 'op']),
    dodont(['Binder at the trochanters', 'Traction first in vertical shear', 'Check pelvic X-ray out of the binder once stable'], ['Place it at the iliac crests', 'Spring or log roll the pelvis', 'Delay the binder for an X-ray'])
  ],
  mistakes: [
    ['Binder at the iliac crests', 'The pelvis is not closed at the level of the injury.', 'Centre it over the greater trochanters (McRae ch. 15).'],
    ['Waiting for the X-ray in a shocked patient', 'Bleeding continues.', 'In high-energy injuries with shock the binder goes on first, imaging after (McRae ch. 15).'],
    ['Binder alone in vertical shear without traction', 'The shortened hemipelvis is left displaced.', 'Apply traction to the lower limb to correct shortening, then the binder (McRae ch. 15).']
  ],
  from: 'McRae 4e ch. 15; Rockwood and Green 10e ch. 14.',
  refs: ['rg10-ch50', 'rg10-ch14', 'mcrae4-c15'],
  verify: ['ATLS is not among our sources. Content follows McRae ch. 15 and Rockwood ch. 14.',
    'Choice between packing and embolisation depends on local protocol, availability and expertise (McRae ch. 15).', 'Rockwood and Green 10e ch. 50 was read for the key facts in the Rockwood section; where it differs from McRae both numbers are shown. Not every sentence of the chapter was compared.'],
  parts: [
    { id: 'binder', title: 'Binder first', refs: ['mcrae4-c15'], blocks: [
      p('A hypotensive patient after high-energy trauma has a pelvic fracture until proved otherwise.'),
      quickFig('tr-binder-apply', 'Top: draw-sheet binder, passed tightly around the pelvis at the level of the trochanters and secured with clamps. Bottom: a proprietary binder, and a Ganz or C-clamp.', MCRAE_FIG(15, 'Pelvis', '15.18 and 15.19', '337')),
      facts(
        ['Circumferential compression at the trochanters, with a proprietary binder or a draw sheet.', 'McRae ch. 15.'],
        ['The binder gives stability for the clot and tamponades venous bleeding with pressures above venous pressure.', 'McRae ch. 15.'],
        ['A Ganz or C-clamp gives strong stability but needs experience.', 'McRae ch. 15.'],
        ['Vertical shear: apply traction first to correct shortening, then the binder.', 'McRae ch. 15, Fig. 15.20.'],
        ['In high-energy injuries image after the binder. Do not delay it for radiographs. A trauma CT usually replaces plain films.', 'McRae ch. 15.']
      ),
      warn('Do not log roll or spring the pelvis. Rectal examination is done supine (McRae ch. 15).')
    ] },
    { id: 'decide', title: 'After the binder', refs: ['mcrae4-c15'], blocks: [
      fig('tr-pelvic-algo', 'Pelvic trauma algorithm.', MCRAE_FIG(15, 'Pelvis', '15.21', '339')),
      ifthen('What next?', [
        ['Responder, unstable pelvic ring', 'X-ray out of the binder. Planned orthopaedic stabilisation', 'McRae ch. 15, Fig. 15.21.'],
        ['Responder, stable ring', 'Conservative management', 'McRae ch. 15.'],
        ['Non-responder, unstable ring', 'Packing in theatre, or embolisation. Local protocol decides. If laparotomy or thoracotomy is needed anyway, packing', 'McRae ch. 15.'],
        ['Non-responder, stable ring', 'The pelvis is unlikely to be the source: look elsewhere, contrast imaging, laparotomy or thoracotomy', 'McRae ch. 15.']
      ]),
      pearl('Venous bleeding is best packed. Arterial branches of the internal iliac artery show on contrast CT and can be embolised (McRae ch. 15).'),
      link('/topic/trauma-shock-resuscitation-guide', 'Shock, blood and the lethal triad')
    ] },
    { id: 'rockwood', title: 'Cross-check: Rockwood and Green 10e', refs: ['rg10-ch50', 'rg10-ch14'], blocks: [
      table('Rockwood and Green against this page', ['Point', 'Rockwood and Green 10e', 'This page (McRae)'], [
        ['Where to put it', 'A binder or sheet at the level of the greater trochanters gives the best reduction of an APC injury; internal rotation of the legs helps', 'Centre it on the greater trochanters (McRae). Same'],
        ['What it does', 'Closes the open book, reduces pelvic volume for tamponade, stabilises the ring for clotting, allows autotransfusion', 'Same purpose'],
        ['Old garments', 'MAST and pneumatic anti-shock garments caused compartment syndrome and skin necrosis and blocked the abdomen; they have fallen out of favour; binders and external fixators both do the job with less morbidity', 'Not on this page'],
        ['After the binder', 'If the CT is done in a binder or sheet, the displacement may be masked or exaggerated; remove it, when safe, for planning', 'Reserve for shock (McRae)'],
        ['Next step', 'If bleeding goes on after a binder and other sources are excluded: angiographic embolisation or pelvic packing, depending on the centre', 'Same ladder as McRae']
      ], RG10_CH(50, 'Pelvic Ring Injuries', 'Reza Firoozabadi')),
      warn('Not compared: Volume replacement and transfusion ratios are on the shock page, taken from Rockwood chapter 14.')
    ] }
  ]
});
