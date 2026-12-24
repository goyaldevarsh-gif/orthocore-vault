import { RG10_FIG } from '../courtesy';
import { cards, dodont, facts, ifthen, link, pack, quickFig, sequence, table } from './kit';

const F = (n: string) => RG10_FIG(30, 'Ricci WM, Ollivere BJ', n);
const I = (n: string) => RG10_FIG(29, 'Panteli M, Giannoudis PV', n);
const TI = (what: string) => `Courtesy: Tornetta P III, Ricci WM, Ostrum RF, McKee MD, Ollivere BJ, de Ridder VA (eds). Rockwood and Green’s Fractures in Adults, 10th ed. (Wolters Kluwer, 2025), chapter 29 (Panteli M, Giannoudis PV), ${what}.`;
const T = (what: string) => `Courtesy: Tornetta P III, Ricci WM, Ostrum RF, McKee MD, Ollivere BJ, de Ridder VA (eds). Rockwood and Green’s Fractures in Adults, 10th ed. (Wolters Kluwer, 2025), chapter 30 (Ricci WM, Ollivere BJ), ${what}.`;

export const traumaNonunion = pack({
  id: 'trauma-nonunion-guide', title: 'Nonunion: Types, Work-up, Which Treatment', place: 'traumaNonunion', updated: '2026-12-24',
  summary: 'Delayed union and nonunion: definitions, risk factors, atrophic, hypertrophic, oligotrophic and pseudoarthrosis types, infection, imaging, and treatment by type (stability, graft, exchange nailing, dynamization, Masquelet, ring fixator)',
  aliases: ['nonunion', 'non-union', 'delayed union', 'atrophic nonunion', 'hypertrophic nonunion', 'oligotrophic nonunion', 'pseudoarthrosis', 'septic nonunion', 'infected nonunion', 'exchange nailing', 'dynamization', 'bone graft', 'iliac crest graft', 'Masquelet', 'induced membrane', 'bone transport', 'Ilizarov', 'fracture not healing', 'bone defect'],
  badges: ['Rockwood ch. 30'],
  basis: 'Rockwood and Green 10e ch. 30 (Principles of Nonunion and Bone Defect Treatment)',
  tagline: 'Name the type first: alive with callus means fix the stability; dead with no callus means graft; infected means treat the infection first.',
  stats: [
    ['4.9%', 'Overall nonunion rate in a large database study', 'info', 'Rockwood ch. 30, introduction.'],
    ['6 to 8 months', 'Common time rule for nonunion (arbitrary); 3 months for delayed union', 'info', 'Rockwood ch. 30, introduction.'],
    ['8 weeks', 'Rigid stabilisation of a hypertrophic nonunion usually mineralises it by about 8 weeks', 'op', 'Rockwood ch. 30, hypertrophic nonunion.'],
    ['6 weeks', 'Typical course of organism-specific IV antibiotics in a septic nonunion', 'info', 'Rockwood ch. 30, treatment principles.']
  ],
  look: [
    ['Hypertrophic: abundant callus with a dark cleft. Atrophic: no bone reaction. Oligotrophic: little callus, viable. Pseudoarthrosis: a synovial cleft.', 'Rockwood ch. 30, classification.'],
    ['Implant breakage or loosening comes late and warns that progress stopped long before.', 'Rockwood ch. 30, introduction.'],
    'Smoking, diabetes, NSAIDs, vitamin D, open fracture, infection?'
  ],
  act: [
    ['Classify: hypertrophic, oligotrophic, atrophic or pseudoarthrosis, septic or aseptic, and any deformity.', 'Rockwood ch. 30, general principles.'],
    ['Hypertrophic: more stability (plate, snug nail). No graft or debridement needed.', 'Rockwood ch. 30, hypertrophic nonunion.'],
    ['Atrophic or pseudoarthrosis: debride to bleeding bone, graft, stabilise. Infection: remove implants, debride, treat first.', 'Rockwood ch. 30, treatment principles.']
  ],
  flags: [
    ['If infection is found before treatment, treat the infection first; usually serial, not parallel.', 'Rockwood ch. 30, treatment principles.'],
    ['Locking nails and plates can give almost no symptoms with full weight-bearing in the absence of union.', 'Rockwood ch. 30, introduction.']
  ],
  numbers: ['Delayed union 3 months, nonunion 6 to 8 months (arbitrary)', 'Hypertrophic: 8 weeks after rigid fix', 'Masquelet: membrane 4 to 6 weeks'],
  key: [
    ['Hypertrophic nonunion is biologically alive and mechanically unstable: fix the mechanics.', 'Rockwood ch. 30, hypertrophic nonunion.'],
    ['Atrophic nonunion is biologically poor: debride the dead bone ends and give a graft with osteogenic or osteoinductive power.', 'Rockwood ch. 30, atrophic nonunion.'],
    ['Oligotrophic nonunion is in between: improve both the mechanics and the biology.', 'Rockwood ch. 30, oligotrophic nonunion.']
  ],
  glance: [
    cards('Nonunion types', ['Hypertrophic', 'Callus, unstable', 'Add stability; no graft needed', 'info'], ['Atrophic', 'No callus, poor blood supply', 'Debride, graft, stabilise', 'warn'], ['Oligotrophic', 'Viable, little callus', 'Compression plus graft', 'info'], ['Septic', 'Infected', 'Remove implants, debride, treat first', 'warn']),
    sequence('Nonunion work-up', 'Classify', 'Look for infection', 'Fix host factors', 'Choose type-based treatment', 'Follow to union'),
    dodont(['Classify before choosing', 'Fix smoking, diabetes and vitamin D', 'Treat infection first'], ['Graft a stable hypertrophic nonunion', 'Exchange-nail a malaligned bone without correcting it', 'Rely on hardware failure to make the diagnosis'])
  ],
  mistakes: [
    ['Bone grafting a hypertrophic nonunion with no added stability', 'It already has biology; it lacks stability.', 'Plate or snug nail (Rockwood ch. 30).'],
    ['Exchange nailing a malaligned bone', 'The new nail follows the old path and the deformity stays.', 'Correct with a plate or blocking screws (Rockwood ch. 30, Fig. 30-20).'],
    ['Fixing the nonunion before the infection', 'Infection makes even simple nonunions fail.', 'Remove implants, debride, stabilise by ex-fix, treat the infection (Rockwood ch. 30).']
  ],
  from: 'Rockwood and Green 10e ch. 30.',
  refs: ['rg10-ch30'],
  verify: ['ATLS is not among our sources.', 'Rockwood ch. 30 only. Other chapters (ch. 31 malunion, ch. 29 infection) and McRae were not read for this page.', 'Rockwood says that definitions of nonunion vary and the 3 and 6 to 8 month limits are arbitrary. It gives no single universal time.', 'The chapter has separate sections on bone stimulators, PTH, shockwave and recombinant proteins that are not summarised here.'],
  parts: [
    { id: 'define', title: 'What counts as nonunion', refs: ['rg10-ch30'], blocks: [
      facts(
        ['Time rule: commonly 6 to 8 months for nonunion and 3 months for delayed union, but arbitrary. Physiological rule: failure to heal in the expected time with a prediction that it will not heal without new intervention.', 'Rockwood ch. 30, introduction.'],
        ['Delayed union can still heal without more treatment; nonunion cannot. Expected time depends on bone, pattern, energy, soft tissue and the host.', 'Rockwood ch. 30, introduction.'],
        ['Risk factors: age, gender, renal disease, osteoporosis, nutrition, obesity, diabetes, smoking, high-energy fracture, open fracture, vitamin D deficiency, steroids, chemotherapy, NSAIDs, opioids and anticoagulants.', 'Rockwood ch. 30, risk factors.'],
        ['Treatment factors: poorly fitting nail, unstable cast, a fixation gap that stops primary healing, and soft tissue stripping.', 'Rockwood ch. 30, treatment factors.']
      )
    ] },
    { id: 'types', title: 'The four types', refs: ['rg10-ch30'], blocks: [
      quickFig('tr-nu-types', 'Three humeral nonunions: hypertrophic (A), oligotrophic (B), atrophic (C); D to F show healing after plating, with graft for the atrophic one.', F('30-2')),
      quickFig('tr-nu-hyper', 'Hypertrophic tibial nonunion after nailing, healed with plate and screws, no graft.', F('30-5')),
      quickFig('tr-nu-oligo', 'Oligotrophic femoral nonunion after nailing: exchange nailing healed it.', F('30-6')),
      quickFig('tr-nu-pseudo', 'Pseudoarthrosis two years after fracture, repaired with plate and iliac graft.', F('30-7')),
      table('Types of nonunion', ['Type', 'Biology', 'X-ray', 'Treat'], [
        ['Hypertrophic', 'Viable, hypervascular, unstable', 'Abundant callus with a dark cleft', 'Stability; no resection or graft needed; mineralises in about 8 weeks'],
        ['Atrophic', 'Avascular, poor biology', 'No bone reaction', 'Debride bone ends to bleeding bone; graft; stabilise'],
        ['Oligotrophic', 'Viable, poor contact', 'Little callus; bone scan hot (atrophic is cold)', 'Compression and/or graft'],
        ['Pseudoarthrosis', 'Hypertrophic with synovial pseudocapsule from chronic motion', 'Cold cleft on bone scan', 'Debride, open the canal, compression, graft the gap'],
        ['Septic', 'Infection present (any of the above)', 'May show sequestrum', 'Treat infection first']
      ], T('text on classification of nonunion'))
    ] },
    { id: 'treat', title: 'Which one, and when: the treatment', refs: ['rg10-ch30'], blocks: [
      ifthen('Which treatment?', [
        ['Hypertrophic, aseptic', 'Rigid plate or snug nail; no debridement or graft needed', 'Rockwood ch. 30, hypertrophic nonunion.'],
        ['Atrophic with healthy bone margins that key together, no defect', 'Compression plating after debridement; graft usually, but not always', 'Rockwood ch. 30, treatment principles (Fig. 30-14).'],
        ['Atrophic with a defect or poor bone', 'Debride to bleeding bone and add autogenous graft', 'Rockwood ch. 30, atrophic nonunion.'],
        ['Diaphyseal nonunion with a nail already in, aligned, no defect', 'Exchange nailing with a larger reamed nail (1 mm overreaming enough in new evidence; older advice at least 2 mm)', 'Rockwood ch. 30, nailing.'],
        ['Small gap, nail with dynamic slot', 'Dynamization: remove locking screws at one end to allow shortening', 'Rockwood ch. 30, dynamization.'],
        ['Exchange nailing with angular deformity', 'Add plate or blocking screws to correct the alignment', 'Rockwood ch. 30, Fig. 30-20.'],
        ['Segmental loss (4 to 25 cm in the original report)', 'Masquelet (cement spacer, then graft at 4 to 6 weeks) or shortening and lengthening; internal fixation with nail or locked plate', 'Rockwood ch. 30, Masquelet.'],
        ['Infected, deformity, bone loss', 'Remove implants, serial debridement, ex-fix; ring fixator and bone transport; 6 weeks of antibiotics; then definitive fixation', 'Rockwood ch. 30, septic nonunions.']
      ]),
      quickFig('tr-nu-exchange', 'Exchange nailing of a malaligned tibial nonunion: A, undersized nail in slight valgus; B, exchange nailing without addressing the malalignment gives the same valgus; C, persistent nonunion with fractured interlocking screws.', F('30-20')),
      quickFig('tr-nu-iliz', 'Malaligned tibial nonunion treated with a Taylor Spatial Frame, then nailed after correction.', F('30-21')),
      facts(
        ['Atrophic nonunion treated with plates needs little resection; a septic nonunion treated with bone transport may need a large resection.', 'Rockwood ch. 30, atrophic nonunion.'],
        ['Gaps: Rockwood describes many adjuncts (BMP, ultrasound, shockwave, PTH, vascularised grafts) that are not shown in detail here, and gives no single threshold for choosing between a plate and an exchange nail beyond the criteria above.', 'Stated in verify.']
      ),
      link('/topic/trauma-fixation-nails-guide', 'Nails, fixators and wires'),
      link('/topic/trauma-fixation-plates-guide', 'Plates')
    ] }
  ]
});

export const traumaInfection = pack({
  id: 'trauma-fracture-infection-guide', title: 'Fracture-Related Infection and Osteomyelitis', place: 'traumaInfection', updated: '2026-12-24',
  summary: 'Infection after fracture: FRI diagnostic criteria, Cierny-Mader staging, organisms, imaging, antibiotic course and route, surgical options (debridement, implant removal, local antibiotic carriers, defects, amputation)',
  aliases: ['fracture related infection', 'FRI', 'osteomyelitis', 'chronic osteomyelitis', 'post-traumatic osteomyelitis', 'Cierny Mader', 'sequestrum', 'biofilm', 'implant infection', 'antibiotic beads', 'antibiotic cement', 'sinus', 'infected nonunion', 'Staphylococcus aureus', 'biodegradable antibiotic carrier'],
  badges: ['Rockwood ch. 29'],
  basis: 'Rockwood and Green 10e ch. 29 (Osteomyelitis and other orthopaedic infections): definitions, Cierny-Mader, pathogens, imaging, treatment',
  tagline: 'A sinus or pus on the implant proves infection. Antibiotics alone do not cure it: debride, remove or exchange the implant, then 4 to 6 weeks of targeted antibiotics.',
  stats: [
    ['35 to 50%', 'Of post-traumatic osteomyelitis is Staphylococcus aureus', 'info', 'Rockwood ch. 29, Table 29-4.'],
    ['4 to 6 weeks', 'Antibiotic course most authors use after debridement (no strong evidence)', 'info', 'Rockwood ch. 29, antibiotic treatment.'],
    ['1 year', 'Follow-up before claiming remission; cure cannot be safely declared', 'warn', 'Rockwood ch. 29, definitions.'],
    ['6 weeks', 'Oral antibiotics non-inferior to IV in the OVIVA trial', 'op', 'Rockwood ch. 29, route.']
  ],
  look: [
    ['Fistula, sinus or wound breakdown reaching bone or implant, or pus at surgery: infection confirmed.', 'Rockwood ch. 29, Table 29-2.'],
    ['Suggestive: new wound drainage, joint effusion, raised ESR, WBC or CRP, radiological signs, local or systemic signs.', 'Rockwood ch. 29, Table 29-2.'],
    'X-ray: periosteal reaction, osteolysis, sequestrum, implant loosening'
  ],
  act: [
    ['Take at least two deep tissue or implant samples at surgery, plus histology', 'Rockwood ch. 29, Table 29-2 and antibiotic section.'],
    ['Debride radically, treat dead space and the implant, and fix the bone in a way that fits infection control.', 'Rockwood ch. 29, surgical treatment.'],
    ['Choose antibiotics with a microbiologist; 4 to 6 weeks; oral is as good as IV after the early period.', 'Rockwood ch. 29, antibiotic treatment.']
  ],
  flags: [
    ['Antibiotics cannot replace surgical debridement.', 'Rockwood ch. 29, antibiotic treatment.'],
    ['Relapse is common; a long follow-up is needed.', 'Rockwood ch. 29, definitions.']
  ],
  numbers: ['Staph aureus 35 to 50%', '4 to 6 weeks of antibiotics', '1 year follow-up for remission'],
  key: [
    ['Confirmatory criteria: sinus, wound breakdown to bone or implant, pus, two matching deep cultures, or organisms on histology.', 'Rockwood ch. 29, Table 29-2.'],
    ['Cierny-Mader: type I medullary, II superficial, III localised, IV diffuse; host A good, B compromised, C poor.', 'Rockwood ch. 29, Table 29-3.'],
    ['Acute: inflammatory changes about 2 weeks; chronic: sequestra and bone destruction about 6 weeks or more.', 'Rockwood ch. 29, classification.']
  ],
  glance: [
    cards('Cierny-Mader anatomic type', ['I Medullary', 'Medullary osteomyelitis', 'See Fig. 29-3A', 'info'], ['II Superficial', 'Superficial osteomyelitis', 'See Fig. 29-3B', 'info'], ['III Localised', 'Localised osteomyelitis', 'See Fig. 29-3C', 'warn'], ['IV Diffuse', 'Diffuse osteomyelitis', 'See Fig. 29-3D', 'warn']),
    sequence('Infected fracture', 'Confirm with criteria', 'Samples at surgery', 'Debride and manage implant', 'Cover dead space', 'Targeted antibiotics', 'Follow 1 year'),
    dodont(['Take deep specimens, not swabs', 'Debride radically', 'Treat the host factors'], ['Treat with antibiotics alone', 'Call it cured early', 'Leave a carrier in place that is not meant to stay'])
  ],
  mistakes: [
    ['Relying on a superficial swab', 'It grows skin organisms and misses the deep pathogen.', 'Two or more deep samples (Rockwood ch. 29, Table 29-2).'],
    ['Treating with antibiotics alone', 'Debridement is the most effective way of lowering the pathogen load.', 'Debride then antibiotics (Rockwood ch. 29).'],
    ['Stopping follow-up at healing', 'Relapse is common even after years.', 'Follow for at least 1 year before calling remission (Rockwood ch. 29).']
  ],
  from: 'Rockwood and Green 10e ch. 29.',
  refs: ['rg10-ch29'],
  verify: ['ATLS is not among our sources.', 'Rockwood ch. 29 only. Rockwood ch. 30 gives infected nonunion steps (see the nonunion page). Early versus late implant retention rules are not given in the parts read.', 'Antibiotic names and doses are not given here: Rockwood says to use local guidelines and a microbiologist.', 'The imaging table (Table 29-5) was not reproduced; only the plain film signs are shown.'],
  parts: [
    { id: 'diagnose', title: 'Diagnosis', refs: ['rg10-ch29'], blocks: [
      quickFig('tr-fri-map', 'Where orthopaedic infections occur: fracture-related, open fracture, periprosthetic, septic arthritis, metaphyseal, vertebral.', I('29-2')),
      quickFig('tr-fri-xray', 'Ankle 5 months after distal tibia plating: periosteal reaction and osteolysis around the implant.', I('29-4')),
      table('Fracture-related infection criteria', ['Group', 'Findings'], [
        ['Confirmatory: clinical', 'Fistula, sinus or wound breakdown communicating with bone or implant; purulent drainage or pus at surgery'],
        ['Confirmatory: operative', 'Two separate deep tissue or implant specimens with indistinguishable pathogens; or organisms on histology'],
        ['Suggestive: clinical and imaging', 'Local and systemic signs; radiological signs; new joint effusion; raised ESR, WBC or CRP; new or increasing wound drainage'],
        ['Suggestive: operative', 'One deep specimen with a pathogenic organism']
      ], TI('Table 29-2')),
      facts(
        ['Plain films may be normal in the early weeks. Periosteal reaction, lucent lesions, sequestrum and implant loosening are late signs. CT shows sequestra and cortical detail.', 'Rockwood ch. 29, imaging.']
      )
    ] },
    { id: 'classify', title: 'Staging and organisms', refs: ['rg10-ch29'], blocks: [
      quickFig('tr-fri-cm', 'Cierny-Mader stages: A medullary, B superficial, C localised, D diffuse.', I('29-3')),
      table('Cierny-Mader', ['Anatomic type', 'Meaning', 'Host class', 'Meaning'], [
        ['I', 'Medullary', 'A', 'Good immune system and delivery'],
        ['II', 'Superficial', 'B', 'Compromised locally or systemically'],
        ['III', 'Localised', 'C', 'Treatment worse than disease, minimal disability, or not a surgical candidate'],
        ['IV', 'Diffuse', '', '']
      ], TI('Table 29-3')),
      table('Common organisms after trauma', ['Organism', 'Share'], [
        ['Staphylococcus aureus', '35 to 50%'], ['Coagulase-negative staphylococci', '9 to 25%'], ['Enterococcus faecalis', '5 to 8%'], ['Escherichia coli', '12 to 15%'], ['Enterobacter cloacae', '11 to 12%'], ['Acinetobacter', '6 to 20%'], ['Klebsiella pneumoniae', '4 to 12%'], ['Pseudomonas aeruginosa', '4%']
      ], TI('Table 29-4 (post-traumatic osteomyelitis)')),
      facts(
        ['Systemic factors in class B: malnutrition, renal or hepatic failure, diabetes, hypoxia, immune disease, extremes of age, immunosuppression, tobacco, alcohol, malignancy. Local factors: lymphoedema, venous stasis, major vessel compromise, scarring, radiation fibrosis, small-vessel disease, neuropathy.', 'Rockwood ch. 29, Table 29-3.'],
        ['Biofilm on implants and dead bone protects bacteria from antibiotics and immune cells.', 'Rockwood ch. 29, pathogenesis.']
      )
    ] },
    { id: 'treat', title: 'Which one, and when: treatment', refs: ['rg10-ch29'], blocks: [
      table('Surgical techniques (Table 29-7)', ['Technique', 'Advantage', 'Disadvantage', 'When'], [
        ['Radical debridement', 'Cuts bacterial load; low recurrence', 'High morbidity; dead space', 'All patients unless contraindicated'],
        ['Reaming of the canal (conventional or RIA)', 'Cleans the canal; RIA has lower morbidity', 'Bleeding, fracture, spread of infected material (RIA costs more)', 'Medullary involvement'],
        ['Closed suction irrigation', 'One stage, high local antibiotic level', 'Blocks easily, high upkeep', 'Medullary involvement'],
        ['Non-biodegradable carriers (cement spacer, beads, cement nail)', 'High local levels, low systemic levels', 'Must be removed; poor release kinetics', 'Dead space'],
        ['Biodegradable carriers', 'Fill the dead space, no second removal', 'Costly; calcium sulfate can cause drainage and seroma', 'Dead space'],
        ['Amputation', 'One stage; no recurrence', 'Stump complications, function', 'Marjolin ulcer, multiple failures, patient choice']
      ], TI('Table 29-7 (excerpt)')),
      facts(
        ['Antibiotics: choose by local guidelines and microbiologist. Most authors give 4 to 6 weeks; the rationale (bone revascularises over 3 to 4 weeks) has no strong evidence, and longer courses did not lower recurrence but raised cost, adverse events and resistance.', 'Rockwood ch. 29, antibiotic treatment.'],
        ['Oral antibiotics for the first 6 weeks were non-inferior to IV in a randomised trial; IV has more predictable levels.', 'Rockwood ch. 29, route of administration.'],
        ['Critical bone defects after radical debridement: see the nonunion page (Masquelet, bone transport, shortening).', 'Rockwood ch. 29 and ch. 30.']
      ),
      link('/topic/trauma-nonunion-guide', 'Nonunion and infected nonunion'),
      link('/topic/trauma-debridement-irrigation-guide', 'Debridement and wound wash'),
      link('/topic/trauma-open-fracture-guide', 'Open fracture')
    ] }
  ]
});
