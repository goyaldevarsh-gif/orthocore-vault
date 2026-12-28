import { INSALL_FIG as INSALL } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, p, pack, pearl, quickFig, rec, remember, sequence, table, warn } from './kit';

export const preopEvaluation = pack({
  id: 'preop-evaluation-guide', title: 'Pre-OT Evaluation: Is the Patient Ready?', place: 'planning', updated: '2026-12-22',
  summary: 'Every test before a knee or hip replacement: the value to aim for, why it matters, and what to do when it is not right',
  aliases: ['smoking cessation arthroplasty', 'optimise before joint replacement', 'preoperative optimisation arthroplasty', 'anaemia before arthroplasty', 'BMI cut off arthroplasty', 'pre-op evaluation', 'preop evaluation', 'pre OT evaluation', 'pre-anaesthetic check', 'PAC', 'pre-op tests', 'pre-op investigations', 'preoperative optimisation', 'medical optimisation', 'fitness for surgery', 'HbA1c', 'fructosamine', 'albumin', 'haemoglobin before surgery', 'anaemia', 'vitamin D', 'MRSA screening', 'nasal swab', 'cotinine', 'smoking before surgery', 'transferrin', 'lymphocyte count', 'medicines before surgery', 'stop aspirin', 'clopidogrel', 'warfarin', 'SGLT2', 'steroid injection before TKR', 'stent before surgery', 'METs', 'RCRI', 'cardiac clearance', 'urine culture', 'dental check'],
  badges: ['Knee and hip', 'ICM 2018', 'ACC/AHA 2024'],
  basis: 'Campbell (2021) ch. 3 and 7 · Insall & Scott 6th ed. ch. 77 and 79 · Springer & Parvizi · ICM 2018 · ACC/AHA 2024 (review) · NICE NG45',
  tagline: 'A replacement is planned surgery. There is time to fix the patient before you fix the joint.',
  stats: [
    ['< 7.5', 'HbA1c, %', 'ok', 'Above 7.5 to 8 the risk of a deep infection goes up (Campbell; ICM 2018). There is no perfect cut-off, so read it with the fructosamine.'],
    ['< 293', 'Fructosamine, µmol/L', 'ok', 'It shows the sugar of the last 2 to 3 weeks. High fructosamine predicted infection better than HbA1c in the studies.'],
    ['≥ 3.5', 'Albumin, g/dL', 'ok', 'Below this the patient is probably malnourished, and wounds need protein to heal.'],
    ['13 / 12', 'Haemoglobin, g/dL: men / women', 'ok', 'Below this is anaemia by the WHO definition. It means more transfusion, and more infection.']
  ],
  look: [
    ['See the patient about 4 to 6 weeks before the date, not the day before.', 'Haemoglobin, smoking and sugar all need weeks to improve. A test on the last day can only cancel the list.'],
    'Look at skin, teeth, feet and urinary symptoms yourself.'
  ],
  act: [
    ['Diabetic: send HbA1c and fructosamine together.', 'HbA1c covers 3 months. Fructosamine covers 2 to 3 weeks. One can be good while the other is bad.'],
    ['Any value out of range: name the person who will fix it, and the date of the repeat test.', 'A value that is only written down does not protect anyone.']
  ],
  flags: [
    ['Active infection anywhere: do not operate.', 'Bacteria travel in the blood and settle on the new metal.'],
    ['Steroid injection into the joint in the last 3 months: wait.', 'The ICM 2018 asks for at least 3 months, because studies link recent injections with infection.'],
    ['Unstable angina, recent heart attack, heart failure that is not controlled: stop and refer.', 'The heart, not the wound, is the main cause of death after surgery in the elderly.']
  ],
  numbers: ['BMI: get below 40 if you can. Below 20 is a risk too.', 'Nicotine: none for at least 4 weeks, better 6 to 8.'],
  key: [
    ['Clearance is not the goal. Improvement is.', '“Fit for anaesthesia” only means that the patient will probably survive. It says nothing about wound healing or infection.'],
    ['HbA1c can be falsely good.', 'Anaemia, recent transfusion and haemoglobin disorders change it, because it is measured on red cells (Insall & Scott).'],
    ['An obese patient can be malnourished.', 'Weight shows calories. Albumin shows protein.'],
    ['Do not treat bacteria in the urine when there are no symptoms.', 'It does not raise the risk of an infected joint. The antibiotic only breeds resistance.'],
    ['Never stop heart or stent medicines on your own.', 'A clotted stent can kill. Extra bleeding can usually be handled.']
  ],
  glance: [
    cards('Six doors to check', ['Activity', 'Sugar', 'HbA1c and fructosamine', 'info'], ['Heart', 'Heart and lungs', 'Stairs, ECG, sleep apnoea', 'danger'], ['Droplet', 'Blood', 'Haemoglobin and iron', 'warn'], ['Apple', 'Nutrition', 'Albumin and weight', 'ok'], ['Bug', 'Germs', 'Skin, teeth, urine, nose', 'danger'], ['Pill', 'Habits and drugs', 'Nicotine, thinners, steroids', 'warn']),
    sequence('Time line', '4–6 weeks: see and test', 'Fix what is wrong', '1–2 weeks: repeat the test', 'Day before: medicines', 'Morning: skin and sugar'),
    dodont(['Repeat the test that was abnormal', 'Ask “can you climb one floor?”', 'Write down who will restart each drug'], ['Order every test for everyone', 'Cancel for symptom-free bacteria in urine', 'Trust HbA1c in an anaemic patient'])
  ],
  mistakes: [
    ['Sending the blood tests on the evening before surgery', 'The list is cancelled, or an unready patient is operated on.', 'Test 4 to 6 weeks before. Repeat only what was abnormal.'],
    ['HbA1c is 6.9, so the sugar is called fine', 'The last three weeks may have been bad. The infection risk is missed.', 'Add a fructosamine, and look at the daily sugar chart.'],
    ['Stopping both stent drugs because the surgeon wants less bleeding', 'The stent can clot.', 'Speak to the cardiologist. Delay the operation if the stent is new.']
  ],
  from: 'Campbell ch. 3, pp. 200–202 and ch. 7, p. 434; Insall & Scott ch. 77, pp. 1032–1035; ICM 2018. The time line is our arrangement.',
  refs: ['campbell-2021-ch7', 'campbell-2021-ch3', 'insall-6e-ch77', 'insall-6e-ch79', 'parvizi-pji-2014', 'icm-2018-contraindications', 'shohat-2021-fructosamine', 'macmahon-2021-optimisation', 'antonelli-2019-optimisation', 'cohn-2025-accaha', 'nice-ng45', 'acr-aahks-periop-2022'],
  verify: [
    'HbA1c: there is no agreed cut-off. Campbell uses 7.5, ICM quotes 7.5 to 8, some reviews use 7. Three studies quoted in Insall & Scott found no link between HbA1c and infection.',
    'Fructosamine 293 µmol/L comes from one research group. In the 2021 hip study it separated infected from non-infected patients only weakly (AUC 0.58). Laboratories differ.',
    'NICE NG45 advises HbA1c only for known diabetics. Some American authors screen everybody. This page follows NICE for testing and Campbell for the limit.',
    'Lymphocyte count: Campbell uses 1200, others use 1500 cells/mm³. Both are shown.',
    'Vitamin D (30 ng/mL) and cotinine (10 ng) are from one review (Antonelli and Chen 2019). The paper prints the cotinine unit as ng/dL; laboratories report ng/mL. Check with your laboratory.',
    'Smoking: 4 weeks (ICM 2018), 6 weeks (Campbell), 6 months (Mayo authors in Springer & Parvizi). All are shown or named.',
    'Stents and antiplatelet times: Insall & Scott (2018) prints older times (clopidogrel 7 days, all drug-eluting stents 1 year). The 2024 ACC/AHA times are used, read in a review by Cohn (2025), not in the guideline itself.',
    'Medicine table: from Miller’s Anesthesia as reprinted in Insall & Scott, updated with Cohn 2025. DOAC and warfarin restart plans, GLP-1 injections and iron doses are not given. Follow your anaesthetist.',
    'ICM 2018 recommendations were read through a web tool, in part.'
  ],
  parts: [
    { id: 'values', title: 'The values on one page', blocks: [
      p('The middle column is where you want the patient to be on the day. The last column is what you do when that is not so.'),
      table('Values to reach before surgery', ['Test', 'Aim', 'If not'], [
        ['HbA1c (diabetics)', 'Below 7.5%', 'Physician. Repeat, then give a date'],
        ['Fructosamine', 'Below 293 µmol/L', 'Correct the sugar now. Repeat in 2 to 3 weeks'],
        ['Haemoglobin', 'Men 13, women 12 g/dL or more', 'Find the cause: iron, B12, bleeding, kidney'],
        ['Albumin', '3.5 g/dL or more', 'Dietician, protein. Below 3 is severe: defer'],
        ['Lymphocyte count', 'Above 1200 to 1500 per mm³', 'Same: think of nutrition'],
        ['Transferrin', '200 mg/dL or more', 'Same'],
        ['BMI', '20 to 40', 'Help with weight. Check protein as well'],
        ['Creatinine', 'Below 2 mg/dL', 'Physician. Above 2 counts as a cardiac risk factor'],
        ['Nicotine', 'None for 4 to 8 weeks', 'Stop programme. A cotinine test can confirm it'],
        ['Vitamin D', '30 ng/mL or more', 'Supplement. Do not delay for this alone']
      ], 'Campbell ch. 3 and 7; Springer & Parvizi ch. 2 and 3; ICM 2018; MacMahon 2021; Antonelli and Chen 2019. “If not” is our summary, except where the source is named in the later parts.'),
      facts(
        ['Not every patient needs every test.', 'A test helps only when its result changes what you do. NICE warns against routine clotting tests, chest X-ray, echo and urine dipstick.'],
        ['For every joint replacement: full blood count. From ASA grade 2: kidney function and ECG.', 'This is NICE NG45 for major surgery. Campbell takes an ECG in all, because most patients are elderly.'],
        ['Send ESR and CRP if there is any hint of old infection.', 'Earlier surgery, drainage or eroded bone near the joint. Then aspirate before you plan metal (Campbell).']
      ),
      link('/checklists/periop-optimisation', 'Tick-off list: before elective knee or hip replacement', 'Use this at the bedside'),
      link('/tools/bmi', 'BMI'), link('/classifications/asa-ps', 'ASA grade')
    ] },
    { id: 'sugar', title: 'Sugar: HbA1c and fructosamine', blocks: [
      p('Glucose sticks to proteins in the blood. HbA1c looks at glucose stuck to red cells, which live about 120 days, so it shows three months. Fructosamine looks at glucose stuck to serum proteins, which are replaced faster, so it shows two to three weeks.'),
      table('Read them together', ['', 'Fructosamine under 293', 'Fructosamine 293 or more'], [
        ['HbA1c under 7.5', 'Good. Go ahead', 'Recently bad. Fix it now, repeat in 2 to 3 weeks'],
        ['HbA1c 7.5 or more', 'Improving. Discuss a date', 'Bad for months. Delay and refer']
      ], 'Our grid, built from the two limits in Campbell ch. 7, p. 434.'),
      facts(
        ['High fructosamine: infection 11 times more often after knee replacement.', 'The study quoted by Campbell found a risk 11.2 times higher above 293 µmol/L. Some of these patients had an HbA1c below 7.'],
        ['In 1212 hip replacements, infection was 9.3% with high fructosamine and 1.4% without.', 'Two of the five infected patients with high fructosamine had an HbA1c below 7.5, so HbA1c alone would have missed them (Shohat 2021).'],
        ['High sugar on the morning after surgery matters too.', 'Above 200 mg/dL doubled the rate of joint infection. In people without diabetes, above 140 mg/dL tripled it (Springer & Parvizi, p. 20).']
      ),
      ifthen('When not to trust the number', [
        ['Anaemia, transfusion, thalassaemia or sickle cell', 'HbA1c can be wrong. Use fructosamine and the sugar chart', 'HbA1c is measured on red cells, so a change in red cells changes the result.'],
        ['Cirrhosis or heavy protein loss', 'Fructosamine can be wrong. Use HbA1c', 'Fructosamine is measured on serum proteins, so low protein changes the result.']
      ], 'Insall & Scott ch. 79, p. 1044; Shohat 2021.')
    ], more: [
      rec('ACR/AAHKS 2023, conditional', 'Delay surgery to improve glycaemic control in people with poorly controlled diabetes.', 'acr-aahks-2023-timing'),
      facts(
        ['A very strict limit also harms.', 'A person with diabetes for many years may never reach 7. They would lose the operation and still have the diabetes. Insall & Scott ask for a limit that catches the high-risk patient only.'],
        ['HbA1c in a known diabetic: repeat if the last one is older than 3 months.', 'NICE NG45. The red cells have been replaced since then.']
      )
    ], refs: ['campbell-2021-ch7', 'insall-6e-ch79', 'shohat-2021-fructosamine', 'parvizi-pji-2014', 'nice-ng45', 'acr-aahks-2023-timing'] },
    { id: 'blood-food', title: 'Haemoglobin, food and weight', blocks: [
      p('A knee or hip replacement costs blood: Campbell plans for 1000 to 1500 mL around a knee replacement. A patient who starts low ends up needing someone else’s blood.'),
      how(
        ['Measure the haemoglobin 4 weeks before', 'Men below 13, women below 12 g/dL: anaemia.', 'New red cells need weeks. Four weeks is enough time for treatment to work.'],
        ['Find out why', 'Iron deficiency, B12 or folate, kidney disease, bleeding from the gut.', 'In an old man, iron deficiency can be the first sign of a bowel cancer.'],
        ['Treat', 'Iron by mouth or by vein. Erythropoietin in selected patients.', 'Insall & Scott call the fear of intravenous iron a misconception. It raises haemoglobin faster.'],
        ['Protect what is there', 'Tranexamic acid and careful haemostasis.', 'Each transfusion is linked to more infection.']
      ),
      link('/tools/allowable-blood-loss', 'Allowable blood loss', 'How much this patient can lose'),
      table('Nutrition in three questions', ['Ask', 'Answer'], [
        ['Is there enough protein?', 'Albumin 3.5 g/dL, transferrin 200 mg/dL, lymphocytes 1200 to 1500'],
        ['Is the patient too thin?', 'BMI below 20: poor reserve'],
        ['Is the patient very heavy?', 'BMI 40 or more: more wound trouble and infection']
      ], 'Springer & Parvizi ch. 2 and 3; Campbell ch. 3 and 7.'),
      facts(
        ['Malnourished patients had 5 to 7 times more major wound problems.', 'Wound healing means making collagen, and collagen is protein (Springer & Parvizi, p. 42).'],
        ['Infection risk: 3 times higher above BMI 40, about 21 times above BMI 50.', 'Thick fat has a poor blood supply, the operation takes longer, and the usual antibiotic dose may be too small (Springer & Parvizi, pp. 17–18).'],
        ['BMI is a risk, not a wall.', 'Campbell, NICE and ACR/AAHKS give no fixed cut-off. Explain the risk, help with weight, decide together.']
      )
    ], refs: ['campbell-2021-ch7', 'campbell-2021-ch3', 'parvizi-pji-2014', 'insall-6e-ch77', 'macmahon-2021-optimisation'] },
    { id: 'germs', title: 'Germs: skin, teeth, urine, nose', blocks: [
      p('An implant has no blood supply. A few bacteria that the body would normally kill can live on it for years. So look for bacteria before surgery, from head to foot.'),
      table('Head to foot', ['Look at', 'Act'], [
        ['Nose', 'S. aureus lives here in about a third of people. Screen, or treat everyone: nasal ointment and chlorhexidine wash for 5 days'],
        ['Teeth', 'Treat an abscess or bad gums before the date'],
        ['Skin at the site', 'Boils, psoriasis, scratches: heal first'],
        ['Urine', 'Symptoms: culture and treat. No symptoms: leave it. Sort out prostate and retention'],
        ['Feet', 'Ulcer, cracks between the toes, infected nail: heal first'],
        ['The joint itself', 'Steroid injection: wait 3 months. Old surgery or drainage: ESR, CRP, aspirate']
      ], 'Campbell ch. 3, pp. 201–202; Springer & Parvizi ch. 3; ICM 2018; Antonelli and Chen 2019.'),
      facts(
        ['Treating every nose without a swab is the cheapest way.', 'Campbell quotes this. A swab costs money, and it misses carriers: the nose alone finds about two thirds of them.'],
        ['MRSA carrier: tell the anaesthetist, because the antibiotic plan changes.', 'Cefazolin does not kill MRSA. Antonelli and Chen add vancomycin.'],
        ['Teeth: treat disease, but a certificate for everybody has little evidence.', 'The ICM 2018 found only limited evidence, and no clear link between dental work and joint infection.']
      ),
      warn('Active infection in the joint or anywhere else means no implant today.')
    ], refs: ['campbell-2021-ch3', 'parvizi-pji-2014', 'icm-2018-contraindications', 'antonelli-2019-optimisation'] },
    { id: 'heart', title: 'Heart, lungs, brain and neck', blocks: [
      p('You do not need to be a cardiologist. You need three questions. Is the heart unstable now? Can the patient climb one floor? How many risk factors are there?'),
      quickFig('insall-77-1-cardiac', 'The cardiac check in five steps. A joint replacement is intermediate-risk surgery.', INSALL('77.1', '1034', 'From Miller’s Anesthesia, 8th ed., Elsevier, 2015.')),
      ifthen('Three questions', [
        ['Unstable angina, recent heart attack, uncontrolled failure, bad rhythm, severe valve disease', 'Stop. Treat the heart first', 'These are the active cardiac conditions. An elective joint can always wait.'],
        ['Climbs one floor without symptoms (4 METs)', 'Usually go ahead without more tests', 'The heart has just passed its own stress test.'],
        ['Cannot climb, and has one or more risk factors', 'Ask the physician. A stress test only if it would change the plan', 'A bad knee also stops people from climbing. So low activity does not always mean a bad heart.']
      ], 'Insall & Scott ch. 77, pp. 1032–1034; Springer & Parvizi ch. 4, pp. 54–55.'),
      table('Count the risk factors (Revised Cardiac Risk Index)', ['Risk factors', 'Major heart trouble'], [
        ['0', '0.4%'], ['1', '0.9%'], ['2', '7%'], ['3 or more', '11%']
      ], 'Ischaemic heart disease, heart failure, stroke or TIA, diabetes, creatinine above 2 mg/dL. Springer & Parvizi, Table 4.2 (after Lee 1999).')
    ], more: [
      table('New stent: how long to wait', ['Situation', 'Wait'], [
        ['Balloon only, no stent', '14 days or more'],
        ['Drug-eluting stent after a heart attack or unstable angina', '12 months or more'],
        ['Drug-eluting stent for stable disease', '6 months or more']
      ], 'ACC/AHA 2024, as reviewed by Cohn 2025.'),
      facts(
        ['Snoring, tired by day, thick neck, high blood pressure: screen for sleep apnoea.', 'The airway closes during sleep, and opioids make it worse on the first nights after surgery.'],
        ['Chest X-ray only with heart or lung disease.', 'As a routine test it rarely changes the plan (Campbell, NICE).'],
        ['Rheumatoid arthritis: ask for flexion and extension films of the neck.', 'C1 can slip forward on C2. Bending the neck for the tube can then press on the spinal cord (Insall & Scott).']
      ),
      fig('insall-80-3-cspine-flexion', 'Rheumatoid neck. In flexion the gap in front of the dens (ADI) opens and the space for the cord (SAC) gets smaller.', INSALL('80.3', '1048', 'After Basics of Anesthesia, Elsevier.')),
      link('/tools/stop-bang', 'STOP-Bang', 'Sleep apnoea'), link('/tools/cfs', 'Clinical Frailty Scale'), link('/tools/4at', '4AT', 'Delirium'), link('/tools/charlson', 'Charlson index', 'Other diseases'), link('/tools/cockcroft-gault', 'Creatinine clearance'), link('/tools/caprini', 'Caprini', 'Risk of a clot')
    ], refs: ['insall-6e-ch77', 'parvizi-pji-2014', 'cohn-2025-accaha', 'campbell-2021-ch7'] },
    { id: 'medicines', title: 'Medicines: keep, pause, ask', blocks: [
      p('Think in three heaps. Most drugs are kept, a few are paused, and the blood thinners need a phone call.'),
      table('Three heaps', ['Medicine', 'Before surgery', 'Why'], [
        ['Beta-blocker, calcium blocker, statin, thyroid, epilepsy, asthma drugs', 'Keep, also that morning with a sip of water', 'Sudden stopping is the danger'],
        ['Long-term steroid', 'Keep. Tell the anaesthetist', 'The body cannot make its own quickly'],
        ['ACE inhibitor or ARB', 'Often left out for 24 hours', 'Low blood pressure under anaesthesia'],
        ['Diabetes tablets', 'Not on the day', 'Fasting plus tablet means low sugar'],
        ['SGLT2 inhibitor (…gliflozin)', 'Stop 3 to 4 days before', 'Ketoacidosis even with normal sugar'],
        ['Long-acting insulin', 'Reduced dose. Never zero in type 1', 'Type 1 makes ketones without insulin'],
        ['NSAID', 'Stop 48 hours before', 'Platelets and kidney'],
        ['Methotrexate, leflunomide, HCQ, sulfasalazine', 'Keep', 'Stopping causes a flare and does not lower infection'],
        ['Biologic', 'Pause. Operate when the next dose is due', 'The drug level is lowest then'],
        ['Aspirin, clopidogrel, warfarin, DOAC', 'Ask the physician', 'See below']
      ], 'Insall & Scott ch. 77, Box 77.1 (from Miller’s Anesthesia); Cohn 2025 for ACE inhibitors and SGLT2; ACR/AAHKS 2022 for rheumatoid drugs. The reasons are partly ours.'),
      warn('A patient with a stent: never stop aspirin or clopidogrel without the cardiologist.'),
      facts(
        ['If the drug must stop: clopidogrel 5 days, prasugrel 7, ticagrelor 3, aspirin 4 to 5.', 'It is the time that enough new platelets need. Aspirin is kept if possible in every patient with a stent (ACC/AHA 2024).'],
        ['Warfarin: most patients do not need heparin in between.', 'Bridging brings more bleeding, and helps only patients with a very high clot risk (ACC/AHA 2024).'],
        ['Ask about herbal medicines.', 'Several of them increase bleeding, and patients do not think of them as drugs (Campbell).']
      ),
      pearl('Write two dates for each paused drug: the last dose, and the restart.')
    ], refs: ['insall-6e-ch77', 'cohn-2025-accaha', 'acr-aahks-periop-2022', 'campbell-2021-ch3'] },
    { id: 'decide', title: 'Go, fix or stop', blocks: [
      p('Put everything together on the last visit. One of three answers must come out.'),
      table('The final decision', ['Answer', 'When'], [
        ['Go', 'All values reached, no infection, medicine plan written'],
        ['Fix and return', 'Sugar, haemoglobin, albumin or nicotine not there yet. Date for the repeat test given'],
        ['Stop for now', 'Active infection, unstable heart, albumin below 3, severely uncontrolled diabetes']
      ], 'Built from ICM 2018 (contraindications to elective joint replacement) and Insall & Scott ch. 77. The three-way split is ours.'),
      rec('ICM 2018, strong consensus (90%)', 'Defer elective joint replacement in uncontrolled conditions such as diabetes, malnutrition and chronic kidney disease.', 'icm-2018-contraindications'),
      how(
        ['4 to 6 weeks before', 'History, examination, blood tests, ECG if needed. Stop nicotine. Dentist if needed.'],
        ['1 to 2 weeks before', 'Repeat what was abnormal. Swab result or nose and skin treatment. Decide on the blood thinners.'],
        ['The day before', 'Medicine list, blood group, implants in the hospital, side marked in the notes.'],
        ['The morning', 'Look at the skin again. Check the sugar. Ask about fever and urine.', 'A new boil or a fever found now saves the patient from an infected joint.']
      ),
      remember(['SHARP', 'Sugar, Haemoglobin, Albumin, Remote infection, Pills and puffs (drugs and smoking).']),
      link('/topic/tkr-indications-guide', 'TKR: when to operate and when to wait'),
      link('/checklists/tkr-planning', 'Pre-operative TKR planning', 'X-rays and implants'), link('/checklists/thr-planning', 'Pre-operative THR planning', 'X-rays and implants')
    ], refs: ['icm-2018-contraindications', 'insall-6e-ch77', 'macmahon-2021-optimisation'] }
  ]
});
