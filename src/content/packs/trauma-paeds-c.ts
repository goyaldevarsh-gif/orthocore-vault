import { KOVAL_CH, MCRAE_FIG, RWC9_CH } from '../courtesy';
import { cards, dodont, facts, fig, ifthen, link, pack, quickFig, sequence, table, warn } from './kit';

const L = (fig: string, page: string) => MCRAE_FIG(25, 'Lower limb paediatric trauma', fig, page);
const T = (ch: number, title: string, what: string, page: string) => `Courtesy: White TO, Mackenzie SP. McRae’s Orthopaedic Trauma and Emergency Fracture Management, 4th ed. (Elsevier, 2024), chapter ${ch} (${title}), ${what}, p. ${page}.`;

export const traumaPaedsKnee = pack({
  id: 'trauma-paeds-knee-guide', title: 'Child Knee: Distal Femur, Patella, Tibial Tuberosity, Proximal Tibia', place: 'traumaPaedsKneeLeg', updated: '2026-12-24',
  summary: 'Child knee injuries: distal femoral physeal fracture, patellar dislocation and sleeve fracture, tibial tuberosity (Watson-Jones), proximal tibial metaphysis and Cozen phenomenon, growth arrest',
  aliases: ['distal femoral physeal fracture', 'child knee fracture', 'Salter-Harris distal femur', 'patellar sleeve fracture', 'tibial tuberosity fracture', 'Watson-Jones', 'Cozen phenomenon', 'proximal tibia child', 'cylinder cast', 'popliteal artery child', 'tibial spine child', 'growth arrest knee'],
  badges: ['Rockwood children ch. 25', 'McRae ch. 25', 'Handbook ch. 49'],
  basis: 'McRae 4e ch. 25 (Knee) and Handbook of Fractures 6e ch. 49. Cross-checked against Rockwood and Wilkins children 9e ch. 25 and the Handbook of Fractures 6e (see the cross-check sections)',
  tagline: 'The distal femoral and proximal tibial growth plates grow fastest and sit next to the popliteal artery. Do not force a reduction; expect growth problems; follow up for 2 years.',
  stats: [
    ['Up to 50%', 'Of distal femoral physeal injuries show growth disturbance; follow for 2 years', 'warn', 'McRae ch. 25, distal femur complications.'],
    ['30 degrees', 'Sagittal angulation accepted in a pre-school child after closed reduction and cylinder cast', 'info', 'McRae ch. 25, non-operative.'],
    ['3 to 4 weeks', 'Cast until callus is visible after screw or wire fixation of a distal femoral fracture', 'op', 'McRae ch. 25, operative.'],
    ['12 to 24 months', 'Time for valgus after a proximal tibial metaphyseal fracture to appear (Cozen); it usually remodels over 2 to 3 years', 'info', 'McRae ch. 25, proximal tibial fractures.']
  ],
  look: [
    ['Swollen knee, tense haemarthrosis, will not bear weight; often a sports injury but ask about high energy.', 'McRae ch. 25, clinical features.'],
    ['Check pulses and nerves: the neurovascular structures behind the knee are vulnerable.', 'McRae ch. 25, distal femur and proximal tibia.'],
    'Inability to straight-leg-raise: patella or tuberosity'
  ],
  act: [
    ['AP and lateral knee; CT or MRI for intra-articular extension or soft tissue damage.', 'McRae ch. 25, radiological features.'],
    ['Splint first. Reduce gross deformity under sedation only if the limb is threatened: traction first, then varus or valgus, then flexion or extension. Never force it.', 'McRae ch. 25, immobilisation and referral.'],
    ['Refer all displaced physeal fractures; cylinder cast with slight knee flexion for undisplaced.', 'McRae ch. 25, orthopaedic management.']
  ],
  flags: [
    ['Do not reduce a proximal tibial fracture in the department unless there is critical ischaemia.', 'McRae ch. 25, proximal tibia.'],
    ['Tell the family about valgus (Cozen) after a metaphyseal tibial greenstick fracture before it happens.', 'McRae ch. 25, proximal tibia.']
  ],
  numbers: ['Distal femur: screws never cross the physis', 'Tuberosity: knee extension splint 4 weeks', 'Patellar sleeve: suture; knee in flexed cast or hinged brace 4 weeks'],
  key: [
    ['Salter-Harris III and IV need an anatomical reduction of the joint surface.', 'McRae ch. 25, distal femur operative.'],
    ['Pins that cross the physis are cut under the skin to lower the risk of joint infection.', 'McRae ch. 25.'],
    ['Buckle fractures of the distal femur are common in non-walking children with neuromuscular disease: have a low threshold for films.', 'McRae ch. 25, key point.']
  ],
  glance: [
    cards('Which part of the knee?', ['Distal femur', 'Salter-Harris II commonest', 'Cylinder cast or screws, wires; growth arrest up to 50%', 'warn'], ['Patella', 'Dislocation or sleeve fracture', 'Sleeve: suture the tendon to the pole', 'info'], ['Proximal tibia', 'Tuberosity (14 to 16) or metaphysis', 'Screws if displaced; warn about valgus', 'op']),
    sequence('Child knee injury', 'Pulses and nerves', 'Splint, films', 'Physis involved?', 'Cast or refer', 'Follow 2 years'),
    dodont(['Review films often in a cylinder cast', 'Use screws parallel to the physis', 'Check the popliteal pulse'], ['Force a stuck fracture', 'Cross the physis with screws', 'Ignore a high-energy knee because films look benign'])
  ],
  mistakes: [
    ['Calling a sleeve fracture a small avulsion', 'The fragment is cartilage with a little bone.', 'Look for a high patella and failed straight-leg raise; use ultrasound (McRae ch. 25).'],
    ['Treating a distal femur in a cast and not looking again', 'Position slips in the first weeks.', 'Frequent films in the cast (McRae ch. 25, non-operative).'],
    ['Discharging a proximal tibial greenstick without warning', 'Valgus may appear 1 to 2 years later.', 'Tell the family; review (McRae ch. 25).']
  ],
  from: 'McRae 4e ch. 25; Handbook of Fractures 6e ch. 49.',
  refs: ['rwc9-ch25', 'rwc9-ch26', 'koval-hof6', 'mcrae4-c25'],
  verify: ['ATLS is not among our sources.', 'McRae ch. 25 and Handbook of Fractures 6e ch. 49 were used. Patellar dislocation and tibial spine fracture are only mentioned in McRae (it refers to its other chapters); Handbook figures are quoted for tibial spine casting. Both sources are shown where they differ.', 'Rockwood and Wilkins children 9e ch. 25 was read for the key facts in the Rockwood section; where it differs from McRae both numbers are shown. Not every sentence of the chapter was compared.'],
  parts: [
    { id: 'femur', title: 'Distal femur', refs: ['mcrae4-c25', 'koval-hof6'], blocks: [
      quickFig('tr-pd-dfsh2', 'Salter-Harris II fracture of the distal femur.', L('25.13', '608')),
      fig('tr-pd-dfsh3', 'Salter-Harris III fracture. A, Fracture of the distal femur. B, Fixed with partially threaded screws.', L('25.14', '609')),
      fig('tr-pd-dfpins', 'Retrograde crossed Steinmann pins for a metaphyseal distal femoral fracture.', L('25.15', '609')),
      ifthen('Which one, and when', [
        ['Undisplaced', 'Cylinder cast with frequent films; no more than a short delay in checking position', 'McRae ch. 25.'],
        ['Pre-school child, displaced', 'Closed reduction and cylinder cast; up to 30 degrees sagittal angulation accepted, but no coronal angulation', 'McRae ch. 25.'],
        ['School age, Salter-Harris II, III, IV', 'Anatomical reduction; transverse compression screws in the metaphysis or epiphysis, not across the physis', 'McRae ch. 25.'],
        ['Transverse fracture or fragments too small for screws', 'Crossed wires through the condyles, crossing above the fracture; low entry angle; cut under skin', 'McRae ch. 25.'],
        ['After surgery', 'Cylinder cast, knee slightly flexed, off when callus shows at 3 to 4 weeks', 'McRae ch. 25.']
      ]),
      facts(
        ['Handbook: Salter-Harris II is 65% of distal femoral fractures; the physis grows about 9 mm a year; popliteal artery injury in about 10%, mainly in hyperextension injuries.', 'Handbook ch. 49.'],
        ['Handbook casting: 15 to 20 degrees flexion with a valgus mould for medial injuries; long-leg cast to 4 to 8 weeks.', 'Handbook ch. 49.'],
        ['Good recovery within 3 months, but growth disturbance in up to 50%: watch for 2 years.', 'McRae ch. 25.']
      )
    ] },
    { id: 'patella', title: 'Patella and tibial spine', refs: ['mcrae4-c25'], blocks: [
      fig('tr-pd-sleeve', 'Patellar sleeve fracture: an avulsion of the lower pole with a cartilage sleeve.', L('25.16', '610')),
      ifthen('Which one, and when', [
        ['Patellar dislocation, reduced spontaneously', 'Treat as maltracking or subluxation; locking and giving way are usually patellofemoral symptoms, not true locking', 'McRae ch. 25.'],
        ['Sleeve fracture (cannot straight-leg-raise, lower pole pain)', 'Ultrasound helps; suture the patellar tendon back to the lower pole; flexed cast or hinged brace 4 weeks', 'McRae ch. 25.'],
        ['Other patellar fracture', 'Same range as adult: see adult patella page', 'McRae ch. 25.'],
        ['Tibial spine fracture, ACL', 'Handbook: cast in extension 4 to 6 weeks; types I and II are 80%', 'Handbook ch. 49.']
      ]),
      link('/topic/trauma-patella-guide', 'Adult patella'),
      link('/topic/trauma-knee-dislocation-guide', 'Knee dislocation')
    ] },
    { id: 'tibia', title: 'Proximal tibia and tuberosity', refs: ['mcrae4-c25', 'koval-hof6'], blocks: [
      quickFig('tr-pd-cozen', 'Minimally displaced proximal tibial metaphyseal fracture that may lead to Cozen phenomenon (valgus).', L('25.17', '611')),
      fig('tr-pd-tuberosity', 'Watson-Jones classification of tibial tuberosity fractures, types I to III.', L('25.18', '611')),
      ifthen('Which one, and when', [
        ['Metaphyseal greenstick, benign look', 'Cast a few weeks; warn about valgus over 12 to 24 months; most remodel in 2 to 3 years, so treat conservatively', 'McRae ch. 25.'],
        ['Proximal tibial physis, undisplaced', 'Long-leg cast 4 to 6 weeks, then active movement', 'McRae ch. 25.'],
        ['Irreducible or displaced after closed reduction', 'Explore; interposed periosteum is common; crossed wires or transverse screws', 'McRae ch. 25.'],
        ['Tuberosity, minimal displacement', 'Extension knee splint 4 weeks', 'McRae ch. 25.'],
        ['Tuberosity, displaced (ages 13 to 16)', 'Reduce and fix with compression screws across the physis if near maturity; brace 4 weeks', 'McRae ch. 25.']
      ]),
      facts(
        ['Tuberosity fractures occur at 13 to 16 when the anterior physis closes; Osgood-Schlatter is a stable traction apophysitis, not a fracture.', 'McRae ch. 25.'],
        ['Handbook: tuberosity fracture is in athletic males of 14 to 16; long-leg cast in extension 4 to 6 weeks.', 'Handbook ch. 49.'],
        ['Compartment syndrome can follow tibial tuberosity and shaft fractures.', 'McRae ch. 25, key point.']
      ),
      link('/topic/trauma-compartment-guide', 'Compartment syndrome')
    ] },
    { id: 'rockwood', title: 'Cross-check: Rockwood and Wilkins children 9e', refs: ['rwc9-ch25', 'rwc9-ch26', 'koval-hof6'], blocks: [
      table('Rockwood and Wilkins against this page', ['Point', 'Rockwood and Wilkins children 9e', 'This page (McRae)'], [
        ['Distal femoral physis: growth disturbance', 'Complications needing more surgery in about 40% to 60%; growth disturbance in 52% in a meta-analysis of 564 fractures, whatever the type, reduction or treatment', 'Growth disturbance up to 50% (McRae); follow 2 years. Same figure'],
        ['Vascular risk', 'Popliteal artery may be injured by a displaced distal femoral physeal fracture (laceration, intimal tear, thrombosis)', 'Close to the popliteal artery; do not force reduction. Same'],
        ['Proximal tibial metaphyseal (Cozen) fracture', 'Metaphyseal fractures may autocorrect the valgus deformity; observation is warranted. Valgus appears over the first year or more', 'Valgus may appear 1 to 2 years later; most remodel over 2 to 3 years. Same'],
        ['Proximal tibial physis', 'Compartment syndrome and popliteal artery risk; use a univalved or bivalved cast and watch swelling', 'Cylinder or long-leg cast; frequent films. Rockwood adds the compartment warning'],
        ['Tibial spine', 'Meyers and McKeever classification; avulsion of the ACL insertion; cast in near-full extension for undisplaced types', 'Not a separate section on this page']
      ], RWC9_CH(25, 'Fractures of the Distal Femoral Physis', 'Andras L, Smith BG')),
      warn('Not compared: Patellar sleeve fracture and tibial tuberosity fracture treatment timings (4 weeks on the page) were not compared in detail.')
    ] },
    { id: 'koval', title: 'Cross-check: Handbook of Fractures 6e', refs: ['koval-hof6', 'mcrae4-c25'], blocks: [
      table('Handbook of Fractures against McRae', ['Point', 'Handbook of Fractures', 'McRae'], [
        ['Distal femur casting', 'Long-leg cast, flexion by direction; 4 to 8 weeks', 'Cylinder cast, slight flexion, until callus at 3 to 4 weeks'],
        ['Cause of arrest', 'Physeal bar; excise if under 30% and over 2 years of growth', 'Growth disturbance up to 50%; follow 2 years'],
        ['Tuberosity cast', 'Long-leg cast in extension 4 to 6 weeks', 'Extension splint 4 weeks'],
        ['Tibial spine', 'Extension cast 4 to 6 weeks (types I, II = 80%)', 'See adult knee pages']
      ], KOVAL_CH(49, 'Pediatric Knee'))
    ] }
  ]
});

export const traumaPaedsTibiaAnkle = pack({
  id: 'trauma-paeds-tibia-ankle-guide', title: 'Child Tibia, Ankle and Foot: Shaft, Toddler, Triplane, Tillaux', place: 'traumaPaedsKneeLeg', updated: '2026-12-24',
  summary: 'Child tibial shaft (cast limits, flexible nails), toddler fracture, distal tibial metaphysis, Dias-Tachdjian ankle classification, Tillaux and triplane fractures, SH VI lawnmower, child foot',
  aliases: ['child tibia fracture', 'tibial shaft child', 'toddler fracture', 'TENS nail tibia', 'wedging cast', 'Dias-Tachdjian', 'child ankle fracture', 'Tillaux', 'triplane fracture', 'juvenile Tillaux', 'lawnmower injury', 'distal tibial physis', 'child foot fracture', 'Salter-Harris V ankle'],
  badges: ['Rockwood children ch. 28', 'McRae ch. 25', 'Handbook ch. 50, 51, 52'],
  basis: 'McRae 4e ch. 25 (Tibia, Ankle, Foot) and Handbook of Fractures 6e ch. 50 to 52. Cross-checked against Rockwood and Wilkins children 9e ch. 28 and the Handbook of Fractures 6e (see the cross-check sections)',
  tagline: 'Most child tibia and ankle fractures heal in a cast. Look for the adolescent triplane and Tillaux fractures, order a CT, and follow a growth plate injury for 2 years.',
  stats: [
    ['Table 25.3', 'Under 8 years: 1 cm shortening, 10 degrees angulation or rotation; 8 and over: 0.5 cm and 5 degrees', 'op', 'McRae ch. 25, Table 25.3.'],
    ['2 mm', 'Displacement that needs reduction in Tillaux and triplane fractures', 'warn', 'McRae ch. 25, transitional fractures.'],
    ['2 years', 'Follow-up of every physeal ankle fracture, with 6-monthly films', 'info', 'McRae ch. 25, complications.'],
    ['Two-thirds', 'Of child tibial shaft fractures have an intact fibula, so varus drift is a risk', 'info', 'McRae ch. 25, diaphyseal fractures.']
  ],
  look: [
    ['Tibial shaft: obvious deformity after sport or a crash; check the skin, pulses, nerves and compartments.', 'McRae ch. 25, diaphyseal fractures.'],
    ['Ankle: pain over a malleolus or the fibular physis and cannot bear weight; test the proximal fibula and the fifth metatarsal base too.', 'McRae ch. 25, ankle.'],
    'Foot: crush or run-over injury; soft tissue is underestimated'
  ],
  act: [
    ['Tibia: AP and lateral including knee and ankle; realign under sedation; above-knee backslab.', 'McRae ch. 25, tibial shaft.'],
    ['Ankle: AP, mortise and lateral; CT for intra-articular or triplane. Below-knee backslab; undisplaced go home non-weight-bearing and elevated to clinic at 1 week.', 'McRae ch. 25, ankle.'],
    ['Foot: foot series; elevate; cast 2 to 6 weeks; admit crush injuries.', 'McRae ch. 25, foot.']
  ],
  flags: [
    ['A tibial shaft or tuberosity fracture can cause compartment syndrome in a child.', 'McRae ch. 25, key point.'],
    ['An apparent Salter-Harris II of the tibia in a 13 to 15 year old may be a triplane: get a CT.', 'McRae ch. 25, triplane.']
  ],
  numbers: ['Long-leg cast 15 degrees knee flexion 2 to 4 weeks, then short-leg', 'Ankle displacement over 2 mm: reduce', 'Foot cast 2 to 6 weeks'],
  key: [
    ['Wedge a cast within 2 to 3 weeks before callus forms.', 'McRae ch. 25, non-operative.'],
    ['In a distal tibial metaphyseal fracture, a few weeks in equinus is allowed to hold neutral alignment.', 'McRae ch. 25.'],
    ['Do not use an adult nail with a proximal physeal entry until a year before skeletal maturity.', 'McRae ch. 25, intramedullary nailing.']
  ],
  glance: [
    cards('Child ankle (Dias-Tachdjian)', ['SI, SER, SPF', 'Supination patterns', 'SH I fibula; SH II or III or IV tibia', 'info'], ['PEER', 'Pronation-eversion-external rotation', 'SH II tibia plus greenstick fibula', 'info'], ['Adolescent', 'Tillaux, triplane', 'CT; reduce over 2 mm', 'warn']),
    sequence('Child tibia or ankle fracture', 'Skin, nerves, compartments', 'Films, CT if intra-articular', 'Cast or reduce', 'Weekly or 1-week check', 'Growth follow-up'),
    dodont(['Check rotation as well as varus', 'Wedge within 2 to 3 weeks', 'Follow physeal fractures for 2 years'], ['Miss a SH V (swelling, normal film)', 'Use an adult proximal entry nail', 'Treat a crush foot as minor'])
  ],
  mistakes: [
    ['Missing rotation in a shaft cast', 'A fracture that looks varus may be malrotated.', 'Check rotation on follow-up (McRae ch. 25).'],
    ['Calling a triplane a simple physeal fracture', 'It is a multiplanar fracture that looks like SH II on the lateral.', 'Think of it in every 13 to 15 year old; CT (McRae ch. 25).'],
    ['Discharging a swollen ankle with normal films', 'A Salter-Harris I or V injury looks normal.', 'Cast, review at 1 week, and follow up (McRae ch. 25).']
  ],
  from: 'McRae 4e ch. 25; Handbook of Fractures 6e ch. 50, 51 and 52.',
  refs: ['rwc9-ch28', 'rwc9-ch29', 'rwc9-ch30', 'koval-hof6', 'mcrae4-c25'],
  verify: ['ATLS is not among our sources.', 'McRae ch. 25 and Handbook of Fractures 6e ch. 50 were used for the tibia. Ankle and foot are from McRae; the Handbook chapters 51 and 52 were not read in detail and are not quoted. Both sources are shown where they differ.', 'Rockwood and Wilkins children 9e ch. 28 was read for the key facts in the Rockwood section; where it differs from McRae both numbers are shown. Not every sentence of the chapter was compared.'],
  parts: [
    { id: 'shaft', title: 'Tibial shaft', refs: ['mcrae4-c25', 'koval-hof6'], blocks: [
      quickFig('tr-pd-tibtens', 'TENS nailing of the tibia: an oblique fracture united with acceptable valgus. A, AP. B, Lateral.', L('25.19', '613')),
      table('Acceptable limits for tibial shaft deformity', ['', 'Under 8 years', '8 years and over'], [
        ['Shortening', '1 cm', '0.5 cm'],
        ['Varus', '10 degrees', '5 degrees'],
        ['Valgus', '10 degrees', '5 degrees'],
        ['Front or back angulation', '10 degrees', '5 degrees'],
        ['Rotation', '10 degrees', '5 degrees']
      ], T(25, 'Lower limb paediatric trauma', 'Table 25.3', '613')),
      ifthen('Which one, and when', [
        ['Within the limits above', 'Long-leg cast 15 degrees knee flexion 2 to 4 weeks, then short-leg for a similar time; check rotation', 'McRae ch. 25.'],
        ['Angulation at the first review', 'Wedge the cast in the first 2 to 3 weeks, before callus forms', 'McRae ch. 25.'],
        ['Poor position', 'Manipulate under anaesthesia and cast', 'McRae ch. 25.'],
        ['Open fracture, failed cast, multiple injuries, cast impractical', 'Two antegrade flexible nails, each about 40% of the canal; short cast after for comfort', 'McRae ch. 25.'],
        ['Severe soft tissue damage', 'External fixation, with more malunion and refracture', 'McRae ch. 25.'],
        ['Distal metaphyseal fracture drifting into recurvatum', 'A few weeks of foot in equinus is allowed; unstable: plate or percutaneous wires', 'McRae ch. 25.'],
        ['Toddler (under 3 years, spiral, minimally displaced)', 'Long-leg cast 2 weeks (McRae); 2 to 3 weeks then short-leg 2 to 3 weeks (Handbook)', 'McRae ch. 25; Handbook ch. 50.']
      ]),
      facts(
        ['Handbook: tibia fractures are 15% of child fractures, mean age 8 years, 30% with a fibula fracture; the tibia is the second commonest bone broken in abuse.', 'Handbook ch. 50.'],
        ['Handbook casting: plantar flex 20 degrees for distal and middle thirds, 10 for proximal; knee 45 degrees at first; cast 4 to 6 weeks in a child.', 'Handbook ch. 50.']
      ),
      link('/topic/trauma-compartment-guide', 'Compartment syndrome')
    ] },
    { id: 'ankle', title: 'Ankle', refs: ['mcrae4-c25'], blocks: [
      quickFig('tr-pd-dias', 'Dias-Tachdjian classification of ankle fractures: supination-inversion, pronation-eversion-external rotation, supination-plantar flexion, supination-external rotation.', L('25.20', '614')),
      fig('tr-pd-sidisloc', 'Supination-inversion dislocation of the ankle. A, Salter-Harris IV of the medial malleolus with Salter-Harris I of the lateral malleolus. B, Reduced and fixed with cannulated screws.', L('25.21', '615')),
      ifthen('Which one, and when', [
        ['Undisplaced Salter-Harris I to V', 'Below-knee cast 4 to 8 weeks by age; film at 1 week', 'McRae ch. 25.'],
        ['Displaced SH I or II (over 10 degrees valgus, 5 varus, or 20 front or back tilt)', 'Closed reduction and cast', 'McRae ch. 25.'],
        ['Closed reduction fails', 'Periosteum or muscle is stuck in the fracture: small direct approach to remove it', 'McRae ch. 25.'],
        ['SH III or IV (intra-articular, transphyseal)', 'Anatomical reduction; wires or cannulated screws avoiding the physis if possible; non-weight-bearing in cast or boot 6 weeks', 'McRae ch. 25.'],
        ['SH VI lawnmower injury', 'Meticulous debridement and soft tissue cover; high risk of growth disturbance', 'McRae ch. 25.']
      ]),
      facts(
        ['SI stage 1 (a Salter-Harris I of the fibula) is the commonest child ankle fracture and may look normal on films: treat tenderness over the fibular physis as a fracture.', 'McRae ch. 25.'],
        ['Axial compression (Salter-Harris V) is suspected from gross swelling with no fracture; follow 2 years for arrest.', 'McRae ch. 25.'],
        ['Stiffness settles but symptoms can last 12 to 18 months.', 'McRae ch. 25, complications.']
      ),
      link('/topic/trauma-ankle-fracture-guide', 'Adult ankle fracture')
    ] },
    { id: 'transitional', title: 'Adolescent transitional fractures', refs: ['mcrae4-c25'], blocks: [
      quickFig('tr-pd-physclose', 'Distal tibial physeal closure from 13 to 15 years: medial first, then lateral.', L('25.22', '616')),
      fig('tr-pd-triplane', 'Triplane fracture. A, AP looks like Salter-Harris III. B, Lateral looks like Salter-Harris II.', L('25.23', '616')),
      ifthen('Which one, and when', [
        ['Tillaux (SH III, 13 to 16 years, anterolateral epiphysis avulsed by the AITFL)', 'Over 2 mm: reduce, wire or screw; under 2 mm: cast', 'McRae ch. 25.'],
        ['Triplane under 2 mm', 'Long-leg cast non-weight-bearing 3 weeks, then below-knee walking cast 3 weeks; repeat CT at 1 week', 'McRae ch. 25.'],
        ['Triplane over 2 mm', 'Reduce (closed, percutaneous or open) and stabilise with wires or screws; short-leg cast 6 weeks', 'McRae ch. 25.']
      ]),
      facts(
        ['CT is almost always needed in a suspected triplane; look closely at an apparent SH II of the tibia on the lateral view.', 'McRae ch. 25.']
      )
    ] },
    { id: 'foot', title: 'Child foot', refs: ['mcrae4-c25'], blocks: [
      ifthen('Which one, and when', [
        ['Most foot fractures', 'Strapping or cast 2 to 6 weeks; elevate the first week; change the cast after a week if swelling falls', 'McRae ch. 25.'],
        ['Crush or high-energy foot', 'Admit for elevation and observation, even with normal films; degloving is possible', 'McRae ch. 25.'],
        ['Open fracture', 'Admit for lavage and debridement; open toe fractures can often be washed under local anaesthetic', 'McRae ch. 25.'],
        ['Displaced talus or calcaneus, Lisfranc', 'Fix as in an adult; k-wires in the younger child, cannulated screws in the older', 'McRae ch. 25.'],
        ['Metatarsal or phalanx', 'Operate only for open injuries or deformity that buddy strapping cannot control; k-wires out at 3 weeks', 'McRae ch. 25.']
      ]),
      facts(
        ['The foot film changes with age: many ossification centres can mimic avulsion fractures, so use an atlas. In Lisfranc injuries, thick cartilage makes the gap look wider.', 'McRae ch. 25.'],
        ['Pin tract infection occurs in about 5%.', 'McRae ch. 25, complications.']
      ),
      link('/topic/trauma-foot-assess-guide', 'Adult foot assessment')
    ] },
    { id: 'rockwood', title: 'Cross-check: Rockwood and Wilkins children 9e', refs: ['rwc9-ch28', 'rwc9-ch29', 'rwc9-ch30', 'koval-hof6'], blocks: [
      table('Rockwood and Wilkins against this page', ['Point', 'Rockwood and Wilkins children 9e', 'This page (McRae)'], [
        ['Acceptable alignment (shaft)', 'Varus or valgus up to 10 degrees under age 8 and a little over 5 degrees at 8 and older; up to 10 degrees apex-anterior; minimal recurvatum; up to 1 cm of shortening; adolescents need at least 50% apposition', 'Under 8: 1 cm shortening, 10 degrees; 8 and over: 0.5 cm and 5 degrees (page). Same angles; shortening limit differs (1 cm against 0.5 cm in older children)'],
        ['Casting and wedging', 'Isolated cast treatment needs weekly visits and X-rays; wedge or re-reduce if position is lost; 4 to 6 weeks immobilisation; weight-bearing when callus is visible', 'Long-leg cast 2 to 4 weeks then short leg; wedge in the first 2 to 3 weeks. Rockwood gives a longer total of 4 to 6 weeks'],
        ['Varus drift', 'Varus develops in about 60% of isolated tibial fractures (intact fibula) in the first 2 weeks', 'Wedge early, which fits Rockwood'],
        ['Proximal tibial metaphysis', 'Long-leg cast 4 to 6 weeks until healed and non-tender', 'Long-leg cast 4 to 6 weeks. Same'],
        ['Ankle: when to reduce', 'Triplane and juvenile Tillaux: reduce if over 2 mm displaced; under 2 mm cast. CT is the way to define the fracture. Over 7 to 14 days after injury up to 2 mm may be accepted', 'Ankle displacement over 2 mm: reduce; CT for triplane. Same'],
        ['Ankle cast', 'Below-knee cast 3 to 4 weeks, first 1 to 2 weeks non-weight-bearing; then boot for a further 3 to 4 weeks', 'Below-knee cast 4 to 8 weeks by age; non-weight-bearing 6 weeks after fixation. Rockwood totals 6 to 8 weeks'],
        ['Distal fibula Salter-Harris I', 'Diagnosis is made when growth arrest appears later if the film is normal; the physeal sprain concept is debated', 'Treat fibular physis tenderness as a fracture. Rockwood notes the diagnosis is uncertain']
      ], RWC9_CH(28, 'Fractures of the Shaft of the Tibia and Fibula', 'Ho CA, Mooney JF')),
      warn('Not compared: Foot injuries (Rockwood children ch. 30), flexible nail details for the tibia, and toddler fracture casting times were not compared in detail.')
    ] }
  ]
});
