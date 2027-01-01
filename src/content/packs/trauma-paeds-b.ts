import { AOP3_FIG, KOVAL_CH, MCRAE_FIG, RWC9_CH } from '../courtesy';
import { cards, dodont, facts, fig, ifthen, link, pack, quickFig, sequence, table, warn } from './kit';

const U = (fig: string, page: string) => MCRAE_FIG(24, 'Upper limb paediatric trauma', fig, page);
const L = (fig: string, page: string) => MCRAE_FIG(25, 'Lower limb paediatric trauma', fig, page);
const T = (ch: number, title: string, what: string, page: string) => `Courtesy: White TO, Mackenzie SP. McRae’s Orthopaedic Trauma and Emergency Fracture Management, 4th ed. (Elsevier, 2024), chapter ${ch} (${title}), ${what}, p. ${page}.`;

export const traumaPaedsForearm = pack({
  id: 'trauma-paeds-forearm-guide', title: 'Child Forearm and Wrist: Both Bones, Monteggia, Distal Radius', place: 'traumaPaedsForearm', updated: '2026-12-24',
  summary: 'Child forearm and wrist: both-bones shaft fractures, cast or flexible nail, follow-up by age, Monteggia, Galeazzi, buckle fracture, dorsal and volar angulation, k-wire for Salter-Harris II, scaphoid and hand',
  aliases: ['paediatric forearm fracture', 'child both bones forearm', 'greenstick forearm', 'TENS nail forearm', 'flexible nail radius ulna', 'Monteggia child', 'Galeazzi child', 'buckle fracture', 'torus fracture', 'distal radius child', 'Salter-Harris II radius', 'wrist fracture child', 'forearm cast child', 're-fracture forearm'],
  badges: ['Rockwood children ch. 9', 'McRae ch. 24', 'Handbook ch. 45, 46'],
  basis: 'McRae 4e ch. 24 (Forearm, Wrist, Hand and carpus) and Handbook of Fractures 6e ch. 45 and 46. Cross-checked against Rockwood and Wilkins children 9e ch. 9 and the Handbook of Fractures 6e (see the cross-check sections)',
  tagline: 'Most child forearm fractures are treated in a cast. A flexible nail is for open, Monteggia, irreducible or slipping fractures. A buckle fracture needs only a splint.',
  stats: [
    ['Under 15 degrees', 'Shaft angulation that can be treated in a cast, with no malrotation and the radial bow kept (McRae)', 'op', 'McRae ch. 24, diaphyseal fractures, non-operative.'],
    ['30 degrees', 'Dorsal tilt of a distal radius fracture that is accepted in a younger child', 'info', 'McRae ch. 24, wrist, dorsally angulated fractures.'],
    ['About 5%', 'Re-fracture is the commonest complication of shaft fractures', 'warn', 'McRae ch. 24, complications; Handbook ch. 45.'],
    ['50% of the canal', 'Largest flexible nail: half the isthmus width, 1.5 to 2.5 mm', 'info', 'McRae ch. 24, nail selection.']
  ],
  look: [
    ['Shaft fracture: obvious deformity and distress. Inspect the skin; the forearm is the commonest site of open fracture in a child.', 'McRae ch. 24, forearm.'],
    ['Check nerves and pulses, and think of compartment syndrome after high-energy injury.', 'McRae ch. 24, clinical features.'],
    'Wrist: pain, swelling and a bump; look at the elbow too'
  ],
  act: [
    ['AP and lateral of the whole forearm showing both the elbow and the wrist; check the radiocapitellar line.', 'McRae ch. 24, radiological features.'],
    ['Above-elbow backslab; undisplaced go to fracture clinic, displaced to orthopaedics. Reduce in the department only for acute nerve or vessel compromise.', 'McRae ch. 24, immobilisation.'],
    ['Minor buckle fracture: removable wrist splint for 2 to 3 weeks, no formal follow-up.', 'McRae ch. 24, wrist.']
  ],
  flags: [
    ['Radial head out of line with the capitellum on any forearm film means Monteggia until proved otherwise.', 'McRae ch. 24, Monteggia.'],
    ['Do not manipulate a Salter-Harris physeal fracture more than 5 days after injury; it risks growth plate damage.', 'McRae ch. 24, physeal fractures.']
  ],
  numbers: ['Cast off at 3, 4 or 6 weeks: under 5, 5 to 10, over 10 years', 'Dorsal tilt up to 30 degrees, 50% translation of SH II remodels', 'Nails out at 3 to 6 months; no sport for 2 months after cast'],
  key: [
    ['Ulna malunion looks worse but a radius malunion costs more rotation.', 'McRae ch. 24, non-operative.'],
    ['Forearm remodelling is poorer than at the wrist and needs more than 2 years of growth remaining.', 'McRae ch. 24; Handbook ch. 45.'],
    ['Nail the most unstable bone first; one bone only is acceptable if the other is stable.', 'McRae ch. 24, flexible nailing.']
  ],
  glance: [
    cards('Child forearm: where is the fracture?', ['Shaft', 'Both bones, greenstick, plastic', 'Cast if under 15 degrees; nail if unstable', 'info'], ['Proximal ulna + radial head', 'Monteggia', 'Stabilise the ulna, check the head', 'warn'], ['Distal radius', 'Buckle, metaphysis, Salter-Harris II', 'Splint, cast or one k-wire', 'op']),
    sequence('Forearm fracture in a child', 'Skin, nerves, pulses', 'Films of elbow and wrist', 'Radiocapitellar line', 'Backslab', 'Cast or nail by the table'),
    dodont(['Follow up by age: films at 1 week', 'Mould the cast and review for slip', 'Keep a nail 15 mm proud for removal'], ['Hammer a flexible nail', 'Use a nail over 50% of the canal', 'Manipulate a growth plate fracture after 5 days'])
  ],
  mistakes: [
    ['Missing a radial head dislocation', 'The ulna fracture draws the eye.', 'Draw the radiocapitellar line on every forearm film (McRae ch. 24).'],
    ['Losing reduction in the cast', 'Swelling settles in the first week.', 'Repeat films at 1 week, and again at 2 weeks over 10 years (McRae Table 24.1).'],
    ['Sending a buckle fracture to repeated clinics', 'It is a stable fracture that heals.', 'Splint 2 to 3 weeks, no formal follow-up (McRae ch. 24).']
  ],
  from: 'McRae 4e ch. 24; Handbook of Fractures 6e ch. 45 and 46.',
  refs: ['rwc9-ch9', 'rwc9-ch8', 'koval-hof6', 'mcrae4-c24'],
  verify: ['ATLS is not among our sources.', 'McRae ch. 24 and Handbook of Fractures 6e ch. 45 and 46 were used. McRae gives under 15 degrees for casting a shaft fracture; the Handbook gives bayonet apposition up to 1 cm, 15 degrees of wrist correction and no accepted deformity over 10 years. Both are shown. Hand and scaphoid are kept short here; adult carpus pages are linked.', 'Rockwood and Wilkins children 9e ch. 9 was read for the key facts in the Rockwood section; where it differs from McRae both numbers are shown. Not every sentence of the chapter was compared.'],
  parts: [
    { id: 'shaft', title: 'Both bones: cast or nail', refs: ['mcrae4-c24', 'koval-hof6'], blocks: [
      quickFig('tr-pd-bothbones', 'Both-bones forearm fracture treated in a cast: initial injury, after manipulation, and at 6 weeks.', U('24.16', '589')),
      table('Follow-up of a shaft fracture in a cast', ['Age', 'Check films', 'Cast off'], [
        ['Under 5 years', '1 week', '3 weeks'],
        ['5 to 10 years', '1 week', '4 weeks'],
        ['Over 10 years', '1 week and 2 weeks', '6 weeks']
      ], T(24, 'Upper limb paediatric trauma', 'Table 24.1', '589')),
      ifthen('Which one, and when', [
        ['Under 15 degrees, no malrotation, radial bow kept, over 2 years of growth left', 'Cast; accept off-ended if alignment and rotation are fine; greenstick: mould and cast', 'McRae ch. 24, non-operative.'],
        ['Displaced, closed injury', 'Closed reduction under general anaesthesia and moulded cast, films at 1 week', 'McRae ch. 24, closed reduction.'],
        ['Open fracture, Monteggia, irreducible, or loss of reduction at the 1-week review', 'Flexible intramedullary nail in one or both bones; cast 2 to 4 weeks for comfort', 'McRae ch. 24, flexible nailing.'],
        ['Severe comminution, bone loss, or near skeletal maturity (Handbook)', 'Plate; accept more invasive surgery and a 5% risk of later fracture at the plate ends (McRae)', 'McRae ch. 24; Handbook ch. 45.'],
        ['Floating elbow (Handbook)', 'Pin the supracondylar fracture first, then treat the forearm in a cast', 'Handbook ch. 45.']
      ]),
      facts(
        ['Remodelling needs more than 2 years of growth and is less than at the wrist; proximal angulation is tolerated worst.', 'McRae ch. 24.'],
        ['Re-fracture in about 5%: avoid sport for 2 months after cast removal. Both bones may heal at different speeds; full union takes 2 to 3 months.', 'McRae ch. 24.'],
        ['A malunion should be watched first; only a plateau with poor function or look calls for osteotomy.', 'McRae ch. 24, late complications.']
      ),
      link('/topic/trauma-paeds-principles-guide', 'Child fracture principles'),
      link('/topic/trauma-reduction-guide', 'How to reduce and mould')
    ] },
    { id: 'nail', title: 'Flexible nailing step by step', refs: ['mcrae4-c24'], blocks: [
      quickFig('tr-pd-tens', 'TENS nailing of a both-bones fracture. The orange circles are the nail entry points.', U('24.17', '590')),
      fig('tr-pd-styloid', 'Approach to the radial styloid: the superficial radial nerve and the physis.', U('24.18', '591')),
      ifthen('Radius (retrograde) and ulna (antegrade)', [
        ['Set-up', 'Supine, arm on a table, tourniquet applied but inflated only if you open; antibiotic at induction', 'McRae ch. 24.'],
        ['Nail size', 'Not over 50% of the isthmus; usually 1.5 to 2.5 mm; one nail per bone', 'McRae ch. 24.'],
        ['Radius entry', '15 mm cut 1 cm proximal to the physis on the lateral side; avoid the superficial radial nerve; bend the nail to the radial bow; rotate 180 degrees once in; do not hammer', 'McRae ch. 24.'],
        ['Radius end', 'Advance to the bicipital tuberosity; pull back 1 cm, cut, leave about 15 mm outside the bone', 'McRae ch. 24.'],
        ['Ulna entry', '15 mm cut on the radial side of the crest at the coronoid; nail not pre-bent; end 1 cm short of the distal physis', 'McRae ch. 24.'],
        ['After surgery', 'Above-elbow slab 2 to 3 weeks if wanted; no sport until healed; nails out at 3 to 6 months (Handbook: 6 to 9 months)', 'McRae ch. 24; Handbook ch. 45.']
      ])
    ] },
    { id: 'monteggia', title: 'Monteggia and Galeazzi', refs: ['mcrae4-c24', 'koval-hof6'], blocks: [
      quickFig('tr-pd-monteggia', 'Monteggia fracture treated with a TENS nail: proximal ulna fracture with radial head dislocation, then both reduced.', U('24.15', '588')),
      ifthen('Which one, and when', [
        ['Monteggia, fresh', 'Stabilise the ulna (flexible nail); the radial head usually reduces; check on films', 'McRae ch. 24.'],
        ['Radial head will not reduce after the ulna is fixed', 'Antegrade k-wire to hold it; open reduction only after weighing the risk of head necrosis', 'McRae ch. 24, elbow.'],
        ['Handbook: stable types I and III in cast', 'Closed reduction, 100 to 110 degrees of elbow flexion and full supination', 'Handbook ch. 45.'],
        ['Galeazzi (true DRUJ injury is rare in a child)', 'Usually distal radius fracture with ulnar physeal separation: reduce, and k-wire the radius if needed', 'McRae ch. 24.']
      ]),
      facts(
        ['Handbook: Monteggia is 0.4% of child forearm fractures; posterior interosseous nerve injury in 10 to 20%, myositis ossificans in 7%.', 'Handbook ch. 45.'],
        ['A late diagnosis of the dislocation gives a worse result.', 'McRae ch. 24.']
      ),
      link('/topic/trauma-paeds-elbow-guide', 'Child elbow and radial neck')
    ] },
    { id: 'wrist', title: 'Distal radius and wrist', refs: ['mcrae4-c24', 'koval-hof6'], blocks: [
      quickFig('tr-pd-buckle', 'Buckle fracture of the distal radius: a bump of the cortex.', U('24.19', '592')),
      fig('tr-pd-kwire', 'Salter-Harris II fracture of the distal radius treated with a single k-wire through the radial styloid. A, AP. B, Lateral.', U('24.20', '593')),
      table('Distal radius in a cast', ['Age', 'First films', 'Cast'], [
        ['Under 5 years', '3 to 5 days', '3 weeks'],
        ['5 to 10 years', '3 to 5 days', '4 weeks'],
        ['Over 10 years', '3 to 5 days', '5 weeks']
      ], T(24, 'Upper limb paediatric trauma', 'Table 24.2', '594')),
      ifthen('Which one, and when', [
        ['Minor buckle, no angulation', 'Removable splint 2 to 3 weeks; no formal follow-up', 'McRae ch. 24.'],
        ['Dorsal angulation up to 30 degrees (younger child), or SH II translation up to 50%', 'Colles-type cast; it will remodel', 'McRae ch. 24.'],
        ['Volar angulation, 2 or more years of growth left', 'Above-elbow cast in supination and extension against brachioradialis', 'McRae ch. 24.'],
        ['Over 30 degrees or off-ended', 'Closed reduction and moulded cast, films within 1 week; a single retrograde k-wire through the radial styloid if it slips', 'McRae ch. 24.'],
        ['Physeal fracture with translation over 50%', 'Mould, or k-wire through the radial styloid; wire out at about 3 weeks; no manipulation after 5 days', 'McRae ch. 24.'],
        ['Handbook: displacement over 1 mm, angulation over 10 degrees, or an adolescent scaphoid', 'Long arm thumb spica cast for 6 weeks', 'Handbook ch. 46.']
      ]),
      facts(
        ['Scaphoid in a child: most are minimally displaced; cast for 4 to 8 weeks until healed. In an older child with a higher-energy injury, use the adult scaphoid rules.', 'McRae ch. 24, carpus.'],
        ['Fingers and metacarpals: buddy strapping or a malleable splint for 1 to 2 weeks; reduce finger fractures within 3 to 5 days.', 'McRae ch. 24, hand.']
      ),
      link('/topic/trauma-scaphoid-guide', 'Scaphoid (adult rules)')
    ] },
    { id: 'rockwood', title: 'Cross-check: Rockwood and Wilkins children 9e', refs: ['rwc9-ch9', 'rwc9-ch8', 'koval-hof6'], blocks: [
      table('Rockwood and Wilkins against this page', ['Point', 'Rockwood and Wilkins children 9e', 'This page (McRae)'], [
        ['Torus fractures', 'Simple removable splint is enough; once comfortable begin movement. Healing usually 3 to 4 weeks. No long-term problems', 'Removable wrist splint 2 to 3 weeks, no formal follow-up. Rockwood says 3 to 4 weeks'],
        ['Accepted alignment (shaft)', 'Established criteria: 100% translation, up to 15 degrees of angulation and up to 45 degrees of malrotation. Cast and surgery each have their own trade-offs', 'Cast if under 15 degrees (McRae). Same angle; the 45 degrees of rotation is Rockwood only'],
        ['Refracture', 'Forearm shaft is the commonest site of refracture; it can occur 6 to 12 months after the injury; splint for a further period after the cast', 'About 5% at plate ends (McRae); no sport for 2 months after cast. Rockwood gives the 6 to 12 month window'],
        ['Flexible nail size', '1.5 to 2.5 mm; a nail too large causes incarceration or distraction, especially in the ulna, and delays union. One text size rule: implant 60% to 70% of the isthmus width', 'Not over 50% of the isthmus; usually 1.5 to 2.5 mm. Rockwood allows a larger nail (60% to 70%); the page warns against over 50%'],
        ['Nail removal', 'Nails were removed at about 6 months in the series shown; implants out only after clear healing, then a period of splint protection', 'Out at 3 to 6 months'],
        ['Both-bone cast follow-up', 'Weekly follow-up and films in unstable casts', 'Films at 1 week, and at 2 weeks over 10 years']
      ], RWC9_CH(9, 'Diaphyseal Radius and Ulna Fractures', 'Mehlman CT, Wall EJ')),
      warn('Not compared: Monteggia and Galeazzi (Rockwood children ch. 11), the plate versus nail choice by age, and forearm remodelling by age were not compared.')
    ] },
    { id: 'koval', title: 'Cross-check: Handbook of Fractures 6e', refs: ['koval-hof6', 'mcrae4-c24'], blocks: [
      table('Handbook of Fractures against McRae', ['Point', 'Handbook of Fractures', 'McRae'], [
        ['Shaft acceptable alignment', 'Up to 1 cm bayonet if under 8 to 10 years; no deformity accepted over 10 years; 15 degrees of wrist correction under 10', 'Under 15 degrees, no malrotation, radial bow kept'],
        ['Cast length', 'Long arm cast 4 to 8 weeks, to short arm at 4 to 6 weeks', 'Cast off at 3, 4 or 6 weeks by age'],
        ['Nails out', '6 to 9 months', '3 to 6 months'],
        ['Re-fracture', '5%, commoner after greenstick and plate removal', 'About 5%'],
        ['Wrist displaced fracture', 'Long arm thumb spica 6 weeks if over 1 mm or 10 degrees', 'Colles-type cast 3 to 5 weeks by age']
      ], KOVAL_CH(45, 'Pediatric Forearm'))
    ] }
  ]
});

export const traumaPaedsHip = pack({
  id: 'trauma-paeds-hip-guide', title: 'Child Hip: Fracture, Dislocation, Slipped Epiphysis', place: 'traumaPaedsLower', updated: '2026-12-24',
  summary: 'Child hip: Delbet fracture types and avascular necrosis, spica or screws, traumatic dislocation, slipped capital femoral epiphysis, Loder stable and unstable, Southwick angle, in situ screw, opposite hip',
  aliases: ['paediatric hip fracture', 'Delbet', 'child femoral neck fracture', 'hip spica', 'child hip dislocation', 'SCFE', 'slipped capital femoral epiphysis', 'slipped upper femoral epiphysis', 'Loder', 'Southwick', 'Klein line', 'frog lateral', 'in situ pinning', 'AVN child hip', 'limp child knee pain'],
  badges: ['Rockwood children ch. 23', 'McRae ch. 25', 'Handbook ch. 47'],
  basis: 'McRae 4e ch. 25 (Pelvis, Hip) and Handbook of Fractures 6e ch. 47. Cross-checked against Rockwood and Wilkins children 9e ch. 23 and the Handbook of Fractures 6e (see the cross-check sections)',
  tagline: 'A child hip fracture is an emergency because of avascular necrosis. A teenager with knee or thigh pain and a limp has a slipped epiphysis until a frog lateral film says otherwise.',
  stats: [
    ['24 hours', 'Fix a displaced child hip fracture within this time to lower the risk of avascular necrosis', 'warn', 'McRae ch. 25, operative.'],
    ['About 40%', 'Overall avascular necrosis after child hip fracture (Handbook)', 'info', 'Handbook ch. 47, complications.'],
    ['60 degrees', 'Slip angle up to which in situ fixation with one screw is usual', 'op', 'McRae ch. 25, slipped epiphysis, operative.'],
    ['30 to 60%', 'Risk of a slip on the other side; consider fixing it', 'warn', 'McRae ch. 25, key point.']
  ],
  look: [
    ['Fracture: high-energy mechanism, severe pain, resists any hip movement.', 'McRae ch. 25, clinical features.'],
    ['Dislocation: hip flexed, adducted, internally rotated (posterior, over 90%); check the sciatic nerve and the femoral shaft.', 'McRae ch. 25, dislocation.'],
    'Slip: limp, thigh or knee pain, leg rotated outwards at rest'
  ],
  act: [
    ['AP pelvis and a lateral of the hip; for a slip, the frog lateral is the key view, because AP can look normal.', 'McRae ch. 25, radiological features.'],
    ['No cast or traction in the department: analgesia and refer. A suspected slip is admitted and does not weight-bear.', 'McRae ch. 25, inpatient referral.'],
    ['Reduce a dislocated hip without delay; scan after reduction for trapped fragments.', 'McRae ch. 25, reduction.']
  ],
  flags: [
    ['Do not stop at the knee: knee pain with a limp in a teenager is a hip until proved otherwise.', 'McRae ch. 25, clinical features of slip.'],
    ['Unstable slip (cannot weight-bear) carries about 50% avascular necrosis.', 'McRae ch. 25, Loder classification.']
  ],
  numbers: ['Delbet II (transcervical) is commonest', 'Unstable slip: AVN about 50%', 'Slip angle to 60 degrees: one screw in situ'],
  key: [
    ['Delbet type I may be a severe slip: look for thyroid, gonadal and renal disease.', 'McRae ch. 25, classification.'],
    ['Fixation of types II and III stays across the neck but does not cross the physis (smooth pins under 3 years).', 'McRae ch. 25, operative.'],
    ['Screening for hypothyroidism and renal failure is advised in any slip outside the usual age and build.', 'McRae ch. 25.']
  ],
  glance: [
    cards('Delbet types', ['I', 'Transphyseal', 'Highest AVN; check for slip', 'warn'], ['II', 'Transcervical', 'Commonest; high AVN', 'warn'], ['III and IV', 'Basicervical and intertrochanteric', 'Lower AVN; varus malunion', 'info']),
    sequence('Child hip pain or limp', 'Able to bear weight?', 'AP pelvis and frog lateral', 'Klein line', 'Stable or unstable (Loder)', 'Refer; do not delay'),
    dodont(['Ask for a frog lateral when a slip is possible', 'Warn the family about necrosis', 'Think of fixing the other hip'], ['Rely on an AP film alone', 'Treat knee pain as a knee', 'Cross the physis with screws in types II and III'])
  ],
  mistakes: [
    ['Looking at the knee', 'Hip pain refers to the thigh and the knee.', 'Examine the hip in every limping teenager (McRae ch. 25).'],
    ['Weight-bearing a possible slip', 'It can turn stable into unstable and raise necrosis risk.', 'Crutches and no weight until reviewed (McRae ch. 25, inpatient referral).'],
    ['Screw entry too low', 'A low start breaks the femur below the lesser trochanter.', 'Keep the entry above the lesser trochanter (McRae ch. 25, complications).']
  ],
  from: 'McRae 4e ch. 25; Handbook of Fractures 6e ch. 47.',
  refs: ['rwc9-ch23', 'koval-hof6', 'mcrae4-c25'],
  verify: ['ATLS is not among our sources.', 'McRae ch. 25 and Handbook of Fractures 6e ch. 47 were used. The Handbook chapter covers fractures and dislocation but not the slip; slip text is from McRae only. Percentages differ between the two sources and both are shown.', 'Rockwood and Wilkins children 9e ch. 23 was read for the key facts in the Rockwood section; where it differs from McRae both numbers are shown. Not every sentence of the chapter was compared.'],
  parts: [
    { id: 'fracture', title: 'Hip fracture (Delbet)', refs: ['mcrae4-c25', 'koval-hof6'], blocks: [
      quickFig('tr-pd-delbet', 'Delbet classification of child hip fractures: types IA, IB, II, III and IV.', L('25.1', '597')),
      fig('tr-pd-hipfix', 'A, Displaced Delbet type II femoral neck fracture. B, Closed reduction and cannulated screws that reach, but do not cross, the physis.', L('25.3', '598')),
      fig('tr-pd-spica', 'Hip spica cast.', L('25.2', '597')),
      table('Delbet types: share, AVN and treatment', ['Type', 'Handbook: share and AVN', 'Fixation'], [
        ['I Transphyseal', '8%; AVN approaches 100%', 'Closed reduction and pins, across the physis; remove when healed (McRae)'],
        ['II Transcervical', '45%; AVN up to 50%', 'Cannulated screws not crossing the physis; smooth pins under 3 years'],
        ['III Basicervical', '30%; AVN 20 to 30%', 'As type II'],
        ['IV Intertrochanteric', '10 to 15%; fewer problems', 'Spica, or a child hip plate']
      ], KOVAL_CH(47, 'Pediatric Hip Fractures and Dislocations')),
      ifthen('Which one, and when', [
        ['Undisplaced or minimally displaced in a toddler', 'Spica cast 3 to 4 weeks (McRae)', 'McRae ch. 25.'],
        ['Handbook: undisplaced type II', 'Abduction spica or in situ pinning; watch for coxa vara or non-union', 'Handbook ch. 47.'],
        ['Displaced (most are)', 'Reduce and fix within 24 hours; open (Smith-Petersen or Watson-Jones) if closed fails', 'McRae ch. 25.'],
        ['Type IV, nondisplaced (Handbook)', 'Traction 2 to 3 weeks then spica 6 to 12 weeks', 'Handbook ch. 47.']
      ]),
      facts(
        ['The femoral head blood supply comes mainly from the circumflex arteries; there is no supply across the physis and the ligamentum teres adds little under 8 years.', 'McRae ch. 25, vascular anatomy.'],
        ['Complications: avascular necrosis, premature physeal arrest with coxa breva, vara or valga, non-union. Acetabular fracture in a child hurts the triradiate cartilage.', 'McRae ch. 25.']
      )
    ] },
    { id: 'dislocation', title: 'Hip dislocation', refs: ['mcrae4-c25', 'koval-hof6'], blocks: [
      ifthen('What to do', [
        ['Dislocation in a child', 'Primary and secondary survey, then closed reduction without delay; mind the physis', 'McRae ch. 25.'],
        ['Reduction fails', 'Open reduction', 'McRae ch. 25.'],
        ['After reduction', 'MRI or CT for trapped fragments', 'McRae ch. 25.']
      ]),
      facts(
        ['Handbook: dislocation is commoner than fracture; two peaks, ages 2 to 5 and 11 to 15; posterior is 10 times commoner than anterior; look for a femoral fracture before manipulating.', 'Handbook ch. 47.'],
        ['Younger children can dislocate after a fall from standing height; older ones have more acetabular fractures.', 'Handbook ch. 47.']
      ),
      link('/topic/trauma-hip-dislocation-guide', 'Adult hip dislocation: reduction methods')
    ] },
    { id: 'scfe', title: 'Slipped capital femoral epiphysis', refs: ['mcrae4-c25'], blocks: [
      quickFig('tr-pd-scfe', 'Left slipped capital femoral epiphysis. A, Mild. B, Severe.', L('25.5', '600')),
      fig('tr-pd-southwick', 'Southwick slip angle: three lines on the frog lateral; the angle is the difference from the normal side (12 degrees is taken as normal if both are slipped).', L('25.4', '600')),
      fig('tr-pd-scfefix', 'A left slip fixed in situ; prophylactic fixation of the right hip.', L('25.6', '601')),
      ifthen('Which one, and when', [
        ['Stable slip (can bear weight, with or without crutches)', 'In situ fixation with one cannulated screw; slip angle up to 60 degrees', 'McRae ch. 25.'],
        ['Unstable slip (cannot bear weight)', 'Under 24 hours of history: closed reduction and fixation is defensible; longer: refer to a specialist centre (partial closed reduction, modified Dunn, surgical dislocation)', 'McRae ch. 25.'],
        ['Endocrine or renal slip', 'Fix the other hip at the same time', 'McRae ch. 25, key point.'],
        ['Any slip, other hip', 'Consider prophylactic fixation: 30 to 60% risk of a later slip', 'McRae ch. 25, key point.']
      ]),
      facts(
        ['Frog lateral is the key film; Klein line along the top of the neck should cross the epiphysis.', 'McRae ch. 25, radiological features.'],
        ['Complications: avascular necrosis (50% of unstable slips), chondrolysis from a screw in the joint, subtrochanteric fracture from a low entry, loss of fixation, early arthritis.', 'McRae ch. 25.'],
        ['There is no role for non-operative treatment: further slip is a real risk.', 'McRae ch. 25, non-operative.']
      ),
      link('/topic/trauma-pelvic-ring-guide', 'Pelvis (triradiate cartilage injuries)')
    ] },
    { id: 'rockwood', title: 'Cross-check: Rockwood and Wilkins children 9e', refs: ['rwc9-ch23', 'koval-hof6'], blocks: [
      table('Rockwood and Wilkins against this page', ['Point', 'Rockwood and Wilkins children 9e', 'This page (McRae)'], [
        ['Osteonecrosis by Delbet type', 'Moon and Mehlman: type I 38%, II 28%, III 18%, IV 5%', 'Type I about 100%, II up to 50%, III 20% to 30%, IV fewer. Rockwood gives lower figures for types I and II'],
        ['How common is each type', 'Type I about 8%, type II (transcervical) 45% to 50%, type III (cervicotrochanteric) about 34%, type IV (intertrochanteric) about 12%', '8%, 45%, 30%, 10% to 15%. Close; type III 34% against 30%'],
        ['Timing of fixation', 'Several series show less osteonecrosis when treated within 24 hours; others found no link. Early reduction may reduce tamponade', 'Reduce and fix within 24 hours. Rockwood is less certain it matters'],
        ['Spica after fixation', 'Types II and III: spica for at least 6 weeks when the implants do not cross the physis. Undisplaced type IV under 3 to 4 years: spica 6 to 12 weeks', 'Spica 6 to 12 weeks after traction (McRae), a shorter spica 3 to 4 weeks for dislocation. Dislocation: Rockwood 4 to 6 weeks in younger children'],
        ['Dislocation', 'Osteonecrosis in about 10%; urgent reduction may reduce it', 'Hip dislocation: reduce urgently. Same direction'],
        ['Complications of type III', 'Premature physeal closure 25%, coxa vara about 14%', 'Not stated']
      ], RWC9_CH(23, 'Fractures and Traumatic Dislocations of the Hip in Children', 'Goldstein RY, Kim YJ')),
      warn('Not compared: Slipped capital femoral epiphysis (the page uses McRae ch. 25) is not in Rockwood children ch. 23 and was not compared.')
    ] }
  ]
});

export const traumaPaedsFemur = pack({
  id: 'trauma-paeds-femur-guide', title: 'Child Femoral Shaft: Spica, Flexible Nail or Plate by Age', place: 'traumaPaedsLower', updated: '2026-12-24',
  summary: 'Child femoral shaft fracture: Pavlik, gallows traction, spica, flexible TENS nails, submuscular plate, lateral entry nail, acceptable deformity by age, abuse under 4 years, leg length',
  aliases: ['paediatric femur fracture', 'child femoral shaft', 'gallows traction', 'Bryant traction', 'spica cast', 'TENS nail femur', 'elastic nail', 'flexible nailing femur', 'submuscular plate', 'bridge plating', 'abuse femur fracture', 'overgrowth femur'],
  badges: ['Rockwood children ch. 24', 'McRae ch. 25', 'Handbook ch. 48'],
  basis: 'McRae 4e ch. 25 (Femur) and Handbook of Fractures 6e ch. 48. Cross-checked against Rockwood and Wilkins children 9e ch. 24 and the Handbook of Fractures 6e (see the cross-check sections)',
  tagline: 'Pick the treatment by age and weight: harness, spica, flexible nails, or plate. Under walking age, think of abuse first.',
  stats: [
    ['Up to 50%', 'Of femoral fractures in children under 4 can be non-accidental (McRae)', 'warn', 'McRae ch. 25, femoral shaft.'],
    ['Under 50 kg', 'Flexible nails only for a child under this weight', 'op', 'McRae ch. 25, surgical technique.'],
    ['12 kg', 'Gallows traction is for 6 to 18 months and under this weight', 'info', 'McRae ch. 25, non-operative.'],
    ['40%', 'Each of two nails is this share of the canal at its narrowest', 'info', 'McRae ch. 25, flexible nailing.']
  ],
  look: [
    ['Swollen, deformed thigh after a fall, sport or crash; boys 2.6 times more than girls.', 'McRae ch. 25, femoral shaft.'],
    ['Check the other injuries and give fluid if needed; check nerves and pulses.', 'McRae ch. 25, clinical features.'],
    'Splint or traction before the films to reduce gross deformity'
  ],
  act: [
    ['AP and lateral of the femur including hip and knee.', 'McRae ch. 25, radiological features.'],
    ['Pick the treatment from Table 25.1 by age and weight, then the family, local skill and equipment.', 'McRae ch. 25, orthopaedic management.'],
    ['Under walking age: rule out abuse; look for a pathological fracture in a weak bone.', 'McRae ch. 25.']
  ],
  flags: [
    ['Gallows traction in an older or heavier child can threaten circulation to the foot.', 'McRae ch. 25, non-operative.'],
    ['Do not use an adult piriformis-entry nail in a child: avascular necrosis of the head.', 'McRae ch. 25, intramedullary nailing.']
  ],
  numbers: ['Birth to 6 months: Pavlik or early spica', 'Over 5 years: nails or plate', 'Nail ends 10 to 15 mm outside the bone'],
  key: [
    ['Spica after traction a few days: less spasm and less shortening.', 'McRae ch. 25, spica casts.'],
    ['Overgrowth in the first 18 months can make the legs equal, so some shortening is allowed.', 'McRae ch. 25, complications.'],
    ['Flexible nails go in from the metaphysis, to avoid the physis, with two nails bracing the canal.', 'McRae ch. 25.']
  ],
  glance: [
    cards('Table 25.1 in short', ['Under 6 months', 'Pavlik harness or spica', '2 to 3 weeks', 'info'], ['6 months to 4 years', 'Traction or spica', 'About 1 week per year of age', 'op'], ['Over 4 years', 'Flexible nails or plate', 'Nails out after about 9 months', 'warn']),
    sequence('Child femur', 'Abuse? Pathological?', 'Splint or traction', 'Age and weight', 'Cast, nail or plate', 'Check alignment limits'),
    dodont(['Mark entry points 3 cm from the physis', 'Check the knee in flexion for nail ends', 'Allow touch weight-bearing in a stable pattern'], ['Hammer the nail against the far cortex', 'Use a diaphyseal entry point', 'Press on the calf in a spica'])
  ],
  mistakes: [
    ['Missing abuse in a young child', 'A femur fracture before walking has a high rate of abuse.', 'Rule out abuse before any other plan (McRae ch. 25).'],
    ['Using the same nail for a heavy child', 'Flexible nails lose stability above about 50 kg.', 'Plate or lateral-entry nail instead (McRae ch. 25).'],
    ['Accepting too much shortening in an older child', 'Limits fall with age.', 'Use Table 25.2 limits (McRae ch. 25).']
  ],
  from: 'McRae 4e ch. 25; Handbook of Fractures 6e ch. 48.',
  refs: ['rwc9-ch24', 'koval-hof6', 'mcrae4-c25'],
  verify: ['ATLS is not among our sources.', 'McRae ch. 25 and Handbook of Fractures 6e ch. 48 were used. The two limit tables differ in the sagittal plane at 2 to 5 years (McRae 30 degrees, Handbook 20) and shortening under 2 years (20 mm, Handbook 15 mm); both are shown.', 'Rockwood and Wilkins children 9e ch. 24 was read for the key facts in the Rockwood section; where it differs from McRae both numbers are shown. Not every sentence of the chapter was compared.'],
  parts: [
    { id: 'choose', title: 'Which one, and when', refs: ['mcrae4-c25', 'koval-hof6'], blocks: [
      quickFig('tr-pd-gallows', 'Gallows traction.', L('25.7', '603')),
      table('Treatment by age', ['Age', 'Options', 'Time'], [
        ['0 to 6 months', 'Pavlik harness; early spica', '2 to 3 weeks'],
        ['6 months to 4 years', 'Traction, early or delayed spica, (rarely external fixation)', '1 week per year of age'],
        ['4 to 11 years', 'Flexible nails; plating; (rarely external fixation)', 'Devices out after 9 months'],
        ['Over 11 years', 'Flexible nails; plate; lateral entry antegrade nail; external fixation', 'Devices out after 9 months']
      ], T(25, 'Lower limb paediatric trauma', 'Table 25.1', '603')),
      ifthen('Which one, and when', [
        ['Under 6 months', 'Pavlik harness (2 to 3 weeks) or spica', 'McRae ch. 25.'],
        ['6 to 18 months and under 12 kg', 'Gallows traction 2 to 3 weeks; not for older or heavier children', 'McRae ch. 25.'],
        ['Up to about 5 years', 'Spica cast under general anaesthesia with imaging; traction first for a few days if swollen or unstable (Handbook: spica 6 months to 4 years, over 95%)', 'McRae ch. 25; Handbook ch. 48.'],
        ['Over 5 years, under 50 kg, length-stable', 'Two flexible nails (TENS)', 'McRae ch. 25.'],
        ['Heavier child or length-unstable (comminuted, long spiral)', 'Submuscular bridge plate', 'McRae ch. 25.'],
        ['Near skeletal maturity', 'Lateral entry antegrade intramedullary nail (not piriformis entry until mature)', 'McRae ch. 25.'],
        ['Severe soft tissue damage or polytrauma', 'External fixation; higher refracture risk', 'McRae ch. 25.']
      ]),
      table('Acceptable limits: McRae against Handbook', ['Age', 'Varus/valgus (McRae, Handbook)', 'Front/back (McRae, Handbook)', 'Shortening in mm (McRae, Handbook)'], [
        ['Under 2 years', '30, 30', '30, 30', '20, 15'],
        ['2 to 5 years', '15, 15', '30, 20', '20, 20'],
        ['5 or 6 to 10 years', '10, 10', '15, 15', '15, 15'],
        ['Over 10 years', '5, 5', '10, 10', '10, 10']
      ], KOVAL_CH(48, 'Pediatric Femoral Shaft Fractures')),
      facts(
        ['Handbook: ages 4 to 12 flexible nails; 12 to maturity flexible if size permits or locked nails or submuscular plates; rotation up to 10 degrees is acceptable.', 'Handbook ch. 48.']
      )
    ] },
    { id: 'tens', title: 'Flexible nailing step by step', refs: ['mcrae4-c25'], blocks: [
      quickFig('tr-pd-femtens', 'TENS nailing of the femur.', L('25.8', '604')),
      fig('tr-pd-fembridge', 'Femoral bridge plating.', L('25.9', '604')),
      fig('tr-pd-tensret', 'Retrograde TENS femoral nail: correct positioning.', L('25.10', '606')),
      fig('tr-pd-tensante', 'Antegrade TENS femoral nail for a distal fracture.', L('25.11', '606')),
      ifthen('Technique', [
        ['Nail choice', 'Two identical nails, each 40% of the narrowest canal; pre-bend about 30 degrees with the apex at the fracture', 'McRae ch. 25.'],
        ['Retrograde (shaft proximal to the distal metadiaphyseal junction)', 'Two 2-cm incisions medial and lateral, entry 3 cm proximal to the physis; advance with small rotations; no hammer; tips in the proximal metaphysis; medial nail may exit the neck back', 'McRae ch. 25.'],
        ['Antegrade (at or below the distal junction)', 'Two entry points 2 to 3 cm apart on the lateral cortex just above the lesser trochanter; avoid lower entries (subtrochanteric fracture)', 'McRae ch. 25.'],
        ['Ends', 'Pull back 10 mm, cut, tap back; leave 10 to 15 mm outside the bone; check with the knee flexed', 'McRae ch. 25.'],
        ['After surgery', 'Light dressing 3 to 4 days; early hip and knee motion; touch weight-bearing; full weight when callus shows', 'McRae ch. 25.']
      ]),
      facts(
        ['Leg length difference is common: shortening in off-ended fractures, then overgrowth in the first 18 months. Malunion occurs but delayed or non-union is very rare.', 'McRae ch. 25, complications.'],
        ['Handbook: overgrowth of 1.5 to 2 cm is common at 2 to 10 years after spica; for over 3 cm of shortening, skeletal traction before the spica.', 'Handbook ch. 48.']
      ),
      fig('tr-pd-femmal', 'Malunion. A, Valgus malunion of a mid-shaft femoral fracture in a 3-year-old treated in traction. B, One year later, remodelling has occurred.', L('25.12', '607')),
      link('/topic/trauma-femoral-shaft-guide', 'Adult femoral shaft'),
      link('/topic/trauma-paeds-principles-guide', 'Child fracture principles and abuse')
    ] },
    { id: 'endcaps', title: 'End caps: a second opinion from AO', refs: ['aop3-4-4'], blocks: [
      quickFig('imp-esin-endcaps', 'Titanium elastic nails with end caps. (a, b) Self-tapping end cap and its adapter. (c) End caps in a model: only the distal part of the thread has bone contact. (d to h) Long spiral femoral fracture nailed with elastic nails plus end caps, healed.', AOP3_FIG('chapter 4.4 (Paediatric fractures; Slongo T, Hunter J)', '4.4-3a–h', '393')),
      facts(
        ['Elastic stable intramedullary nailing (ESIN) with the titanium elastic nail is the standard for diaphyseal fractures in children up to 50 or 60 kg, from about 3 to 4 years to puberty.', 'AO Principles ch. 4.4, section 6.5.'],
        ['End caps extend the indication to more complex fractures and older, heavier children, and add axial stability so the fracture does not collapse. Transverse fractures are a contraindication for end caps.', 'AO Principles ch. 4.4, sections 6.5 and 7.3.2.'],
        ['Around puberty or above about 12 to 13 years, the narrow canal limits ESIN. For transverse, oblique and multifragmentary fractures the adolescent lateral femoral nail with a strictly lateral trochanteric entry is the implant of choice. If the adolescent is too heavy for elastic nails, plate, preferably by the minimally invasive method.', 'AO Principles ch. 4.4, section 7.3.2.'],
        ['Classic antegrade nailing from the piriform fossa, and adult proximal femoral nails, must not be used in a growing child: avascular necrosis of the femoral head.', 'AO Principles ch. 4.4, section 7.3.2.'],
        ['Elastic nails in the forearm are removed at 6 months. Remove elastic nails only after full consolidation and recorticalisation. Refracture is a known problem, especially with external fixation.', 'AO Principles ch. 4.4, section 6.5.']
      ),
      link('/topic/trauma-nail-technique-guide', 'Nailing technique and checks (adult)')
    ] },
    { id: 'rockwood', title: 'Cross-check: Rockwood and Wilkins children 9e', refs: ['rwc9-ch24', 'koval-hof6'], blocks: [
      table('Rockwood and Wilkins against this page', ['Point', 'Rockwood and Wilkins children 9e', 'This page (McRae)'], [
        ['Abuse', 'Before walking age up to 80% of femoral fractures may be abuse; 67% of lower limb fractures under 18 months (against 1% over 18 months). Three risk factors (history, prior injury signs, pattern) together gave a 92% chance', 'Under 4 years: check for abuse (McRae). Rockwood is more specific about the age limit of 18 months'],
        ['Young infants', 'Pavlik harness or early spica; shortening 1 to 2 cm or angulation over 30 degrees may need reduction and spica', 'Pavlik harness (2 to 3 weeks) or spica. Same'],
        ['Spica age band', '6 months to 5 years: early spica casting is the treatment of choice if shortening is under 2 cm; 3 to 10 days of traction first if more shortening or marked instability', '6 months to 4 years traction or spica (McRae); up to about 5 years spica (Handbook). Same band'],
        ['5 to 11 years', 'Flexible intramedullary nails are the main treatment; submuscular plate or external fixator for length-unstable fractures or those in the proximal or distal third. Spica is not used in polytrauma, head injury, vascular injury, floating knee or multiple fractures', 'Over 5 years under 50 kg length-stable: two flexible nails; heavier or unstable: submuscular plate. Same'],
        ['Weight limit for flexible nails', 'Poorer results over 49 to 50 kg or older than 11 years', 'Flexible nails lose stability above about 50 kg. Same'],
        ['Acceptable alignment (Table 24-2)', 'Age: birth to 2 years 30/30 degrees and 15 mm; 2 to 5 years 15/20 and 20 mm; 6 to 10 years 10/15 and 15 mm; 11 years to maturity 5/10 and 10 mm', 'Page table shows both McRae and Handbook. Rockwood matches the Handbook column'],
        ['Shortening in a spica', 'Acceptable but should not exceed 2 cm; if shortening exceeds 2 cm use traction or an external fixator', 'Same upper limit as the page tables']
      ], RWC9_CH(24, 'Femoral Shaft Fractures', 'Flynn JM, Skaggs DL')),
      warn('Not compared: Nail ends 10 to 15 mm outside the bone, device removal after 9 months and one week per year of age were not found in Rockwood and stay McRae and Handbook.')
    ] }
  ]
});
