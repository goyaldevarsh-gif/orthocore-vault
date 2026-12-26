import { INSALL_FIG as INSALL, PJI_FIG as PJI } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, otTips, p, pack, pearl, quickFig, rec, remember, sequence, table, warn } from './kit';

export const pjiDiagnosis = pack({
  id: 'pji-diagnosis-guide', title: 'PJI: Prove It', place: 'complications', updated: '2026-12-23',
  summary: 'Suspect it early, put a needle in before any antibiotic, read the fluid with the right cut-off, and take five plus two samples in theatre',
  aliases: ['PJI', 'periprosthetic joint infection', 'infected TKR', 'infected THR', 'aspiration', 'synovial fluid', 'alpha defensin', 'leukocyte esterase', 'CRP', 'ESR', 'D-dimer', 'EBJIS', 'MSIS', 'ICM 2018', 'sonication', 'frozen section', 'culture negative', 'sinus tract', 'biofilm', 'histology', 'hip aspiration'],
  badges: ['EBJIS 2021', 'AAOS 2019', 'BOAST 2023', 'ICM 2018'],
  basis: 'EBJIS definition (Bone Joint J 2021) · AAOS guideline (2019) · BOAST acute PJI (2023) and BOA SpecS (2024) · ICM 2018 criteria · Campbell (2021) ch. 3, pp. 272–274 · Insall & Scott 6th ed. ch. 172 · Springer & Parvizi (2014) ch. 5',
  tagline: 'A painful joint is infected until the fluid says no. Needle first, antibiotic later.',
  stats: [
    ['2 weeks', 'without antibiotics before the needle', 'warn', 'Antibiotics hide the bug and leave the infection. Exception: a septic patient.'],
    ['> 3000 cells', 'in the fluid: infection, in an old joint', 'danger', 'EBJIS and ICM. In the first weeks the operation itself brings cells, so the acute cut-off is 10,000.'],
    ['5 + 2', 'samples: five for culture, two for histology', 'op', 'One positive bottle can be dirt from the skin. Two with the same bug are proof.'],
    ['1 sign', 'is enough: a sinus to the joint', 'danger', 'If the skin has a road to the metal, the bacteria have it too. No more tests are needed to say yes.']
  ],
  look: ['Sinus, wound that drips, warm joint', 'Pain at rest and at night', 'Loose in the first years'],
  act: [
    ['Ask for CRP and ESR, and a film.', 'Cheap and quick. But normal values do not exclude a lazy bug.'],
    ['Aspirate. Send cells, neutrophil percent and culture.', 'This one needle changes the whole plan.']
  ],
  flags: [
    ['Fever, low pressure, confused: sepsis. Blood cultures, then antibiotics now.', 'Only here do antibiotics come before the joint sample. Theatre within 6 hours if very ill (BOAST).'],
    ['Never start “a course of antibiotics” for a red joint or dripping wound.', 'It hides the diagnosis and closes the window in which the implant can be saved.']
  ],
  numbers: ['Old joint: CRP over 10 mg/L, ESR over 30, cells over 3000, neutrophils over 70 to 80%.', 'First 6 weeks: CRP over 100, cells over 10,000, neutrophils over 90%.'],
  key: [
    ['No single test is perfect.', 'So the definitions add up: signs, blood, fluid, bug, tissue.'],
    ['Normal CRP does not mean clean.', 'Slow bugs, such as Cutibacterium and coagulase-negative staphylococci, live in slime and make little noise.'],
    ['Do not send a swab of the wound or sinus.', 'It grows the skin, not the joint. Then the wrong drug is chosen.'],
    ['The same criteria work for hip and knee.', 'Only the needle is harder in the hip.']
  ],
  glance: [
    cards('Three answers (EBJIS)', ['CheckCircle2', 'Unlikely', 'All tests quiet', 'ok'], ['AlertTriangle', 'Likely', 'Sign or CRP plus one more test', 'warn'], ['Bug', 'Confirmed', 'One proof test', 'danger']),
    sequence('The road', 'Suspect', 'Stop antibiotics', 'CRP, ESR, film', 'Needle', 'Score', 'Samples in theatre'),
    dodont(['Keep cultures for 14 days when the bug may be slow', 'Aspirate before every revision with doubt'], ['Gram stain to rule it out', 'Swab a sinus'])
  ],
  mistakes: [
    ['“Loose, so aseptic”', 'The infected loose stem gets a new stem, and the new stem gets infected.', 'CRP and a needle before every revision for pain or early loosening.'],
    ['Using the old-joint cut-off in week 3', 'Clean knees are opened for nothing.', 'First 6 weeks: use the acute column.'],
    ['Antibiotics in the car, samples in theatre', 'Culture negative. Now nobody knows which drug.', 'If in doubt, hold until the samples are out. Decide with the team before the day.']
  ],
  from: 'McNally 2021 (EBJIS); AAOS 2019; BOAST 2023; BOA SpecS 2024; Campbell ch. 3, pp. 272–274; Insall & Scott ch. 172; Springer & Parvizi ch. 5; ICM 2025 as reviewed in Acta Orthop 2026.',
  refs: ['swiss-ims-2016', 'ebjis-2021', 'aaos-pji-2019', 'boast-pji-2023', 'boa-specs-pji-2024', 'parvizi-icm-2018', 'icm-2025-nordic', 'campbell-2021-ch3', 'insall-6e-ch172', 'parvizi-pji-2014'],
  verify: [
    'Second source added (Swiss guideline 2016, ch. 7 and 6.2): in an implant older than 2 months, synovial white cells above 1700 per µL or neutrophils above 65% suggest knee PJI (sensitivity 94% and 97%, specificity 88% and 98%); for the hip 4200 per µL or 80% (sensitivity 84% for both, specificity 93% and 82%). Synovial Gram stain sensitivity under 26%, culture 45 to 100%. It also says CRP and the differential count can neither prove nor exclude PJI, and that fistula and intraoperative swabs should not be used. These cut-offs are older than the ICM and EBJIS values on this page; use the newer criteria above and your own laboratory.',
    'The EBJIS grouping was read from the text of the paper. Its official figure could not be opened by us.',
    'Neutrophil cut-off in an old joint: 70% in the ICM table printed in Campbell, 80% in the 2018 paper and EBJIS. Insall authors use 65% and 1700 cells. Use your lab and the whole picture.',
    'ICM 2025 did not vote on a new definition. So 2018 (ICM) and 2021 (EBJIS) stay in use.',
    'AAOS strengths are from the AAOS summary sheet. Limited and consensus items are not on it.',
    'Culture for 14 days is common practice in PJI. BOA only says “extended culture”.'
  ],
  parts: [
    { id: 'suspect', title: 'When to suspect', blocks: [
      p('Bacteria on metal build a slime house, the biofilm. In it they sleep, and antibiotics cannot reach them. So an infection can be loud in week 2 or silent for three years.'),
      quickFig('pji-5-1', 'A sinus over an infected knee, with the metal behind it. This alone proves the infection.', PJI('5.1', '67')),
      table('Three faces', ['Face', 'When', 'Looks like'], [
        ['Early', 'First weeks', 'Wound that drips, fever, swollen'],
        ['From the blood', 'Any time', 'Good joint, sudden pain. Look for teeth, skin, urine'],
        ['Late and silent', 'Months to years', 'Never felt right. Pain at rest, early loosening']
      ], 'Campbell ch. 3, pp. 272–276; Insall & Scott ch. 172.'),
      fig('insall-172-2', 'Late infection: dark line under the tray. It looks the same as simple loosening. The needle decides.', INSALL('172.2', '1919')),
      fig('pji-5-2', 'Cup loosened by a slow infection.', PJI('5.2', '68')),
      link('/classifications/tsukayama', 'Tsukayama types'), link('/topic/painful-arthroplasty-guide', 'Painful replacement')
    ] },
    { id: 'fluid', title: 'Blood and needle', refs: ['parvizi-icm-2018', 'ebjis-2021', 'campbell-2021-ch3', 'aaos-pji-2019'], blocks: [
      table('What is too high?', ['Test', 'First 6 weeks', 'Later'], [
        ['CRP', '100 mg/L', '10 mg/L'],
        ['ESR', 'No use', '30 mm/h'],
        ['D-dimer', 'Unknown', '860 (ng/mL)'],
        ['Fluid: white cells', '10,000 per µL', '3000 per µL'],
        ['Fluid: neutrophils', '90%', '70 to 80%'],
        ['Strip (leukocyte esterase)', '++', '++'],
        ['Alpha-defensin', 'Positive', 'Positive']
      ], 'ICM 2018, as printed in Campbell ch. 3, Box 3.3; 80% from the 2018 paper.'),
      quickFig('pji-5-3', 'Hip aspiration under the C-arm. The needle must touch the metal neck: then you are inside.', PJI('5.3', '71')),
      how(
        ['Clean like in theatre', 'Scrub, drape, sterile gloves. No local anaesthetic into the joint.', 'You can carry skin bugs in, and many local anaesthetics slow bacteria in the culture.'],
        ['Hip', '18G spinal needle from in front, lateral to the artery, with C-arm or ultrasound. Feel the metal.', 'A dry tap in the soft tissue means nothing.'],
        ['Knee', 'From the side, above the patella, knee straight.', 'Do not go through red skin.'],
        ['Divide the fluid', 'Cells in the EDTA tube, culture in blood bottles, some for later.', 'If there is little: culture and cells first.'],
        ['Write “joint replacement”', 'Ask for long culture.', 'Slow bugs need more days than a normal sample gets.']
      ),
      facts(['Joint with metal-on-metal, or fresh fracture: the machine count can be wrong.', 'Debris and dead cells are counted as white cells. Ask for a count by eye.']),
      rec('AAOS 2019', 'Use serum ESR, CRP and interleukin-6 before surgery.', 'aaos-pji-2019', 'Strong'),
      rec('AAOS 2019', 'Hold antimicrobials in suspected PJI until cultures are taken and the diagnosis is made.', 'aaos-pji-2019', 'Moderate')
    ] },
    { id: 'criteria', title: 'Add it up', refs: ['ebjis-2021', 'parvizi-icm-2018'], blocks: [
      p('Two systems are used. ICM gives points. EBJIS gives a traffic light. They mostly agree; EBJIS says “likely” in more slow infections.'),
      table('EBJIS in one look', ['', 'Likely (yellow)', 'Confirmed (red)'], [
        ['Signs', 'Wound trouble, recent bacteria in blood, early loosening', 'Sinus to the joint, metal seen'],
        ['CRP', 'Over 10 mg/L', 'Never alone'],
        ['Fluid cells', 'Over 1500', 'Over 3000'],
        ['Neutrophils', 'Over 65%', 'Over 80%'],
        ['Culture', 'One positive', 'Two or more with the same bug'],
        ['Sonication of the implant', 'Some growth', 'Over 50 CFU/mL'],
        ['Histology', '5 neutrophils in one field', '5 neutrophils in 5 fields'],
        ['Alpha-defensin', '', 'Positive']
      ], 'Our summary of McNally et al., Bone Joint J 2021. Fields are high-power (400x).'),
      link('/tools/icm-2018', 'ICM 2018 score', 'Count the points'), link('/tools/msis-2011', 'MSIS criteria'),
      fig('pji-5-4', 'High suspicion: the AAOS road. Follow the arrows from ESR and CRP.', PJI('5.4', '73')),
      ifthen('Doubt left?', [
        ['High CRP, dry tap', 'Repeat with ultrasound, or biopsy'],
        ['Cells high, culture negative', 'Stop antibiotics, repeat, long culture, fungus and TB, PCR'],
        ['Cells low, CRP normal, still pain', 'Look for loosening, nerve, spine'],
        ['Negative three-phase bone scan', 'Infection unlikely. A positive one says little']
      ], 'BOA SpecS 2024; McNally 2021; Insall & Scott ch. 172.')
    ] },
    { id: 'theatre', title: 'Samples in theatre', refs: ['boa-specs-pji-2024', 'boast-pji-2023', 'aaos-pji-2019', 'icm-2025-nordic'], blocks: [
      p('Theatre is the last chance to catch the bug. Do it before the wash and before the antibiotic, when infection is likely and no bug is known.'),
      table('5 + 2', ['Sample', 'From', 'How'], [
        ['1', 'Joint fluid', 'Syringe'], ['2–3', 'Synovium, two places', 'New knife and forceps each time'],
        ['4', 'Membrane under the femur or stem', 'Ugliest tissue'], ['5', 'Membrane under the tibia or cup', 'Ugliest tissue'],
        ['+2', 'Histology', 'From the same two membranes']
      ], 'Numbers from BOAST 2023 and BOA SpecS 2024. The places are our own summary of the books.'),
      otTips('BOAST 2023; BOA SpecS 2024; Campbell ch. 3.',
        ['Seven clean instrument sets on one small trolley.', 'One set per sample. Nobody touches the tissue with a glove.'],
        ['No swabs.', 'Tissue holds many more bacteria than cotton.'],
        ['To the lab within hours, not tomorrow.', 'BOA asks for work-up within 24 hours.'],
        ['Send the implant for sonication, if your lab can.', 'Sound shakes the slime off. Helpful when antibiotics were given in the last 2 weeks.'],
        ['Ask the pathologist for a number, not “inflammation”.', 'Neutrophils per field decide.']),
      warn('Gram stain in theatre: a negative one means nothing. AAOS advises against using it to rule out PJI.'),
      rec('ICM 2025', 'Histology is a useful confirming test (92.5% agreement).', 'icm-2025-nordic', 'Consensus'),
      rec('AAOS 2019', 'Give prophylactic antibiotics as usual before revision when suspicion is low, or when the bug is already known.', 'aaos-pji-2019', 'Strong'),
      pearl('Culture of tissue plus histology plus fluid: when two of three agree, sleep well.'),
      link('/topic/pji-treatment-guide', 'PJI treatment', 'Keep it, change it, or two steps'), link('/checklists/pji-workup', 'PJI work-up checklist'),
      remember(['STOP, STICK, SCORE, SAMPLE', 'Stop antibiotics. Stick a needle in. Score it. Sample 5 + 2.'])
    ] }
  ]
});
