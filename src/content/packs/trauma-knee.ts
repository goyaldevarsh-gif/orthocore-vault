import { KOVAL_CH, MCRAE_FIG, RG10_CH } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, p, pack, quickFig, sequence, table, warn } from './kit';

const C = (fig: string, page: string) => MCRAE_FIG(19, 'Knee', fig, page);

export const traumaKneeDislocation = pack({
  id: 'trauma-knee-dislocation-guide', title: 'Knee Dislocation and Ligament Injuries', place: 'traumaKnee', updated: '2026-12-24',
  summary: 'Knee dislocation: reduce first, check the popliteal artery, Schenck classification, timing of surgery; isolated collateral, ACL and PCL injuries, tibial spine avulsion, acute meniscal tears and the locked knee',
  aliases: ['knee dislocation', 'tibiofemoral dislocation', 'popliteal artery injury', 'ABPI knee', 'Schenck', 'KD III', 'multiligament knee', 'MCL', 'LCL', 'posterolateral corner', 'ACL tear', 'PCL tear', 'Segond fracture', 'tibial spine fracture', 'Meyers McKeever', 'bucket handle', 'locked knee', 'meniscus tear', 'Pellegrini-Stieda', 'dimple sign', 'irreducible knee'],
  badges: ['Rockwood ch. 61', 'McRae ch. 19', 'Handbook ch. 34'],
  basis: 'McRae 4e ch. 19 (Knee) and Handbook of Fractures 6e ch. 34. Cross-checked against Rockwood and Green 10e ch. 61 and the Handbook of Fractures 6e (see the cross-check sections)',
  tagline: 'A knee that was dislocated is a limb-threatening injury until the popliteal artery is cleared. Reduce, splint, check pulses again and again.',
  stats: [
    ['Up to two-thirds', 'Of complete knee dislocations have already reduced before arrival (Handbook: 20% to 50%)', 'warn', 'McRae ch. 19; Handbook ch. 34.'],
    ['Under 0.9', 'ABPI: suspect an intimal tear and escalate', 'warn', 'McRae ch. 19; Handbook ch. 34.'],
    ['6 to 8 hours', 'Maximum ischaemic time for the limb (Handbook: revascularise within 8 hours)', 'warn', 'Handbook ch. 34.'],
    ['85%', 'Of frank haemarthrosis after knee injury is an ACL tear', 'info', 'McRae ch. 19, aspiration.']
  ],
  look: [
    ['High-energy injury, or low energy in the very obese; many present with a knee that looks normal because it reduced itself.', 'McRae ch. 19; Handbook ch. 34.'],
    ['Ask what happened to the patella: many patients say "dislocation" when they mean the patella.', 'McRae ch. 19, clinical features.'],
    'Examine every ligament, then pulses and the common peroneal nerve'
  ],
  act: [
    ['Reduce at once under sedation: gentle firm longitudinal traction with pressure over the proximal tibia. Do not wait for X-rays.', 'McRae ch. 19; Handbook ch. 34.'],
    ['Splint in about 30° of flexion, reassess pulses and congruity, admit for orthopaedic and vascular review.', 'McRae ch. 19, immobilization.'],
    ['Pulse absent after reduction: emergency exploration. Pulse present: ABPI and serial examination.', 'McRae ch. 19; Handbook ch. 34.']
  ],
  flags: [
    ['A diminished pulse, slow capillary return or ABPI under 0.9 may be an intimal tear that progresses to a dead leg.', 'McRae ch. 19, closed reduction.'],
    ['An irreducible knee (femoral condyle button-holed through the capsule, dimple sign) needs open reduction.', 'McRae ch. 19; Handbook ch. 34.']
  ],
  numbers: ['Popliteal artery injured: Rockwood 7% to 15% (recent), Handbook 20% to 60%', 'Common peroneal nerve injured: Handbook 10% to 35%, Rockwood about 25%', 'Early surgery within 1 to 2 weeks, or staged'],
  key: [
    ['Spasm is never an acceptable explanation for a missing pulse: treat it as an arterial injury.', 'Handbook ch. 34, vascular principles.'],
    ['Arthroscopy with torn capsule can leak fluid and cause compartment syndrome: cruciate reconstruction is done open early.', 'McRae ch. 19, orthopaedic management.'],
    ['PCL reconstruction comes first: ACL surgery before the PCL is never indicated.', 'Handbook ch. 34.']
  ],
  glance: [
    cards('Schenck (McRae)', ['KD I', 'One cruciate plus one collateral', 'Most common pattern named', 'info'], ['KD II', 'Both cruciates, no collateral', 'Very rare', 'info'], ['KD III', 'Both cruciates plus MCL (M) or LCL (L)', 'IIIM or IIIL', 'warn'], ['KD IV', 'Fracture dislocation', 'CT and MRI', 'op']),
    sequence('Dislocated knee', 'Reduce without waiting for X-ray', 'Splint at 30°', 'Pulses, capillary return, ABPI', 'Admit, repeat checks', 'MRI, then plan surgery'),
    dodont(['Reduce immediately', 'Examine pulses before and after', 'Repeat the vascular check hours later'], ['Attribute a missing pulse to spasm', 'Press in the popliteal fossa', 'Discharge a reduced knee dislocation'])
  ],
  mistakes: [
    ['Discharging a knee that "popped back"', 'Up to two-thirds reduce on their own and may hide a popliteal artery tear.', 'Ask about deformity, examine all ligaments, check ABPI and admit (McRae ch. 19).'],
    ['Waiting for radiographs before reducing', 'The artery is tented over the displaced bone.', 'Reduce first, image after (Handbook ch. 34).'],
    ['Calling a normal-looking ligament exam "sprain"', 'A knee that was dislocated can be stable in a brace and lose the diagnosis.', 'Document laxity and pulses, and review at 7 to 14 days (McRae ch. 19).']
  ],
  from: 'McRae 4e ch. 19; Handbook of Fractures 6e ch. 34.',
  refs: ['rg10-ch61', 'koval-hof6', 'mcrae4-c19'],
  verify: ['ATLS is not among our sources.', 'McRae ch. 19 and Handbook of Fractures 6e ch. 34 were used. The two sources differ on classification (McRae KD IV = fracture dislocation; Handbook has KD IV both collaterals and KD V fracture) and on timing of surgery; both are shown.', 'Rockwood and Green 10e ch. 61 was read for the key facts in the Rockwood section; where it differs from McRae both numbers are shown. Not every sentence of the chapter was compared.'],
  parts: [
    { id: 'anatomy', title: 'Anatomy and examination', refs: ['mcrae4-c19'], blocks: [
      fig('tr-kn-anat', 'Knee anatomy: cruciates, collaterals, menisci and extensor mechanism.', C('19.1', '421')),
      fig('tr-kn-menis2', 'Menisci seen from above: white zone, red zone and coronary ligament.', C('19.2', '422')),
      fig('tr-kn-nv', 'Neurovascular anatomy: the popliteal artery is tethered at the adductor hiatus and the soleus arch.', C('19.3', '423')),
      fig('tr-kn-collat', 'Testing the collateral ligaments in extension and at 30°.', C('19.5', '426')),
      fig('tr-kn-lachman', "Lachman's test (ACL).", C('19.6', '426')),
      fig('tr-kn-sag', 'Posterior sag and posterior drawer test (PCL).', C('19.7', '427')),
      fig('tr-kn-dial', 'Dial test for the posterolateral corner.', C('19.8', '427')),
      fig('tr-kn-mcm', "McMurray's test for the meniscus.", C('19.9', '427')),
      fig('tr-kn-normal', 'Normal radiographs of the knee: AP and lateral.', C('19.10', '429')),
      facts(
        ['Examine in the order collaterals, ACL (Lachman, pivot shift), PCL (sag, posterior drawer), PLC (dial test), menisci (McMurray).', 'McRae ch. 19, special tests.'],
        ['A significant effusion that appears within 4 hours is usually a haemarthrosis, and 85% of these are ACL ruptures; aspiration also helps diagnosis and pain.', 'McRae ch. 19, examination and aspiration.'],
        ['Mark the dorsalis pedis and posterior tibial pulses with ink; an ankle-brachial index under 0.9 is abnormal.', 'McRae ch. 19, neurovascular assessment.']
      )
    ] },
    { id: 'first', title: 'Reduce, assess, splint', refs: ['mcrae4-c19', 'koval-hof6'], blocks: [
      quickFig('tr-kn-disloc', 'Knee dislocation: a lateral view that looks surprisingly benign.', C('19.15', '431')),
      facts(
        ['Reduce under procedural sedation: gentle firm longitudinal traction with pressure over the displaced proximal tibia until a soft clunk.', 'McRae ch. 19, closed reduction.'],
        ['Anterior: traction and lift the distal femur. Posterior: traction, extend and lift the proximal tibia. Medial or lateral: traction with sideways translation. Rotatory: traction with derotation.', 'Handbook ch. 34, treatment.'],
        ['Immobilise in 30° of flexion in a full-leg backslab (or an extension splint if there was no deformity) and reassess.', 'McRae ch. 19, immobilization.'],
        ['Dysfunction of the common peroneal nerve after closed reduction is usually neurapraxia; explore only if new after manipulation.', 'McRae ch. 19, closed reduction.']
      ),
      link('/topic/trauma-limb-threat-guide', 'Limb-threatening injury and vascular check'),
      link('/topic/trauma-compartment-guide', 'Compartment syndrome')
    ] },
    { id: 'choose', title: 'Which one, and when', refs: ['mcrae4-c19', 'koval-hof6'], blocks: [
      ifthen('Vascular status after reduction', [['No pulse after reduction', 'Immediate surgical exploration; temporary shunt or repair; fasciotomy as needed', 'McRae ch. 19; Handbook ch. 34 (ischaemia 6 to 8 hours).'], ['Pulse reduced, slow capillary return or ABPI under 0.9', 'Urgent angiography or vascular review, serial examination', 'McRae ch. 19; Handbook ch. 34.'], ['Pulse normal and ABPI over 0.9', 'Observe with serial examinations; angiography not routine', 'Handbook ch. 34 (selective angiography; controversy).']]),
      ifthen('Timing and method of surgery', [['Contaminated wound or critical ischaemia', 'Emergency surgery; spanning external fixator if the soft tissues or repair need protection', 'McRae ch. 19; Handbook ch. 34.'], ['Capsule intact and knee reduced', 'Early surgery within 1 to 2 weeks, or staged repair then cruciate reconstruction at 8 to 12 weeks', 'McRae ch. 19.'], ['Capsule torn (fluid leak risk)', 'Do cruciate reconstruction open, not arthroscopically', 'McRae ch. 19.'], ['Bucket-handle meniscal tear', 'Early surgery to repair the meniscus', 'McRae ch. 19.'], ['Fracture dislocation (KD IV, Handbook KD V)', 'CT and MRI, fix the fracture, then reconstruct ligaments as needed', 'McRae ch. 19.'], ['Surgery delayed beyond 3 weeks', 'Collaterals repaired or reconstructed, arthroscopic cruciates; more stiffness and instability', 'McRae ch. 19.']]),
      table('Pattern and plan', ['Pattern', 'Plan'], [
        ['KD I: ACL plus MCL', 'MCL heals in 6 to 8 weeks in a hinged brace; ACL reconstruction later, electively'],
        ['KD I: ACL plus LCL/PLC', 'Early repair of LCL/PLC (graft if tissue poor) with ACL reconstruction; some stage it'],
        ['KD II and III', 'Open surgery within 2 weeks; PCL (Achilles allograft common), ACL, then MCL or LCL/PLC'],
        ['Complete PLC disruption', 'Early open repair; late reconstruction is difficult (Handbook)'],
        ['Non-operative', 'Poor results in both sources; Handbook allows extension immobilisation for 6 weeks only for unsuitable patients']
      ], C('Knee dislocation text', '431 to 432')),
      facts(
        ['After surgery: range of movement first, then closed-chain strengthening, open-chain and proprioception, finally sport. Early active flexion can stretch a PCL graft.', 'McRae ch. 19, outpatient management.'],
        ['Stiffness: arthroscopic arthrolysis and manipulation for flexion; night extension splint for extension loss.', 'McRae ch. 19, complications.'],
        ['Peroneal palsy: one third recover, one third partly, one third remain severe; brace or tendon transfer for drop foot.', 'McRae ch. 19, complications.']
      )
    ] },
    { id: 'single', title: 'Single ligament, tibial spine, meniscus', refs: ['mcrae4-c19'], blocks: [
      fig('tr-kn-segond', 'Segond fracture (A, lateral tibial plateau avulsion) is almost pathognomonic of an ACL rupture; Pellegrini-Stieda lesion (B).', C('19.11 and 19.12', '429')),
      table('Isolated ligament grading', ['Ligament', 'Test', 'Grade 1', 'Grade 2', 'Grade 3'], [
        ['MCL / LCL', 'Valgus / varus stress at 30° and full extension', 'Tender, no laxity', 'Lax at 30° only', 'Lax in extension and at 30°'],
        ['ACL', 'Lachman: tibial translation', 'Under 5 mm', '5 to 10 mm', 'Over 10 mm'],
        ['PCL', 'Posterior drawer at 90°', 'Tibia still in front of condyle', 'Tibia to level of condyle', 'Tibia sags behind']
      ], C('Text', '433')),
      ifthen('Isolated injuries', [['MCL grade 1 or 2', 'No brace needed; physiotherapy; heals in 6 to 8 weeks', 'McRae ch. 19.'], ['MCL grade 3', 'Look for other instability as function returns', 'McRae ch. 19.'], ['LCL, fibular head avulsion', 'Usually operative: repair, fixation or graft; watch the peroneal nerve', 'McRae ch. 19.'], ['ACL, young or athletic', 'Reconstruction is discussed; delay over 6 months raises medial meniscal tears; prehabilitation first', 'McRae ch. 19.'], ['ACL, sedentary or over 35', 'Often asymptomatic without it; surgery less often needed', 'McRae ch. 19.'], ['PCL', 'Non-operative rehabilitation; reconstruct symptomatic grade 2 and 3, results less predictable', 'McRae ch. 19.']]),
      fig('tr-kn-meyers', 'Meyers and McKeever classification of tibial spine fractures.', C('19.16', '435')),
      facts(
        ['Tibial spine avulsion is an ACL avulsion, most common in children and young adults. Type I undisplaced; II hinged at the front; III the whole eminence is up (IIIB rotated).', 'McRae ch. 19, tibial spine fractures.'],
        ['Undisplaced: extension splint or cast for 6 weeks with radiographic checks. Displaced, block to extension or lax Lachman: arthroscopic fixation with a cannulated screw or suture.', 'McRae ch. 19.']
      ),
      fig('tr-kn-menisc', 'Meniscal tears: radial, parrot-beak, horizontal cleavage, longitudinal, bucket-handle, and repair.', C('19.17', '436')),
      facts(
        ['A locked knee means a rubbery block to extension, not stiffness or pain-limited flexion. Do not try to unlock it in the Emergency Department.', 'McRae ch. 19, key point.'],
        ['Bucket-handle tears with both sides in the red zone are repaired, ideally within 3 or 4 weeks; irreparable tears are resected.', 'McRae ch. 19, operative.'],
        ['Young patient with joint-line tenderness but full extension: spontaneous recovery over 2 or 3 weeks is usual; MRI if uncertain.', 'McRae ch. 19, non-operative.']
      )
    ] },
    { id: 'rockwood', title: 'Cross-check: Rockwood and Green 10e', refs: ['rg10-ch61', 'koval-hof6'], blocks: [
      table('Rockwood and Green against this page', ['Point', 'Rockwood and Green 10e', 'This page (McRae)'], [
        ['Popliteal artery injury', 'Historically thought 7% to 40%; more recent studies 7% to 15%', '20% to 60% (Handbook). Rockwood gives a lower, more recent figure'],
        ['Screening', 'Ankle-brachial index in every presumed or documented knee dislocation: normal 0.91 to 1.3; under 0.90 needs further imaging; ABI over 0.9 has 100% negative predictive value for a major arterial lesion. If over 0.9, serial pulse checks at admission, 4 to 6 hours, 24 and 48 hours; if under 0.9, CT angiogram (near 100% sensitivity and specificity). Compare with the other leg in older patients', 'ABPI under 0.9 abnormal; admit for review. Same cut-off; Rockwood adds the serial exam schedule'],
        ['Peroneal nerve', 'Complete palsy: only 38% recovered antigravity dorsiflexion against 83% for partial palsy; 38.4% of complete palsies recovered function in a systematic review', '10% to 35% injured (Handbook); recovery not given'],
        ['Open dislocation', 'Between 5% and 17% of knee dislocations are open; irrigate and debride as well as stabilise', 'Not stated'],
        ['Classification', 'Schenck (KD I to V by which ligaments are torn, with MRI); some doubt its reliability', 'Not used on this page'],
        ['Immobilisation if non-operative', 'Full extension in a long-leg cylinder cast or splint for at least 3 weeks, up to 6 weeks; not longer than 6 weeks; the older 8 to 12 weeks is historical', 'Splint in 30° flexion (McRae). Handbook: extension for 6 weeks only for unsuitable patients'],
        ['Timing of surgery', 'Controversial: one review favours early surgery, another found more arthrofibrosis; a 2022 meta-analysis found no difference in motion or function, but more chondral and meniscal injury when delayed. PLC injuries reconstructed within 2 to 3 weeks (consensus)', 'Within 1 to 2 weeks or staged at 8 to 12 weeks. Same range']
      ], RG10_CH(61, 'Knee Dislocations', 'James P. Stannard and Jarod A. Richards')),
      warn('Not compared: MCL, ACL and PCL isolated injury pages are in the sports and arthroscopy tracks; this page keeps the dislocation only.')
    ] },
    { id: 'koval', title: 'Cross-check: Handbook of Fractures 6e', refs: ['koval-hof6', 'mcrae4-c19'], blocks: [
      table('Handbook of Fractures against McRae', ['Point', 'Handbook of Fractures', 'McRae'], [
        ['Spontaneous reduction', '20% to 50%', 'Up to two thirds'],
        ['Classification', 'Modified Schenck KD I to V (KD I = PCL intact; KD IV both collaterals; KD V fracture)', 'KD I to IV (KD I one cruciate plus one collateral; KD IV fracture dislocation)'],
        ['Vascular', 'Artery injured 20% to 60%; 6 to 8 hours ischaemic; revascularise within 8 hours; ABI under 0.9 for angiography', 'ABPI under 0.9 suggests intimal tear; angiography selective'],
        ['Reduction', 'Maneuvers per direction; never press the popliteal space; posterolateral often irreducible (dimple sign)', 'Longitudinal traction with tibial pressure; irreducible button-holing'],
        ['Splint', '20° to 30° flexion; ex-fix for gross instability, obesity, polytrauma, vascular repair', '30° flexion backslab; transarticular frame if compromised soft tissue'],
        ['Surgery', 'Most authors repair; PCL first; ACL before PCL never; HO common', 'Early within 1 to 2 weeks, staged, or delayed; open if capsule torn']
      ], KOVAL_CH(34, 'Knee Dislocation (Femorotibial)'))
    ] }
  ]
});

export const traumaExtensorMechanism = pack({
  id: 'trauma-extensor-mechanism-guide', title: 'Quadriceps and Patellar Tendon Rupture', place: 'traumaKnee', updated: '2026-12-24',
  summary: 'Extensor mechanism rupture: quadriceps tendon over 40, patellar tendon under 40, straight leg raise, Insall-Salvati ratio, ultrasound, repair through patellar tunnels, brace and weight-bearing',
  aliases: ['quadriceps tendon rupture', 'patellar tendon rupture', 'extensor mechanism', 'cannot straight leg raise', 'patella alta', 'patella baja', 'Insall Salvati', 'Krackow', 'Hughson', 'protection wire', 'tibial tuberosity avulsion', 'Osgood Schlatter', 'ciprofloxacin tendon'],
  badges: ['Rockwood ch. 60', 'McRae ch. 19', 'Handbook ch. 35'],
  basis: 'McRae 4e ch. 19 (Quadriceps and patellar tendon ruptures) and Handbook of Fractures 6e ch. 35. Cross-checked against Rockwood and Green 10e ch. 60 and the Handbook of Fractures 6e (see the cross-check sections)',
  tagline: 'Cannot straight-leg raise after a stumble means a ruptured extensor mechanism until proved otherwise. Repair complete tears, and do not over-tighten.',
  stats: [
    ['Over 40', 'Quadriceps tendon age group, rupture about 2 cm above the patella', 'info', 'McRae ch. 19, Fig. 19.18.'],
    ['Under 40', 'Patellar tendon age group, often sporting', 'info', 'McRae ch. 19, Fig. 19.18.'],
    ['0.8 to 1.2', 'Normal Insall-Salvati ratio: under 0.8 patella alta, over 1.2 baja', 'info', 'McRae ch. 19; Handbook ch. 35.'],
    ['8 weeks', 'Hinged brace restricted to 30° after repair (McRae)', 'op', 'McRae ch. 19, postoperative restrictions.']
  ],
  look: [
    ['Sudden pain or a pop after a stumble or forceful quadriceps contraction; risk: ciprofloxacin, steroid injection, diabetes, renal disease, inflammatory arthritis.', 'McRae ch. 19, clinical features.'],
    ['Palpable gap in the tendon (clearer with the knee flexed) and loss of active extension.', 'McRae ch. 19.'],
    'The patient cannot perform a straight leg raise'
  ],
  act: [
    ['AP and lateral knee: soft-tissue defect, avulsed flake, high-riding patella (tendon) or low patella (quadriceps).', 'McRae ch. 19; Handbook ch. 35.'],
    ['Ultrasound is far more sensitive than radiographs and settles doubt; MRI also works.', 'McRae ch. 19; Handbook ch. 35.'],
    ['Extension splint, crutches, weight-bearing allowed in the splint; refer to orthopaedics.', 'McRae ch. 19, immobilization.']
  ],
  flags: [
    ['A partial tear with an intact straight leg raise may be treated in a brace; a complete rupture is operative.', 'McRae ch. 19; Handbook ch. 35.'],
    ['Do not confuse with a patellar fracture or tibial tuberosity avulsion (child).', 'McRae ch. 19.']
  ],
  numbers: ['Repair: three 2.5 mm longitudinal patellar drill holes', 'Brace 0 to 30° for 8 weeks (McRae)', 'Handbook: knee immobiliser or cylinder 5 to 6 weeks'],
  key: [
    ['Placing the tunnels too anterior tilts the patella and raises contact pressure.', 'McRae ch. 19, surgical technique.'],
    ['It is easy to over-tighten a protection wire and produce patella baja.', 'McRae ch. 19, surgical technique.'],
    ['Avoid a tourniquet: it stops the quadriceps from sliding.', 'McRae ch. 19, set-up.']
  ],
  glance: [
    cards('Who ruptures what', ['Quadriceps tendon', 'Over 40', 'About 2 cm above patella', 'info'], ['Patellar tendon', 'Under 40', 'Often sport or degeneration', 'info'], ['Tibial tuberosity', 'Child', 'Avulsion or Osgood-Schlatter', 'warn'], ['Patella', 'All adults', 'Fracture, see patella page', 'info']),
    sequence('Extensor injury', 'Straight leg raise', 'Palpate the gap', 'X-ray and ultrasound', 'Splint, crutches', 'Repair if complete'),
    dodont(['Test straight leg raise in every knee injury', 'Use ultrasound if unsure', 'Compare patellar height with the other knee'], ['Over-tighten the wire', 'Use a tourniquet', 'Miss a steroid or quinolone history'])
  ],
  mistakes: [
    ['Missing the rupture because the knee can extend a little', 'Intact retinacula can allow some extension with a torn tendon.', 'Test a straight leg raise against gravity and image the gap (McRae ch. 19; Handbook ch. 35).'],
    ['Putting the drill holes too anterior', 'The patella tilts into the trochlea and the knee hurts.', 'Place the holes so the tendon sits anatomically (McRae ch. 19).'],
    ['Skipping ultrasound when plain films are normal', 'Radiographs miss soft-tissue ruptures.', 'Ultrasound is more sensitive (McRae ch. 19).']
  ],
  from: 'McRae 4e ch. 19; Handbook of Fractures 6e ch. 35.',
  refs: ['rg10-ch60', 'koval-hof6', 'mcrae4-c19'],
  verify: ['ATLS is not among our sources.', 'McRae ch. 19 and Handbook of Fractures 6e ch. 35 were used. They disagree on hinged braces: McRae uses a hinged brace limited to 30°, the Handbook says hinged braces are not indicated for extensor injuries. Both are shown.', 'Rockwood and Green 10e ch. 60 was read for the key facts in the Rockwood section; where it differs from McRae both numbers are shown. Not every sentence of the chapter was compared.'],
  parts: [
    { id: 'assess', title: 'Assess', refs: ['mcrae4-c19'], blocks: [
      fig('tr-ex-views', 'Patellofemoral views: Hughston (55 degrees of flexion), Merchant (45 degrees) and Laurin (20 degrees) (Handbook Fig. 35.5).', KOVAL_CH(35, 'Patella and Extensor Mechanism Injuries')),
      fig('tr-ex-insall', 'Insall-Salvati ratio: tendon length (LT) divided by patellar length (LP) on a lateral at 30 degrees of flexion; normal 0.8 to 1.2, over 1.2 patella alta, under 0.8 baja. McRae divides the other way, so its cut-offs are reversed (Handbook Fig. 35.6).', KOVAL_CH(35, 'Patella and Extensor Mechanism Injuries')),
      quickFig('tr-kn-extensor', 'Extensor mechanism injuries by site and age.', C('19.18', '438')),
      fig('tr-kn-screen', 'Screening movements: straight leg raise, extension to 0°, flexion to 140°.', C('19.4', '424')),
      facts(
        ['Quadriceps tendon ruptures about 2 cm above the patella in degenerative tendon in people over 40; the patellar tendon ruptures in under-forties.', 'McRae ch. 19.'],
        ['Ratio as McRae gives it: patellar length divided by patellar tendon length; normal 0.8 to 1.2. Under 0.8 is patella alta (suggests patellar tendon rupture); over 1.2 patella baja. Rockwood gives normal 1.02 with under 1 as alta, the same direction. The classic Insall-Salvati ratio is tendon length divided by patellar length, which turns these cut-offs round, so check which definition a source uses.', 'McRae ch. 19; Rockwood and Green 10e ch. 60; Handbook ch. 35.'],
        ['If a defect is present but extension is possible, the retinacula are intact; no extension means both tendon and retinacula torn.', 'Handbook ch. 35, quadriceps tendon.']
      )
    ] },
    { id: 'choose', title: 'Which one, and when', refs: ['mcrae4-c19', 'koval-hof6'], blocks: [
      ifthen('Repair or brace', [['Partial tear with intact straight leg raise (ultrasound)', 'Hinged brace limited to 30° for 8 weeks (McRae); immobilise in extension 4 to 6 weeks (Handbook)', 'McRae ch. 19; Handbook ch. 35.'], ['Complete rupture, quadriceps or patellar', 'Operative repair', 'McRae ch. 19; Handbook ch. 35.'], ['Chronic quadriceps tear with a retracted tendon', 'V-Y advancement (Codivilla) may be needed', 'Handbook ch. 35.'], ['Tendon tissue poor', 'Reinforce with an allograft (Handbook); protection wire or heavy suture (McRae)', 'Handbook ch. 35; McRae ch. 19.']]),
      table('Brace and loading after repair', ['', 'McRae', 'Handbook'], [
        ['Device', 'Hinged knee brace, 0 to 30° for 8 weeks', 'Knee immobiliser or cylinder cast for 5 to 6 weeks; hinged bracing not indicated'],
        ['Weight-bearing', 'Full weight-bearing allowed', 'Immediate, in extension, as tolerated'],
        ['Early work', 'Isometric quads at once', 'Not stated; physical therapy for strength and motion']
      ], C('Text', '439 to 440'))
    ] },
    { id: 'repair', title: 'Repair step by step', refs: ['mcrae4-c19'], blocks: [
      fig('tr-kn-ptrepair', 'Patellar tendon repair: sutures through three longitudinal patellar drill holes (1), tied (2).', C('19.19', '439')),
      fig('tr-kn-protwire', 'Protection wire for a patellar tendon repair.', C('19.20', '440')),
      facts(
        ['Supine, usually no tourniquet; 20 cm midline incision exposing the tendon and patella.', 'McRae ch. 19, surgical technique.'],
        ['Krackow-type whipstitch with two strong non-absorbable sutures; cyclic loading to tighten.', 'McRae ch. 19, surgical technique.'],
        ['Three 2.5 mm longitudinal patellar drill holes; two limbs through the central hole and one each side; flex to 45° to inspect the repair.', 'McRae ch. 19, surgical technique.'],
        ['Protection wire is rarely needed with modern sutures; if used, compare patellar height with the normal knee on lateral fluoroscopy.', 'McRae ch. 19, surgical technique.'],
        ['Handbook: repair close to the articular surface to avoid tilting; suture anchors or bone tunnels; complications are rerupture, quadriceps weakness, loss of flexion and infection.', 'Handbook ch. 35.']
      )
    ] },
    { id: 'rg-steps', title: 'The operation, step by step (Rockwood)', refs: ['rg10-ch60'], blocks: [
      p('Repair of Acute Extensor Tendon Rupture. Key surgical steps from Rockwood and Green 10e, ch. 60.'),
      how([ 'Anterior longitudinal midline incision' ],[ 'Expose tendon rupture' ],[ 'Remove nonviable tendon edges' ],[ 'Place grasping stitches in tendon with no. 5 nonabsorbable suture' ],[ 'Reattach patellar or quadriceps tendon through parallel longitudinal drill holes in the patella' ],[ 'Secure sutures over bone bridges in full extension' ],[ 'Secure sutures with suture anchors at bony avulsion site (alternative)' ],[ 'Assess strength of repair with controlled flexion' ],[ 'Consider adding a cerclage wire from quadriceps tendon to tibial tubercle for patellar tendon injury' ],[ 'Perform multilayer closure' ])
    ] },
    { id: 'rockwood', title: 'Cross-check: Rockwood and Green 10e', refs: ['rg10-ch60', 'koval-hof6'], blocks: [
      table('Rockwood and Green against this page', ['Point', 'Rockwood and Green 10e', 'This page (McRae)'], [
        ['Insall-Salvati ratio', 'Rockwood compares the height of the patella to the length of the patellar tendon: normal 1.02 ± 0.13; under 1 suggests patella alta and disruption of the patellar tendon; over 1 patella baja and quadriceps tendon disruption', 'Page now follows Rockwood and McRae: patella length divided by tendon length; McRae uses 0.8 to 1.2 with under 0.8 alta. The classic Insall-Salvati method divides tendon length by patella length, which turns the thresholds round'],
        ['Screening', 'Straight leg raise and active extension; MRI is the usual imaging for suspected extensor injury', 'Straight leg raise and ultrasound. Same'],
        ['Age', 'Not given in the part searched', 'Quadriceps over 40, patellar under 40 (McRae and Handbook)'],
        ['Brace after repair', 'Rockwood chapter 60 does not give a specific protocol in the text we searched', 'Hinged brace 0 to 30° for 8 weeks (McRae); knee immobiliser 5 to 6 weeks (Handbook)']
      ], RG10_CH(60, 'Patellar Fractures and Dislocations and Extensor Mechanism Injuries', 'Philip K. Lim, Christen E. Chalmers, and John A. Scolaro')),
      warn('Not compared: Repair technique and brace protocol stay with McRae and the Handbook; they are not set out in the Rockwood chapter text we searched. The Insall-Salvati wording on the page was corrected to match the sources.')
    ] },
    { id: 'koval', title: 'Cross-check: Handbook of Fractures 6e', refs: ['koval-hof6', 'mcrae4-c19'], blocks: [
      table('Handbook of Fractures against McRae', ['Point', 'Handbook of Fractures', 'McRae'], [
        ['Age', 'Quadriceps over 40; patellar under 40', 'Same'],
        ['Risk factors', 'Tendinitis, steroids (anabolic and injected), diabetes, inflammatory arthropathy, renal failure; patellar: RA, SLE', 'Renal disease, diabetes, inflammatory joint disease, steroid or quinolone; ciprofloxacin'],
        ['Imaging', 'AP and lateral; MRI or ultrasound if unclear; Blumensaat line', 'Insall-Salvati; ultrasound far more sensitive'],
        ['Non-operative', 'Incomplete tears with full active extension; extension 4 to 6 weeks', 'Partial tears with intact SLR in a hinged brace, 30°, 8 weeks'],
        ['After repair', 'Knee immobiliser or cylinder 5 to 6 weeks; immediate weight-bearing in extension; no hinged brace', 'Hinged brace 0 to 30° for 8 weeks; full weight-bearing']
      ], KOVAL_CH(35, 'Patella and Extensor Mechanism Injuries'))
    ] }
  ]
});

export const traumaPatella = pack({
  id: 'trauma-patella-guide', title: 'Patellar Fracture and Patellar Dislocation', place: 'traumaKnee', updated: '2026-12-24',
  summary: 'Patellar fracture: classification, tension band wire, screws, plate, partial or total patellectomy; patellar dislocation: reduction, bracing, MPFL, Q angle, Insall-Salvati',
  aliases: ['patella fracture', 'patellar fracture', 'tension band patella', 'patellectomy', 'bipartite patella', 'patellar dislocation', 'MPFL', 'Q angle', 'skyline view', 'Merchant', 'osteochondral fragment', 'recurrent patellar instability', 'TT-TG', 'apprehension test', 'knee extension splint'],
  badges: ['Rockwood ch. 60', 'McRae ch. 19', 'Handbook ch. 35'],
  basis: 'McRae 4e ch. 19 (Patellar fractures, Patellar dislocation) and Handbook of Fractures 6e ch. 35. Cross-checked against Rockwood and Green 10e ch. 60 and the Handbook of Fractures 6e (see the cross-check sections)',
  tagline: 'Fix a displaced patella to restore the joint surface and the extensor lever. Treat a first dislocation without surgery unless there is a loose body.',
  stats: [
    ['Over 2 mm', 'Articular step: operate (Handbook; displacement over 3 mm)', 'op', 'Handbook ch. 35, operative.'],
    ['6 weeks', 'Average time to union', 'info', 'McRae ch. 19, outpatient.'],
    ['Over 50%', 'Of patients get post-traumatic arthritis in long studies', 'warn', 'Handbook ch. 35, complications.'],
    ['After 2nd dislocation', 'MPFL reconstruction becomes the usual option (Handbook)', 'op', 'Handbook ch. 35.']
  ],
  look: [
    ['Fracture: stumble with quadriceps pull, fall on the knee, or dashboard; cannot straight leg raise.', 'McRae ch. 19, patellar fractures.'],
    ['Dislocation: lateral, often already reduced; medial retinaculum tender, apprehension positive.', 'McRae ch. 19, patellar dislocation.'],
    'Check hip, femur, tibia and ankle in high energy'
  ],
  act: [
    ['AP and lateral; skyline only if undisplaced and uncertain (a bipartite patella is smooth, superolateral).', 'McRae ch. 19; Handbook ch. 35.'],
    ['Extension knee splint and crutches, weight-bearing allowed; refer displaced fractures.', 'McRae ch. 19, immobilization.'],
    ['Reduce a dislocated patella by pushing it medially and anteriorly over the lateral edge.', 'McRae ch. 19, closed reduction.']
  ],
  flags: [
    ['Open fracture: urgent surgery. CT showing air in the joint can identify it (Handbook).', 'Handbook ch. 35, clinical evaluation.'],
    ['After a dislocation look for a loose osteochondral body; MRI for large haemarthrosis.', 'McRae ch. 19, patellar dislocation.']
  ],
  numbers: ['Operate if displacement over 3 mm or step over 2 mm (Handbook)', 'Tension band: two longitudinal wires plus figure-of-eight', 'Allow 0 to 45° in a brace after fixation (McRae)'],
  key: [
    ['Intact retinacula can leave active extension preserved even with a patellar fracture.', 'Handbook ch. 35, anatomy.'],
    ['Most displaced patellar fractures are intra-articular and treated operatively.', 'McRae ch. 19, operative.'],
    ['Almost every first-time patellar dislocation is non-operative.', 'McRae ch. 19, non-operative.']
  ],
  glance: [
    cards('Fixation options', ['Tension band', 'Two K-wires plus figure-of-eight', 'Transverse fracture', 'op'], ['With cerclage', 'Add wire round the patella', 'Stellate, comminuted', 'warn'], ['Screws', 'Interfragmentary or cannulated', 'Vertical or screw-wire', 'info'], ['Excision', 'Partial or total patellectomy', 'Last resort', 'warn']),
    sequence('Patella fracture', 'Straight leg raise', 'AP and lateral', 'Displaced? fix', 'Brace 0 to 45°, full weight-bearing', 'Check at 1 and 6 weeks'),
    dodont(['Repair the retinaculum', 'Check the hip and femur in high energy', 'Reduce a dislocated patella by pushing medially'], ['Ignore an open wound over the patella', 'Order a skyline X-ray in an acutely painful knee', 'Operate on every first dislocation'])
  ],
  mistakes: [
    ['Mistaking a bipartite patella for a fracture', 'It is smooth edged, superolateral and often bilateral (about 8%).', 'Look at the margins and compare the other knee (Handbook ch. 35).'],
    ['Missing a loose body after dislocation', 'A small fleck on the X-ray can be an osteochondral fragment.', 'Check films and MRI for large haemarthrosis (McRae ch. 19).'],
    ['Treating an extension lag as a sprain', 'Loss of active extension means the extensor mechanism or the fracture needs repair.', 'Test the straight leg raise and aspirate if painful (McRae ch. 19; Handbook ch. 35).']
  ],
  from: 'McRae 4e ch. 19; Handbook of Fractures 6e ch. 35.',
  refs: ['rg10-ch60', 'koval-hof6', 'mcrae4-c19'],
  verify: ['ATLS is not among our sources.', 'McRae ch. 19 and Handbook of Fractures 6e ch. 35 were used. They differ on hinged bracing and on how long to protect a dislocated patella; both are shown.', 'Rockwood and Green 10e ch. 60 was read for the key facts in the Rockwood section; where it differs from McRae both numbers are shown. Not every sentence of the chapter was compared.'],
  parts: [
    { id: 'fracture', title: 'Patellar fracture', refs: ['mcrae4-c19', 'koval-hof6'], blocks: [
      quickFig('tr-kn-ptypes', 'Patellar fracture types: undisplaced, transverse, lower pole, stellate, vertical, osteochondral.', C('19.21', '440')),
      fig('tr-kn-pxr', 'Transverse patellar fracture with some comminution, AP and lateral.', C('19.22', '441')),
      fig('tr-kn-pskyline', 'Minimally displaced vertical fracture: AP, and articular congruity on the skyline.', C('19.23', '441')),
      facts(
        ['Direct blows give stellate or comminuted patterns with little displacement; indirect pull gives a transverse pattern, usually with loss of extension.', 'Handbook ch. 35, mechanism.'],
        ['Skyline views are uncomfortable acutely: use only for an undisplaced fracture of uncertain diagnosis.', 'McRae ch. 19, radiological features.']
      )
    ] },
    { id: 'choose', title: 'Which one, and when', refs: ['mcrae4-c19', 'koval-hof6'], blocks: [
      ifthen('Fracture treatment', [['Undisplaced, especially vertical (McRae); under 2 to 3 mm with under 1 to 2 mm step and intact extension (Handbook)', 'Non-operative: hinged brace and weight-bearing for 6 weeks (McRae); cylinder or immobiliser 4 to 6 weeks (Handbook)', 'McRae ch. 19; Handbook ch. 35.'], ['Displaced, intra-articular (most)', 'Open reduction and internal fixation', 'McRae ch. 19; Handbook ch. 35.'], ['Transverse, good bone', 'Tension band: two longitudinal K-wires plus figure-of-eight wire', 'McRae ch. 19.'], ['Stellate or comminuted', 'Add a cerclage wire; or cannulated screws with wire through them; dorsal plate if dorsal cortex incompetent (Handbook)', 'McRae ch. 19; Handbook ch. 35.'], ['Small comminuted pole fragment', 'Excise it and repair the tendon (partial patellectomy)', 'McRae ch. 19; Handbook ch. 35.'], ['Unreconstructable', 'Total patellectomy: quadriceps peak torque falls by 50% (Handbook)', 'McRae ch. 19; Handbook ch. 35.']]),
      table('After fixation', ['', 'McRae', 'Handbook'], [
        ['Splint or brace', 'Hinged brace, 0 to 45° range, weight-bearing in brace', 'Splint 3 to 6 days, then motion; hinged bracing not indicated; immobilise 3 to 6 weeks if repair is marginal'],
        ['Follow-up', 'Week 1 wound and films; week 6 review; union average 6 weeks', 'Early active-assisted motion; full weight-bearing in extension'],
        ['After partial or total patellectomy', 'Not stated', 'Long leg cast at 10° of flexion for 3 to 6 weeks']
      ], C('Text', '441 to 443'))
    ] },
    { id: 'tension', title: 'Tension band step by step', refs: ['mcrae4-c19'], blocks: [
      fig('tr-kn-pfix', 'Patellar fixation: two wires with figure-of-eight (A), added cerclage (B), screws (C).', C('19.24', '442')),
      fig('tr-kn-ptbw', 'Tension band wire: longitudinal wires, figure-of-eight, tightening.', C('19.25', '444')),
      facts(
        ['Supine, usually without a tourniquet; longitudinal incision; clear the fragments and reduce; a finger through the retinacular rent confirms the joint surface.', 'McRae ch. 19, surgical technique.'],
        ['Drive two longitudinal wires, loop the figure-of-eight behind them through the quadriceps and patellar tendons close to bone, tighten and twist.', 'McRae ch. 19, surgical technique.'],
        ['Bend the wires back into the tendon and repair the retinaculum last; check at 60° flexion.', 'McRae ch. 19, surgical technique.']
      )
    ] },
    { id: 'dislocation', title: 'Patellar dislocation', refs: ['mcrae4-c19', 'koval-hof6'], blocks: [
      fig('tr-kn-qangle', 'Quadriceps (Q) angle: the pull of the quadriceps lies lateral to the mechanical axis.', C('19.26', '444')),
      ifthen('Dislocation treatment', [['First dislocation, no loose body', 'Non-operative: wean the brace in 1 to 2 weeks and start active physiotherapy (McRae); extension brace 3 weeks then progressive flexion, wean 6 to 8 weeks (Handbook)', 'McRae ch. 19; Handbook ch. 35.'], ['Loose osteochondral body or displaced osteochondral fracture', 'Arthroscopic removal; large lateral condyle fragments may be fixed', 'McRae ch. 19; Handbook ch. 35.'], ['Open injury', 'Debride and close', 'McRae ch. 19.'], ['Recurrent instability, femoral dysplasia, high Q angle', 'MPFL reconstruction; distal realignment if the tuberosity is lateral (high TT-TG)', 'McRae ch. 19; Handbook ch. 35.'], ['Acute dislocation in a young athlete with medial avulsion or tilt', 'Surgery may be offered (Handbook: MPFL repair or reconstruction)', 'Handbook ch. 35.']]),
      facts(
        ['Reduce by thumbs on the lateral edge, pushing medially and anteriorly into the trochlea.', 'McRae ch. 19, closed reduction.'],
        ['MPFL reconstruction is now favoured over repair because repair fails more often; reconstruction is indicated after a second dislocation.', 'Handbook ch. 35.'],
        ['Redislocation is more likely under age 20.', 'Handbook ch. 35, complications.']
      )
    ] },
    { id: 'rg-steps', title: 'The operation, step by step (Rockwood)', refs: ['rg10-ch60'], blocks: [
      p('Modified Anterior Tension Band. Key surgical steps from Rockwood and Green 10e, ch. 60.'),
      how([ 'Anterior longitudinal midline incision' ],[ 'Avoid unnecessary undermining of tissue' ],[ 'Expose fracture and clear of debris' ],[ 'Assess degree of injury and define fracture pattern' ],[ 'Simplify fracture pattern with K-wires or screws when able' ],[ 'Reduce fracture' ],[ 'Place two 1.6-mm K-wires perpendicularly across fracture, 5 mm below anterior cortical surface' ],[ 'Pass 18-gauge wire beneath patellar tendon posterior to K-wires' ],[ 'Cross limbs of wire over anterior patella' ],[ 'Pass wire through quadriceps tendon directly adjacent and posterior to K-wire ends proximally and distally' ],[ 'Tighten wire by twisting both limbs of the wire simultaneously' ],[ 'Acutely bend proximal K-wire ends with a heavy needle driver and direct tip posteriorly' ],[ 'Impact bent ends of proximal K-wires toward patella using a bone tamp' ],[ 'Acutely bend distal K-wire ends posteriorly or cut just beyond cerclage wire to avoid prominence' ],[ 'Thorough suture repair of any medial and lateral retinacular injury' ]),
      p('Cannulated Screw Tension Band. Key surgical steps from Rockwood and Green 10e, ch. 60.'),
      how([ 'Same exposure and reduction as for modified anterior tension band technique' ],[ 'Place two cannulated screw guidewires perpendicularly across fracture 5 mm below anterior cortical surface' ],[ 'Drill with cannulated drill over guidewires' ],[ 'Use depth gauge for screw lengths' ],[ 'Insert screws' ],[ 'Pass a single wire (18-gauge minimum size) through each cannulated screw' ],[ 'Cross proximal and distal limbs of the two wires over anterior patella to form figure of eight' ],[ 'Tighten wires simultaneously' ],[ 'Bend wire twists posteriorly into deep soft tissue' ]),
      p('Longitudinal Anterior Banding and Cerclage Wiring. Key surgical steps from Rockwood and Green 10e, ch. 60.'),
      how([ 'Same positioning, exposure, and reduction as for modified anterior tension band technique' ],[ 'Cerclage wire placement with use of angiocatheter or hemostat, followed by tightening for articular surface reduction' ],[ 'Longitudinal anterior banding via drilled tunnels and wire passage and tightening' ]),
      p('Plate Fixation. Key surgical steps from Rockwood and Green 10e, ch. 60.'),
      how([ 'Same exposure and reduction as for modified anterior tension band technique' ],[ 'K-wire provisional fixation' ],[ 'Locking or nonlocking plate fixation' ],[ 'Suture fixation of retinacular or tendinous tissue' ]),
      p('Partial Patellectomy. Key surgical steps from Rockwood and Green 10e.'),
      how([ 'Anterior longitudinal midline incision' ],[ 'Expose fracture' ],[ 'Assess degree of injury and determine which fragments are salvageable' ],[ 'Remove nonviable patellar fragments' ],[ 'Reduce and internally fix retained fragments' ],[ 'Place grasping stitch in tendon' ],[ 'Reattach patellar or quadriceps tendon through three parallel drill holes' ],[ 'Secure suture over bone bridges in full extension' ],[ 'Assess strength of repair with controlled flexion' ],[ 'Consider adding cerclage wire from quadriceps tendon to tibial tubercle' ],[ 'Perform multilayer closure' ]),
      p('Total Patellectomy. Key surgical steps from Rockwood and Green 10e.'),
      how([ 'Anterior longitudinal midline incision' ],[ 'Expose fracture' ],[ 'Assess degree of injury and determine if patellar salvage is possible' ],[ 'Remove patellar fragments' ],[ 'Imbricate redundant extensor mechanism tissue with heavy braided nonabsorbable suture' ],[ 'Check extensor mechanism tension at 90 degrees of flexion' ],[ 'Perform multilayer closure' ],[ 'Advance VMO' ])
    ] },
    { id: 'rockwood', title: 'Cross-check: Rockwood and Green 10e', refs: ['rg10-ch60', 'koval-hof6'], blocks: [
      table('Rockwood and Green against this page', ['Point', 'Rockwood and Green 10e', 'This page (McRae)'], [
        ['Displaced fracture', 'Fragment separation over 3 mm or articular incongruity over 2 mm defines displaced; the degree of comminution is usually underestimated on plain films, so CT can help', 'Operate if gap over 3 mm or step over 2 mm (Handbook). Same'],
        ['Non-operative', 'Intact extensor mechanism, vertical fractures, minimal articular displacement (under 3 mm), or patients unfit for anaesthesia', 'Undisplaced, intact extension. Same'],
        ['Operative options', 'ORIF (tension band wire, cannulated-screw tension band, or plates and screws), partial patellectomy with soft-tissue repair, or total patellectomy. Plate and screw constructs are supported for comminuted patterns; tension band wiring has a high success rate', 'Tension band wire, screws, plate, partial or total patellectomy. Same'],
        ['Total patellectomy', 'High patient dissatisfaction, reduced quadriceps strength, residual pain and functional disability; partial patellectomy remains an option in some circumstances', 'Quadriceps peak torque falls by 50% (Handbook). Same direction'],
        ['Vertical fracture', 'About 20% of patellar fractures; usually lateral facet; a bipartite patella is smooth-edged and superolateral', 'Bipartite about 8% bilateral. Same pattern'],
        ['Occult open fracture', 'A laceration over the patella may communicate with the joint: 150 mL saline load test', 'Not on this page']
      ], RG10_CH(60, 'Patellar Fractures and Dislocations and Extensor Mechanism Injuries', 'Philip K. Lim, Christen E. Chalmers, and John A. Scolaro')),
      warn('Not compared: Patellar dislocation (MPFL, brace, rehabilitation) is covered in the second half of chapter 60 and was not compared line by line.')
    ] },
    { id: 'koval', title: 'Cross-check: Handbook of Fractures 6e', refs: ['koval-hof6', 'mcrae4-c19'], blocks: [
      table('Handbook of Fractures against McRae', ['Point', 'Handbook of Fractures', 'McRae'], [
        ['Non-operative fracture', 'Under 2 to 3 mm fragment gap and 1 to 2 mm step, intact extension; cylinder or immobiliser 4 to 6 weeks', 'Undisplaced fractures, hinged brace, full weight-bearing, 6 weeks'],
        ['Surgery indications', 'Lag of extension, step over 2 mm, gap over 3 mm, open', 'Most displaced intra-articular fractures'],
        ['Fixation', 'Tension band, cerclage; dorsal plate for comminuted', 'Tension band, cerclage, screws'],
        ['Hinged brace after surgery', 'Not indicated', 'Hinged brace, 0 to 45°'],
        ['Dislocation, first', 'Brace 3 weeks locked extension, wean at 6 to 8 weeks', 'Wean from brace in 1 to 2 weeks; rapid physiotherapy'],
        ['MPFL', 'Reconstruct after second dislocation', 'MPFL reconstruction for recurrent instability']
      ], KOVAL_CH(35, 'Patella and Extensor Mechanism Injuries'))
    ] }
  ]
});
