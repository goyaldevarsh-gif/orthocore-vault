import { KOVAL_CH, MCRAE_FIG, RWC9_CH } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, p, pack, quickFig, sequence, table, warn } from './kit';

const P = (fig: string, page: string) => MCRAE_FIG(23, 'Principles of paediatric trauma', fig, page);
const U = (fig: string, page: string) => MCRAE_FIG(24, 'Upper limb paediatric trauma', fig, page);

export const traumaPaedsPrinciples = pack({
  id: 'trauma-paeds-principles-guide', title: 'Child Fractures: Growth Plate, Remodelling, Abuse', place: 'traumaPaedsPrinc', updated: '2026-12-24',
  summary: 'Paediatric fracture principles: physis, Salter-Harris and Peterson, torus and greenstick, remodelling, reading child X-rays, nerves and vessels, non-accidental injury, toddler fracture',
  aliases: ['paediatric fracture', 'child fracture', 'growth plate', 'physis', 'Salter-Harris', 'Peterson', 'Thurston Holland', 'torus fracture', 'buckle fracture', 'greenstick', 'plastic deformation', 'remodelling', 'Hueter-Volkmann', 'growth arrest', 'bony bar', 'Langenskiold', 'epiphysiodesis', 'non-accidental injury', 'child abuse', 'toddlers fracture', 'limping child', 'three-point moulding'],
  badges: ['Rockwood children ch. 2', 'McRae ch. 23', 'Handbook ch. 42'],
  basis: 'McRae 4e ch. 23 (Principles of paediatric trauma) and Handbook of Fractures 6e ch. 42. Cross-checked against Rockwood and Wilkins children 9e ch. 2 and the Handbook of Fractures 6e (see the cross-check sections)',
  tagline: 'A child is not a small adult: the growth plate is the weak link, bones bend before they break, and most fractures heal and remodel in a cast.',
  stats: [
    ['About 2%', 'Of physeal fractures end in premature growth arrest', 'info', 'McRae ch. 23, physeal injuries.'],
    ['5 days', 'Limit for gentle manipulation of a displaced Salter-Harris I or II fracture (Handbook: 5 to 7 days)', 'warn', 'McRae ch. 23; Handbook ch. 42.'],
    ['1 degree a month', 'Angular deformity can correct at about this speed', 'info', 'McRae ch. 23, extent of remodelling.'],
    ['18 to 24 months', 'Follow-up of fractures at high risk of growth arrest', 'op', 'McRae ch. 23, follow-up of physeal injuries.']
  ],
  look: [
    ['Pain, swelling and refusal to use the limb. Palpate for the exact point of tenderness; a lucent line on film is not a fracture if that spot is not tender.', 'McRae ch. 23, interpreting radiographs.'],
    ['Pulses are hard to feel in small children: judge colour, warmth and capillary refill. Test nerves by the rock, paper, scissors, OK signs.', 'McRae ch. 23, neurovascular complications.'],
    'Ask who saw the injury and when, and think of abuse'
  ],
  act: [
    ['Reduce, hold and move as in adults, but most fractures go in a cast. Include the joint above and below.', 'McRae ch. 23; Handbook ch. 42.'],
    ['Salter-Harris I and II: cast, or gentle manipulation within 5 days. III and IV: refer for exact reduction that does not cross the physis.', 'McRae ch. 23, early management of physeal injuries.'],
    ['Any suspicion of abuse: keep the child in hospital and call senior and safeguarding help.', 'McRae ch. 23, non-accidental injury.']
  ],
  flags: [
    ['Salter-Harris III, IV, V and VI, high-energy physeal fractures, distal femur and proximal tibia physeal fractures need 18 to 24 months of follow-up.', 'McRae ch. 23.'],
    ['Delayed presentation, a story that does not fit, a femur fracture in a child who cannot walk, a corner or bucket-handle metaphyseal fracture: think non-accidental injury.', 'McRae ch. 23; Handbook ch. 42.']
  ],
  numbers: ['Salter-Harris II is the commonest type', 'Remodelling about 1 degree a month; poor for rotation', 'Do not remanipulate a physeal fracture after 5 to 7 days'],
  key: [
    ['The physis is weaker than the bone and ligaments around it; a fracture through the hypertrophic and provisional calcification zones usually heals well.', 'McRae ch. 23, physeal injuries.'],
    ['Torus fractures are stable; greenstick and complete fractures are unstable but the periosteum on the compressed side lets you reduce and mould.', 'McRae ch. 23, fracture stability.'],
    ['Rotational deformity does not remodel: correct it.', 'McRae ch. 23; Handbook ch. 42.']
  ],
  glance: [
    cards('Salter-Harris (SALTER)', ['I', 'Straight across the physis', 'Cast; may be X-ray normal', 'info'], ['II', 'Above: metaphyseal Thurston Holland fragment', 'Commonest', 'info'], ['III', 'Lower: into the joint', 'Exact reduction', 'warn'], ['IV', 'Through: metaphysis, physis, epiphysis', 'Exact reduction', 'warn'], ['V', 'Eradication: crush', 'Growth arrest risk', 'op'], ['VI', 'Ring of Ranvier: abrasion', 'Open-fracture care', 'op']),
    cards('Bone bends before it breaks', ['Elastic', 'Springs back', 'No fracture', 'info'], ['Plastic', 'Stays bent', 'Cortex intact', 'info'], ['Torus', 'Buckle on compression side', 'Stable', 'info'], ['Greenstick', 'Far cortex also fails', 'Unstable but periosteal hinge', 'warn'], ['Complete', 'Both cortices', 'Periosteum on compressed side usually intact', 'warn']),
    sequence('Child fracture', 'Analgesia, look for abuse', 'X-ray: point of tenderness', 'Pulses by colour, nerves by signs', 'Cast incl. joints above and below', 'Physeal III to VI: long follow-up'),
    dodont(['Stay within 5 days to manipulate a physis', 'Cast joint above and below', 'Check for abuse'], ['Manipulate a physeal fracture after 5 to 7 days', 'Cross the physis with threaded pins', 'Accept rotational deformity'])
  ],
  mistakes: [
    ['Late manipulation of a physeal fracture', 'It raises the chance of damage and growth arrest.', 'After 5 days accept the position and wait for remodelling (McRae ch. 23).'],
    ['Missing abuse', 'Child abuse is not volunteered.', 'Take a careful history, check the records, examine fully, admit and escalate (McRae ch. 23).'],
    ['Reading a normal growth line as a fracture', 'Physes and ossific nuclei look like lucent lines.', 'Correlate with tenderness and use a radiograph atlas (McRae ch. 23).']
  ],
  from: 'McRae 4e ch. 23; Handbook of Fractures 6e ch. 42.',
  refs: ['rwc9-ch2', 'koval-hof6', 'mcrae4-c23'],
  verify: ['ATLS is not among our sources.', 'McRae ch. 23 and Handbook of Fractures 6e ch. 42 were used. The time limit for manipulating physeal fractures is 5 days in McRae and 5 to 7 days in the Handbook; both are shown. The limping child table of McRae was not copied.', 'Rockwood and Wilkins children 9e ch. 2 was read for the key facts in the Rockwood section; where it differs from McRae both numbers are shown. Not every sentence of the chapter was compared.'],
  parts: [
    { id: 'physis', title: 'The growth plate', refs: ['mcrae4-c23', 'koval-hof6'], blocks: [
      quickFig('tr-pd-sh', 'Salter-Harris classification of physeal fractures, types I to VI.', P('23.3', '563')),
      fig('tr-pd-physis', 'Structure of the growth plate: reserve, proliferative, hypertrophic, provisional calcification and maturation zones; rings of Lacroix and Ranvier.', P('23.1', '562')),
      fig('tr-pd-arrest', 'Partial growth arrest leads to progressive angular deformity.', P('23.2', '562')),
      fig('tr-pd-sh1', 'Salter-Harris type I injury.', P('23.4', '563')),
      fig('tr-pd-sh2', 'Salter-Harris type II injury.', P('23.5', '563')),
      fig('tr-pd-sh3', 'Salter-Harris type III injury.', P('23.6', '564')),
      fig('tr-pd-sh4', 'Salter-Harris type IV injury.', P('23.7', '564')),
      fig('tr-pd-sh4fix', 'Type IV injury fixed with a screw in the epiphysis that avoids the physis.', P('23.8', '565')),
      fig('tr-pd-sh3arrest', 'Type III injury of the medial malleolus with partial growth arrest and later osteotomy.', P('23.9', '566')),
      link('/classifications/salter-harris', 'Salter-Harris classification'),
      table('Salter-Harris and Peterson', ['Salter-Harris', 'Peterson', 'Pattern'], [
        ['I', 'III', 'Transphyseal'],
        ['II', 'II', 'Exits through the metaphysis (Thurston Holland fragment)'],
        ['III', 'IV', 'Exits through the epiphysis into the joint'],
        ['IV', 'V', 'Crosses epiphysis, physis and metaphysis'],
        ['V', '-', 'Crush injury, diagnosed later'],
        ['VI', 'VI', 'Loss of physis and epiphysis (lawnmower, road drag)'],
        ['-', 'I', 'Transverse metaphyseal fracture with a longitudinal extension to the physis']
      ], P('Text', '563') + ' ' + KOVAL_CH(42, 'Pediatric Orthopaedic Surgery: General Principles')),
      facts(
        ['Type I and II: cast, or gentle manipulation within 5 days; a transphyseal smooth k-wire passed once carries very little risk if the fracture is unstable.', 'McRae ch. 23, early management.'],
        ['Type III and IV: exact reduction (Handbook: under 1 to 2 mm); open reduction with fixation that does not cross the physis.', 'McRae ch. 23; Handbook ch. 42.'],
        ['Type V cannot be improved surgically; watch for arrest. Type VI: treat as an open fracture.', 'McRae ch. 23.']
      )
    ] },
    { id: 'choose', title: 'Which one, and when', refs: ['mcrae4-c23', 'koval-hof6'], blocks: [
      ifthen('Growth arrest', [
        ['Small peripheral bony bar (under 30% of the physis)', 'Excise it (Langenskiold) to let the physis grow evenly', 'McRae ch. 23.'],
        ['Large or central bar', 'Physeal ablation (epiphysiodesis) of what remains; sometimes of the other limb', 'McRae ch. 23.'],
        ['Established deformity', 'Osteotomy and fixation, or gradual correction with an external fixator', 'McRae ch. 23.']
      ]),
      ifthen('Fracture', [
        ['Undisplaced or minimal displacement', 'Cast', 'McRae ch. 23; Handbook ch. 42.'],
        ['Displaced type I or II within 5 days', 'Gentle manipulation, cast; pin if unstable', 'McRae ch. 23.'],
        ['Type III or IV, open fracture, vascular injury, compartment syndrome, or unstable', 'Operate (Handbook list)', 'Handbook ch. 42.'],
        ['Fracture cannot be held reduced', 'Splint and plan general anaesthesia for full relaxation', 'Handbook ch. 42.']
      ]),
      table('Acceptable deformity', ['Where', 'Rule', 'Source'], [
        ['Near a physis, plane of joint motion, young child', 'Large angulation accepted (proximal humerus 45 to 60 degrees)', 'Handbook ch. 42'],
        ['Midshaft radius or tibia', 'Bring within 10 degrees', 'Handbook ch. 42'],
        ['Rotation', 'Do not accept; it does not remodel', 'McRae ch. 23; Handbook ch. 42'],
        ['Age and site for good remodelling', 'At least 2 years before maturity, close to a fast physis (proximal humerus, distal femur, distal radius)', 'McRae ch. 23']
      ], P('Text', '567 to 569') + ' ' + KOVAL_CH(42, 'Pediatric Orthopaedic Surgery: General Principles'))
    ] },
    { id: 'types', title: 'Types of fracture and remodelling', refs: ['mcrae4-c23'], blocks: [
      fig('tr-pd-bend', 'Bending fractures: normal bone, torus, greenstick and complete fracture.', P('23.10', '567')),
      fig('tr-pd-moulding', 'Three-point moulding uses the intact periosteum on the compressed side.', P('23.11', '568')),
      fig('tr-pd-lenstab', 'Length-stable (transverse, short oblique) and length-unstable (comminuted, spiral) fractures.', P('23.12', '568')),
      fig('tr-pd-remodel', 'Remodelling of a distal radius and ulna malunion: bone formation, resorption and physeal realignment.', P('23.13', '568')),
      facts(
        ['Length-unstable fractures cannot be held out to length by plaster or elastic nails and often need other stabilisation.', 'McRae ch. 23, fracture stability.'],
        ['Hueter-Volkmann law: more pressure on one side of the physis slows growth there; less pressure speeds it. This realigns the physis best in the plane of the joint.', 'McRae ch. 23, remodelling.'],
        ['The apophysis is a secondary centre at a muscle or ligament attachment; avulsions occur at the elbow, pelvis and proximal femur.', 'McRae ch. 23.']
      )
    ] },
    { id: 'xray', title: 'Reading child X-rays and checking nerves', refs: ['mcrae4-c23'], blocks: [
      fig('tr-pd-growthline', 'Foot radiograph with a physiological growth line and a fracture line side by side.', P('23.14', '570')),
      fig('tr-pd-softtissue', 'Soft tissue swelling points to a lateral condyle fracture.', P('23.15', '570')),
      fig('tr-pd-nerves', 'Upper limb nerve examination: rock (median), paper (radial), scissors (ulnar), OK (anterior interosseous).', P('23.16', '571')),
      fig('tr-pd-toddler', 'Toddler fracture: a spiral fracture of the tibia in a child who limps.', P('23.17', '573')),
      facts(
        ['Ossific nuclei are smooth and rounded; physes are broad and well defined; fracture lines are sharp or angled.', 'McRae ch. 23, interpreting radiographs.'],
        ['A radiograph abnormality is unlikely to be an acute fracture if that spot is not tender.', 'McRae ch. 23.'],
        ['Acute ischaemia with big deformity needs urgent realignment under sedation.', 'McRae ch. 23, vascular injury.'],
        ['Limping child: well child, normal tests, no abuse concern and reliable carers are the criteria before discharge with advice.', 'McRae ch. 23, the limping child.']
      )
    ] },
    { id: 'nai', title: 'Non-accidental injury', refs: ['mcrae4-c23', 'koval-hof6'], blocks: [
      table('Warning signs', ['History', 'Examination', 'X-ray'], [
        ['Delayed presentation', 'Patterned or sharply defined bruising', 'Femur fracture in a non-ambulant child'],
        ['Story changes or does not fit the injury', 'Bruises of different ages', 'Skull fracture'],
        ['Many ED visits; child protection concerns in the records', 'Burns, especially small round burns', 'Rib fractures, especially several'],
        ['', 'Subconjunctival haemorrhage; intra-oral or genital injury; bite marks', 'Metaphyseal corner or bucket-handle fractures; old fractures']
      ], P('Text', '570 to 571') + ' ' + KOVAL_CH(42, 'Pediatric Orthopaedic Surgery: General Principles')),
      facts(
        ['Any suspicion means the child is kept in hospital under supervision while senior and specialist help is sought; metabolic or bone disease should never be assumed without investigation.', 'McRae ch. 23, non-accidental injury.'],
        ['Handbook: a skeletal survey helps in suspected abuse or multiple trauma.', 'Handbook ch. 42.']
      )
    ] },
    { id: 'rockwood', title: 'Cross-check: Rockwood and Wilkins children 9e', refs: ['rwc9-ch2', 'koval-hof6'], blocks: [
      table('Rockwood and Wilkins against this page', ['Point', 'Rockwood and Wilkins children 9e', 'This page (McRae)'], [
        ['Remodelling rate', 'Distal radius can correct about one degree a month. Correction is better if the child is younger, the fracture is close to the physis and the angulation lies in the plane of joint movement', 'About 1 degree a month; poor for rotation. Same'],
        ['What does not remodel', 'Angulation out of the plane of motion (for example cubitus varus after a supracondylar fracture) and rotational deformity usually do not correct', 'Poor for rotation. Same'],
        ['Open physis needed', 'Efficient remodelling needs an open growth plate', 'Not stated'],
        ['Salter-Harris', 'Five types (Poland types I to III, Aitken, Salter and Harris added type V), still the standard classification', 'Salter-Harris with Peterson. Same'],
        ['Physeal bar and resection', 'Arrests over 25% of the physeal surface are unlikely to resume growth after resection; under 10% have a better outlook. Two years of growth left is not a good enough rule alone; decide on growth remaining and the extent together', 'Excise a bar under 30% with over 2 years of growth left (Handbook and McRae). Rockwood is stricter on extent (25%) and says the 2-year rule alone is inadequate'],
        ['Which physis', 'Resection works less well in the distal femur and less often in the proximal humerus and femur (hard to expose); the distal tibia does better', 'Not stated']
      ], RWC9_CH(2, 'The Injured Immature Skeleton', 'Rathjen KE, Kim HKW, Alman BA')),
      warn('Not compared: Time limit for manipulating a physeal fracture (5 or 5 to 7 days on the page) was not found in this chapter; non-accidental injury (Rockwood children ch. 6) was not compared.')
    ] }
  ]
});

export const traumaPaedsSupracondylar = pack({
  id: 'trauma-paeds-supracondylar-guide', title: 'Supracondylar Fracture in a Child: Gartland', place: 'traumaPaedsElbow', updated: '2026-12-24',
  summary: 'Supracondylar humerus fracture in a child: Gartland, pink or pale hand, reduction and pinning, open reduction, complications, cubitus varus, CRITOL ossification centres',
  aliases: ['supracondylar', 'Gartland', 'child elbow fracture', 'pulseless hand', 'pink pulseless', 'pucker sign', 'cubitus varus', 'gunstock deformity', 'divergent lateral wires', 'crossed pins', 'ulnar nerve pin', 'anterior interosseous nerve', 'CRITOL', 'anterior humeral line', 'flexion type supracondylar', 'k-wire elbow', 'brachial artery child'],
  badges: ['Handbook ch. 44', 'Rockwood children ch. 13', 'McRae ch. 24'],
  basis: 'McRae 4e ch. 24 (Elbow: supracondylar fractures) and Handbook of Fractures 6e ch. 44',
  tagline: 'The commonest child elbow fracture. Look at the hand: pink and warm buys time; cold and pale needs reduction now. Type 2 and 3 are pinned.',
  stats: [
    ['Over 90%', 'Of supracondylar fractures are extension type; the rest flexion type', 'info', 'McRae ch. 24 (Handbook: 98% extension).'],
    ['Up to 15%', 'Of type 3 fractures have a nerve injury; 5% have vascular compromise', 'warn', 'McRae ch. 24, clinical features.'],
    ['3 weeks', 'In a cast after type 1, or pins in for type 2 and 3 before removal', 'op', 'McRae ch. 24; Handbook ch. 44.'],
    ['3% against 14%', 'Angular deformity with pinning against cast alone (Handbook)', 'info', 'Handbook ch. 44.']
  ],
  look: [
    ['Fall on the outstretched hand: swollen deformed elbow with bruising in the cubital fossa. A skin pucker means the proximal spike has pierced brachialis.', 'McRae ch. 24, clinical features.'],
    ['5% have a fracture of the same arm, often the distal radius.', 'McRae ch. 24.'],
    'Warm pink hand with refill under 3 seconds means no immediate threat to the limb'
  ],
  act: [
    ['Above-elbow backslab in the position found (do not force flexion). AP and lateral elbow films.', 'McRae ch. 24, initial reduction.'],
    ['Type 1: cast 90 to 100 degrees of flexion. Type 2, 3 and all flexion types: stay in the splint and refer.', 'McRae ch. 24, outpatient follow-up and inpatient referral.'],
    ['Cool, pale hand: reduce urgently; if theatre is not possible within an hour, manipulate under sedation in the ED.', 'McRae ch. 24, key point.']
  ],
  flags: [
    ['A missing radial pulse alone does not mean ischaemia in a small child; inspect the hand.', 'McRae ch. 24, key point.'],
    ['Do not waste time with a Doppler when the hand is pale: reduce.', 'McRae ch. 24, key point.']
  ],
  numbers: ['Gartland 1 undisplaced, 2 angulated, 3 complete', 'Closed reduction works in about 90%', 'Pins out at 3 weeks (Handbook)'],
  key: [
    ['In reduction, correct medial or lateral shift on the AP view before you flex to correct extension.', 'McRae ch. 24, surgical technique.'],
    ['Flexion beyond 100 degrees after reduction suggests a good reduction; if not, tissue is trapped.', 'McRae ch. 24.'],
    ['Divergent lateral wires avoid the ulnar nerve; medial wires only through an open medial incision.', 'McRae ch. 24, pinning.']
  ],
  glance: [
    cards('Gartland (extension)', ['1', 'Anterior cortex broken, undisplaced', 'Cast 3 weeks', 'info'], ['2', 'Angulated, posterior cortex intact', 'Reduce and pin', 'warn'], ['3', 'Displaced, no cortical contact', 'Reduce and pin', 'op']),
    cards('The hand', ['Warm and pink, refill under 3 s', 'No acute threat', 'Timely, not urgent, reduction', 'info'], ['Cool and pale', 'Emergency', 'Reduce within an hour; explore if no recovery', 'op']),
    sequence('Supracondylar', 'Backslab as found', 'Gartland on X-ray', 'Check the hand', 'Type 2 or 3: reduce and pin', 'Pins and cast out at 3 weeks'),
    dodont(['Check the hand colour', 'Correct AP shift before flexing', 'Use divergent lateral wires'], ['Force the elbow into flexion in the ED', 'Hunt for a Doppler signal in a pale hand', 'Place a medial wire blind'])
  ],
  mistakes: [
    ['Relying on a radial pulse', 'It is often absent in small children even if the hand is perfused.', 'Judge colour, warmth and refill (McRae ch. 24).'],
    ['Placing a medial pin through a closed stab', 'The ulnar nerve is injured.', 'Use an open incision or lateral wires only (McRae ch. 24).'],
    ['Ignoring a skin pucker', 'The spike has pierced brachialis and reduction will be hard.', 'Milk the soft tissue free or open the elbow (McRae ch. 24).']
  ],
  from: 'McRae 4e ch. 24; Handbook of Fractures 6e ch. 44.',
  refs: ['koval-hof6', 'rwc9-ch13', 'mcrae4-c24'],
  verify: ['ATLS is not among our sources.', 'Rockwood and Wilkins’ Fractures in Children 9e ch. 13 was read for the key numbers in the Rockwood section; not every sentence was compared.', 'McRae ch. 24 and Handbook of Fractures 6e ch. 44 were used. The Handbook gives 98% for extension type (McRae over 90%) and treats type 2 by closed reduction and casting if stable, while McRae pins all type 2 with the distal humerus behind the anterior humeral line. Both are shown.'],
  parts: [
    { id: 'classify', title: 'Classify and examine', refs: ['mcrae4-c24', 'koval-hof6'], blocks: [
      quickFig('tr-pd-gartland', 'Gartland classification of supracondylar fractures: type 1 undisplaced, 2 angulated, 3 complete.', U('24.4', '579')),
      fig('tr-pd-critol', 'CRITOL: age at which each elbow ossification centre appears (2, 4, 6, 8, 10, 12 years).', U('24.3', '578')),
      fig('tr-pd-flexion', 'Flexion-type supracondylar fracture.', U('24.5', '579')),
      table('Elbow centres (CRITOL)', ['Letter', 'Centre', 'Appears at'], [
        ['C', 'Capitellum', '2 years'], ['R', 'Radial head', '4 years'], ['I', 'Internal (medial) epicondyle', '6 years'],
        ['T', 'Trochlea', '8 years'], ['O', 'Olecranon', '10 years'], ['L', 'Lateral epicondyle', '12 years']
      ], U('24.3', '578')),
      facts(
        ['The radiocapitellar line and the anterior humeral line show alignment; the sail sign means a fracture even if you cannot see it.', 'McRae ch. 24, radiological assessment.'],
        ['Handbook: type III gives an S-shaped elbow; nerve injury 7% to 10% (anterior interosseous most common); vascular injury 0.5%.', 'Handbook ch. 44.']
      )
    ] },
    { id: 'choose', title: 'Which one, and when', refs: ['mcrae4-c24', 'koval-hof6'], blocks: [
      ifthen('Treatment', [
        ['Type 1 extension', 'Cast at 90 to 100 degrees (Handbook: 60 to 90) for 3 weeks (Handbook: 2 to 3)', 'McRae ch. 24; Handbook ch. 44.'],
        ['Type 2 (distal humerus behind the anterior humeral line)', 'McRae: reduce and pin. Handbook: closed reduction and cast, pin if unstable or if reduction needs too much flexion', 'McRae ch. 24; Handbook ch. 44.'],
        ['Type 3', 'Closed reduction and percutaneous pinning', 'McRae ch. 24; Handbook ch. 44.'],
        ['Flexion type', 'Reduce and pin with the elbow near full extension; harder; Handbook: type III often needs open reduction', 'McRae ch. 24; Handbook ch. 44.'],
        ['Pucker or spike, or reduction fails after two or three attempts', 'Open reduction: anterior, medial or lateral approach', 'McRae ch. 24.'],
        ['Hand pale and does not recover after reduction, or pink hand later turns pale', 'Explore the brachial artery with reduction and fixation', 'McRae ch. 24.']
      ]),
      table('Pin choices', ['Pins', 'Good for', 'Risk'], [
        ['Two or three divergent lateral wires', 'Most centres prefer; avoids the ulnar nerve', 'Less stable in unstable fractures'],
        ['Crossed medial and lateral wires', 'More unstable fractures', 'Medial wire needs an open incision to protect the ulnar nerve']
      ], U('Text', '581 to 582') + ' ' + KOVAL_CH(44, 'Pediatric Elbow')),
      facts(
        ['Handbook: elbow flexed less than 90 degrees in the cast for 3 weeks, then pins out; sport restricted a further 3 weeks.', 'Handbook ch. 44.'],
        ['McRae: above-elbow backslab at 80 to 90 degrees of flexion after pinning.', 'McRae ch. 24.']
      )
    ] },
    { id: 'technique', title: 'Reduction and pinning step by step', refs: ['mcrae4-c24'], blocks: [
      fig('tr-pd-scred', 'Closed reduction of an extension-type fracture in three steps: traction, medial or lateral correction, then flexion with the thumb on the olecranon.', U('24.6', '581')),
      fig('tr-pd-scpin', 'K-wiring: lateral divergent wires (A, B) and crossed wires (C).', U('24.7', '582')),
      fig('tr-pd-scspike', 'Irreducible fracture: the proximal spike through brachialis and the bicipital aponeurosis.', U('24.8', '582')),
      fig('tr-pd-scapp', 'Anterior approach to the elbow: transverse incision at the flexor crease.', U('24.9', '582')),
      p('Gartland type 3 (completely displaced) extension fracture. The goal: bring the distal fragment back with the elbow flexed over your thumb, then hold it with wires. About 90% reduce closed. Ulnar nerve safety decides where the wires go.'),
      how(
        ['Set-up', 'Child supine with an arm table. The C-arm must give AP and lateral without moving the arm: in a small child, turn the child 90 degrees to the table, with the legs on an extension, so the arm lies over the foot end. No tourniquet, unless you open the fracture.', 'You turn the image intensifier for the lateral view, never the arm: moving the arm can lose the reduction.'],
        ['1. Traction', 'An assistant holds the upper arm. Gentle, steady pull on the straight arm for 2 minutes. An AP image now shows restored length and any sideways or rotational shift.'],
        ['2. Fix the sideways shift', 'Correct medial or lateral shift by hand on the AP view while you keep the traction on. Only go to step 3 when the AP alignment is right.'],
        ['3. Flex to reduce the extension', 'Hold the wrist with one hand. Put the other hand round the elbow with the thumb on the olecranon. Flex slowly while your thumb pushes the olecranon forward. It should flex beyond 100 degrees. Check the lateral by turning the C-arm 90 degrees.', 'If it will not flex that far, soft tissue is trapped in the fracture. Extend, look at the front of the elbow (puckering, palpable spike), gently milk the tissue free, and start again from step 1.'],
        ['Decide', 'After two or three failed tries, open the fracture (anterior approach).'],
        ['Pin', 'Two or three 2 mm wires, with the elbow supported in flexion. Lateral wires: percutaneous through a stab, and spread them apart (divergent) for stability. This is the usual choice because it avoids the ulnar nerve. Crossed wires (one medial, one lateral) for an unstable pattern: the medial wire goes through a small open incision so you see the medial epicondyle, with the nerve retracted so the drill cannot wind the tissue up.', 'A blind medial wire is the way the ulnar nerve is injured.'],
        ['Test and finish', 'When the wires are in the far cortex, stress the fracture gently in both planes. If it moves, add a third wire or move one. Above-elbow back slab at 80 to 90 degrees of flexion. Check the fingers are well perfused.']
      ),
      facts(
        ['Open reduction, anterior approach: transverse cut in the elbow crease, extended along the medial border of biceps or brachioradialis. Find the median nerve and brachial artery, which may be tented over the fracture. The lateral cutaneous nerve of the forearm is at risk at the lateral end.', 'McRae ch. 24, open reduction.'],
        ['A proximal spike through brachialis and under the bicipital aponeurosis, with puckered skin, warns that the fracture may be irreducible by closed means.', 'McRae ch. 24, Fig. 24.8.']
      )
    ] },
    { id: 'rockwood', title: 'Cross-check: Rockwood and Wilkins children 9e', refs: ['rwc9-ch13', 'koval-hof6'], blocks: [
      table('Rockwood and Wilkins against this page', ['Point', 'Rockwood and Wilkins 9e', 'This page (McRae)'], [
        ['Pulse and perfusion', 'Three groups: well perfused with pulse, well perfused without pulse, poorly perfused without pulse. Up to 20% of displaced fractures arrive with vascular compromise.', 'Judge colour, warmth and refill; the radial pulse alone is unreliable.'],
        ['Pulseless arm in the splint', 'Splint at 20 to 40 degrees of flexion; gentle traction and flexion alone often bring the pulse back. Too much flexion or extension raises compartment pressure.', 'Not stated in this form.'],
        ['Timing of surgery', 'Series show no harm from a delay beyond 24 hours, but they were retrospective with experienced surgeons choosing urgent cases. 81% of surveyed surgeons splint a type III seen after hours and fix it next morning. Do not delay if the hand is poorly perfused or pulseless, there is a displaced forearm fracture, firm compartments, skin puckering, antecubital bruising or marked swelling.', 'Pin promptly; see the choice section.'],
        ['Nerve injury before surgery', '16% in one prospective series (median 12%, radial 8%, ulnar 3%); rises with severity: type II 7%, type III 19%, type IV 36%. A larger series found 11% of extension fractures with a nerve injury, median nerve most common (62%).', '7% to 10% (Handbook); up to 15% of type 3 (McRae).'],
        ['Crossed against lateral pins', 'Iatrogenic ulnar nerve injury 3.4% with crossed pins against 0.7% with lateral pins (systematic review of 35 articles).', 'Use an open incision or lateral wires for a medial pin.'],
        ['Type I fracture', 'Long arm cast with about 60 to 90 degrees of elbow flexion. Immobilise for 3 weeks, type I, II or III.', 'Cast at 90 to 100 degrees (McRae); Handbook 60 to 90.'],
        ['Pin removal', 'Pins left protruding through the skin and removed at 3 weeks after fixation.', 'Pins out at 3 weeks (Handbook).'],
        ['Acceptable position', 'Anterior humeral line crosses the capitellum, Baumann angle over 10 degrees or equal to the other side, olecranon fossa intact.', 'See the classification part.']
      ], RWC9_CH(13, 'Supracondylar fractures of the distal humerus', 'Skaggs DL, Flynn JM')),
      warn('Not compared: closed reduction rate, type II casting against pinning, and pin configuration detail beyond the numbers above.')
    ] },
    { id: 'after', title: 'Complications', refs: ['mcrae4-c24', 'koval-hof6'], blocks: [
      fig('tr-pd-cubitus', 'Cubitus varus (gunstock deformity) after a malunited supracondylar fracture.', U('24.10', '583')),
      table('Complications', ['Problem', 'McRae', 'Handbook'], [
        ['Nerve injury', 'Neurapraxia resolves in 10 to 12 weeks', '7% to 10%; anterior interosseous most common; ulnar after medial pin'],
        ['Vascular', '5% of type 3 significant compromise', '0.5%'],
        ['Stiffness', 'Functional motion by 6 weeks', 'Over 5 degrees loss in 5%'],
        ['Deformity', '5% have deformity; little remodelling after age 5; cubitus varus cosmetic', '10% to 20%; pinning 3% against cast 14%'],
        ['Other', 'Pin-site infection: treat vigorously', 'Compartment syndrome under 1% (worse with hyperflexion)']
      ], U('Complications', '583') + ' ' + KOVAL_CH(44, 'Pediatric Elbow'))
    ] }
  ]
});

export const traumaPaedsElbowOther = pack({
  id: 'trauma-paeds-elbow-guide', title: 'Child Elbow: Condyle, Epicondyle, Radial Neck, Dislocation', place: 'traumaPaedsElbow', updated: '2026-12-24',
  summary: 'Child elbow beyond supracondylar: lateral condyle (Weiss), medial condyle and epicondyle, incarcerated epicondyle and Roberts manoeuvre, elbow dislocation, olecranon, radial head and neck, Metaizeau',
  aliases: ['lateral condyle fracture', 'Weiss', 'medial epicondyle fracture', 'incarcerated medial epicondyle', 'Roberts manoeuvre', 'radial neck fracture', 'Metaizeau', 'radial head child', 'olecranon child', 'elbow dislocation child', 'internal oblique view', 'fish tail', 'lateral bump', 'Monteggia child', 'Galeazzi child'],
  badges: ['Rockwood children ch. 16', 'McRae ch. 24', 'Handbook ch. 44'],
  basis: 'McRae 4e ch. 24 (Elbow, Forearm) and Handbook of Fractures 6e ch. 44. Cross-checked against Rockwood and Wilkins children 9e ch. 16 and the Handbook of Fractures 6e (see the cross-check sections)',
  tagline: 'Lateral condyle fractures are easy to miss and cause the trouble: if the gap is over 2 mm, fix it. Count the ossification centres before you call a medial epicondyle absent.',
  stats: [
    ['15%', 'Of child elbow fractures are lateral condyle (Handbook: 17% of distal humerus fractures)', 'info', 'McRae ch. 24; Handbook ch. 44.'],
    ['2 mm', 'Weiss displacement limit between cast and surgery', 'op', 'McRae ch. 24, lateral condylar fractures.'],
    ['45 degrees', 'Radial neck angulation above which reduction is needed', 'warn', 'McRae ch. 24, radial head and neck.'],
    ['5 days', 'See a lateral condyle cast patient within 5 days; late displacement is hard to treat', 'warn', 'McRae ch. 24.']
  ],
  look: [
    ['Lateral condyle: painful elbow, lateral swelling and tenderness, small bruise; little deformity.', 'McRae ch. 24, lateral condylar fractures.'],
    ['Medial epicondyle: often with a dislocation; if the epicondyle is not seen on film in a child over 6, it may be in the joint.', 'McRae ch. 24, medial epicondylar fractures.'],
    'Radial neck: pain and stiff elbow, little swelling'
  ],
  act: [
    ['AP, lateral and an internal oblique (30 degrees internal rotation) view for the lateral condyle.', 'McRae ch. 24.'],
    ['Under 2 mm: above-elbow cast 3 to 4 weeks, weekly films out of the cast.', 'McRae ch. 24, non-operative.'],
    ['Over 2 mm: refer for reduction and fixation.', 'McRae ch. 24, inpatient referral.']
  ],
  flags: [
    ['A lateral bump persists in half and is not important; osteonecrosis, malunion and non-union occur.', 'McRae ch. 24, complications.'],
    ['Delay in recognising a radiocapitellar dislocation gives worse results: check the radiocapitellar line in every forearm fracture.', 'McRae ch. 24, forearm.']
  ],
  numbers: ['Weiss 1 under 2 mm, 2 is 2 to 4 mm, 3 over 4 mm', 'Radial neck over 45 degrees: reduce', 'Medial epicondyle: Roberts manoeuvre if incarcerated'],
  key: [
    ['A lateral condyle fracture is a Salter-Harris IV injury of the distal humerus.', 'McRae ch. 24.'],
    ['Do not strip the soft tissue off the back of the distal humerus: osteonecrosis of the capitellum.', 'McRae ch. 24, operative.'],
    ['Metaizeau: a flexible nail passed up from the radial styloid reduces the radial head with a twist.', 'McRae ch. 24, radial neck.']
  ],
  glance: [
    cards('Weiss (lateral condyle)', ['1', 'Under 2 mm', 'Cast; cartilage hinge intact', 'info'], ['2', '2 to 4 mm', 'Reduce and fix', 'warn'], ['3', 'Over 4 mm, joint surface disrupted', 'Open reduction and fixation', 'op']),
    sequence('Child elbow, not supracondylar', 'AP, lateral and oblique films', 'Count ossification centres (CRITOL)', 'Lateral condyle: Weiss', 'Epicondyle: in the joint?', 'Radial neck: angle over 45?'),
    dodont(['Take an internal oblique film', 'Review a lateral condyle cast within 5 days', 'Check the radiocapitellar line'], ['Accept more than 2 mm of lateral condyle gap', 'Strip the back of the distal humerus', 'Miss an incarcerated epicondyle'])
  ],
  mistakes: [
    ['Missing a lateral condyle fracture', 'It looks minor on films.', 'Look at the lateral soft tissue and fat pad, add an oblique view (McRae ch. 24).'],
    ['Not seeing the medial epicondyle after dislocation', 'It may be trapped in the humero-ulnar joint.', 'Look for it on every film in a child over 6 (McRae ch. 24).'],
    ['Opening a radial neck fracture too early', 'Open reduction risks osteonecrosis of the head.', 'Try closed, then wire, then Metaizeau before opening (McRae ch. 24).']
  ],
  from: 'McRae 4e ch. 24; Handbook of Fractures 6e ch. 44.',
  refs: ['rwc9-ch16', 'rwc9-ch15', 'rwc9-ch10', 'koval-hof6', 'mcrae4-c24'],
  verify: ['ATLS is not among our sources.', 'McRae ch. 24 and Handbook of Fractures 6e ch. 44 were used. The Handbook defines medial epicondyle operative displacement as over 5 mm; McRae does not give a number. Both sources are shown where they differ.', 'Rockwood and Wilkins children 9e ch. 16 was read for the key facts in the Rockwood section; where it differs from McRae both numbers are shown. Not every sentence of the chapter was compared.'],
  parts: [
    { id: 'lateral', title: 'Lateral condyle', refs: ['mcrae4-c24', 'koval-hof6'], blocks: [
      fig('tr-pe-lat', 'Physeal fractures of the lateral condyle: Milch type I (equivalent to Salter-Harris IV) and type II; the lateral ridge of the trochlea is the landmark (Handbook Fig. 44.4).', KOVAL_CH(44, 'Pediatric Elbow')),
      fig('tr-pe-ossif', 'Ossification and fusion of the distal humerus centres: capitellum 6 months to 2 years, radial head 4, medial epicondyle 6 to 7, trochlea 8, olecranon 8 to 10, lateral epicondyle 12 years (Handbook Fig. 44.1).', KOVAL_CH(44, 'Pediatric Elbow')),
      quickFig('tr-pd-weiss', 'Weiss classification of lateral condylar fractures, types 1 to 3.', U('24.11', '584')),
      ifthen('Treatment', [
        ['Under 2 mm on AP, lateral and oblique films', 'Above-elbow cast 3 to 4 weeks; weekly films; clinic within 5 days', 'McRae ch. 24.'],
        ['2 mm or more', 'Reduce and fix: closed percutaneous if minimal, open if needed; divergent k-wires or a cannulated screw in older children; cast 3 weeks', 'McRae ch. 24.'],
        ['Late presentation (over 3 to 6 weeks)', 'Handbook: strongly consider closed treatment', 'Handbook ch. 44.']
      ]),
      facts(
        ['Arthrogram helps decide; lateral or posterolateral approach.', 'McRae ch. 24.'],
        ['Handbook: lateral condyle injuries have worse results than supracondylar fractures: diagnosis is subtle, stiffness is greater and growth disturbance more common.', 'Handbook ch. 44.']
      )
    ] },
    { id: 'medial', title: 'Medial condyle and epicondyle, dislocation', refs: ['mcrae4-c24', 'koval-hof6'], blocks: [
      fig('tr-pd-mepi', 'Dislocated elbow with an avulsed medial epicondyle.', U('24.12', '585')),
      fig('tr-pd-mepi2', 'Incarcerated medial epicondyle fixed with a cannulated screw.', U('24.13', '585')),
      ifthen('Treatment', [
        ['Medial epicondyle fracture, congruent elbow, not trapped', 'Cast or sling 2 weeks', 'McRae ch. 24.'],
        ['Epicondyle trapped in the joint', 'Roberts manoeuvre under sedation (extend, supinate, valgus, then extend the wrist); if it fails, medial approach', 'McRae ch. 24.'],
        ['Handbook: over 5 mm displaced, or ulnar nerve or valgus instability problem', 'Consider fixation; some surgeons now explore and excise a trapped fragment', 'Handbook ch. 44.'],
        ['Elbow dislocation', 'Closed reduction under sedation; check epicondyle; mobilise at 1 to 2 weeks; open reduction if entrapped tissue', 'McRae ch. 24.'],
        ['Medial condyle fracture (rare, intra-articular)', 'Reduce and stabilise if displaced', 'McRae ch. 24.'],
        ['Displaced olecranon fracture', 'Tension band with wire or heavy suture', 'McRae ch. 24.']
      ])
    ] },
    { id: 'radial', title: 'Radial head and neck', refs: ['mcrae4-c24'], blocks: [
      fig('tr-pd-metaizeau', 'Metaizeau technique: a flexible nail from the radial styloid reduces the radial head by rotating the nail.', U('24.14', '587')),
      ifthen('Treatment', [
        ['Angulation under 45 degrees', 'Cast 2 weeks then movement', 'McRae ch. 24.'],
        ['Over 45 degrees', 'Closed reduction (pressure on the head while rotating), then percutaneous wire lever, then Metaizeau, then open reduction via Kocher last; cast 3 weeks', 'McRae ch. 24.']
      ]),
      facts(
        ['The proximal radial epiphysis should show after 4 or 5 years; its absence from the expected place is abnormal.', 'McRae ch. 24.'],
        ['A forearm fracture needs elbow and wrist films; a radial head dislocation with plastic deformity of the ulna can hide.', 'McRae ch. 24, forearm.']
      ),
      link('/topic/trauma-paeds-supracondylar-guide', 'Supracondylar fracture in a child')
    ] },
    { id: 'rockwood', title: 'Cross-check: Rockwood and Wilkins children 9e', refs: ['rwc9-ch16', 'rwc9-ch15', 'rwc9-ch10', 'koval-hof6'], blocks: [
      table('Rockwood and Wilkins against this page', ['Point', 'Rockwood and Wilkins children 9e', 'This page (McRae)'], [
        ['Lateral condyle: age', 'Average age about 6 years', 'Peak age 6. Same'],
        ['Lateral condyle: under 2 mm', 'About 40% are undisplaced. Stable if the fracture line is not seen to the joint; high risk of late displacement if the gap is as wide medially as laterally. Long arm cast or posterior splint, elbow 80 to 90 degrees, neutral rotation. Films in the first week out of the cast and again in 1 to 2 weeks. Keep the cast until union, usually 4 to 6 weeks', 'Above-elbow cast 3 to 4 weeks, weekly films, clinic within 5 days. Rockwood casts longer (4 to 6 weeks) and says watch for late displacement for 3 weeks'],
        ['Lateral condyle: over 2 mm', 'Types: I under 2 mm; II over 2 mm with an intact cartilage hinge (all under 4 mm); III over 2 mm without a hinge (all over 4 mm). Displaced over 2 mm needs closed or open reduction; 2 to 4 mm can be reduced and pinned percutaneously', 'Weiss 1 under 2 mm, 2 is 2 to 4 mm, 3 over 4 mm. Same'],
        ['After fixation', 'Posterior splint or bivalved long arm cast, elbow 90 degrees; cast and pins out at 4 to 6 weeks if union is progressing', 'Cast 3 weeks (McRae). Rockwood is longer'],
        ['Medial epicondyle: when to operate', 'Under 2 mm of displacement: non-operative (cast 2 to 3 weeks or comfort only; start movement early, stiffness is the main problem). The one absolute indication for surgery is a fragment trapped in the joint; relative indications are ulnar nerve dysfunction, elbow instability and wanting to avoid a symptomatic non-union', 'Closed reduction, check epicondyle, mobilise at 1 to 2 weeks, open reduction if tissue trapped. Page gives no millimetre threshold from McRae; Handbook has one'],
        ['Trapped epicondyle', 'Closed extraction by manipulation succeeds in about 40% at best and needs heavy sedation or anaesthesia', 'Not stated'],
        ['Radial neck: accept', 'Non-operative if under 30 degrees in a child over 10 years, under 45 degrees if under 10; 30 to 45 degrees can remodel if the head is not dislocated. If there is a block to full rotation, try reduction. Judet types: I under 30, II 30 to 60, III over 60 degrees', 'Over 45 degrees: reduce. Rockwood uses 30 degrees over age 10, 45 under 10'],
        ['Radial neck: immobilise', 'Immobilise for comfort and soft tissue healing, generally 1 to 3 weeks', 'Cast 3 weeks after reduction (McRae)']
      ], RWC9_CH(16, 'Lateral Condylar and Capitellar Fractures of the Distal Humerus', 'Kelly DM, Sawyer JR')),
      warn('Not compared: Capitellum and trochlea fractures, the Patterson and Metaizeau reduction details, and the other uncommon distal humerus fractures (ch. 17) were not compared.')
    ] },
    { id: 'koval', title: 'Cross-check: Handbook of Fractures 6e', refs: ['koval-hof6', 'mcrae4-c24'], blocks: [
      table('Handbook of Fractures against McRae', ['Point', 'Handbook of Fractures', 'McRae'], [
        ['Lateral condyle', '17% of distal humerus fractures; peak age 6; varus stress views', '15% of child elbow fractures; internal oblique view'],
        ['Late lateral condyle', 'Closed treatment after 3 to 6 weeks of delay', 'Not described'],
        ['Medial epicondyle', 'Operative if over 5 mm or incarcerated', 'Operate only if incarcerated and Roberts fails'],
        ['Cast position', 'Forearm neutral, elbow 90 degrees, 3 to 4 weeks (lateral condyle)', 'Above-elbow cast 3 to 4 weeks']
      ], KOVAL_CH(44, 'Pediatric Elbow'))
    ] }
  ]
});
