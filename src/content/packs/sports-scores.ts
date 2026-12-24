import { cards, dodont, facts, fig, link, pack, quickFig, sequence, table, warn } from './kit';

const INS = (what: string, pg: string) => `Courtesy: Insall & Scott Surgery of the Knee, 6th ed. (Elsevier, 2018), ${what}, p. ${pg}.`;

export const sportsKneeScores = pack({
  id: 'sports-knee-scores-guide', title: 'Knee Scores in Sport: Which One, and When', place: 'sportsScores', updated: '2026-12-24',
  summary: 'Lysholm, Tegner, Marx, IKDC, Cincinnati, KOOS, WOMAC, Kujala, VAS and others side by side: what each measures, who it suits, how long it takes, and how much change counts. With the full Lysholm and Tegner tables and a change calculator',
  aliases: ['Lysholm score', 'Tegner activity scale', 'Marx activity scale', 'IKDC subjective', 'Cincinnati knee score', 'KOOS', 'WOMAC', 'Kujala score', 'anterior knee pain scale', 'minimal clinically important difference', 'MCID', 'minimal detectable change', 'MDC', 'patient reported outcome', 'PROM knee', 'ACL quality of life', 'KT-1000', 'knee outcome score', 'global rating of change', 'visual analog scale pain', 'SF-36', 'HSS knee score'],
  badges: ['Insall & Scott ch. 42, 43'],
  basis: 'Insall & Scott Surgery of the Knee 6e, ch. 42 (Tables 42.1 to 42.3) and ch. 43, Sports Knee Rating Systems and Related Statistics (Kuenze, Hart; Tables 43.1 and 43.2)',
  tagline: 'Pair one knee-specific score with an activity score and a pain scale. A change only counts if it is bigger than the printed MCID and MDC.',
  stats: [
    ['0–100', 'Lysholm: eight items, higher is better, MCID 10.1', 'info', 'Insall & Scott ch. 42 and 43.'],
    ['0–10', 'Tegner activity level: current and before injury', 'info', 'Insall & Scott ch. 43.'],
    ['100 mm', 'Pain VAS: MCID about 20 mm', 'info', 'Insall & Scott Table 43.1.']
  ],
  look: [
    ['Pick the scale for the question: function, activity level, pain, or general health. One scale rarely answers all four.', 'Insall & Scott ch. 43: PROs are often combined, for example a knee scale with SF-36 or an activity scale.'],
    ['Check that the scale has been tested in your patient group (ACL, meniscus, cartilage, patellofemoral, osteoarthritis).', 'Insall & Scott ch. 43, Table 43.1.']
  ],
  act: [
    ['Record a knee-specific score and a Tegner level (before injury and now) at the first visit, and repeat at fixed times.', 'Insall & Scott ch. 43: Tegner is asked for both current and pre-injury level.'],
    ['Judge change against the MCID and MDC, not just against zero. Use the change tool.', 'Insall & Scott ch. 43, Table 43.1.']
  ],
  flags: [
    ['A fall in Tegner level may be life, not the knee: elite athletes move to recreation as careers end.', 'Insall & Scott ch. 43.'],
    ['Do not add KOOS subscale scores together; each has a different number of items.', 'Insall & Scott ch. 43.']
  ],
  numbers: ['Lysholm 8 items; IKDC 18 items (score allowed if 16 are answered); KOOS 42 items; WOMAC 24; Kujala 13', 'IKDC and KOOS take under 10 and 10 to 15 minutes', 'Tegner MCID after ACL injury: 1 level'],
  key: [
    ['Lysholm is purely subjective; Cincinnati mixes patient and examiner findings.', 'Insall & Scott ch. 42: Lysholm has no objective findings; Cincinnati has both.'],
    ['Activity scales (Tegner, Marx) say what the patient does, not how the knee is.', 'Insall & Scott ch. 43.'],
    ['MCID is the change patients feel is important; MDC is the smallest change the instrument detects.', 'Insall & Scott Table 43.1.']
  ],
  glance: [
    cards('Pick by question', ['Activity', 'Knee function', 'Lysholm, IKDC, KOOS, Cincinnati', 'ok'], ['Layers', 'Activity level', 'Tegner (0–10), Marx (0–16)', 'ok'], ['Shield', 'Pain', 'VAS 0–100 mm; Kujala for anterior knee pain', 'ok'], ['Pill', 'Osteoarthritis', 'WOMAC, KOOS; HSS score for a knee replacement', 'warn']),
    sequence('Using a score', 'Choose the scale for the question and the group', 'Record before injury or surgery', 'Repeat at fixed times', 'Compare change with MCID and MDC', 'Read with the examination'),
    dodont(['Record Tegner before injury and now', 'Use the same scale each time', 'Pair a knee scale with a global or activity scale'], ['Add KOOS subscales', 'Call 10 points on every scale the same', 'Use a score as the only return-to-sport test'])
  ],
  mistakes: [
    ['Using a score as a return-to-sport test', 'Scores are patient-reported; they do not test hops, strength or confidence under load.', 'Use them with the return-to-sport checklist and limb symmetry tool.'],
    ['Quoting one MCID for every population', 'Printed MCIDs vary widely: IKDC 3.19 to 16.7, Cincinnati 14 to 26.', 'Show the range and the group it comes from (Table 43.1).'],
    ['Reading a lower Tegner level as failure of surgery', 'Athletes move down levels as careers end.', 'Ask why the level changed (Insall & Scott ch. 43).']
  ],
  from: 'Insall & Scott Surgery of the Knee 6e, ch. 42 (Tables 42.1 to 42.3) and ch. 43 (Kuenze, Hart), Tables 43.1 and 43.2.',
  refs: ['insall-6e-ch42-43'],
  verify: [
    'The questionnaires for IKDC, KOOS, Cincinnati, WOMAC, Kujala and Marx are not printed in the pages opened, so their items are not reproduced. Many are licensed or must be obtained from the owners. Use the official forms.',
    'Only the Lysholm scale (Table 42.1) and the Tegner activity levels (Table 42.2) are printed in full, and they are shown here. The book prints no bands (excellent, good, fair, poor) for Lysholm, so none are given.',
    'MCID and MDC values come from different studies and populations. Both ranges are shown, not one number.',
    'The book gives two item counts for the ACL Quality of Life scale (31 in one passage, 32 in another). Both are in the source; not used here.',
    'Shoulder, elbow, hip, foot and ankle scores (Constant, ASES, DASH, AOFAS and others) are named in other DeLee chapters only as study outcomes; no scoring table was found in the opened books, so they are not covered.',
    'Return-to-sport tests (hop tests, limb symmetry) are on the return-to-play and rehab pages and in the limb symmetry tool.'
  ],
  parts: [
    { id: 'choose', title: 'Which one, and when', blocks: [
      quickFig('sp-score-table-mcid', 'Common patient-reported outcome measures: scale range, populations and the minimal clinically important difference (MCID) and minimal detectable change (MDC) for each.', INS('chapter 43 (Kuenze, Hart), Table 43.1', '576')),
      table('Which one, and when', ['Scale', 'What it measures', 'Suits', 'Note'], [
        ['Lysholm', '8 items: limp, support, locking, stairs, instability, pain, swelling, squatting. 0 to 100', 'Ligament injury and surgery; meniscus, cartilage, patellofemoral', 'Subjective only. Often paired with Tegner'],
        ['Tegner activity', 'Level of work and sport, 0 to 10, now and before injury', 'Meniscus, patellar instability, ACL', 'Weak for recreational athletes; Marx or IPAQ are alternatives'],
        ['Marx activity', 'Activity, 0 to 16', 'ACL injury', 'Form not printed; MDC 9.9'],
        ['IKDC subjective', '18 items: symptoms, general function, sport. 0 to 100; 16 answers needed', 'ACL, meniscus, cartilage, patellofemoral, osteoarthritis', 'Under 10 minutes. Normative values exist'],
        ['Cincinnati', 'Symptoms and function, six subscales, 100 composite; patient and examiner', 'ACL injury and reconstruction', 'Only partly validated'],
        ['KOOS', '42 items in 5 subscales: pain 9, symptoms 7, daily living 17, quality of life 4, sport and recreation 5', 'Osteoarthritis, ACL, meniscus, cartilage', 'Do not add subscales. Most sensitive in young active people'],
        ['WOMAC', '24 items: pain 5, stiffness 2, function 17', 'Knee and hip osteoarthritis', 'Standard in osteoarthritis research'],
        ['Kujala (AKPS)', '13 items, 0 to 100', 'Anterior knee pain', 'Poor at separating repeated from single patellar dislocation'],
        ['VAS pain', '100 mm line', 'Any knee pain', 'MCID 19.9 mm knee OA, 20.0 mm anterior knee pain'],
        ['Global rating of change', 'One item, −7 to +7', 'Any condition', 'No MCID set for knee problems'],
        ['SF-36 / SF-12', 'General health, 0 to 100', 'Pair with a knee scale', 'Most reliable ages 18 to 75'],
        ['HSS knee score', '100 points in 7 categories; patient and examiner', 'Knee replacement', 'Valid after knee replacement']
      ], 'Source: Insall & Scott 6e, ch. 42 and 43.')
    ], more: [
      facts(
        ['PROs should be one of many tools, used to guide decisions in the clinic as well as in research.', 'Insall & Scott ch. 43.'],
        ['Use instruments whose validity and reliability have been shown in a well-designed study in your type of patient.', 'Insall & Scott ch. 43.']
      ),
      link('/tools/lysholm-score', 'Lysholm score calculator'),
      link('/tools/score-change', 'Is the change bigger than the MCID?'),
      link('/tools/limb-symmetry', 'Limb symmetry index')
    ] },
    { id: 'tables', title: 'Lysholm and Tegner in full', blocks: [
      fig('sp-score-lysholm', 'Lysholm scale: limp 5, support 5, locking 15, stairs 10, instability 25, pain 25, swelling 10, squatting 5; total 100.', INS('chapter 42, Table 42.1 (adapted from Lysholm and Gillquist, 1982)', '570')),
      fig('sp-score-tegner', 'Tegner and Lysholm activity scale: level 10 national or international soccer, down to level 0 sick leave or disability pension because of knee problems.', INS('chapter 42, Table 42.2 (adapted from Tegner and Lysholm, 1985)', '571'))
    ], more: [
      facts(
        ['Levels 1 to 5 are work and recreational sport, 6 to 9 competitive and higher recreational sport, 10 the highest elite level. Rate current and pre-injury level.', 'Insall & Scott ch. 43.'],
        ['The Lysholm score has acceptable responsiveness and psychometric properties 25 years after its introduction.', 'Insall & Scott ch. 42.']
      ),
      link('/tools/lysholm-score', 'Lysholm score calculator')
    ] },
    { id: 'read', title: 'Reading a change', blocks: [
      table('Words that matter', ['Term', 'Meaning', 'How to use it'], [
        ['MCID', 'The magnitude of change a patient interprets as important', 'A change smaller than the MCID may not matter to the patient'],
        ['MDC', 'The change that must occur before the instrument can confidently detect a difference', 'A change smaller than the MDC may be measurement error'],
        ['Ceiling effect', 'Healthy people score at the top, so change cannot show', 'Pick a scale suited to athletes, or combine with an activity scale'],
        ['Population', 'Each value is from a specific group', 'Quote the range and the group, as in Table 43.1']
      ], 'Source: Insall & Scott 6e, ch. 43, Table 43.1.')
    ], more: [
      warn('Printed values differ widely by population (IKDC MCID 3.19 to 16.7; Cincinnati 14.0 to 26.0). Treat them as guides, not pass marks.'),
      link('/tools/score-change', 'Change calculator: score before, score now')
    ] },
    { id: 'laxity', title: 'Objective laxity: KT-1000 numbers', blocks: [
      table('What the arthrometer showed', ['Group', 'Finding', 'Source'], [
        ['120 normal people', '97% had less than 3 mm right-to-left difference', 'Insall & Scott ch. 42 (Daniel et al.)'],
        ['33 acute ACL injuries, manual maximum test', '3 mm or more difference in 90%', 'Insall & Scott ch. 42'],
        ['Arthroscopically confirmed ACL tears', '96% had a maximum manual test with more than 3 mm side-to-side difference', 'Insall & Scott ch. 42'],
        ['41 documented PCL ruptures', '40 had pathological laxity by this method', 'Insall & Scott ch. 42'],
        ['Limits', 'Useful for anteroposterior translation only; does not assess rotation or varus-valgus instability', 'Insall & Scott ch. 42 (Bach et al.)']
      ], 'Source: Insall & Scott 6e, ch. 42.')
    ], more: [
      facts(
        ['Reports should include the 89 N value, the manual maximum, the compliance index and the side-to-side difference, because test parameters vary.', 'Insall & Scott ch. 42.'],
        ['In a prospective study, the early KT grade predicted the late KT grade.', 'Insall & Scott ch. 42.']
      )
    ] },
    { id: 'stats', title: 'Risk words in plain terms', blocks: [
      table('Common measures', ['Measure', 'Calculation', 'Reading'], [
        ['Prevalence', 'Existing cases divided by the population at risk', 'Proportion with the outcome now'],
        ['Incidence', 'New cases in a set time divided by the population at risk', 'Proportion of new cases in that period'],
        ['Absolute risk', 'New outcomes divided by population at risk', 'For example 6 of 100 poor outcomes at 6 months is 6%'],
        ['Relative risk', 'Incidence in the exposed group divided by incidence in the unexposed group', '1.0 equal; above 1.0 greater risk when exposed; below 1.0 less'],
        ['Odds ratio', 'Odds of outcome in exposed divided by odds in unexposed', 'Same reading as relative risk']
      ], 'Source: Insall & Scott 6e, ch. 43, Table 43.2.')
    ] }
  ]
});
