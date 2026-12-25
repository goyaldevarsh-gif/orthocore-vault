import { MEASURE_FIG } from '../courtesy';
import { cards, dodont, facts, ifthen, link, pack, quickFig, warn } from './kit';

export const radAnkleLines = pack({
  id: 'rad-ankle-lines-guide', title: 'The Ankle Film: Clear Spaces, Overlap, Talocrural Angle and Stress Views', place: 'radFoot', updated: '2026-12-25',
  summary: 'AP and mortise measures that tell syndesmotic and deltoid injury: tibiofibular clear space and overlap, medial clear space, talocrural angle, talar tilt and stress radiographs',
  aliases: ['syndesmosis xray', 'tibiofibular clear space', 'medial clear space', 'talocrural angle', 'talar tilt', 'ankle stress view', 'mortise view', 'ankle mortise measurements', 'deltoid ligament xray', 'syndesmotic injury', 'tibiofibular overlap'],
  badges: ['Measurements ch. 16', 'Tool'],
  basis: 'Measurements in Musculoskeletal Radiology ch. 16 (Kerkhoffs et al.): the adult ankle, lines and angles on the AP and mortise views, stress views, pp. 632 to 635',
  tagline: 'Three spaces and one angle: the clear space, the overlap, the medial clear space and the talocrural angle. Then stress views if you still doubt.',
  stats: [
    ['< 5 mm', 'Tibiofibular clear space (above 6 mm is abnormal)', 'op', 'Measurements 16.1: a rise of only 1 mm cuts tibiotalar contact area by 42%.'],
    ['< 4 mm', 'Medial clear space on the mortise view (above 4 mm = lateral talar shift)', 'op', 'Measurements 16.1.'],
    ['8 to 15°', 'Talocrural angle (above 87° on the perpendicular definition suggests syndesmotic injury)', 'info', 'Measurements 16.1.']
  ],
  look: [
    ['Use a true AP and a mortise view (foot internally rotated about 15 to 20°). Measure 1 cm above the plafond for the clear space and overlap, and 0.5 cm below the plafond for the medial clear space.', 'Measurements 16.1.'],
    ['Compare with the normal ankle. A single measure on its own misses many syndesmotic injuries.', 'Measurements 16.1: low sensitivity of plain-film criteria.']
  ],
  act: [
    ['Fibular fracture or medial tenderness: check clear space, overlap and medial clear space on both views.', 'Measurements 16.1.'],
    ['Widened medial clear space with an intact fibula: think isolated deltoid failure; compare with the superior clear space.', 'Measurements 16.1.'],
    ['Chronic lateral instability: stress views against the other ankle (talar tilt and anterior drawer).', 'Measurements 16.15.']
  ],
  flags: [['Radiographic criteria for syndesmotic injury have a low sensitivity. A normal film does not rule out a syndesmotic injury: use a stress film, CT or MRI when in doubt.', 'Measurements 16.1: syndesmosis section.']],
  numbers: ['Tibiofibular clear space < 5 mm (> 6 mm abnormal)', 'Overlap > 6 mm or 42% of fibular width (AP); > 1 mm (mortise)', 'Medial clear space < 4 mm (mortise); < 3 mm and equal to the superior space (AP)', 'Talocrural angle 8 to 15° (75 to 87° on the perpendicular definition)', 'Talar tilt 0° (-1.5 to +1.5°); stress: 10° more than the other side or 3 mm discrepancy abnormal'],
  key: [
    ['Tibiofibular clear space: the gap between the posterior tibia and the fibula, 1 cm above the plafond. Under 5 mm is normal. Above 6 mm is abnormal.', 'Measurements 16.1.'],
    ['Tibiofibular overlap: over 6 mm or 42% of the fibular width on the AP, and over 1 mm on the mortise view.', 'Measurements 16.1.'],
    ['Medial clear space: under 4 mm on the mortise view. Above 4 mm indicates lateral talar shift, usually deltoid disruption.', 'Measurements 16.1.'],
    ['Stress views: a talar tilt of 10° more than the other side, or 3 mm more opening of the lateral joint space, is abnormal. A medial clear space of 5 mm or more on valgus stress points to deltoid tear.', 'Measurements 16.1 and 16.15.']
  ],
  glance: [
    cards('Which line, which injury', ['Ruler', 'Clear space and overlap', 'Syndesmosis', 'op'], ['Ruler', 'Medial clear space', 'Deltoid ligament, talar shift', 'op'], ['Compass', 'Talocrural angle', 'Shortening or malrotation of the fibula', 'info'], ['Compass', 'Talar tilt (stress)', 'Lateral ligament laxity', 'warn']),
    dodont(['Take a true AP and mortise view', 'Measure at the stated level above or below the plafond', 'Compare with the other ankle'], ['Call the syndesmosis normal from a single normal number', 'Measure on a poorly rotated film', 'Forget that stress views need standard force'])
  ],
  mistakes: [
    ['Measuring clear space at the wrong level', 'The clear space and overlap are defined 1 cm above the plafond; the medial clear space 0.5 cm below it.', 'Measure at the stated levels on a true AP or mortise film (Measurements 16.1).'],
    ['Taking a normal film as a normal syndesmosis', 'Radiographic criteria have low sensitivity for syndesmotic injury.', 'Add stress film, CT or MRI when in doubt (Measurements 16.1).'],
    ['Reading stress films without the other side', 'Normal joint laxity varies from person to person.', 'Compare with the uninjured ankle (Measurements 16.15).']
  ],
  from: 'Measurements in Musculoskeletal Radiology ch. 16 (Kerkhoffs GMMJ et al.), pp. 632 to 635 and 675 to 676',
  refs: ['rad-meas-16'],
  verify: [
    'Read in chapter 16: 16.1 (lines and angles on AP and mortise, syndesmosis) and 16.15 (talar tilt). Page numbers of this chapter are printed + 4 in the PDF, not + 8.',
    'The book says the talar-tilt method needs established normal values and gives none for stress films beyond those in 16.1.',
    'MRI of the syndesmosis and lateral ligaments is in the chapter (16.2 to 16.4, 16.11 to 16.14) but not summarised here.',
    'Ankle fracture classification and management are on the Trauma pages.'
  ],
  parts: [
    { id: 'spaces', title: 'The spaces on the AP and mortise views', blocks: [
      quickFig('rad-ank-clear', 'Tibiofibular clear space (AB) and overlap (CB), measured 1 cm above the tibial plafond.', MEASURE_FIG('16.2', '634')),
      facts(
        ['Clear space under 5 mm; above 6 mm abnormal. Overlap over 6 mm or 42% of the fibular width on the AP view.', 'Measurements 16.1.'],
        ['Ankle joint space at the plafond is 3 to 4 mm. Medial clear space under 3 mm and equal to the superior clear space on the AP.', 'Measurements 16.1.']
      )
    ], more: [
      quickFig('rad-ank-mortise', 'Mortise view: medial clear space and overlap.', MEASURE_FIG('16.3', '635')),
      quickFig('rad-ank-talocrural', 'Talocrural angle on the mortise view.', MEASURE_FIG('16.4', '635')),
      facts(
        ['Mortise: medial clear space under 4 mm (above 4 mm = lateral talar shift); overlap over 1 mm.', 'Measurements 16.1.'],
        ['Talocrural angle 8 to 15° (intermalleolar line against the plafond); alternative 75 to 87° and above 87° suggests syndesmotic injury.', 'Measurements 16.1.']
      ),
      link('/tools/rad-ankle-check', 'Check your numbers: ankle measurement tool')
    ] },
    { id: 'stress', title: 'Stress views and talar tilt', blocks: [
      quickFig('rad-ank-ap', 'Talo-tibial and talo-fibular angles on the AP view (TTA, TFA), and the talar edge angles.', MEASURE_FIG('16.1', '633')),
      facts(
        ['Talar tilt should be 0° (range -1.5 to +1.5°); more than 2° compared with the other side may mean medial or lateral disruption.', 'Measurements 16.1.'],
        ['Stress is abnormal if the tilt is 10° more than the other side, or the lateral joint space opens 3 mm more. Difference under 5° is stable.', 'Measurements 16.1.']
      ),
      warn('Stress views are done in a standard manner with a known force. Hand-held views vary from person to person.')
    ], more: [
      facts(
        ['Valgus stress: do it in dorsiflexion and external rotation. A deltoid tear widens the medial clear space to 5 mm or more.', 'Measurements 16.1: Park et al. 2006.'],
        ['Talar tilt stress radiography is mainly a research tool: normal values still need to be established.', 'Measurements 16.15.']
      ),
      link('/topic/trauma-ankle-fracture-guide', 'Ankle fractures: management')
    ] },
    { id: 'which', title: 'Which one, and when', blocks: [
      ifthen('Which one, and when', [
        ['Ankle fracture or tenderness over the syndesmosis', 'AP and mortise: clear space, overlap, medial clear space.', 'Measurements 16.1.'],
        ['Widened medial clear space, intact fibula', 'Compare with the superior clear space; valgus stress if still unsure.', 'Measurements 16.1.'],
        ['Chronic lateral laxity', 'Stress talar tilt against the other ankle.', 'Measurements 16.15.'],
        ['Normal plain film but doubt about syndesmosis', 'CT or MRI; plain-film criteria have low sensitivity.', 'Measurements 16.1.']
      ], 'Measurements in Musculoskeletal Radiology ch. 16.')
    ] }
  ]
});

export const radFootAngles = pack({
  id: 'rad-foot-angles-guide', title: 'Foot Angles: Boehler, Calcaneal Pitch, Hindfoot, Hallux Valgus, IMA and DMAA', place: 'radFoot', updated: '2026-12-25',
  summary: 'The home page for foot angles: calcaneal fracture angle, pitch for flat or cavus foot, hindfoot angle, hallux valgus, intermetatarsal and distal articular angle, talonavicular coverage',
  aliases: ['boehler angle', 'bohler angle', 'gissane angle', 'calcaneal pitch', 'hallux valgus angle', 'intermetatarsal angle', 'dmaa', 'talocalcaneal angle', 'flatfoot xray', 'cavus foot xray', 'philip fowler angle', 'haglund', 'talonavicular coverage angle', 'meary angle', 'foot measurements'],
  badges: ['Measurements ch. 15, 16', 'Tool'],
  basis: 'Measurements in Musculoskeletal Radiology ch. 16 (Kerkhoffs et al.) 16.5 to 16.10, 16.16, p. 642; ch. 15 (Roberts) for children',
  tagline: 'Weight-bearing films. Lateral: Boehler and pitch for the calcaneus and arch. AP: hallux valgus angle, intermetatarsal angle and DMAA before a bunion operation.',
  stats: [
    ['< 20°', 'Boehler’s angle that usually indicates a compression fracture of the posterior facet (normal range 22 to 48°)', 'op', 'Measurements 16.5.'],
    ['10 to 20°', 'Normal calcaneal pitch (under 10° flat foot; over 20° cavus)', 'info', 'Measurements 16.6.'],
    ['< 15° / < 10°', 'Hallux valgus angle / intermetatarsal angle: normal limits', 'info', 'Measurements 16.8 and 16.10.']
  ],
  look: [
    ['Weight-bearing films: lateral with both malleoli superimposed, and a dorsoplantar view with the beam angled to the base of the metatarsals.', 'Measurements 16.6 to 16.8.'],
    ['Check the film is not rotated: on the DP view the 2nd to 5th metatarsal bases overlap and the joint spaces are open.', 'Measurements 16.8.']
  ],
  act: [
    ['Calcaneal fracture: Boehler’s angle against the other foot, and Gissane’s angle for intra-articular displacement.', 'Measurements 16.5 and 15.17.'],
    ['Flat foot or cavus foot: calcaneal pitch and lateral talocalcaneal angle.', 'Measurements 16.6 and p. 642.'],
    ['Bunion planning: hallux valgus angle, intermetatarsal angle and DMAA decide the type of osteotomy.', 'Measurements 16.7, 16.8, 16.10.']
  ],
  flags: [['The book prints no normal adult talus-first metatarsal (Meary) angle. In children the angle falls from about 15° to about 10° as the arch forms; positive means planovalgus, negative cavus.', 'Measurements 15.9.']],
  numbers: ['Boehler 22 to 48° (mean about 32 to 33°); under 20° = compression', 'Calcaneal pitch 10 to 20°', 'Lateral talocalcaneal angle 30 to 50° (mean 35°)', 'Hallux valgus angle under 15°; intermetatarsal under 10° (average 9°); DMAA under 10° (average 7°)', 'Talonavicular coverage angle: about 10° normal, about 22° in flatfoot'],
  key: [
    ['Boehler’s angle: the angle between the anterior process, the posterior facet peak and the tuberosity. Under 20° usually means a compression fracture of the posterior facet; use it to judge reconstruction.', 'Measurements 16.5.'],
    ['Gissane’s angle looks at the posterior and middle facets, and is claimed to be more specific for intra-articular displacement than Boehler’s angle. The book prints no limits for it.', 'Measurements 15.17.'],
    ['Calcaneal pitch decides flat foot against cavus foot: under 10° is planus, over 20° is cavus.', 'Measurements 16.6.'],
    ['Hallux valgus angle over 15° is hallux valgus. The intermetatarsal angle is normally under 10° and the DMAA under 10°. Together they choose the surgical strategy.', 'Measurements 16.7, 16.8, 16.10.'],
    ['Talonavicular coverage angle rises as the forefoot abducts: about 10° in normal feet, about 22° in adult flatfoot with posterior tibial tendon dysfunction.', 'Measurements 16.16.']
  ],
  glance: [
    cards('Which angle, which question', ['Compass', 'Boehler, Gissane', 'Calcaneal fracture', 'op'], ['Compass', 'Calcaneal pitch, hindfoot angle', 'Flat or cavus foot', 'info'], ['Compass', 'HVA, IMA, DMAA', 'Bunion planning', 'op'], ['Compass', 'Talonavicular coverage', 'Flatfoot, PTT dysfunction', 'info']),
    dodont(['Take weight-bearing films', 'Compare Boehler with the other foot', 'Check IMA and DMAA before choosing a bunion osteotomy'], ['Use Boehler’s angle alone with a combined fracture', 'Measure on a rotated DP film', 'Quote a normal Meary angle from this book'])
  ],
  mistakes: [
    ['Relying on Boehler’s angle alone', 'It can mislead in combined extra- and intra-articular fractures.', 'Add Gissane’s angle and CT (Measurements 15.17).'],
    ['Measuring hallux valgus on a rotated or non-weight-bearing film', 'Rotation changes the apparent angles and spacing of the metatarsals.', 'Weight-bearing DP with overlap of the 2nd to 5th metatarsal bases (Measurements 16.8).'],
    ['Ignoring the DMAA', 'An excessive valgus tilt of the articular surface needs an osteotomy of its own.', 'Measure it before choosing the correction (Measurements 16.7).']
  ],
  from: 'Measurements in Musculoskeletal Radiology ch. 15 (Roberts A) and ch. 16 (Kerkhoffs GMMJ et al.)',
  refs: ['rad-meas-15', 'rad-meas-16'],
  verify: [
    'Read: 16.5 to 16.8, 16.10, 16.16; p. 642 for the talocalcaneal angle, Philip-Fowler angle and the 5th metatarsal base height; 15.5, 15.9, 15.17 for children. PDF pages of ch. 15 and 16 are printed + 4, not + 8.',
    'No adult normal for the talus-first metatarsal (Meary) angle and no limits for Gissane’s angle are printed in the opened sources, so none is shown. Tips and Tricks (intra-operative) mentions Meary only in passing.',
    'Boehler’s normal range of 22 to 48° (p. 642) and the measured means (about 32 to 33°, range 21 to 47°) are both printed; the under-20° compression mark is the usual clinical threshold.',
    'Treatment of hallux valgus, flatfoot and calcaneal fractures is on the Foot and Ankle and Trauma pages when written; children’s foot (clubfoot) angles are not covered here.'
  ],
  parts: [
    { id: 'calcaneus', title: 'The lateral foot: calcaneus and arch', blocks: [
      quickFig('rad-ft-boehler', 'Boehler’s angle on the lateral calcaneum.', MEASURE_FIG('16.16', '642')),
      facts(
        ['Boehler’s angle: normal range 22 to 48° (mean about 32 to 33° in men and women, no difference between right and left). Under 20° usually indicates a compression fracture of the posterior facet.', 'Measurements 16.5 and p. 642.'],
        ['Calcaneal pitch: 10 to 20°. Under 10° = pes planus; over 20° = pes cavus.', 'Measurements 16.6.']
      )
    ], more: [
      quickFig('rad-ft-cpa', 'Calcaneal pitch angle: the plantar surface of the calcaneus against the horizontal.', MEASURE_FIG('16.15', '642')),
      quickFig('rad-ft-ltca', 'Lateral talocalcaneal angle (CA and CTA).', MEASURE_FIG('16.14', '642')),
      facts(
        ['Lateral talocalcaneal angle: normal 30 to 50°, mean 35°. Under 30° = varus hindfoot; over 50° = valgus.', 'Measurements p. 642.'],
        ['Philip-Fowler angle normal 44 to 69°; over 75° produces a prominent superior calcaneal tuberosity (Haglund deformity). 5th metatarsal base height 2.3 to 3.8 cm.', 'Measurements p. 642.'],
        ['In children the talus-first metatarsal angle falls from about 15° to about 10° as the arch forms.', 'Measurements 15.9.']
      ),
      link('/tools/rad-foot-check', 'Check your numbers: foot angles tool')
    ] },
    { id: 'forefoot', title: 'The AP foot: hallux valgus, IMA, DMAA', blocks: [
      quickFig('rad-ft-hva', 'Weight-bearing AP: hallux valgus angle (a) and hallux interphalangeal angle (b).', MEASURE_FIG('16.33', '661')),
      facts(
        ['Hallux valgus angle: normal under 15° (about 8° ± 3° in children). Over 15° is hallux valgus.', 'Measurements 16.8 and 15.5.'],
        ['Intermetatarsal angle 1-2: normal under 10° (range 8 to 11°, average about 9°).', 'Measurements 16.10.'],
        ['DMAA: under 10° (average 7°). Excessive valgus tilt of the articular surface needs an osteotomy.', 'Measurements 16.7.']
      )
    ], more: [
      quickFig('rad-ft-ima', 'Hallux valgus angle (HVA), hallux interphalangeal angle and the 1-2 intermetatarsal angle (IMA).', MEASURE_FIG('16.26', '648')),
      quickFig('rad-ft-dmaa', 'Proximal and distal articular set angles (PASA and DASA) of the first metatarsal.', MEASURE_FIG('16.27', '648')),
      quickFig('rad-ft-tnca', 'Talonavicular coverage angle on the weight-bearing AP foot.', MEASURE_FIG('16.46', '676')),
      facts(
        ['Talonavicular coverage angle: about 10° in normal feet and 22° in adult flatfoot with posterior tibial tendon dysfunction.', 'Measurements 16.16.'],
        ['Hallux valgus deformity: incongruent joint if the angle is under 20° deviated; over 20° subluxed.', 'Measurements 16.7 (text of Fig. 16.28).']
      ),
      link('/topic/rad-ankle-lines-guide', 'Ankle film: clear spaces and stress views')
    ] },
    { id: 'which', title: 'Which one, and when', blocks: [
      ifthen('Which one, and when', [
        ['Calcaneal fracture', 'Lateral: Boehler’s angle against the other foot; CT for intra-articular displacement.', 'Measurements 16.5.'],
        ['Flat foot or cavus foot', 'Weight-bearing lateral: calcaneal pitch and lateral talocalcaneal angle; talonavicular coverage on the AP.', 'Measurements 16.6, 16.16.'],
        ['Bunion before surgery', 'Weight-bearing DP: HVA, IMA and DMAA.', 'Measurements 16.7, 16.8, 16.10.'],
        ['Posterior heel pain with a prominent tuberosity', 'Philip-Fowler angle and calcaneal pitch.', 'Measurements p. 642.']
      ], 'Measurements in Musculoskeletal Radiology ch. 15 and 16.')
    ] }
  ]
});
