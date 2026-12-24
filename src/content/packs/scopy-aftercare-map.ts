import { cards, dodont, facts, fig, link, pack, pearl, quickFig, sequence, table, warn } from './kit';

const DEL34 = (f: string, pg: string) => `Courtesy: DeLee JC, Drez D Jr, Miller MD (eds). DeLee & Drez’s Orthopaedic Sports Medicine, 4th ed (Elsevier, 2015), chapter 34 (Shilling AM, Amato PE Jr, Varhabhatla N), Fig. ${f}, p. ${pg}.`;

/* ------------------------------------------------------------------ C9–C11: day surgery hub */
export const scopyAftercareMap = pack({
  id: 'scopy-daycase-guide', title: 'Day Surgery: Setting, Nerve Blocks, Pain Control and Going Home', place: 'scopyBasics', updated: '2026-12-24',
  summary: 'Which arthroscopic operations are usually day cases, who needs a stay, nerve blocks for the knee and shoulder, pain control at home, safety, and where to read about problems and recovery',
  aliases: ['day case arthroscopy', 'day surgery', 'outpatient arthroscopy', 'ambulatory arthroscopy', 'same day discharge', 'discharge after arthroscopy', 'overnight stay', 'nerve block', 'femoral nerve block', 'interscalene block', 'suprascapular block', 'regional anaesthesia', 'postoperative pain', 'pain control after arthroscopy', 'local anaesthetic toxicity', 'LAST', 'sleep apnoea', 'STOP-BANG', 'thromboprophylaxis arthroscopy', 'DVT prophylaxis arthroscopy', 'complications map', 'rehab map'],
  badges: ['DeLee ch. 34', 'AANA Knee ch. 2, 4, 6, 25, 27, 29', 'AANA Shoulder ch. 14, 17, 18'],
  basis: 'DeLee & Drez ch. 34, Anesthesia and Perioperative Medicine (Shilling, Amato, Varhabhatla) · AANA Knee chapters 2, 4, 6, 25, 27 and 29 · AANA The Shoulder chapters 14, 17 and 18',
  tagline: 'Most arthroscopy is day surgery. A nerve block, an opioid-sparing pain plan and written instructions make it work. Screen for sleep apnoea and other medical problems first, and keep in anyone who needs it.',
  stats: [
    ['Same day', 'Meniscectomy, ACL, PCL, suprascapular release', 'ok', 'AANA Knee ch. 6, 25, 29; AANA Shoulder ch. 18.'],
    ['1 to 3%', 'Short-term tingling after a nerve block, most after interscalene', 'info', 'DeLee ch. 34.'],
    ['1 in 15,000', 'Permanent nerve injury after a peripheral nerve block', 'ok', 'DeLee ch. 34, a 2007 meta-analysis.']
  ],
  look: [
    ['Screen before choosing day surgery: sleep apnoea (STOP-BANG), asthma, heart disease, diabetes, a difficult airway.', 'DeLee ch. 34: these change the anaesthetic and the pain plan.'],
    ['Plan a stay for a medical comorbidity, a bleeding disorder, fracture fixation or a bone-block procedure.', 'AANA Knee ch. 25, 2 and 4; AANA Shoulder ch. 17.']
  ],
  act: [
    ['Use a block: femoral nerve block for the knee, interscalene or suprascapular for the shoulder. Tell the patient to start oral pain tablets before the block wears off.', 'DeLee ch. 34.'],
    ['Build the pain plan from acetaminophen and an anti-inflammatory, and keep opioids to the minimum.', 'DeLee ch. 34.'],
    ['Send the patient home with written instructions and a physiotherapy start date.', 'AANA Knee ch. 2.']
  ],
  flags: [
    ['Sleep apnoea: limit opioids, sedatives and general anaesthesia.', 'DeLee ch. 34.'],
    ['An interscalene block almost always paralyses the phrenic nerve on that side. Avoid it in severe lung disease.', 'DeLee ch. 34.'],
    ['No routine blood thinners after arthroscopy without risk factors. Consider compression devices.', 'DeLee ch. 34, citing the ACCP 2012 guideline.']
  ],
  numbers: [
    'Unplanned admission after day surgery is often caused by poor pain control (DeLee ch. 34).',
    'Local anaesthetic toxicity: up to 1 in 1,000 peripheral nerve blocks (DeLee ch. 34).',
    'Nonfatal clots in the first 35 days after major orthopaedic surgery: 4.5% without prophylaxis, 1.8% with low molecular weight heparin. This is for major surgery, not arthroscopy (DeLee ch. 34).'
  ],
  key: [
    ['Day surgery works when the setting, the block and the pain plan match the patient and the operation.', 'DeLee ch. 34; AANA chapters named in the table.'],
    ['Nerve blocks cut pain, nausea and the need for opioids, and cut unplanned admissions after ACL surgery.', 'DeLee ch. 34.'],
    ['Each problem and each rehab programme has its own page. Use the map at the end of this page.', 'This page.']
  ],
  glance: [
    cards('Day surgery in three parts', ['Search', 'Screen', 'Apnoea, asthma, heart, diabetes, airway', 'info'], ['Zap', 'Block and pills', 'Femoral or interscalene, plus acetaminophen and an anti-inflammatory', 'op'], ['Activity', 'Home plan', 'Written instructions and a therapy date', 'ok']),
    sequence('The day', 'Screen the patient', 'Choose block and anaesthetic', 'Operate', 'Pain plan started before the block fades', 'Written plan and review dates'),
    dodont(['Start oral pain tablets before the block wears off', 'Hand over written instructions'], ['Treat every arthroscopy as a day case', 'Give opioids and sedatives freely to a patient with sleep apnoea'])
  ],
  mistakes: [
    ['Treating every arthroscopy as a day case', 'Some patients and operations need a stay: a bleeding disorder, a fracture, a bone-block procedure or a medical problem.', 'Check the patient and the operation first (AANA Knee ch. 2, 4, 25; DeLee ch. 34).'],
    ['Letting the block wear off before oral pain tablets start', 'Pain after shoulder surgery can be severe once the block recedes, and poor pain control is a main cause of unplanned admission.', 'Counsel the patient and start oral pain tablets before the block fades (DeLee ch. 34).'],
    ['Giving blood thinners to every arthroscopy patient', 'Clot rates after arthroscopy are low, and recommendations discourage routine use without risk factors.', 'Use them for patients with a prior clot, cancer, prolonged immobility or a clotting tendency, and consider compression devices (DeLee ch. 34).']
  ],
  from: 'Shilling AM, Amato PE Jr, Varhabhatla N, DeLee & Drez ch. 34; AANA The Knee ch. 2 (Anavian, Born, Fadale), ch. 4 (Gilmer, Lubowitz), ch. 6, ch. 25, ch. 27, ch. 29; AANA The Shoulder ch. 14, 17, 18; DeLee & Drez ch. 96 (Maak, Rodeo).',
  refs: ['delee-4e-ch34', 'aana-knee-ch2', 'aana-knee-ch4', 'aana-knee-ch6', 'aana-knee-ch25', 'aana-knee-ch27', 'aana-knee-ch29', 'delee-4e-ch96', 'aana-shoulder-ch14', 'aana-shoulder-ch17', 'aana-shoulder-ch18'],
  verify: [
    'Local anaesthetic maximum doses, the lipid rescue dose and the pain-drug limits are the book’s figures (DeLee 4th ed, 2015). They are not a guideline. Your anaesthetist and local protocol decide. Brand names in the book were removed.',
    'Fig. 34-3 in the book is captioned as the interscalene approach, but the text calls it the supraclavicular approach. We did not use it.',
    'The setting table gives descriptions of practice from single chapters, not rules. We found no day-case discharge criteria in the opened books.',
    'Thromboprophylaxis: DeLee ch. 34 cites the ACCP 2012 guideline (Level I in the book’s list). We did not open the guideline. Our other pages mention DVT only briefly; this page is the home for the statement.',
    'The synovectomy plan (partial weight bearing, crutches, written home therapy) is from AANA Knee ch. 2 and is written for that operation.',
    'The shortlist items C9 (general complications), C10 (day-case pathway) and C11 (rehab principles) are folded into this page. The problems and recovery details live on the pages linked at the end, so nothing is repeated here.',
    'The book’s “1 in 15,000” (permanent nerve injury, peripheral blocks) comes from a 2007 meta-analysis; the neuraxial range is 0 to 7.6 per 10,000.'
  ],
  parts: [
    { id: 'setting', title: 'Day case or overnight', blocks: [
      quickFig('scopy-dc-dl34_4', 'Ultrasound image of the femoral nerve (yellow triangle), femoral artery (red) and femoral vein (blue) in the groin, with the iliopsoas muscle below. This is the view for a femoral nerve block.', DEL34('34-4', '373')),
      table('What the opened chapters say about the setting', ['Operation', 'Usual setting', 'Source'], [
        ['Partial meniscectomy', 'Outpatient. General, spinal or regional anaesthesia, with or without sedation', 'AANA Knee ch. 6. DeLee ch. 96: most meniscal surgery is done outpatient with a regional anaesthetic'],
        ['Knee synovectomy', 'Same day or the first day. Haemophilia patients are admitted for factor cover and monitoring', 'AANA Knee ch. 2'],
        ['ACL reconstruction', 'Readily outpatient. A hospital is better if there is a medical comorbidity. A peripheral nerve block, typically femoral, helps pain', 'AANA Knee ch. 25'],
        ['ACL, all-inside', 'Less pain after surgery is an advantage in the trend to day surgery', 'AANA Knee ch. 27'],
        ['PCL reconstruction', 'Routinely outpatient unless a special circumstance needs a stay', 'AANA Knee ch. 29'],
        ['Tibial plateau fixation', 'Admitted for observation and pain control. An eminence avulsion can go home the same day', 'AANA Knee ch. 4'],
        ['Biceps tenodesis (shoulder)', 'Outpatient under an interscalene block with light sleep. Systolic pressure about 110 mm Hg', 'AANA Shoulder ch. 14'],
        ['Latarjet', 'Most patients go home the next morning after the X-rays are checked', 'AANA Shoulder ch. 17'],
        ['Suprascapular nerve release', 'Same day', 'AANA Shoulder ch. 18']
      ], 'Source: the chapters named in the last column. They describe practice, not rules.'),
      facts(
        ['After knee synovectomy: compressive dressing, partial weight bearing with crutches, ice, oral pain medicine, early therapy, and written home instructions that start active motion and quadriceps work at once.', 'AANA Knee ch. 2.'],
        ['A continuous passive motion machine is reasonable but not critical.', 'AANA Knee ch. 2.'],
        ['A nerve catheter at home depends on the patient’s maturity, reliability and support at home.', 'DeLee ch. 34.']
      ),
      link('/topic/scopy-positioning-guide', 'Positioning, tourniquet and anaesthesia', 'Leg holder, tourniquet and knee anaesthetic choices'),
      link('/topic/scopy-shoulder-positioning-guide', 'Shoulder positioning and brain safety', 'Beach chair pressure rules')
    ] },
    { id: 'blocks', title: 'Nerve blocks for the knee and shoulder', blocks: [
      facts(
        ['Regional anaesthesia can be the main anaesthetic or an addition to general anaesthesia. Nerve catheters can be used in or out of hospital with the right patient and teaching.', 'DeLee ch. 34.'],
        ['Compared with opioids, blocks give better pain control, less nausea, vomiting, itch and sedation, and earlier walking, shorter stays and a shorter rehab. Home nerve catheters cut unplanned admissions after ACL surgery.', 'DeLee ch. 34.'],
        ['Femoral nerve block: numbs the front of the thigh and knee, quadriceps, front capsule and the inner calf (saphenous). It is the common block for outpatient knee surgery. It does not remove all pain: the back and inner side can still hurt. Add a sciatic block with a hamstring graft or posterior surgery.', 'DeLee ch. 34.'],
        ['The saphenous block numbs the inner leg below the knee without quadriceps weakness. Combined sciatic and femoral catheters may weaken the leg and slow early rehab.', 'DeLee ch. 34.'],
        ['Interscalene block: covers C5 to C7, the whole shoulder joint, the cuff, the outer two thirds of the collarbone and the upper arm bone. It is weakest over C8 to T1 (inner upper arm and ulnar hand). Shoulder surgery can be done with it and no general anaesthetic, and the surgeon can keep checking nerve function in the beach chair.', 'DeLee ch. 34.'],
        ['Interscalene side effects: phrenic nerve block on that side almost always, hoarseness and Horner syndrome. They pass as the block wears off. Rare serious events are vertebral artery injection and high spinal.', 'DeLee ch. 34.'],
        ['Suprascapular block: used alone or with an axillary nerve block when interscalene is contraindicated. It supplies the cuff muscles except subscapularis, the glenoid and most of the capsule. Pneumothorax risk is very low.', 'DeLee ch. 34.'],
        ['A block may not cover the whole field or the retraction. Tourniquet times over 45 to 60 minutes can hurt even with a block. In a limb at risk of nerve injury or compartment syndrome, a block can hide the first 24 hours of examination.', 'DeLee ch. 34.']
      ),
      fig('scopy-dc-dl34_2', 'The brachial plexus. Roots C5 to T1 (right), trunks, divisions, cords and terminal nerves (left). The suprascapular nerve leaves the upper trunk. The axillary, musculocutaneous, radial, median and ulnar nerves are the terminal branches.', DEL34('34-2A', '371')),
      link('/topic/scopy-shoulder-anatomy-guide', 'Shoulder anatomy for the arthroscopist', 'Where the suprascapular and axillary nerves run')
    ], more: [
      facts(
        ['Absolute reasons not to block: patient refusal, cannot lie still, infection at the site, recent thrombolysis, an inexperienced operator. Relative: systemic infection, nerve disease, a clotting problem, unusual anatomy.', 'DeLee ch. 34.'],
        ['Ultrasound gives faster onset, better quality, less local anaesthetic and fewer blood-vessel punctures. No technique has been shown to cut nerve injury or toxicity.', 'DeLee ch. 34.'],
        ['Catheter infection risk seems higher after more than 48 hours of an axillary or femoral catheter. Infection after a spinal or epidural is about 1 in 40,000.', 'DeLee ch. 34.']
      )
    ] },
    { id: 'safety', title: 'Safety: toxicity, nerve injury, allergy', blocks: [
      facts(
        ['Local anaesthetic toxicity starts with ringing in the ears, a metallic taste, dizziness and light-headedness, then seizures and collapse. Half of cases appear within 50 seconds, and signs can come up to 60 minutes later.', 'DeLee ch. 34.'],
        ['Treat: stop injecting, protect the airway, treat seizures, and give lipid emulsion for a major reaction. Tell the nearest centre with cardiac bypass if there is complete collapse.', 'DeLee ch. 34.'],
        ['Nerve injury after blocks: permanent injury is rare (about 1 in 15,000 for peripheral nerve blocks). Short-term tingling or numbness occurs in 1 to 3%, most after interscalene blocks.', 'DeLee ch. 34.'],
        ['Anaphylaxis occurs in about 1 in 10,000 to 20,000 anaesthetics. The usual causes are muscle relaxants, latex and antibiotics. Stop the drug, give 100% oxygen, epinephrine, an antihistamine and a steroid, tilt the head down, and stop the surgery.', 'DeLee ch. 34.'],
        ['Parsonage-Turner syndrome (brachial plexus neuritis) is rare. It can follow surgery or a block and is a diagnosis of exclusion. In one review of 99 patients about 90% recovered fully, sometimes slowly over up to 3 years. A smaller study found 50% had lasting deficits.', 'DeLee ch. 34.']
      ),
      warn('Maximum local anaesthetic doses are your anaesthetist’s job, not the surgeon’s. The book’s figures are in the Detailed view of this part, for reference only.')
    ], more: [
      table('Maximum doses quoted in DeLee ch. 34', ['Drug', 'Plain', 'With epinephrine'], [
        ['Bupivacaine', '3 mg per kg', ''],
        ['Ropivacaine', '3 mg per kg', ''],
        ['Lidocaine', '4.5 mg per kg', '7 mg per kg'],
        ['Mepivacaine', '300 mg', '500 mg']
      ], 'Source: DeLee & Drez ch. 34. Epinephrine 1:200,000 lengthens the block by about 200%. A stronger mix gives no extra benefit (DeLee ch. 34).'),
      facts(
        ['Lipid emulsion for a major toxic reaction: 1.5 mL per kg bolus, then 0.25 mL per kg per minute, continued for 10 minutes after the circulation is stable.', 'DeLee ch. 34, citing the ASRA practice advisory.']
      )
    ] },
    { id: 'before', title: 'Before surgery: who is not a simple day case', blocks: [
      facts(
        ['Obstructive sleep apnoea affects up to a quarter of people and most are undiagnosed. Opioids, sedatives and muscle relaxants make it worse after surgery. Limit narcotics, benzodiazepines and general anaesthesia, and teach the patient.', 'DeLee ch. 34.'],
        ['Screen with STOP-BANG: Snoring, Tired, Observed apnoea, high Pressure, BMI over 35, Age over 50, Neck over 40 cm, male Gender. One point per yes. In 746 surgical patients the chance of moderate or severe apnoea rose from 0.36 at a score of 3 to 0.60 at a score of 7.', 'DeLee ch. 34, Fig. 34-1.'],
        ['Asthma: have it well controlled before elective surgery. Airway handling under general anaesthesia may trigger bronchospasm, so avoiding intubation can help.', 'DeLee ch. 34.'],
        ['Diabetes: low sugar can be masked by sedation or general anaesthesia, and high sugar after surgery raises wound infection and slows healing.', 'DeLee ch. 34.'],
        ['A history of difficult intubation, or a high aspiration risk such as reflux, are reasons to avoid general anaesthesia.', 'DeLee ch. 34.'],
        ['Hypertrophic cardiomyopathy is the commonest cause of sudden cardiac death in young athletes (about 1 in 500). Withhold medical clearance until a cardiologist has seen anyone with suggestive symptoms or history.', 'DeLee ch. 34.']
      ),
      table('Clots after arthroscopy', ['Point', 'What the chapter says'], [
        ['Routine blood thinners', 'Current recommendations discourage routine use after arthroscopic procedures unless the patient has risk factors'],
        ['Risk factors', 'Cancer, a previous clot, prolonged immobility, a clotting tendency'],
        ['Compression devices', 'Consensus suggests possible benefit with little harm'],
        ['ACL surgery', '90-day DVT and PE rates were far lower than after major orthopaedic surgery']
      ], 'Source: DeLee & Drez ch. 34, citing the ACCP 2012 guideline.')
    ] },
    { id: 'pain', title: 'Pain control at home', blocks: [
      facts(
        ['Orthopaedic patients have the highest rate of pain after day surgery. Poor pain control delays recovery and rehab and causes unplanned admissions.', 'DeLee ch. 34.'],
        ['Acetaminophen has few side effects. The concern is liver injury, so keep the day total within 4 g. In severe liver disease or chronic heavy alcohol use, the book says 1 g three times a day is safe. Warn patients not to add plain acetaminophen to combination tablets.', 'DeLee ch. 34.'],
        ['Anti-inflammatory drugs reduce the opioid dose and its side effects. For most sports procedures they are an excellent opioid-sparing addition. The book notes concern about bleeding, kidney function and, after spinal fusion, bone healing.', 'DeLee ch. 34.'],
        ['Opioids are the mainstay but cause breathing depression, sedation, nausea, constipation, itch and difficulty passing urine. These cause unplanned admissions and can be lethal in sleep apnoea or lung disease.', 'DeLee ch. 34.'],
        ['After a long-acting block, counsel the patient before discharge and make sure an effective oral plan is in hand.', 'DeLee ch. 34.']
      ),
      pearl('Pain control is part of the discharge plan, not an afterthought: block, tablets, ice and written instructions together.')
    ] },
    { id: 'map', title: 'Where to read about problems and recovery', blocks: [
      link('/topic/scopy-complications-ligament-guide', 'Knee: ACL and ligament surgery problems', 'Stiffness, graft failure, infection, fibrosis'),
      link('/topic/scopy-complications-nerve-vessel-guide', 'Knee: nerve and vessel injuries', 'Saphenous, peroneal, popliteal and others'),
      link('/topic/scopy-shoulder-complications-guide', 'Shoulder: complications by operation', 'Risk numbers, nerve map, heat damage'),
      link('/topic/scopy-septic-washout-guide', 'A septic joint', 'Washout, antibiotics and a second look'),
      link('/topic/scopy-fluid-guide', 'Fluid, pump and swelling', 'Fluid that escapes into the tissues'),
      link('/topic/scopy-rehab-meniscus-guide', 'Knee: after meniscus surgery', 'Trim, repair, root and transplant'),
      link('/topic/scopy-rehab-acl-guide', 'Knee: after ACL surgery', 'Phases and criteria'),
      link('/topic/scopy-rehab-other-guide', 'Knee: PCL, multiligament, cartilage, patella', 'One table by operation'),
      link('/topic/scopy-return-sport-guide', 'Knee: return to sport', 'What the books say about testing'),
      link('/topic/scopy-rehab-shoulder-guide', 'Shoulder: rehab by operation', 'Cuff, instability, biceps and the rest'),
      link('/topic/scopy-throwing-guide', 'Shoulder: return to throwing', 'The four phases')
    ] }
  ]
});
