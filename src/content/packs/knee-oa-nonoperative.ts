import { INSALL_FIG as INSALL } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, p, pack, pearl, quickFig, rec, remember, sequence, table, warn } from './kit';

const AAOS = 'Courtesy: AAOS. Management of Osteoarthritis of the Knee (Non-Arthroplasty), 3rd ed., published 31 Aug 2021, summary of recommendations, pp. 7–13. Shortened by us.';

export const kneeOaNonoperative = pack({
  id: 'knee-oa-nonoperative-guide', title: 'Knee OA Without Surgery', place: 'kneeBasics', updated: '2026-12-23',
  summary: 'What really helps before a knee replacement: exercise, weight, tablets, braces and injections, with what AAOS and NICE say about each',
  aliases: ['conservative management knee OA', 'non-operative knee OA', 'knee OA treatment', 'knee injection', 'steroid injection knee', 'hyaluronic acid', 'viscosupplementation', 'PRP knee', 'stem cell knee', 'glucosamine', 'physiotherapy knee OA', 'NSAID knee', 'unloader brace', 'weight loss knee', 'walking stick', 'quadriceps exercise', 'paracetamol knee', 'steroid injection interval', 'how often steroid injection', 'cortisone knee injection gap', 'cane which hand', 'cane in which hand', 'walking stick which side', 'stick opposite hand', 'weight loss knee OA', 'paracetamol knee OA', 'duloxetine', 'knee brace', 'NSAID gel', 'topical NSAID', 'tramadol knee OA'],
  badges: ['AAOS 2021', 'NICE NG226', 'Insall & Scott'],
  basis: 'AAOS 2021 (non-arthroplasty) · NICE NG226 (2022) · Insall & Scott 6th ed. ch. 120',
  tagline: 'Move, lose weight, rub on, then tablets. Needle last.',
  stats: [
    ['3 to 4×', 'Every kilo lost takes this much load off the knee', 'ok', 'The knee carries several times body weight at each step. So a small weight loss is a big relief for the joint (Insall & Scott, ch. 120).'],
    ['50%', 'Less load with a stick in the opposite hand', 'info', 'The stick shares the work of the hip and trunk muscles. In the same hand it helps much less.'],
    ['2–10 weeks', 'How long a steroid injection helps', 'warn', 'NICE gives this range. It is a bridge, not a treatment plan.'],
    ['3 months', 'Shortest gap between two steroid injections', 'danger', 'More often may harm cartilage. And no injection close to a planned knee replacement, because of infection risk.']
  ],
  look: ['Night pain, walking distance, what the patient can no longer do.', ['Is it really the knee?', 'Hip and spine send pain to the knee. Then no knee treatment works.']],
  act: [
    ['Give exercise to everyone, even with a bad X-ray.', 'It helps pain and function at every stage. The X-ray does not decide who may exercise.'],
    ['Start with an NSAID gel. Tablets come after that.', 'The gel gives similar relief in a superficial joint with much less drug in the blood.']
  ],
  flags: [
    ['Strong opioids for knee OA: no.', 'Little gain, real harm, and worse results after a later knee replacement.'],
    ['Hot, swollen knee: do not inject steroid. Aspirate first.', 'If this is infection, the steroid lets it run free.']
  ],
  numbers: ['Weight loss goal: 5% in 20 weeks.', 'NSAID tablet: shortest time, lowest dose, with a stomach protector.'],
  key: [
    ['The strongest treatments are the boring ones.', 'Exercise, education and NSAIDs carry “strong” from AAOS. No injection does.'],
    ['Failure of good non-operative care is part of the indication for surgery.', 'Write down what was tried, for how long, and what it did. You will need this for consent and for insurance.'],
    ['Guidelines disagree on some items. Know both.', 'AAOS and NICE read the same trials but judge the size of the benefit differently.'],
    ['Rest makes it worse.', 'A muscle at rest loses about 3% of its strength per day (Insall & Scott).']
  ],
  glance: [
    sequence('Build it up in this order', 'Explain', 'Exercise', 'Lose weight', 'Gel', 'Tablet', 'Stick or brace', 'Injection', 'Surgery'),
    cards('Four pillars', ['Dumbbell', 'Strong muscle', 'Quadriceps and hip, three times a week', 'ok'], ['Scale', 'Less weight', '5% to start', 'ok'], ['Pill', 'Less pain', 'Gel first', 'info'], ['Accessibility', 'Less load', 'Stick, shoes, brace', 'info']),
    dodont(['Start exercise on the first visit', 'Show how to use the stick', 'Review after 6 to 12 weeks'], ['Prescribe rest', 'Repeat injections without an effect', 'Wash out the knee with a scope for OA'])
  ],
  mistakes: [
    ['“Your X-ray is bad, so do not walk.”', 'Weak quadriceps, more weight, more pain. And a slower recovery after surgery.', 'Say: “Move daily. Some ache is normal. It must settle by the next morning.”'],
    ['Steroid every month', 'Less and less effect, sugar out of control, risk to a later implant.', 'Not more often than every three months. If two did not help, stop.'],
    ['Leaving diabetes out of the talk', 'Sugar can jump for some days after a steroid injection.', 'Warn the patient, and ask them to check more often.']
  ],
  from: 'Insall & Scott ch. 120, pp. 1307–1321; AAOS 2021; NICE NG226.',
  refs: ['aaos-knee-oa-2021', 'nice-ng226', 'insall-6e-ch120', 'aaos-knee-surgical-2022'],
  verify: [
    'AAOS and NICE disagree on paracetamol, braces, acupuncture, TENS and manual therapy. Both are shown and not merged.',
    'The two injection photographs are from an open-access trial (Chavez-Chiang 2011, 83 knees). It compared the bent-knee anterolateral approach with the lateral mid-patellar approach and found equivalent outcomes. It was a single-centre study of non-effusive knees.',
    'Pain settling by the next morning is a common physiotherapy rule. We did not find it in the opened books.',
    'Exercise doses (sets and days) are our practical summary. The guidelines do not fix a dose.',
    'The gap before a knee replacement after a steroid injection is covered in the pre-OT page. Units differ.',
    'Percentages in the injection table come from Insall & Scott, which quotes older trials.'
  ],
  parts: [
    { id: 'plan', title: 'The plan in steps', blocks: [
      p('Most people with knee OA never need a knee replacement. They need a plan that they can follow, and somebody who checks after six weeks.'),
      how(
        ['Explain it in one minute', '“The cushion is thin. Strong muscles take over its work.”', 'People who understand the reason keep doing the exercises.'],
        ['Exercise', 'Quadriceps, hip and calf. Plus walking, cycling or water.', 'Muscle is a shock absorber. Aerobic work lowers pain through the brain as well.'],
        ['Weight', 'Agree on 5% first.', 'Diet with exercise worked better than either alone (IDEA trial, in Insall & Scott).'],
        ['Gel, then tablet', 'NSAID gel for the knee. Then a tablet for a short time with a stomach protector.', 'Check kidneys, stomach, heart and blood thinners first.'],
        ['Take load off', 'Stick in the opposite hand. Soft shoes. Chair, not floor, for a while.', 'Deep bending gives the highest pressure posterior to the patella.'],
        ['Injection', 'Steroid for a flare, so that exercise can start.', 'Use the weeks of relief to build muscle.'],
        ['Review', 'After 6 to 12 weeks. Better, same or worse?', 'If it is worse in spite of good care, talk about surgery.']
      ),
      quickFig('insall-103-1', 'The same plan as a pyramid. Start at the wide base, climb only if you must. The two sides, gel and injection, can be added at any floor. (NICE no longer puts paracetamol on it as a routine.)', INSALL('103.1', '1135')),
      table('Easy exercises to teach today', ['Exercise', 'How', 'Aim'], [
        ['Quadriceps press', 'Leg straight, push the knee down, hold 5 seconds', 'Wake up the muscle'],
        ['Straight leg raise', 'Lift to the height of the other knee', 'Strength without bending'],
        ['Sit to stand', 'From a high chair, slowly', 'Daily life'],
        ['Heel slide', 'Bend and straighten on the bed', 'Keep the range'],
        ['Side lift of the leg', 'Lying on the other side', 'Hip muscles steady the knee']
      ], 'Common physiotherapy set, chosen by us. Insall & Scott ch. 120 supports strength and aerobic work.'),
      remember(['MEDALS', 'Move, Educate, Diet, Anti-inflammatory gel, Load off, Steroid last.']),
      link('/topic/knee-anatomy-guide', 'The quadriceps in a picture'),
    ], more: [
      facts(
        ['Water at 34 to 37 °C is a good start for a very painful knee.', 'It carries the weight and relaxes the muscle.'],
        ['Yoga had good results in the trials quoted.', 'It adds balance and strength. Avoid deep kneeling poses.'],
        ['An unloader brace helps some patients, but only about one in four keeps using it.', 'It is bulky, warm and slips. Try before you buy.']
      ),
      fig('insall-58-4', 'Three unloader braces. Each one pushes the knee a little to the other side and takes load off the worn side.', INSALL('58.4', '736'))
    ] },
    { id: 'evidence', title: 'What the guidelines say', refs: ['aaos-knee-oa-2021', 'nice-ng226'], blocks: [
      table('AAOS 2021: what helps', ['Strength', 'Recommended'], [
        ['Strong', 'Exercise. Self-management and education. NSAID gel. NSAID tablet. Paracetamol tablet'],
        ['Moderate', 'Stick. Brace. Lasting weight loss. Steroid injection for short relief'],
        ['Limited', 'Acupuncture, TENS, laser, shockwave, massage, manual therapy, PRP, nerve ablation, food supplements']
      ], AAOS),
      table('AAOS 2021: what not to use', ['Strength', 'Advice against'], [
        ['Strong', 'Strong pain tablets (opioids, tramadol included). Lateral wedge insoles'],
        ['Moderate', 'Routine hyaluronic acid. Washing or trimming by arthroscopy']
      ], AAOS),
      table('Where AAOS and NICE differ', ['Treatment', 'AAOS 2021', 'NICE NG226'], [
        ['Paracetamol', 'Helps (strong)', 'Not as a routine'],
        ['Brace', 'May be used (moderate)', 'Not as a routine'],
        ['Acupuncture, TENS, laser', 'May help (limited)', 'Do not offer'],
        ['Glucosamine and similar', 'May help (limited)', 'Do not offer'],
        ['Hyaluronic acid', 'Not as a routine', 'Do not offer'],
        ['Manual therapy', 'May help (limited)', 'Only together with exercise']
      ], 'AAOS 2021; NICE NG226 (2022).'),
      rec('NICE NG226', 'Offer therapeutic exercise to all people with osteoarthritis, tailored to their needs.', 'nice-ng226'),
      pearl('If both bodies say yes, do it. If both say no, stop it. In between, be honest with the patient about the cost.')
    ] },
    { id: 'tablets', title: 'Tablets, safely', blocks: [
      ifthen('Which one for whom?', [
        ['Healthy, knee only', 'NSAID gel', 'Good effect in a joint under the skin.'],
        ['Gel not enough', 'NSAID tablet with a stomach protector, short', 'Pain falls, exercise becomes possible.'],
        ['Kidney disease, heart failure, ulcer, blood thinner', 'No NSAID tablet', 'Bleeding and kidney injury.'],
        ['Cannot take NSAIDs', 'Paracetamol for a trial', 'Small effect. Keep to the daily limit.'],
        ['Asks for tramadol', 'Explain why not', 'Falls, nausea, dependence, little gain.']
      ], 'AAOS 2021; NICE NG226; Insall & Scott ch. 120.'),
      table('Stomach risk with NSAID tablets', ['Dose', 'Risk of a serious stomach event'], [
        ['Low or medium', '2.4 times'], ['High', '4.9 times'], ['Paracetamol above 2 g a day', '3.6 times in one study']
      ], 'Insall & Scott ch. 120, quoting older studies.')
    ] },
    { id: 'injections', title: 'Injections', blocks: [
      table('Three needles', ['', 'Helps', 'Verdict'], [
        ['Steroid', 'Fast. Best in week 1, fades within weeks', 'For a flare. AAOS moderate, NICE yes for short relief'],
        ['Hyaluronic acid', 'Slow. Peak in weeks 5 to 13 in some trials', 'Not as a routine (AAOS), no (NICE)'],
        ['PRP', 'Some trials positive, methods differ', 'AAOS limited. Costly'],
        ['Stem cells', 'Unproven', 'Only in a trial']
      ], 'Insall & Scott ch. 120; AAOS 2021; NICE NG226.'),
      how(
        ['Rule out infection', 'Hot, red, fever: aspirate and send, no steroid.'],
        ['Clean and dry the skin', 'Alcohol-based solution. No touch after that.'],
        ['Enter beside the upper, outer edge of the patella', 'Knee straight and relaxed.', 'The space under the patella is wide here, and there are no large vessels.'],
        ['Aspirate first', 'Look at the fluid. Cloudy: stop.', 'It also proves that you are in the joint.'],
        ['Inject slowly', 'It must flow without force.', 'Resistance means that the needle is in fat or tendon.'],
        ['Warn', 'More pain for a day is possible. Sugar may rise. Fever or a hot knee: come back at once.']
      ),
      fig('pmc-injection-knee-landmarks', 'Mark the landmarks first: patella (P), patellar tendon (PT), lateral femoral condyle (LF), lateral tibial plateau (LTP) and vastus lateralis (VL). T is the target for the bent-knee anterolateral approach.', 'Courtesy: Chavez-Chiang CE et al., Sports Med Arthrosc Rehabil Ther Technol 2011;3:6 (BMC, CC BY), Figure 1.'),
      fig('pmc-injection-knee-bent-anterolateral', 'Bent-knee anterolateral approach on a model: the needle passes beside the patellar tendon towards the medial femoral condyle. In the trial it gave the same pain relief as the standard lateral mid-patellar approach, which is done with the knee straight like the steps above.', 'Courtesy: Chavez-Chiang CE et al., Sports Med Arthrosc Rehabil Ther Technol 2011;3:6 (BMC, CC BY), Figure 3.'),
      warn('A knee replacement is planned soon? No steroid injection now. Ask first.')
    ], more: [facts(['The injection steps are routine clinical teaching.', 'The books that we opened discuss the effect, not each step of the needle.']), link('/topic/preop-evaluation-guide', 'Pre-OT evaluation', 'How long to wait after an injection')] },
    { id: 'next', title: 'When to move on', refs: ['aaos-knee-oa-2021', 'aaos-knee-surgical-2022'], blocks: [
      ifthen('What next?', [
        ['Better', 'Keep the exercises for life. Review once a year'],
        ['No better after a proper trial, X-ray with real loss of space', 'Talk about surgery', 'Months of good care have failed.'],
        ['Young, one side worn, bow leg', 'Think of an osteotomy or half knee', 'See the page on alternatives.'],
        ['Pain much worse than the X-ray', 'Look again: hip, spine, nerve, mood', 'Surgery on such a knee disappoints.']
      ], 'AAOS 2021 and 2022; the wording is ours.'),
      link('/topic/tkr-alternatives-guide', 'Alternatives to TKR'), link('/topic/tkr-indications-guide', 'TKR: when to operate')
    ] }
  ]
});
