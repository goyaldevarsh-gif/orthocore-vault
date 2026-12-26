import { APLEY_FIG, RG10_FIG } from '../courtesy';
import { cards, dodont, facts, ifthen, link, pack, quickFig, sequence, table } from './kit';

export const infSsiPrevention = pack({
  id: 'inf-ssi-prevention-guide', title: 'Surgical Site Infection: Prevention and Risk Factors', place: 'infPrev', updated: '2026-12-26',
  summary: 'What counts as a surgical site infection (SSI), which risks you can change before surgery (glucose, smoking, nutrition, carriage, rheumatology drugs), and what does and does not lower the rate',
  aliases: ['SSI', 'surgical site infection', 'wound infection prevention', 'nasal decolonisation', 'mupirocin', 'chlorhexidine bath', 'skin preparation', 'hair clipping', 'preoperative optimisation', 'anti-TNF before surgery', 'methotrexate before surgery', 'HbA1c before surgery', 'smoking and infection'],
  badges: ['Essential Orthopedics ch. 4'],
  basis: 'Varshney, Essential Orthopedics (2016), ch. 4 Infections of bone, section on surgical site infection',
  tagline: 'Many surgical site infections can be prevented. Fix what is fixable before the incision: glucose, smoking, nutrition and carriage.',
  stats: [
    ['40 to 60%', 'of SSI said to be preventable', 'info', 'Essential Orthopedics ch. 4.'],
    ['2 to 9 times', 'SSI risk in nasal carriers of S. aureus', 'warn', 'Essential Orthopedics ch. 4.'],
    ['Above 140 mg/dL', 'after surgery: up to 3 times the SSI risk', 'danger', 'Essential Orthopedics ch. 4.']
  ],
  look: [
    ['SSI is infection at the operated site within 30 days, or within 90 days (up to 1 year with an implant) after open reduction, spinal fusion or a hip or knee prosthesis.', 'Essential Orthopedics ch. 4 (CDC definition).'],
    ['Bone and joint infections are organ-space SSI, and implant infection is biofilm infection.', 'Essential Orthopedics ch. 4.']
  ],
  act: [
    ['Before elective surgery check glucose, smoking, nutrition, anaemia and skin or urine infection.', 'Essential Orthopedics ch. 4.'],
    ['Decolonise nasal carriers and clip, do not shave, the hair.', 'Essential Orthopedics ch. 4.']
  ],
  flags: [
    ['Dressings, plastic adhesive drapes and alcohol hand rubs have not been shown to lower SSI.', 'Essential Orthopedics ch. 4.'],
    ['Asymptomatic bacteriuria alone is not a reason to postpone.', 'Essential Orthopedics ch. 4.']
  ],
  numbers: ['Glucose after surgery: keep below 140 mg/dL', 'HbA1c below 7% (ADA target)', 'Albumin under 3.5 g/dL predicts SSI'],
  key: [
    ['S. aureus is the commonest cause of orthopaedic SSI and usually comes from the patient’s own skin. Skin antisepsis is the second most important factor after the operating environment.', 'Essential Orthopedics ch. 4.'],
    ['Wound class guides how much to debride and cover: closed fracture clean, open fracture contaminated, established infection (osteomyelitis, infected nonunion) dirty.', 'Essential Orthopedics ch. 4.'],
    ['A stab wound that becomes infected is a soft-tissue or superficial infection, not an SSI.', 'Essential Orthopedics ch. 4.']
  ],
  glance: [
    cards('Fix before the incision', ['Droplet', 'Glucose', 'Controlled sugar, HbA1c below 7%', 'warn'], ['Flame', 'Smoking', 'Doubles SSI risk; stop', 'danger'], ['Heart', 'Nutrition', 'Albumin, lymphocytes, transferrin', 'info'], ['Bug', 'Carriage', 'Nasal S. aureus; decolonise', 'op']),
    sequence('Before surgery', 'Find the risk: glucose, smoking, nutrition, anaemia, carriage', 'Fix what can be fixed; delay elective surgery if needed', 'Decolonise carriers; give antibiotic prophylaxis', 'Clip hair, prepare skin, wash hands well', 'Control glucose after surgery'),
    dodont(['Clip hair just before surgery', 'Use chlorhexidine for skin and hand antisepsis', 'Keep glucose controlled after surgery'], ['Shave with a razor', 'Rely on dressings or adhesive film to prevent SSI', 'Order a urine culture without symptoms'])
  ],
  mistakes: [
    ['Checking glucose only before surgery', 'High glucose after surgery is linked with up to three times the SSI risk.', 'Keep monitoring afterwards (Essential Orthopedics ch. 4).'],
    ['Stopping every rheumatology drug', 'Conventional DMARDs such as methotrexate are not shown to raise SSI risk and need not be stopped.', 'Time biologic and anti-TNF drugs, not conventional DMARDs (Essential Orthopedics ch. 4).'],
    ['Treating a positive urine culture without symptoms', 'Bacteriuria is not a urinary tract infection.', 'Treat symptomatic infection; give oral antibiotics after surgery for bacteriuria (Essential Orthopedics ch. 4).']
  ],
  from: 'Essential Orthopedics (2016) ch. 4, surgical site infection section.',
  refs: ['eo-ch4-om'],
  verify: [
    'Single-source: one Indian textbook. No guideline (CDC, WHO or the 2018 ICM consensus) was opened here, so numbers are as printed. Local antibiotic prophylaxis choice and timing are not given because no table was opened.',
    'The textbook gives the glucose figure in two ways (above 140 mg/dL after surgery; two readings of 200 mg/dL or more). Both are shown as printed.',
    'The mupirocin and chlorhexidine schedule (five days each) is the textbook’s “most acceptable protocol”, not a guideline recommendation. Check the local protocol.'
  ],
  parts: [
    { id: 'definition', title: 'What counts as SSI', blocks: [
      quickFig('inf-pji-septic-loosening', 'Implant infection: septic loosening around the tibial stem, 3 years after total knee arthroplasty, in a patient on chemotherapy. (a) Anteroposterior and (b) lateral views.', APLEY_FIG('2.6', '45')),
      facts(
        ['CDC criteria: purulent discharge; a positive culture from aseptically taken fluid or tissue; abscess or signs needing reopening; or diagnosis of infection by the surgeon.', 'Essential Orthopedics ch. 4.'],
        ['Three levels: superficial (subcutaneous), deep (soft tissue, muscle, fascia) and organ or space (bone and joint). All orthopaedic implant infection is organ-space.', 'Essential Orthopedics ch. 4.'],
        ['Organ-space and implant infections are biofilm based: cure usually needs removal of the infected surfaces and implants.', 'Essential Orthopedics ch. 4.']
      ),
      link('/topic/inf-principles-guide', 'Infection principles', 'Biofilm, host and organism'),
      link('/topic/pji-diagnosis-guide', 'PJI: prove it', 'When the SSI is a joint replacement')
    ] },
    { id: 'patient', title: 'Patient risks you can change', blocks: [
      table('Risk and what the textbook says', ['Risk', 'What to do or know'], [
        ['Diabetes', 'Postoperative glucose above 140 mg/dL, or two readings of 200 mg/dL, predicts SSI. ADA targets: fasting 90 to 130 mg/dL, after meals under 180, HbA1c under 7%.'],
        ['Nasal S. aureus carriage', '2 to 9 times higher SSI risk. Decolonisation halves SSI: mupirocin nasal ointment twice daily and chlorhexidine bath for 5 days before surgery.'],
        ['Malnutrition', 'Albumin under 3.5 g/dL, lymphocytes under 1,500 per mm³ or transferrin under 200 mg/dL predict SSI.'],
        ['Smoking', 'About twice the SSI risk. Advise stopping altogether and counsel.'],
        ['Obesity', 'Larger incisions, more dissection and longer surgery; often with diabetes and heart disease.'],
        ['Anaemia', 'Matters mainly through blood transfusion, which raises SSI risk.'],
        ['HIV', 'For arthroplasty: CD4 above 400 per mm³ and undetectable viral load.'],
        ['Urinary infection', 'Treat symptomatic infection first. Bacteriuria without symptoms: oral antibiotics after surgery are enough.']
      ])
    ], more: [
      facts(
        ['Dental work: no good evidence it causes implant infection. Bacterial load after dental procedures is far below the level needed to seed an implant. Poor dental hygiene is linked with higher risk.', 'Essential Orthopedics ch. 4.']
      )
    ] },
    { id: 'drugs', title: 'Rheumatology drugs around surgery', blocks: [
      ifthen('Which one, and when', [
        ['Conventional DMARD (methotrexate)', 'Do not stop. No evidence of added SSI risk.', 'Essential Orthopedics ch. 4.'],
        ['Sulfasalazine or leflunomide', 'Usually stopped 2 days before surgery and restarted 1 to 3 days after; check renal and liver function.', 'Essential Orthopedics ch. 4.'],
        ['Anti-TNF biologic', 'Stop at least 4 weeks before and restart about 1 to 3 weeks after. Other biologics about 2 weeks before.', 'Essential Orthopedics ch. 4.'],
        ['Corticosteroid', 'Link to SSI is unproven in small studies; restart as late as possible.', 'Essential Orthopedics ch. 4.']
      ]),
      link('/topic/mbd-periop-drugs-guide', 'Rheumatology drugs around surgery', 'The full page, with sources')
    ] },
    { id: 'theatre', title: 'In the theatre', blocks: [
      facts(
        ['Good hand washing and skin preparation are the two things most clearly shown to reduce SSI.', 'Essential Orthopedics ch. 4.'],
        ['Aqueous chlorhexidine removes organisms better than povidone-iodine. Alcohol rubs are not better than aqueous scrubs.', 'Essential Orthopedics ch. 4.'],
        ['Clip hair just before surgery; do not shave with a razor.', 'Essential Orthopedics ch. 4.'],
        ['Postoperative dressings and plastic adhesive films (with or without iodine) have not been shown to lower SSI.', 'Essential Orthopedics ch. 4.']
      )
    ] }
  ]
});

export const infHub = pack({
  id: 'inf-hub-guide', title: 'Infection: Which Page, for Which Question', place: 'infPrev', updated: '2026-12-26',
  summary: 'A map of every infection page in the app and where prosthetic joint, fracture-related and diabetic foot infection live',
  aliases: ['infection map', 'infection index', 'where is PJI', 'where is fracture related infection', 'diabetic foot infection', 'infected nonunion', 'infected implant', 'bone and joint infection overview', 'which infection page'],
  badges: ['Pointer page'],
  basis: 'Contents of this app; figure from Rockwood and Green fractures, ch. 29',
  tagline: 'One map of bone and joint infection: pick the situation, open the page.',
  stats: [
    ['4 situations', 'Native bone, native joint, implant, fracture', 'info', 'This app.'],
    ['Proof first', 'Sample before antibiotics when you can', 'warn', 'See sampling page.'],
    ['Two homes', 'PJI and FRI keep their own pages', 'op', 'No repeats.']
  ],
  look: [
    ['Ask first: is it bone, joint, an implant or a fracture, and is it acute or chronic?', 'This app.'],
    ['Then open the page for that situation below.', 'This app.']
  ],
  act: [
    ['Take samples before antibiotics when the patient is stable.', 'See the sampling page.'],
    ['Use the “Which one, and when” table in the page you open.', 'This app.']
  ],
  flags: [
    ['Pointer page: it gives no figures of its own.', 'This app.'],
    ['Diabetic foot has its own page in this track.', 'This app.']
  ],
  numbers: ['Four situations', 'Two pointer homes (PJI, FRI)', 'One sampling page for all'],
  key: [
    ['Prosthetic joint infection and fracture-related infection keep their own full pages elsewhere in the app. This track links to them and does not copy them.', 'This app.'],
    ['Imaging for infection (what each test shows, and when) has its own page in the Radiology track.', 'This app.']
  ],
  glance: [
    sequence('Reading order', 'Principles and sampling', 'The page for your situation', 'Antibiotics and local delivery', 'Imaging when needed'),
    dodont(['Open the page for your situation', 'Sample before antibiotics when stable'], ['Start antibiotics blindly in a stable patient', 'Treat an implant infection like a native joint'])
  ],
  mistakes: [
    ['Applying native-joint rules to an implant', 'Biofilm on metal changes diagnosis and treatment.', 'Use the PJI pages for prostheses.'],
    ['Searching this track for fracture infection', 'It lives in the trauma complications page.', 'Open the fracture-related infection page.'],
    ['Looking for the diabetic foot in the foot track', 'The infection side lives in this track.', 'Open the diabetic foot page; imaging has its own page.']
  ],
  from: 'Index of pages in this app.',
  refs: ['apley10-ch2'],
  verify: [
    'Diabetic foot infection now has a page here, from the Swiss guideline only.',
    'This is a pointer page: it cites no figures of its own.'
  ],
  parts: [
    { id: 'situation', title: 'By situation', blocks: [
    quickFig('tr-fri-map', 'Where orthopaedic infections occur: fracture-related, open fracture, periprosthetic, septic arthritis, metaphyseal, vertebral.', RG10_FIG(29, 'Panteli M, Giannoudis PV', '29-2')),
      ifthen('Which one, and when', [
        ['Child with acute bone pain and fever', 'Acute haematogenous osteomyelitis page.', 'This app.'],
        ['Child with a hot hip or knee', 'Septic arthritis in children page.', 'This app.'],
        ['Adult hot swollen native joint', 'Septic arthritis in adults page.', 'This app.'],
        ['Chronic sinus, dead bone', 'Chronic osteomyelitis page, with Cierny-Mader staging.', 'This app.'],
        ['Painful or draining joint replacement', 'PJI diagnosis and PJI treatment pages.', 'This app.'],
        ['Infection after fracture fixation', 'Fracture-related infection page.', 'This app.'],
        ['Diabetic foot ulcer', 'Diabetic foot page.', 'This app.'],
        ['Red, hot skin or soft tissue', 'Skin and soft tissue infection page; necrotising fasciitis if toxic.', 'This app.'],
        ['Back pain, fever, disc or vertebra', 'Pyogenic spine or spinal TB pages.', 'This app.']
      ])
    ] },
    { id: 'open', title: 'Open the page', blocks: [
      link('/topic/pji-diagnosis-guide', 'PJI: prove it', 'Prosthetic joint infection diagnosis'),
      link('/topic/pji-treatment-guide', 'PJI: keep it, change it, or two steps', 'Prosthetic joint infection treatment'),
      link('/topic/trauma-fracture-infection-guide', 'Fracture-related infection', 'After fixation; infected nonunion'),
      link('/topic/inf-diabetic-foot-guide', 'Diabetic foot', 'Ulcer, Wagner grade, infection, Charcot'),
      link('/topic/inf-soft-tissue-guide', 'Skin and soft tissue infection', 'Which needs surgery'),
      link('/topic/inf-open-wounds-guide', 'Open wounds', 'Closure timing and vacuum rules'),
      link('/topic/inf-prophylaxis-guide', 'Antibiotic prophylaxis', 'Timing and drugs'),
      link('/topic/rad-osteomyelitis-guide', 'Imaging osteomyelitis', 'Includes diabetic foot against neuropathic joint'),
      link('/topic/rad-septic-spine-guide', 'Imaging the septic spine', 'MRI of disc and vertebra'),
      link('/topic/inf-principles-guide', 'Infection principles', 'Start here'),
      link('/topic/inf-sampling-guide', 'Before the first antibiotic', 'What to sample and when'),
      link('/topic/inf-ssi-prevention-guide', 'Surgical site infection prevention', 'Risks you can change')
    ] }
  ]
});
