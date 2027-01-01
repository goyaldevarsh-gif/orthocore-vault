import { APLEY_FIG as APLEY, MCRAE_FIG } from '../courtesy';
import { cards, dodont, ifthen, link, p, pack, quickFig, sequence, table, warn } from './kit';

const MAP = 'Courtesy: OrthoCore Vault order list. Each row is taken from the linked page; its sources are on that page.';

/** Gap pages: the order lists a resident writes on the ward. Compiled from pages already in the app; unsourced items are marked "source to confirm". */
export const arthroplastyPostopOrders = pack({
  id: 'arthroplasty-postop-orders-guide', title: 'Post-op Orders After TKR and THR: What to Write', place: 'perioperative', updated: '2027-01-01',
  summary: 'One list of the orders after a knee or hip replacement: watch, pain, clots, antibiotics, blood, moving, film, discharge, with the page that holds the detail',
  aliases: ['post op orders TKR', 'post op orders THR', 'post operative orders arthroplasty', 'orders after knee replacement', 'orders after hip replacement', 'post op plan joint replacement', 'discharge advice after THR', 'discharge advice after TKR', 'first day after knee replacement', 'what to write after TKR', 'ward orders arthroplasty', 'post op day 1 TKR', 'post op day 1 THR'],
  badges: ['Order list', 'ERAS 2020', 'NICE NG89', 'AABB 2023'],
  basis: 'Compiled from the pages on clots (NICE NG89, PEPPER 2026), antibiotics (ICM 2025), blood (AABB 2023, AAHKS 2018), ERAS and blocks (ERAS Society 2020, PROSPECT), and rehabilitation (APTA 2020, Campbell, Scott). Items without a source are marked',
  tagline: 'Write the orders in the same order every time: watch, pain, clots, antibiotics, blood, move, film, home.',
  stats: [
    ['Day 0', 'Stand and walk on the day of surgery, if able', 'ok', 'ERAS Society 2020: mobilise as early as the patient is able. Rehab page: day 0 to 1, stand, walk, ankle pumps.'],
    ['Below 7 or 8', 'Haemoglobin (g/dL) at which blood is usually given; 8 for orthopaedic surgery or heart disease', 'warn', 'AABB 2023, on the blood page. Treat the patient, not only the number.'],
    ['Day 5 to 7', 'A wet wound at this time needs a surgeon, not a tablet', 'danger', 'Antibiotics page.'],
    ['Write the end date', 'Clot prevention: drug, dose, first dose and last day', 'info', 'Clots page: most errors happen at discharge, when nobody knows who stops it.']
  ],
  look: ['Nerves and pulses of the limb', 'Wound and dressing', 'Calf: swollen one side?', 'Haemoglobin the next morning'],
  act: [
    ['Use one order list for every patient and change the lines that differ.', 'A fixed order stops a missed line, such as the last day of the clot drug.'],
    ['Write the clot plan with an end date before the patient leaves.', 'Clots page.']
  ],
  flags: [
    ['Breathless, chest pain, fast pulse: treat as a lung clot until shown otherwise.', 'Clots page: oxygen, CT of the lung arteries, talk to the physician.'],
    ['Tight thigh, falling Hb and a weak foot after THR: a haematoma on the nerve. Theatre, not a third unit of blood.', 'Blood page.']
  ],
  numbers: ['Hb: transfuse below 7, or 8 in orthopaedic or heart patients (AABB 2023)', 'Cefazolin repeat in theatre after 2 to 5 hours', 'Pump: up to 18 hours a day'],
  key: [
    ['This page holds no new medical rules. It lists the orders and sends you to the page with the reason and the source.', 'Every row names its page.'],
    ['Lines marked “source to confirm” are usual practice that none of our sources states. Use your unit protocol.', 'We do not invent doses.'],
    ['Aspirin, low molecular weight heparin or rivaroxaban: choose by the patient, and write the last day.', 'Clots page (PEPPER 2026, CRISTAL 2022, NICE NG89).']
  ],
  glance: [
    sequence('Order list, in this order', 'Watch', 'Pain', 'Clots', 'Antibiotic', 'Blood', 'Move', 'Film', 'Home'),
    cards('Where the detail is', ['Syringe', 'Clots', 'Drug, first dose, last day', 'info'], ['Droplet', 'Blood', 'Hb, tranexamic acid, transfusion', 'info'], ['Activity', 'Rehab', 'Week by week, positions to avoid', 'ok'], ['ShieldCheck', 'Infection', 'Drug, repeat, wet wound', 'warn']),
    dodont(['Write the last day of the clot drug', 'Write the aids and what weight is allowed', 'Tell the patient when to call'], ['Use the same drug for every patient without asking who this is', 'Leave the dressing open and touch it daily without a reason', 'Send home without a phone number that is answered'])
  ],
  mistakes: [
    ['No end date for the clot drug', 'Nobody stops it, or it stops too early.', 'Write drug, dose, first dose and last day (clots page).'],
    ['Transfusion by the number alone', 'Blood is given to a well patient, or withheld from one with chest pain.', 'Look at the patient and at the threshold (blood page).'],
    ['A wet wound at day 5 to 7 is treated with tablets', 'A deep infection is hidden.', 'Ask the surgeon to look; do not start antibiotics before samples (infection pages).']
  ],
  from: 'Orders taken from the clots, antibiotics, blood, ERAS and rehabilitation pages; see each page for sources.',
  refs: ['nice-ng89', 'pepper-2026', 'icm-2025-nordic', 'aabb-2023', 'wainwright-2020-eras', 'prospect-tka-2022', 'prospect-tha-2026', 'apta-tka-2020', 'campbell-2021-ch3', 'scott-tka-3e-ch14', 'esaic-esra-2022'],
  verify: [
    'Compiled from pages already in the app. Nothing is new except the layout. Check each number on its own page.',
    'Lines marked “source to confirm” are not stated in our sources: what to write for fluids, drain, urinary catheter, diet restart, observation frequency, and the number of physiotherapy sessions. Use your unit protocol.',
    'Clot drug: the page gives both trials and NICE. The choice for a patient is the surgeon’s and the physician’s.',
    'Antibiotic after surgery: the ICM 2025 statement says there is not enough proof for days of tablets in high-risk patients (limited). Follow your unit protocol.'
  ],
  parts: [
    { id: 'orders', title: 'The order list', refs: ['wainwright-2020-eras', 'nice-ng89', 'icm-2025-nordic', 'aabb-2023', 'apta-tka-2020', 'campbell-2021-ch3'], blocks: [
      quickFig('apley-12-2', 'The pyramid: for one fatal lung clot there are many that nobody notices.', APLEY('12.2', '322')),
      p('Write these lines for every patient. The third column is the page that gives the reason and the source.'),
      table('Post-operative order list', ['Order', 'What to write', 'Detail'], [
        ['Watch', 'Nerves and pulses of the limb, wound and dressing, calf. Observation interval: source to confirm (unit protocol).', 'Ready to go home checklist; Clots page'],
        ['Pain', 'Paracetamol with an NSAID or COX-2 drug and few opioids, with a nerve block where your unit uses one. Check kidneys, stomach and heart before the NSAID. Doses: source to confirm (unit protocol).', 'ERAS and nerve blocks; Drug safety checklist'],
        ['Clots', 'Ankle pumps ten times every hour; out of bed on day 0; a pump worn up to 18 hours a day; first drug dose when the wound is dry (LMWH and Xa tablets mostly after 12 to 24 hours, and after the spinal anaesthetic hours); drug, dose and last day written. High risk if the Caprini score is above 2.', 'Clots After TKR and THR'],
        ['Antibiotic', 'Cefazolin before the cut and repeated in theatre after 2 to 5 hours. Days of tablets after surgery: not proven (ICM 2025, limited). A wet wound after 5 to 7 days goes to the surgeon.', 'Antibiotics and Infection Prevention'],
        ['Blood', 'Hb the next morning. Tranexamic acid is given around the operation. Above 8 and well: eat, walk, iron. Around 8 and dizzy: fluid first, then think of one unit. Below 8 with heart disease or chest pain: one unit, then examine and measure again.', 'Blood: Lose Less, Give Less'],
        ['Move', 'Day 0 to 1: stand, walk, ankle pumps. Knee: heel on a roll, straight leg raise, full straightening, about 90° in the first two weeks. Hip: walk, abduction standing, no straight leg raise, and the positions to avoid for your approach. CPM is not used for a usual first TKR (APTA 2020).', 'Rehab After TKR and THR'],
        ['Film', 'X-ray after surgery, seen by the team before discharge.', 'X-ray After TKR; Read the X-ray After THR'],
        ['Home', 'Pain controlled on tablets; walks with an aid and manages toilet and stairs; eats, drinks, passes urine; dry wound; clot plan, old medicines, dates and implant names written; when to call and a phone that is answered.', 'Ready to go home checklist']
      ], MAP),
      warn('Fluids, drain, urinary catheter, diet restart and how often to observe are not in our sources. Write them by your unit protocol. Source to confirm.'),
      link('/topic/arthroplasty-vte-guide', 'Clots After TKR and THR'),
      link('/topic/arthroplasty-antibiotics-guide', 'Antibiotics and Infection Prevention'),
      link('/topic/blood-management-guide', 'Blood: Lose Less, Give Less'),
      link('/topic/anaesthesia-eras-guide', 'ERAS and Nerve Blocks'),
      link('/topic/arthroplasty-rehab-guide', 'Rehab After TKR and THR'),
      link('/topic/tkr-postop-xray-guide', 'X-ray After TKR'),
      link('/topic/thr-postop-xray-guide', 'Read the X-ray After THR'),
      link('/checklists/safe-discharge', 'Ready to go home: checklist'),
      link('/checklists/rehab-order-checklist', 'What to write in a rehab order')
    ] },
    { id: 'call', title: 'Call the surgeon when', refs: ['nice-ng89', 'aabb-2023', 'icm-2025-nordic'], blocks: [
      ifthen('Which one, and when', [
        ['Breathless, chest pain, fast pulse', 'Treat as a lung clot: oxygen, CT of the lung arteries, talk to the physician.'],
        ['Whole calf swollen, new, painful, on one side', 'Ultrasound today.'],
        ['Thigh blue and very swollen', 'Emergency.'],
        ['Tight thigh, falling Hb and a weak foot after a THR', 'Haematoma on the nerve: a case for theatre.'],
        ['Hb falls again after a transfusion', 'It is still bleeding: look for it.'],
        ['Wet wound after 5 to 7 days', 'A surgeon looks at it; no tablet first.'],
        ['Cannot lift the straight leg after TKR', 'Think of the quadriceps or patellar tendon.'],
        ['Short or turned leg, sudden pain or a fall after THR', 'Dislocation or fracture: film and call.']
      ], 'Clots, blood, antibiotics and rehabilitation pages.'),
      link('/topic/tkr-complications-guide', 'TKR Complications'),
      link('/topic/thr-complications-guide', 'THR Complications: Early to Late'),
      link('/topic/instability-dislocation-guide', 'Instability and Dislocation')
    ] }
  ]
});

export const fracturePreopOrders = pack({
  id: 'trauma-preop-orders-guide', title: 'Before Fracture Surgery: Pre-op Orders and Timing', place: 'traumaDuty', updated: '2027-01-01',
  summary: 'What to do and write before the patient goes to theatre for a fracture: urgent or not, limb supported, pain, antibiotic, clots, skin, marking, consent, with the page for each',
  aliases: ['pre op orders fracture', 'pre operative orders hip fracture', 'pre op orders for fracture surgery', 'admission orders fracture', 'before fracture surgery', 'pre op checklist fracture', 'pre op orders hip fracture', 'pre op orders femur', 'fracture admission orders', 'how soon to operate fracture', 'timing of fracture surgery', 'what to do before surgery fracture'],
  badges: ['Order list', 'Rockwood', 'McRae', 'Swiss guideline'],
  basis: 'Compiled from the pages on casualty (McRae ch. 2), VTE after fracture (Rockwood ch. 26), antibiotic prophylaxis (Swiss guideline 2016), hip fracture timing (Rockwood ch. 53 and 54, McRae ch. 17, Handbook of Fractures 6e), the soft tissue page and the OT pages. Items without a source are marked',
  tagline: 'Before theatre: is it urgent, is the limb safe, is the patient ready, is the site marked. Write each as an order.',
  stats: [
    ['24 to 36 h', 'Hip fracture: as soon as the patient is optimised; Rockwood prefers within 24 hours and no later than 36', 'warn', 'Hip fracture page, cross-check with Rockwood and Green 10e. McRae gives 24 to 48 hours.'],
    ['On admission', 'Antibiotic for a grade 1 or 2 open fracture; repeat before surgery if delayed more than 3 hours; 24 hours in total', 'danger', 'Antibiotic prophylaxis page (Swiss guideline 2016).'],
    ['Mechanical at once', 'Clot prevention in hip, pelvis, acetabulum and spine fractures; drug when bleeding risk allows', 'info', 'VTE page, Rockwood ch. 26, Algorithm 26-1.'],
    ['30 to 60 min', 'Antibiotic before tourniquet inflation', 'info', 'Antibiotic prophylaxis page.']
  ],
  look: ['Is it urgent: open, cold, tight, dislocated, bleeding?', 'Nerves and pulses, written down before surgery', 'Skin: blisters, swelling, wounds'],
  act: [
    ['Write side, site and the fracture on the order, and mark the site.', 'Landmark page: wrong-site surgery is preventable.'],
    ['Write the antibiotic and the time.', 'Antibiotic prophylaxis page.'],
    ['Write the clot plan.', 'VTE page.']
  ],
  flags: [
    ['Cold limb, tense limb, open wound, dislocated joint or unstable pelvis: this does not wait for a list.', 'Call page for the problem first (on-call page).'],
    ['Swollen limb with blisters: the skin decides the timing.', 'Soft tissue page.']
  ],
  numbers: ['Hip fracture: 24 to 36 hours', 'Open fracture grade 1 or 2: antibiotic on admission, 24 hours in total', 'Tourniquet: antibiotic 30 to 60 minutes before inflation'],
  key: [
    ['Separate the urgent from the list. The urgent problems have their own pages; the list is for the rest.', 'On-call page.'],
    ['Write the limb’s nerves and pulses before surgery.', 'A deficit found after surgery is otherwise taken as caused by the operation.'],
    ['Lines marked “source to confirm” are usual practice our sources do not state: fasting time, blood tests, group and save, and stopping anticoagulants. Use your unit protocol.', 'We do not invent numbers.']
  ],
  glance: [
    sequence('Pre-op order list', 'Urgent?', 'Limb supported', 'Pain', 'Antibiotic', 'Clots', 'Skin', 'Mark and consent', 'Theatre'),
    cards('Open the page for the problem', ['Siren', 'Urgent', 'Open, cold, tight, dislocated, bleeding', 'danger'], ['Bandage', 'Limb', 'Splint, traction, slab', 'info'], ['Syringe', 'Drugs', 'Antibiotic, clots, pain', 'warn'], ['CircleCheck', 'Site', 'Mark, consent, film', 'ok']),
    dodont(['Write nerves and pulses before surgery', 'Write the antibiotic and the time', 'Mark the site with the patient awake'], ['Leave a blistered limb without a plan for the skin', 'Write the clot drug with no end date', 'Assume a unit rule is a source'])
  ],
  mistakes: [
    ['Neurovascular status not written before surgery', 'A deficit found afterwards is blamed on the operation.', 'Write it, side by side, in the admission notes.'],
    ['Antibiotic time not written', 'It is given late or twice.', 'Write drug and time (antibiotic prophylaxis page).'],
    ['Surgery timed by the list, not by the skin or the patient', 'Blisters or an unoptimised patient make the operation worse.', 'Hip: optimise, then operate within 24 to 36 hours; swollen limb: wait for the skin or bridge with a fixator (soft tissue page).']
  ],
  from: 'Order list taken from the casualty, VTE, antibiotic, soft tissue, hip fracture and OT pages; see each page for sources.',
  refs: ['mcrae4-c2', 'rg10-ch26', 'swiss-ims-2016', 'rg10-ch53', 'koval-hof6', 'mcrae4-c17'],
  verify: [
    'Compiled from pages already in the app. Check each number on its own page.',
    'Not stated in our sources, so marked source to confirm: fasting time, blood tests and cross-match, when to stop anticoagulants, urinary catheter, and who signs the consent. Use your unit protocol.',
    'Hip fracture timing differs between sources (Rockwood within 24 hours and no later than 36; McRae 24 to 48 hours). The page shows both.',
    'The Swiss prophylaxis doses are from that guideline; check them against your local antibiogram.'
  ],
  parts: [
    { id: 'orders', title: 'The pre-op order list', refs: ['mcrae4-c2', 'swiss-ims-2016', 'rg10-ch26', 'rg10-ch53'], blocks: [
      quickFig('tr-haem-sources', 'The five places a trauma patient can bleed: chest, belly, retroperitoneum (pelvis), thighs, and the floor.', MCRAE_FIG(2, 'Management of the injured patient', '2.1', '23')),
      p('First decide whether the problem is urgent. If it is, open its page now. If not, write this list.'),
      table('Pre-operative order list', ['Order', 'What to write', 'Detail'], [
        ['Urgent?', 'Open wound, cold or pulseless limb, tense limb, dislocated joint, unstable pelvis with bleeding, neck or back injury: open the page for it first.', 'On Call in Casualty'],
        ['Side, site, fracture', 'Side, bone, type of fracture, and the film with the side marked; mark the site with the patient awake.', 'Mark the Landmarks; OT Ethics and Discipline'],
        ['Nerves and pulses', 'Write what was found before surgery.', 'Nerve Injury; Cold Limb'],
        ['Limb support', 'Splint, slab or traction until theatre, with a check of the skin under it.', 'Ward and Wound Map; Traction'],
        ['Pain', 'Casualty pain relief and a local block where suitable. Doses: source to confirm (unit protocol).', 'Casualty Pain Relief and Local Blocks'],
        ['Antibiotic', 'Implants: cefazolin 1 g, cefuroxime 1.5 g or cefamandole 2 g at induction. Tourniquet: 30 to 60 minutes before inflation. Grade 1 or 2 open fracture: on admission, repeat before surgery if delayed more than 3 hours, 24 hours in total. Grade 3: early empirical treatment for 3 days. Severe cephalosporin allergy or MRSA carrier: vancomycin, ask an infection specialist.', 'Preventing Infection: Antibiotic Prophylaxis'],
        ['Clots', 'Hip, pelvis, acetabulum or spine fracture without bleeding risk: mechanical cover at once, LMWH or aspirin at least 28 days. With bleeding risk: mechanical now, drug when the risk falls. Lower limb injury, intermediate risk: mechanical in hospital, LMWH or aspirin at least 14 days. Isolated arm or foot fracture without risk factors: none.', 'VTE and Fat Embolism After Fracture'],
        ['Skin', 'Blisters, swelling, wounds and abrasions at the operation site; decide when the skin allows the incision.', 'Soft Tissue Injury'],
        ['Timing', 'Hip fracture: optimise the patient, then operate; Rockwood within 24 hours and no later than 36 (McRae 24 to 48). Other fractures: by the fracture page.', 'Hip Fracture; the fracture page'],
        ['Implant and approach', 'Which implant and which approach, with the instruments for it.', 'Which Implant for Which Fracture; Approaches'],
        ['Consent and films', 'Consent for the operation and the implant; complete films with the joint above and below.', 'The fracture page'],
        ['Medicines, fasting, bloods', 'Regular medicines, blood thinners, fasting and blood tests. Source to confirm (unit protocol and anaesthetist).', 'Not in our sources']
      ], MAP),
      warn('Fasting time, blood tests and cross-match, and when to stop anticoagulants are not in our sources. Write them by your unit protocol and the anaesthetist. Source to confirm.'),
      link('/topic/trauma-on-call-guide', 'On Call in Casualty'),
      link('/topic/trauma-open-fracture-guide', 'Open Fracture: The First Hours'),
      link('/topic/trauma-ot-landmarks-guide', 'Mark the Landmarks'),
      link('/topic/trauma-ot-discipline-guide', 'OT Ethics and Discipline'),
      link('/topic/trauma-implant-by-fracture-guide', 'Which Implant for Which Fracture'),
      link('/topic/trauma-soft-tissue-guide', 'Soft Tissue Injury'),
      link('/topic/inf-prophylaxis-guide', 'Preventing Infection: Antibiotic Prophylaxis'),
      link('/topic/trauma-vte-fat-embolism-guide', 'VTE and Fat Embolism After Fracture'),
      link('/topic/trauma-after-surgery-map-guide', 'After Fracture Surgery: Orders, Rehab and Follow-up Map')
    ] },
    { id: 'urgent', title: 'Which one, and when: urgent or list?', refs: ['mcrae4-c2', 'rg10-ch53'], blocks: [
      ifthen('Which one, and when', [
        ['Cold or pulseless limb, or a mangled limb', 'Limb-threat page now; this does not wait for a list.'],
        ['Tense limb, pain on passive stretch', 'Compartment syndrome page now.'],
        ['Open wound over a fracture', 'Open fracture page: antibiotic on admission, debridement, cover.'],
        ['Dislocated joint', 'The dislocation page for that joint: reduce, then recheck nerves and pulses.'],
        ['Unstable pelvis with bleeding', 'Pelvic binder page.'],
        ['Hip fracture', 'Optimise the patient and operate as soon as possible: Rockwood within 24 hours and no later than 36.'],
        ['Swollen limb with blisters', 'The skin decides the timing; see the soft tissue page.'],
        ['Other fracture, patient well', 'By the fracture page: the order list above, then the list.']
      ], 'On-call, open fracture, hip fracture and soft tissue pages.'),
      link('/topic/trauma-limb-threat-guide', 'Cold Limb, Mangled Limb, Signpost Injuries'),
      link('/topic/trauma-compartment-guide', 'Acute Compartment Syndrome'),
      link('/topic/trauma-pelvic-binder-guide', 'Pelvic Binder and Pelvic Bleeding'),
      link('/topic/trauma-dislocation-reduction-guide', 'Dislocated Joint: Common Rules of Reduction'),
      link('/topic/trauma-hip-fracture-guide', 'Hip Fracture')
    ] }
  ]
});
