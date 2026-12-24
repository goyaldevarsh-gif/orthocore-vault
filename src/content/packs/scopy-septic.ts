import { cards, dodont, facts, fig, link, pack, pearl, quickFig, sequence, table, warn } from './kit';

const KEN = (n: string) => `Courtesy: Kennedy GEM, Tharmaseelan A, Phillips JRA, Evans JT, Kunutsor SK. Does arthroscopic or open washout in native knee septic arthritis result in superior post-operative function? Syst Rev 2024;13:106, Fig. ${n} (CC BY 4.0).`;

/* ------------------------------------------------------------------ C8 */
export const scopySeptic = pack({
  id: 'scopy-septic-washout-guide', title: 'Septic Joint: Arthroscopic Washout, Knee and Shoulder', place: 'scopyBasics', updated: '2026-12-24',
  summary: 'When a native knee or shoulder is infected: aspirate, drain, arthroscopic or open washout, what the studies show, how often a second washout is needed, and the antibiotic course',
  aliases: ['septic arthritis washout', 'septic knee', 'septic shoulder', 'irrigation and debridement', 'I&D', 'arthroscopic lavage', 'joint infection', 'infected joint', 'native joint infection', 'arthroscopic washout', 'open washout', 'arthrotomy', 'Gächter stage'],
  badges: ['Kennedy 2024', 'Liang 2022', 'Padaki 2022', 'Apley ch. 2'],
  basis: 'Kennedy et al, Syst Rev 2024 (CC BY, knee) · Liang et al, Front Surg 2022 (CC BY, knee) · Padaki et al, Arthrosc Sports Med Rehabil 2022 (knee and shoulder, text only) · Apley & Solomon 10e ch. 2',
  tagline: 'A hot, swollen joint with pus is an emergency. Aspirate, give antibiotics, drain it. In the knee, arthroscopic washout does at least as well as open. In the shoulder the two are similar. About one knee in three needs a second washout.',
  stats: [
    ['Same', 'Reinfection, knee arthroscopy against open (OR 0.85)', 'ok', 'Liang 2022: 13 studies, 4,051 knees. OR 0.85, 95% CI 0.57–1.27.'],
    ['+20°', 'Knee motion, arthroscopic washout', 'ok', 'Kennedy 2024: pooled from 3 cohort studies, 95% CI 14.35–26.02. Risk of bias moderate to serious.'],
    ['1 in 3', 'Knees washed out again within a year', 'warn', 'Padaki 2022: 27.6% after arthroscopic and 32.5% after open surgery at 1 year.']
  ],
  look: [
    ['Hot, swollen, painful joint that will not move, often with fever. Aspirate and look at the fluid.', 'Kennedy 2024: pain, swelling, redness, less motion, will not bear weight. Apley ch. 2: the first priority is to aspirate the joint and examine the fluid.'],
    ['Pus or cloudy fluid: drain the joint without waiting for the laboratory.', 'Apley ch. 2: once blood and tissue samples are taken, do not wait for detailed results before antibiotics. A purulent aspirate means drain.']
  ],
  act: [
    ['Knee: arthroscopic washout is a sound first choice.', 'Kennedy 2024 and Liang 2022: equal or better function, no more reinfection.'],
    ['Shoulder: arthroscopic or open, the repeat-washout rate is similar. Choose by joint, surgeon and equipment.', 'Padaki 2022: 20.0% against 22.7% reoperation at 2 years.'],
    ['Give antibiotics for the usual 4 to 6 weeks in all. Drug and route follow local protocol and the culture.', 'Kennedy 2024: up to 6 weeks. Apley ch. 2: 4–7 days intravenously, then 3 weeks by mouth.']
  ],
  flags: [
    ['A negative culture does not rule infection out.', 'Kennedy 2024: over 15% were culture-negative. A negative result can be falsely reassuring.'],
    ['Plan for a second washout and tell the patient early.', 'Padaki 2022: nearly one third of knees were washed out again within a year.'],
    ['This page is for native joints only. Infected implants, hardware and grafts were excluded from the studies.', 'Kennedy 2024; Liang 2022.']
  ],
  numbers: [
    'Knee reinfection, arthroscopy against open: OR 0.85 (0.57–1.27), no difference (Liang 2022).',
    'Knee reoperation: arthroscopy 16.7% against open 20.9% at 1 month, 29.4% against 34.1% at 2 years (Padaki 2022).',
    'About 6.7% of septic knees had an arthroplasty within 2 years (Padaki 2022).'
  ],
  key: [
    ['Septic arthritis can destroy cartilage and cause sepsis, so treat it as an emergency.', 'Kennedy 2024.'],
    ['The washout is irrigation and debridement of the joint. It can be done arthroscopically or by arthrotomy.', 'Kennedy 2024.'],
    ['Needle aspiration alone is not enough except at a very early stage.', 'Liang 2022; Apley ch. 2 limits repeated aspiration to early disease outside the hip in older children.']
  ],
  glance: [
    cards('Three steps', ['Search', 'Aspirate', 'Look at the fluid, send culture', 'info'], ['Droplet', 'Drain', 'Washout of the joint', 'op'], ['Zap', 'Antibiotics', 'About 4 to 6 weeks in all', 'ok']),
    sequence('The pathway', 'Hot swollen joint', 'Aspirate and send samples', 'Antibiotics without waiting for the result', 'Pus: washout (arthroscopic in the knee)', 'Review: a second washout is common'),
    dodont(['Drain a purulent joint without waiting', 'Warn the patient about a second washout'], ['Rely on repeated needle aspiration in an established infection', 'Treat a negative culture as proof of no infection'])
  ],
  mistakes: [
    ['Waiting for the culture before draining pus', 'The joint keeps being destroyed while you wait.', 'Aspirate, start antibiotics, and drain a purulent joint at once (Apley ch. 2).'],
    ['Repeated needle aspiration as the main treatment', 'It has been shown not to clear an established infection.', 'Use it only very early, and move to washout if the joint does not improve in 48 hours (Liang 2022; Apley ch. 2).'],
    ['Promising one washout will do', 'Nearly one knee in three needed another washout within a year.', 'Tell the patient early and check the joint and inflammatory markers after surgery (Padaki 2022; Kennedy 2024).']
  ],
  from: 'Kennedy GEM et al, Syst Rev 2024;13:106; Liang Z et al, Front Surg 2022;8:801911; Padaki AS et al, Arthrosc Sports Med Rehabil 2022 (doi 10.1016/j.asmr.2022.04.014); Apley & Solomon’s System of Orthopaedics and Trauma, 10e, ch. 2.',
  refs: ['kennedy-septic-knee-2024', 'liang-septic-knee-2022', 'padaki-septic-2022', 'apley10-ch2'],
  verify: [
    'Kennedy 2024 text says the reoperation difference had p = 0.44, but the printed forest plot (Fig. 3) shows P = 0.33. The text also gives 77/243 and 51/151 events while the plot has 77/233 and 49/140 (the RCT is left out of the plot). The odds ratio, 0.64 (0.26–1.57), is the same in both. We quote the odds ratio only.',
    'The ROM forest plot (Fig. 2) is labelled “Fixed” while the methods text says a random-effects model. The pooled result, 20.18°, is the same in the text and the figure.',
    'Kennedy 2024 and Liang 2022 pool mostly retrospective cohorts. Early, mild joints tended to go to arthroscopy and later stages to open surgery (Gächter stage), so the better results for arthroscopy may be partly selection.',
    'Antibiotic course differs: Kennedy 2024 quotes “up to 6 weeks” and the studies 4 to 6 weeks; Apley ch. 2 says 4 to 7 days intravenously then 3 weeks by mouth. We give no drug or dose. Use your local protocol.',
    'The Padaki 2022 figures come from an insurance database (ICD-10 codes), without patient-reported outcomes. It is a different kind of data from the meta-analyses.',
    'No step-by-step arthroscopic washout technique (portals used, litres of fluid, how much synovium to remove) was found in the books opened for this track. The pages on portals and synovectomy cover the general technique. AANA Knee ch. 2 lists infection among the indications for synovectomy with no detail. Apley ch. 2 describes an open washout, with a catheter and 2 to 3 days of suction–irrigation, and says arthroscopic debridement and irrigation of the knee may be equally effective.',
    'Hip, ankle and elbow washout are not covered here. The hip is usually drained open (Apley ch. 2).'
  ],
  parts: [
    { id: 'knee', title: 'Knee: arthroscopic or open', blocks: [
      quickFig('scopy-sw-k2', 'Forest plot of range of movement after arthroscopic washout (left) and open washout. The pooled difference is 20.18° in favour of arthroscopy (95% CI 14.35–26.02).', KEN('2')),
      facts(
        ['Washout means irrigation and debridement of the joint. A synovectomy may be added but its value is not proved.', 'Kennedy 2024.'],
        ['Liang 2022: 13 retrospective studies, 2,162 arthroscopic and 1,889 open knees. Reinfection was the same (OR 0.85). Hospital stay, operating time and deaths were the same. Arthroscopy gave more motion and fewer complications.', 'Liang 2022.'],
        ['Kennedy 2024: 7 studies, 394 patients (243 arthroscopic, 151 open). Arthroscopy gave equal or better function. Patient scores favoured arthroscopy only slightly and used four different scales, so they cannot be compared directly.', 'Kennedy 2024.'],
        ['Fewer repeat washouts were needed after arthroscopy in one cohort (1.79 against 2.42 on average).', 'Kennedy 2024, quoting Johns.'],
        ['The reasoning given: smaller incisions and a thorough washout, and the arthroscope reaches the back of the knee better than a medial arthrotomy.', 'Padaki 2022 (authors’ opinion).']
      ),
      table('Range of movement in the four cohort studies', ['Study', 'Arthroscopic', 'Open', 'Comment'], [
        ['Böhler 2016', '110° ± 8.5', '95° ± 30', 'Difference significant (p < 0.001)'],
        ['Johns 2017', '90° ± 6.7', '70° ± 25.5', 'Significant (p = 0.016)'],
        ['Kalem 2018', '100° (median)', '100° (median)', 'No difference'],
        ['Wirtz 2001', '106° ± 5', '77° ± 35', 'Significant if operated within 5 days of symptoms']
      ], 'Source: Kennedy 2024, Table 6. Kalem was left out of the pooled figure.'),
      fig('scopy-sw-k3', 'Forest plot of reoperation (events and total) after arthroscopic and open washout. The pooled odds ratio is 0.64 (0.26–1.57), not significant. The Peres randomised trial is not in this plot.', KEN('3')),
      warn('Early, mild joints went to arthroscopy more often, and advanced joints to open surgery. The better results for arthroscopy may be partly selection.'),
      link('/topic/scopy-portals-guide', 'Knee portals and the survey', 'Use the standard portals'),
      link('/topic/scopy-synovium-guide', 'Synovectomy and the back of the knee', 'Posterior portals and safe zones')
    ] },
    { id: 'shoulder', title: 'Shoulder', blocks: [
      facts(
        ['In an insurance database of 476 shoulders, about two thirds (64.8%) had an arthroscopic washout and one third open.', 'Padaki 2022.'],
        ['Repeat washout after arthroscopic against open surgery: 11.7% against 16.0% at 1 month, 19.3% against 22.0% at 1 year, 20.0% against 22.7% at 2 years. The difference was not significant (P = .57).', 'Padaki 2022.'],
        ['The authors suggest why: the shoulder is one space, unless there is a cuff tear, so a washout reaches all of it. The open deltopectoral route also gives full access.', 'Padaki 2022 (authors’ opinion).'],
        ['Thirty-day complications (11.6 to 22.7%) and readmissions (15.8 to 19.6%) were similar for both methods in knee and shoulder.', 'Padaki 2022.']
      ),
      link('/topic/scopy-shoulder-diagnostic-guide', 'Shoulder diagnostic arthroscopy', 'Portals and the glenohumeral survey'),
      link('/topic/scopy-shoulder-complications-guide', 'Shoulder complications', 'Infection and other risks')
    ] },
    { id: 'after', title: 'Antibiotics, review and what to tell the patient', blocks: [
      facts(
        ['Typical bugs in adults: Staphylococcus aureus and streptococci. In one review S. aureus was found in 24.4% and 16.5% were culture-negative.', 'Kennedy 2024.'],
        ['Risk factors: rheumatoid arthritis, skin infection, older age, bacteraemia, diabetes, liver disease, immunosuppression and a joint puncture. At least a quarter had none.', 'Kennedy 2024.'],
        ['Antibiotics ran for about 4 to 6 weeks in total in the studies.', 'Kennedy 2024.'],
        ['One in three knees had a repeat washout within a year, and about 7% had a knee replacement within 2 years. Say so before surgery.', 'Padaki 2022.'],
        ['Apley’s plan for a septic joint: rest the joint, give fluids and pain relief, and do not delay antibiotics for the result.', 'Apley ch. 2.']
      ),
      pearl('Treat the check after surgery as part of the operation: the joint, the fever and the inflammatory markers decide whether a second look is needed.')
    ] }
  ]
});
