import { GRAINGER_FIG, MEASURE_FIG } from '../courtesy';
import { cards, dodont, facts, ifthen, link, pack, quickFig, warn } from './kit';

export const radChildFracture = pack({
  id: 'rad-child-fracture-guide', title: 'The Child’s Injury Film: Growth Plate, Incomplete Fractures and Suspected Abuse', place: 'radChildren', updated: '2026-12-25',
  summary: 'What differs on a child’s radiograph: elastic bone (buckle, greenstick, bowing), the growth plate and Salter-Harris, avulsion of apophyses, and when to think of non-accidental injury: skeletal survey, classic metaphyseal lesion, rib and long-bone patterns, and normal mimics',
  aliases: ['paediatric fracture xray', 'buckle greenstick plastic bowing', 'physeal injury', 'salter harris xray', 'apophyseal avulsion', 'non accidental injury', 'child abuse skeletal survey', 'classic metaphyseal lesion', 'bucket handle fracture', 'corner fracture', 'posterior rib fracture', 'metaphyseal collar normal', 'physiological periosteal reaction infant', 'toddler fracture'],
  badges: ['Grainger ch. 74'],
  basis: 'Grainger & Allison’s Diagnostic Radiology, ch. 74 (Paediatric musculoskeletal trauma and the radiology of nonaccidental injury; Rosendahl, Chateil, Johnson, Martin)',
  tagline: 'A child’s weakest link is the growth plate, not the ligament. And no single fracture proves abuse: the story, the age and the pattern do.',
  stats: [
    ['Up to 15%', 'Of tubular bone fractures in children involve the growth plate', 'info', 'Grainger ch. 74.'],
    ['74% / 16%', 'Multiple fractures in abused children against non-abused children', 'op', 'Grainger ch. 74.'],
    ['Under 2 years', 'Skeletal survey recommended by ACR and RCR when abuse is suspected', 'op', 'Grainger ch. 74.']
  ],
  look: [
    ['Take AP and lateral films including the joint above and below: rotation is judged from the joints, and dislocation without fracture is possible.', 'Grainger ch. 74.'],
    ['Look at the physis and apophysis: in a child, injuries that tear a ligament in an adult often break the plate or avulse the apophysis.', 'Grainger ch. 74.'],
    ['Do not mistake normal ossification centres, an unfused apophysis, or a metaphyseal collar for fracture.', 'Grainger ch. 74.']
  ],
  act: [
    ['Name the Salter-Harris type. A higher grade has more risk of growth arrest, bony bar, malunion and avascular necrosis (femoral neck, radial neck, scaphoid).', 'Grainger ch. 74.'],
    ['Fracture does not fit the story, or the account keeps changing: raise abuse early, talk directly to the referring doctor and the child protection lead.', 'Grainger ch. 74.'],
    ['If in doubt about a lesion, get a second opinion from a paediatric radiologist experienced in NAI.', 'Grainger ch. 74.']
  ],
  flags: [['Child under 2 with suspected abuse: skeletal survey including skull films. Brain CT for any infant with evidence of abuse. Bone scan only where the survey is equivocal and the department is experienced in infants.', 'Grainger ch. 74 (ACR and RCR guidance as printed).']],
  numbers: ['Salter-Harris type II is about 75% of physeal fractures; type V under 1%', 'Femoral fracture: about 1 in 3 abused', 'Humeral fracture under 3 years: about 1 in 2 abused'],
  key: [
    ['Incomplete fractures are the child’s pattern: buckle (compression), greenstick, plastic bowing. A plastic deformity can look normal on the first film and show periosteal reaction later.', 'Grainger ch. 74.'],
    ['The zone of provisional calcification is the weakest point in the growing skeleton, weaker than the ligaments. Salter-Harris splits it into five types; the first film plus MRI shows the physis when doubtful.', 'Grainger ch. 74.'],
    ['No fracture is pathognomonic for abuse. A classic metaphyseal lesion is a strong predictor, especially in a non-mobile infant under 12 months, but the literature is inconclusive.', 'Grainger ch. 74.'],
    ['The mechanism hint: spiral = twist, oblique = levering (lifting by a limb), transverse = direct blow, buckle or greenstick = compression from a fall.', 'Grainger ch. 74.'],
    ['Posterior rib fractures come from a bidirectional squeeze of the chest, with the vertebra as fulcrum. Fractures from CPR are uncommon and lateral or anterior.', 'Grainger ch. 74.']
  ],
  glance: [
    cards('Pattern, what to think', ['Ruler', 'Buckle, greenstick', 'Compression fall', 'ok'], ['Ruler', 'Physeal fracture', 'Grade it', 'warn'], ['Target', 'Corner or bucket-handle metaphysis', 'Abuse concern', 'op'], ['Target', 'Posterior rib, multiple ages', 'Abuse concern', 'op']),
    dodont(['Include the joint above and below', 'Compare with the other side if unsure', 'Ask for the story and match it to the film'], ['Call a metaphyseal collar a fracture', 'Name abuse from one finding alone', 'Use MRI or ultrasound as the primary test for abuse'])
  ],
  mistakes: [
    ['Calling a normal metaphyseal collar or step-off a corner fracture', 'A thin step in the metaphysis is a normal growth variant; after 15 months bow legs can also fragment the metaphysis.', 'Check against the age, compare the other side, and ask a paediatric radiologist when in doubt (Grainger ch. 74).'],
    ['Reading periosteal new bone in a 1 to 4 month old as injury', 'Up to 35% of infants at this age show physiological periosteal new bone on long bones.', 'True subperiosteal new bone from occult fracture or gripping is confined to the diaphysis and never reaches the metaphysis (Grainger ch. 74).'],
    ['Missing the second injury', 'Rib fractures can be missed on a slightly poor film and old fractures coexist with new ones.', 'Do the full survey and compare fracture ages (Grainger ch. 74).']
  ],
  from: 'Grainger & Allison’s Diagnostic Radiology ch. 74 (Paediatric musculoskeletal trauma and nonaccidental injury)',
  refs: ['rad-gr-74'],
  verify: [
    'Read: Grainger ch. 74 introduction, physeal injuries, avulsion, shoulder and humerus start, nonaccidental injury sections through metaphyseal lesions and long bone fractures. Regional fractures (elbow, forearm, hip, ankle) were not read, nor the cervical spine and brain sections in full.',
    'Skeletal survey guidance is the chapter’s summary of ACR and RCR advice; local policy and the current guideline must be checked.',
    'Fracture dating (Table 74.3) is not reproduced because dating evidence is sparse, as the chapter says.',
    'Medicolegal reporting rules differ by country; none are given.'
  ],
  parts: [
    { id: 'growth', title: 'The growth plate', blocks: [
      facts(
        ['An epiphysis adds to length; an apophysis does not. In early childhood much of the epiphysis is cartilage and is invisible on the film.', 'Grainger ch. 74.'],
        ['Most physeal fractures come from shear or avulsion stress. Avulsions are common around the pelvis and elbow; repeated traction gives apophysitis, such as little leaguer’s elbow.', 'Grainger ch. 74.'],
        ['MRI can show the cartilage and physis when films are normal but suspicion remains.', 'Grainger ch. 74.']
      ),
      link('/classifications/salter-harris', 'Salter-Harris classification')
    ], more: [] },
    { id: 'abuse', title: 'When the film suggests abuse', blocks: [
      quickFig('rad-ch-cml', 'Classic metaphyseal lesions: corner (thick rim only), bucket-handle (a thick rim projected away from the shaft) and thin disc with thick rim.', GRAINGER_FIG('74.34', '1956')),
      facts(
        ['Classic metaphyseal lesion: microfractures through the immature primary spongiosa from shearing forces in violent handling or shaking. Mostly distal femur, tibia and proximal humerus. Small ones heal in 4 to 8 weeks without callus.', 'Grainger ch. 74.'],
        ['Long bone fractures are about a third of abuse cases; they count for more when multiple, of different ages or bilateral. Midshaft fractures favour abuse; supracondylar fractures are usually accidental.', 'Grainger ch. 74.'],
        ['Rare fractures in a non-walking child (scapula acromion, sternum, spine, pelvis, fingers) need an explanation.', 'Grainger ch. 74.']
      )
    ], more: [
      quickFig('rad-ch-collar', 'Normal metaphyseal irregularity and “collar” (arrows) in a 19-month-old (A) and an 8-month-old (B): not injuries.', GRAINGER_FIG('74.35', '1956')),
      warn('Periosteal new bone in infants aged 1 to 4 months is normal in up to 35%. Healing fractures with radiographs: use serial films, as dating methods are weak.')
    ] },
    { id: 'which', title: 'Which one, and when', blocks: [
      ifthen('Which one, and when', [
        ['Child fracture, plain story', 'AP and lateral including the joints above and below.', 'Grainger ch. 74.'],
        ['Normal film, tender over the physis', 'Repeat film or MRI for physeal injury.', 'Grainger ch. 74.'],
        ['Abuse suspected, age under 2', 'Skeletal survey with skull films; brain CT for an infant with evidence of abuse.', 'Grainger ch. 74.'],
        ['Survey equivocal, concern persists', 'Bone scan, in a centre experienced with infants; repeat survey per local policy.', 'Grainger ch. 74.']
      ], 'Grainger ch. 74.')
    ] }
  ]
});

export const radChildFoot = pack({
  id: 'rad-child-foot-guide', title: 'The Child’s Foot Film: Clubfoot Angles, Flatfoot, Hallux Valgus, Metatarsus Adductus', place: 'radChildFoot', updated: '2026-12-25',
  summary: 'How to read a child’s foot film in order (tibia to hindfoot, hindfoot to midfoot, midfoot to forefoot), the two reference lines, the printed normal and clubfoot angles, and the angles for flatfoot, adolescent hallux valgus and metatarsus adductus',
  aliases: ['clubfoot xray', 'ctev angles', 'kite angle', 'talocalcaneal angle child', 'tibiocalcaneal angle', 'midtalar line midcalcaneal line', 'metatarsus adductus angle', 'adolescent hallux valgus angle', 'paediatric flatfoot xray', 'pes planus child', 'cavovarus foot xray', 'weight bearing foot xray child'],
  badges: ['Measurements ch. 15'],
  basis: 'Measurements in Musculoskeletal Radiology, ch. 15 (Foot and ankle: paediatric measurements; A. Roberts)',
  tagline: 'Two lines, two views, one order: tibia to hindfoot, hindfoot to midfoot, midfoot to forefoot. Then compare with Table 15.1.',
  stats: [
    ['< 15°', 'AP talocalcaneal angle in clubfoot (normal 15 to 40°)', 'op', 'Measurements 15, Table 15.1.'],
    ['> 90°', 'Lateral tibiocalcaneal angle in clubfoot (normal 60 to 90°)', 'op', 'Measurements 15, Table 15.1.'],
    ['> 15°', 'Hallux valgus angle that is pathological in the adolescent (mean 8° ± 3°)', 'warn', 'Measurements 15.5.']
  ],
  look: [
    ['Weight-bearing films; in infants simulate it by dorsiflexion stress. The AP is taken standing with the beam angled 15° from behind; the lateral with the tibia perpendicular to the cassette.', 'Measurements 15.1.'],
    ['Draw the midcalcaneal line (parallel to the lateral calcaneal cortex, usually meeting the base of the 4th metatarsal) and the midtalar line (parallel to the medial talar cortex, usually through the base of the 1st metatarsal). What matters is where they meet the metatarsal bases, not the shafts.', 'Measurements 15.2.'],
    ['The navicular should line up with the talus. The foot is not fully ossified: only talus and calcaneus in the newborn, and the navicular is last at 2 to 3 years, but ossification does not change how the lines are drawn.', 'Measurements 15.2 and 15.2 (clubfoot).']
  ],
  act: [
    ['Hindfoot first: valgus enlarges the AP talocalcaneal angle, varus shrinks it as the bones go parallel. Equinus, calcaneus and cavus are judged on the lateral.', 'Measurements 15.2.'],
    ['In clubfoot, the film shows hindfoot equinus and varus, midfoot cavus, and forefoot adduction. The first ray sits plantarflexed to the talar axis and must be lifted first in Ponseti reduction.', 'Measurements 15.2.'],
    ['Flatfoot: flexible against rigid is a clinical decision (does the arch rise on tiptoe), not a radiographic one. Rigid flatfoot usually has underlying pathology.', 'Measurements 15.2.']
  ],
  flags: [['The AP talocalcaneal (Kite) angle is a weak outcome measure in treated clubfoot: the angled talar neck gave a mean 15° error against CT in 75% of cases.', 'Measurements 15.2, citing Ippolito 2004.']],
  numbers: ['AP TCA 15 to 40° (clubfoot under 15°)', 'AP talus to 1st metatarsal 0 to 20° (clubfoot under 0°)', 'Lateral TCA 25 to 45° (clubfoot under 25°)', 'Tibiocalcaneal 60 to 90° (clubfoot over 90°)'],
  key: [
    ['Normal angles move with age: the AP talocalcaneal angle is 30 to 50° in infancy and 20 to 40° after age 5, because the talus reorients as the child grows.', 'Measurements 15.2, citing Vanderwilde 1988.'],
    ['Ponseti casting gives good results in over 95% of clubfeet; starting in the first month of life gives a better result.', 'Measurements 15.2.'],
    ['Pes planus: the talus loses its support and points down on the lateral; the navicular subluxes laterally on the AP and the talocalcaneal angle rises.', 'Measurements 15.2.'],
    ['Metatarsus adductus is benign in the natural history. The radiographic angle mainly documents resolution or the forefoot component of clubfoot.', 'Measurements 15.6.']
  ],
  glance: [
    cards('Which line, what it reads', ['Ruler', 'AP talocalcaneal', 'Hindfoot varus or valgus', 'info'], ['Ruler', 'Lateral talocalcaneal', 'Parallel bones = varus', 'info'], ['Ruler', 'Tibiocalcaneal', 'Equinus over 90°', 'warn'], ['Ruler', 'Metatarsus adductus', 'Forefoot on midfoot', 'info']),
    dodont(['Use weight-bearing or simulated weight-bearing films', 'Read the lines against the metatarsal bases', 'Use age-matched values'], ['Judge flatfoot flexibility from the film', 'Use Kite angle alone to judge treated clubfoot', 'Operate on an angle for metatarsus adductus'])
  ],
  mistakes: [
    ['Reading the talus as deviated when the foot is abducted beneath it', 'In hindfoot valgus the talus sits where it should; the calcaneus and the rest of the foot are abducted.', 'Compare the lines at the metatarsal bases (Measurements 15.2).'],
    ['Using the AP talocalcaneal angle to judge a treated clubfoot', 'The angled talar neck makes the film angle unreliable.', 'Use the lateral view, clinical function, and ultrasound or MRI of the cartilaginous bones when needed (Measurements 15.2).'],
    ['Treating metatarsus adductus by its angle', 'Old extensive surgery gave poor results and the course is benign.', 'Document and watch (Measurements 15.6).']
  ],
  from: 'Measurements in Musculoskeletal Radiology ch. 15 (A. Roberts)',
  refs: ['rad-meas-15'],
  verify: [
    'Read: Measurements ch. 15 sections 15.1 to 15.7 (printed 595 to 611; pdf = printed + 5 for this chapter). Sections 15.8 to 15.17 (lateral talar-first metatarsal, calcaneal-horizontal, ultrasound, AP talar-first metatarsal and others) were only skimmed.',
    'Table 15.1 and the running text differ in places: the text also describes the talus-first metatarsal angle as 0 to −20° with age-dependent values. The tool uses Table 15.1.',
    'No sliding scale of normal values by year of age was transcribed; the book has such tables (15.7, 15.13) and they should be used for toddlers.',
    'Plain-film views for hindfoot (Harris) and CT of clubfoot are not covered.'
  ],
  parts: [
    { id: 'lines', title: 'The two lines and the order of reading', blocks: [
      quickFig('rad-ch-normalfoot', 'Normal foot: lateral and AP relationships (midtalar and midcalcaneal lines, angles A and B).', MEASURE_FIG('15.2', '597')),
      facts(
        ['Read in this order: tibia to hindfoot, hindfoot to midfoot, midfoot to forefoot. You need both an AP and a lateral view.', 'Measurements 15.2.'],
        ['Talus: the only foot bone with no muscle attached, so deformities from neuromuscular disease (cerebral palsy, spinal dysraphism, arthrogryposis) act on it indirectly.', 'Measurements 15.2.']
      )
    ], more: [] },
    { id: 'ctev', title: 'Clubfoot: what the angles show', blocks: [
      quickFig('rad-ch-ctev', 'Clubfoot: the lateral and AP lines run parallel; the midtalar line passes lateral to the first metatarsal base.', MEASURE_FIG('15.10', '611')),
      facts(
        ['Table 15.1: AP talocalcaneal 15 to 40° (clubfoot under 15°), AP talus to first metatarsal 0 to 20° (under 0°), lateral talocalcaneal 25 to 45° (under 25°), lateral tibiocalcaneal 60 to 90° (over 90°).', 'Measurements 15, Table 15.1.']
      ),
      link('/tools/rad-child-foot-check', 'Child’s foot angle checker')
    ], more: [
      facts(['MRI helps in surgically treated clubfoot because it shows cartilage, and the navicular, which ossifies last. Ultrasound can also give reproducible views.', 'Measurements 15.3 and 15.2.'])
    ] },
    { id: 'forefoot', title: 'Hallux valgus and metatarsus adductus', blocks: [
      quickFig('rad-ch-hva', 'Hallux valgus angle on the weight-bearing AP film: first metatarsal axis against proximal phalanx axis.', MEASURE_FIG('15.8', '607')),
      facts(
        ['Over 15° is pathological in the adolescent. In 18 typical children the mean was 8° (SD 3°).', 'Measurements 15.5.'],
        ['Metatarsus adductus angle: second metatarsal axis against the perpendicular to the midfoot line; normal 10 to 20° (Engel method 13 to 23°).', 'Measurements 15.6.']
      )
    ], more: [
      quickFig('rad-ch-maa', 'Metatarsus adductus angle: the axis of the second metatarsal (A-B) and the perpendicular on the midfoot line (B-C).', MEASURE_FIG('15.9', '608')),
      link('/topic/rad-foot-angles-guide', 'Adult foot angles: Böhler, pitch, hallux valgus')
    ] },
    { id: 'which', title: 'Which one, and when', blocks: [
      ifthen('Which one, and when', [
        ['Clubfoot at diagnosis', 'Clinical assessment first; films are not needed to start casting.', 'Measurements 15.2: Ponseti begins in the first month.'],
        ['Hindfoot position after treatment', 'Weight-bearing lateral and AP; do not rely on the Kite angle alone.', 'Measurements 15.2.'],
        ['Flat foot in a child', 'Clinical test for flexibility; film if rigid or painful.', 'Measurements 15.2.'],
        ['Cartilage anatomy matters (infant, after surgery)', 'MRI under sedation or ultrasound.', 'Measurements 15.2 and 15.3.']
      ], 'Measurements ch. 15.')
    ] }
  ]
});
