import { APLEY_FIG as APLEY, INSALL_FIG as INSALL } from '../courtesy';
import { cards, dodont, fig, how, ifthen, link, p, pack, pearl, quickFig, rec, remember, sequence, table, warn } from './kit';

export const arthroplastyVte = pack({
  id: 'arthroplasty-vte-guide', title: 'Clots After TKR and THR', place: 'perioperative', updated: '2026-12-23',
  summary: 'Aspirin, LMWH, rivaroxaban or warfarin? What the new 18,883-patient PEPPER trial says, who is at high risk, how long, and what to do when the calf swells',
  aliases: ['VTE', 'DVT', 'pulmonary embolism', 'PE', 'thromboprophylaxis', 'aspirin after TKR', 'aspirin after THR', 'LMWH', 'enoxaparin', 'rivaroxaban', 'apixaban', 'dabigatran', 'warfarin', 'PEPPER trial', 'CRISTAL trial', 'EPCAT', 'ICM-VTE', 'Caprini', 'foot pump', 'IPC', 'stockings', 'calf swelling after TKR', 'blood thinner after joint replacement'],
  badges: ['PEPPER, NEJM 2026', 'CRISTAL, JAMA 2022', 'NICE NG89', 'ICM-VTE 2022'],
  basis: 'PEPPER (N Engl J Med 2026) · CRISTAL (JAMA 2022) · NICE NG89 · ICM-VTE 2022 · Insall & Scott 6th ed. ch. 190 and 193 · Apley p. 324',
  tagline: 'Every thinner is a trade: fewer clots against more bleeding. First ask which one this patient fears more.',
  stats: [
    ['1.26 / 1.23 / 0.94%', 'Clot or death: aspirin / warfarin / rivaroxaban', 'info', 'PEPPER, 18,883 patients, 30 days of drug, 6 months of watching. The differences are small. Aspirin could not be shown to be as good.'],
    ['2.91 / 3.36 / 3.48%', 'Bleeding, wound surgery or heart attack, same order', 'warn', 'So the drug that prevents more clots also makes more trouble in the wound. Nobody wins on both sides.'],
    ['Day 10', 'Average time of a clot after TKR', 'danger', 'The patient is at home. In more than half the clot came after discharge.'],
    ['Walk', 'The prevention that everyone gets', 'ok', 'The calf muscle is the pump of the vein. A drug cannot replace it.']
  ],
  look: ['Earlier clot? Cancer? Bedridden? Very heavy?', 'Bleeding risk: ulcer, bad kidneys, other thinners.'],
  act: [
    ['Write one plan: drug, dose, first dose, last day.', 'Most errors happen at discharge. Nobody knows who stops it.'],
    ['High risk of clots: a real anticoagulant, not aspirin.', 'The trials for aspirin hardly included these patients.']
  ],
  flags: [
    ['Breathless, chest pain, fast pulse: treat as lung clot until you know.', 'Oxygen, CT of the lung arteries, talk to the physician.'],
    ['Bleeding wound on a thinner: hold the drug and look at the knee.', 'A wet wound for a week is a bigger danger than a small calf clot.']
  ],
  numbers: ['NICE hip: 28 days or more. NICE knee: 14 days.', 'Fatal lung clot without prophylaxis: 0.1 to 2.0% (Insall ch. 105).'],
  key: [
    ['After a TKR clots sit in the calf. After a THR more often near the groin.', 'In the knee the vein is folded and blood stands still. In the hip the femoral vein is twisted when the leg is turned.'],
    ['Most clots make no signs.', 'So no swelling does not mean no clot. And a routine scan finds many that never matter.'],
    ['A swollen leg after TKR is usual.', 'It becomes suspicious when it is new, one-sided, painful in the calf, or there in the morning.'],
    ['Aspirin is accepted, but the debate is open.', 'ICM-VTE 2022 calls it the best choice for most. CRISTAL and PEPPER found a few more clots with it.'],
    ['Never two thinners by accident.', 'Heart patients often take one already. Add up.']
  ],
  glance: [
    cards('Choose by risk', ['CheckCircle2', 'Usual risk', 'Aspirin, LMWH or rivaroxaban', 'ok'], ['TriangleAlert', 'High clot risk', 'LMWH or rivaroxaban', 'danger'], ['Droplet', 'High bleeding risk', 'Pump first, drug later', 'warn']),
    sequence('The path', 'Risk of clot', 'Risk of bleeding', 'Pump in theatre', 'Walk on day 0', 'First dose when dry', 'Last day on paper'),
    dodont(['Start when the wound is dry', 'Teach the warning signs'], ['Scan every calf', 'Stockings on a leg with poor blood flow'])
  ],
  mistakes: [
    ['First dose too early', 'Haematoma, wet wound, infection.', 'Most surgeons wait 12 to 24 hours for tablets of the Xa group (Insall & Scott).'],
    ['No end date on the discharge card', 'The patient takes it for 3 days or for 3 months.', 'Write the last day as a date.'],
    ['Calling every swollen leg a clot', 'Full dose anticoagulant in a fresh knee: a big haematoma.', 'Examine, ultrasound, then treat.']
  ],
  from: 'Pellegrini 2026 (PEPPER); Sidhu 2022 (CRISTAL); NICE NG89; ICM-VTE 2022 through a lecture; Insall & Scott ch. 190 and 193 (pp. 2025–2043); Apley p. 324.',
  refs: ['pepper-2026', 'cristal-2022', 'nice-ng89', 'icm-vte-2022', 'insall-6e-ch190', 'insall-6e-ch193', 'apley10-ch12', 'hkb-anticoag'],
  verify: [
    'PEPPER was read as an abstract. “Not non-inferior” means: the trial could not show that aspirin is as good. It does not say how much worse it is.',
    'CRISTAL: aspirin 3.45% against enoxaparin 1.82% symptomatic clots in 90 days. Most of the difference came from clots below the knee.',
    'ICM-VTE 2022 (aspirin as first choice, called strong) was read in a lecture handout of one of its leaders, before PEPPER was published.',
    'Rivaroxaban and apixaban doses follow Insall & Scott and the American label. Check your product label and kidney function.',
    'The risk score in the figure was tested in one Indian study. NICE asks for any published tool.'
  ],
  parts: [
    { id: 'why', title: 'Why here, why now', refs: ['insall-6e-ch190', 'apley10-ch12'], blocks: [
      p('Three things make a clot: slow blood, a hurt vein, and blood that clots too easily. A joint replacement does all three in one hour.'),
      quickFig('apley-12-2', 'The pyramid: for one fatal lung clot there are many that nobody notices.', APLEY('12.2', '322')),
      table('Knee and hip are different', ['', 'TKR', 'THR'], [
        ['Where', 'Calf, over 90%', 'Calf, and femoral vein near the lesser trochanter'],
        ['Why', 'Vein folded behind the bent knee', 'Vein twisted when the leg is turned'],
        ['What helps most', 'Pump and walking, plus drug', 'Drug, plus walking'],
        ['Symptoms in 3 months', 'About 2%', 'About 1.5%']
      ], 'Insall & Scott ch. 190 (pp. 2025–2026) and Figure 193.1.'),
      fig('insall-193-1', 'Clots after surgery, day by day. The knee is steep in the first 2 weeks. The hip goes on for longer.', INSALL('193.1', '2039')),
      fig('apley-12-3', 'What we prevent: clots pulled from the lung, and years later a brown, hard, ulcerated leg.', APLEY('12.3', '323'))
    ] },
    { id: 'choose', title: 'Which drug?', refs: ['pepper-2026', 'cristal-2022', 'nice-ng89', 'icm-vte-2022'], blocks: [
      p('For years the question was open: is cheap aspirin enough? Now two big trials have an answer: almost.'),
      table('The two big trials', ['', 'PEPPER 2026', 'CRISTAL 2022'], [
        ['Patients', '18,883 in USA and Canada', '9,711 in Australia'],
        ['Aspirin', '81 mg twice a day', '100 mg once a day'],
        ['Against', 'Warfarin, rivaroxaban 10 mg', 'Enoxaparin 40 mg'],
        ['For how long', '30 days', 'Hip 35, knee 14 days'],
        ['Clots', '1.26 / 1.23 / 0.94% (with death)', '3.45% against 1.82%'],
        ['Bleeding, wound surgery or heart attack', '2.91 / 3.36 / 3.48%', 'Major bleeding: no real difference']
      ], 'Pellegrini et al., NEJM 2026; Sidhu et al., JAMA 2022.'),
      table('What NICE allows', ['Hip', 'Knee'], [
        ['LMWH 10 days, then aspirin 28 days', 'Aspirin 14 days'],
        ['LMWH 28 days with stockings', 'LMWH 14 days with stockings'],
        ['Rivaroxaban', 'Rivaroxaban']
      ], 'NICE NG89. Aspirin 75 or 150 mg.'),
      table('The drugs in one look', ['Drug', 'Good', 'Bad'], [
        ['Aspirin', 'Cheap, easy, dry wounds', 'A few more clots'],
        ['LMWH', 'Well known, strong', 'Injection, kidney'],
        ['Rivaroxaban, apixaban', 'Tablet, fixed dose', 'Bleeding, kidney, price'],
        ['Warfarin', 'Can be reversed', 'Slow, blood tests, food']
      ], 'Our own summary of Insall & Scott ch. 193, Table 193.1.'),
      fig('insall-193-2', 'Where each drug cuts the chain. Aspirin is not in the picture. It works on platelets.', INSALL('193.2', '2039')),
      fig('insall-193-3', 'Warfarin has a narrow road: too low and the clot comes, too high and the patient bleeds. INR 2 to 3.', INSALL('193.3', '2040'))
    ] },
    { id: 'risk', title: 'Who is at high risk?', refs: ['insall-6e-ch193', 'nice-ng89'], blocks: [
      p('Do not ask “which drug do we use in our hospital?”. Ask “which patient is this?”'),
      fig('insall-193-4', 'A simple score for the ward: above 2 points is high risk. It was tested in Indian patients with TKR.', INSALL('193.4', '2042')),
      ifthen('Then', [
        ['Earlier clot, active cancer, known clotting disease', 'LMWH or rivaroxaban, longer. Ask the physician'],
        ['Already on an anticoagulant for the heart', 'Go back to it. No second drug on top'],
        ['Recent ulcer, bleeding, platelets low', 'Pump and walking. Drug when it is safe'],
        ['Kidneys bad', 'Lower dose or another drug'],
        ['None of these', 'Aspirin, LMWH or rivaroxaban by your protocol']
      ], 'Our own reading of the trials, NICE NG89 and Insall & Scott ch. 193.'),
      link('/tools/caprini', 'Caprini score'), link('/tools/cockcroft-gault', 'Kidney function')
    ] },
    { id: 'do', title: 'Pump, dose, warning signs', refs: ['insall-6e-ch193'], blocks: [
      how(
        ['In theatre', 'Pump on the other leg. Short time with the knee fully bent and forward.', 'In this position the vein posterior to the knee is folded.'],
        ['Day 0', 'Ankle up and down, ten times every hour. Out of bed.'],
        ['First dose', 'When the wound is dry. LMWH and Xa tablets mostly after 12 to 24 hours.', 'The label of rivaroxaban allows 6 to 10 hours. Many surgeons wait.'],
        ['Pump', 'Works only when it is worn, up to 18 hours a day.', 'On the chair next to the bed it does nothing.'],
        ['Home', 'Name, dose, last day, warning signs. On paper.']
      ),
      ifthen('The leg is swollen', [
        ['Both ankles, evening, gone in the morning', 'Usual. Raise and walk'],
        ['Whole calf, new, painful, one side', 'Ultrasound today'],
        ['Thigh blue, very swollen', 'Emergency'],
        ['Breathless or faint', 'Oxygen, CT of the lung arteries, physician']
      ]),
      rec('ICM-VTE 2022', 'Low-dose aspirin is the most effective and safest prevention for most patients after TKR or THR. Written before the PEPPER trial.', 'icm-vte-2022', 'Strong'),
      warn('Spinal or epidural and thinner: respect the hours. See the block page.'),
      link('/topic/anaesthesia-eras-guide', 'Blood thinner and spinal'), link('/topic/tkr-complications-guide', 'Clot or fat?'),
      pearl('Ask every patient at day 10: “How is the calf? And how is the breath?” This is when it happens.'),
      remember(['WALK, PUMP, PILL, DATE', 'Four parts of every plan.'])
    ] }
  ]
});
