import { APLEY_FIG } from '../courtesy';
import { cards, dodont, facts, how, ifthen, link, pack, pearl, quickFig, sequence, table, warn } from './kit';

export const infPrinciples = pack({
  id: 'inf-principles-guide', title: 'Bone and Joint Infection: How It Starts and the Six Steps of Treatment', place: 'infFound', updated: '2026-12-26',
  summary: 'How microorganisms reach bone and joint, why bone infection behaves differently from soft-tissue infection, the host and local factors that let it start, biofilm, and the six treatment steps',
  aliases: ['osteomyelitis basics', 'musculoskeletal infection', 'bone infection', 'joint infection', 'pyogenic', 'granulomatous', 'biofilm', 'glycocalyx', 'sequestrum', 'involucrum', 'sinus', 'abscess', 'host factors', 'risk factors for infection', 'haematogenous', 'contiguous spread', 'implant infection biofilm', 'hadi ka infection', 'bone ka infection', 'pus', 'cloaca'],
  badges: ['Apley ch. 2'],
  basis: 'Apley & Solomon 10e ch. 2 (Gómez-Barrena): general aspects of infection and bone infection',
  tagline: 'Bone is a closed box. Pus raises the pressure, the blood supply fails, and bone dies unless infection is suppressed fast.',
  stats: [
    ['3 routes', 'Skin, next-door focus, blood', 'info', 'Apley ch. 2: direct introduction, contiguous spread, haematogenous spread.'],
    ['6 steps', 'Organism, rest, pus out, dead tissue out, stabilise, cover', 'op', 'Apley ch. 2, Treatment.'],
    ['Pus = drain', 'Early antibiotics can cure; pus and dead bone need surgery', 'warn', 'Apley ch. 2: once there is pus and bone necrosis, operative drainage will be needed.']
  ],
  look: [
    ['The classical signs of inflammation: redness, swelling, heat, pain and loss of function. They are clues, and they may be weak in the very young, the very old and the immunosuppressed.', 'Apley ch. 2, General aspects.'],
    ['Ask about the host: diabetes, steroids, poor blood flow, loss of sensation, implants, malnutrition, immune suppression.', 'Apley ch. 2, Box 2.1.']
  ],
  act: [
    ['Find the organism before or with the first antibiotic dose, and keep a microbiologist in the loop.', 'Apley ch. 2: identify the organism and give effective treatment; collaborate with microbiology.'],
    ['Release pus as soon as it is found, and remove dead tissue and any infected implant.', 'Apley ch. 2, Treatment steps 3 to 5.']
  ],
  flags: [
    ['Foreign material (implant, sequestrum) lets bacteria hide in biofilm: antibiotics alone rarely clear it.', 'Apley ch. 2, biofilm.'],
    ['Soft tissue cover is part of the cure, not an extra.', 'Apley ch. 2, Treatment step 6.']
  ],
  numbers: ['Routes: skin, contiguous, blood', 'Six treatment steps', 'Bone infection: rigid compartments, so pressure kills bone'],
  key: [
    ['Bone infection differs from soft-tissue infection because bone is rigid: pressure from inflammation damages the blood supply and causes cell death. Unless it is rapidly suppressed it leads to necrosis.', 'Apley ch. 2, General aspects.'],
    ['Staphylococci stick to dead bone and implants under a slime of protein and polysaccharide (glycocalyx, biofilm) that shields them from host defences and antibiotics. Biofilm cannot be cleared without removing or exchanging the implant.', 'Apley ch. 2, biofilm.'],
    ['Acute pus forms an abscess, chronic infection persists in pockets of dead tissue, and tuberculosis gives granulomas. The treatment differs for each.', 'Apley ch. 2: acute pyogenic, chronic pyogenic and chronic non-pyogenic infection.']
  ],
  glance: [
    cards('Three kinds of bone and joint infection', ['Flame', 'Acute pyogenic', 'Pus, abscess, pressure; spreads to joint or soft tissue', 'danger'], ['Hourglass', 'Chronic pyogenic', 'Dead bone, implant or poor blood supply; sinus, flares', 'warn'], ['Microscope', 'Granulomatous', 'Tuberculosis: caseation, cold abscess', 'info']),
    sequence('The six steps (Apley)', 'Identify the organism, give effective antibiotics', 'Analgesia, rest or splint', 'Release pus early', 'Remove dead and infected tissue', 'Stabilise bone, restore continuity', 'Keep or regain skin and soft-tissue cover'),
    dodont(['Sample first, then treat; do not wait for the result to start', 'Look for pus, dead bone and implants', 'Think of soft-tissue cover from the start'], ['Treat a pus-filled bone with antibiotics alone', 'Leave an infected implant and expect a cure', 'Forget the host: diabetes, steroids, blood flow'])
  ],
  mistakes: [
    ['Giving antibiotics for a collection of pus without draining it', 'Pressure keeps rising and bone dies.', 'Release pus as soon as it is found (Apley ch. 2).'],
    ['Expecting antibiotics to clear an implant infection', 'Biofilm protects bacteria on metal and dead bone.', 'Remove or exchange the implant and debride (Apley ch. 2).'],
    ['Ignoring the patient’s own risk factors', 'Diabetes, steroids, poor circulation and malnutrition let infection start and persist.', 'Correct what can be corrected and plan the team (Apley ch. 2, Box 2.1).']
  ],
  from: 'Apley & Solomon 10e ch. 2: general aspects of infection, biofilm, and treatment.',
  refs: ['apley10-ch2'],
  verify: [
    'This page gives principles only. Apley also lists antibiotic names for age groups; those are on the pages for the site, as classes and with no doses, and they follow UK practice at the time of writing. Check the local antibiogram.'
  ],
  parts: [
    { id: 'how', title: 'How infection reaches bone and joint', blocks: [
      quickFig('inf-om-pathology', 'Acute osteomyelitis. (a) Infection in the metaphysis may spread towards the surface, to form a subperiosteal abscess (b). Some of the bone may die and is encased in new periosteal bone as a sequestrum (c). The encasing involucrum is sometimes perforated by sinuses.', APLEY_FIG('2.2', '34')),
      facts(
        ['Direct introduction through the skin: a pinprick, injection, stab wound, laceration, open fracture or operation, above all when an implant is placed.', 'Apley ch. 2.'],
        ['Direct spread from a contiguous focus of infection.', 'Apley ch. 2.'],
        ['Blood spread from a distant site: nose or mouth, respiratory tract, bowel or genitourinary tract.', 'Apley ch. 2.']
      )
    ], more: [
      facts(
        ['The result may be pyogenic osteomyelitis, septic arthritis, a chronic granulomatous reaction (tuberculosis), or an indolent response to a less aggressive or unusual organism, such as low-grade periprosthetic infection or fungus.', 'Apley ch. 2, introduction.']
      ),
      link('/topic/inf-aho-guide', 'Acute osteomyelitis', 'The blood-borne route in children and adults'),
      link('/topic/inf-chronic-om-guide', 'Chronic osteomyelitis', 'When acute infection is not cured, or follows an open fracture or operation')
    ] },
    { id: 'host', title: 'Who gets it: the host', blocks: [
      facts(
        ['Local factors: trauma, scar tissue, poor circulation, diminished sensation, chronic bone or joint disease, foreign bodies and implants.', 'Apley ch. 2: host susceptibility.'],
        ['Systemic factors: malnutrition, general illness, debility, diabetes, rheumatoid disease, corticosteroids and all forms of immunosuppression.', 'Apley ch. 2.'],
        ['Resistance is also lower in the very young and the very old.', 'Apley ch. 2.']
      ),
      table('Box 2.1: factors that predispose to bone infection (Apley)', ['Group', 'Factors'], [
        ['General', 'Malnutrition and debility; diabetes mellitus; corticosteroid administration; immune deficiency; immunosuppressive drugs'],
        ['Local', 'Venous stasis in the limb; peripheral vascular disease; loss of sensibility; invasive procedures; trauma']
      ], 'Courtesy: Apley & Solomon’s System of Orthopaedics and Trauma, 10th ed. (CRC Press, 2018), Box 2.1, p. 32.')
    ], more: [
      facts(
        ['In chronic infection the commonest predisposing factor is local trauma such as an open fracture or a long bone operation, especially with an implant.', 'Apley ch. 2, chronic osteomyelitis.'],
        ['Bacteria can also survive inside osteoblasts and osteocytes and be released when the cells die.', 'Apley ch. 2, chronic osteomyelitis, predisposing factors.']
      )
    ] },
    { id: 'treat', title: 'The six steps of treatment', blocks: [
      how(
        ['1. Identify the organism', 'Give effective antibiotics. Culture first where it is safe, then treat without waiting for the result.', 'Apley ch. 2, Treatment 1.'],
        ['2. Analgesia and rest', 'Pain relief and general support, rest of the part or splint of the joint.', 'Apley ch. 2, Treatment 2.'],
        ['3. Release pus', 'As soon as it is detected.', 'Apley ch. 2, Treatment 3.'],
        ['4. Remove dead tissue', 'Avascular and necrotic tissue, and any infected implant.', 'Apley ch. 2, Treatment 4.'],
        ['5. Stabilise the bone', 'If it has fractured, and restore continuity if there is a gap.', 'Apley ch. 2, Treatment 5.'],
        ['6. Cover', 'Maintain or regain skin and soft-tissue cover.', 'Apley ch. 2, Treatment 6.']
      ),
      ifthen('Which one, and when', [
        ['Early, no pus or dead bone', 'Effective antibiotics, rest, and close review. Early treatment usually cures acute infection.', 'Apley ch. 2.'],
        ['Pus found, or no better in a day or two', 'Release the pus by surgery as well as antibiotics.', 'Apley ch. 2, osteomyelitis treatment.'],
        ['Dead bone or an infected implant', 'Debride, and remove or exchange the implant. Stabilise the bone another way if needed.', 'Apley ch. 2, chronic osteomyelitis.'],
        ['Bone exposed or wound will not close', 'Plan soft-tissue cover with a plastic surgeon.', 'Apley ch. 2: collaboration with a plastic surgeon is strongly recommended.']
      ])
    ], more: [
      pearl('Apley: “When treating patients with bone or joint infection, it is wise to maintain continuous collaboration with a specialist in microbiology.” Many cases need the orthopaedic surgeon to lead and ensure timely diagnosis.')
    ] }
  ]
});

export const infSampling = pack({
  id: 'inf-sampling-guide', title: 'Before the First Antibiotic: What to Send, What the Markers Mean, Which Organism to Expect', place: 'infFound', updated: '2026-12-26',
  summary: 'Aspirate, blood cultures and tissue samples; Gram stain, culture-negative infection; CRP, ESR and white cell count and their timing; synovial fluid cell counts; the organism to expect by age and situation',
  aliases: ['culture before antibiotics', 'blood culture', 'aspiration', 'trocar needle', 'Gram stain', 'culture negative', 'swab', 'tissue culture', 'sonication', 'PCR', 'CRP', 'ESR', 'white cell count', 'procalcitonin', 'synovial fluid count', 'synovial white cell count', 'Kingella kingae', 'Staphylococcus aureus', 'MRSA', 'Salmonella sickle cell', 'Pseudomonas', 'which organism', 'organism by age', 'sinus swab', 'deep tissue sample', 'cultures kab lena hai', 'infection markers'],
  badges: ['Apley ch. 2', 'SOT ch. 13, 18'],
  basis: 'Apley & Solomon 10e ch. 2; Staying Out of Trouble in Pediatric Orthopaedics 2e ch. 13 and 18',
  tagline: 'The best test is the aspirate. Send pus, fluid or deep tissue for Gram stain and culture, then treat. Markers support the diagnosis; they do not make it.',
  stats: [
    ['> 60%', 'Aspirate gives a positive result in osteomyelitis', 'info', 'Apley ch. 2: aspiration is positive in over 60% of cases.'],
    ['≈ 20%', 'Overt infection still culture-negative', 'warn', 'Apley ch. 2: standard methods give negative results in about 20% of overt infection.'],
    ['> 50 000 per mL', 'Synovial white cells highly suggestive of sepsis', 'danger', 'Apley ch. 2, septic arthritis. SOT ch. 13 says there is no magic number.']
  ],
  look: [
    ['Early on the film, the markers and the aspirate can all be normal. Repeat them and watch the trend.', 'SOT ch. 18.'],
    ['Markers are unreliable in the very young, the very old, neonates and sickle-cell disease.', 'Apley ch. 2; SOT ch. 18.']
  ],
  act: [
    ['Aspirate the abscess, soft tissue or joint (16 or 18 gauge trocar needle for bone) and send a smear for Gram stain and a culture for sensitivity.', 'Apley ch. 2, microbiological diagnosis.'],
    ['Take blood cultures if the temperature is above 38 °C. Treatment must not wait for the result.', 'Apley ch. 2.']
  ],
  flags: [
    ['A superficial swab from a sinus or an open wound may not show the real organism. Take multiple deep tissue samples with clean instruments.', 'Apley ch. 2, chronic osteomyelitis and post-traumatic osteomyelitis.'],
    ['A normal CRP and ESR do not exclude infection early on.', 'SOT ch. 18.']
  ],
  numbers: ['Blood cultures positive in under half of proven infection', 'CRP rises in 12 to 24 hours; ESR in 24 to 48 hours (Apley)', 'Normal synovial white cells under 300 per mL'],
  key: [
    ['The most certain way to confirm osteomyelitis is to aspirate pus or fluid from the subperiosteal abscess, the soft tissue or the adjacent joint. Even if no pus is found, a smear is sent.', 'Apley ch. 2, laboratory investigations.'],
    ['Standard cultures are negative in about 20% of overt infection. PCR can find unusual organisms but is not widely available for routine use.', 'Apley ch. 2, chronic osteomyelitis, investigations.'],
    ['CRP and ESR together are more informative than either alone. White cell count is least helpful: it is often normal.', 'Apley ch. 2; SOT ch. 18.']
  ],
  glance: [
    sequence('Sampling in order', 'Examine, mark the tender site', 'Blood cultures if fever above 38 °C', 'Aspirate pus or fluid (bone: metaphysis, near the physis)', 'Gram stain now, culture and sensitivity', 'Start antibiotics, do not wait'),
    cards('Markers, by time', ['Timer', 'CRP', 'Rises in about 6 to 24 hours; falls first when treatment works', 'info'], ['Hourglass', 'ESR', 'Rises over 24 to 48 hours; slow to fall', 'info'], ['Droplet', 'White cells', 'Often normal, least useful', 'warn']),
    dodont(['Send deep tissue or pus', 'Use a blood culture bottle for joint fluid in a child (Kingella)', 'Repeat the markers and follow the trend'], ['Rely on a superficial swab', 'Treat a normal white cell count as reassuring', 'Hold antibiotics in a toxic child to get a culture'])
  ],
  mistakes: [
    ['Taking a sinus swab and treating what it grows', 'A superficial swab may not reflect the deep infection and may be contaminated.', 'Take deep tissue samples (Apley ch. 2).'],
    ['Being reassured by a normal white cell count or a normal first film', 'Both are often normal early. The first film in osteomyelitis is always normal.', 'Use the clinical picture, the aspirate and repeat markers (Apley ch. 2; SOT ch. 18).'],
    ['Aspirating the shaft instead of the metaphysis in a child', 'Most osteomyelitis is in the metaphysis very near the physis.', 'Localise at the point of maximum tenderness; use the C-arm if needed (SOT ch. 18).']
  ],
  from: 'Apley & Solomon 10e ch. 2; Staying Out of Trouble in Pediatric Orthopaedics 2e ch. 13, 18.',
  refs: ['apley10-ch2', 'sot2-ch18', 'sot2-ch13'],
  verify: [
    'The two books differ on how fast CRP rises: Apley says 12 to 24 hours, the paediatric book says within 6 hours (early diagnosis within 4 to 6 hours is attributed to one of its experts). Both are shown.',
    'Synovial white cell thresholds: Apley says over 50 000 per mL is highly suggestive of sepsis and over 10 000 may be non-infective inflammation. The paediatric book says 50 000 to 80 000 is the range above which concern is high and that there is no magic number. The Gram stain and the clinical picture matter more.',
    'The CRP above 150 mg/L with platelets under 200 is a single expert’s threshold for not holding antibiotics (SOT ch. 18), not a guideline. It is shown with its source.',
    'No antibiotic doses are given.'
  ],
  parts: [
    { id: 'send', title: 'What to send', blocks: [
      quickFig('inf-om-xray-timeline', 'Acute osteomyelitis. The first X-ray, 2 days after symptoms began, is normal (it always is). Metaphyseal mottling and periosteal changes were not obvious until the second film, taken 14 days later. Eventually much of the shaft was involved.', APLEY_FIG('2.3', '36')),
      table('What to send and from where', ['Sample', 'Why, and what to know'], [
        ['Aspirate (pus or fluid)', 'The most certain confirmation. Send a smear for Gram stain and a culture for sensitivity. Positive in over 60% of osteomyelitis (Apley).'],
        ['Blood cultures', 'If fever above 38 °C. Positive in under half of proven infection (Apley). Take them before antibiotics.'],
        ['Deep tissue (several samples)', 'At operation use clean, sterile instruments and take multiple samples. This is preferred to swabs (Apley).'],
        ['Joint fluid in a child', 'Put it in a blood culture bottle to isolate Kingella (SOT ch. 18).'],
        ['Biopsy', 'Culture every biopsy, and biopsy every suspected infection. One lesion read as osteosarcoma grew MRSA (SOT ch. 18).']
      ])
    ], more: [
      facts(
        ['Gram stain gives an early idea of the organism. It only guides the first antibiotic choice until the culture and sensitivity are known.', 'Apley ch. 2.'],
        ['Routine wound swabs of open fracture wounds without infection are not recommended: the cultured organisms are very unlikely to be the one that later causes infection.', 'Apley ch. 2, post-traumatic osteomyelitis.'],
        ['Early antibiotics rarely change the culture result in current thinking. Holding them to wait for a culture can let the infection progress.', 'SOT ch. 18.']
      ),
      warn('Do not hold antibiotics in a toxic child to obtain a culture. One expert in the paediatric book gives a CRP above 150 mg/L with a platelet count below 200 as the point at which they should never be held.')
    ] },
    { id: 'markers', title: 'What the markers and counts mean', blocks: [
      table('Blood markers in acute bone and joint infection', ['Test', 'What to expect', 'Source'], [
        ['CRP', 'Rises within 12 to 24 hours (Apley); within 6 hours (SOT). Falls fast when treatment works, so it is the best marker to follow. Can rise after trauma and in otitis media.', 'Apley ch. 2; SOT ch. 18'],
        ['ESR', 'Rises in 24 to 48 hours; slow early. Unreliable in neonates and sickle-cell disease. Over 50 in a limping child makes infection likely; over 100 makes osteomyelitis likely (SOT ch. 13).', 'Apley ch. 2; SOT ch. 13, 18'],
        ['White cell count', 'Often normal. A left shift may be a clue. Ask for a smear if leukaemia is possible.', 'SOT ch. 18'],
        ['Haemoglobin', 'May be low.', 'Apley ch. 2']
      ]),
      ifthen('Which one, and when', [
        ['CRP and ESR both raised', 'More informative than either alone.', 'Apley ch. 2.'],
        ['Markers normal early but the picture fits', 'Repeat in 24 to 48 hours. Trend tells severity and prognosis.', 'SOT ch. 18.'],
        ['CRP not falling after treatment (an expected spike follows surgery)', 'Think of an undrained collection, or the wrong diagnosis.', 'SOT ch. 18.']
      ])
    ], more: [
      facts(
        ['In the very young and the very old the markers may lie within the normal range.', 'Apley ch. 2.'],
        ['Interleukin-6 and alpha-defensin are under evaluation. Their place is not yet established.', 'Apley ch. 2.'],
        ['A progressive rise in CRP over 24 to 48 hours is considered suggestive of concurrent septic arthritis in a child with osteomyelitis.', 'Apley ch. 2, differential diagnosis.']
      )
    ] },
    { id: 'organism', title: 'Which organism to expect', blocks: [
      table('Usual organism by patient and situation', ['Patient or situation', 'Think of', 'Source'], [
        ['Any age', 'Staphylococcus aureus: over 70% of acute osteomyelitis', 'Apley ch. 2'],
        ['Newborn and infant', 'Group B streptococcus, Gram-negative bacilli (such as E. coli) and S. aureus; often several sites', 'Apley ch. 2; SOT ch. 18'],
        ['Child 1 to 4 years', 'Kingella kingae, mainly after an upper respiratory infection; H. influenzae type b is now much less common after vaccination', 'Apley ch. 2; SOT ch. 18'],
        ['After chickenpox', 'Streptococcus (usually), occasionally Staphylococcus', 'SOT ch. 18'],
        ['Sickle-cell disease', 'Salmonella and S. aureus (S. aureus is still the commonest in one expert’s view); cover both until culture', 'Apley ch. 2; SOT ch. 18'],
        ['Injecting drug use, immune deficiency', 'Pseudomonas aeruginosa, Proteus, anaerobes; unusual organisms', 'Apley ch. 2'],
        ['Elderly or unfit', 'Gram-negatives as well, from chest, bowel and urinary sources', 'Apley ch. 2'],
        ['Implant or chronic infection', 'Coagulase-negative staphylococci (S. epidermidis) are commonest with implants; mixed flora over time', 'Apley ch. 2'],
        ['Open fracture or operation', 'S. aureus, E. coli, Proteus, Pseudomonas; clostridia and anaerobes in dirty wounds', 'Apley ch. 2'],
        ['Puncture through a shoe, dirty water', 'Pseudomonas, which likes cartilage', 'SOT ch. 18'],
        ['Sexually active adult', 'Neisseria gonorrhoeae (septic arthritis)', 'Apley ch. 2']
      ])
    ], more: [
      facts(
        ['An unusual site or an unusual organism should make you think of injected drugs, sickle-cell disease (Salmonella may be cultured from stool) or a lowered host defence including HIV.', 'Apley ch. 2.'],
        ['Previous MRSA, or a ward where MRSA is endemic, means treating as MRSA until proved otherwise.', 'Apley ch. 2, antibiotics.'],
        ['The organisms in your region matter. Management is not one size fits all: know the local culprits.', 'SOT ch. 18.']
      ),
      link('/checklists/inf-sampling-checklist', 'Samples-before-antibiotics checklist', 'Tick list for the ward and the casualty'),
      link('/topic/inf-aho-guide', 'Acute osteomyelitis', 'Empirical antibiotic classes by age'),
      link('/topic/mbd-hot-joint-guide', 'The hot swollen joint', 'Septic, crystal or inflammatory: the aspirate decides')
    ] }
  ]
});
