import { KOVAL_CH, MCRAE_FIG, RG10_CH } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, p, pack, quickFig, sequence, table, warn } from './kit';

const C = (fig: string, page: string) => MCRAE_FIG(22, 'Foot', fig, page);

export const traumaFootAssess = pack({
  id: 'trauma-foot-assess-guide', title: 'Painful Foot: Examine and X-ray', place: 'traumaFoot', updated: '2026-12-24',
  summary: 'Painful foot after injury: anatomy, three columns, mechanism, examination, foot series, Bohler and Gissane angles, Harris view, alignment lines',
  aliases: ['foot injury', 'foot x-ray', 'foot series', 'Bohler angle', 'Gissane angle', 'crucial angle', 'Harris view', 'Chopart', 'Lisfranc line', 'columns of the foot', 'os trigonum', 'os naviculare', 'plantar bruising', 'foot anatomy'],
  badges: ['Rockwood ch. 67', 'McRae ch. 22', 'Handbook ch. 39 to 41'],
  basis: 'McRae 4e ch. 22 (Foot) general principles and Handbook of Fractures 6e ch. 39 to 41. Cross-checked against Rockwood and Green 10e ch. 67 and the Handbook of Fractures 6e (see the cross-check sections)',
  tagline: 'Three films, three columns, and one sign not to miss: bruising on the sole means a structural injury.',
  stats: [
    ['20 degrees', 'Normal Bohler angle: Rockwood 25 to 40 degrees, Handbook 20 to 40, McRae more than 20', 'info', 'McRae ch. 22, radiographs of the calcaneus; Handbook ch. 39.'],
    ['105 degrees', 'Gissane angle: the Handbook gives 105 to 135 and Rockwood says it rises with collapse; McRae alone calls under 105 normal', 'warn', 'McRae ch. 22; Handbook ch. 39.'],
    ['3 views', 'Foot series: AP, oblique, lateral', 'info', 'McRae ch. 22, radiological assessment.'],
    ['10%', 'Of calcaneal fractures are bilateral (McRae); Handbook 5 to 10%', 'warn', 'McRae ch. 22; Handbook ch. 39.']
  ],
  look: [
    ['Mechanism: twisting, fall from height (axial) or crush. Look at the sole: bruising there means a structural injury such as calcaneus or Lisfranc.', 'McRae ch. 22, history and look.'],
    ['Palpate the ankle first, then hindfoot, midfoot and forefoot in turn.', 'McRae ch. 22, feel.'],
    'Mark the pulses with ink and test the three nerves'
  ],
  act: [
    ['Foot series: AP, oblique, lateral. Calcaneus: lateral plus Harris axial view.', 'McRae ch. 22, radiological assessment.'],
    ['Check the alignment lines of the midfoot on every film.', 'McRae ch. 22, markers.'],
    ['Add CT for any hindfoot or midfoot injury that is displaced or unclear.', 'McRae ch. 22; Handbook ch. 39 to 41.']
  ],
  flags: [
    ['A fall from a height can break the heel and the spine: look above.', 'McRae ch. 22, axial compression injury.'],
    ['Handbook: 20% of Lisfranc injuries are missed at first.', 'Handbook ch. 41.']
  ],
  numbers: ['Bohler 25 to 40 (Rockwood), over 20 (McRae)', 'Gissane: Handbook 105 to 135, McRae under 105 (outlier)', 'Foot series: AP, oblique, lateral'],
  key: [
    ['A change in the length of one column disturbs the others: the foot is a stable arch.', 'McRae ch. 22, columns of the foot.'],
    ['The weight-bearing triangle is the calcaneus and the heads of the first and fifth metatarsals.', 'McRae ch. 22, columns.'],
    ['An os trigonum, os naviculare, os peroneum and os vesalianum have smooth rounded cortex; they are not fractures.', 'McRae ch. 22; Handbook ch. 40.']
  ],
  glance: [
    cards('Three mechanisms', ['Twist', 'Ankle, fifth metatarsal base, nutcracker, Lisfranc', 'Inversion is common', 'info'], ['Axial', 'Calcaneus, talus', 'Look at the spine too', 'warn'], ['Crush', 'Toes, or midfoot with compartment syndrome', 'High-energy: danger', 'op']),
    cards('Columns', ['Medial', 'Talus, navicular, three cuneiforms, medial three rays', 'Keystone: navicular', 'info'], ['Lateral', 'Calcaneus, cuboid, fourth and fifth rays', 'Cuboid links Chopart and Lisfranc', 'info']),
    sequence('Painful foot', 'Mechanism and sole bruising', 'Palpate: ankle then foot', 'Pulses and nerves', 'Foot series (and calcaneus views)', 'CT if unclear'),
    dodont(['Look at the sole', 'Check the midfoot lines', 'Mark the pulses'], ['Call plantar bruising a sprain', 'Treat a flake at the second metatarsal base as nothing', 'Forget the spine after a fall'])
  ],
  mistakes: [
    ['Missing an anterior process fracture of the calcaneus', 'It looks like an ankle sprain.', 'Read the whole calcaneus outline on the lateral film (McRae ch. 22).'],
    ['Calling a midfoot injury a sprain', 'A Lisfranc injury is easy to miss.', 'Check the alignment lines and bruising on the sole (McRae ch. 22; Handbook ch. 41).'],
    ['Taking an os trigonum or os naviculare for a fracture', 'These have smooth, rounded, corticated edges.', 'Compare edges and sides before treating (McRae ch. 22).']
  ],
  from: 'McRae 4e ch. 22; Handbook of Fractures 6e ch. 39 to 41.',
  refs: ['rg10-ch67', 'rg10-ch68', 'koval-hof6', 'mcrae4-c22'],
  verify: ['ATLS is not among our sources.', 'McRae ch. 22 and Handbook of Fractures 6e ch. 39 to 41 were used. The Gissane angle normal is under 105 degrees in McRae and 105 to 135 in the Handbook; both are shown. McRae gives Bohler as over 20 degrees, the Handbook as 20 to 40.', 'Rockwood and Green 10e ch. 67 was read for the key facts in the Rockwood section; where it differs from McRae both numbers are shown. Not every sentence of the chapter was compared.'],
  parts: [
    { id: 'anatomy', title: 'Anatomy: bones and columns', refs: ['mcrae4-c22'], blocks: [
      quickFig('tr-ft-columns', 'Columns of the foot: medial and lateral; the weight-bearing triangle sits on the heel and the first and fifth metatarsal heads.', C('22.6', '529')),
      fig('tr-ft-talus', 'Talus: head, neck, body, lateral and posterior processes, groove for flexor hallucis longus.', C('22.3', '528')),
      fig('tr-ft-blood', 'Blood supply of the talus: artery of the tarsal canal, dorsalis pedis and peroneal branches, posterior tibial.', C('22.4', '528')),
      fig('tr-ft-calc', 'Calcaneus and subtalar facets: anterior, middle (sustentaculum) and posterior.', C('22.5', '528')),
      facts(
        ['The subtalar joint has a large posterior facet, a medial facet on the sustentaculum and a smaller anterior facet; the tarsal canal carries the artery of the tarsal canal.', 'McRae ch. 22, anatomy.'],
        ['The navicular is the keystone of the medial arch; the cuboid links Chopart and Lisfranc joints on the outer side.', 'McRae ch. 22, anatomy.']
      )
    ] },
    { id: 'xray', title: 'X-ray: foot series and lines', refs: ['mcrae4-c22', 'koval-hof6'], blocks: [
      fig('tr-ft-series', 'Foot series: AP, oblique and lateral, with the beam and foot position.', C('22.7', '531')),
      fig('tr-ft-markers', 'Alignment lines: first metatarsal with medial cuneiform and second with middle cuneiform (AP), third and fourth on the oblique.', C('22.8', '532')),
      fig('tr-ft-bohler', 'Bohler angle: the normal is more than 20 degrees (20 to 40).', C('22.9', '532')),
      fig('tr-ft-gissane', 'Crucial angle of Gissane.', C('22.10', '532')),
      fig('tr-ft-harris', 'Harris axial view of the heel.', C('22.11', '533')),
      table('Alignment lines of the midfoot', ['View', 'McRae', 'Handbook'], [
        ['AP', 'Lateral edge of metatarsal 1 with lateral edge of medial cuneiform; medial edge of metatarsal 2 with medial edge of middle cuneiform', 'Medial edge of metatarsal 2 collinear with middle cuneiform'],
        ['Oblique', 'Medial edges of metatarsals 3 and 4 with the lateral cuneiform and cuboid', 'Medial edge of metatarsal 4 collinear with cuboid'],
        ['Lateral', 'Dorsal or plantar displacement of the metatarsal bases', 'Dorsal displacement of the metatarsal bases means ligament injury']
      ], C('22.8 and text', '530 to 532') + ' ' + KOVAL_CH(41, 'Fractures of the Midfoot and Forefoot')),
      facts(
        ['Calcaneus: lateral view and Harris axial view (foot dorsiflexed, beam cephalad). Look at the anterior process, where fractures are missed most.', 'McRae ch. 22.'],
        ['Handbook: add AP foot and ankle series; Broden views are now replaced by CT; CT in axial, 30 degree semicoronal and sagittal planes with 3 to 5 mm slices.', 'Handbook ch. 39.']
      ),
      link('/topic/trauma-calcaneus-guide', 'Calcaneus fracture'),
      link('/topic/trauma-midfoot-lisfranc-guide', 'Midfoot and Lisfranc')
    ] },
    { id: 'rockwood', title: 'Cross-check: Rockwood and Green 10e', refs: ['rg10-ch67', 'rg10-ch68', 'koval-hof6'], blocks: [
      table('Rockwood and Green against this page', ['Point', 'Rockwood and Green 10e', 'This page (McRae)'], [
        ['Bohler angle', 'Normal 25° to 40° and similar to the other side; falls with depression of the posterior facet', 'Over 20° (Handbook 20° to 40°). Rockwood gives 25° to 40°'],
        ['Gissane angle', 'The critical angle of Gissane increases when the posterior facet is depressed (normal range not given in the text searched)', 'McRae under 105°, Handbook 105° to 135°. Rockwood gives no range'],
        ['Bilateral calcaneus fractures', '3% to 7.9% bilateral, up to 10% open; up to 50% have other injuries', 'About 10% bilateral (McRae); 5% to 10% (Handbook). Rockwood is lower'],
        ['Midfoot injuries missed', 'Up to 30% of midfoot injuries are missed or treated late', '20% (Handbook). Rockwood is higher'],
        ['Lisfranc alignment', 'Weight-bearing X-ray and CT; stable if under 2 mm', 'Alignment lines on the page. Same']
      ], RG10_CH(67, 'Calcaneus Fractures (and ch. 68, Midfoot and Forefoot)', 'Roy W. Sanders and Christopher D. Flanagan')),
      warn('Not compared: Gissane range stays unresolved: McRae and the Handbook disagree and Rockwood gives no range.')
    ] },
    { id: 'koval', title: 'Cross-check: Handbook of Fractures 6e', refs: ['koval-hof6', 'mcrae4-c22'], blocks: [
      table('Handbook of Fractures against McRae', ['Point', 'Handbook of Fractures', 'McRae'], [
        ['Bohler angle', '20 to 40 degrees', 'Over 20 degrees'],
        ['Gissane angle', '105 to 135 degrees; increase means collapse', 'Under 105 degrees normal'],
        ['Bilateral calcaneus', '5% to 10%', '10%'],
        ['Midfoot fractures', 'Cuboid 50%, navicular 44%, cuneiform 6%', 'Not quantified']
      ], KOVAL_CH(39, 'Calcaneus Fractures'))
    ] }
  ]
});

export const traumaTalus = pack({
  id: 'trauma-talus-guide', title: 'Talus Fracture and Dislocation: Hawkins', place: 'traumaFoot', updated: '2026-12-24',
  summary: 'Talus: lateral and posterior process, body, dome, neck (Hawkins 1 to 4), reduction, screws and plates, Hawkins sign, avascular necrosis, subtalar and total talar dislocation',
  aliases: ['talus', 'talar neck', 'Hawkins', 'aviators astragalus', 'avascular necrosis talus', 'talar body', 'talar dome', 'lateral process snowboarder', 'posterior process', 'subtalar dislocation', 'peritalar', 'extruded talus', 'Hawkins sign', 'Canale view'],
  badges: ['Rockwood ch. 66', 'McRae ch. 22', 'Handbook ch. 40'],
  basis: 'McRae 4e ch. 22 (Talar fractures, subtalar and talar dislocation) and Handbook of Fractures 6e ch. 40. Cross-checked against Rockwood and Green 10e ch. 66 and the Handbook of Fractures 6e (see the cross-check sections)',
  tagline: 'Hawkins 3 or 4 is a skin emergency: reduce it now. Everything else: scan, fix the neck anatomically, and watch for avascular necrosis.',
  stats: [
    ['0 to 15%', 'Avascular necrosis in Hawkins 1; 15 to 50% in type 2; 50 to 100% in type 3; up to 100% in type 4', 'warn', 'McRae ch. 22, complications.'],
    ['6 to 8 weeks', 'Hawkins sign: subchondral osteopaenia of the talar dome means blood supply is back', 'op', 'McRae ch. 22; Handbook ch. 40.'],
    ['40% to 90%', 'Post-traumatic arthritis after talar fractures (Handbook)', 'warn', 'Handbook ch. 40.'],
    ['6 weeks', 'Orthosis, non-weight-bearing for an undisplaced neck or body fracture', 'info', 'McRae ch. 22, non-operative.']
  ],
  look: [
    ['Fall from height or road crash with the foot forced up. A displaced talus tents the skin and may be open.', 'McRae ch. 22, talar fractures.'],
    ['Check the skin over the medial malleolus and the foot circulation.', 'McRae ch. 22, clinical features.'],
    'The talus blood supply is fragile: a neck fracture can kill the body'
  ],
  act: [
    ['AP and lateral ankle, foot series. CT for nearly all: after reduction if displaced.', 'McRae ch. 22, radiological features.'],
    ['Hawkins 3 or 4: urgent closed reduction (sedation), then backslab and CT.', 'McRae ch. 22, closed reduction.'],
    ['Refer all neck and body fractures, open fractures and displaced process fractures.', 'McRae ch. 22, inpatient referral.']
  ],
  flags: [
    ['Hawkins 2: do not try to manipulate it in the ED; it needs open reduction.', 'McRae ch. 22, Hawkins 2.'],
    ['Lateral process fractures from snowboarding look like a bad ankle sprain.', 'McRae ch. 22; Handbook ch. 40.']
  ],
  numbers: ['AVN: type 1 0 to 15%, type 2 15 to 50%, type 3 50 to 100%', 'Lateral process: under 2 mm cast 6 weeks (Handbook)', 'Hawkins sign at 6 to 8 weeks'],
  key: [
    ['The risk of avascular necrosis rises with Hawkins grade.', 'McRae ch. 22, avascular necrosis.'],
    ['AP and PA screws both risk shortening a comminuted neck; mini-fragment plates keep length.', 'McRae ch. 22, fixation.'],
    ['Combined anteromedial and anterolateral incisions risk the arteries of the tarsal sinus and canal, but allow full correction.', 'McRae ch. 22, open reduction.']
  ],
  glance: [
    cards('Hawkins', ['1', 'Undisplaced', 'AVN 0 to 15%', 'info'], ['2', 'Subtalar subluxed', 'AVN 15 to 50%', 'warn'], ['3', 'Subtalar and ankle dislocated', 'AVN 50 to 100%; skin emergency', 'op'], ['4', 'Plus talonavicular dislocated', 'AVN up to 100%', 'op']),
    sequence('Talar neck', 'X-ray, skin check', 'Hawkins 3 or 4: reduce urgently', 'CT', 'Fix: screws or mini-plates', 'Non-weight-bearing, watch for Hawkins sign'),
    dodont(['Reduce a type 3 or 4 at once', 'Get a CT', 'Follow up for AVN'], ['Manipulate a type 2 in the ED', 'Leave a tented skin', 'Weight-bear early after fixation'])
  ],
  mistakes: [
    ['Treating a lateral process fracture as an ankle sprain', 'It is missed on plain films.', 'Get a CT if the ankle stays painful after an eversion injury (McRae ch. 22; Handbook ch. 40).'],
    ['Delaying reduction of a dislocated talar body', 'The medial skin necroses within hours.', 'Reduce in the ED or theatre (McRae ch. 22).'],
    ['Allowing weight-bearing before union', 'It increases collapse if the body is avascular.', 'Non-weight-bearing until union; check for Hawkins sign (McRae ch. 22).']
  ],
  from: 'McRae 4e ch. 22; Handbook of Fractures 6e ch. 40.',
  refs: ['rg10-ch66', 'koval-hof6', 'mcrae4-c22'],
  verify: ['ATLS is not among our sources.', 'McRae ch. 22 and Handbook of Fractures 6e ch. 40 were used. They disagree on closed reduction of Hawkins 2 (McRae: not in the ED; Handbook: immediate closed reduction for types 2 to 4) and give different AVN rates (McRae type 1 0 to 15%; Handbook 0 to 50%). Both are shown.', 'Rockwood and Green 10e ch. 66 was read for the key facts in the Rockwood section; where it differs from McRae both numbers are shown. Not every sentence of the chapter was compared.'],
  parts: [
    { id: 'classify', title: 'Classify', refs: ['mcrae4-c22', 'koval-hof6'], blocks: [
      quickFig('tr-ft-hawkins', 'Hawkins classification of talar neck fractures with the avascular necrosis risk of each type.', C('22.14', '534')),
      fig('tr-ft-latproc', 'Lateral process fracture.', C('22.12', '533')),
      fig('tr-ft-talbody', 'Talar body fracture.', C('22.13', '533')),
      fig('tr-ft-hawk2', 'Hawkins type 2: subtalar joint subluxed, the head still on the navicular.', C('22.15', '534')),
      fig('tr-ft-hawk3', 'Hawkins type 3: the body is extruded behind the medial malleolus.', C('22.16', '534')),
      table('Talar fractures', ['Site', 'What it is', 'Note'], [
        ['Lateral process', 'Ankle eversion injury, snowboarding', 'Often missed; CT'],
        ['Posterior process', 'Rare; not an os trigonum', 'Smooth cortex means os'],
        ['Body', 'Split fractures of the ankle joint', 'Usually operative'],
        ['Dome', 'Osteochondral impaction', 'Inversion or eversion injury'],
        ['Neck', 'Hawkins 1 to 4', 'Retrograde blood supply endangered']
      ], C('Text', '533 to 534')),
      link('/classifications/hawkins', 'Hawkins classification'),
      facts(
        ['Type 4 was added by Canale and Kelly: type 3 plus a dislocated talonavicular joint.', 'McRae ch. 22; Handbook ch. 40.'],
        ['Handbook: Canale view shows the neck best; neck is angled medially 15 to 25 degrees and is the most vulnerable part.', 'Handbook ch. 40.']
      )
    ] },
    { id: 'reduce', title: 'Reduce and refer', refs: ['mcrae4-c22'], blocks: [
      fig('tr-ft-talred', 'Reducing a Hawkins 3 or 4: knee at 90 degrees, dorsiflex, evert and distract, then push the talus forward and laterally.', C('22.17', '536')),
      facts(
        ['Reduction is under sedation and analgesia in the ED, or in theatre under general anaesthesia; a Denholm pin through the calcaneus gives more traction.', 'McRae ch. 22, closed reduction.'],
        ['Below-knee backslab, then CT to check the reduction and look for loose bodies.', 'McRae ch. 22.']
      ),
      link('/topic/trauma-reduction-guide', 'Reduction principles'),
      link('/topic/trauma-slab-lower-guide', 'Lower-limb slabs')
    ] },
    { id: 'choose', title: 'Which one, and when', refs: ['mcrae4-c22', 'koval-hof6'], blocks: [
      ifthen('Treatment', [
        ['Hawkins 1, undisplaced body or dome fracture', 'Orthosis, non-weight-bearing 6 weeks (Handbook: boot or cast 8 to 12 weeks, non-weight-bearing 6 weeks)', 'McRae ch. 22; Handbook ch. 40.'],
        ['Hawkins 2', 'McRae: open reduction and fixation, do not manipulate in the ED. Handbook: try immediate closed reduction first, ORIF if open or irreducible', 'McRae ch. 22; Handbook ch. 40.'],
        ['Hawkins 3 or 4', 'Urgent closed reduction, then fixation; skin is at risk', 'McRae ch. 22; Handbook ch. 40.'],
        ['Anatomical reduction confirmed on CT after closed reduction', 'Splint, fixation may be delayed (Handbook)', 'Handbook ch. 40.'],
        ['Undisplaced lateral or posterior process', 'Cast or orthosis, weight-bearing in McRae until about 6 weeks; Handbook: cast 6 weeks non-weight-bearing 4 weeks', 'McRae ch. 22; Handbook ch. 40.'],
        ['Displaced lateral process (over 2 mm)', 'Open reduction and screws or wires; excise small comminuted pieces', 'McRae ch. 22; Handbook ch. 40.'],
        ['Talar dome fragment, large and displaced', 'Open reduction with mini-fragment screws; excise if small', 'McRae ch. 22.']
      ]),
      table('Fixation of a neck fracture', ['Method', 'Good for', 'Risk'], [
        ['Anterior to posterior screws', 'Anatomical reduction through one anteromedial incision', 'Screw heads must be recessed in the talar head'],
        ['Posterior to anterior screws', 'Stronger; percutaneous lateral to the Achilles', 'Shortening in comminution'],
        ['Mini-fragment plates', 'Comminuted neck; keeps length', 'More exposure']
      ], C('22.18 and text', '536 to 537')),
      fig('tr-ft-neckfix', 'Talar neck fixation: anterior to posterior screws (A), posterior to anterior screws (B), mini-fragment plate (C).', C('22.18', '537')),
      fig('tr-ft-hawksign', 'Hawkins sign: immediately after fixation (A) and 8 weeks later (B), when the dome has become osteopaenic.', C('22.19', '537')),
      facts(
        ['Anteromedial incision: just medial to tibialis anterior. Anterolateral: just lateral to the extensor tendons. A medial malleolar osteotomy can help for the body.', 'McRae ch. 22, open reduction.'],
        ['Handbook: titanium screws allow MRI to look for osteonecrosis; open talar fractures have infection rates of 35% to 40%.', 'Handbook ch. 40.']
      ),
      link('/topic/trauma-open-fracture-guide', 'Open fracture')
    ] },
    { id: 'disloc', title: 'Subtalar and total talar dislocation', refs: ['mcrae4-c22', 'koval-hof6'], blocks: [
      fig('tr-ft-subtalar', 'Subtalar dislocation: the ankle is enlocated; the calcaneus lies medial to the talus.', C('22.20', '539')),
      fig('tr-ft-taldisl', 'Reduction of a dislocated talus: foot position and manoeuvre.', C('22.21', '540')),
      facts(
        ['Subtalar dislocation: the calcaneus goes medial in most cases; it is often misread as an ankle fracture-dislocation. Reduce urgently: knee 90 degrees, plantar-flex, exaggerate the deformity, then gentle pressure.', 'McRae ch. 22, subtalar dislocation.'],
        ['CT after reduction excludes loose bodies; failure to reduce means exploration. The reduced joint is usually stable.', 'McRae ch. 22.'],
        ['Handbook: up to 85% are medial; lateral dislocations have worse results; the talar head or tendons can block reduction.', 'Handbook ch. 40.'],
        ['Total talus dislocation is usually open and a surgical emergency.', 'McRae ch. 22; Handbook ch. 40.']
      )
    ] },
    { id: 'after', title: 'Complications', refs: ['mcrae4-c22', 'koval-hof6'], blocks: [
      table('Avascular necrosis by Hawkins type', ['Type', 'McRae', 'Handbook'], [
        ['1', '0 to 15%', '0 to 50%'],
        ['2', '15 to 50%', '20 to 50%'],
        ['3', '50 to 100%', '50 to 100%'],
        ['4', 'Up to 100%', 'Up to 100%']
      ], C('Complications', '538') + ' ' + KOVAL_CH(40, 'Talus Fractures')),
      facts(
        ['Other: wound breakdown, foot compartment syndrome, post-traumatic arthritis, delayed union, and varus malunion with loss of medial column length.', 'McRae ch. 22, complications.'],
        ['Handbook: delayed union over 6 months in up to 15%; arthritis in the subtalar joint 50%, ankle 30%, both 25%.', 'Handbook ch. 40.']
      )
    ] },
    { id: 'rg-steps', title: 'The operation, step by step (Rockwood)', refs: ['rg10-ch66'], blocks: [
      p('ORIF of Talar Neck Fractures. Key surgical steps from Rockwood and Green 10e, ch. 66.'),
      how([ 'Exposure of the lateral talar neck and subtalar joint' ],[ 'Exposure of the medial neck' ],[ 'Reduction and temporary fixation is performed using K-wires and/or clamps' ],[ 'A lateral plate is contoured to the talus and affixed with screws' ],[ 'Medial fixation is performed with positional medial column screws. In rare instances, a medial talar neck plate may be applied' ],[ 'Assessment of medial column stability' ],[ 'Surgical repair of lateral and medial ligamentous structures. May consider percutaneous temporary transarticular K-wire fixation to stabilize and hold joints reduced' ],[ 'Meticulous soft tissue closure and splinting' ]),
      p('Open Reduction Internal Fixation of Talar Body Fractures. Key surgical steps from Rockwood and Green 10e, ch. 66.'),
      how([ 'Medial surgical exposure with an anteromedial ankle capsulotomy to visualize and mobilize the fracture' ],[ 'If there is poor visualization of the fracture medially, a medial malleolar osteotomy can be performed' ],[ 'Lateral surgical exposure is performed with an anterolateral capsulotomy to visualize the intra-articular fracture and allow for reduction' ],[ 'Temporary reduction of talar body fragment held with K-wires and clamp(s)' ],[ 'Lag screw fixation of the fragment(s) or bioabsorbable pins for fragments not amenable to screw fixation' ],[ 'If performed, the medial malleolar osteotomy is then repaired' ],[ 'The ankle should then be stressed under fluoroscopy and any ligamentous instability should be addressed' ],[ 'Meticulous soft tissue closure and splinting in neutral dorsiflexion' ]),
      p('Open Reduction Internal Fixation of Talar Head Fractures. Key surgical steps from Rockwood and Green 10e, ch. 66.'),
      how([ 'Medial surgical exposure to visualize and mobilize the fracture' ],[ 'Lateral exposure to visualize the intra-articular fracture and allow for reduction' ],[ 'Temporary reduction performed with K-wires and clamp(s)' ],[ 'Lag screw fixation of the fragment' ],[ 'The talonavicular joint is then stressed to assess congruity and stability of the medial column' ],[ 'If the medial column is unstable or for extensive comminution, consideration can be given to applying a medial column spanning plate' ],[ 'Meticulous soft tissue closure and splinting' ]),
      p('Open Reduction Internal Fixation of Posterior Talar Process Fractures. Key surgical steps from Rockwood and Green 10e, ch. 66.'),
      how([ 'Posteromedial or posterolateral incisions using prone positioning' ],[ 'The fracture is exposed and mobilized' ],[ 'Temporary reduction is performed with K-wires' ],[ 'Lag screw fixation alone is performed. The implants must not limit ankle/subtalar motion. FHL must move freely' ],[ 'Meticulous soft tissue closure is performed' ]),
      p('Open Reduction Internal Fixation of Lateral Talar Process Fractures. Key surgical steps from Rockwood and Green 10e, ch. 66.'),
      how([ 'Sinus tarsi approach' ],[ 'The fracture is debrided and mobilized' ],[ 'Depending on fracture characteristics, this can be treated with ORIF with mini-fragment screws or a mini-fragment plate depending on comminution' ],[ 'The lateral ankle capsule and ATFL should be repaired' ])
    ] },
    { id: 'rockwood', title: 'Cross-check: Rockwood and Green 10e', refs: ['rg10-ch66', 'koval-hof6'], blocks: [
      table('Rockwood and Green against this page', ['Point', 'Rockwood and Green 10e', 'This page (McRae)'], [
        ['Hawkins and AVN', 'Hawkins I: AVN up to 13%; II: 42% (Hawkins) and 50% (Canale), 0% to 20% with modern fixation, IIa none and IIb 25%; III: 51% to 75% (27% in one modern ORIF series). Vallier subdivided Hawkins II into IIA and IIB', 'Type 1 0% to 15%, type 2 15% to 50%, type 3 50% to 100%. Same ranges, Rockwood gives the modern fixation figures'],
        ['Hawkins I treatment', 'Only Hawkins I can be treated without surgery; non-weight-bearing cast 6 weeks then progressive weight bearing from 10 to 12 weeks; any displacement or subluxation makes it Hawkins II and operative', 'Orthosis, non-weight-bearing 6 weeks (Handbook: boot or cast 8 to 12 weeks)'],
        ['Displaced neck, Hawkins II to IV', 'Displaced talar neck fractures are operative fractures; reduce urgently; dislocated body (IIB, III) needs emergency reduction, then fixation when the skin allows', 'Hawkins 3 or 4: urgent closed reduction. Hawkins 2: do not manipulate in the ED. Rockwood also reduces IIB urgently'],
        ['Hawkins sign and MRI', 'Hawkins sign on X-ray appears at 6 to 8 weeks; MRI can show osteonecrosis from the second week', 'Hawkins sign at 6 to 8 weeks. Same; MRI is an earlier option'],
        ['Lateral process', 'Treated by size, displacement and comminution; posterior and lateral tuberosity fractures: non-weight-bearing 6 weeks then protected weight bearing', 'Under 2 mm cast 6 weeks (Handbook). Same direction']
      ], RG10_CH(66, 'Fractures and Dislocations of the Talus', 'David W. Sanders and Clayton I. Inculet')),
      warn('Not compared: Reduction technique and screw placement were not compared.')
    ] }
  ]
});

export const traumaCalcaneus = pack({
  id: 'trauma-calcaneus-guide', title: 'Calcaneus Fracture: Sanders, Cast or Fix', place: 'traumaFoot', updated: '2026-12-24',
  summary: 'Calcaneus: Essex-Lopresti, Sanders, Palmer lines, Bohler and Gissane, CT, urgent tongue-type, extended lateral and sinus tarsi approach, fusion, rehabilitation, complications',
  aliases: ['calcaneus', 'calcaneal fracture', 'os calcis', 'heel fracture', 'Sanders', 'Essex-Lopresti', 'tongue type', 'joint depression', 'Bohler angle', 'extended lateral approach', 'sinus tarsi approach', 'sural nerve', 'constant fragment', 'subtalar fusion', 'anterior process calcaneus', 'sustentaculum fracture', 'heel widening'],
  badges: ['Rockwood ch. 67', 'McRae ch. 22', 'Handbook ch. 39'],
  basis: 'McRae 4e ch. 22 (Calcaneal fractures) and Handbook of Fractures 6e ch. 39. Cross-checked against Rockwood and Green 10e ch. 67 and the Handbook of Fractures 6e (see the cross-check sections)',
  tagline: 'A fall breaks the heel. CT and Sanders decide the plan; the skin decides the day; tongue-type fractures that tent the skin cannot wait.',
  stats: [
    ['5 to 14 days', 'Wait for skin wrinkles before surgery (Handbook: within 3 weeks)', 'op', 'McRae ch. 22; Handbook ch. 39.'],
    ['6 to 10 weeks', 'Non-weight-bearing in a boot for non-operative fractures (Handbook: 10 to 12)', 'info', 'McRae ch. 22; Handbook ch. 39.'],
    ['5.5 times', 'More likely to need a subtalar fusion after non-operative care in the Canadian trial (Handbook)', 'warn', 'Handbook ch. 39, COTS trial.'],
    ['Up to 10%', 'Calcaneus fractures with foot compartment syndrome (Handbook)', 'warn', 'Handbook ch. 39.']
  ],
  look: [
    ['Fall from height in a man of working age. Bruising on the sole is almost diagnostic; open wounds are usually medial.', 'McRae ch. 22, clinical features.'],
    ['Look for other injuries: tibia, femur, hip and spine. About 10% are bilateral (McRae).', 'McRae ch. 22.'],
    'Ask about diabetes, neuropathy and smoking: they change the plan'
  ],
  act: [
    ['Lateral calcaneus, Harris view, CT. Measure Bohler and Gissane angles.', 'McRae ch. 22, radiological features.'],
    ['No closed reduction: below-knee backslab, elevate.', 'McRae ch. 22.'],
    ['Refer all displaced fractures. Undisplaced: non-weight-bearing boot and fracture clinic.', 'McRae ch. 22.']
  ],
  flags: [
    ['Tongue-type and tuberosity avulsion fractures press on the heel skin: operate urgently if the skin blanches.', 'McRae ch. 22, urgent operative management.'],
    ['Pain out of proportion in the foot may be a compartment syndrome.', 'McRae ch. 22; Handbook ch. 39.']
  ],
  numbers: ['Sanders I to IV by pieces of the posterior facet', 'Bohler 25 to 40 (Rockwood) or over 20 (McRae), Gissane 105 to 135 (Handbook) or under 105 (McRae)', 'Surgery after skin wrinkles: 5 to 14 days (McRae)'],
  key: [
    ['The anteromedial constant fragment stays attached to the talus; the posterolateral piece shortens and widens.', 'McRae ch. 22, Palmer primary fracture line.'],
    ['The extended lateral incision runs along the junction between plantar and lateral heel skin to protect the flap.', 'McRae ch. 22, angiosome.'],
    ['Primary fusion is for a comminuted posterior facet when reconstruction is not feasible.', 'McRae ch. 22; Handbook ch. 39.']
  ],
  glance: [
    cards('Sanders (on CT)', ['I', 'All undisplaced', 'Non-operative', 'info'], ['II', 'Two pieces: A, B or C', 'Fix if displaced', 'warn'], ['III', 'Three pieces: AB, AC, BC', 'Centre piece depressed', 'op'], ['IV', 'Comminuted', 'Consider primary fusion', 'op']),
    sequence('Calcaneus', 'Skin check, lateral and Harris films', 'Backslab, elevate', 'CT and Sanders', 'Wait for wrinkles (5 to 14 days)', 'Reduce and fix, early motion'),
    dodont(['Treat tongue-type skin pressure as urgent', 'Get a CT', 'Warn smokers and diabetics about wound risk'], ['Operate through swollen skin', 'Cut across angiosomes', 'Weight-bear early after fixation'])
  ],
  mistakes: [
    ['Operating on a swollen heel', 'The lateral flap dies and the wound opens.', 'Wait until the skin wrinkles (McRae ch. 22; Handbook ch. 39).'],
    ['Missing an anterior process fracture', 'It looks like an ankle sprain.', 'Read the whole calcaneus on a lateral film (McRae ch. 22).'],
    ['Forgetting urgency for a tongue-type fracture', 'Heel skin necrosis is very hard to reconstruct.', 'Operate urgently, percutaneously (McRae ch. 22).']
  ],
  from: 'McRae 4e ch. 22; Handbook of Fractures 6e ch. 39.',
  refs: ['rg10-ch67', 'koval-hof6', 'mcrae4-c22'],
  verify: ['ATLS is not among our sources.', 'McRae ch. 22 and Handbook of Fractures 6e ch. 39 were used. They differ on surgical timing (5 to 14 days against within 3 weeks), non-weight-bearing time (6 to 10 weeks against 10 to 12), and the Gissane angle. Both are shown.', 'Rockwood and Green 10e ch. 67 was read for the key facts in the Rockwood section; where it differs from McRae both numbers are shown. Not every sentence of the chapter was compared.'],
  parts: [
    { id: 'classify', title: 'Classify', refs: ['mcrae4-c22', 'koval-hof6'], blocks: [
      quickFig('tr-ft-sanders', 'Sanders classification of calcaneal fractures (types I to IV, lines A, B, C).', C('22.24', '543')),
      fig('tr-ft-palmer', 'Primary fracture line of Palmer: the talus splits the calcaneus into anteromedial (constant) and posterolateral fragments.', C('22.22', '541')),
      fig('tr-ft-secondary', 'Secondary fracture lines: tongue type and joint depression.', C('22.23', '542')),
      fig('tr-ft-sanderst3', 'Sanders type III fracture on CT.', C('22.25', '544')),
      fig('tr-ft-displace', 'Intra-articular displacement: incongruity (a), loss of height and length (b), width (c), varus (d), subfibular impingement (e).', C('22.26', '544')),
      fig('tr-ft-axial', 'Axial load injuries: a fall can also break the talus, pilon, tibia, femur, hip, pelvis and spine.', C('22.27', '544')),
      fig('tr-ft-dbldens', 'Double density sign: a joint depression fracture.', C('22.28', '545')),
      fig('tr-ft-calcxr', 'Calcaneal fracture: abnormal Bohler and Gissane angles (A), Harris view (B), after fixation (C).', C('22.29', '545')),
      link('/classifications/sanders', 'Sanders classification'),
      facts(
        ['Extra-articular: anterior process (looks like an ankle sprain), tuberosity, Achilles avulsion, sustentaculum (looks like a medial sprain).', 'McRae ch. 22, Essex-Lopresti.'],
        ['Handbook: extra-articular 25% to 30%; displaced intra-articular fractures 60% to 75%; about 10% open.', 'Handbook ch. 39.']
      ),
      link('/topic/trauma-foot-assess-guide', 'Foot X-ray and angles')
    ] },
    { id: 'choose', title: 'Which one, and when', refs: ['mcrae4-c22', 'koval-hof6'], blocks: [
      ifthen('Treatment', [
        ['Extra-articular fracture or undisplaced intra-articular (Sanders I)', 'Boot, crutches, non-weight-bearing until union (6 to 10 weeks McRae; 10 to 12 weeks Handbook)', 'McRae ch. 22; Handbook ch. 39.'],
        ['Tuberosity avulsion or tongue-type with skin pressure or blanching', 'Urgent surgery, percutaneous cannulated screws', 'McRae ch. 22.'],
        ['Displaced intra-articular fracture in a young, healthy non-smoker', 'Reduce and fix; wait 5 to 14 days (Handbook: within 3 weeks)', 'McRae ch. 22; Handbook ch. 39.'],
        ['Diabetes with vasculopathy, severe peripheral vascular disease, insulin-dependent diabetes, smoker', 'Non-operative care favoured', 'McRae ch. 22; Handbook ch. 39.'],
        ['Extensive posterior facet comminution (Sanders IV)', 'Restore height and width, primary subtalar fusion', 'McRae ch. 22; Handbook ch. 39.'],
        ['Anterior process involving over 25% of the calcaneocuboid joint', 'Mini-fragment screws (Handbook)', 'Handbook ch. 39.']
      ]),
      table('Approach', ['Approach', 'Good for', 'Weak point'], [
        ['Extended lateral (L)', 'Full view of the lateral wall and posterior facet', 'Flap edge necrosis, infection; sural nerve at risk'],
        ['Sinus tarsi', 'Posterior facet view through a small incision from the fibula tip', 'Limited access to the tuberosity'],
        ['Percutaneous or arthroscope-assisted', 'Tongue-type, minimal access', 'Needs good fluoroscopy']
      ], C('22.31 and text', '545 to 547') + ' ' + KOVAL_CH(39, 'Calcaneus Fractures')),
      fig('tr-ft-tongue', 'Tongue-type fracture causing skin compromise: percutaneous fixation with two cannulated screws.', C('22.30', '546')),
      fig('tr-ft-calcapp', 'Approaches to the calcaneus: extended lateral and tarsal sinus; the sural and superficial peroneal nerves.', C('22.31', '546')),
      fig('tr-ft-depress', 'Joint depression fracture fixation in four steps.', C('22.32', '547')),
      facts(
        ['Aims: restore posterior facet congruity, length, width and height, correct varus, relieve fibular impingement.', 'McRae ch. 22, operative.'],
        ['Steps: remove or lift the lateral wall, reduce the tuberosity with a threaded wire and lever, replace the lateral joint fragment and lag it into the constant fragment, then a low-profile plate on the lateral wall; filling the void is not needed.', 'McRae ch. 22, extended lateral approach.'],
        ['Handbook: the Canadian trial found better outcomes in women, younger adults, lighter workload and anatomical reduction on CT; the sinus tarsi approach had fewer wound problems in limited studies.', 'Handbook ch. 39.']
      )
    ] },
    { id: 'after', title: 'After treatment and complications', refs: ['mcrae4-c22', 'koval-hof6'], blocks: [
      table('After surgery', ['Source', 'Weight-bearing', 'Other'], [
        ['McRae', 'Non-weight-bearing until union at 6 to 10 weeks (non-operative)', 'Early subtalar movement'],
        ['Handbook', 'Non-weight-bearing 8 to 12 weeks; full weight-bearing by 3 months', 'Supervised subtalar movement']
      ], C('Text', '545 to 547') + ' ' + KOVAL_CH(39, 'Calcaneus Fractures')),
      facts(
        ['Wound breakdown and deep infection (osteomyelitis) are the main early risks.', 'McRae ch. 22; Handbook ch. 39.'],
        ['Late: subtalar arthritis (fusion), lateral subfibular impingement of the peroneal tendons, a wider heel.', 'McRae ch. 22.'],
        ['Handbook adds sural nerve injury up to 15% and chronic heel pain; many cannot return to work.', 'Handbook ch. 39.']
      )
    ] },
    { id: 'rg-steps', title: 'The operation, step by step (Rockwood)', refs: ['rg10-ch67'], blocks: [
      p('Percutaneous or Minimally Invasive Fixation of Displaced Extra-Articular Fractures. Key surgical steps from Rockwood and Green 10e, ch. 67.'),
      how([ 'Position patient prone.' ],[ 'Percutaneous 3.2-mm pins (one medial and one lateral) are used to enter the tuberosity fragment and follow the fracture line to its anterior conclusion.' ],[ 'Correction of deformity under x-ray guidance by simultaneously plantarflexing the foot and pushing the protruding pins down toward the plantar surface of the foot thereby disimpacting the fracture fragment.' ],[ 'Confirm pin position on lateral, AP, and axial views.' ],[ 'Advance pins across the fracture, into the anterior process avoiding the articular surface.' ],[ 'Percutaneous partially threaded cannulated cancellous lag screws (6.5 mm) can be used over a guide pin to maintain reduction. If pins are deformed from the reduction exchange them for new guide pins.' ],[ 'Sinus tarsi approach (STA) if joint visualization is required (intra-articular tongue). If in the prone position, the leg can be externally rotated to perform an STA. Similarly, a percutaneous cannulated 4.0 mm cannulated screw can be placed medial to lateral from the sustentaculum into the articular portion of the fracture to maintain height in extra-articular tongue fractures in the prone position.' ],[ 'Splint the extremity in a mild plantarflexed position.' ]),
      p('ORIF of Anterior Process Fractures. Key surgical steps from Rockwood and Green 10e, ch. 67.'),
      how([ 'Supine or Lateral decubitus position on radiolucent table with tourniquet control' ],[ 'A 3-cm incision over anterior process identified by palpation or by x-ray' ],[ 'Elevation of extensor digitorum brevis (EDB)' ],[ 'Direct reduction of anterior process with visualization of the calcaneocuboid (CC) joint' ],[ 'Oblique image of foot on x-ray to confirm reduction' ],[ 'Fixation can include 3.5 mm or smaller screws or low-profile plate and screws depending on bone quality and comminution' ]),
      p('ORIF via the Sinus Tarsi Approach. Key surgical steps from Rockwood and Green 10e, ch. 67.'),
      how([ 'Percutaneous Schanz pin used to disimpact the tuberosity fragment out of varus' ],[ 'Small periosteal/freer elevator may be used to help reduce the lateral joint fragment' ],[ 'Once reduction is confirmed radiographically and visually, lateral-to-medial wires hold reduction' ],[ 'Confirm reduction of calcaneal tuberosity, height, length, width, angle of Gissane, Böhler’s angle' ],[ 'One or two 3.5-mm fully threaded cortical screws placed in a lag mode advanced from the lateral wall of the superolateral fragment into the medial sustentaculum' ],[ 'Supplement screw fixation for the tuberosity, or a low-profile, sinus tarsi-specific plate, and a medial plate to reduce the medial wall.' ]),
      p('ORIF of Joint Depression Fractures via the Extensile Lateral Approach. Key surgical steps from Rockwood and Green 10e, ch. 67.'),
      how([ 'Full-thickness lateral flaps with minimal skin and subcutaneous manipulation' ],[ 'Elevate the thin lateral wall “bow out” to visualize the lateral posterior facet' ],[ 'Tuberosity fragment must be distracted and rotated out of varus alignment' ],[ 'Rotated central depressed fragment is reduced to the sustentacular (constant) fragment' ],[ 'If the articular reduction cannot be achieved, check the position of the tuberosity fragment as it will need to be fully moved out of the way of the reduction' ],[ 'Articular fragments are built from medial to lateral and held with K-wires' ],[ 'Articular block supported with fully threaded 3.5- or 2.7-mm screws placed in lag mode' ],[ 'Low-profile lateral calcaneal plate' ]),
      p('Open Reduction Combined With Subtalar Fusion. Key surgical steps from Rockwood and Green 10e.'),
      how([ 'Patient is positioned lateral on radiolucent table' ],[ 'Drape iliac crest if autograft is required' ],[ 'Extensile or sinus tarsi approach (STA) can be utilized' ],[ 'ORIF of the calcaneus to shape the bone as anatomically as possible. Fixation must be stable and secure' ],[ 'Decortication of posterior facet under direct vision, autograft, or allograft as needed' ],[ 'Structural graft if height cannot be maintained with care not to over distract joint or throw the tuberosity into varus' ],[ 'One or two large 6.5-,7.3-, or 8.0-mm cannulated cancellous lag screw percutaneously inserted from tuberosity into talus' ],[ 'Confirm reduction, anatomic alignment, and shape of calcaneus and position of fusion mass and screw under fluoroscopy' ])
    ] },
    { id: 'rockwood', title: 'Cross-check: Rockwood and Green 10e', refs: ['rg10-ch67', 'koval-hof6'], blocks: [
      table('Rockwood and Green against this page', ['Point', 'Rockwood and Green 10e', 'This page (McRae)'], [
        ['Angles', 'Böhler normal 25° to 40° (similar to the other side); Gissane critical angle increases with a depressed posterior facet; Böhler only falls if the whole posterior facet is depressed, so a normal angle does not exclude a fracture', 'Böhler over 20° (Handbook 20° to 40°). Rockwood gives 25° to 40°'],
        ['Associated injury', 'Up to 50% have other injuries, including lumbar spine fractures; 3% to 7.9% bilateral; up to 10% open', 'About 10% bilateral (McRae); Handbook 5% to 10%. Rockwood gives a lower bilateral rate'],
        ['Timing of surgery', 'Wait for the wrinkle sign; soft tissue recovery takes 7 to 21 days', 'Wait for wrinkles, 5 to 14 days (McRae); within 3 weeks (Handbook). Rockwood says 7 to 21 days'],
        ['Classification', 'Sanders (CT, based on the posterior facet) and Essex-Lopresti (tongue type or joint depression); Essex-Lopresti showed higher reliability in one study (kappa 0.85 and 0.78); plain film classifications have poor reliability', 'Sanders on the page. Same, with Essex-Lopresti as an alternative'],
        ['Open fractures', 'Open calcaneus fractures are more complex and have higher complication rates', 'Not on this page']
      ], RG10_CH(67, 'Calcaneus Fractures', 'Roy W. Sanders and Christopher D. Flanagan')),
      warn('Not compared: Fixation approach (extensile lateral, sinus tarsi) and the non-operative weight-bearing time were not compared.')
    ] }
  ]
});

export const traumaMidfootLisfranc = pack({
  id: 'trauma-midfoot-lisfranc-guide', title: 'Midfoot and Lisfranc Injury', place: 'traumaFoot', updated: '2026-12-24',
  summary: 'Midfoot: navicular, cuboid, nutcracker, Lisfranc ligament, Quenu and Kuss, stress films, piano key sign, screws and fusion, weight-bearing times',
  aliases: ['midfoot', 'Lisfranc', 'tarsometatarsal', 'TMT', 'nutcracker fracture', 'navicular fracture', 'cuboid fracture', 'Chopart', 'Quenu Kuss', 'Myerson', 'piano key sign', 'flake sign', 'second metatarsal base', 'midfoot sprain', 'dorsalis pedis', 'intermetatarsal ligament'],
  badges: ['Rockwood ch. 68', 'McRae ch. 22', 'Handbook ch. 41'],
  basis: 'McRae 4e ch. 22 (Midfoot fractures, Tarsometatarsal injuries) and Handbook of Fractures 6e ch. 41. Cross-checked against Rockwood and Green 10e ch. 68 and the Handbook of Fractures 6e (see the cross-check sections)',
  tagline: 'A midfoot sprain with bruising on the sole is a Lisfranc injury until proved otherwise. Look for the flake at the base of the second metatarsal.',
  stats: [
    ['20%', 'Of Lisfranc injuries are missed at first (Handbook); 40% have no treatment in the first week', 'warn', 'Handbook ch. 41.'],
    ['Over 2 mm', 'Displacement of the tarsometatarsal joint is an indication to operate (Handbook)', 'op', 'Handbook ch. 41.'],
    ['8 weeks', 'Non-weight-bearing after fixation (Handbook: 6 to 8)', 'info', 'McRae ch. 22; Handbook ch. 41.'],
    ['Cuboid 50%', 'Of midfoot fractures; navicular 44%, cuneiform 6% (Handbook)', 'info', 'Handbook ch. 41.']
  ],
  look: [
    ['Twist or crush of the forefoot, or a fall from height. Swollen midfoot, bruising on the sole, prominent metatarsal bases.', 'McRae ch. 22, tarsometatarsal injuries.'],
    ['Piano key sign: the base of a metatarsal springs back when pressed.', 'McRae ch. 22.'],
    'Stress the forefoot and compare with the other side'
  ],
  act: [
    ['Foot series. Check the alignment lines and the base of the second metatarsal for a flake.', 'McRae ch. 22, radiological features.'],
    ['Stress films, weight-bearing films, CT or MRI if suspicious but not displaced.', 'McRae ch. 22; Handbook ch. 41.'],
    ['Gross deformity: reduce under sedation, backslab. Unstable: refer to orthopaedics.', 'McRae ch. 22.']
  ],
  flags: [
    ['Lisfranc dislocation can tear the dorsalis pedis artery; check for foot compartment syndrome.', 'Handbook ch. 41.'],
    ['The nutcracker injury: cuboid compression with a navicular avulsion or dislocation is unstable.', 'McRae ch. 22, nutcracker.']
  ],
  numbers: ['Stable if under 2 mm', 'Medial column screws, lateral column k-wires', 'Non-weight-bearing 6 to 8 weeks'],
  key: [
    ['The second metatarsal base keys into the cuneiforms; the Lisfranc ligament runs from medial cuneiform to its base.', 'McRae ch. 22, Lisfranc stability.'],
    ['There is no ligament directly between the first and second metatarsal bases.', 'McRae ch. 22; Handbook ch. 41.'],
    ['Fix the medial column with screws; the lateral column is mobile, so use k-wires.', 'McRae ch. 22, operative.']
  ],
  glance: [
    cards('Quenu and Kuss', ['Homolateral', 'All five rays displaced the same way', 'Usually lateral', 'warn'], ['Isolated', 'One or two rays displaced', 'Others stable', 'info'], ['Divergent', 'Rays displaced in different directions', 'Most unstable', 'op']),
    sequence('Midfoot sprain?', 'Sole bruising or piano key', 'Foot series and alignment lines', 'Stress or weight-bearing film', 'CT or MRI if doubtful', 'Unstable: fix or fuse'),
    dodont(['Suspect Lisfranc with plantar bruising', 'Look for flakes at the second metatarsal base', 'Keep non-weight-bearing after fixation'], ['Call it a sprain without stress views', 'Screw the mobile lateral column', 'Forget foot compartment syndrome'])
  ],
  mistakes: [
    ['Diagnosing a midfoot sprain', 'A Lisfranc injury is famously missed.', 'Check the alignment, plantar bruising and a flake at the second metatarsal base (McRae ch. 22; Handbook ch. 41).'],
    ['Weight-bearing early after fixation', 'It stresses the reduced joint.', 'Non-weight-bearing or heel-only for 8 weeks (McRae ch. 22).'],
    ['Treating nutcracker injuries as simple avulsions', 'The column length is lost.', 'Restore length with graft and bridge (McRae ch. 22).']
  ],
  from: 'McRae 4e ch. 22; Handbook of Fractures 6e ch. 41.',
  refs: ['rg10-ch68', 'koval-hof6', 'mcrae4-c22'],
  verify: ['ATLS is not among our sources.', 'McRae ch. 22 and Handbook of Fractures 6e ch. 41 were used. Hardware removal times differ (McRae leaves medial fixation undisturbed; Handbook not before 4 to 6 months). Both are shown.', 'Rockwood and Green 10e ch. 68 was read for the key facts in the Rockwood section; where it differs from McRae both numbers are shown. Not every sentence of the chapter was compared.'],
  parts: [
    { id: 'midfoot', title: 'Midfoot fractures', refs: ['mcrae4-c22', 'koval-hof6'], blocks: [
      quickFig('tr-ft-nutcr', 'Nutcracker fracture: a cuboid compression fracture with a Lisfranc dislocation in the medial column; lateral column lengthened, medial column screwed.', C('22.34', '549')),
      fig('tr-ft-navic', 'Navicular fracture.', C('22.33', '548')),
      facts(
        ['Midfoot fractures are tensile (avulsion) or compressive (cuboid, navicular).', 'McRae ch. 22, classification.'],
        ['Simple foot sprains and flakes: removable orthosis, reassurance. Large avulsions of the navicular tuberosity or tibialis posterior insertion are fixed; navicular body fractures usually take one percutaneous lag screw.', 'McRae ch. 22, orthopaedic management.']
      )
    ] },
    { id: 'lisfranc', title: 'Lisfranc: diagnose', refs: ['mcrae4-c22', 'koval-hof6'], blocks: [
      fig('tr-ft-lfstab', 'Lisfranc joint stability: osseous (second metatarsal base keyed in) and ligamentous.', C('22.35', '550')),
      quickFig('tr-ft-quenu', 'Quenu and Kuss: homolateral, isolated and divergent.', C('22.36', '551')),
      fig('tr-ft-lfap', 'AP view of a Lisfranc injury.', C('22.37', '552')),
      fig('tr-ft-lflat', 'Lateral view of a Lisfranc injury.', C('22.38', '552')),
      facts(
        ['History: a torsional or plantar-flexion injury; tenderness and swelling; bruising on the sole; piano key sign; pain on stressing the forefoot.', 'McRae ch. 22.'],
        ['Stress views if plain films look normal; CT shows plantar flakes; MRI checks the Lisfranc ligament.', 'McRae ch. 22.'],
        ['Handbook adds Myerson: total, partial and divergent incongruity.', 'Handbook ch. 41.']
      )
    ] },
    { id: 'choose', title: 'Which one, and when', refs: ['mcrae4-c22', 'koval-hof6'], blocks: [
      ifthen('Treatment', [
        ['No displacement, no instability (sprain), flakes only', 'Orthosis or short leg cast; non-weight-bearing at first; repeat X-rays', 'McRae ch. 22; Handbook ch. 41.'],
        ['Suspicious but not displaced', 'Non-weight-bearing boot with repeat films, or examination under anaesthesia', 'McRae ch. 22.'],
        ['Displaced on films or stress views (over 2 mm)', 'Open reduction: screws for the medial column, k-wires for the lateral', 'McRae ch. 22; Handbook ch. 41.'],
        ['Extensive joint damage', 'Primary fusion of the medial column (some surgeons fuse all)', 'McRae ch. 22.'],
        ['Gross deformity', 'Reduce under sedation: traction on the forefoot and pressure on the bases, then backslab', 'McRae ch. 22.']
      ]),
      table('After fixation', ['Point', 'McRae', 'Handbook'], [
        ['Weight-bearing', 'Non-weight-bearing or heel-only in an off-loader for 8 weeks', 'Non-weight-bearing cast or boot 6 to 8 weeks'],
        ['Lateral column wires', 'Remove at 4 to 6 weeks', 'Remove at 6 to 12 weeks'],
        ['Medial screws', 'Leave unless painful or prominent', 'Do not remove before 4 to 6 months']
      ], C('Text', '552 to 554') + ' ' + KOVAL_CH(41, 'Fractures of the Midfoot and Forefoot')),
      fig('tr-ft-lfred', 'Closed reduction of a homolateral dislocation: traction on the forefoot (a) and pressure on the metatarsal bases (b).', C('22.39', '553')),
      fig('tr-ft-lfop', 'Operative steps for a Lisfranc repair (A to F).', C('22.40', '553')),
      facts(
        ['Approach: a longitudinal incision over the first intermetatarsal space, protecting the dorsalis pedis artery and deep peroneal nerve; a second incision over the fourth metatarsal if needed.', 'McRae ch. 22, operative.'],
        ['Late post-traumatic arthritis is salvaged with fusion.', 'McRae ch. 22; Handbook ch. 41.']
      )
    ] },
    { id: 'rg-steps', title: 'The operation, step by step (Rockwood)', refs: ['rg10-ch68'], blocks: [
      p('Closed Reduction and Fixation of Tarsal Navicular Fractures. Key surgical steps from Rockwood and Green 10e, ch. 68.'),
      how([ 'Apply axial traction (via first toe) to distract across talonavicular and naviculocuneiform joints' ],[ 'Can use K-wires inserted in fragments as joysticks to manipulate fracture reduction' ],[ 'Reduce split portion of fracture using pointed clamps percutaneously and provisionally stabilize with 0.062 (1.6-mm) K-wires' ],[ 'Restore joint congruity (do not tolerate articular step-off >1 mm)' ],[ 'Restore column length and temporarily stabilize column using an external fixator' ],[ 'Fracture fixation using at least one and, if possible, two 2.7-mm low-profile cortical screws or headless screws' ],[ 'Increase stability using washer (low bone quality)' ],[ 'Increase stability by transfixing to cuboid and/or cuneiforms' ],[ 'Maintain K-wire fixation for comminution or to prevent subluxation' ]),
      p('Open Reduction and Fixation of Tarsal Navicular Fractures. Key surgical steps from Rockwood and Green 10e, ch. 68.'),
      how([ 'Subperiosteal exposure of apical and distal navicular' ],[ 'L-shaped talonavicular and/or naviculocuneiform arthrotomy' ],[ 'Apply medial column distractor, or abduction force with traction, across talonavicular and naviculocuneiform joints' ],[ 'Simple fracture pattern' ],[ 'Open split portion of fracture, debride fracture zone, and joint surfaces' ],[ 'Preserve lateral soft tissue attachments' ],[ 'Reduce split component using pointed clamps and provisionally stabilize with K-wires' ],[ 'Apply 3.5- or 2.7-mm compression screws' ],[ 'Bridging plates may be needed for comminuted fractures' ],[ 'Comminuted fracture pattern' ],[ 'Reduce comminuted component, augment with bone graft, and provisionally stabilize with 1.25-mm K-wires' ],[ 'Restore joint congruity using adjacent bone as template (do not tolerate articular step-off >1 mm)' ],[ 'Apply mini-fragment plate mediodorsal to tarsal navicular' ],[ 'Assess alignment using intraoperative simulated weight-bearing x-rays in three planes (AP, lateral, and oblique)' ],[ 'Assess stability of the medial column of the foot with intraoperative dynamic fluoroscopy' ],[ 'If unstable, proceed with adjunct external spanning technique or maintain K-wire transarticular fixation' ]),
      p('Closed Reduction and Fixation of Tarsal Cuboid Fractures. Key surgical steps from Rockwood and Green 10e, ch. 68.'),
      how([ 'Apply axial traction (via fifth toe) to distract across CC and CMT joint' ],[ 'Reduce split portion of fracture using pointed clamps percutaneously and provisionally stabilize with 1.25-mm K-wires' ],[ 'Restore joint congruity (do not tolerate articular step-off >1 mm)' ],[ 'Indirect reduction of joint component possible using 1.6-mm K-wire' ],[ 'Restore column length and temporarily stabilize column using an external fixator' ],[ 'Fracture fixation using at least one or, if possible, two 2.7-mm low-profile cortical screws' ],[ 'Increase stability using washer (low bone quality)' ],[ 'Increase stability by transfixing to calcaneal and/or metatarsals' ],[ 'WARNING: Transfixation to navicular or cuneiform should be avoided to prevent interference of mobility between medial and lateral columns' ]),
      p('Open Reduction and Fixation of Tarsal Cuboid Fractures. Key surgical steps from Rockwood and Green 10e, ch. 68.'),
      how([ 'Subperiosteal exposure of apical and distal cuboid bone' ],[ 'L-shaped CC and/or cuboidometatarsal arthrotomy' ],[ 'Apply lateral column distractor across CC and CMT joint' ],[ 'Simple Fracture Pattern' ],[ 'Open split portion of fracture, debride fracture zone and joint surfaces' ],[ 'Preserve medial soft tissue attachments (vascularity)' ],[ 'Reduce split component using pointed clamps and provisionally stabilize with K-wires' ],[ 'Restore column length using a distractor or external fixator' ],[ 'Comminuted Fracture Pattern' ],[ 'Reduce comminuted component, augment with bone graft, and provisionally stabilize with 1.25-mm K-wires' ],[ 'Restore osseous anatomy' ],[ 'Restore joint congruity using adjacent bone as template (do not tolerate articular step-off >1 mm)' ],[ 'Apply mini-fragment X/H-plate or precontoured cuboid plate dorsolaterally to cuboid' ],[ 'Assess alignment using intraoperative simulated weight-bearing x-rays in three planes (AP, lateral, and oblique)' ],[ 'Assess stability of the lateral column of the foot with intraoperative dynamic fluoroscopy' ],[ 'If unstable, proceed with adjunct internal/external spanning technique with plate or external fixator' ]),
      p('Closed Reduction and Internal Fixation of Tarsometatarsal Injuries. Key surgical steps from Rockwood and Green 10e, ch. 68.'),
      how([ 'Apply axial traction (via first toe or finger trap) to distract across TMT joint' ],[ 'Reduce second MT base using pointed clamps percutaneously and provisionally stabilize with 1.25/1.6-mm K-wires' ],[ 'Restore joint congruity (do not tolerate articular steps >1 mm)' ],[ 'Indirect reduction of joint component possible using 1.25- or 1.6-mm K-wire' ],[ 'Restore column length and temporarily stabilize column using an external fixator' ],[ 'Fracture fixation using at least one and, if possible, two 2.7-mm low-profile cortical screws, alternatively 3.5-mm low-profile cortical screw' ],[ 'Increase stability using washer' ],[ 'Increase stability by transfixing to cuboid or cuneiforms' ]),
      p('Open Reduction and Internal Fixation Open Reduction and Internal Fixation of Tarsometatarsal Injuries. Key surgical steps from Rockwood and Green 10e, ch. 68.'),
      how([ 'Assess associated compartment syndrome using invasive pressure measurements' ],[ 'If present, proceed with fasciotomy' ],[ 'Use two or three incisions for surgical access to displaced or unstable TMT complex' ],[ 'Subperiosteal exposure of apical and distal TMT-joint complex' ],[ 'L-shaped arthrotomy' ],[ 'Apply column distraction or external fixator across TMT joint' ],[ 'Restore medial and lateral column length' ],[ 'Simple Fractures' ],[ 'For simple fracture pattern, open split portion of fracture, debride fracture zone and joint surfaces' ],[ 'Preserve plantar soft tissue attachments' ],[ 'Reduce split component using pointed clamps and provisionally stabilize with K-wires (Fig. 68-33)' ],[ 'Comminuted Fractures' ],[ 'For comminuted fracture pattern, reduce comminution component (if <25% of joint surface), augment with bone graft, and provisionally stabilize with 1.25-mm K-wires' ],[ 'Restore osseous anatomy (length, axial alignment, and rotation)' ],[ 'Restore joint congruity using adjacent bone as template (do not tolerate articular steps >1 mm)' ],[ 'Apply one-third tubular or 2.0/2.7-mm reconstruction plate dorsal to related TMT joint' ],[ 'Assess alignment using intraoperative simulated weight-bearing x-rays in three planes (AP, lateral, oblique)' ],[ 'Assess the stability of the medial and lateral columns of the foot with intraoperative dynamic fluoroscopy' ],[ 'If unstable, proceed with adjunct internal/external spanning technique' ],[ 'Unreconstructable' ],[ 'If unreconstructable (joint involvement >25%), proceed with primary arthrodesis' ],[ 'Pure Ligamentous' ],[ 'Debride the cartilage and apply 2.7-mm cortical or 3.5-mm cannulated screws or 2.7-mm plate for primary arthrodesis' ],[ 'Alternatively temporary bridge plating with 2.7-mm plate dorsally' ]),
      p('Primary Arthrodesis of Tarsometatarsal Injuries. Key surgical steps from Rockwood and Green 10e, ch. 68.'),
      how([ 'First to third TMT joints' ],[ 'Use anteromedial approach and expose joints' ],[ 'Start with reduction and fixation of malaligned or unstable cuneiforms to create stable cuneiform complex' ],[ 'In order, reduce TMT joints: TMT-2, then TMT-1, then TMT-3' ],[ 'Apply medial column distractor across TMT-1 joint' ],[ 'Place first 2.5-mm Schanz pin in medial cuneiform or talar neck/head' ],[ 'Place second 2.5-mm Schanz pin in base of first MT parallel to joint surface' ],[ 'Debride joint surfaces using mallets, osteotomes, curettes, and drills' ],[ 'Align TMT-1 in neutral position and temporarily transfix it with 1.6-mm K-wires' ],[ 'Assess alignment in AP, lateral, and oblique projections (simulated weight bearing), if necessary correct malalignment prior to definite fixation' ],[ 'Perform definite fixation' ],[ 'Alone or in combination with ORIF of TMT-2/3' ],[ 'Screw or plate fixation optional:' ],[ 'Screw fixation:' ],[ 'Apply lag screw technique for compression' ],[ 'Use 2.7- or 3.5-mm low-profile, cortical screws with crossed antegrade/retrograde fixation technique' ],[ 'Use screw hole technique188 for retrograde screw placement' ],[ 'Plate fixation:' ],[ 'Use 2.7-mm plate or preformed Lapidus arthrodesis plate' ],[ 'Proceed from proximal to distal fixation' ],[ 'Increase stability by transfixing to base of TMT-2 and/or cuneiforms' ],[ 'Optional, add bone graft (local, distal tibia, or calcaneus)' ],[ 'Proceed with TMT-2/3 fusion as described above, if internal fixation not an option' ],[ 'Assess alignment and stability of TMT-4/5' ],[ 'Arthrodesis not recommended' ],[ 'Temporarily transfix to cuboid using 1.6- or 2.0-mm K-wires' ],[ 'Reassess alignment via simulated weight-bearing x-rays' ],[ 'Reassess stability using dynamic fluoroscopy' ])
    ] },
    { id: 'rockwood', title: 'Cross-check: Rockwood and Green 10e', refs: ['rg10-ch68', 'koval-hof6'], blocks: [
      table('Rockwood and Green against this page', ['Point', 'Rockwood and Green 10e', 'This page (McRae)'], [
        ['Missed injuries', 'Up to 30% of midfoot injuries are missed or treated late; isolated pure ligamentous TMT instability misdiagnosed in up to 20%; Lisfranc injuries 0.1% to 0.4% of all fractures and dislocations', '20% missed; 40% untreated in the first week (Handbook). Rockwood gives 20% for ligamentous injury and 30% for all midfoot injuries'],
        ['Stable or unstable', 'Stable if displacement under 2 mm, no subluxation and medial column intact; confirm with weight-bearing films at 1 to 2 weeks or fluoroscopic stress', 'Stable if under 2 mm. Same'],
        ['Non-operative', 'Short leg cast, no or toe-touch weight bearing for 6 to 8 weeks', 'Non-weight-bearing 6 to 8 weeks. Same'],
        ['Operative', 'Open or displaced fractures, displacement 2 mm or more, or incongruity over 1 mm; screws at least 5 mm from the joint line; K-wires can stay 6 weeks; implants removed in some cases', 'Displaced over 2 mm: fix. Same'],
        ['Navicular stress fracture', '14% of all stress fractures; non-weight-bearing cast 6 to 8 weeks gives results equal to surgery; MRI or CT if suspected', 'Not on this page'],
        ['Lisfranc late', 'Delayed ORIF of missed injuries is possible; arthrodesis for chronic pain 6 weeks or more after injury; primary arthrodesis is an option for ligamentous injuries', 'Not on this page']
      ], RG10_CH(68, 'Fractures and Dislocations of the Midfoot and Forefoot', 'Kaan Irgit, Thomas A. Schildhauer, Martin F. Hoffmann, and Robert F. Ostrum')),
      warn('Not compared: Navicular and cuboid fracture details were not compared.')
    ] },
    { id: 'koval', title: 'Cross-check: Handbook of Fractures 6e', refs: ['koval-hof6', 'mcrae4-c22'], blocks: [
      table('Handbook of Fractures against McRae', ['Point', 'Handbook of Fractures', 'McRae'], [
        ['Missed injuries', '20% missed; 40% untreated in the first week', 'Famously easy to miss'],
        ['Classification', 'Quenu and Kuss plus Myerson', 'Quenu and Kuss'],
        ['Operative threshold', 'Over 2 mm displacement', 'Clear displacement on films or stress views'],
        ['Fixation', 'Screws medially, k-wires laterally; intercuneiform screw if unstable', 'Screws medially, k-wires laterally; primary fusion if joint damaged']
      ], KOVAL_CH(41, 'Fractures of the Midfoot and Forefoot'))
    ] }
  ]
});

export const traumaForefoot = pack({
  id: 'trauma-forefoot-guide', title: 'Metatarsal, Toe, Foot Compartment and Sprain', place: 'traumaFoot', updated: '2026-12-24',
  summary: 'Forefoot: metatarsal fractures, fifth metatarsal base zones (Jones), stress fractures, toe and MTP injuries, foot compartment syndrome and fasciotomy, foot sprains and turf toe',
  aliases: ['metatarsal fracture', 'fifth metatarsal', 'Jones fracture', 'pseudo-Jones', 'march fracture', 'stress fracture foot', 'toe fracture', 'MTP dislocation', 'turf toe', 'sesamoid', 'foot compartment syndrome', 'foot fasciotomy', 'buddy strapping', 'foot sprain', 'os peroneum'],
  badges: ['Rockwood ch. 68', 'McRae ch. 22', 'Handbook ch. 41'],
  basis: 'McRae 4e ch. 22 (Metatarsal fractures, toe and MTP injuries, foot compartment syndrome, foot sprains) and Handbook of Fractures 6e ch. 41. Cross-checked against Rockwood and Green 10e ch. 68 and the Handbook of Fractures 6e (see the cross-check sections)',
  tagline: 'Most metatarsal and toe injuries heal with a boot and early walking. Know the fifth metatarsal zones and do not forget foot compartment syndrome after a crush.',
  stats: [
    ['93%', 'Of fifth metatarsal base fractures are zone 1 (Handbook); zone 2 4%, zone 3 3%', 'info', 'Handbook ch. 41.'],
    ['Several weeks', 'A march fracture of the second metatarsal shows callus only some weeks after injury', 'info', 'McRae ch. 22, metatarsal fractures.'],
    ['30 mm Hg', 'Pressure difference used for the leg is borrowed for the foot; a safe level is not defined', 'warn', 'McRae ch. 22, compartment syndrome of the foot.'],
    ['48 hours', 'Second-look surgery after foot fasciotomy', 'op', 'McRae ch. 22.']
  ],
  look: [
    ['Dropped object, twist, or crush. Local pain and difficulty walking; stress fracture if activity increased.', 'McRae ch. 22, metatarsal fractures.'],
    ['Tense swollen foot with pain on toe extension: think compartment syndrome.', 'McRae ch. 22.'],
    'Ask where the pain is: base, shaft, neck or head of which ray'
  ],
  act: [
    ['Foot series. Do not call an os peroneum or os vesalianum a zone 1 fracture; in a child do not mistake the physis.', 'McRae ch. 22, radiological features.'],
    ['Isolated minimally displaced: removable boot, walk as tolerated. Multiple fractures: backslab, elevate.', 'McRae ch. 22, immobilization.'],
    ['Toe: reduce under block, buddy strap. Open, unstable or irreducible: refer.', 'McRae ch. 22, toe injuries.']
  ],
  flags: [
    ['Multiple metatarsal fractures with big swelling or a crush can cause foot compartment syndrome.', 'McRae ch. 22.'],
    ['Zone 2 and 3 fifth metatarsal fractures are prone to non-union.', 'McRae ch. 22; Handbook ch. 41.']
  ],
  numbers: ['Zone 1 avulsion, zone 2 Jones, zone 3 stress', 'No evidence that non-weight-bearing helps metatarsal fractures', 'Foot fasciotomy: two dorsal incisions (second and fourth metatarsals) and a medial incision'],
  key: [
    ['Metatarsals are splinted by ligaments and fascia, so displacement is usually small.', 'McRae ch. 22, metatarsal fractures.'],
    ['The first ray is large and rarely broken alone.', 'McRae ch. 22.'],
    ['Foot fasciotomy is controversial: many surgeons think treatment is worse than the condition.', 'McRae ch. 22, compartment syndrome of the foot.']
  ],
  glance: [
    cards('Fifth metatarsal base', ['Zone 1', 'Tuberosity avulsion', 'Hard-soled shoe, walk', 'info'], ['Zone 2', 'Jones: enters the 4-5 joint', 'Non-union risk', 'warn'], ['Zone 3', 'Proximal shaft, often stress', 'Non-union risk', 'warn']),
    sequence('Forefoot injury', 'Foot series', 'Boot, walk as tolerated', 'Fifth base zone 2 or 3: watch union', 'Toe: buddy strap', 'Crush: check compartments'),
    dodont(['Walk as pain allows', 'Reduce a dislocated toe under block', 'Reassess a crushed foot'], ['Keep a simple metatarsal fracture non-weight-bearing', 'Mistake an os for a fracture', 'Close fasciotomy wounds primarily'])
  ],
  mistakes: [
    ['Treating all fifth base fractures alike', 'Zone 1 heals easily; zones 2 and 3 do not.', 'Classify the zone on the film (McRae ch. 22; Handbook ch. 41).'],
    ['Missing foot compartment syndrome after a crush', 'Pain with toe extension and a tight foot are the clues.', 'Review serially; refer (McRae ch. 22).'],
    ['Over-treating isolated metatarsal fractures', 'No evidence that non-weight-bearing helps.', 'Progressive mobilisation and stop the orthosis when pain allows (McRae ch. 22).']
  ],
  from: 'McRae 4e ch. 22; Handbook of Fractures 6e ch. 41.',
  refs: ['rg10-ch68', 'koval-hof6', 'mcrae4-c22'],
  verify: ['ATLS is not among our sources.', 'McRae ch. 22 and Handbook of Fractures 6e ch. 41 were used. McRae says surgery for fifth base fractures is only for painful non-union (high-demand athletes may be fixed early); the Handbook says zone 3 treatment is between casted non-weight-bearing for up to 3 months and surgery. Both are shown.', 'Rockwood and Green 10e ch. 68 was read for the key facts in the Rockwood section; where it differs from McRae both numbers are shown. Not every sentence of the chapter was compared.'],
  parts: [
    { id: 'metatarsal', title: 'Metatarsal fractures', refs: ['mcrae4-c22', 'koval-hof6'], blocks: [
      quickFig('tr-ft-m5zones', 'Fifth metatarsal base zones: zone 1 avulsion, zone 2 Jones, zone 3 proximal shaft stress.', C('22.42', '555')),
      fig('tr-ft-m5xr', 'Radiographs of fifth metatarsal fracture zones 1, 2 and 3.', C('22.43', '555')),
      fig('tr-ft-mtstress', 'Metatarsal stress fracture: barely visible at first (A), obvious 3 months later (B).', C('22.41', '554')),
      table('Fifth metatarsal base', ['Zone', 'Where', 'Plan'], [
        ['1', 'Tuberosity, distal to the intermetatarsal joint; peroneus brevis and plantar fascia pull', 'Hard-soled shoe or boot, walk as tolerated; heals well'],
        ['2 (Jones)', 'Line enters the joint between fifth and fourth metatarsals', 'McRae: boot, surgery only for painful non-union; Handbook: treatment controversial, cast or ORIF'],
        ['3', 'Proximal diaphysis; often a stress fracture', 'Non-union tendency: casting up to 3 months or screw with graft']
      ], C('22.42 and text', '554 to 556') + ' ' + KOVAL_CH(41, 'Fractures of the Midfoot and Forefoot')),
      facts(
        ['March fracture of the second metatarsal in recruits is clear only weeks later when callus shows.', 'McRae ch. 22.'],
        ['Surgery of metatarsal shafts is rare: open fractures, or multiple displaced shaft fractures that drift; fixing the second ray alone may be enough. Intramedullary screw compression suits non-union.', 'McRae ch. 22, operative.']
      )
    ] },
    { id: 'toes', title: 'Toes, MTP joints and sprains', refs: ['mcrae4-c22', 'koval-hof6'], blocks: [
      facts(
        ['Toe injury: reduce a fractured toe or MTP dislocation under a block by traction and reversing the deformity; buddy strap; a boot helps walking.', 'McRae ch. 22.'],
        ['Refer open, irreducible or unstable injuries. Unstable toe fractures may need a longitudinal k-wire.', 'McRae ch. 22.'],
        ['Foot sprains are a diagnosis of exclusion: check for sole bruising, bony tenderness and stress pain, then RICE and an orthosis or cast if needed.', 'McRae ch. 22, foot sprains.'],
        ['Turf toe is a hyperextension sprain of the great toe MTP joint.', 'McRae ch. 22; Handbook ch. 41.']
      ),
      link('/topic/trauma-midfoot-lisfranc-guide', 'Midfoot and Lisfranc injury')
    ] },
    { id: 'compartment', title: 'Foot compartment syndrome', refs: ['mcrae4-c22', 'koval-hof6'], blocks: [
      fig('tr-ft-fasc', 'Foot fasciotomy compartment release: medial incision and two dorsal incisions.', C('22.44', '558')),
      ifthen('Plan', [
        ['Tight swollen foot with pain on toe extension after crush or multiple fractures', 'Remove constrictive dressings, splint, elevate to heart level, ice, opiate analgesia', 'McRae ch. 22.'],
        ['Surgery is thought appropriate', 'Two longitudinal dorsal incisions over the second and fourth metatarsals plus a medial incision; leave open, second look at 48 hours', 'McRae ch. 22.'],
        ['Doubt about benefit', 'The outcome after fasciotomy may not be better than without; claw toes later can be treated with tenotomy', 'McRae ch. 22; Handbook ch. 40.']
      ]),
      facts(
        ['There are four compartments: medial, lateral, interosseous and central; the leg threshold (difference under 30 mm Hg) is often used.', 'McRae ch. 22.'],
        ['Handbook: foot compartment syndrome complicates up to 10% of calcaneus fractures and may cause clawing of the lesser toes.', 'Handbook ch. 39.']
      ),
      link('/topic/trauma-compartment-guide', 'Compartment syndrome of the limb')
    ] },
    { id: 'rg-steps', title: 'The operation, step by step (Rockwood)', refs: ['rg10-ch68'], blocks: [
      p('ORIF of First Metatarsal Fractures. Key surgical steps from Rockwood and Green 10e, ch. 68.'),
      how([ 'Dorsolateral approach through the first–second intermetatarsal space' ],[ 'Careful preparation to avoid damage to the dorsalis pedis artery and the deep peroneal nerve' ],[ 'Subperiosteal exposure of fracture site' ],[ 'Cleaning of fracture ends with a curette' ],[ 'Reduction and temporary fixation with bone-holding forceps' ],[ 'Lag screw or one-third tubular plate fixation depending on the fracture pattern' ],[ 'Layered closure' ]),
      p('ORIF of Central Metatarsal Fractures. Key surgical steps from Rockwood and Green 10e, ch. 68.'),
      how([ 'Dorsal longitudinal incision centered over the involved bone' ],[ 'Subperiosteal exposure of fracture site' ],[ 'Cleaning of fracture ends with a curette' ],[ 'K-wire placement distally down the shaft through plantar cortex of the phalanx, then fracture reduction and retrograde pinning of the proximal MT portion, or' ],[ 'Reduction and temporary fracture fixation with bone-holding forceps' ],[ 'Internal fixation with mini-fragment implants' ],[ 'Layered closure' ]),
      p('ORIF of Fifth Metatarsal Fractures. Key surgical steps from Rockwood and Green 10e, ch. 68.'),
      how([ 'Incision proximal to the fifth metatarsal base between the peroneus brevis and longus tendons' ],[ 'Positioning of a guidewire down the shaft by utilizing fluoroscopy' ],[ 'For delayed unions or nonunions, the fracture site should be completely opened with osteotomes or a rongeur' ],[ 'Filling the void or cortical defect created by the debridement with autograft in delayed unions or nonunions' ],[ 'Internal fixation by cannulated or solid compression screw 4.5 mm or larger too tightly fit the metatarsal canal' ],[ 'Alternative option for base fractures: mini-fragment screw and tension band wiring' ],[ 'Fixation for distal MT and shaft fractures: mini-fragment plate' ]),
      p('Percutaneous Screw Fixation of Sesamoid Fractures. Key surgical steps from Rockwood and Green 10e, ch. 68.'),
      how([ 'Maximal dorsiflexion of first toe' ],[ 'Under fluoroscopy and after stab incision, distal to proximal K-wire placement' ],[ 'Cannulated drilling and placement of Herbert screw' ]),
      p('Sesamoidectomy for Hallucal Sesamoid Fractures. Key surgical steps from Rockwood and Green 10e, ch. 68.'),
      how([ 'Medial/Tibial Sesamoid' ],[ 'Medial approach' ],[ 'Protect plantar digital nerve' ],[ 'Linear capsulotomy inferior to abductor halluces tendon' ],[ 'Medial sesamoid dissection from flexor halluces brevis' ],[ 'Watertight closure of capsule' ],[ 'Lateral Sesamoid' ],[ 'Dorsal approach in first interspace' ],[ 'Dissection to sesamoid-first metatarsal articulation' ],[ 'Transection of deep transverse intermetatarsal ligament' ],[ 'Protect common digital nerve' ],[ 'Detachment of adductor hallucis tendon' ],[ 'Lateral capsulotomy' ],[ 'Excision of lateral sesamoid with preservation of flexor halluces longus tendon' ],[ 'Anatomic repair of adductor tendon and capsule' ])
    ] },
    { id: 'rockwood', title: 'Cross-check: Rockwood and Green 10e', refs: ['rg10-ch68', 'koval-hof6'], blocks: [
      table('Rockwood and Green against this page', ['Point', 'Rockwood and Green 10e', 'This page (McRae)'], [
        ['Fifth metatarsal zone frequencies', 'Zone 1: 46% to 73%; zone 2: 14% to 39%; zone 3: 8% to 15%; a 2022 series of 834: zone 1 61.2%, zone 2 18.8%, zone 3 20.0%', 'Zone 1 93%, zone 2 4%, zone 3 3% (Handbook). The two books disagree strongly; Rockwood gives more zone 2 and 3 fractures'],
        ['Non-union', 'Blood supply of the metaphyseal-diaphyseal junction explains the delayed union and non-union of zone 2 and 3 fractures', 'Zone 2 and 3 prone to non-union. Same'],
        ['Zones', 'Zone 1 avulsion, zone 2 metaphyseal-diaphyseal junction, zone 3 proximal diaphysis', 'Same']
      ], RG10_CH(68, 'Fractures and Dislocations of the Midfoot and Forefoot', 'Kaan Irgit, Thomas A. Schildhauer, Martin F. Hoffmann, and Robert F. Ostrum')),
      warn('Not compared: Treatment (casting or screw) for the fifth metatarsal and metatarsal shaft fractures were not compared; compartment syndrome of the foot is in chapter 68 text not searched.')
    ] },
    { id: 'koval', title: 'Cross-check: Handbook of Fractures 6e', refs: ['koval-hof6', 'mcrae4-c22'], blocks: [
      table('Handbook of Fractures against McRae', ['Point', 'Handbook of Fractures', 'McRae'], [
        ['Fifth base zones', 'Zone 1 93%, zone 2 4%, zone 3 3%', 'Three zones, not quantified'],
        ['Zone 1', 'Hard-soled shoe', 'Boot, walk as tolerated'],
        ['Zone 3', 'Casted non-weight-bearing up to 3 months or surgery with grafting', 'Screw compression for non-union'],
        ['Imaging', 'Weight-bearing AP and lateral; MRI for stress fractures', 'Foot series']
      ], KOVAL_CH(41, 'Fractures of the Midfoot and Forefoot'))
    ] }
  ]
});
