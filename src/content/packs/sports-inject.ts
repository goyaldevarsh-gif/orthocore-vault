import { APLEY_FIG, DELEE_SM_FIG } from '../courtesy';
import { cards, dodont, facts, fig, link, pack, quickFig, sequence, table, warn } from './kit';

void APLEY_FIG;
const D87 = (f: string, pg: string) => DELEE_SM_FIG(87, 'McMillan S, Buconi B, Montano M', f, pg);
const D5 = (f: string, pg: string) => DELEE_SM_FIG(5, 'Orthobiologics: Clinical Application of Platelet-Rich Plasma and Stem Cell Therapy', f, pg);

/* ------------------------------------------------------------------ which injection */
export const sportsInjectChoose = pack({
  id: 'sports-inject-choose-guide', title: 'Injections in Sports Medicine: Which One, and When', place: 'sportsInject', updated: '2026-12-24',
  summary: 'Steroid, local anaesthetic, hyaluronan and PRP by site: tendon, joint, bursa, tendon sheath and nerve. What the books say works for how long, where steroid is risky, and a checklist before any injection',
  aliases: ['steroid injection', 'corticosteroid injection', 'cortisone injection', 'knee injection', 'hyaluronic acid injection', 'viscosupplementation', 'PRP vs steroid', 'tennis elbow injection', 'frozen shoulder injection', 'trigger finger injection', 'carpal tunnel injection', 'bursitis injection', 'tendon rupture after steroid', 'injection checklist', 'local anaesthetic diagnostic injection', 'ultrasound guided injection'],
  badges: ['DeLee & Drez ch. 5, 106', 'Apley 10e'],
  basis: 'DeLee & Drez 4e ch. 5, 106 and ch. 111 with Apley and Solomon 10e (joint, shoulder, elbow, hand chapters)',
  tagline: 'Steroid gives short relief, not a cure, and it does not belong in or next to a load-bearing tendon. Hyaluronan is not recommended by Apley. PRP is promising for tennis elbow and unproven elsewhere.',
  stats: [
    ['Weeks to months', 'How long steroid relief lasts in knee osteoarthritis', 'info', 'Apley 10e, osteoarthritis chapter.'],
    ['12 weeks', 'Steroid benefit in tennis elbow started to wane at 12 weeks; PRP kept improving to a year', 'info', 'DeLee ch. 5: Peerbooms and colleagues, 100 patients.'],
    ['Ruptures', 'Documented after steroid injection around the patellar tendon', 'warn', 'DeLee ch. 106.']
  ],
  look: [
    ['Name the diagnosis and the structure first. Is it a tendon with load, a joint, a bursa, a tendon sheath or a nerve?', 'The choice of injection depends on the structure (table below).'],
    ['Ask what the injection will change. Pain relief, a diagnosis, or a bridge to rehab?', 'Apley: steroid is an adjunct to a course of therapy.']
  ],
  act: [
    ['Give an injection as an adjunct to loading and rehab, not instead of it.', 'Apley, osteoarthritis chapter: of value as an adjunct to physical therapy.'],
    ['Use a small dose into a limited area, after warning the patient.', 'Apley, foot chapter (heel pain): small dose, limited area, appropriate warnings.']
  ],
  flags: [
    ['Do not inject steroid into or beside the patellar tendon or the Achilles.', 'DeLee ch. 106: steroid limits the inflammatory phase of healing; ruptures documented.'],
    ['Never inject a hot, swollen, febrile joint before infection is excluded.', 'DeLee ch. 80: septic arthritis is febrile, with pain on passive range. General medical rule, no dose given here.']
  ],
  numbers: ['Hyaluronan: Apley says not recommended for osteoarthritis for lack of evidence', 'Local anaesthetic injection can also be a diagnostic test (Apley shoulder chapter)', 'No steroid doses are printed in the pages used, so none are given'],
  key: [
    ['A steroid injection treats the symptom for weeks to months and leaves the tendon as it was.', 'Apley and DeLee: short-term relief, higher recurrence in tennis elbow.'],
    ['Tendon sheaths, joints and bursae take steroid better than a tendon that bears load.', 'Apley: sheath and joint injections are standard; tendon injections are discouraged near load-bearing tendons by DeLee.'],
    ['PRP is not a single product, so trial results do not carry over from one preparation to another.', 'DeLee ch. 5: not all PRP is created equal.']
  ],
  glance: [
    cards('Which one', ['Pill', 'Steroid', 'Joint, tendon sheath, bursa, carpal canal. Short relief. Not into the tendon', 'warn'], ['Activity', 'PRP', 'Tennis elbow after 3 months of failed care. Mixed for other tendons', 'warn'], ['Shield', 'Local anaesthetic', 'Pain relief and as a diagnostic test', 'ok'], ['AlertTriangle', 'Hyaluronan', 'Apley: not recommended for knee OA', 'danger']),
    sequence('Before injecting', 'Diagnosis and structure', 'Infection and anticoagulant check', 'Explain the benefit, the short duration and the risks', 'Small dose, limited area', 'Pair with rehab'),
    dodont(['Use as an adjunct to rehab', 'Warn about tendon rupture', 'Record site and what was given'], ['Inject into the patellar tendon or Achilles', 'Repeat without a review', 'Promise a cure'])
  ],
  mistakes: [
    ['Injecting steroid into a painful patellar tendon for a quick fix', 'Steroid limits tendon healing and ruptures have followed.', 'Load the tendon (DeLee ch. 106).'],
    ['Offering steroid as the long-term answer for tennis elbow', 'Short-term relief, high recurrence, and the elbow was more likely to be painful later.', 'Activity change, eccentric loading, splint; PRP or surgery after failure (Apley and DeLee).'],
    ['Believing PRP is one proven treatment', 'Preparations differ in platelet and white-cell content, and trials used different ones.', 'Treat it as an option only where trials were positive (DeLee ch. 5).']
  ],
  from: 'DeLee & Drez 4e ch. 5 (Ma, Schaer, Hogan, Demange, Rodeo) and ch. 106; Apley and Solomon 10e osteoarthritis, shoulder, elbow, hand and foot chapters.',
  refs: ['delee-4e-ch5', 'delee-4e-ch106', 'apley10-ch14'],
  verify: [
    'No steroid, local anaesthetic or hyaluronan dose, volume or needle size is printed in the pages used. None are given. Use the local drug guide for doses.',
    'The books give no minimum interval between steroid injections. Apley says knee osteoarthritis injections can be repeated; no number is given.',
    'DeLee reports that an injection can be done under ultrasound for better localisation (ch. 111) but gives no technique.',
    'Apley contradicts itself on hyaluronan: one chapter says not recommended for lack of evidence, another says little long-term data. Both are shown.'
  ],
  parts: [
    { id: 'choose', title: 'Which one, and when', blocks: [
      quickFig('sp-prp-cuff-injection', 'PRP injected into the site of a rotator cuff repair under arthroscopic view: an 18-gauge needle (A) and the yellowish fluid injected at the repair (B). The book found no clear benefit for this use.', D5('5-3', '59')),
      table('Which one, and when', ['Site and problem', 'Steroid', 'Other options in the books'], [
        ['Tennis elbow', 'Short-term pain relief only. High recurrence. The elbow is more likely to be painful later (Apley)', 'PRP may be a reasonable option after 3 months of failed care (DeLee). Autologous blood may have a role (Apley)'],
        ['Patellar tendon', 'Avoid: ruptures documented (DeLee)', 'Loading first. PRP small studies mixed (DeLee)'],
        ['Achilles tendon', 'Avoid injecting the tendon', 'PRP showed no benefit over saline in two randomised trials (DeLee)'],
        ['Knee osteoarthritis', 'Relief for a few weeks to months. Can be repeated. Useful as an adjunct to physical therapy (Apley)', 'Hyaluronan: not recommended for lack of evidence (Apley). PRP similar to hyaluronan in one study, worse after 6 months'],
        ['Calcific tendinitis of the shoulder', 'Commonly used, but no conclusive evidence of calcium resorption (Apley)', 'Shock wave therapy is described (Apley)'],
        ['Frozen shoulder', 'Benefit debatable (Apley); little evidence for routine use in another passage', 'Manipulation under anaesthesia, distension or arthroscopic release in Apley'],
        ['Biceps tendinitis', 'If recovery is delayed after rest, heat and friction, a steroid injection helps (Apley)', 'Tenotomy or tenodesis for refractory cases'],
        ['Trigger finger / tendon sheath', 'Early cases relieved by injection into the sheath, with hand therapy (Apley)', 'Slit the sheath if resistant'],
        ['Carpal tunnel', 'Temporary relief and a useful diagnostic test. Durable for some (Apley)', 'Night splint. Decompression if it fails'],
        ['Heel pain / plantar fasciitis', 'Cautious: small dose, limited area, warn the patient (Apley)', 'Excising a spur is usually vain (Apley)']
      ], 'Source: DeLee & Drez ch. 5 and 106; Apley and Solomon 10e.')
    ], more: [
      facts(
        ['In 100 patients with chronic epicondylitis, 73% of the PRP group and 49% of the steroid group had a successful result at one year. The steroid benefit began to wane after 12 weeks.', 'DeLee ch. 5: Peerbooms and colleagues. The trial is the one the chapter reports.'],
        ['Ruptures after steroid injection around tendons are documented because steroid limits the inflammatory phase of healing.', 'DeLee ch. 106.'],
        ['Corticosteroid injections can give good relief for short periods (weeks to months). Apley suggests they can help a patient through a planned important event.', 'Apley, osteoarthritis chapter.']
      ),
      link('/checklists/sports-inject-before', 'Before any injection: checklist'),
      link('/topic/sports-epicondylitis-guide', 'Tennis and golfer’s elbow'),
      link('/topic/sports-patellar-tendinopathy-guide', 'Patellar tendinopathy')
    ] },
    { id: 'safety', title: 'Before you inject', blocks: [
      table('Before and after', ['Check', 'Why'], [
        ['The diagnosis and the structure', 'Different structures need different injections. A diagnostic local anaesthetic injection can confirm the source (Apley shoulder chapter)'],
        ['Infection and systemic illness', 'Septic arthritis is febrile with pain on passive range (DeLee ch. 80). Missing an inflammatory arthropathy, neuropathy or stress fracture is a listed pitfall (Apley)'],
        ['Tendon location', 'Avoid steroid in or beside load-bearing tendons (DeLee ch. 106)'],
        ['What the patient expects', 'Explain relief is temporary and rehab is needed (Apley)'],
        ['Dose and area', 'Small dose, limited area, appropriate warning (Apley)'],
        ['After the injection', 'Review. If it fails, think again about the diagnosis (DeLee ch. 106: question the diagnosis when pain persists)']
      ], 'Source: DeLee & Drez; Apley and Solomon 10e.')
    ], more: [
      warn('No doses are given on this page. They are not printed in the DeLee or Apley passages used, so they are left to the local drug guide.'),
      link('/checklists/sports-inject-before', 'Before any injection: checklist')
    ] },
    { id: 'steroid', title: 'What steroid does to tendon and joint', blocks: [
      table('What the books say', ['Point', 'Source'], [
        ['Steroid limits the inflammatory phase of tendon healing and ruptures are documented, notably the patellar tendon', 'DeLee ch. 106'],
        ['Short-term pain relief in tennis elbow, then a higher chance of long-term pain', 'Apley, tennis elbow'],
        ['Relief in knee osteoarthritis lasts weeks to months; repeat injections are possible', 'Apley, osteoarthritis'],
        ['Corticosteroid effect in calcific tendinitis: no conclusive evidence of resorption', 'Apley, shoulder'],
        ['A steroid injection near a tendon is best avoided. A tendon sheath injection is accepted for trigger finger', 'DeLee ch. 106; Apley, hand']
      ], 'Source: DeLee & Drez ch. 106; Apley and Solomon 10e.')
    ], more: [
      facts(
        ['Fluoroquinolone antibiotics are also linked with tendinitis, particularly of the Achilles. Ask about them in tendon pain.', 'DeLee ch. 110.'],
        ['Steroid injection history is a listed risk factor for patellar tendinopathy.', 'DeLee ch. 106, Box 106-1.']
      )
    ] }
  ]
});

/* ------------------------------------------------------------------ PRP and biologics */
export const sportsPrp = pack({
  id: 'sports-prp-biologics-guide', title: 'PRP and Stem Cells: What the Evidence Shows by Condition', place: 'sportsInject', updated: '2026-12-24',
  summary: 'What platelet-rich plasma is, why preparations differ, and the trial results for tennis elbow, patellar and Achilles tendon, cuff repair, ACL, cartilage, meniscus and muscle; plus bone marrow and skin-derived cell therapy',
  aliases: ['PRP', 'platelet rich plasma', 'platelet-rich fibrin matrix', 'stem cell injection', 'bone marrow aspirate', 'mesenchymal stem cells', 'tenocyte injection', 'leukocyte rich PRP', 'biologics', 'orthobiologics', 'PRP tennis elbow', 'PRP knee', 'PRP Achilles', 'PRP hamstring'],
  badges: ['DeLee & Drez ch. 5'],
  basis: 'DeLee & Drez 4e ch. 5, Orthobiologics (Ma, Schaer, Hogan, Demange, Rodeo)',
  tagline: 'PRP is not one thing. Positive for tennis elbow after failed care, mixed for patellar tendon, negative for Achilles, unproven for cuff, ACL, cartilage and muscle.',
  stats: [
    ['1,000,000/µL', 'Platelet concentration in 5 mL: one working definition of PRP (normal 150,000–350,000)', 'info', 'DeLee ch. 5.'],
    ['16+', 'Commercial PRP systems, each with different platelet and white-cell content', 'warn', 'DeLee ch. 5, Table 5-1.'],
    ['70% / 100%', 'Of growth factors released within 10 minutes and within 1 hour of activation', 'info', 'DeLee ch. 5.']
  ],
  look: [
    ['Ask which PRP, whose product, and what white-cell content. Leukocyte-rich PRP gave a larger short-term inflammatory response than leukocyte-poor.', 'DeLee ch. 5.'],
    ['Match the condition to the trial result before offering it (table below).', 'DeLee ch. 5.']
  ],
  act: [
    ['Offer PRP for tennis elbow only after at least 3 months of failed conservative care.', 'DeLee ch. 5: Mishra, 230 patients, failed at least 3 months.'],
    ['For other tendons, say plainly that results are mixed and that loading is the proven base.', 'DeLee ch. 5.']
  ],
  flags: [
    ['After Achilles rupture repair, one trial found a worse patient-reported score with PRP.', 'DeLee ch. 5: Schepull and colleagues, 30 patients.'],
    ['After cuff repair, platelet-rich fibrin matrix may have a negative effect on healing in one trial.', 'DeLee ch. 5: Rodeo and colleagues, odds ratio 5.8 for a repair defect at 12 weeks.']
  ],
  numbers: ['Mishra: pain improvement at 24 weeks 71.5% with PRP and 56.1% in controls', 'Peerbooms: 73% of the PRP group vs 49% of the steroid group successful at 1 year', 'ACL graft maturation: PRP may speed MRI maturation by 20–30% with no better knee function at 6 months'],
  key: [
    ['PRP results depend on the preparation, and most trials never measured it.', 'DeLee ch. 5.'],
    ['The results are condition specific. Tennis elbow is the best-supported use.', 'DeLee ch. 5.'],
    ['Stem cell therapy has little clinical data in sports medicine and cannot be optimised in the US because cells may not be manipulated.', 'DeLee ch. 5.']
  ],
  glance: [
    cards('Evidence by site', ['Activity', 'Tennis elbow', 'Promising after failed care', 'ok'], ['Layers', 'Patellar tendon', 'Small studies improved, mixed overall', 'warn'], ['AlertTriangle', 'Achilles', 'No benefit over saline in two trials', 'danger'], ['Shield', 'Cuff, ACL, meniscus, muscle', 'Unproven or negative', 'warn']),
    sequence('How it is made', 'Blood drawn with anticoagulant', 'Spun in a centrifuge', 'Plasma with platelets separated', 'Activated (calcium chloride or thrombin)', 'Injected into the site'),
    dodont(['Know the preparation', 'Offer it as an adjunct to loading', 'Explain that the evidence is mixed'], ['Claim a cure', 'Use it routinely after tendon repair', 'Mix up leukocyte-rich and leukocyte-poor results'])
  ],
  mistakes: [
    ['Quoting one PRP trial as if it covered every PRP', 'Systems differ in platelet capture, spin steps, volume and white-cell content.', 'Name the preparation and the trial (DeLee ch. 5).'],
    ['Using PRP in routine tendon repair', 'Cuff and Achilles repair trials showed no benefit or harm in some outcomes.', 'Keep it for research use or a clear indication (DeLee ch. 5).'],
    ['Telling patients a bone marrow injection is a stem cell treatment with proven results', 'Marrow concentrate has few mesenchymal stem cells (about 10–100 per million nucleated cells).', 'Describe the evidence as limited (DeLee ch. 5).']
  ],
  from: 'DeLee & Drez 4e ch. 5 (Ma, Schaer, Hogan, Demange, Rodeo), Tables 5-1 to 5-3 and Figs. 5-1 to 5-4.',
  refs: ['delee-4e-ch5'],
  verify: [
    'DeLee ch. 5 is from 2015. Newer trials of PRP in knee osteoarthritis and tendinopathy exist but were not in an opened source, so none is quoted.',
    'The chapter gives no injection volumes, number of injections or timing. None are given.',
    'Most trial numbers are quoted second-hand through the chapter, not from the original papers.'
  ],
  parts: [
    { id: 'what', title: 'What PRP is', blocks: [
      quickFig('sp-prp-preparation', 'PRP preparation: blood drawn into a double syringe (A), spun in a centrifuge (B), the buffy coat with platelets and white cells separated from red cells (C), and the plasma fraction extracted (D).', D5('5-2', '57')),
      fig('sp-prp-factors-tissue', 'What the components of PRP do to the tissues around a joint: growth factors act on fibroblasts, osteoblasts, chondrocytes and the meniscus, while leukocytes bring inflammatory and catabolic signals.', D5('5-1', '56'))
    ], more: [
      facts(
        ['Platelets store growth factors in alpha granules: PDGF, TGF-β1, IGF, bFGF, VEGF and others, each with different effects on cell growth, blood vessels and matrix.', 'DeLee ch. 5, Table 5-2.'],
        ['Leukocyte-rich PRP is linked to catabolic cytokines (interleukin-1β, tumour necrosis factor-α, metalloproteinases).', 'DeLee ch. 5.'],
        ['Whole blood is mixed with an anticoagulant, spun, and the platelet-rich layer activated with calcium chloride or thrombin.', 'DeLee ch. 5.']
      )
    ] },
    { id: 'evidence', title: 'The evidence, condition by condition', blocks: [
      table('Which one, and when', ['Condition', 'What the trials found', 'Reading'], [
        ['Tennis elbow', 'After 3 months of failed care, PRP gave 71.5% vs 56.1% pain improvement at 24 weeks (230 patients). PRP beat steroid at 1 year (73% vs 49% successful, 100 patients)', 'Reasonable option after failed care'],
        ['Patellar tendinopathy', 'Two studies in 36 and another group: pain and function improved, more in patients without earlier treatments', 'Small, uncontrolled. Mixed'],
        ['Achilles tendinopathy', 'No benefit over saline added to eccentric exercise in a randomised trial. Another randomised trial also found none at 1 year', 'Not supported'],
        ['Rotator cuff repair', 'Fibrin matrix: no benefit in 79 and other randomised trials. Injection alone: short-term pain relief and less re-tear in small tears in one trial of 53', 'Consensus far from clear'],
        ['Achilles rupture repair', 'One case series: earlier running (11 vs 18 weeks). A randomised trial of 30: no better, worse symptom score', 'Conflicting'],
        ['ACL surgery', 'May speed graft maturation on MRI by 20–30%. No benefit in function or graft-tunnel incorporation', 'No clinical benefit shown'],
        ['Focal cartilage lesion', 'Only small case series. Lesion not filled in a pilot of five', 'Unproven'],
        ['Knee osteoarthritis', '100 patients improved after three injections, stable to 6 months and worse at 1–2 years. One injection as effective as two. Similar to hyaluronic acid, trend favouring PRP in mild disease', 'Short-lived benefit'],
        ['Meniscal repair', 'No clinical trials of routine use', 'Unproven'],
        ['Muscle injury', 'An autologous conditioned serum series cut recovery from 22.3 to 16.6 days (not true PRP). A PRP trial in grade II hamstring injury was under way', 'Unproven']
      ], 'Source: DeLee & Drez ch. 5.')
    ], more: [
      fig('sp-prp-cuff-injection', 'PRP injection into a cuff repair at arthroscopy.', D5('5-3', '59')),
      warn('The chapter says that “a clear consensus for or against the use of PRP in the treatment of musculoskeletal diseases still eludes the medical community.”')
    ] },
    { id: 'cells', title: 'Stem cells and marrow', blocks: [
      fig('sp-bma-harvest', 'Bone marrow aspirate harvest during shoulder arthroscopy: operating room set-up (A, B), arthroscopic views (C), fluoroscopy with the needle and arthroscope in the humeral head (D), and tubes after centrifugation showing the marrow layers (E, F).', D5('5-4', '64')),
      table('What exists', ['Therapy', 'Evidence in DeLee ch. 5'], [
        ['Skin-derived tenocyte-like cells', 'Randomised trials in patellar tendinopathy and Achilles midportion, a small case series in tennis elbow. Symptoms improved at 6 months. Structure on ultrasound not different in patellar', 'Early data only'],
        ['Bone marrow aspirate cells into tendon', 'Case series of 8 and of 14 patients with 24-month follow-up. No control groups', 'Promising but uncontrolled'],
        ['Cells for cartilage', 'Case series. Cells on a scaffold equalled autologous chondrocyte implantation at 2 years in 72 patients (one comparative study)', 'Limited']
      ], 'Source: DeLee & Drez ch. 5, Table 5-3.')
    ], more: [
      facts(
        ['Marrow concentrate contains only about 10 to 100 mesenchymal stem cells per million nucleated cells, and the best cell dose for any tissue is unknown.', 'DeLee ch. 5.'],
        ['In the United States no method is approved to expand or manipulate MSCs, which limits the optimisation of cell concentration.', 'DeLee ch. 5.']
      ),
      link('/topic/sports-inject-choose-guide', 'Which injection, and when')
    ] }
  ]
});

/* ------------------------------------------------------------------ NSAIDs and medicines */
export const sportsMedicines = pack({
  id: 'sports-nsaid-medicines-guide', title: 'NSAIDs and Medicines in Athletes: Benefits, Risks, Banned Drugs', place: 'sportsInject', updated: '2026-12-24',
  summary: 'When NSAIDs help and when they harm, topical against oral, intramuscular ketorolac before a game, kidney and sodium risks in endurance sport, asthma medicines and anti-doping rules, with no doses',
  aliases: ['NSAIDs athletes', 'ibuprofen athlete', 'naproxen', 'ketorolac injection', 'Toradol game day', 'topical NSAID', 'diclofenac gel', 'asthma inhaler athlete', 'salbutamol WADA', 'banned substances', 'therapeutic use exemption', 'exercise induced bronchoconstriction', 'NSAIDs myositis ossificans', 'NSAIDs and healing', 'proton pump inhibitor NSAID', 'kidney NSAID marathon'],
  badges: ['DeLee & Drez ch. 6'],
  basis: 'DeLee & Drez 4e ch. 6, Medications and athletes (Ciocca, Sakr)',
  tagline: 'NSAIDs ease pain and swelling but carry stomach, kidney, bleeding and heart risks, and they can mask an injury. Topical is safer. Check the banned list before any prescription.',
  stats: [
    ['75%', 'Of adolescent football players used NSAIDs in the previous 3 months; 15% daily', 'warn', 'DeLee ch. 6.'],
    ['2 weeks', 'Scheduled NSAID use may lower heterotopic calcification after a muscle contusion', 'info', 'DeLee ch. 6.'],
    ['10 min – 8 h', 'Intramuscular ketorolac: onset as early as 10 minutes, peak 30–60 minutes, effect 4–8 hours', 'info', 'DeLee ch. 6.']
  ],
  look: [
    ['Ask about every medicine, supplement and over-the-counter pill, including the athlete’s own use and doses.', 'DeLee ch. 6: athletes self-medicate and overlap multiple NSAIDs.'],
    ['Check kidney risk, stomach, bleeding, heart disease, asthma and dehydration before an NSAID.', 'DeLee ch. 6.']
  ],
  act: [
    ['Use NSAIDs judiciously and teach the athlete about proper use and risks.', 'DeLee ch. 6.'],
    ['Consider a topical NSAID when it is enough. Consider a proton pump inhibitor when an oral NSAID is needed.', 'DeLee ch. 6: topical lowers gastric, renal and vascular risk; PPI reduces GI harm.']
  ],
  flags: [
    ['Do not let an NSAID mask pain that is hiding a worsening injury. The same applies to intramuscular ketorolac before a game.', 'DeLee ch. 6: masking of symptoms can lead to further injury.'],
    ['Endurance athletes: NSAIDs during long races can add to kidney and sodium problems.', 'DeLee ch. 6: reduced renal perfusion and exercise-associated hyponatraemia.']
  ],
  numbers: ['Topical NSAIDs were as effective as oral for some musculoskeletal conditions. Common problem: rash, itch, cost', 'Salbutamol, formoterol and salmeterol by inhalation at recommended doses no longer need a therapeutic use exemption'],
  key: [
    ['NSAIDs block cyclooxygenase, which reduces pain and swelling and also protects less stomach lining and platelet function.', 'DeLee ch. 6.'],
    ['Athletes treat pills as harmless, so counselling is part of the prescription.', 'DeLee ch. 6.'],
    ['Know the banned list before prescribing. An appropriate drug can make the athlete ineligible.', 'DeLee ch. 6.']
  ],
  glance: [
    cards('Medicines at a glance', ['Pill', 'Oral NSAID', 'Pain and swelling. Stomach, kidney, bleeding, heart risks', 'warn'], ['Shield', 'Topical NSAID', 'Lower systemic risk. Rash. Often costly', 'ok'], ['Siren', 'IM ketorolac', 'Pre-game analgesia. Masks injury. Same NSAID risks', 'danger'], ['Activity', 'Asthma inhaler', 'Check WADA rules. Inhaled salbutamol, formoterol, salmeterol allowed at doses', 'ok']),
    sequence('Before prescribing', 'History and supplements', 'Kidney, stomach, bleeding, heart', 'Banned list and exemption', 'Counsel on use and risk', 'Review'),
    dodont(['Prefer topical when enough', 'Cover the stomach with a PPI when oral is needed', 'Ask about other NSAIDs'], ['Give IM ketorolac to mask a game-day injury', 'Overlap NSAIDs', 'Ignore the anti-doping list'])
  ],
  mistakes: [
    ['Calling NSAIDs harmless because they are over the counter', 'Stroke, myocardial infarction, thrombotic events, kidney injury and bleeding are all listed risks.', 'Use judiciously and counsel (DeLee ch. 6).'],
    ['Using IM ketorolac as a routine game-day injection', 'Oral drugs may achieve the same, symptoms are masked, and all NSAID risks remain.', 'Reserve it for a proper indication and discuss risks (DeLee ch. 6).'],
    ['Prescribing without checking the anti-doping list', 'Appropriately prescribed drugs can be banned by a sporting body.', 'Check the list and the exemption rules first (DeLee ch. 6).']
  ],
  from: 'DeLee & Drez 4e ch. 6 (Ciocca, Sakr).',
  refs: ['delee-4e-ch6'],
  verify: [
    'No NSAID dose, frequency or maximum is printed in the pages used, so none are given.',
    'The anti-doping list changes every year. Always check the current World Anti-Doping Agency list. The chapter was written in 2015.',
    'The chapter discusses other medicines (antibiotics, antidepressants, stimulants, cardiovascular drugs) that are not covered here.',
    'The effect of NSAIDs on tendon and bone healing is not discussed in the pages used. DeLee ch. 106 mentions poorer patellar tendon properties after NSAIDs in animals; this is shown on the patellar page.'
  ],
  parts: [
    { id: 'nsaid', title: 'NSAIDs', blocks: [
      quickFig('sp-thigh-pad-ring', 'A thigh contusion with a ring pad over it. DeLee ch. 6 says at least 2 weeks of scheduled NSAID may lower heterotopic calcification after a contusion.', D87('87-2', '1008')),
      table('Which one, and when', ['Use', 'What DeLee says', 'Caution'], [
        ['Oral NSAID', 'Reduces swelling and soreness and helps early recovery of motion and short-term muscle function after activity. Improved pain and function in hip and knee arthritis vs placebo', 'Gastritis, ulcer, GI bleeding (prostaglandin block). Bleeding (thromboxane block). Stroke, MI, thrombosis. Kidney toxicity, including in adolescents'],
        ['NSAID after muscle contusion', 'At least 2 weeks of scheduled use may lower heterotopic calcification', 'Same risks'],
        ['Topical NSAID', 'As effective as oral for some conditions. Less systemic effect, fewer drug interactions. A safe and effective substitute', 'Rash, itch. Costly'],
        ['Intramuscular ketorolac', 'Onset from 10 min, peak 30–60 min, lasts 4–8 hours. Common before games', 'Can mask injury. Oral drugs may do as well'],
        ['Proton pump inhibitor', 'Reduces the frequency and severity of GI harm from NSAIDs', 'An add-on, not a licence to overuse']
      ], 'Source: DeLee & Drez ch. 6.')
    ], more: [
      facts(
        ['In an endurance event, an NSAID can reduce kidney perfusion and add to the harm of dehydration. It is also thought to worsen exercise-associated hyponatraemia through a lower glomerular filtration rate.', 'DeLee ch. 6.'],
        ['Athletes often overlap NSAIDs and use them at the wrong dose or for the wrong reason.', 'DeLee ch. 6.']
      ),
      link('/topic/sports-contusion-guide', 'Contusion and myositis ossificans')
    ] },
    { id: 'asthma', title: 'Asthma, exercise and the banned list', blocks: [
      table('Exercise-induced bronchoconstriction (EIB)', ['Medicine', 'DeLee ch. 6'], [
        ['Short-acting β-agonist (e.g. salbutamol)', 'Most common treatment for EIB and asthma. Side effects: fast heart rate, tremor, headache, irritability'],
        ['Long-acting β-agonist (formoterol)', 'Fewer exacerbations in some cases'],
        ['Leukotriene antagonists', 'Reduce EIB in about 50%'],
        ['Cromolyn sodium', 'Helps if taken before exercise but less effective than salbutamol']
      ], 'Source: DeLee & Drez ch. 6.')
    ], more: [
      facts(
        ['A meta-analysis of 26 randomised trials (403 participants) found no effect of inhaled β-agonists on VO2 max, endurance, power or strength. Oral salbutamol did give an ergogenic effect.', 'DeLee ch. 6: Pluim and colleagues.'],
        ['WADA prohibits β-agonists except inhaled salbutamol, formoterol and salmeterol at recommended doses, which no longer need a therapeutic use exemption.', 'DeLee ch. 6. Check the current WADA list: it is updated yearly.']
      ),
      warn('Always check the current anti-doping list. The chapter is from 2015.')
    ] }
  ]
});
