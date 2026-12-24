import { RG10_FIG } from '../courtesy';
import { cards, dodont, facts, ifthen, link, pack, quickFig, sequence, table } from './kit';

const V = (n: string) => RG10_FIG(26, 'Schneider PS', n);
const TV = (what: string) => `Courtesy: Tornetta P III, Ricci WM, Ostrum RF, McKee MD, Ollivere BJ, de Ridder VA (eds). Rockwood and Green’s Fractures in Adults, 10th ed. (Wolters Kluwer, 2025), chapter 26 (Schneider PS), ${what}.`;
const TMC = (what: string) => `Courtesy: McRae R, Esser M. McRae’s Orthopaedic Trauma and Emergency Fracture Management, 4th ed. (Elsevier), chapter 2, ${what}.`;

export const traumaVte = pack({
  id: 'trauma-vte-fat-embolism-guide', title: 'VTE and Fat Embolism After Fracture', place: 'traumaVte', updated: '2026-12-24',
  summary: 'Venous thromboembolism in skeletal trauma: risk factors, TESS and TRiP(cast) scores, prophylaxis algorithm by risk group, timing and duration, diagnosis, treatment phases; fat embolism syndrome criteria and what to do',
  aliases: ['VTE', 'DVT', 'deep vein thrombosis', 'pulmonary embolism', 'PE', 'thromboprophylaxis', 'LMWH', 'enoxaparin', 'aspirin prophylaxis', 'TESS', 'TRiP cast', 'Wells score', 'D-dimer', 'IVC filter', 'fat embolism', 'fat embolism syndrome', 'FES', 'Gurd criteria', 'ARDS', 'petechial rash', 'Virchow triad', 'blood thinner after fracture'],
  badges: ['Rockwood ch. 26', 'McRae ch. 2'],
  basis: 'Rockwood and Green 10e ch. 26 (VTE in skeletal trauma: risk, prophylaxis algorithm, diagnosis, treatment) and McRae 4e ch. 2 and 5 (fat embolism)',
  tagline: 'Score the risk, start mechanical cover at once, start the drug as soon as bleeding is controlled, and keep it up for at least 28 days in high-risk fractures.',
  stats: [
    ['2 weeks', 'Highest VTE risk after injury; risk lasts 2 to 3 months', 'warn', 'Rockwood ch. 26, introduction.'],
    ['28 days', 'Minimum prophylaxis for high-risk fractures (author’s algorithm)', 'op', 'Rockwood ch. 26, author’s preferred prophylaxis.'],
    ['12 h', 'Start the drug if surgery will wait longer than this', 'info', 'Rockwood ch. 26, timing.'],
    ['3 months', 'Standard treatment phase for a provoked VTE', 'info', 'Rockwood ch. 26, treatment.']
  ],
  look: [
    ['Unilateral calf swelling or tenderness; calf more than 2 cm larger than the other side is the strongest sign.', 'Rockwood ch. 26, investigations for DVT.'],
    ['Sudden breathlessness or hypoxia, especially in the first weeks.', 'Rockwood ch. 26, introduction.'],
    'Petechiae on face and chest, confusion, hypoxia: fat embolism'
  ],
  act: [
    ['Score risk with TESS (all trauma) or TRiP(cast) (cast-treated leg) and follow the algorithm.', 'Rockwood ch. 26, author’s preferred prophylaxis.'],
    ['Mechanical prophylaxis immediately; drug once bleeding is controlled, usually within 24 hours.', 'Rockwood ch. 26, author’s preferred prophylaxis.'],
    ['Suspect DVT: Wells score, then D-dimer and compression ultrasound.', 'Rockwood ch. 26, diagnosis.']
  ],
  flags: [
    ['Rule out head, chest, abdominal and spinal bleeding by CT before the drug.', 'Rockwood ch. 26, timing.'],
    ['Many VTE events occur after discharge.', 'Rockwood ch. 26, introduction.']
  ],
  numbers: ['TESS 7 or more: moderate to high risk', 'TRiP(cast) 7 or more: consider drug', 'Fat embolism: 1 major plus 4 minor criteria'],
  key: [
    ['VTE is the third most common cause of in-hospital death after trauma; PE causes 12% of deaths after major trauma.', 'Rockwood ch. 26, introduction.'],
    ['Absolute contraindication to the drug: uncontrolled bleeding (brain, spine canal, gut, retroperitoneum).', 'Rockwood ch. 26, contraindications.'],
    ['Fat emboli occur in about 90% of fractures, but the syndrome is rare except after femoral fracture or polytrauma.', 'McRae ch. 2, the stress response.']
  ],
  glance: [
    cards('Risk group in the algorithm', ['Low', 'TESS under 6, TRiP(cast) under 7', 'Arm or foot, no other risk factor: none', 'info'], ['Intermediate', 'TESS 7 or more', 'Mechanical in hospital; drug at least 14 days if other risk factors', 'warn'], ['High', 'TESS over 10 or ISS over 10', 'Hip, pelvis, acetabulum, spine: drug at least 28 days', 'warn']),
    sequence('Prophylaxis', 'Score the risk', 'Mechanical cover at once', 'CT if head, chest, belly bleeding is possible', 'Drug within 24 h when safe', 'Restart 6 to 12 h after surgery', 'Continue 28 days or more'),
    dodont(['Use mechanical cover while the drug is withheld', 'Start the drug early when bleeding is controlled', 'Plan duration before discharge'], ['Stop at discharge by default', 'Give the drug into uncontrolled bleeding', 'Rely on ankle movements alone'])
  ],
  mistakes: [
    ['Stopping prophylaxis at discharge', 'Over half of the VTE events in one trauma series came after discharge.', 'Plan the end date; at least 28 days in high-risk fractures (Rockwood ch. 26).'],
    ['Giving the drug before excluding bleeding', 'Intracranial, chest, abdominal or spinal bleeding is an absolute contraindication.', 'Image first; use mechanical cover meanwhile (Rockwood ch. 26).'],
    ['Reading a high D-dimer as proof of VTE', 'It is sensitive but not specific, and is raised after trauma and surgery.', 'Use it only to rule out, with a low Wells score (Rockwood ch. 26).']
  ],
  from: 'Rockwood and Green 10e ch. 26; McRae 4e ch. 2, 5 and 18.',
  refs: ['rg10-ch26', 'mcrae4-c2', 'mcrae4-c5', 'mcrae4-c18'],
  verify: ['ATLS is not among our sources.', 'Rockwood ch. 26 is one author’s algorithm; guidelines (ACCP 2012, OTA 2017, ICM, NICE) differ on duration and on foot and ankle injuries. Table 26-4 (guideline summary) was not reproduced.', 'Doses are not given here: the algorithm names aspirin 81 mg twice daily only for the lower-risk groups.', 'PE treatment details (hypotension, thrombolysis) and the Wells and Geneva score items were not read in full.', 'Fat embolism comes from McRae, whose criteria are described there as somewhat dated; Rockwood ch. 26 does not cover it.'],
  parts: [
    { id: 'risk', title: 'Risk and prevention', refs: ['rg10-ch26'], blocks: [
      quickFig('tr-vt-virchow', 'Virchow’s triad in the trauma patient: endothelial injury, venous stasis and hypercoagulability.', V('26-1')),
      quickFig('tr-vt-algo', 'Author’s preferred thromboprophylaxis by risk group. Asterisk: restart the drug 6 to 12 hours after surgery. Double asterisk: bleeding risk includes brain injury, spinal cord injury, solid organ injury, active bleeding, haemodynamic instability.', V('Algorithm 26-1')),
      table('TESS: Trauma Embolic Scoring System', ['Factor', 'Points'], [
        ['Age 18 to 29 / 30 to 64 / 65 or more', '0 / 1 / 2'], ['Injury Severity Score 1 to 9 / 10 to 25 / over 25', '0 / 3 / 5'], ['Pre-existing obesity', '1'], ['Ventilator days', '4'], ['Lower extremity fracture', '2'], ['Total', '0 to 2 negligible, 3 to 6 low, 7 or more moderate to high']
      ], TV('Table 26-2')),
      table('TRiP(cast): lower limb in a cast', ['Group', 'Items and points'], [
        ['Injury (take the worst)', '3: tibial or fibular shaft, tibial plateau, Achilles rupture. 2: bi- or trimalleolar, patella fracture, ankle dislocation or Lisfranc, severe knee or grade 3 ankle sprain. 1: single malleolus, patellar dislocation, metatarsal, tarsal or forefoot fracture, mild sprain, muscle injury'],
        ['Immobilisation (one)', 'Upper-leg cast 3; lower-leg cast 2; foot cast or semirigid cast without plantar support 1; plantar-supported brace 0'],
        ['Patient', 'Age 35 to 54: 1; 55 to 74: 2; 75 or more: 3. Male 1. BMI 25 to 34: 1; 35 or more: 2. Family history VTE 2. Personal VTE or thrombophilia 4. Oral contraceptive or HRT 4. Cancer in 5 years 3. Pregnancy or puerperium 3. Recent immobilisation 2. Surgery in 3 months 2. Heart failure, RA, CKD, COPD, IBD 1. Varicose veins 1'],
        ['Cut-off', 'Under 7: no prophylaxis needed; 7 or more: consider it']
      ], TV('Table 26-5')),
      facts(
        ['Trauma risk factors include ISS over 10, pelvic, hip or lower limb fracture, spinal cord injury, head injury, shock, 4 or more units of blood in 24 hours, central line, ventilation over 3 days and anaesthesia over 30 minutes.', 'Rockwood ch. 26, Table 26-1.'],
        ['In the one study of trauma patients with no prophylaxis, 58% developed DVT; with a lower limb orthopaedic injury it was 69%.', 'Rockwood ch. 26, introduction (Geerts 1994).']
      )
    ] },
    { id: 'choose', title: 'Which one, and when: prophylaxis', refs: ['rg10-ch26'], blocks: [
      ifthen('Which prophylaxis?', [
        ['Hip, pelvis, acetabulum or spine fracture, no bleeding risk', 'Mechanical at once; LMWH or aspirin at least 28 days; consider a DOAC in hip fracture and longer cover', 'Rockwood ch. 26, Algorithm 26-1.'],
        ['Same fractures, but bleeding risk', 'Mechanical at once; drug as soon as bleeding risk falls, at least 28 days; consider ultrasound every 7 days; IVC filter if bleeding risk persists or proximal DVT', 'Rockwood ch. 26, Algorithm 26-1.'],
        ['Lower limb injury, intermediate risk, other risk factors', 'Mechanical while in hospital; LMWH or aspirin at least 14 days', 'Rockwood ch. 26, Algorithm 26-1.'],
        ['Lower limb injury, nonoperative and walking', 'Mechanical in hospital; consider aspirin until mobile', 'Rockwood ch. 26, Algorithm 26-1.'],
        ['Isolated arm or foot fracture, no other risk factor', 'No prophylaxis', 'Rockwood ch. 26, Algorithm 26-1.'],
        ['Surgery delayed beyond 12 hours', 'Start the drug now, stop 12 hours before surgery', 'Rockwood ch. 26, timing.'],
        ['Creatinine clearance under 30 mL/min', 'Unfractionated heparin instead of LMWH', 'Rockwood ch. 26, author’s preferred prophylaxis.'],
        ['Head injury with haemorrhage', 'Start within 48 hours with close monitoring (AAST: within 24 to 72 hours)', 'Rockwood ch. 26, timing.']
      ]),
      facts(
        ['Guidelines disagree on isolated cast-treated leg fractures: ACCP and OTA advise against routine drugs; the ICM and NICE (anaesthesia over 90 minutes) accept them with risk factors.', 'Rockwood ch. 26, foot and ankle trauma.'],
        ['In the PREVENT CLOT trial aspirin was noninferior to enoxaparin for 90-day mortality, with PE 1.49% in each group.', 'Rockwood ch. 26, high-risk patients.']
      )
    ] },
    { id: 'diagnose', title: 'Diagnose and treat VTE', refs: ['rg10-ch26'], blocks: [
      facts(
        ['Pretest probability first (Wells or revised Geneva). In 298 trauma patients with ultrasound, DVT was 0% at Wells low, 7.3% at moderate and 66.6% at high.', 'Rockwood ch. 26, assessing pretest probability.'],
        ['D-dimer is more than 95% sensitive but about 40% specific; in trauma use it only to rule out.', 'Rockwood ch. 26, investigations for DVT.'],
        ['Compression ultrasound (duplex) is the recommended test; lack of compressibility is the key sign. Venography is no longer routine.', 'Rockwood ch. 26, investigations for DVT.'],
        ['Treat if the probability of proximal DVT or PE is at least 85%. Phases: initiation 5 to 21 days, treatment to 3 months, then extended if risk persists.', 'Rockwood ch. 26, treatment.']
      ),
      table('Treatment points (Table 26-7, excerpt)', ['Situation', 'Suggestion'], [
        ['Isolated distal DVT, no severe symptoms', 'Weekly imaging for 2 weeks over anticoagulation (weak, low certainty)'],
        ['Distal DVT with severe symptoms or extension risk', 'Anticoagulate'],
        ['Acute leg DVT', 'Anticoagulation alone over thrombolysis or mechanical removal; no routine stockings'],
        ['Acute proximal DVT and anticoagulation contraindicated', 'IVC filter, removed promptly once anticoagulation starts'],
        ['Acute leg DVT on anticoagulation', 'No additional IVC filter (strong)']
      ], TV('Table 26-7 (excerpt)'))
    ] },
    { id: 'fat', title: 'Fat embolism', refs: ['mcrae4-c2', 'mcrae4-c5', 'mcrae4-c18'], blocks: [
      table('Fat embolism syndrome: Gurd and Wilson criteria', ['Group', 'Features'], [
        ['Major (need 1)', 'Respiratory symptoms, signs and X-ray changes; cerebral signs not due to head injury; petechial rash'],
        ['Minor (need 4)', 'Pulse over 110; temperature over 38.5; retinal fat or petechiae; renal changes; jaundice; acute fall in haemoglobin; sudden low platelets; high ESR; fat in blood']
      ], TMC('Box 2.3')),
      facts(
        ['Fat embolism can be found in 90% of fracture patients; the syndrome is rare except after femoral fracture or polytrauma, and the criteria are described as somewhat dated.', 'McRae ch. 2, the stress response to trauma.'],
        ['About 30% of long-bone fracture patients have perioperative hypoxaemia, but ARDS is under 1%. Risk is higher in young patients with multiple injuries; monitor closely.', 'McRae ch. 18 (femur), complications.'],
        ['The greatest embolisation comes from the first instrument in the canal, usually the guide wire; reamed and unreamed nails differ little. If fat embolism is a worry, consider damage control orthopaedics.', 'McRae ch. 5, intramedullary nailing.']
      ),
      link('/topic/trauma-shock-resuscitation-guide', 'Shock and resuscitation'),
      link('/topic/trauma-femoral-shaft-guide', 'Femoral shaft'),
      link('/topic/trauma-pelvic-ring-guide', 'Pelvic ring')
    ] }
  ]
});
