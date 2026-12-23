import { cards, dodont, facts, how, link, p, pack, pearl, quickFig, sequence, table, warn } from './kit';

const BMJ_FIG = 'Courtesy: Siemieniuk RAC, Harris IA, Agoritsas T, et al. Arthroscopic surgery for degenerative knee arthritis and meniscal tears: a clinical practice guideline. BMJ 2017;357:j1982, Figure 3 (CC BY-NC).';

export const scopyChoose = pack({
  id: 'scopy-choose-guide', title: 'When Arthroscopy Helps and When It Does Not', place: 'scopyBasics', updated: '2026-12-23',
  summary: 'The trials that changed practice for the degenerative knee and the painful shoulder, the indications the AANA chapters list, and what to tell the patient',
  aliases: ['indications arthroscopy', 'degenerative meniscal tear arthroscopy', 'arthroscopic partial meniscectomy', 'knee osteoarthritis arthroscopy', 'locked knee', 'true locked knee', 'subacromial decompression', 'FIMPACT', 'placebo surgery', 'BMJ Rapid Recommendation', 'Siemieniuk', 'patient selection arthroscopy', 'consent arthroscopy', 'when not to scope', 'low value surgery'],
  badges: ['BMJ Rapid Recommendation 2017', 'FIMPACT 10 year (BMJ 2025)', 'AANA Knee ch. 6', 'AANA Shoulder ch. 2'],
  basis: 'Siemieniuk et al, BMJ 2017;357:j1982 (strong recommendation against arthroscopy in degenerative knee disease) · Kanto et al, FIMPACT 10-year, BMJ 2025 · AANA The Knee ch. 6 · AANA The Shoulder ch. 2',
  tagline: 'Arthroscopy is for a mechanical problem the scope can fix. It is not a treatment for a degenerative knee, or for shoulder pain with no structural lesion to repair.',
  stats: [
    ['Strong', 'BMJ recommendation against arthroscopy in degenerative knee disease', 'warn', 'Siemieniuk 2017: for nearly all patients, with or without osteoarthritis, mechanical symptoms or sudden onset. The only possible exception is a true locked knee.'],
    ['< 15%', 'Of patients had a small or very small gain at 3 months. It was gone by 1 year.', 'info', 'Siemieniuk 2017: the panel did not expect lasting benefit on average.'],
    ['2 to 6 wk', 'Recovery after knee arthroscopy', 'info', 'Siemieniuk 2017: during this time pain, swelling and limited function are expected, and most patients need crutches in week 1.'],
    ['10 yr', 'Shoulder decompression: no benefit over placebo surgery or exercise', 'warn', 'Kanto 2025 (FIMPACT): in subacromial pain syndrome, ASD offered no benefit over placebo surgery or exercise therapy during 10 years.']
  ],
  look: [
    ['Ask: what can the scope fix?', 'Siemieniuk 2017: meniscal tears in a degenerative knee are common and often not the cause of the pain.'],
    'Is there a locked knee, a loose body, a repairable tear or an instability that fits the story and the images?'
  ],
  act: [
    ['For a degenerative knee, send the patient to exercise and the non-operative pathway first.', 'Siemieniuk 2017: most patients improve without arthroscopy, and surgery adds burden and rare harm.'],
    ['Do not offer subacromial decompression for shoulder pain alone.', 'Kanto 2025: no benefit over placebo surgery or exercise at 10 years.'],
    ['Tell the patient the likely benefit, the recovery time and the risks in plain words, and write it down.', 'AANA Knee ch. 1: each patient should have a documented history, examination and informed consent.']
  ],
  flags: [
    ['Booking a degenerative knee for arthroscopy because the MRI shows a meniscal tear.', 'Siemieniuk 2017: a strong recommendation against, in nearly all patients with degenerative knee disease.'],
    ['Booking subacromial decompression for shoulder pain with no repairable lesion.', 'Kanto 2025: no benefit over placebo surgery or exercise at 10 years.'],
    ['Promising a lasting cure.', 'Siemieniuk 2017: any short-term gain was small and gone by 1 year.']
  ],
  numbers: ['Knee: strong recommendation against, in degenerative disease (BMJ 2017).', 'Shoulder: ASD gives no benefit at 10 years: pain at rest −1.5 points (−8.6 to 5.6) on a 0 to 100 scale against placebo (Kanto 2025).'],
  key: [
    ['A meniscal tear in a degenerative knee is usually not the cause of the pain.', 'Siemieniuk 2017: meniscus tears are common, usually incidental findings, and unlikely to explain pain, aching or stiffness.'],
    ['Arthroscopic decompression for a painful shoulder did not beat a sham operation or exercise at 10 years.', 'Kanto 2025 (FIMPACT): randomised, placebo surgery controlled trial in 210 adults with subacromial pain syndrome.'],
    ['Arthroscopy is useful when the scope can fix a structural problem that fits the story, such as a repairable tear, a loose body or instability after failed non-operative care.', 'AANA Knee ch. 6 and AANA Shoulder ch. 2 list persistent pain with mechanical symptoms, failed previous repair, and recurrent instability among their indications.']
  ],
  glance: [
    cards('Stop and think', ['Ban', 'Degenerative knee', 'Strong recommendation against arthroscopy', 'danger'], ['Ban', 'Subacromial pain only', 'No benefit over placebo at 10 years', 'danger'], ['CircleCheck', 'Locked knee or loose body', 'A mechanical block can be cleared', 'ok'], ['CircleCheck', 'Young instability, failed non-op care', 'A repair is a valid option', 'ok']),
    sequence('Before booking', 'What exactly is the problem?', 'Has non-operative care been tried?', 'Does the scan match the story?', 'Can the scope fix it?', 'Does the patient know the benefit and recovery?'),
    dodont(['Treat what the image shows only if it matches the symptoms', 'Offer exercise first in degenerative disease', 'Write down what you told the patient'], ['Scope a degenerative knee for pain', 'Offer decompression for shoulder pain only', 'Promise a lasting benefit'])
  ],
  mistakes: [
    ['Scoping a degenerative knee because the MRI shows a meniscal tear', 'Meniscal tears are often incidental and the benefit does not last. The patient faces 2 to 6 weeks of recovery and rare harms.', 'Offer exercise and the non-operative pathway. Think of the scope only for a true locked knee or a clear mechanical lesion.'],
    ['Offering subacromial decompression for shoulder pain with no tear', 'It was no better than a sham operation or exercise at 10 years.', 'Treat with exercise. Operate only for a lesion that needs repair.'],
    ['Not telling the patient what to expect', 'They expect a long-lasting cure and are disappointed.', 'Explain the likely benefit, the recovery time and the alternatives, and record it.']
  ],
  from: 'Siemieniuk et al, BMJ 2017;357:j1982; Kanto et al, BMJ 2025 (FIMPACT, 10-year); AANA The Knee ch. 1 and 6; AANA The Shoulder ch. 2.',
  refs: ['siemieniuk-2017', 'kanto-2025', 'aana-knee-ch1', 'aana-knee-book', 'aana-shoulder-book'],
  verify: [
    'Both trials are about degenerative knee disease and subacromial pain syndrome. They do not cover young sports injuries or major trauma. The BMJ panel says so for the knee.',
    'The BMJ recommendation was made in 2017. Table 2 of the paper tracks new evidence. We could not check later updates, so read the live MAGICapp version before you rely on it.',
    'The AANA chapters list indications by their authors’ practice. They are not guidelines with a grade.',
    'Statistics about failure after Bankart repair in bone loss come from papers cited in AANA Shoulder ch. 2. We could not open them, so we leave the figures out.'
  ],
  parts: [
    { id: 'knee-deg', title: 'Degenerative knee: why we do not scope', refs: ['siemieniuk-2017'], blocks: [
      p('This is the most common orthopaedic procedure in countries with data. A BMJ panel of clinicians and patients reviewed all the trials and made a strong recommendation against it.'),
      table('What the BMJ panel said', ['Point', 'Panel position'], [
        ['Who it covers', 'Knee pain, especially over 35 years, with or without OA on imaging, meniscal tears, locking or clicking, or sudden onset. It does not cover a recent major trauma with a haemarthrosis.'],
        ['Strength', 'Strong recommendation against arthroscopy for nearly all patients'],
        ['Benefit', 'On average no lasting gain in pain or function. Fewer than 15% had a small or very small gain at 3 months, gone by 1 year.'],
        ['Exception', 'A true locked knee (cannot fully extend) is the one possible exception, because those patients were not studied.'],
        ['Mechanical symptoms', 'The recommendation applies to any severity of mechanical symptoms, with the one possible exception of a true locked knee.'],
        ['Recovery', '2 to 6 weeks. Pain, swelling, crutches in week 1, limited driving and activity.']
      ], 'Siemieniuk et al, BMJ 2017;357:j1982. The panel graded the evidence as high to moderate for pain and function, and low for harms.'),
      facts(
        ['A meniscal tear in a degenerative knee is a common finding and is unlikely to be the cause of the pain.', 'Siemieniuk 2017.'],
        ['Most patients improve without arthroscopy.', 'Siemieniuk 2017.'],
        ['The panel thinks the burden of proof lies with anyone who claims a benefit for a subgroup.', 'Siemieniuk 2017: because there was evidence of harm and no lasting benefit in any subgroup.']
      ),
      link('/topic/knee-oa-nonoperative-guide', 'Knee OA without surgery'),
      link('/topic/knee-examination-guide', 'Examination of the knee')
    ], more: [
      table('Indications the AANA meniscus chapter lists', ['Indication', 'Controversial'], [
        ['Persistent pain after conservative treatment', 'A tear that can be repaired'],
        ['Mechanical symptoms', 'An asymptomatic tear'],
        ['Younger physiologic age, and higher activity demands', 'A small stable tear (typically under 1.5 cm and incomplete), especially in an ACL-deficient knee'],
        ['Failure of a previous meniscal repair', 'A degenerative tear with OA (30% nonoperative failure that needed surgery, as the chapter cites)']
      ], 'AANA The Knee ch. 6 (Richmond, McGonigle). These are the authors’ lists. They were written before the 2017 BMJ recommendation was in wide use, so read them with it.'),
      pearl('The BMJ authors name the true locked knee and the patient with severe, frequent mechanical symptoms as the open research question (Siemieniuk 2017).')
    ] },
    { id: 'shoulder-deg', title: 'Shoulder: decompression and instability', refs: ['kanto-2025', 'aana-shoulder-book'], blocks: [
      p('The FIMPACT trial compared arthroscopic subacromial decompression (ASD), a placebo operation that was only a diagnostic scope, and exercise. At 10 years, ASD was no better than either.'),
      table('FIMPACT at 10 years', ['Comparison', 'Pain at rest (VAS, 0 to 100)', 'Pain on arm activity'], [
        ['ASD minus placebo surgery', '−1.5 (95% CI −8.6 to 5.6)', '−3.2 (−13.0 to 6.5)'],
        ['ASD minus exercise (pragmatic comparison)', '−4.0 (−11.0 to 3.0)', '−9.4 (−19.0 to 0.3)']
      ], 'Kanto et al, BMJ 2025. 210 adults aged 35 to 65 with subacromial pain syndrome for over 3 months. 168 (87%) completed 10 years. The minimally important difference was set at 15. No significant difference in any secondary outcome or adverse event.'),
      facts(
        ['Participants and assessors were blinded in the ASD against placebo comparison.', 'Kanto 2025.'],
        ['The comparison with exercise was a secondary, pragmatic comparison.', 'Kanto 2025: exercise therapy was an exploratory comparator added to the trial.']
      ),
      table('When the AANA Bankart chapter says to repair', ['Indication', 'Controversial'], [
        ['Recurrent subluxation or dislocation after failed conservative treatment', 'Recurrent instability with significant bone loss'],
        ['First dislocation in a high-risk patient', 'A humeral avulsion of the glenohumeral ligament (HAGL)'],
        ['Instability with a rotator cuff tear', 'A young (under 22) male contact athlete']
      ], 'AANA The Shoulder ch. 2 (Song, Abrams). The chapter cites studies showing worse results of arthroscopic repair with bone loss. We leave out the numbers because we could not open the studies.')
    ] },
    { id: 'tell', title: 'What to tell the patient', refs: ['siemieniuk-2017', 'aana-knee-ch1'], blocks: [
      quickFig('scopy-bmj-practical-issues', 'Practical issues: knee arthroscopy compared with non-surgical management.', BMJ_FIG),
      table('Recovery after knee arthroscopy, as the BMJ panel lists it', ['Topic', 'What to expect'], [
        ['Recovery', 'Typically 2 to 6 weeks. Physiotherapy and wound care help.'],
        ['Walking', 'Cannot bear weight for 2 to 7 days'],
        ['Activity', 'Avoid strenuous activity. Bring back activity from 2 to 3 weeks as comfort allows, and later those that cause symptoms.'],
        ['Work', 'Within 1 or 2 weeks for sedentary work. At least 2 weeks if the job is more physical.'],
        ['Driving', 'Limited for about 1 to 3 weeks']
      ], 'Siemieniuk et al, BMJ 2017, Figure 3.'),
      how(
        ['What the problem is', 'Say whether the scope can fix it or not.', 'Siemieniuk 2017: for a degenerative knee the answer is usually no.'],
        ['What to expect', 'The likely benefit, how long it lasts, and the recovery time (2 to 6 weeks for the knee, with crutches in week 1).', 'Siemieniuk 2017.'],
        ['What else is possible', 'Exercise, injection and other non-operative care, and what happens if they do nothing.', 'Siemieniuk 2017: symptoms fluctuate and on average pain improves over time.'],
        ['Risks', 'Rare but serious harms exist. The BMJ review rates the evidence on harms as low quality, so the size of the risk is uncertain.', 'Siemieniuk 2017.'],
        ['Write it down', 'Record the history, examination and consent in the notes.', 'AANA Knee ch. 1.']
      ),
      warn('Meet the patient before sedation, review the history and initial the correct limb (AANA Knee ch. 1).'),
      link('/topic/consent-counselling-guide', 'Consent and counselling', 'The arthroplasty page. Use its approach to risks and expectations'),
      link('/topic/scopy-positioning-guide', 'Positioning and time-out')
    ] }
  ]
});
