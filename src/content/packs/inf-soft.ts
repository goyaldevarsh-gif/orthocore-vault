import { APLEY_FIG, EO_FIG, SOT_FIG } from '../courtesy';
import { cards, dodont, facts, ifthen, link, pack, pearl, quickFig, sequence, table, warn } from './kit';

export const infNecrotisingFasciitis = pack({
  id: 'inf-nf-guide', title: 'Necrotising Fasciitis: Recognise Early, Debride Wide', place: 'infSoft', updated: '2026-12-26',
  summary: 'A soft-tissue infection that spreads along fascial planes: warning signs, why the skin looks better than the patient, the LRINEC score, organisms, immediate steps, the rules of debridement and when amputation saves life',
  aliases: ['necrotizing fasciitis', 'NF', 'flesh eating infection', 'flesh-eating bacteria', 'dishwater pus', 'LRINEC', 'streptococcal gangrene', 'hospital gangrene', 'Meleney ulcer', 'Fournier gangrene', 'gas gangrene', 'clostridial myonecrosis', 'finger test', 'cellulitis not improving', 'pain out of proportion', 'group A streptococcus', 'skin bluish and loose', 'emergency debridement', 'soft tissue infection emergency', 'cellulitis jo badh raha hai'],
  badges: ['Essential Orthopedics ch. 115', 'SOT ch. 18'],
  basis: 'Pavan S. Necrotizing fasciitis (Essential Orthopedics, 2016, ch. 115); Staying Out of Trouble in Pediatric Orthopaedics 2e ch. 18 (Fig. 18-1); LRINEC score tool',
  tagline: 'Pain and toxicity out of proportion to the skin, and erythema that keeps ascending, is necrotising fasciitis until proved otherwise. Do not wait for the labs.',
  stats: [
    ['Score 6 or more', 'LRINEC: high probability of necrotising fasciitis', 'danger', 'Essential Orthopedics ch. 115.'],
    ['Daily', 'Return to theatre for inspection and debridement', 'warn', 'Essential Orthopedics ch. 115.'],
    ['Types 1, 2, 3', 'Mixed organisms; group A strep; clostridia', 'info', 'Essential Orthopedics ch. 115.']
  ],
  look: [
    ['Minor trauma, injection, insect bite, surgery or no history, then swelling and pain beyond what the limb shows. Minimal redness at first, then bluish skin, patches of gangrene, loose skin that lifts off, crepitus if gas-forming organisms.', 'Essential Orthopedics ch. 115, clinical features.'],
    ['Mark the edge of the redness with a pen at the first visit. Rapidly ascending erythema, with fever and a high CRP, is highly suggestive.', 'SOT ch. 18, Fig. 18-1.']
  ],
  act: [
    ['Treat as a medical and surgical emergency in a centre with surgical, reconstructive and intensive care teams. Imaging and labs must not delay surgery.', 'Essential Orthopedics ch. 115.'],
    ['Start broad antibiotics at once, resuscitate, and take deep tissue for culture at operation.', 'Essential Orthopedics ch. 115.']
  ],
  flags: [
    ['Skin and superficial cultures are inaccurate and can mislead.', 'Essential Orthopedics ch. 115.'],
    ['Risk groups: diabetes, peripheral vascular disease, alcohol, IV drug use, myeloma, HIV and chemotherapy.', 'Essential Orthopedics ch. 115.']
  ],
  numbers: ['LRINEC 6 or more: high probability', 'Debride until healthy tissue', 'Cover only after infection is controlled'],
  key: [
    ['Bacterial enzymes dissolve fat and fascia and make thin grey “dishwater” pus. The infection runs along fascial planes, usually sparing muscle at first, and the skin dies because its blood supply is cut.', 'Essential Orthopedics ch. 115, pathophysiology.'],
    ['Type 1 is mixed (non-group A streptococci with anaerobes). Type 2 is group A streptococcus, alone or with staphylococcus. Type 3 is clostridial (gas gangrene).', 'Essential Orthopedics ch. 115.'],
    ['Clinical and laboratory findings are often misleading until late. A high index of suspicion is the test.', 'Essential Orthopedics ch. 115.']
  ],
  glance: [
    cards('Typical picture', ['Flame', 'Out of proportion', 'Pain and toxicity beyond the skin signs', 'danger'], ['Droplet', 'Colour change', 'Bluish skin, gangrene patches, loose skin', 'warn'], ['Waves', 'Gas and crepitus', 'If gas-forming organisms', 'info']),
    sequence('The first hour', 'Suspect: pain, toxicity, ascending erythema', 'Resuscitate, broad antibiotics, cultures, labs', 'Take to theatre: do not wait for imaging', 'Debride to healthy tissue, leave the wound open', 'Second look in 24 hours'),
    dodont(['Debride early and wide', 'Re-inspect every day', 'Cover only when infection is controlled'], ['Wait for a score or scan before surgery', 'Close the wound', 'Rely on a skin swab'])
  ],
  mistakes: [
    ['Treating it as cellulitis and waiting', 'The skin signs are minimal while the fascia is dying.', 'Mark the erythema, watch for spread, and go to theatre early (SOT ch. 18, Essential Orthopedics ch. 115).'],
    ['Stopping at the visible edge of necrosis', 'Superficial signs mislead; the infection runs further along the fascia.', 'Use the finger test and debride to healthy, bleeding tissue (Essential Orthopedics ch. 115).'],
    ['Reconstructing too early', 'Cover over live infection fails.', 'Reconstruct only after infection is controlled (Essential Orthopedics ch. 115).']
  ],
  from: 'Essential Orthopedics (2016) ch. 115; Staying Out of Trouble in Pediatric Orthopaedics 2e ch. 18.',
  refs: ['eo-ch115-nf', 'sot2-ch18'],
  verify: [
    'This is single-source for the surgical principles (one Indian textbook). No guideline (for example WSES or IDSA soft-tissue guidance) was opened. Antibiotic classes are as the textbook names them; no doses. Check the local protocol.',
    'The textbook prints the LRINEC points in an abbreviated form. Use the LRINEC tool in the app for the full table. LRINEC helps but a low score does not exclude the disease.',
    'The antibiotic chapter notes that clindamycin or linezolid, which stop toxin production, may help in streptococcal and clostridial necrotising infection. This comes from animal and some clinical data only.'
  ],
  parts: [
    { id: 'recognise', title: 'Recognise it', blocks: [
      quickFig('inf-nf-clinical', 'Necrotising fasciitis. Left: ischaemia and necrosis of skin, with gas in the subcutaneous tissue and fascia. Right: patches of gangrene on the leg with purplish edges, pus and serous fluid draining.', EO_FIG(115, '1 and 2', '1865')),
      facts(
        ['Usually group A streptococcus, but most cases are polymicrobial: staphylococcus, anaerobes, E. coli, Pseudomonas, clostridia and others.', 'Essential Orthopedics ch. 115.'],
        ['The patient looks toxic and septic even though the external signs are minimal. The underlying muscle often stays red and viable until late.', 'Essential Orthopedics ch. 115.'],
        ['Plain films may show gas in the subcutaneous plane. Ultrasound, CT, MRI and Doppler help plan debridement but must not delay surgery.', 'Essential Orthopedics ch. 115.']
      )
    ], more: [
      table('LRINEC: the laboratory risk indicator', ['Test', 'Points as printed in the textbook'], [
        ['CRP 150 mg/L or more', '4'],
        ['White cell count (×10³/mm³) under 15 / 15 to 25 / over 25', '0 / 1 / 2'],
        ['Haemoglobin (g/dL) over 13.5 / 11 to 13.5 / under 11', '0 / 1 / 2'],
        ['Sodium under 135 mmol/L', '2'],
        ['Creatinine over 141 µmol/L', '2'],
        ['Glucose over 10 mmol/L', '1']
      ]),
      link('/tools/lrinec', 'LRINEC calculator', 'Full table, adds the score for you'),
      link('/topic/inf-antibiotics-guide', 'Antibiotics for bone and joint infection', 'Why toxin-blocking drugs are sometimes added')
    ] },
    { id: 'treat', title: 'Treat it', blocks: [
      ifthen('Which one, and when', [
        ['Suspected necrotising fasciitis, patient toxic', 'Resuscitate, start antibiotics, go to theatre. Do not wait for imaging.', 'Essential Orthopedics ch. 115.'],
        ['Unsure: cellulitis against NF', 'Mark the edge, review in hours, and use the LRINEC score and imaging to decide, with a low threshold for exploration.', 'SOT ch. 18; Essential Orthopedics ch. 115.'],
        ['Spread into deeper tissue, or life at risk', 'Amputation can be life-saving.', 'Essential Orthopedics ch. 115.'],
        ['Infection controlled, wound clean', 'Plan cover and reconstruction.', 'Essential Orthopedics ch. 115.']
      ]),
      facts(
        ['Antibiotic classes the book names: penicillin, clindamycin, an aminoglycoside, a third-generation cephalosporin and metronidazole for anaerobes; second line imipenem and vancomycin.', 'Essential Orthopedics ch. 115.'],
        ['Finger test: make an incision and pass a finger between skin and fascia. If it passes easily, the infection reaches as far as the skin lifts. Debride up to healthy tissue and leave the wound open.', 'Essential Orthopedics ch. 115.'],
        ['Inspect and debride in theatre every day until clean.', 'Essential Orthopedics ch. 115.']
      )
    ], more: [
      warn('Necrotising fasciitis and an open fracture with soil contamination can overlap. Use the open fracture page for wound care and clostridial cover.'),
      link('/topic/trauma-open-fracture-guide', 'Open fractures', 'Debridement and antibiotics for contaminated wounds'),
      pearl('Fournier gangrene is the same disease in the scrotum and perineum (Essential Orthopedics ch. 115).')
    ] }
  ]
});

export const infSpecialHosts = pack({
  id: 'inf-special-hosts-guide', title: 'Special Hosts and Sites: Newborn, Sickle Cell, Pyomyositis, Foot Puncture', place: 'infSpecial', updated: '2026-12-26',
  summary: 'Infection in a newborn, in sickle cell disease (infarct against infection, Salmonella against Staphylococcus), pyomyositis, and puncture wounds of the foot, with what each hides and what to do',
  aliases: ['neonatal osteomyelitis', 'neonatal septic arthritis', 'NICU infection', 'sickle cell osteomyelitis', 'infarct or infection', 'bone infarct', 'Salmonella osteomyelitis', 'pyomyositis', 'psoas abscess', 'foot puncture wound', 'nail through shoe', 'Pseudomonas osteomyelitis', 'puncture wound child', 'tropical pyomyositis', 'multifocal infection', 'metastatic infection', 'acute phase response', 'hypogammaglobulinemia osteomyelitis', 'newborn pseudoparalysis', 'bachche ke pair me keel'],
  badges: ['SOT ch. 18', 'Essential Orthopedics ch. 4'],
  basis: 'Staying Out of Trouble in Pediatric Orthopaedics 2e ch. 18; Essential Orthopedics (2016) ch. 4 (neonatal and Salmonella osteomyelitis)',
  tagline: 'Where host or site is unusual, the usual signs lie: newborns hide infection, sickle cell hides it behind infarct, muscle abscess hides behind a painful hip, and a puncture hides it in cartilage.',
  stats: [
    ['70% or more', 'Preterm infants with bone or joint infection who have multiple sites', 'warn', 'SOT ch. 18, neonatal infections.'],
    ['2 to 1', 'Pyomyositis against septic arthritis in a child with an irritable hip (one prospective study)', 'info', 'SOT ch. 18, Guru: Schoenecker.'],
    ['At least 1 year', 'Follow-up after neonatal bone and joint infection', 'op', 'SOT ch. 18.']
  ],
  look: [
    ['Newborn: lack of a mature immune response means fever, white count and CRP may be absent. Pseudoparalysis (a limb not moved) is a sign. Look for more than one site.', 'SOT ch. 18; Essential Orthopedics ch. 4.'],
    ['Sickle cell: pain, swelling and periosteal reaction occur in both infarct and infection, and the ESR may be falsely low. Infection is often in the diaphysis.', 'SOT ch. 18.']
  ],
  act: [
    ['Get an infectious-disease specialist or paediatrician for infants and for any child who looks toxic.', 'SOT ch. 18.'],
    ['Sickle cell: if infection is possible, take blood cultures and aspirate the site, and cover both Staphylococcus and Salmonella until cultures return.', 'SOT ch. 18.']
  ],
  flags: [
    ['A painful hip may be pyomyositis (psoas, iliacus, obturator), not septic arthritis. MRI separates them and spares the joint a washout.', 'SOT ch. 18, Guru: Schoenecker.'],
    ['Foot puncture: if bone or joint is infected, wash out and debride, especially with Pseudomonas, which likes cartilage.', 'SOT ch. 18.']
  ],
  numbers: ['Newborn: look for several sites', 'Sickle cell: diaphysis, Salmonella and Staphylococcus', 'Puncture through a shoe or dirty water: think Pseudomonas'],
  key: [
    ['Salmonella is the classic organism in sickle cell osteomyelitis, but Staphylococcus aureus is still the commonest.', 'SOT ch. 18, Guru: Arkader.'],
    ['Pyomyositis is now the most common musculoskeletal infection in children in the book’s account. It often occurs together with osteomyelitis and septic arthritis.', 'SOT ch. 18.'],
    ['Premature and term infants differ: severe septicaemia with the umbilical cord as a source, or a mildly affected infant who is not even febrile.', 'Essential Orthopedics ch. 4, neonatal osteomyelitis.']
  ],
  glance: [
    cards('Host or site, and the trap', ['Heart', 'Newborn', 'Few signs; several sites', 'warn'], ['Droplet', 'Sickle cell', 'Infarct looks like infection', 'danger'], ['Waves', 'Pyomyositis', 'Looks like a septic hip', 'info'], ['Timer', 'Foot puncture', 'Cartilage and Pseudomonas', 'op']),
    sequence('Sickle cell bone pain', 'Blood cultures', 'Aspirate the site (fluoroscopy, general anaesthesia if needed)', 'Cover Staphylococcus and Salmonella', 'Narrow by culture'),
    dodont(['Look for a second site', 'MRI an irritable hip before washing out', 'Follow growth plates after neonatal infection'], ['Trust normal markers in a newborn', 'Assume sickle cell pain is an infarct', 'Treat a puncture as only soft tissue'])
  ],
  mistakes: [
    ['Washing out a hip that has pyomyositis', 'The infection is in the muscle, and the joint did not need surgery.', 'MRI before surgery when the picture is unclear (SOT ch. 18).'],
    ['Calling bone pain in sickle cell an infarct', 'The two look alike, and delay allows infection to spread.', 'Culture the blood, aspirate the site, and treat both organisms (SOT ch. 18).'],
    ['Stopping follow-up of a newborn after the antibiotics', 'Growth arrest of the nearby physis can appear later.', 'Follow for at least a year (SOT ch. 18).']
  ],
  from: 'SOT 2e ch. 18; Essential Orthopedics (2016) ch. 4.',
  refs: ['sot2-ch18', 'eo-ch4-om'],
  verify: [
    'No antibiotic names or doses are given here. SOT notes that organisms differ by region, so use the local sensitivity pattern.',
    'The neonatal OM details (umbilical source, beta-haemolytic streptococci and S. aureus) come from one textbook chapter. The Staphylococcus/Salmonella cover advice for sickle cell is SOT’s.',
    'Chapter 4 of Essential Orthopedics also mentions hypogammaglobulinaemia in multifocal osteomyelitis of infants, and chronic osteomyelitis after salmonella in the immunocompromised, as a single-source statement.'
  ],
  parts: [
    { id: 'sickle', title: 'Sickle cell: infarct or infection?', blocks: [
      quickFig('inf-sickle-om-xray', 'Radiograph taken several weeks after a child with sickle cell disease showed signs of osteomyelitis of the fibula, with extensive diaphyseal involvement.', SOT_FIG('18-11', 'courtesy of J. Dormans, MD')),
      facts(
        ['Both give pain, swelling, periosteal reaction on film, and oedema on MRI. Blood tests mislead because of the abnormal red cells.', 'SOT ch. 18.'],
        ['Biopsy of the diaphysis is harder: general anaesthesia with fluoroscopic localisation helps.', 'SOT ch. 18.'],
        ['Bones often involved: vertebrae, ribs, sternum and calcaneum. Surgery is usually not needed until an abscess or sequestrum must be removed.', 'Essential Orthopedics ch. 4.']
      )
    ], more: [
      link('/topic/inf-aho-guide', 'Acute osteomyelitis', 'Usual pattern in children')
    ] },
    { id: 'newborn', title: 'The newborn', blocks: [
      facts(
        ['Consider osteomyelitis or septic arthritis in the first 2 months of life, especially if premature.', 'SOT ch. 18.'],
        ['Routine laboratory tests are often unhelpful. Look for more than one site of infection, above all in the NICU baby with invasive monitoring.', 'SOT ch. 18.'],
        ['Signs: pseudoparalysis and local inflammation. The umbilical cord is a common source in the septic form.', 'Essential Orthopedics ch. 4.'],
        ['Follow at least one year: growth arrest can follow.', 'SOT ch. 18.']
      )
    ], more: [
      link('/topic/inf-paeds-sa-guide', 'Septic arthritis in children', 'Hip washout rules')
    ] },
    { id: 'muscle', title: 'Muscle abscess and puncture wounds', blocks: [
      ifthen('Which one, and when', [
        ['Irritable hip, MRI shows a muscle abscess without joint fluid', 'Treat as pyomyositis: no joint debridement is needed.', 'SOT ch. 18, Guru: Schoenecker.'],
        ['Irritable hip, MRI shows septic joint and other sites', 'Septic arthritis plus the other sites; treat all.', 'SOT ch. 18.'],
        ['Foot puncture, soft tissue only', 'Tetanus protection, limited superficial debridement and anti-staphylococcal cover.', 'SOT ch. 18.'],
        ['Foot puncture, bone or joint involved', 'Irrigation and debridement, and broad antibiotics with infectious-disease help.', 'SOT ch. 18.']
      ]),
      facts(
        ['Pseudomonas follows a puncture through the sole of a shoe or contact with dirty water.', 'SOT ch. 18.'],
        ['Only a very small share of puncture wounds develop osteomyelitis or septic arthritis.', 'SOT ch. 18.']
      )
    ], more: [
      link('/topic/inf-paeds-sa-guide', 'Septic arthritis in children', 'The septic hip against pyomyositis')
    ] }
  ]
});

export const infLookAlikes = pack({
  id: 'inf-sterile-osteitis-guide', title: 'Bone Inflammation Without Infection: CRMO, SAPHO, Garré, Caffey', place: 'infRare', updated: '2026-12-26',
  summary: 'Conditions that look like osteomyelitis but are culture-negative and do not respond to antibiotics: chronic recurrent multifocal osteomyelitis, SAPHO, sterno-costo-clavicular hyperostosis, Garré sclerosing osteomyelitis and infantile cortical hyperostosis',
  aliases: ['CRMO', 'chronic recurrent multifocal osteomyelitis', 'subacute recurrent multifocal osteomyelitis', 'CNO', 'chronic nonbacterial osteomyelitis', 'SAPHO', 'synovitis acne pustulosis hyperostosis osteitis', 'palmoplantar pustulosis', 'sterno-costo-clavicular hyperostosis', 'Garre', 'Garré sclerosing osteomyelitis', 'Caffey disease', 'infantile cortical hyperostosis', 'culture negative osteomyelitis', 'sterile osteomyelitis', 'non-suppurative osteomyelitis', 'multifocal osteomyelitis child', 'bisphosphonate osteitis', 'sterile hadi ki sujan'],
  badges: ['Apley ch. 2', 'SOT ch. 18', 'Essential Orthopedics ch. 4'],
  basis: 'Apley & Solomon 10e ch. 2 (Garré, multifocal non-suppurative osteomyelitis, Caffey disease); SOT 2e ch. 18 (CRMO); Essential Orthopedics ch. 4 (CRMO, SAPHO)',
  tagline: 'If the culture is sterile, the lesions are multifocal and antibiotics make no difference, think of the sterile group: CRMO, SAPHO, Garré and Caffey. Biopsy only to rule out tumour.',
  stats: [
    ['Culture almost always negative', 'CRMO', 'info', 'SOT ch. 18; Apley ch. 2.'],
    ['About 6 weeks', 'A typical episode of CRMO subsides', 'op', 'Essential Orthopedics ch. 4.'],
    ['About 50%', 'SAPHO patients with pustulosis', 'warn', 'Essential Orthopedics ch. 4.']
  ],
  look: [
    ['Recurrent bone pain and swelling at several sites, slight fever and a raised ESR. Lesions at metaphyses close to the physis, clavicles and vertebrae.', 'Apley ch. 2, subacute recurrent multifocal osteomyelitis.'],
    ['In adults: the sterno-costo-clavicular region and spine. Look at the palms and soles for pustules.', 'Apley ch. 2; Essential Orthopedics ch. 4.']
  ],
  act: [
    ['Exclude infection and tumour. In CRMO, biopsy is not recommended unless malignancy is in the differential. A whole-body MRI screens for other sites.', 'SOT ch. 18.'],
    ['Follow to skeletal maturity: deformity and growth arrest can develop.', 'SOT ch. 18; Essential Orthopedics ch. 4.']
  ],
  flags: [
    ['Garré sclerosing osteomyelitis can mimic an osteoid osteoma or Ewing sarcoma on X-ray. Biopsy shows low-grade inflammation with reactive bone.', 'Apley ch. 2.'],
    ['Caffey disease shows periosteal new bone in infants, with irritability and raised ESR. Exclude infection and scurvy.', 'Apley ch. 2.']
  ],
  numbers: ['CRMO: diagnosis of exclusion', 'Antibiotics do not help', 'SAPHO: five letters, not all needed'],
  key: [
    ['Recurrent multifocal osteomyelitis is a bone inflammation of children and adolescents. Cultures are almost invariably negative, antibiotics have no effect, treatment is palliative, and the prognosis is good.', 'Apley ch. 2.'],
    ['SAPHO means synovitis, acne, pustulosis, hyperostosis and osteitis. All parts need not be present, and the bone lesion may come years after the skin.', 'Apley ch. 2; Essential Orthopedics ch. 4.'],
    ['Garré sclerosing osteomyelitis is a non-suppurative form with marked sclerosis and cortical thickening, typically in a long-bone diaphysis or the mandible. Treatment is excision and curettage, sometimes grafting.', 'Apley ch. 2.']
  ],
  glance: [
    cards('Four conditions', ['Repeat', 'CRMO', 'Children; metaphyses, clavicle, spine; multifocal, culture-negative', 'info'], ['Bug', 'SAPHO', 'Adults; sternoclavicular region and spine; pustules of palms and soles', 'warn'], ['Square', 'Garré', 'Sclerosis of a diaphysis or the mandible; no abscess', 'op'], ['Heart', 'Caffey', 'Infants; periosteal new bone; irritable baby', 'danger']),
    sequence('Work-up', 'Culture and markers', 'Whole-body MRI', 'Biopsy only if tumour possible', 'Anti-inflammatory treatment by the specialist', 'Follow to maturity'),
    dodont(['Rule out tumour and infection once', 'Look for skin lesions', 'Follow growth'], ['Give long antibiotic courses', 'Biopsy every lesion', 'Discharge at first quiet period'])
  ],
  mistakes: [
    ['Repeated antibiotic courses for a sterile bone lesion', 'Antibiotics have no effect in CRMO or Caffey disease.', 'Check culture and biopsy once, then stop (Apley ch. 2; SOT ch. 18).'],
    ['Reading Garré disease as osteoid osteoma or Ewing sarcoma', 'Sclerosis and periosteal layering mimic tumour.', 'Biopsy shows low-grade inflammation and reactive bone (Apley ch. 2).'],
    ['Missing the skin', 'Pustulosis of palms and soles points to SAPHO.', 'Examine the hands and feet (Essential Orthopedics ch. 4).']
  ],
  from: 'Apley & Solomon 10e ch. 2; SOT 2e ch. 18; Essential Orthopedics (2016) ch. 4.',
  refs: ['apley10-ch2', 'sot2-ch18', 'eo-ch4-om'],
  verify: [
    'Apley says there is no effective treatment for sterno-costo-clavicular hyperostosis, while Essential Orthopedics says NSAIDs, immunosuppressants, steroids and bisphosphonates have helped in reports. Both are shown and neither is a recommendation. Drug choice and dose are for a rheumatology team and are not given.',
    'Apley’s “multifocal non-suppurative osteomyelitis” and the SOT and Essential Orthopedics term CRMO describe the same group. The textbooks differ slightly on the course: one says each episode subsides by about 6 weeks, the other that attacks recur over several years.',
    'Diagnostic criteria for CRMO were not found in the books, so none are shown.'
  ],
  parts: [
    { id: 'crmo', title: 'CRMO and SAPHO', blocks: [
      quickFig('inf-caffey', 'Caffey disease in an infant: marked thickening of the mandible (a) and of long bones (b to d). The lesions cleared gradually.', APLEY_FIG('2.7', '47')),
      facts(
        ['CRMO X-ray: small lytic lesions in the metaphysis near the physis, some surrounded by sclerosis; the clavicle may thicken; spine involvement may collapse a vertebra. Bone scan shows increased uptake.', 'Apley ch. 2.'],
        ['Biopsy shows acute or subacute inflammation early and chronic inflammation with lymphocytes late.', 'Apley ch. 2.'],
        ['Sterno-costo-clavicular hyperostosis: adults in their forties and fifties, men more than women, swelling around the sternoclavicular joints, ossification of the sternoclavicular and costoclavicular ligaments, protracted course with flares.', 'Apley ch. 2.'],
        ['SAPHO bone and joint pain is the commonest finding; pustulosis in about 50%, severe acne in 15%.', 'Essential Orthopedics ch. 4.']
      )
    ], more: [
      link('/topic/mbd-spondyloarthritis-guide', 'Spondyloarthritis', 'Related inflammatory conditions'),
      link('/topic/rad-osteomyelitis-guide', 'Imaging osteomyelitis', 'Mimics on film')
    ] },
    { id: 'garre', title: 'Garré and Caffey', blocks: [
      facts(
        ['Garré: no abscess; diffuse bony enlargement; aching with occasional acute attacks; X-rays show density and cortical thickening, sometimes with the marrow cavity obliterated.', 'Apley ch. 2.'],
        ['Caffey: starts in the first months of life with painful swelling of the mandible or long bones. The child may be feverish, with a raised ESR. It may clear in one place and reappear in another. A virus has been suggested.', 'Apley ch. 2.'],
        ['Exclude osteomyelitis and scurvy in a baby with periosteal new bone. Scurvy is rare in the first 6 months.', 'Apley ch. 2.']
      )
    ], more: [
      pearl('A baby with multiple painful bones and periosteal new bone may also be a case of non-accidental injury. Apley lists battered baby syndrome among the conditions to distinguish.')
    ] }
  ]
});

export const infRareInfections = pack({
  id: 'inf-rare-guide', title: 'Rare and Tropical Bone and Joint Infections: Brucella, Actinomyces, Mycetoma, Syphilis, Leprosy', place: 'infRare', updated: '2026-12-26',
  summary: 'Brucellosis, actinomycosis, mycetoma (Madura foot), syphilis and yaws, tropical ulcer and leprosy: the clue that points to each, how they differ from tuberculosis and pyogenic infection, and the treatment principles',
  aliases: ['brucellosis', 'brucella spine', 'undulant fever', 'actinomycosis', 'sulfur granules', 'lumpy jaw', 'mycetoma', 'Madura foot', 'maduromycosis', 'eumycetoma', 'actinomycetoma', 'syphilis bone', 'sabre tibia', 'Clutton joints', 'yaws', 'tropical ulcer', 'leprosy', 'Hansen disease', 'Mycobacterium leprae', 'fungal osteomyelitis', 'rare infection bone', 'tropical bone infection', 'pada valmikam', 'madura pair'],
  badges: ['Apley ch. 2', 'Essential Orthopedics ch. 4'],
  basis: 'Apley & Solomon 10e ch. 2 (brucellosis, syphilis, yaws, tropical ulcer, leprosy); Essential Orthopedics (2016) ch. 4 (actinomycosis, mycetoma)',
  tagline: 'When a chronic infection has a sinus with granules, a foot with many sinuses, a raw tropical leg ulcer, or a farmer with an unwell joint, think of the rare causes.',
  stats: [
    ['About 50%', 'Chronic brucellosis patients who develop arthritis', 'info', 'Apley ch. 2.'],
    ['Disc spared', 'In actinomycosis of the spine', 'warn', 'Essential Orthopedics ch. 4.'],
    ['6 to 12 months', 'Mycetoma nodules to sinus formation', 'op', 'Essential Orthopedics ch. 4.']
  ],
  look: [
    ['Brucella: fever on and off, headache, backache and then a large joint or the spine; unpasteurised milk or infected meat. Diagnosis is often delayed.', 'Apley ch. 2, brucellosis.'],
    ['Mycetoma: painless nodule, then sinuses discharging grains and oily pus, usually on the foot, over months to years.', 'Essential Orthopedics ch. 4.']
  ],
  act: [
    ['Ask about exposure: milk and meat (brucella), mouth, bowel or IUCD (actinomyces), barefoot farm work and thorn prick (mycetoma), tropical ulcer after leg scratch.', 'Apley ch. 2; Essential Orthopedics ch. 4.'],
    ['Send tissue or pus for culture and histology, and tell the lab the organism you suspect. Sulphur granules need anaerobic culture for 2 to 3 weeks.', 'Essential Orthopedics ch. 4.']
  ],
  flags: [
    ['Brucellosis and TB look alike on X-ray; agglutination tests, synovial biopsy and culture separate them.', 'Apley ch. 2.'],
    ['Actinomycosis of the spine spares the disc, involves pedicles and rib heads, and pus ignores tissue planes. TB abscess follows planes.', 'Essential Orthopedics ch. 4.']
  ],
  numbers: ['Brucella: milk, meat; spine and big joints', 'Actinomyces: sulphur granules, disc spared', 'Mycetoma: grains in sinuses'],
  key: [
    ['Brucellosis causes subacute or chronic granulomatous infection of bone and joint. It responds to a combination of drugs given for several weeks (Apley names tetracycline and streptomycin; other combinations are equally effective).', 'Apley ch. 2.'],
    ['Actinomycosis is an endogenous infection from mouth, gut or vagina. Penicillin is the most commonly used drug, given IV and then orally for months; surgery drains abscess and excises sinus tracts.', 'Essential Orthopedics ch. 4.'],
    ['Mycetoma is an exogenous infection of the foot with grains: eumycetoma (fungal, dark or pale grains) or actinomycetoma (bacterial, white, red or yellow grains). Actinomycotic forms grow faster. Treatment depends on the organism.', 'Essential Orthopedics ch. 4.']
  ],
  glance: [
    cards('The clue for each', ['Droplet', 'Brucella', 'Undulant fever, milk or meat; spine or big joint', 'info'], ['Bug', 'Actinomyces', 'Sinuses with sulphur granules; disc spared in spine', 'warn'], ['Square', 'Mycetoma', 'Foot with nodules, sinuses and grains', 'op'], ['Timer', 'Tropical ulcer and leprosy', 'Leg ulcer with periosteal reaction; thick nerves and anaesthetic patches', 'danger']),
    sequence('Approach', 'Exposure and region', 'Examine skin, nerves and sinuses', 'Tissue for culture, histology and grains', 'Drain and debride', 'Specific drugs by an infection specialist'),
    dodont(['Ask where the patient lives and works', 'Send grains and tissue', 'Debride sinuses and dead bone'], ['Treat all chronic sinuses as TB', 'Use a swab alone', 'Forget the nerves in leprosy'])
  ],
  mistakes: [
    ['Calling brucella spondylitis tuberculosis', 'The films are alike but the treatment differs.', 'Send agglutination tests and culture (Apley ch. 2).'],
    ['Treating a chronic foot sinus with repeated antibiotics', 'Mycetoma needs the organism identified and often surgery.', 'Look for grains and send tissue (Essential Orthopedics ch. 4).'],
    ['Missing leprosy as a cause of trophic ulcers', 'The loss of sensation is the clue.', 'Examine the nerves and look for anaesthetic patches (Apley ch. 2).']
  ],
  from: 'Apley & Solomon 10e ch. 2; Essential Orthopedics (2016) ch. 4.',
  refs: ['apley10-ch2', 'eo-ch4-om'],
  verify: [
    'Drug names are given only as the books name them, without doses or regimens, and these are older regimens. Apley names tetracycline with streptomycin for brucellosis, penicillin for syphilis, yaws and tropical ulcer. Use the current national or WHO regimen and an infection specialist.',
    'Hydatid disease, fungal osteomyelitis and HIV-related bone infection are mentioned in Apley but were not read in full. They are not covered here and are a gap in this track.',
    'The Essential Orthopedics mycetoma and actinomycosis sections are single-source. The literature on drug choice for mycetoma (azoles, co-trimoxazole and others) was not opened.'
  ],
  parts: [
    { id: 'brucella', title: 'Brucellosis and actinomycosis', blocks: [
      quickFig('inf-tropical-ulcer', 'Tropical ulcer. (a) A small ulcer turned into a large spreading lesion. (b) The X-ray shows marked periosteal reaction in the underlying bone.', APLEY_FIG('2.11', '53')),
      facts(
        ['Brucella melitensis, abortus (cattle) and suis (pigs) cause human disease. About half of chronic cases develop arthritis. The fever is undulant, and joint or spine disease is often diagnosed late.', 'Apley ch. 2.'],
        ['Actinomycosis forms: cervicofacial (50 to 70%), thoracic, abdominal and pelvic, and vertebral. Vertebral disease spreads from a contiguous focus and spares the disc.', 'Essential Orthopedics ch. 4.'],
        ['Sulphur granules in pus are typical but also occur in nocardiosis, botryomycosis and some other infections.', 'Essential Orthopedics ch. 4.']
      )
    ], more: [
      link('/topic/inf-spine-tb-guide', 'Spinal TB', 'The look-alike'),
      link('/topic/inf-spine-pyogenic-guide', 'Pyogenic spine infection', 'The other look-alike')
    ] },
    { id: 'tropical', title: 'Mycetoma, syphilis, yaws, tropical ulcer, leprosy', blocks: [
      table('At a glance (Apley ch. 2; Essential Orthopedics ch. 4)', ['Disease', 'Bone and joint picture', 'Treatment principle'], [
        ['Mycetoma', 'Foot swelling, sinuses with grains; bone destruction late', 'Organism-specific drugs; surgery for limited disease'],
        ['Early congenital syphilis', 'Osteochondritis near the physis; periostitis with onion-peel effect', 'Penicillin'],
        ['Late congenital and tertiary syphilis', 'Gummata, sclerosis, sabre tibia, Clutton joints', 'Penicillin; some tertiary lesions do not respond'],
        ['Yaws', 'Cortical erosion, periosteal new bone, joint damage', 'Penicillin or alternative'],
        ['Tropical ulcer', 'Chronic leg ulcer with periosteal reaction, rare squamous carcinoma', 'Cleansing, antibiotics, debridement, graft; amputation occasionally'],
        ['Leprosy', 'Nerve damage, anaesthetic hands and feet, trophic ulcers and bone resorption', 'Multidrug therapy and nerve and foot care']
      ])
    ], more: [
      facts(
        ['Leprosy reactions (type 1 and type 2) cause acute neuritis and increase the risk of nerve damage.', 'Apley ch. 2.'],
        ['Thickened nerve trunks may be felt where they cross bone, typically behind the medial humeral condyle.', 'Apley ch. 2.']
      ),
      warn('Regimens for these diseases come from the national programme. They are not on this page.')
    ] }
  ]
});
