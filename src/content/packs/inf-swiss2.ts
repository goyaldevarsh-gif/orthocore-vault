import { SWISS_FIG } from '../courtesy';
import { cards, dodont, facts, link, pack, quickFig, sequence, table } from './kit';

export const infErrors = pack({
  id: 'inf-errors-guide', title: 'Common Errors in Bone and Joint Infection', place: 'infFound', updated: '2026-12-26',
  summary: 'The mistakes the Swiss guideline lists: swabs, too few samples, antibiotics before sampling, short culture time, long prophylaxis, rifampicin rules, clindamycin traps, prolonged courses and treating without surgery',
  aliases: ['common errors infection', 'infection mistakes', 'rifampicin monotherapy', 'rifampicin interactions', 'inducible clindamycin resistance', 'D test', 'wound swab', 'culture time 14 days', 'suppressive antibiotic therapy', 'small colony variants', 'underdosing antibiotics bone', 'oral antibiotic bone penetration'],
  badges: ['Swiss guideline ch. 17'],
  basis: 'Uçkay I, Vogt M. Common errors in the treatment of infections of the musculoskeletal system. In: Ochsner PE, et al. Infections of the musculoskeletal system (2016), ch. 17',
  tagline: 'Sample properly before antibiotics, never give rifampicin alone, and do not treat bone or implant infection without surgery.',
  stats: [
    ['3 to 6', 'Deep tissue samples: at least 3, or 5 to 6 if low-grade infection is suspected', 'info', 'Swiss guideline ch. 17.'],
    ['10 to 14 days', 'Incubation for implant-related samples', 'warn', 'Swiss guideline ch. 17.'],
    ['Under 10%', 'Long-term remission without surgery in chronic osteomyelitis or implant infection', 'danger', 'Swiss guideline ch. 17.']
  ],
  look: [
    ['Superficial swabs grow colonisers. They are costly, useless and make you widen the spectrum for no reason.', 'Swiss guideline ch. 17.'],
    ['One antibiotic dose can stop growth in culture. If there is time, stop all antibiotics first; experts suggest a 2-week window before a planned reimplantation.', 'Swiss guideline ch. 17.']
  ],
  act: [
    ['Take at least 3 deep tissue samples, and 5 to 6 if low-grade infection is suspected.', 'Swiss guideline ch. 17.'],
    ['Ask the laboratory to incubate for 10 to 14 days, because propionibacteria and small-colony variants grow slowly.', 'Swiss guideline ch. 17.']
  ],
  flags: [
    ['Rifampicin and fusidic acid: never alone. Resistance can appear within 48 hours with rifampicin.', 'Swiss guideline ch. 17.'],
    ['A persistently raised CRP at the end of the course is not a reason to extend antibiotics.', 'Swiss guideline ch. 17.']
  ],
  numbers: ['Prophylaxis: one dose, not more than one day', 'Gram-negative rods need no rifampicin', 'Oral beta-lactams reach bone poorly'],
  key: [
    ['Orthopaedic infections are seldom immediately life-threatening, so there is time to get the organism and susceptibilities. Even in sepsis, take blood cultures and aspirate the joint first when possible.', 'Swiss guideline ch. 17.1.'],
    ['Plan the diagnostics and the combined surgical and medical treatment with an infection specialist before starting.', 'Swiss guideline ch. 17.3.']
  ],
  glance: [
    cards('Biggest traps', ['Droplet', 'Swab', 'Surface growth is colonisation', 'warn'], ['Pill', 'Rifampicin alone', 'Resistance in days', 'danger'], ['Hourglass', 'Culture time', 'Slow growers need 10 to 14 days', 'info'], ['Scissors', 'No surgery', 'Remission under 10%', 'danger']),
    sequence('The right order', 'Think and plan with an infection specialist', 'Stop antibiotics if safe, take 3 or more deep samples', 'Debride', 'Start empirical then targeted therapy', 'Do not prolong beyond the guideline'),
    dodont(['Use biopsies, aspirates, implants and abscess pus for culture', 'Combine rifampicin with another active drug', 'Check rifampicin drug interactions'], ['Rely on wound swabs', 'Use rifampicin for open weeping wounds, suppressive therapy or Gram-negatives', 'Change drugs because skin commensals grew while the patient is improving'])
  ],
  mistakes: [
    ['Treating what the swab grew', 'Skin and wounds are always colonised, and swab results correlate poorly with the real pathogen.', 'Culture biopsy, aspirate, implant or abscess pus (Swiss guideline ch. 17).'],
    ['Giving rifampicin alone, or when it adds nothing', 'It selects resistance quickly, and gives no benefit in suppressive treatment, osteomyelitis without implant, or Gram-negative infection.', 'Use it only in combination for staphylococcal implant infection once the wound is dry (Swiss guideline ch. 15 and 17).'],
    ['Extending a course because CRP is still high', 'No study shows a benefit beyond the recommended length, and side effects and resistance rise.', 'Work up the cause of the high CRP instead (Swiss guideline ch. 17).']
  ],
  from: 'Swiss guideline: Infections of the musculoskeletal system (2016), ch. 17, with ch. 3 and 15.',
  refs: ['swiss-ims-2016'],
  verify: [
    'Single guideline source, written by Swiss orthopaedic and infection specialists. Several statements are expert opinion (for example the 2-week antibiotic-free window and the 10 to 14 day culture time) and the book says so by calling them recommendations of experts.',
    'Doses are not given here. The septic arthritis page has the Swiss dose table for native joints.'
  ],
  parts: [
    { id: 'sampling', title: 'Diagnostic errors', blocks: [
      quickFig('swiss-biofilm-implant', 'Biofilm on an implant. Free bacteria are killed by antibiotics and antibodies, but bacteria inside the biofilm matrix survive, and phagocytes that touch the implant lose function.', SWISS_FIG('1-3', '23')),
      table('Error and fix', ['Error', 'Fix'], [
        ['Superficial wound swabs', 'Cultures from biopsy, aspiration, implant or abscess.'],
        ['Too few tissue samples', 'At least 3 deep samples; 5 to 6 if low-grade infection is possible.'],
        ['Sampling while on antibiotics', 'Stop them if time allows, ideally 2 weeks before planned reimplantation.'],
        ['Culture read at 5 to 7 days', 'Incubate, including sonication fluid, for 10 to 14 days.'],
        ['Antibiotics before the diagnosis is confirmed', 'Get the organism first; blood cultures and joint aspirate even in sepsis.']
      ], 'Source: Swiss guideline ch. 17.1.')
    ] },
    { id: 'drugs', title: 'Antibiotic errors', blocks: [
      table('Error and why', ['Error', 'Why it matters'], [
        ['Prophylaxis for more than a day', 'Not more effective than one timely dose. Exception: grade 3 open fracture gets 3 days of pre-emptive treatment.'],
        ['Fearing MRSA because the skin is colonised', 'Colonisation is not proof it causes the infection. After debridement, amoxicillin with clavulanic acid or a first or second generation cephalosporin is usually enough until cultures return; an initial wrong choice did not worsen results after a 6-week targeted course.'],
        ['Underdosing; wrong oral drug', 'Oral beta-lactams reach bone and synovium far worse than IV. Good oral choices: quinolones, clindamycin, rifampicin, co-trimoxazole, fusidic acid, linezolid.'],
        ['Courses longer than the guideline', 'No benefit shown; more side effects and resistance. Discuss exceptions with an infection specialist.'],
        ['Clindamycin with macrolide resistance', 'Inducible clindamycin resistance can cause failure; do the D test or avoid it.'],
        ['Rifampicin alone, or fusidic acid alone', 'Resistance within 48 hours (rifampicin) or gradually (fusidic acid). Pair a quinolone with rifampicin, or fusidic acid with rifampicin for quinolone-resistant staphylococci.'],
        ['Rifampicin on weeping open wounds', 'Risk of selecting resistance.'],
        ['Rifampicin and other drugs', 'It induces liver enzymes and weakens anticoagulants, contraceptives, methadone, ciclosporin, calcium antagonists and antiepileptics.'],
        ['Changing drugs because commensals grew on a sample taken on treatment', 'Judge by the clinical course.']
      ], 'Source: Swiss guideline ch. 17.2.'),
      link('/topic/inf-antibiotics-guide', 'Antibiotics for bone and joint infection', 'Reach, biofilm and rifampicin in the PJI book')
    ] },
    { id: 'surgery', title: 'Treatment errors', blocks: [
      facts(
        ['Curing chronic osteomyelitis or an implant infection with antibiotics alone is unrealistic: long-term remission is under 10%. “Suppressive” treatment is only palliative, rarely used in frail elderly patients, and usually still needs initial surgery. Rifampicin combinations are unnecessary for it.', 'Swiss guideline ch. 17.3.'],
        ['Vacuum dressing over exposed implants for weeks without treating the focus almost always leads to superinfection. Direct plastic closure after deep debridement is better.', 'Swiss guideline ch. 17.3.'],
        ['Discuss the case between orthopaedic surgeon, infection specialist and others before treatment starts.', 'Swiss guideline ch. 17.3.']
      ),
      link('/topic/inf-open-wounds-guide', 'Open wounds', 'Vacuum rules'),
      link('/topic/inf-sampling-guide', 'Before the first antibiotic', 'What to send')
    ] }
  ]
});

export const infOrganisms = pack({
  id: 'inf-organisms-guide', title: 'Which Organism: Clue, Habit and Drug Class', place: 'infFound', updated: '2026-12-26',
  summary: 'The organisms met in bone and joint infection with their Gram stain shape, where they live, and the drug classes that work, including enterococci, enterobacteria, Pseudomonas, propionibacteria, clostridia, mycobacteria and fungi',
  aliases: ['microbiology guide', 'organisms bone infection', 'Staphylococcus aureus', 'coagulase negative staphylococci', 'Staphylococcus lugdunensis', 'streptococci', 'enterococcus', 'Propionibacterium', 'Cutibacterium', 'Pseudomonas', 'ESBL', 'carbapenemase', 'Candida', 'clostridium', 'mycobacteria', 'Gram positive Gram negative', 'MRSA', 'difficult to treat microbes'],
  badges: ['Swiss guideline ch. 15'],
  basis: 'Eich G. A microbiology guide. In: Ochsner PE, et al. Infections of the musculoskeletal system (2016), ch. 15',
  tagline: 'Match the shape on the Gram stain to the habitat, then to the drug class. Enterococci, Pseudomonas, fungi and resistant organisms make implant infections hard to treat.',
  stats: [
    ['Clusters', 'Staphylococci: Gram-positive cocci in clusters', 'info', 'Swiss guideline ch. 15.'],
    ['Chains', 'Streptococci and enterococci: Gram-positive cocci in chains', 'info', 'Swiss guideline ch. 15.'],
    ['2 weeks', 'Minimum incubation for propionibacteria', 'warn', 'Swiss guideline ch. 15.']
  ],
  look: [
    ['Coagulase separates S. aureus (positive) from the other staphylococci (negative). Coagulase-negative staphylococci are often contaminants, but on a foreign body they cause infection.', 'Swiss guideline ch. 15.3.1.'],
    ['S. lugdunensis behaves like S. aureus and can cause invasive infection with no foreign body.', 'Swiss guideline ch. 15.3.1.']
  ],
  act: [
    ['Ask the laboratory for susceptibility testing and warn it about slow growers (propionibacteria, small-colony variants, Granulicatella, Brucella, mycobacteria).', 'Swiss guideline ch. 7.2.2 and 15.'],
    ['Treat foreign-body infection by Pseudomonas, enterococci, fungi or rifampicin-resistant staphylococci as hard to cure without removing the foreign material.', 'Swiss guideline ch. 15.']
  ],
  flags: [
    ['Rifampicin always in combination.', 'Swiss guideline ch. 15.3.1.'],
    ['Do not start rifampicin until the surgical wound is dry.', 'Swiss guideline ch. 15.3.1.']
  ],
  numbers: ['Hardest implant organisms: enterococci, small-colony variants, Pseudomonas, fungi', 'ESBL: carbapenems still work', 'Quinolones are the best oral drug for Gram-negative biofilm'],
  key: [
    ['All staphylococci form biofilm on foreign bodies. Rifampicin is the only drug that can clear staphylococci in biofilm, but only with a partner drug.', 'Swiss guideline ch. 15.3.1.'],
    ['Group B streptococci and viridans streptococci can seed bone and joint during bacteraemia, causing arthritis or spondylodiscitis.', 'Swiss guideline ch. 15.3.1.']
  ],
  glance: [
    cards('Gram stain shape', ['Circle', 'Clusters', 'Staphylococci', 'info'], ['Link', 'Chains', 'Streptococci, enterococci, Granulicatella', 'op'], ['Square', 'Gram-negative rods', 'Enterobacteria, Pseudomonas', 'warn'], ['Bug', 'Anaerobes', 'Propionibacteria, clostridia, Finegoldia', 'danger']),
    dodont(['Incubate for 2 weeks if propionibacteria are suspected', 'Use a quinolone for Gram-negative biofilm', 'Remove the implant for rifampicin-resistant staphylococci'], ['Dismiss coagulase-negative staphylococci on an implant as contaminants', 'Start rifampicin on a wet wound', 'Count on penicillin for E. faecium'])
  ],
  mistakes: [
    ['Calling every coagulase-negative staphylococcus a contaminant', 'On a foreign body they adhere and cause infection.', 'Judge with several samples and histology (Swiss guideline ch. 15).'],
    ['Reading a short culture for propionibacteria', 'They grow slowly and often infect shoulder implants.', 'Incubate at least 2 weeks (Swiss guideline ch. 15).'],
    ['Using a third-generation cephalosporin for ampC enterobacteria', 'Mutation can switch on a beta-lactamase and make them resistant despite a sensitive test.', 'Know the ampC group (Enterobacter, Citrobacter, Serratia, Morganella) (Swiss guideline ch. 15).']
  ],
  from: 'Swiss guideline: Infections of the musculoskeletal system (2016), ch. 15 and 7.1.',
  refs: ['swiss-ims-2016'],
  verify: [
    'Single guideline source and no doses. The book’s own list of organisms in prosthetic joint infection is in the PJI pages; the Swiss figures (coagulase-negative staphylococci 30 to 43%, S. aureus 12 to 23%, mixed flora 10 to 11%, streptococci 9 to 10%, enterococci 3 to 7%, Gram-negative rods 3 to 6%, anaerobes 2 to 4%) are shown once here.',
    'The infection-by-age list for children is on the osteomyelitis page. Mycobacteria are covered on the TB pages. Fungal bone infection has only this short note; no treatment source was opened.'
  ],
  parts: [
    { id: 'table', title: 'Organism by organism', blocks: [
      quickFig('swiss-staph-cultures', 'Two typical cultures on sheep blood agar. (a) Staphylococcus aureus: pigmented colonies with haemolysis, and Gram-positive cocci in clusters on the stain. (b) Staphylococcus epidermidis, a coagulase-negative staphylococcus: no pigment, no haemolysis.', SWISS_FIG('15-4', '214')),
      table('The main ones', ['Organism', 'Habit and clue', 'Drugs that work'], [
        ['Staphylococcus aureus', 'Skin and mucosa; coagulase-positive; bacteraemia seeds implants', 'Beta-lactams; vancomycin or daptomycin if methicillin-resistant; rifampicin in combination for implants'],
        ['Coagulase-negative staphylococci', 'Skin; often contaminants but adhere to implants; S. lugdunensis is aggressive', 'As for S. aureus, by susceptibility'],
        ['Streptococci (A, B, viridans)', 'Group A: throat and soft tissue; B and viridans seed bone and joint', 'Penicillin, sometimes with an aminoglycoside if the MIC is raised'],
        ['Enterococci', 'Gut flora; hard to treat on implants', 'Only penicillins (amoxicillin lowest MIC), imipenem, vancomycin, daptomycin; add aminoglycoside; E. faecium usually resists penicillins'],
        ['Abiotrophia, Granulicatella', 'Oral flora; need vitamin B6 to grow; hard to culture', 'Penicillin with an aminoglycoside for severe infection; special testing'],
        ['Enterobacteria (E. coli, Klebsiella, Proteus, Enterobacter, Salmonella)', 'Gut flora; ESBL, ampC and carbapenemase resistance exist', 'Third and fourth generation cephalosporins, carbapenems for ESBL; ciprofloxacin is best for biofilm'],
        ['Pseudomonas aeruginosa', 'Wet environments; green pigment and a pungent smell; thick biofilm', 'Ciprofloxacin is the only oral choice; implant must be removed'],
        ['Propionibacteria (Cutibacterium)', 'Skin; slow growing; common in shoulder implants', 'Amoxicillin, rifampicin, levofloxacin, clindamycin; test susceptibility'],
        ['Clostridia', 'Gut and soil; toxins cause gas gangrene and tetanus', 'Most are penicillin-sensitive'],
        ['Peptostreptococci, Finegoldia', 'Skin and gut; slow growing; Finegoldia magna is the commonest in bone and joint', 'By susceptibility'],
        ['Mycobacteria', 'Acid-fast rods; tuberculosis often spine; atypical ones are rare', 'Three or four drugs for 6 to 12 months for tuberculosis'],
        ['Fungi (Candida, moulds)', 'After a foreign body; always hard to treat', 'Remove the foreign material']
      ], 'Source: Swiss guideline ch. 15.3 and 15.4.')
    ] },
    { id: 'resistance', title: 'Resistance in plain terms', blocks: [
      facts(
        ['The MIC (minimum inhibitory concentration) is the lowest drug level that stops growth in the laboratory. It predicts but does not guarantee success in the patient: biofilm, pH, pus and slow growth change the outcome.', 'Swiss guideline ch. 3.1.'],
        ['ESBL (extended-spectrum beta-lactamase): inactivates third and fourth generation cephalosporins, carbapenems still work. Carbapenemase: inactivates carbapenems as well, leaving almost no beta-lactam.', 'Swiss guideline ch. 15.3.2.'],
        ['Staphylococci can become resistant during treatment with fluoroquinolones, rifampicin and fusidic acid, so they must be given in combination. Pseudomonas can become resistant to any class.', 'Swiss guideline ch. 3.1.'],
        ['Small-colony variants (SCV) are slow, biofilm-prone forms that make infection persistent. Confirmed SCV usually needs two-stage replacement.', 'Swiss guideline ch. 1.4.']
      ),
      link('/topic/inf-errors-guide', 'Common errors', 'Rifampicin, clindamycin and culture traps'),
      link('/topic/inf-sampling-guide', 'Before the first antibiotic', 'Which organism to expect')
    ] }
  ]
});
