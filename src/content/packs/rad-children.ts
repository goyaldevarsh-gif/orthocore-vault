import { GRAINGER_FIG } from '../courtesy';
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
