import { RG10_FIG } from '../courtesy';
import { cards, dodont, facts, ifthen, link, pack, quickFig, sequence, table } from './kit';

const F = (n: string) => RG10_FIG(30, 'Ricci WM, Ollivere BJ', n);
const M = (n: string) => RG10_FIG(31, 'Brinker MR, O’Connor DP, Warner SJ', n);
const TM = (what: string) => `Courtesy: Tornetta P III, Ricci WM, Ostrum RF, McKee MD, Ollivere BJ, de Ridder VA (eds). Rockwood and Green’s Fractures in Adults, 10th ed. (Wolters Kluwer, 2025), chapter 31 (Brinker MR, O’Connor DP, Warner SJ), ${what}.`;
const C = (n: string) => RG10_FIG(27, 'Frölke JP, Boersma E', n);
const TC = (what: string) => `Courtesy: Tornetta P III, Ricci WM, Ostrum RF, McKee MD, Ollivere BJ, de Ridder VA (eds). Rockwood and Green’s Fractures in Adults, 10th ed. (Wolters Kluwer, 2025), chapter 27 (Frölke JP, Boersma E), ${what}.`;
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

export const traumaMalunion = pack({
  id: 'trauma-malunion-guide', title: 'Malunion: Assess and Correct', place: 'traumaMalunion', updated: '2026-12-24',
  summary: 'Malunion: clinical and radiographic assessment (alignment, MAD, joint orientation, CORA), the four deformity types, osteotomy choice (opening, neutral, closing, dome, clamshell), acute versus gradual correction, fixation by site',
  aliases: ['malunion', 'malunited fracture', 'deformity correction', 'CORA', 'center of rotation of angulation', 'mechanical axis deviation', 'MAD', 'osteotomy', 'opening wedge', 'closing wedge', 'dome osteotomy', 'clamshell osteotomy', 'rotational malunion', 'limb length discrepancy', 'Ilizarov', 'Taylor spatial frame', 'joint line congruence angle', 'malalignment'],
  badges: ['Rockwood ch. 31'],
  basis: 'Rockwood and Green 10e ch. 31 (Principles of malunion treatment): evaluation, deformity types, osteotomy principles, treatment by type and site',
  tagline: 'Describe every malunion in four terms: length, angulation, rotation, translation. Find the CORA, then choose the osteotomy and fixation that fit the site.',
  stats: [
    ['1 to 15 mm', 'Normal medial position of the limb mechanical axis from the knee centre', 'info', 'Rockwood ch. 31, limb alignment.'],
    ['0 to 2 deg', 'Normal medial joint line congruence angle at the knee', 'info', 'Rockwood ch. 31, joint orientation.'],
    ['4 cm', 'Lower limb shortening above which restoring length usually helps', 'warn', 'Rockwood ch. 31, treatment of length.'],
    ['1 mm/day', 'Usual gradual distraction rate (0.25 mm four times a day)', 'op', 'Rockwood ch. 31, gradual correction.']
  ],
  look: [
    ['Limb alignment, rotation (foot axis), shortening and the joints above and below.', 'Rockwood ch. 31, clinical evaluation.'],
    ['Stress the site: pain means look for a nonunion, not a malunion.', 'Rockwood ch. 31, clinical evaluation.'],
    'Fixed compensatory deformity of the next joint'
  ],
  act: [
    ['Get AP and lateral films with both joints; for the leg add bilateral weight-bearing 51-inch AP films.', 'Rockwood ch. 31, radiographic evaluation.'],
    ['Draw the axes, find the CORA, and name length, angulation, rotation and translation.', 'Rockwood ch. 31, treatment.'],
    ['Pick osteotomy and fixation by site; correct gradually if nerves or vessels lie on the concave side.', 'Rockwood ch. 31, treatment.']
  ],
  flags: [
    ['Straightening the bone but not a fixed compensatory joint leaves a disabled limb.', 'Rockwood ch. 31, clinical evaluation.'],
    ['Osteotomy away from the CORA adds translation.', 'Rockwood ch. 31, osteotomies.']
  ],
  numbers: ['MAD 1 to 15 mm medial', 'JLCA 0 to 2 deg medial', 'Shorter than 4 cm: lift; longer: restore'],
  key: [
    ['A solid malunion is painless on manual stress; pain suggests an ununited fracture.', 'Rockwood ch. 31, clinical evaluation.'],
    ['CORA is where the proximal and distal axes cross; use anatomic axes in the shaft and mechanical axes near a joint.', 'Rockwood ch. 31, CORA and Table 31-2.'],
    ['If the CORA sits at different levels on AP and lateral films, translation is present as well.', 'Rockwood ch. 31, deformity types.']
  ],
  glance: [
    cards('Four deformity types', ['Length', 'Short or overlong', 'Joint centre to joint centre vs other side', 'info'], ['Angulation', 'Size and apex direction', 'AP and lateral, CORA', 'info'], ['Rotation', 'Distal vs proximal segment', 'Clinic exam or CT', 'warn'], ['Translation', 'Shift of distal segment', 'Horizontal distance of axes', 'warn']),
    sequence('Malunion work-up', 'History and old films', 'Stress the site', 'Long films', 'Axes and CORA', 'Name the four types', 'Plan osteotomy and fixation'),
    dodont(['Check the joints above and below', 'Use the other limb as the template', 'Plan for soft tissues and nerves'], ['Treat a painful site as a malunion', 'Cut away from the CORA without planning for translation', 'Ignore a fixed compensatory joint'])
  ],
  mistakes: [
    ['Missing a fixed compensatory deformity', 'The bone looks straight but the joint stays maloriented.', 'Test whether the joint can be placed parallel to the deformity (Rockwood ch. 31, Fig. 31-1).'],
    ['Calling a painful deformed fracture a malunion', 'Pain on stressing the site points to an ununited fracture.', 'Stress the site and look for nonunion (Rockwood ch. 31, clinical evaluation).'],
    ['Osteotomy at the wrong level', 'Cutting away from the CORA gives translation as well as angulation.', 'Plan CORA, correction axis and cut together (Rockwood ch. 31, Fig. 31-17).']
  ],
  from: 'Rockwood and Green 10e ch. 31.',
  refs: ['rg10-ch31'],
  verify: ['ATLS is not among our sources.', 'Rockwood ch. 31 only. Acceptable alignment limits for each fracture are not given in the parts read; see the individual fracture pages.', 'Normal joint orientation values (Table 31-1) did not extract cleanly and are not reproduced.', 'Evaluation of oblique-plane deformity by the trigonometric or graphic method is mentioned, not worked through.', 'Rockwood ch. 31 text on Ilizarov methods and on upper-limb malunions was not read in full.'],
  parts: [
    { id: 'assess', title: 'Assess the deformity', refs: ['rg10-ch31'], blocks: [
      quickFig('tr-mu-compens', 'A tibial deformity can produce a compensatory subtalar deformity. A: the foot cannot be placed parallel to the deformity, so the joint deformity is fixed. B: it can, so it is flexible.', M('31-1')),
      quickFig('tr-mu-mad', 'Mechanical axis of the whole limb: A normal, B medial mechanical axis deviation.', M('31-3')),
      facts(
        ['History: date and mechanism, every operation, past wounds and infection, cultures, pain and function.', 'Rockwood ch. 31, clinical evaluation.'],
        ['Mechanical axis deviation (MAD) is the distance from the knee centre to the line from hip centre to ankle centre. Normal is 1 to 15 mm medial; more than 15 mm medial is varus; any lateral deviation is valgus.', 'Rockwood ch. 31, limb alignment.'],
        ['Joint line congruence angle: 0 to 2 degrees medial is normal; any lateral angle is valgus malorientation; 3 degrees medial or more is varus.', 'Rockwood ch. 31, joint orientation.'],
        ['Use manual or digital measurement: accuracy is equivalent.', 'Rockwood ch. 31, radiographic evaluation.']
      ),
      table('Measuring each deformity', ['Type', 'How it is measured'], [
        ['Length', 'Joint centre to joint centre in cm, compared with the other limb, with a marker to correct magnification'],
        ['Angulation', 'Magnitude and direction of the apex; CORA for the level; AP and lateral both bent at one level means an oblique plane'],
        ['Rotation', 'Foot axis against femoral or tibial axis in the clinic; axial CT is more precise'],
        ['Translation', 'Horizontal distance between the proximal and distal anatomic axes at the proximal end of the distal segment']
      ], TM('deformity types, text')),
      quickFig('tr-mu-cora', 'CORA and bisector. A: uniapical deformity. B: multiapical deformity, where the apparent CORA lies outside the bone and there are two true CORAs.', M('31-8'))
    ] },
    { id: 'osteotomy', title: 'Choose the osteotomy', refs: ['rg10-ch31'], blocks: [
      quickFig('tr-mu-result', 'Three outcomes of an osteotomy: A CORA, correction axis and cut together give pure angulation; B cut off the CORA gives angulation plus translation; C correction axis away from the CORA leaves a translational deformity.', M('31-17')),
      quickFig('tr-mu-wedge', 'Wedge osteotomies at the CORA: A opening, B neutral, C closing.', M('31-18')),
      table('Wedge osteotomy', ['Type', 'CORA and correction axis lie on', 'Effect on length'], [
        ['Opening', 'Convex cortex', 'Longer'], ['Neutral', 'Middle of the bone', 'No change'], ['Closing', 'Concave cortex', 'Shorter']
      ], TM('osteotomies, text')),
      quickFig('tr-mu-dome', 'Dome osteotomies: A opening, B neutral, C closing. Translation always occurs, and a closing dome can leave bone overhang that needs resection.', M('31-20')),
      quickFig('tr-mu-clam', 'Clamshell osteotomy with an intramedullary nail for a diaphyseal tibial malunion with combined deformity.', M('31-21'))
    ] },
    { id: 'choose', title: 'Which one, and when: correction and fixation', refs: ['rg10-ch31'], blocks: [
      ifthen('Which correction?', [
        ['Shaft, acute correction possible', 'Intramedullary nail when practical; plate and screws are the other option', 'Rockwood ch. 31, Table 31-2.'],
        ['Shaft, gradual or complex deformity, or shortening', 'Ilizarov or Taylor Spatial Frame; a lengthening nail for shortening', 'Rockwood ch. 31, Table 31-2.'],
        ['Near the joint, acute correction', 'Plate and screws; external fixation for a small distal fragment', 'Rockwood ch. 31, Table 31-2.'],
        ['Nerves or vessels on the concave side, or tenuous soft tissue', 'Gradual correction with external fixation', 'Rockwood ch. 31, treatment.'],
        ['Shortening up to 2 cm in the leg', 'Shoe lift; 2 to 4 cm lifts are poorly tolerated', 'Rockwood ch. 31, treatment of length.'],
        ['Shortening over 4 cm in the leg, or over 3 to 4 cm in the arm', 'Restore length (acute with graft, or gradual); this improves function', 'Rockwood ch. 31, treatment of length.'],
        ['Pain on stressing the site', 'Treat as nonunion (see the nonunion page)', 'Rockwood ch. 31, clinical evaluation.']
      ]),
      table('Diaphysis versus metaphysis or epiphysis', ['', 'Diaphysis', 'Metaphysis or epiphysis'], [
        ['CORA method', 'Anatomic axes', 'Mechanical axes'], ['Osteotomy', 'Wedge', 'Dome'], ['Characterise', 'Straightforward; MAD', 'Difficult; may include joint malreduction and compensatory deformity'], ['Acute fixation', 'IM nail, or plate', 'Plates and screws, or ex-fix for small fragments'], ['Gradual or complex', 'Ilizarov or TSF; lengthening nail for shortening', 'Ilizarov or TSF']
      ], TM('Table 31-2')),
      quickFig('tr-mu-nail', 'Femoral shaft malunion after traction treatment (A, B) corrected by closed antegrade nailing (C, D).', M('31-26')),
      facts(
        ['Acute lengthening needs a bone graft in the gap; acute shortening of paired bones needs a partial excision of the intact bone, for example the fibula.', 'Rockwood ch. 31, treatment of length.'],
        ['Gradual distraction: corticotomy, then 1 mm a day as 0.25 mm four times daily.', 'Rockwood ch. 31, treatment of length.']
      ),
      link('/topic/trauma-nonunion-guide', 'Nonunion'),
      link('/topic/trauma-fracture-infection-guide', 'Fracture infection'),
      link('/topic/trauma-tibial-shaft-guide', 'Tibial shaft')
    ] }
  ]
});

export const traumaCrps = pack({
  id: 'trauma-crps-guide', title: 'Complex Regional Pain Syndrome After Fracture', place: 'traumaCrps', updated: '2026-12-24',
  summary: 'CRPS after fracture or surgery: Budapest criteria, what else to exclude, role of disuse and immobilisation, prevention by early movement, active treatment (pain exposure therapy, graded motor imaging, mirror, desensitisation), why amputation is rarely right',
  aliases: ['CRPS', 'complex regional pain syndrome', 'reflex sympathetic dystrophy', 'RSD', 'Sudeck atrophy', 'algodystrophy', 'causalgia', 'shoulder hand syndrome', 'Budapest criteria', 'allodynia', 'hyperalgesia', 'pain out of proportion', 'mirror therapy', 'graded motor imagery', 'pain exposure physical therapy', 'PEPT', 'kinesiophobia', 'disuse', 'stiff painful swollen hand after cast'],
  badges: ['Rockwood ch. 27'],
  basis: 'Rockwood and Green 10e ch. 27 (Complex regional pain syndrome): definition, Budapest criteria, differential diagnosis, management',
  tagline: 'Pain out of proportion plus swelling, colour or temperature change and stiffness. First exclude hardware, malunion, nonunion and infection; then treat with education and early active movement.',
  stats: [
    ['0.36%', 'CRPS after wrist fracture in one Dutch multicentre study', 'info', 'Rockwood ch. 27, incidence.'],
    ['0.85 / 0.69', 'Sensitivity and specificity of the Budapest clinical rule', 'info', 'Rockwood ch. 27, Table 27-3.'],
    ['4 weeks', 'Forearm immobilisation in healthy volunteers produced CRPS-like features except pain', 'warn', 'Rockwood ch. 27, pathophysiology.'],
    ['3 months', 'A treated case improved within this time with pain exposure therapy', 'info', 'Rockwood ch. 27, case examples.']
  ],
  look: [
    ['Pain beyond what the injury explains, with swelling, colour or temperature change, sweating or stiffness.', 'Rockwood ch. 27, Table 27-3.'],
    ['Temperature difference between limbs of more than 1 degree.', 'Rockwood ch. 27, Table 27-3.'],
    'Limb held still, avoided or neglected by the patient'
  ],
  act: [
    ['Rule out mechanical, fracture and infection causes first; scans only exclude other causes.', 'Rockwood ch. 27, differential and diagnostic tools.'],
    ['Apply the Budapest criteria; it is a clinical diagnosis.', 'Rockwood ch. 27, Table 27-3.'],
    ['Explain, set expectations for the year, and start an active home exercise programme at once.', 'Rockwood ch. 27, management.']
  ],
  flags: [
    ['Overlong screw or pin, malunion, nonunion or infection can mimic it.', 'Rockwood ch. 27, differential diagnosis.'],
    ['Amputation rarely helps; CRPS often recurs in the stump.', 'Rockwood ch. 27, management.']
  ],
  numbers: ['Temperature difference over 1 degree', 'Symptoms in 3 of 4 groups', 'Signs in 2 of 4 groups'],
  key: [
    ['CRPS is a clinical diagnosis by exclusion; no single test confirms it.', 'Rockwood ch. 27, clinical diagnosis.'],
    ['Disuse and kinesiophobia are central; early mobilisation is the key to prevention and treatment.', 'Rockwood ch. 27, pathophysiology.'],
    ['Radiographs, bone scan, CT and MRI are useful only to exclude other causes of pain.', 'Rockwood ch. 27, diagnostic tools.']
  ],
  glance: [
    cards('Budapest groups', ['Sensory', 'Allodynia, hyperalgesia', 'Light touch, pinprick', 'info'], ['Vasomotor', 'Temperature or colour change', '1 degree difference', 'info'], ['Sudomotor and oedema', 'Swelling, sweating change', 'Often obvious', 'warn'], ['Motor and trophic', 'Less movement, weakness, tremor, hair, nail, skin', 'Joint range', 'warn']),
    sequence('CRPS approach', 'Exclude mechanical and fracture causes', 'Budapest criteria', 'Explain and set expectations', 'Active home exercise', 'Desensitise, mirror, graded exposure', 'Refer if no progress'),
    dodont(['Mobilise early after fracture', 'Check hardware, union and infection first', 'Explain that movement does not harm'], ['Prolong cast or sling without need', 'Treat pain-driven stiffness with more rest', 'Offer amputation outside a specialist unit'])
  ],
  mistakes: [
    ['Calling it CRPS before excluding a mechanical cause', 'Overlong screws, impinging plates or a wrongly sized implant cause the same signs.', 'Look for hardware, malunion, nonunion and infection first (Rockwood ch. 27).'],
    ['Leaving the limb immobilised for pain', 'Immobilisation and avoidance feed the syndrome.', 'Early active mobilisation and exposure (Rockwood ch. 27).'],
    ['Offering amputation for refractory pain', 'Pain relief is unpredictable and CRPS often returns in the stump.', 'Only in a specialist multidisciplinary unit (Rockwood ch. 27).']
  ],
  from: 'Rockwood and Green 10e ch. 27.',
  refs: ['rg10-ch27'],
  verify: ['ATLS is not among our sources.', 'Rockwood ch. 27 only; its view that CRPS is largely a disuse-related functional disorder is stated as the recent trend, not a settled consensus.', 'No drug dosing is given: the chapter says drug treatment of chronic CRPS had limited effect, and vitamin C appears only in a case report, so we make no vitamin C recommendation.', 'The Budapest criteria are reproduced from Table 27-3 as printed (clinical rule).', 'The Pain Catastrophizing Scale short form is named in the chapter; it is not reproduced.'],
  parts: [
    { id: 'diagnose', title: 'Diagnose', refs: ['rg10-ch27'], blocks: [
      quickFig('tr-crps-case1', 'CRPS of the right leg: A oedema, erythema and joint stiffness; B after treatment.', C('27-1')),
      quickFig('tr-crps-case2', 'Severe CRPS of the left leg: A oedema, ulcer, erythema and stiff joints; B six months after below-knee amputation, with no sign of recurrence.', C('27-2')),
      table('Budapest criteria (clinical use)', ['Step', 'Requirement'], [
        ['1', 'Continuing pain disproportionate to the inciting event'],
        ['2 Symptoms', 'At least one symptom in 3 of 4 groups: sensory (hyperaesthesia, allodynia); vasomotor (temperature or colour change); sudomotor or oedema (swelling, sweating change); motor or trophic (less movement, weakness, tremor, dystonia, hair, nail or skin change)'],
        ['3 Signs', 'At least one sign at examination in 2 or more groups: sensory (pinprick hyperalgesia, allodynia); vasomotor (temperature difference over 1 degree, colour); sudomotor or oedema; motor or trophic'],
        ['4', 'No other diagnosis explains the signs and symptoms']
      ], TC('Table 27-3')),
      facts(
        ['Clinical rule: sensitivity 0.85, specificity 0.69. Research rule (symptoms in all 4 groups, signs in 2): sensitivity 0.70, specificity 0.94.', 'Rockwood ch. 27, Table 27-3.'],
        ['Check against the other limb: tenderness by squeezing digits, allodynia by light touch, hyperalgesia by pinprick, temperature with a simple thermometer, swelling by volume or circumference.', 'Rockwood ch. 27, clinical diagnosis.'],
        ['Look-alikes: overlong screws or pins, wrongly sized implants, malunion, nonunion, conscious exaggeration, psychiatric disease and chronic pain states.', 'Rockwood ch. 27, differential diagnosis.']
      )
    ] },
    { id: 'treat', title: 'Which one, and when: management', refs: ['rg10-ch27'], blocks: [
      ifthen('Which step?', [
        ['A mechanical, union or infection cause is present', 'Treat that cause first; symptoms are usually less afterwards', 'Rockwood ch. 27, differential diagnosis.'],
        ['Budapest criteria met, nothing else explains it', 'Explain the condition, set expectations for the coming year, start an active home exercise programme', 'Rockwood ch. 27, management.'],
        ['Allodynia', 'Desensitisation: repeated stroking of the area while looking at it, started early', 'Rockwood ch. 27, management.'],
        ['Early stiffness from fear of pain, not contracture', 'Same approach: guided active movement', 'Rockwood ch. 27, management.'],
        ['Early CRPS with movement difficulty', 'Mirror visual feedback improved movement, pain and vasomotor instability in a pilot study', 'Rockwood ch. 27, pathophysiology.'],
        ['Persisting disuse and fear of movement', 'Pain exposure physical therapy or graded motor imaging, which address cognitive and behavioural aspects', 'Rockwood ch. 27, management.'],
        ['Severe, refractory disease and amputation is considered', 'Only in a specialised multidisciplinary unit, with careful selection and a warning that results are worse than for other amputations', 'Rockwood ch. 27, management.']
      ]),
      facts(
        ['Prevention: avoid undue immobilisation and encourage early mobilisation after fracture or surgery.', 'Rockwood ch. 27, pathophysiology.'],
        ['Drug treatment of chronic CRPS had limited effect in guidelines; the chapter does not give a drug plan.', 'Rockwood ch. 27, introduction.']
      ),
      link('/topic/trauma-nerve-injury-guide', 'Nerve injury'),
      link('/topic/trauma-nonunion-guide', 'Nonunion'),
      link('/topic/trauma-malunion-guide', 'Malunion')
    ] }
  ]
});
