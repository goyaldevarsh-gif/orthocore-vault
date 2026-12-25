import { KOVAL_CH, MCRAE_FIG, RG10_CH } from '../courtesy';
import { cards, dodont, facts, fig, ifthen, link, pack, quickFig, sequence, table, warn } from './kit';

const C = (fig: string, page: string) => MCRAE_FIG(15, 'Pelvis', fig, page);

export const traumaPelvisRing = pack({
  id: 'trauma-pelvic-ring-guide', title: 'Pelvic Ring Fractures: Classify, Stabilise, Fix', place: 'traumaPelvis', updated: '2026-12-24',
  summary: 'Pelvic ring anatomy, AP pelvis, inlet and outlet views, Young and Burgess, Tile, Denis sacral zones, avulsions, pubic rami, binder, packing, embolisation, external and internal fixation',
  aliases: ['pelvic fracture', 'pelvic ring', 'pubic rami', 'open book', 'APC', 'lateral compression', 'vertical shear', 'Young Burgess', 'Tile classification', 'Denis sacral', 'jumper fracture', 'spinopelvic dissociation', 'pelvic packing', 'iliosacral screw', 'anterior ring plate', 'pelvic external fixator', 'inlet outlet view'],
  badges: ['Rockwood ch. 50', 'McRae ch. 15', 'Handbook ch. 25'],
  basis: 'McRae 4e ch. 15 (Pelvis) and Handbook of Fractures 6e ch. 25. Cross-checked against Rockwood and Green 10e ch. 50 and the Handbook of Fractures 6e (see the cross-check sections)',
  tagline: 'High energy and low blood pressure: bind first, image second. Then decide ring stability from the posterior injury.',
  stats: [
    ['2 points', 'A pelvic ring breaks at a minimum of two places, bony or ligamentous', 'info', 'McRae ch. 15, general principles.'],
    ['2.5 cm', 'Symphyseal diastasis: under = APC 1, over = APC 2', 'warn', 'McRae ch. 15, Young and Burgess; Handbook ch. 25.'],
    ['60° and 45°', 'Inlet view tilts caudally 60°; outlet view tilts cephalad 45°', 'info', 'McRae ch. 15, radiographs.'],
    ['6 to 12 weeks', 'Usual protected weight-bearing after operative fixation', 'op', 'McRae ch. 15, postoperative management.']
  ],
  look: [
    ['High energy plus low blood pressure: assume a pelvic source until proved otherwise.', 'McRae ch. 15, emergency department management.'],
    ['Check abdomen, urethra (blood at the meatus, perineal bruise), rectum and vagina, and the lower limb nerves, documenting peroneal and tibial parts of the sciatic nerve.', 'McRae ch. 15, high-energy examination.'],
    'Low energy in the elderly: groin tenderness over the pubic ramus; hip rotation is usually tolerated, unlike a hip fracture'
  ],
  act: [
    ['Apply a binder at the trochanters at once in a shocked high-energy patient; do not log roll or spring the pelvis.', 'McRae ch. 15, immobilisation.'],
    ['Binder first, then CT. Where CT is not available take AP, inlet and outlet views.', 'McRae ch. 15, radiological features.'],
    ['Classify by Young and Burgess; surgery follows the posterior injury (see the decision table).', 'McRae ch. 15, Table 15.1.']
  ],
  flags: [
    ['Haemorrhage is venous from the presacral plexus mostly; arterial bleeding shows on contrast CT and is embolised.', 'McRae ch. 15, inpatient referral.'],
    ['Open or internal-open fracture (rectum, vagina): colostomy and debridement.', 'McRae ch. 15; Handbook ch. 25.']
  ],
  numbers: ['Binder at the greater trochanters, not the iliac crest', 'APC 2 opens over 2.5 cm', 'Weight-bearing protected 6 to 12 weeks after fixation'],
  key: [
    ['The ring is held by the symphysis in front and the sacroiliac, sacrospinous and sacrotuberous ligaments behind.', 'McRae ch. 15, Box 15.1.'],
    ['Haemodynamic stability requires skeletal stability.', 'McRae ch. 15, key point.'],
    ['The most common pelvic fracture of all is the pubic ramus fracture of the elderly after a fall from standing, usually LC 1.', 'McRae ch. 15, Tile classification.']
  ],
  glance: [
    cards('Young and Burgess', ['APC', 'Force from the front: open book', 'Posterior ligaments decide', 'warn'], ['LC', 'Force from the side', 'LC 1 stable, LC 3 windswept', 'info'], ['VS', 'Hemipelvis shears upward', 'Pull on the leg first', 'warn'], ['CM', 'Mixed forces', 'Often crush', 'info']),
    sequence('Shocked pelvis', 'Binder at the trochanters', 'Resuscitate with blood', 'CT with contrast', 'Packing or embolisation', 'Fix the ring once stable'),
    dodont(['Bind at the trochanters', 'Check urethra, rectum and vagina', 'Traction the leg in VS before binding'], ['Log roll or spring the pelvis', 'Bind at the iliac crest', 'Force a catheter repeatedly'])
  ],
  mistakes: [
    ['Binder placed too high', 'At the iliac crest it does not close the ring.', 'Centre it on the greater trochanters (McRae ch. 15).'],
    ['Springing the pelvis or log rolling', 'It can break the first clot.', 'Avoid both when CT is easy to get (McRae ch. 15).'],
    ['Forcing a catheter', 'A partial urethral tear becomes complete.', 'One careful attempt, then retrograde urethrogram or suprapubic catheter (McRae ch. 15).']
  ],
  from: 'McRae 4e ch. 15; Handbook of Fractures 6e ch. 25.',
  refs: ['rg10-ch50', 'koval-hof6', 'mcrae4-c15'],
  verify: ['ATLS is not among our sources.', 'McRae ch. 15 and Handbook of Fractures 6e ch. 25 were used. Binder application is also on the binder page. The McRae and Handbook rules for when to fix differ in detail (see cross-check).', 'Rockwood and Green 10e ch. 50 was read for the key facts in the Rockwood section; where it differs from McRae both numbers are shown. Not every sentence of the chapter was compared.'],
  parts: [
    { id: 'anatomy', title: 'Examine and image', refs: ['mcrae4-c15'], blocks: [
      quickFig('tr-pv-xr', 'Pelvic radiograph series: AP, inlet (60° caudal) and outlet (45° cephalad).', C('15.6', '332')),
      facts(
        ['The AP view shows the whole pelvis, L5, sacrum, coccyx and both proximal femora.', 'McRae ch. 15, radiographs.'],
        ['Inlet shows horizontal stability (symphysis, anterior and posterior displacement of the sacroiliac joints).', 'McRae ch. 15, radiographs.'],
        ['Outlet shows vertical stability (sacroiliac displacement and the sacral foramina).', 'McRae ch. 15, radiographs.'],
        ['In a low-energy injury an AP view alone is usually enough.', 'McRae ch. 15, radiographs.'],
        ['Urethral injury: blood at the meatus or perineal bruising; a high-riding prostate is hard to quantify.', 'McRae ch. 15, urethral injury.'],
        ['Bladder rupture below the peritoneum is catheter treated (16-Ch for 6 weeks); intraperitoneal rupture needs urgent repair.', 'McRae ch. 15, bladder wall injury.']
      ),
      link('/topic/trauma-pelvic-binder-guide', 'Pelvic binder: how to apply it'),
      link('/classifications/young-burgess', 'Young and Burgess classification')
    ] },
    { id: 'classify', title: 'Classification', refs: ['mcrae4-c15', 'koval-hof6'], blocks: [
      fig('tr-pv-apc', 'Anteroposterior compression: APC 1, 2 and 3 with the ligaments numbered.', C('15.7', '333')),
      fig('tr-pv-lc', 'Lateral compression: LC 1, 2 and 3.', C('15.8', '334')),
      fig('tr-pv-lc3x', 'Lateral compression type 3: windswept pelvis on X-ray.', C('15.9', '334')),
      fig('tr-pv-vs', 'Vertical shear: VS 1 (unilateral) and VS 2 (bilateral).', C('15.10', '334')),
      fig('tr-pv-vsx', 'Right-sided vertical shear injury (VS 1).', C('15.11', '334')),
      table('Young and Burgess', ['Type', 'What happens', 'Stability'], [
        ['APC 1', 'Symphysis under 2.5 cm, posterior ligaments intact', 'Stable'],
        ['APC 2', 'Symphysis over 2.5 cm; sacrotuberous, sacrospinous and anterior sacroiliac torn', 'Rotationally unstable, vertically stable'],
        ['APC 3', 'Posterior sacroiliac joint completely torn', 'Vertically unstable'],
        ['LC 1', 'Transverse pubic rami fracture, anterior sacral crush', 'Stable'],
        ['LC 2', 'Iliac blade (crescent) fracture', 'Variable'],
        ['LC 3', 'Contralateral sacroiliac opens (windswept)', 'Unstable'],
        ['VS 1 and 2', 'Sacrum loses attachment to the lower limb; unilateral or bilateral', 'Vertically unstable']
      ], C('15.7 to 15.11', '333 to 334')),
      fig('tr-pv-tilea', 'Tile A-type injuries: avulsions and iliac blade, ring intact.', C('15.12', '335')),
      fig('tr-pv-tilt', 'Tilt fracture (top) and butterfly or straddle fracture (bottom).', C('15.13 and 15.14', '335')),
      table('Tile', ['Type', 'Meaning', 'Matches'], [
        ['A', 'Ring intact: avulsions (ASIS, AIIS, ischial tuberosity), iliac blade, PSIS', 'Avulsion over 2 cm displaced: often fixed'],
        ['B', 'Horizontally unstable, vertically stable', 'B1 APC, B2 LC 1 or 2, B3 LC 3'],
        ['C', 'Horizontally and vertically unstable', 'C1 APC 3 or VS 1, C2 VS 2']
      ], C('15.12', '335')),
      fig('tr-pv-denis', 'Denis classification of sacral fractures with nerve root and myotome (zones I to III).', C('15.15', '336')),
      fig('tr-pv-hsacral', 'H-type sacral fracture: the pelvis separated from the spine.', C('15.16', '336')),
      facts(
        ['Denis I is lateral to the foramina, II through them, III medial; II and III risk nerve root injury.', 'McRae ch. 15, sacral fractures.'],
        ['An H or U-shaped sacral fracture (jumper fracture) is bilateral Denis II with a horizontal limb.', 'McRae ch. 15, sacral fractures.']
      )
    ] },
    { id: 'resus', title: 'Binder, packing, embolisation', refs: ['mcrae4-c15'], blocks: [
      fig('tr-pv-binderxr', 'An APC 2 fracture before (A) and after (B) a binder, placed a little high.', C('15.17', '337')),
      fig('tr-pv-sheet', 'Draw-sheet binder: wrap at the trochanters and clamp.', C('15.18', '337')),
      fig('tr-pv-binders', 'Commercial binder and a Ganz or C-clamp.', C('15.19', '337')),
      fig('tr-pv-vsbinder', 'Vertical shear: traction on the leg first, then the binder.', C('15.20', '338')),
      fig('tr-pv-algo', 'Pelvic trauma algorithm: responders, non-responders, packing or embolisation.', C('15.21', '339')),
      fig('tr-pv-pack', 'Pelvic packing: peritoneum retracted, packs placed behind the pelvis.', C('15.22', '340')),
      facts(
        ['A binder applied to an LC fracture has not been shown to cause visceral injury, so one protocol fits all ring fractures.', 'McRae ch. 15, immobilisation.'],
        ['Imaging follows the binder; application should not wait for radiographs.', 'McRae ch. 15, radiological features.'],
        ['Venous bleeding from the presacral plexus is best treated by retroperitoneal packing; arterial bleeding from the internal iliac branches by embolisation.', 'McRae ch. 15, inpatient referral.'],
        ['If another emergency operation (laparotomy or thoracotomy) is needed, packing may be preferred; otherwise local protocol decides.', 'McRae ch. 15, inpatient referral.']
      ),
      ifthen('Which one, and when', [['Responder, stable ring', 'Conservative management', 'McRae Fig. 15.21: X-ray out of the binder.'], ['Responder, unstable ring', 'Planned orthopaedic fixation', 'McRae Fig. 15.21.'], ['Non-responder, unstable ring, bleeding from pelvis, other surgery needed', 'Theatre for pelvic packing', 'McRae Fig. 15.21.'], ['Non-responder, active arterial bleed on CT, no other surgery needed', 'Interventional radiology for embolisation', 'McRae Fig. 15.21.'], ['Non-responder, stable ring', 'Look elsewhere: contrast imaging, laparotomy or thoracotomy', 'McRae Fig. 15.21.']])
    ] },
    { id: 'fix', title: 'Definitive treatment', refs: ['mcrae4-c15', 'koval-hof6'], blocks: [
      table('Pelvic fracture: surgical management (McRae Table 15.1)', ['Injury', 'Management'], [
        ['APC 1', 'Anterior stabilisation if symptomatic; otherwise non-operative'],
        ['APC 2', 'Anterior stabilisation, with or without posterior'],
        ['APC 3', 'Anterior and posterior stabilisation'],
        ['LC 1', 'Non-operative; mobilise, weight-bear as comfort allows; deformity or ongoing pain is an indication to stabilise'],
        ['LC 2', 'Iliac fixation (plate or screw), with or without anterior stabilisation'],
        ['LC 3', 'Anterior and posterior stabilisation'],
        ['VS', 'Anterior and posterior stabilisation']
      ], C('Table 15.1', '339')),
      fig('tr-pv-plate', 'Anterior ring plating of a symphyseal injury.', C('15.23', '340')),
      fig('tr-pv-screws', 'Posterior stabilisation with a sacroiliac screw: the safe corridor between L5, S1, the canal and the iliac vessels.', C('15.26', '341')),
      fig('tr-pv-posterior', 'Posterior ring stabilisation with plates or bars (A to D).', C('15.27', '341')),
      fig('tr-pv-spino', 'Spinopelvic fixation: lumbar pedicle screws and transiliac screws (A to D).', C('15.28', '342')),
      ifthen('Which one, and when', [['Soft tissue symphyseal injury', 'Plate it: heals slowly over 3 months', 'McRae ch. 15, anterior stabilisation.'], ['Bony anterior injury', 'External or internal fixation, both heal quickly', 'McRae ch. 15, anterior stabilisation.'], ['Unstable posterior injury that reduces with traction', 'Percutaneous sacroiliac screw, supine', 'McRae ch. 15, posterior stabilisation.'], ['Posterior injury that will not reduce closed', 'Open reduction: front via the ilioinguinal window, or prone for the sacrum', 'McRae ch. 15, posterior stabilisation.'], ['H-shaped sacral fracture or lumbosacral dislocation (spinopelvic dissociation)', 'Prone spinopelvic fixation, not a sacral screw', 'McRae ch. 15, spinopelvic dissociation.'], ['Avulsion fracture displaced over 2 cm', 'Open reduction and fixation is often done', 'McRae ch. 15, Tile A.']]),
      facts(
        ['An external fixator in the iliac crest needs three pins because the crest is weak; a supra-acetabular pin via the AIIS is stronger but harder.', 'McRae ch. 15, anterior ring stabilisation.'],
        ['The screw lies in a corridor between L5 root above, S1 root below, the canal behind and the iliac vessels in front; best stability when it crosses the midline.', 'McRae ch. 15, posterior ring stabilisation.'],
        ['Postoperatively: thromboprophylaxis, extended until fully weight-bearing; consider a caval filter if chemoprophylaxis is impossible.', 'McRae ch. 15, postoperative management.'],
        ['Most patients have long-term problems: urogenital dysfunction, back and pelvic pain, psychological disturbance.', 'McRae ch. 15, complications.']
      )
    ] },
    { id: 'rockwood', title: 'Cross-check: Rockwood and Green 10e', refs: ['rg10-ch50', 'koval-hof6'], blocks: [
      table('Rockwood and Green against this page', ['Point', 'Rockwood and Green 10e', 'This page (McRae)'], [
        ['Young-Burgess', 'APC I to III, LC I to III, vertical shear (VS) and combined mechanism (CM); the mechanism predicts the bleeding and the associated injuries', 'APC, LC, VS (and Tile on the page). Same, Rockwood adds CM'],
        ['Danger of each pattern', 'APC injuries have 2 to 3 times the mortality of LC; APC III shock 67%; unstable patients: ARDS 18.5%, sepsis 59%, death 37%; VS shock 63%, mortality 25%, head injury 56%; LC III 20% bowel injury, 40% lower limb fracture, 60% retroperitoneal haematoma; LC injuries head injury 50%', 'Not given as percentages'],
        ['APC I and II cut-off', 'Symphysis over 2.5 cm classically means the anterior sacroiliac ligaments are torn (APC II). A cadaver study found they failed at about 2.2 cm on average, and in some cases not until 4.5 cm, so the line is a guide, not a rule', 'APC 2 opens over 2.5 cm. Same, but it is a guide'],
        ['Inlet and outlet views', 'Beam caudal for inlet, cephalad for outlet; historically 45° each; a CT study gave "ideal" angles 25° for the inlet and 60° for the outlet; CT "ghost" images can replace them', 'Inlet 60° caudal, outlet 45° cephalad (McRae). Rockwood gives 25° and 60° the other way round'],
        ['Non-operative', 'Stable ring injuries, stable sacral injuries, frail patients; LC I and APC I; but a complete sacral fracture with bilateral rami displaced in 68% (15 of 22) and with a unilateral ramus in 33%; surgeons disagree on LC I management', 'LC 1 stable. Rockwood warns it can displace'],
        ['Stress examination', 'Examination under anaesthesia with stress views is used for LC injuries; agreement between 19 surgeons on its use was none', 'Not on this page'],
        ['Binder mask', 'A binder or sheet can make an LC injury look worse or hide an APC on a CT; take it off for the plan if safe', 'See binder page']
      ], RG10_CH(50, 'Pelvic Ring Injuries', 'Reza Firoozabadi')),
      warn('Not compared: Fixation techniques and weight-bearing after fixation (6 to 12 weeks on this page) were not compared line by line.')
    ] },
    { id: 'koval', title: 'Cross-check: Handbook of Fractures 6e', refs: ['koval-hof6', 'mcrae4-c15'], blocks: [
      table('Handbook of Fractures against McRae', ['Point', 'Handbook of Fractures', 'McRae'], [
        ['When to operate', 'Absolute: open fracture or visceral perforation; open book or vertical instability with haemodynamic instability. Relative: diastasis over 2.5 cm, leg-length difference over 1.5 cm, rotational deformity, sacral displacement over 1 cm, intractable pain', 'Surgery by Young and Burgess type (Table 15.1)'],
        ['Non-operative', 'Most LC 1 and APC 1; gap under 2.5 cm; stop weight-bearing if posterior displacement exceeds 1 cm on serial films', 'LC 1 and APC 1 treated conservatively; surgery if symptoms persist'],
        ['External fixation', 'Resuscitative; definitive only for anterior injuries, not for posterior instability', 'Frame via iliac crest (three pins) or supra-acetabular pin'],
        ['Mortality factors', 'Posterior disruption (APC 3, VS, LC 3), high ISS, head and abdominal injury, shock, large transfusion, perineal laceration, age', 'Lethal triad and SIRS in the multiply injured'],
        ['Skin', 'Morel-Lavallee lesion: colonised in up to one third, debride before surgery', 'Not covered']
      ], KOVAL_CH(25, 'Pelvic Ring Fractures'))
    ] }
  ]
});
