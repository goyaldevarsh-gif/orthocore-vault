import { cards, dodont, facts, ifthen, link, p, pack, pearl, quickFig, sequence, table, warn } from './kit';

const VIER = 'Courtesy: Vier BR, Mombell KW, Gagliano EL, King NM, McDonald LS. Extravasation of fluid in arthroscopic shoulder surgery requiring prolonged intubation: a case report. Patient Saf Surg 2019;13:21, Figure 2 (CC BY 4.0).';

export const scopyFluid = pack({
  id: 'scopy-fluid-guide', title: 'Fluid, Pumps and Pressure', place: 'scopyBasics', updated: '2026-12-23',
  summary: 'How the joint is filled and cleared, what pressure to set, why the picture turns red, and how to spot fluid leaking into the arm or leg',
  aliases: ['arthroscopy fluid', 'irrigation', 'arthroscopy pump', 'pump pressure', 'gravity inflow', 'inflow outflow', 'extravasation', 'fluid extravasation', 'compartment syndrome arthroscopy', 'visualisation shoulder arthroscopy', 'hypotensive anaesthesia shoulder', 'epinephrine irrigation fluid', 'tranexamic acid shoulder arthroscopy', 'Bernoulli turbulence', 'dual roller pump', 'bleeding arthroscopy'],
  badges: ['AANA Knee', 'AANA Shoulder', 'McDermott 2023'],
  basis: 'AANA The Knee ch. 1, 3, 4, 6 · AANA The Shoulder ch. 12, 14, 18, 23 · McDermott, Clin Shoulder Elb 2023',
  tagline: 'Fluid opens the joint and washes the picture. Too little and you cannot see, too much and it leaks into the limb.',
  stats: [
    ['30–40', 'mm Hg a pump needs in a routine knee', 'op', 'AANA Knee ch. 6 (meniscal resection): with a pump, a distension pressure of 30 to 40 mm Hg is typically all that is necessary.'],
    ['35–60', 'mm Hg: the shoulder starting pressures in the AANA chapters', 'info', 'AANA Shoulder: ch. 14 starts at 35 and goes up to 50, ch. 12 starts at 60, ch. 18 keeps 45 as the highest, ch. 23 stays below 50. McDermott 2023 sets 35.'],
    ['60', 'mm Hg: pumps are accurate below this, not above', 'warn', 'AANA Knee ch. 1: in a comparison of four pumps, the pressure measured in the joint matched the set pressure only below 60 mm Hg.'],
    ['<20%', 'Fall from baseline blood pressure in the beach chair', 'danger', 'McDermott 2023: systolic above 90 mm Hg and a fall under 20% from baseline is usually recommended in the beach chair position.']
  ],
  look: [
    ['Know your pump. A set pressure on one pump is not the same pressure on another.', 'AANA Knee ch. 1.'],
    'Before and during the case: feel the calf (knee) or look at the neck and chest (shoulder)'
  ],
  act: [
    ['Start low: 30 to 40 mm Hg in the knee. Raise only if the picture needs it.', 'AANA Knee ch. 6. The pump pressure and the pressure inside the joint are not the same, so more is not better.'],
    ['Use outflow in bursts, not all the time.', 'AANA Knee ch. 1: continuous outflow uses more fluid, and continuous suction makes it hard to keep the joint distended.'],
    ['Stop a leak at the portal with a cannula or a finger.', 'McDermott 2023: fluid streaming out of a portal swirls blood into the picture (Bernoulli effect).']
  ],
  flags: [
    ['Swelling of the calf, the neck or the chest wall.', 'McDermott 2023: longer operations cause more extravasation, with neck swelling, chest-wall swelling and breathing trouble. AANA Knee ch. 4: palpate the calf compartments.'],
    ['A pump set high for a long time.', 'McDermott 2023: pumps can cause joint damage, extravasation, more pain and compartment syndrome.']
  ],
  numbers: ['Knee: 30 to 40 mm Hg.', 'Shoulder: AANA authors start between 35 and 60 mm Hg.'],
  key: [
    ['Set the lowest pump pressure that gives a clear picture.', 'AANA Knee ch. 6 and McDermott 2023: high pressures cost you extravasation and pain.'],
    ['Gravity is simple and safe. A pump gives you more pressure and less bleeding.', 'AANA Knee ch. 1: a pump gives improved haemostasis and higher pressures. McDermott 2023: gravity systems cannot reach a high pressure.'],
    ['Watch the limb as well as the screen.', 'McDermott 2023 and AANA Knee ch. 4: swelling is the first sign of fluid outside the joint.']
  ],
  glance: [
    cards('Fluid in the joint', ['Droplet', 'Inflow', 'Gravity bags or a pump', 'info'], ['ArrowDown', 'Outflow', 'Short bursts of suction', 'warn'], ['Gauge', 'Pressure', 'Lowest that works', 'ok']),
    sequence('When the picture goes red', 'Check the pump and the pressure', 'Check the blood pressure (shoulder)', 'Stop the leak at the portal', 'Look for the bleeding point', 'Clear with a short burst of outflow'),
    dodont(['Set the pump pressure low and raise if needed', 'Check the limb for swelling often', 'Know how your own pump reads'], ['Run suction all the time', 'Trust the set pressure as the true pressure', 'Let the operation drag on with a leak'])
  ],
  mistakes: [
    ['Raising the pump higher and higher to clear a red picture', 'Fluid leaks into the limb, and it hurts afterwards.', 'Find the bleeder, lower the blood pressure (shoulder), stop leaks at the portals.'],
    ['Running suction all the time', 'The joint collapses and you lose the view.', 'Use suction in short bursts to clear the cloud.'],
    ['Not looking at the limb', 'Swelling in the calf, neck or chest is found late.', 'Look and feel during the case, and again at the end.']
  ],
  from: 'AANA The Knee ch. 1, 3, 4, 6; AANA The Shoulder ch. 12, 14, 18, 23; McDermott 2023.',
  refs: ['aana-knee-ch1', 'aana-knee-book', 'aana-shoulder-book', 'mcdermott-2023', 'vier-2019'],
  verify: [
    'The pump pressures in the shoulder come from different authors and differ (35 to 60 mm Hg at the start). There is no single value in these books. Use your own pump and the patient’s blood pressure.',
    'Epinephrine and tranexamic acid in the fluid are drugs: the review reports what other authors did, and it says that more research is needed for the best concentration. Use your hospital’s policy and the anaesthetist’s advice.'
  ],
  parts: [
    { id: 'systems', title: 'Gravity or pump', refs: ['aana-knee-ch1', 'mcdermott-2023'], blocks: [
      p('There are three ways to fill a joint. Each has a place.'),
      table('Inflow systems', ['System', 'How it works', 'Good', 'Not so good'], [
        ['Gravity', 'Several bags raised 8 to 10 feet. The pressure in the joint is 50 to 120 mm Hg, depending on outflow.', 'Cheap, reliable, does not push the capsule hard', 'Pressure depends on the bag height and may not clear a bleeding joint'],
        ['Pressure pump (single roller)', 'You set the pressure only.', 'Higher pressure, better haemostasis', 'Does not control flow'],
        ['Pressure and flow pump (double roller)', 'You set pressure and flow.', 'Less bleeding, shorter operation, better view in one study', 'Like any pump: joint damage, extravasation, more pain and compartment syndrome are reported']
      ], 'AANA Knee ch. 1 (gravity at 8 to 10 feet); McDermott 2023 (pressures, pump types and their problems).'),
      facts(
        ['A pump does not show the pressure in the joint.', 'McDermott 2023: in one study of three pumps, the pressure inside the joint was higher than the set pressure in all three.'],
        ['Bending and straightening the knee changes the pressure in the joint.', 'AANA Knee ch. 1.']
      ),
      warn('Do not assume that a number on one pump equals the same number on another pump (AANA Knee ch. 1).')
    ] },
    { id: 'pressure', title: 'Which pressure', refs: ['aana-knee-book', 'aana-shoulder-book', 'mcdermott-2023'], blocks: [
      table('Pressures given by the authors', ['Where', 'Pressure', 'Source'], [
        ['Knee, meniscectomy', '30 to 40 mm Hg is typically all that is necessary', 'AANA Knee ch. 6'],
        ['Shoulder, biceps tenodesis', 'Starts at 35 mm Hg, 50 mm Hg at most, depending on blood pressure and view', 'AANA Shoulder ch. 14'],
        ['Shoulder, rotator cuff', 'Starts at 60 mm Hg. A separate outflow is avoided.', 'AANA Shoulder ch. 12'],
        ['Shoulder, suprascapular nerve', '45 mm Hg at most, with a systolic pressure under 100 mm Hg', 'AANA Shoulder ch. 18'],
        ['Scapulothoracic space', 'Under 50 mm Hg', 'AANA Shoulder ch. 23'],
        ['Shoulder, review authors', 'Typically 35 mm Hg', 'McDermott 2023']
      ], 'Authors differ. Each figure is what that chapter used, not a rule.'),
      pearl('In a stiff or tight joint do not simply raise the pressure. Check that the portals are not leaking and that the blood pressure is not too high.')
    ] },
    { id: 'outflow', title: 'Outflow and a clear picture', refs: ['aana-knee-ch1', 'mcdermott-2023', 'aana-shoulder-book'], blocks: [
      p('Outflow can run through the sheath, through a separate cannula or through the shaver. Each way makes turbulence.'),
      facts(
        ['Use suction in short bursts only to clear debris.', 'AANA Knee ch. 1: continuous suction makes it hard to keep the joint distended.'],
        ['In the cuff repair chapter, the authors avoid a separate outflow.', 'AANA Shoulder ch. 12: a dedicated outflow causes turbulence that hinders the view.'],
        ['Close the gap round the cannula.', 'McDermott 2023: fluid leaking from the anterior portal sucks blood into the field. A cannula or a finger stops it.']
      ),
      ifthen('The picture is red', [
        ['Shoulder, in the beach chair', 'Ask the anaesthetist for the blood pressure', 'McDermott 2023: a systolic pressure above 90 mm Hg and a fall of less than 20% is the usual limit.'],
        ['Fluid leaks at a portal', 'Plug it with a cannula or press with a finger', 'McDermott 2023.'],
        ['One vessel bleeds', 'Find it and cauterise it', 'McDermott 2023: bleeding points in the subacromial space are known.']
      ], 'McDermott 2023; our summary.')
    ], more: [
      table('Adding drugs to the shoulder fluid', ['Drug', 'What the review reports', 'Concerns'], [
        ['Epinephrine', 'Better clarity. A meta-analysis of 3 trials (238 patients) found clearer view and less need to raise the pump, with no adverse event. Two studies used 0.33 mg/L.', 'Rare reports of cardiomyopathy, arrhythmia and encephalopathy. Cost.'],
        ['Tranexamic acid', 'IV: clearer view, less haemarthrosis and less pain. In one comparison it gave a similar view to epinephrine.', 'Concerns raised: clots, heart attack, vision problems, cartilage toxicity. Studies of its safety did not find more clots.'],
        ['Norepinephrine', 'In one study 0.66 mg/L cut slow-heart-rate events and gave a similar view.', 'Few data.']
      ], 'McDermott 2023. These are reports of what other authors used. Drug doses belong to your anaesthetist and your hospital.')
    ] },
    { id: 'leak', title: 'Fluid in the wrong place', refs: ['aana-knee-book', 'mcdermott-2023', 'vier-2019'], blocks: [
      warn('Swelling that is not in the joint is a warning. In the knee, feel the calf. In the shoulder, look at the neck and the chest wall.'),
      quickFig('scopy-extravasation-ct', 'CT scan showing paratracheal edema after a shoulder arthroscopy.', VIER),
      p('One case report: a 65-year-old had a rotator cuff repair in the lateral position. The pump ran at 25 then 35 mm Hg, and the operation took 3 h 53 min. When the drapes came off the face and neck were swollen on the operated side. The CT showed soft-tissue oedema of the neck, chest and face, and the trachea was pushed to one side. She stayed intubated overnight in intensive care and was extubated the next morning (Vier 2019).'),
      facts(
        ['In arthroscopic repair of a tibial plateau fracture, feel the calf compartments again and again.', 'AANA Knee ch. 4: this is so that fluid leaking out does not cause a compartment syndrome. Dry arthroscopy whenever possible lowers the leak and the risk.'],
        ['When posterior pathology is dealt with, such as a popliteal cyst, use gravity inflow only.', 'AANA Knee ch. 3: this lowers the chance of fluid leaking out behind the knee into a compartment syndrome or a venous problem.'],
        ['In the shoulder, a long operation brings neck swelling, chest-wall swelling and breathing difficulty.', 'McDermott 2023: extravasation was more common in the lateral position in one systematic review.']
      ),
      link('/topic/scopy-positioning-guide', 'Positioning and blood pressure in the beach chair'),
      link('/topic/scopy-tower-guide', 'The tower and the pump controls')
    ] }
  ]
});
