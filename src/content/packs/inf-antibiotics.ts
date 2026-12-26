import { PJI_FIG } from '../courtesy';
import { cards, dodont, facts, ifthen, link, pack, pearl, quickFig, sequence, table, warn } from './kit';

export const infAntibiotics = pack({
  id: 'inf-antibiotics-guide', title: 'Antibiotics for Bone and Joint Infection: Why Bone Is Hard, and How to Choose', place: 'infAbx', updated: '2026-12-26',
  summary: 'How an antibiotic works (MIC, time-dependent and concentration-dependent drugs), how much reaches bone, joint fluid and abscess, which classes act on biofilm, rifampin rules, and the main side effects, with no doses',
  aliases: ['antibiotics bone infection', 'antibiotic penetration bone', 'MIC', 'minimum inhibitory concentration', 'pharmacodynamics', 'pharmacokinetics', 'PK/PD', 'time above MIC', 'AUC/MIC', 'Cmax/MIC', 'bactericidal bacteriostatic', 'biofilm antibiotics', 'rifampin', 'rifampicin', 'rifampin monotherapy', 'vancomycin', 'cefazolin', 'flucloxacillin', 'cloxacillin', 'daptomycin', 'linezolid', 'clindamycin', 'cotrimoxazole', 'fluoroquinolone', 'levofloxacin', 'ciprofloxacin', 'aminoglycoside', 'gentamicin', 'tetracycline', 'minocycline', 'small colony variant', 'MRSA', 'MSSA', 'inducible clindamycin resistance', 'D test', 'antibiotic side effects', 'drug interactions rifampin', 'abscess antibiotic penetration', 'which antibiotic bone', 'bone me antibiotic kitna jata hai'],
  badges: ['PJI book ch. 9', 'Apley ch. 2'],
  basis: 'Soriano A. Antibiotics in treatment of periprosthetic joint infections (Springer & Parvizi, PJI of the Hip and Knee, 2014, ch. 9); Apley & Solomon 10e ch. 2',
  tagline: 'Pus and dead bone keep antibiotics out. A drug that works in a test tube must also reach the infected tissue, at the right level, for long enough.',
  stats: [
    ['10 to 14 days', 'An abscess builds its wall (capsule), which limits drug entry', 'info', 'Soriano ch. 9: in animal models the encapsulation phase occurs 10 to 14 days after infection.'],
    ['Never alone', 'Rifampin is never given as a single drug', 'danger', 'Soriano ch. 9: resistant mutants are selected quickly.'],
    ['100% against 53%', 'Cure with rifampin plus ciprofloxacin against ciprofloxacin alone, implant kept', 'op', 'Soriano ch. 9, citing a randomised trial in implant infection treated without removing the implant.']
  ],
  look: [
    ['Before choosing a drug, know the organism and its sensitivity, whether there is pus or dead bone, whether there is an implant, and the patient’s kidney, liver and allergy status.', 'Soriano ch. 9 and Apley ch. 2.'],
    ['Check what else the patient takes. Rifampin lowers the level of many drugs, including warfarin-type anticoagulants and anti-epileptics.', 'Soriano ch. 9, rifampin.']
  ],
  act: [
    ['Use the sensitivity result together with the site: a drug that reaches bone and joint, and the organism’s growth state (fast in acute infection, slow in biofilm).', 'Soriano ch. 9.'],
    ['Plan surgery for pus, dead bone and implants. Antibiotics alone work for early blood-borne infection without a sequestrum or abscess.', 'Soriano ch. 9: acute haematogenous osteomyelitis without sequestrum or abscess can be treated successfully with systemic antibiotics.'],
    ['Involve a microbiologist or infectious-disease physician. Doses and duration come from the local protocol or a current guideline.', 'Apley ch. 2; no doses are given on this page.']
  ],
  flags: [
    ['Vancomycin is slower than a beta-lactam. When the organism turns out to be MSSA, switch to a beta-lactam.', 'Soriano ch. 9: MSSA osteomyelitis treated with vancomycin did worse than with beta-lactams.'],
    ['Do not start clindamycin for a staphylococcus that is erythromycin-resistant but clindamycin-sensitive until inducible resistance is excluded.', 'Soriano ch. 9: inducible resistance is not seen on the standard MIC.'],
    ['Aminoglycosides do not enter abscesses or biofilm well and are toxic. Limit them to the first days of severe infection or to resistant Gram-negatives.', 'Soriano ch. 9: for no longer than 3 to 5 days.']
  ],
  numbers: ['3 patterns: Cmax/MIC, T above MIC, AUC/MIC', 'Beta-lactam in bone: 10 to 30% of serum', 'Biofilm needs over 100 times the planktonic dose'],
  key: [
    ['MIC is the lowest concentration that stops visible growth in the laboratory. It is a guide only: a test tube has few bacteria and a constant drug level, a patient has many bacteria and a falling drug level.', 'Soriano ch. 9.'],
    ['Three patterns decide how a drug should be given: peak against MIC (aminoglycosides), time above MIC (beta-lactams), and total exposure against MIC (most others, including vancomycin, fluoroquinolones, daptomycin, linezolid, clindamycin).', 'Soriano ch. 9, Fig. 9.2.'],
    ['Bone has an organic part (30 to 35%), where blood-borne infection settles and drug levels are about those of serum, and a mineral part (65 to 70%), poorly supplied with blood, where contiguous infection settles and levels are low. This is why infection beside dead bone usually needs surgery.', 'Soriano ch. 9.']
  ],
  glance: [
    cards('Three ways a drug kills', ['ArrowUp', 'High peak', 'Aminoglycosides: a high single dose works best', 'info'], ['Timer', 'Time above MIC', 'Beta-lactams: keep the level above MIC between doses', 'op'], ['Waves', 'Total exposure', 'Vancomycin, quinolones, daptomycin, linezolid, clindamycin, tetracyclines: area under the curve against MIC', 'warn']),
    sequence('Before an antibiotic is chosen', 'Organism and sensitivity', 'Site: bone, joint, abscess or implant', 'Pus, dead bone or implant to remove?', 'Biofilm drug and partner drug', 'Interactions and side effects', 'Review with microbiology'),
    dodont(['Combine rifampin with a partner drug', 'Switch vancomycin to a beta-lactam for MSSA', 'Check rifampin interactions'], ['Give rifampin alone', 'Rely on a beta-lactam for biofilm', 'Use aminoglycosides for a long course'])
  ],
  mistakes: [
    ['Giving rifampin as a single drug', 'Resistant mutants appear quickly and the drug is lost.', 'Always combine it with another active drug (Soriano ch. 9).'],
    ['Staying on vancomycin for MSSA', 'Vancomycin kills slowly and outcome is worse than with a beta-lactam.', 'Switch to a beta-lactam once MSSA is shown (Soriano ch. 9).'],
    ['Expecting antibiotics to sterilise an abscess or a dead-bone cavity', 'The capsule, low oxygen, low pH and a large load of bacteria all reduce the effect.', 'Drain, debride and then give antibiotics (Soriano ch. 9).']
  ],
  from: 'Soriano A. Antibiotics in treatment of periprosthetic joint infections. In: Springer BD, Parvizi J, eds. Periprosthetic Joint Infection of the Hip and Knee (2014), ch. 9; Apley & Solomon 10e ch. 2.',
  refs: ['pji-ch9-soriano', 'apley10-ch2'],
  verify: [
    'No doses, durations or route switches are given. Chapter 9 prints dose tables and Apley names drugs, but neither is a current guideline table, and the book dates from 2014. Use a current guideline or the hospital protocol.',
    'The source is a book about periprosthetic infection. The same principles apply to native bone and joint infection, but its success rates (for example rifampin with ciprofloxacin, 100 against 53%) come from implant infection treated without removing the implant, and should not be quoted for native bone.',
    'Apley lists fusidic acid, clindamycin and cephalosporins for chronic osteomyelitis (UK practice). The PJI chapter does not list fusidic acid. Both are shown at their sources, as classes, not as a recommendation.'
  ],
  parts: [
    { id: 'pkpd', title: 'How a drug works: MIC and three patterns', blocks: [
      quickFig('inf-pk-pd', 'Description of pharmacodynamic parameters predicting antibiotic efficacy. Cmax: peak serum concentration. MIC: minimum inhibitory concentration. AUC: area under the concentration curve.', PJI_FIG('9.2', '109')),
      table('Which pattern, which drugs', ['Pattern', 'Aim of the dosing plan', 'Typical drugs'], [
        ['Concentration-dependent, long post-antibiotic effect', 'High peak over MIC (Cmax/MIC)', 'Aminoglycosides'],
        ['Time-dependent, little post-antibiotic effect', 'Level above MIC for the whole interval (T above MIC)', 'Beta-lactams'],
        ['Total exposure', 'Area under the curve over MIC (AUC/MIC)', 'Macrolides, clindamycin, metronidazole, glycopeptides, oxazolidinones, fluoroquinolones, daptomycin, tetracyclines']
      ])
    ], more: [
      facts(
        ['Bactericidal drugs kill at least 3 logarithms of bacteria in 24 h; bacteriostatic ones kill more slowly. The difference is a laboratory idea and not absolute.', 'Soriano ch. 9.'],
        ['For toxin-driven infection such as necrotising fasciitis from Streptococcus pyogenes or Clostridium, a protein-synthesis inhibitor (clindamycin, linezolid) switches off toxin production, while a beta-lactam does not in the first 24 h.', 'Soriano ch. 9, citing animal models and some clinical data.'],
        ['MIC is measured with few bacteria and a constant drug level. In a patient the load can be much higher and the level changes all the time.', 'Soriano ch. 9.']
      )
    ] },
    { id: 'reach', title: 'Does it reach the infection?', blocks: [
      quickFig('inf-abscess-phases', 'Phases of abscess formation: attraction of leucocytes, granulation tissue, encapsulation over 10 to 15 days.', PJI_FIG('9.4', '111')),
      table('Where the drug has to go', ['Site', 'What to know'], [
        ['Bone, organic part (blood-borne infection)', 'About 30 to 35% of bone. Levels follow serum. Acute haematogenous osteomyelitis without sequestrum or abscess can be cured with systemic antibiotics.'],
        ['Bone, mineral part (contiguous infection)', 'About 65 to 70% of bone, poorly vascularised. Levels are low, so contiguous infection (diabetic foot, operation) often needs surgery.'],
        ['Synovial fluid', 'The synovial membrane has no basement membrane, so drugs pass freely, but the effect depends on the ratio of membrane surface to joint volume. In septic arthritis the volume is larger, so equilibrium is slower: drain the joint at once.'],
        ['Abscess', 'The wall becomes less permeable as it encapsulates (10 to 14 days). Low oxygen, low pH and many bacteria reduce the drug effect. Success without surgery is linked to an abscess under 5 cm and antibiotics for more than 4 weeks.']
      ])
    ], more: [
      facts(
        ['Beta-lactams reach 10 to 30% of the serum level in bone, and cortical bone less.', 'Soriano ch. 9.'],
        ['Vancomycin reaches only about 7% of serum in cortical and 13% in cancellous bone in hip replacement patients.', 'Soriano ch. 9.'],
        ['Clindamycin, rifampin and linezolid reach bone to serum ratios of about 0.2 to 0.5. Daptomycin free level in bone equals free plasma level in a small study of diabetic patients.', 'Soriano ch. 9.']
      ),
      link('/topic/inf-aho-guide', 'Acute osteomyelitis', 'When antibiotics alone are enough'),
      link('/topic/inf-chronic-om-guide', 'Chronic osteomyelitis', 'Why dead bone needs surgery')
    ] },
    { id: 'biofilm', title: 'Biofilm: which classes help, and the rifampin rules', blocks: [
      table('Class by class, what the chapter says', ['Class', 'Biofilm and bone, in short'], [
        ['Beta-lactams', 'Good for acute infection with susceptible Gram-positives or Gram-negatives. Over 100 times more drug is needed to clear biofilm. Weak against small colony variants.'],
        ['Vancomycin', 'Slow kill, limited biofilm activity, which improves with rifampin or tetracyclines. Poor bone levels.'],
        ['Daptomycin', 'One of the most active against biofilm in the laboratory. Low doses did worse than higher doses in clinical series.'],
        ['Aminoglycosides', 'Poor against biofilm and abscess, inactive against small colony variants. Short use only.'],
        ['Clindamycin', 'Good bone level among oral drugs. Check inducible resistance. Diarrhoea including Clostridioides difficile.'],
        ['Tetracyclines', 'Active against staphylococcal biofilm, best in combination. Minocycline has been used for long suppression.'],
        ['Rifampin', 'Active against stationary and biofilm bacteria and small colony variants. Never alone. Many interactions.'],
        ['Linezolid', 'Good against MRSA and oral. Bone marrow and nerve toxicity with long courses.'],
        ['Cotrimoxazole', 'Oral, covers most S. aureus including MRSA. Pus can reduce its effect: start after debridement.'],
        ['Fluoroquinolones', 'Good bone and joint levels, active in biofilm independent of growth rate. Resistance among Gram-negatives is rising.']
      ])
    ], more: [
      facts(
        ['Rifampin with a fluoroquinolone cured 100% against 53% for the fluoroquinolone alone, in implant infection treated without removing the implant.', 'Soriano ch. 9, citing a randomised trial.'],
        ['Rifampin lowers the level of linezolid, cotrimoxazole, clindamycin, warfarin-type anticoagulants and phenytoin.', 'Soriano ch. 9.'],
        ['Moxifloxacin levels fall by about 30% with rifampin, so the chapter suggests moxifloxacin is best for staphylococci when rifampin cannot be used.', 'Soriano ch. 9.'],
        ['Rifampin raises transaminases in about 1%, more in liver disease or alcohol excess.', 'Soriano ch. 9.']
      ),
      ifthen('Which one, and when', [
        ['Early blood-borne infection, no pus, no dead bone', 'Systemic antibiotics chosen by culture are enough.', 'Soriano ch. 9.'],
        ['Infection with an implant kept, staphylococcus', 'A biofilm-active partner is needed: rifampin with a second active drug.', 'Soriano ch. 9.'],
        ['MSSA grown after starting vancomycin', 'Change to a beta-lactam.', 'Soriano ch. 9.'],
        ['Severe infection with a resistant Gram-negative', 'Aminoglycoside only for the first days, with a cell-wall drug.', 'Soriano ch. 9.'],
        ['Pus, sequestrum, or abscess over 5 cm', 'Surgical drainage and debridement come first.', 'Soriano ch. 9; Apley ch. 2.']
      ])
    ] },
    { id: 'safe', title: 'Side effects to watch', blocks: [
      table('Main adverse events (Soriano ch. 9)', ['Drug', 'Watch for'], [
        ['Beta-lactams', 'Allergy (immediate allergy is rare, rash is commoner), diarrhoea, neutropenia after prolonged courses, seizures with imipenem or cefepime in renal failure'],
        ['Vancomycin', 'Phlebitis, red-man syndrome with fast infusion, kidney injury, higher with other kidney-toxic drugs'],
        ['Daptomycin', 'Muscle injury, usually after 2 weeks. Stop for symptoms or CK 5 times normal.'],
        ['Aminoglycosides', 'Kidney injury, hearing and balance loss, neuromuscular block'],
        ['Linezolid', 'Low platelets and anaemia after 2 weeks, nerve damage after 3 months, serotonin interaction'],
        ['Fluoroquinolones', 'Diarrhoea including C. difficile, seizures, QT prolongation, tendon problems'],
        ['Rifampin', 'Liver, rash, many drug interactions, orange body fluids'],
        ['Cotrimoxazole', 'Rash, blood count fall, haemolysis in G6PD deficiency, interaction with warfarin']
      ])
    ], more: [
      warn('Doses and treatment duration are not on this page. Use the current guideline for the site and the hospital protocol.'),
      link('/topic/arthroplasty-antibiotics-guide', 'Antibiotic prophylaxis', 'Before incision in joint replacement'),
      link('/topic/pji-treatment-guide', 'Prosthetic joint infection treatment', 'DAIR, one-stage and two-stage with the drug plan'),
      pearl('A drug is chosen for the bug, the site and the patient together: the organism, the place it hides, and the person’s kidneys, liver, allergies and other drugs.')
    ] }
  ]
});
