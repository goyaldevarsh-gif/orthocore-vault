import { PJI_FIG as PJI } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, otTips, p, pack, pearl, quickFig, rec, remember, sequence, table, warn } from './kit';

export const arthroplastyAntibiotics = pack({
  id: 'arthroplasty-antibiotics-guide', title: 'Antibiotics and Infection Prevention', place: 'perioperative', updated: '2026-12-23',
  summary: 'Which antibiotic, how much, when and how long. Penicillin allergy, MRSA, nose and skin, dental work, and the small habits that keep a joint clean',
  aliases: ['cefazolin dose by weight', 'cefazolin 2 g 3 g', 'weight based cefazolin', 'antibiotic redose arthroplasty', 'antibiotic prophylaxis', 'cefazolin', 'cefuroxime', 'vancomycin', 'teicoplanin', 'clindamycin', 'penicillin allergy', 'MRSA', 'decolonisation', 'mupirocin', 'chlorhexidine', 'dental prophylaxis', 'tooth extraction after TKR', 'extended oral antibiotics', 'vancomycin powder', 'infection prevention', 'laminar flow', 'dose by weight', 'SSI', 'ASAVI'],
  badges: ['ICM 2025', 'ASAVI, NEJM 2023', 'AAOS Dental 2024', 'WHO 2018'],
  basis: 'ICM 2025 through the Nordic review (Acta Orthop 2026) · ASAVI trial (NEJM 2023) · AAOS/AAHKS dental guideline 2024 · WHO SSI guideline 2018 · Parvizi, Periprosthetic Joint Infection ch. 3 · Badge 2022',
  tagline: 'The right drug, the right weight, before the cut. After that, clean habits do more than more antibiotic.',
  stats: [
    ['Cefazolin', 'First choice for nearly everyone', 'ok', 'ICM 2025, 98% agreed. Infections were 40% fewer than with other classes. It kills the skin staphylococci and reaches bone fast.'],
    ['1 · 2 · 3 g', 'Under 60 · 60 to 120 · over 120 kg', 'op', 'ICM 2025. One dose for all bodies means that the heavy patient, who has the highest risk, gets too little.'],
    ['0.7 to 3%', 'have a true penicillin allergy', 'info', 'About 10% of people say they have one. Ask what happened. A stomach ache is not an allergy.'],
    ['24 hours', 'The longest you need', 'warn', 'More days do not prevent more infections. They breed resistance and diarrhoea.']
  ],
  look: ['Weight on the drug chart?', '“Allergy”: what exactly happened, and when?', 'Skin, teeth, urine symptoms, toes.'],
  act: [
    ['Drug completely in before the cut, and before the cuff goes up.', 'After inflation no blood and no antibiotic reaches the knee.'],
    ['Give the next dose in theatre when surgery is long or bleeding is heavy.', 'The level falls with time and with every litre lost.']
  ],
  flags: [
    ['Boil, open wound, infected toe, tooth abscess: stop and treat first.', 'Bacteria travel in the blood to the new metal.'],
    ['Never tablets “to be safe” for a leaking wound.', 'They hide the infection and spoil the culture.']
  ],
  numbers: ['Vancomycin 15 mg/kg. Start early: it must run in slowly.', 'TKR longer than 120 minutes: more infections.'],
  key: [
    ['Vancomycin on top of cefazolin does not help the usual patient.', 'ASAVI, 4113 patients: 4.5% with, 3.5% without. In knees it was even worse.'],
    ['Vancomycin alone is weaker than cefazolin.', 'It works slowly, and poorly against sensitive staphylococci. Use it for MRSA or true allergy.'],
    ['Do not hold the antibiotic back in a revision only for the cultures.', 'ICM 2025: nine studies found no loss of growth. An already proven or suspected infection is a different plan.'],
    ['Longer tablets after surgery “for high risk” are not proven.', 'ICM 2025: not as routine, neither in first nor in revision surgery.'],
    ['Dentist: no routine antibiotic.', 'AAOS 2024: it may not lower the risk. Good teeth do more.']
  ],
  glance: [
    cards('Which one?', ['CheckCircle2', 'Usual', 'Cefazolin by weight', 'ok'], ['Bug', 'MRSA carrier', 'Add vancomycin', 'warn'], ['ShieldAlert', 'Real severe allergy', 'Vancomycin or clindamycin', 'danger']),
    sequence('Clean chain', 'Nose and skin', 'Sugar and smoke', 'Clip, not shave', 'Drug by weight', 'Alcohol paint', 'Few people, short surgery', 'Dry wound'),
    dodont(['Ask about the allergy', 'Repeat the dose after long surgery or big loss'], ['Vancomycin powder by routine', 'Five days “just in case”'])
  ],
  mistakes: [
    ['1 g cefazolin for a patient of 95 kg', 'Too little in the bone. Correct dose for weight lowered infections by about a third in one study.', '2 g from 60 kg, 3 g above 120 kg.'],
    ['Drug given after the cuff is up', 'The knee is operated without antibiotic.', 'At least 10 minutes before (Scott).'],
    ['“Penicillin allergy” copied from an old file', 'Weaker drug, more infections.', 'Ask: rash, swelling, breath, hospital? Most can have cefazolin.']
  ],
  from: 'ICM 2025 in Acta Orthop 2026;97:491–502; Peel 2023 (ASAVI); AAOS/AAHKS 2024; WHO 2018; Parvizi ch. 3, pp. 41–48; Badge 2022; AAHKS statement 2018.',
  refs: ['icm-2025-nordic', 'asavi-2023', 'aaos-dental-2024', 'who-ssi-2018', 'parvizi-pji-2014', 'badge-2022', 'aahks-postop-abx-2018', 'scott-tka-3e-ch2'],
  verify: [
    'ICM 2025 was read through the Nordic review of it, not the full documents.',
    'Weight steps differ: ICM 2025 says 2 g from 60 kg, the PJI book (2014) 2 g from 80 kg. We follow the newer one.',
    'How long: American CDC (2017) and WHO say no dose after the skin is closed. AAHKS (2018) did not agree for joints and goes on for up to 24 hours. Badge 2022 found no gain beyond 24 hours. Follow your hospital policy.',
    'Repeat times in the PJI book: cefazolin every 2 to 5 hours, clindamycin 3 to 6, vancomycin 6 to 12.',
    'Local resistance in India may ask for another choice. Talk to your microbiologist. No Indian guideline for joints was found.',
    'ASAVI left out known MRSA carriers. For them the trial gives no answer.'
  ],
  parts: [
    { id: 'drug', title: 'Drug, dose, time', refs: ['icm-2025-nordic', 'parvizi-pji-2014', 'badge-2022'], blocks: [
      p('Think of a race to the metal. Bacteria and antibiotic start at the same line, the skin cut. If the drug is already in the bone, it has won before the race begins.'),
      table('The plan on one card', ['Drug', 'Dose', 'Repeat in theatre'], [
        ['Cefazolin', '2 g from 60 to 120 kg, 3 g above 120 kg (older PJI book: 1 g under 80 kg)', 'After 2 to 5 hours'],
        ['Vancomycin', '15 mg/kg, slowly', 'After 6 to 12 hours'],
        ['Clindamycin', '600 mg', 'After 3 to 6 hours']
      ], 'Cefazolin by ICM 2025. The other lines: Parvizi, PJI, p. 47.'),
      rec('ICM 2025', 'A cephalosporin, above all cefazolin, is the drug of choice before a first joint replacement. Dose by weight.', 'icm-2025-nordic', 'Strong'),
      fig('pji-9-2', 'Why the time of the dose matters. The drug kills only while the level is above the dashed line (MIC). For cefazolin the green time counts. So: early enough, and again in a long operation.', PJI('9.2', '109')),
      facts(
        ['WHO: in the last 120 minutes before the cut. In most theatres: last 60.', 'Vancomycin needs more time, because it must run in slowly or the patient turns red.'],
        ['Also again when more than about 70% of the blood volume is lost.', 'You lose the drug together with the blood.'],
        ['Bad kidneys: first dose the same, later doses fewer.', 'The first dose fills the body. The kidney only decides how fast it leaves.']
      )
    ] },
    { id: 'special', title: 'Allergy, MRSA, long courses', refs: ['icm-2025-nordic', 'asavi-2023'], blocks: [
      ifthen('What if', [
        ['“Allergy” was nausea, or nobody knows', 'Cefazolin'],
        ['Mild rash long ago', 'Mostly cefazolin. Ask the anaesthetist'],
        ['Swelling of the face, no air, skin fell off', 'No cephalosporin without an allergy test. Vancomycin or clindamycin'],
        ['MRSA in the nose or earlier MRSA infection', 'Clean nose and skin. Cefazolin and vancomycin'],
        ['Revision without signs of infection', 'Same as first surgery. Do not wait for the cultures']
      ], 'ICM 2025 and Parvizi ch. 3. The line on severe reactions: general safety teaching.'),
      table('ASAVI: does vancomycin on top help?', ['', 'With vancomycin', 'Without'], [
        ['All', '4.5%', '3.5%'], ['Knee', '5.7%', '3.7%'], ['Hip', '3.0%', '3.1%']
      ], 'Peel et al., NEJM 2023. Wound infection in 90 days, 4113 patients.'),
      rec('ICM 2025', 'No routine vancomycin powder in the wound.', 'icm-2025-nordic', 'Limited'),
      rec('ICM 2025', 'Not enough proof for days of tablets after surgery in high-risk patients.', 'icm-2025-nordic', 'Limited')
    ] },
    { id: 'chain', title: 'The clean chain', refs: ['icm-2025-nordic', 'parvizi-pji-2014', 'who-ssi-2018'], blocks: [
      p('Antibiotics are the goalkeeper. If the defence sleeps, the goalkeeper will lose sometimes.'),
      how(
        ['Weeks before', 'Sugar, smoking, weight, albumin, anaemia, teeth, skin.', 'ICM 2025 names more than 25 risks that you can change.'],
        ['Days before', 'Nose: mupirocin twice a day, body: chlorhexidine wash, 5 days in most studies.', 'One in three people carries staphylococci. Carriers get 2 to 9 times more infections.'],
        ['In theatre', 'Clipper just before surgery. Alcohol-based paint, let it dry. Two pairs of gloves, change the outer ones.'],
        ['During surgery', 'Few people, closed doors, gentle hands, no wasted time.', 'Most germs in the air come from people.'],
        ['Closing', 'Dry, tight, no dead space.'],
        ['Ward', 'Do not touch the dressing. A wet wound after 5 to 7 days needs a surgeon, not a tablet.']
      ),
      quickFig('pji-7-2', 'Where the germs hide. Left: they live deep in clean-looking skin. Middle: metal goes in, a few travel along. Right: they build a film on the metal.', PJI('7.2', '89')),
      rec('ICM 2025', 'Clean the nose in every patient before big orthopaedic surgery, best with an antiseptic. Clean the skin at home.', 'icm-2025-nordic', 'Moderate'),
      otTips('Our own collection from Parvizi ch. 3, Scott ch. 2, WHO 2018 and ICM 2025.',
        ['Say “antibiotic, dose, time” aloud in the time-out.', 'Three words find most errors.'],
        ['Change the outer gloves before you touch the implant.', 'Small holes are common after sawing.'],
        ['Open the implant last.', 'Every minute on the table it collects dust from the air.'],
        ['No antibiotic in the wash fluid.', 'WHO: no gain. Dilute povidone-iodine is the better studied wash.']),
      link('/topic/ot-setup-guide', 'Painting, draping, washing'), link('/topic/cementing-guide', 'Antibiotic cement'),
      link('/topic/painful-arthroplasty-guide', 'Infected or not, on the film'),
    ] },
    { id: 'later', title: 'Dentist and later life', refs: ['aaos-dental-2024'], blocks: [
      p('The phone rings: “I have a new knee, and tomorrow the dentist pulls a tooth.” What now?'),
      rec('AAOS/AAHKS 2024', 'Routine antibiotics before dental work may not lower the risk of an infected joint.', 'aaos-dental-2024', 'Limited'),
      rec('AAOS/AAHKS 2024', 'After a new joint, weigh whether dental work can wait. Look at the size of the procedure and at active infection.', 'aaos-dental-2024', 'Consensus'),
      ifthen('Simple answers', [
        ['Cleaning or filling, healthy patient', 'No antibiotic'],
        ['Tooth abscess', 'Treat now. The abscess is the danger, not the dentist'],
        ['Weak immune system, earlier infected joint', 'Decide with the dentist, one by one'],
        ['New pain and fever after any infection', 'CRP and puncture. Not tablets by phone']
      ], 'Our own reading of the AAOS/AAHKS 2024 guideline.'),
      pearl('Brushing teeth twice a day prevents more than one tablet twice a year.'),
      warn('Tell every patient: skin wound, boil, burning urine, tooth pain: come early.'),
      link('/checklists/pji-workup', 'Suspected infection: what to send'),
      remember(['RIGHT DRUG, RIGHT WEIGHT, RIGHT TIME, THEN STOP', 'One line for the time-out.'])
    ] }
  ]
});
