import { CAMPBELL_FIG as CAMPBELL, INSALL_FIG as INSALL } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, otTips, p, pack, quickFig, remember, sequence, table, warn } from './kit';

export const tkrComplications = pack({
  id: 'tkr-complications-guide', title: 'TKR Complications', place: 'kneeAfter', updated: '2026-12-23',
  summary: 'What can go wrong after a knee replacement, when it shows, how to pick it up early and the first thing to do',
  aliases: ['complications after knee replacement', 'wound drainage', 'wound leak', 'skin necrosis', 'haematoma', 'hematoma', 'foot drop', 'peroneal nerve palsy', 'popliteal artery', 'fat embolism', 'DVT after TKR', 'early complications', 'late complications', 'stiff knee', 'patellar clunk'],
  badges: ['Insall & Scott', 'Campbell'],
  basis: 'Insall & Scott 6th ed. ch. 169 · Campbell (2021) ch. 7',
  tagline: 'Know the calendar. Each complication has its own week.',
  stats: [
    ['Over 90%', 'of knees still in place at 20 years', 'ok', 'Most knees do very well. This page is about the few that do not (Insall & Scott).'],
    ['5 to 7 days', 'Wound still leaking: act', 'danger', 'Each extra day of leaking raises the risk of deep infection. More than 7 days predicts a second operation.'],
    ['Week 3 to 4', 'Highest risk of a fatal lung clot', 'warn', 'The patient is at home by then. This is why prophylaxis goes on after discharge.'],
    ['Pulse + foot', 'Check in recovery', 'info', 'Artery injury and foot drop are found by looking, not by a scan.']
  ],
  look: ['Dressing: dry, spotted or soaked?', 'Foot: warm, pulse, lifts up?', ['Pain at rest, fever, or a knee that never felt good.', 'Infection until you have shown that it is not.']],
  act: [
    ['Leaking wound: stop bending, press, hold the blood thinner, watch daily.', 'Movement and thinners keep the leak open.'],
    ['Foot drop: open the dressing and bend the knee now.', 'It takes pressure and stretch off the peroneal nerve.']
  ],
  flags: [
    ['Cold foot or no pulse: vascular surgeon at once.', 'Hours decide between a repaired leg and an amputation.'],
    ['Breathless and confused on day 1 to 3: fat or clot.', 'Give oxygen first, then find the cause.']
  ],
  numbers: ['Artery injury 0.03 to 0.2%. About 1 in 4 of these legs is lost.', 'Infection within 2 years: about 1.5% (Medicare).'],
  key: [
    ['A leaking wound is not “just ooze” after day 5.', 'The path that lets fluid out also lets bacteria in.'],
    ['Never squeeze or probe a haematoma.', 'You push skin bacteria down to the implant.'],
    ['No antibiotic for a leak until you have a plan and samples.', 'Tablets hide the infection and make the culture negative.'],
    ['Most nerve palsies get better, at least partly.', 'So splint the foot and wait. But act at once on pressure from the dressing.']
  ],
  glance: [
    sequence('The calendar', 'Day 0: pulse, foot', 'Day 1–3: fat, clot', 'Week 1: wound', 'Week 3–4: lung clot', 'Week 6: stiff', 'Years: wear, loose, fracture'),
    cards('Early or late?', ['Droplet', 'Wound', 'Leak, haematoma, dead skin', 'danger'], ['Zap', 'Nerve and artery', 'Same day problem', 'danger'], ['Repeat', 'Stiff knee', 'Weeks', 'warn'], ['Shuffle', 'Unstable', 'Early: technique. Late: wear', 'warn'], ['Bone', 'Loose or broken', 'Years', 'info']),
    dodont(['Look at the wound every day', 'Write pulse and foot movement before and after', 'Phone number for the patient'], ['Probe a haematoma', 'Tight dressing over the fibular neck', 'Tablets for a leak and “review in a week”'])
  ],
  mistakes: [
    ['Antibiotic tablets for a leaking wound', 'Leak goes on. Infection is hidden and becomes chronic.', 'Rest the knee, press, hold the thinner. Not dry after 5 to 7 days: wash out.'],
    ['“The foot is weak because of the block”', 'The palsy or the artery injury is found a day late.', 'Write foot power and pulse before surgery and again when the block wears off.'],
    ['New cut beside an old scar', 'The strip of skin between them dies.', 'Use the old scar. If there are two, take the outer one.']
  ],
  from: 'Insall & Scott ch. 169, pp. 1858–1883; Campbell ch. 7, pp. 458–470.',
  refs: ['insall-6e-ch169', 'campbell-2021-ch7'],
  verify: [
    'Percentages come from the studies quoted in the two books. Your hospital may differ.',
    'When to wash out a leaking wound: 5 days (authors) or one week in the same chapter. We show 5 to 7 days.',
    'Fat embolism day 1 to 3: the book gives 48 to 72 hours for the full picture.',
    'Clot prevention drugs and doses are in the VTE topic. They are not repeated here.'
  ],
  parts: [
    { id: 'wound', title: 'The wound', refs: ['insall-6e-ch169', 'campbell-2021-ch7'], blocks: [
      p('The implant lies just under the skin. So a small wound problem is a big problem. The rule is simple: dry within a week, or go back to theatre.'),
      quickFig('insall-169-2', 'Dead skin over the front of the knee. The metal is only a few millimetres below.', INSALL('169.2', '1861')),
      ifthen('What do you see?', [
        ['A few spots in the first days', 'Press, rest the knee, look again tomorrow', 'Thin blood-stained fluid is common early.'],
        ['Still wet after 5 to 7 days', 'Theatre: open, wash, deep samples', 'After 7 days, reoperation is very likely anyway. Early washing gives less infection.'],
        ['Tense, painful swelling', 'Watch if skin is safe. Empty it in theatre if skin is at risk', 'Many haematomas settle by themselves.'],
        ['Dead skin under 4 cm, over the patella', 'Let it heal, or skin graft, or small flap', 'There is living tissue below.'],
        ['Dead skin over the tendon or tubercle', 'Muscle flap (inner gastrocnemius)', 'Graft does not take on bare tendon.']
      ], 'Insall & Scott ch. 169, pp. 1861–1863.'),
      how(
        ['Same set-up as the first operation', 'Assume deep infection until cultures say no.'],
        ['Take deep samples', 'Before the antibiotic, if the patient is well.'],
        ['Joint layer open? Change the insert', 'Then wash behind it too.'],
        ['Stop the bleeding, close in layers, drain'],
        ['Hold bending and drug thinners for a short time', 'Use foot pumps meanwhile.']
      )
    ], more: [
      facts(
        ['Early return for a wound problem: 0.33% of 17,784 knees.', 'After it, 2-year deep infection was 6% against 0.8%. So the wound matters for years (Galat).'],
        ['Tourniquet: about 125 mmHg above mean pressure.', 'More pressure means more bruising of skin and muscle.'],
        ['Old crossing scar: cross it at 90 degrees.', 'A narrow angle (below 60 degrees) leaves a tip of skin with no blood.'],
        ['Bad skin before surgery: tissue expander for 8 to 10 weeks, or a flap and then wait 12 weeks.', 'New skin must be safe before the implant goes in.']
      ),
      otTips('Insall & Scott ch. 169, p. 1862.',
        ['Find the lateral genicular artery', 'It is the usual source of a big bleed. Burn it before you close.'],
        ['Plug the femoral canal', 'Bone plug in the rod hole. Less blood in the knee.'],
        ['Check the back capsule', 'With the trial out, look for small vessels.'])
    ] },
    { id: 'clot', title: 'Clots and fat embolism', refs: ['insall-6e-ch169'], blocks: [
      p('Both make the patient breathless. Time and skin tell them apart.'),
      table('Clot or fat?', ['Clot to the lung', 'Fat embolism'], [
        ['Any time, peak danger in weeks 3 to 4', 'First 48 to 72 hours'],
        ['Chest pain, fast pulse, swollen calf', 'Confused, fast breathing, small red spots'],
        ['CT of the lung arteries', 'Low oxygen, platelets below 150,000. No single test'],
        ['Thin the blood', 'Oxygen and support']
      ], 'Insall & Scott ch. 169, pp. 1858–1860. “CT” is current practice.'),
      facts(
        ['Without prevention: a vein clot in about half of single knees, 3 in 4 of double knees.', 'Most are small and in the calf. This is why every patient gets prevention.'],
        ['Lung clot in the first 3 months: 0.81% for one knee, 1.44% for both together.', 'Twice the surgery, twice the time in bed (122,385 Medicare patients).'],
        ['The rod pushes fat into the blood.', 'Pressure in the canal rises to 500 to 1000 mmHg. A bigger entry hole and a slow, fluted rod let it escape.']
      ),
      otTips('Insall & Scott ch. 169.', ['Over-drill the femoral entry', 'Fat comes out of the hole and not into the veins.'], ['Suck the canal, then slide the rod slowly', 'Speed makes pressure.'], ['Both knees the same day', 'Think of a method without a rod.']),
      link('/topic/vte-prophylaxis', 'VTE prevention: who gets what')
    ] },
    { id: 'nerve', title: 'Nerve and artery', refs: ['insall-6e-ch169', 'campbell-2021-ch7'], blocks: [
      p('Test the foot and feel the pulse before the operation, in recovery, and when the block has worn off. This takes one minute.'),
      ifthen('Foot does not lift', [
        ['Now', 'Open the dressing. Bend the knee', 'In two cases in one series this helped at once.'],
        ['Next days', 'Ankle splint and daily stretching', 'It stops the ankle from getting stiff in the down position.'],
        ['No recovery after months', 'Nerve test, talk to a nerve surgeon', 'Five late releases in one report all did better.']
      ], 'Insall & Scott ch. 169, pp. 1864–1865; Campbell ch. 7, p. 468.'),
      table('Who is at risk?', ['Nerve (foot drop)', 'Artery'], [
        ['Valgus with a bent knee, corrected in one go', 'Hard, calcified arteries on X-ray'],
        ['Earlier spine surgery', 'Pain on walking that comes from blood flow'],
        ['Tourniquet over 90 minutes', 'Earlier bypass'],
        ['Epidural after surgery, high BMI', 'Force used to straighten the knee']
      ], 'Campbell ch. 7, p. 468; Insall & Scott ch. 169, pp. 1863–1864.'),
      quickFig('insall-169-4', 'White lines behind the knee are hard arteries. Ask a vascular surgeon before you operate, and think of no tourniquet.', INSALL('169.4', '1863')),
      warn('Do not operate when there is rest pain, an ulcer from poor blood flow, or dead toes. Blood flow comes first.')
    ], more: [facts(
      ['Peroneal palsy: 0.12% in 383,000 knees. Older series: up to 2%.', 'Small palsies recover and are not reported.'],
      ['In one series 13 of 25 followed palsies recovered fully in 5 years. The rest partly.', 'Palsies that were not complete at the start did better (Asp and Rand).'],
      ['Late swelling with blood, again and again: think of a false aneurysm.', 'Do a vascular scan before you put a needle in.']
    )] },
    { id: 'later', title: 'Weeks to years later', refs: ['insall-6e-ch169', 'campbell-2021-ch7'], blocks: [
      p('After the wound has healed there are only six reasons for a bad knee. Ask about each one.'),
      table('Six late problems', ['Problem', 'Clue', 'Open'], [
        ['Infection', 'Pain at rest, never pain free, high CRP', 'PJI checklist below'],
        ['Unstable', 'Swelling, stairs are difficult, bends very well', 'Instability page'],
        ['Stiff', 'Under 90 degrees at 6 weeks', 'Stiffness page'],
        ['Patella and tendon', 'Front pain, clunk, cannot lift the leg', 'Stiffness page'],
        ['Loose or worn', 'Pain with the first steps, change on X-ray', 'Wear page'],
        ['Fracture', 'A fall, and cannot stand', 'Fracture page']
      ], 'Insall & Scott ch. 169 and 171; Campbell ch. 7, pp. 465–471.'),
      fig('insall-172-1', 'A sinus over the knee. This is infection. No other test is needed to say so.', INSALL('172.1', '1918')),
      fig('campbell-7-78', 'Patellar clunk: a lump above the patella catches in the box of a PS femur.', CAMPBELL('7.78', '467')),
      link('/checklists/pji-workup', 'PJI work-up'),
      link('/topic/instability-dislocation-guide', 'Instability and dislocation'),
      link('/topic/stiffness-extensor-guide', 'Stiffness and extensor mechanism'),
      link('/topic/knee-implant-failure-guide', 'Wear, loosening, osteolysis'),
      link('/topic/arthroplasty-periprosthetic-fractures-guide', 'Fractures around the implant')
    ] },
    { id: 'high-risk', title: 'Patients who need more care', refs: ['campbell-2021-ch7'], blocks: [
      ifthen('Your patient has…', [
        ['Diabetes', 'Sugar control before surgery', 'More infection and slower wounds.'],
        ['Earlier tibial osteotomy', 'Old scar, or leave a skin bridge of 8 cm. PS knee', 'The patella sits low, and the outer tibia is thin.'],
        ['No patella (removed before)', 'PS knee', 'The PCL alone does not hold the tibia back.'],
        ['Haemophilia', 'Factor VIII to 100% with a blood specialist', 'They bleed into the knee.'],
        ['HIV', 'Counsel about infection: 7.7% against 3.3% in one report', 'Risk is less when the disease is controlled.'],
        ['Psoriasis over the knee', 'Clear the skin first', 'Plaques carry many bacteria.']
      ], 'Campbell ch. 7, pp. 453–459.'),
      fig('campbell-7-64', 'After a high tibial osteotomy the outer tibia is often short of bone.', CAMPBELL('7.64', '457')),
      remember(['DRY, WARM, MOVING', 'Dry wound, warm foot, moving toes. Say it at every round.']),
      link('/topic/preop-evaluation-guide', 'All values to reach before surgery')
    ] }
  ]
});
