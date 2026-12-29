import { APLEY_FIG as APLEY, CAMPBELL_HIP_FIG as HIP, INSALL_FIG as INSALL } from '../courtesy';
import { cards, dodont, fig, how, ifthen, link, p, pack, pearl, quickFig, remember, sequence, table, warn } from './kit';

export const integratedCases = pack({
  id: 'integrated-cases-guide', title: 'Cases: Think Like the Surgeon', place: 'complications', updated: '2026-12-23',
  summary: 'Ten pictures from the books. Each one from first look to final plan, so that all the topics come together',
  aliases: ['OSCE arthroplasty', 'viva arthroplasty', 'exam cases arthroplasty', 'case based discussion', 'cases', 'case discussion', 'integrated cases', 'clinical cases', 'viva', 'long case', 'short case', 'exam case', 'surgical planning case'],
  badges: ['Campbell', 'Insall & Scott', 'Apley'],
  basis: 'Published pictures from Campbell (2021), Insall & Scott (6th ed.) and Apley (10th ed.), with plans from our own topic pages',
  tagline: 'One film, five questions, one plan. The same five every time.',
  stats: [
    ['1', 'Who is the patient?', 'info', 'The same film gives two plans in two people: age, demand, health, spine.'],
    ['2', 'What is wrong, in one line?', 'op', 'If you cannot say it in one line, you do not know it yet.'],
    ['3', 'What can go wrong?', 'warn', 'The answer fills the trolley.'],
    ['4 and 5', 'Plan A, and plan B', 'danger', 'Plan B is not a fear. It is a box that is already in the room.']
  ],
  look: ['Side, view, quality', 'Line, position, bone, soft tissue', 'What is NOT on the film?'],
  act: [
    ['Say what you see before what you think.', 'You will not jump to the first answer, and your listener can follow.'],
    ['Finish with the next step.', 'A diagnosis without a plan does not help the patient.']
  ],
  flags: [
    ['Painful implant: infection is on the list. Always.', 'It copies every other failure.'],
    ['The finding is obvious? Look for the second one.', 'The eye stops after the first find.']
  ],
  numbers: ['4 first joints, 3 painful ones, 1 dislocation, 1 fracture, 1 revision.', 'Every case links to its full topic.'],
  key: [
    ['The history gives the diagnosis, the film gives the size of the problem.', 'Start-up pain says loose. The film says how much bone is left.'],
    ['Name the class, then turn it into tools.', 'B2 means a long stem and cables.'],
    ['One line for the boss.', '“Loose tibia in varus, not infected, AORI T2A, plan revision with block and stem.”'],
    ['After surgery ask what you would change.', 'This is the fastest way to learn.']
  ],
  glance: [
    sequence('Every case', 'Who?', 'What is wrong?', 'What can go wrong?', 'Plan A', 'Plan B'),
    cards('Four doors', ['Bone', 'First joint', 'Deformity', 'info'], ['Flame', 'Pain', 'Bug or loose', 'warn'], ['Zap', 'Sudden', 'Break or out', 'danger'], ['RefreshCw', 'Again', 'Bone left?', 'op']),
    dodont(['Describe, then conclude', 'Order plan B'], ['Say “just a routine knee”', 'Treat the film'])
  ],
  mistakes: [
    ['Film first, patient later', 'Right operation, wrong person.', 'Start with age, demand and illness.'],
    ['One diagnosis and stop', 'Loose AND infected is missed.', 'Always ask: what else?'],
    ['No plan B', 'Improvising at midnight.', 'Write it down the day before.']
  ],
  from: 'Films: see the credit under each. Reasoning: Campbell ch. 3 and 7; Insall & Scott ch. 150, 169, 172, 174; our topic pages.',
  refs: ['campbell-2021-ch3', 'campbell-2021-ch7', 'insall-6e-ch150', 'insall-6e-ch169', 'insall-6e-ch172', 'insall-6e-ch174'],
  verify: [
    'The pictures are from the books and credited (cases 1 and 2 are drawings, the others are films). The short history around them is a teaching example written by us, and not the record of that patient. Where the book tells what was done, we say so.',
    'The plan is one good plan. Others may be right too. Each step names the page it comes from.'
  ],
  parts: [
    { id: 'knee', title: 'First knee: two cases', refs: ['insall-6e-ch150', 'campbell-2021-ch7'], blocks: [
      p('Cases are for thinking. Open one step, think for a moment, then open the next. The story is a teaching example. The pictures come from the books.'),
      quickFig('insall-150-73-fixed-varus', 'Case 1. A bowed knee that does not correct.', INSALL('150.73', '1698')),
      how(
        ['Case 1. See', 'Medial side closed, leg bowed. Stress does not open it.', 'Fixed. The short inner tissue holds it.'],
        ['What is wrong?', 'Fixed varus osteoarthritis.', ''],
        ['What can go wrong?', 'Tight medially, loose laterally, bone missing behind medially.', 'Years of load wear away bone and shorten the ligament.'],
        ['Plan A', 'Take spurs first, then release step by step, check after each step.', 'Spurs tent the ligament. Often they are half of the problem.'],
        ['Plan B', 'Semi-constrained insert, block and stem in the room.', 'If you release too much, you need it at once.']
      ),
      link('/topic/tka-deformity-correction', 'Release, step by step'),
      fig('insall-150-106', 'Case 2. Valgus knee. The hole is on the outer femur.', INSALL('150.106', '1717')),
      how(
        ['Case 2. See', 'Knock knee. The lateral femoral condyle is small.', ''],
        ['Trap 1', 'The posterior condyle is small too. Posterior reference turns the femur inwards.', 'The patella then goes out.'],
        ['Trap 2', 'Peroneal nerve, when you straighten a big valgus with a bent knee.', 'It has been short for years.'],
        ['Plan A', 'Rotation by epicondyles and Whiteside line. Fill the hole. Release outside in steps.', ''],
        ['Plan B', 'More constraint, if the medial side is stretched.', 'You cannot tighten it.']
      ),
      link('/topic/alignment-deformity-guide', 'Alignment')
    ] },
    { id: 'hip', title: 'First hip: two cases', refs: ['campbell-2021-ch3'], blocks: [
      quickFig('camp-hip-3-82-protrusio-fix', 'Case 3. Head deep in the pelvis. Before and after.', HIP('3.82', '234')),
      how(
        ['Case 3. See', 'The head has passed the ilioischial line. Protrusio.', ''],
        ['Ask why', 'Rheumatoid, soft bone, or born so?', 'A soft floor breaks when you ream.'],
        ['What can go wrong?', 'Hard to dislocate, femur breaks. Cup falls inwards.', 'Cut the neck in place, if it does not come.'],
        ['Plan A', 'Ream the rim, not the floor. Graft in the floor, big cup on the rim, centre back out.', 'The rim carries, the floor cannot.'],
        ['Plan B', 'Screws, or a cage.', 'If the rim does not grip.']
      ),
      link('/topic/thr-special-hips-guide', 'Special hips'),
      fig('apley-6-5-avn-xrays', 'Case 4. Three stages of necrosis. Which one still has time?', APLEY('6.5', '110')),
      how(
        ['Case 4. See', 'a: a crescent. b: dense, still round. c: collapsed.', ''],
        ['Ask', 'Steroids, alcohol, sickle cell? And the other hip?', 'It is often on both sides. MRI shows the silent one.'],
        ['Decide', 'Round head: saving the hip can be discussed. Collapsed: replacement.', 'Nothing makes a collapsed head round again.'],
        ['What can go wrong?', 'Young patient, high demand, soft bone, sickle canal closed.', 'Wear life matters more here.'],
        ['Plan', 'THR with a hard-wearing bearing, and follow for life.', '']
      ),
      link('/topic/hip-avn', 'Hip AVN')
    ] },
    { id: 'pain', title: 'Painful replacement: three cases', refs: ['insall-6e-ch172', 'insall-6e-ch169', 'campbell-2021-ch3'], blocks: [
      quickFig('insall-172-2', 'Case 5. Pain, and a dark line under the tray.', INSALL('172.2', '1919')),
      how(
        ['Case 5. See', 'A line under the tray.', 'It says loose. It does not say why.'],
        ['Next step', 'CRP, ESR, then the needle: cells, polys, culture.', 'Before any plan.'],
        ['The answer here', 'The book shows this film as a late infection.', 'Looks exactly like simple loosening.'],
        ['Lesson', 'Revision for “loosening” without a needle can put a new knee into pus.', '']
      ),
      link('/topic/pji-diagnosis-guide', 'PJI diagnosis'),
      fig('insall-169-13', 'Case 6. Tray was set in slight varus. This is 5 years later.', INSALL('169.13', '1871')),
      how(
        ['Case 6. See', 'Tray tilted, medial bone collapsed.', ''],
        ['Why?', 'All load went through the medial side.', 'Overload crushes the bone, then the tray sinks.'],
        ['Rule out', 'Infection, as always.', ''],
        ['Plan', 'Revision: flat tibia, block for the medial hole, stem, leg straight.', 'Correct the cause, not only the hole.']
      ),
      fig('camp-hip-3-137', 'Case 7. Hip. Thigh pain with the first steps.', HIP('3.137', '279')),
      how(
        ['Case 7. See', 'Line around the whole stem, and it has sunk.', 'Loose for sure.'],
        ['Class', 'How much tube is left? Paprosky.', 'It chooses the stem.'],
        ['Plan', 'Infection out, then a stem that holds below.', '']
      ),
      link('/topic/painful-arthroplasty-guide', 'Painful replacement')
    ] },
    { id: 'sudden', title: 'Out or broken: two cases', refs: ['campbell-2021-ch3'], blocks: [
      quickFig('camp-hip-3-116', 'Case 8. This hip dislocates again and again. The arrow shows why.', HIP('3.116', '262')),
      how(
        ['Case 8. See', 'CT: cup faces too little forward, a bone spur in front.', ''],
        ['Why out?', 'In bend with inward turn the neck hits the spur and levers the head out at the back.', ''],
        ['Would a brace help?', 'No. The cause is mechanical.', 'Repeat dislocation with a visible cause needs surgery.'],
        ['What was done', 'Revision (Campbell).', ''],
        ['Plan B', 'Dual mobility, if the muscles are weak.', '']
      ),
      link('/topic/instability-dislocation-guide', 'Dislocation'),
      fig('camp-hip-3-121', 'Case 9. Fracture around a stem, seen after the repair.', HIP('3.121', '267')),
      how(
        ['Case 9. The start', 'Fracture at the level of the stem: Vancouver B. (The film shows the end result.)', ''],
        ['The one question', 'Is the stem loose? Old films, history of thigh pain, test in theatre.', 'It decides between plate and new stem.'],
        ['Class', 'B2: loose, bone good.', ''],
        ['What was done', 'Long, fully coated stem past the fracture, with cables (Campbell).', ''],
        ['Never', 'A plate alone on a loose stem.', 'It fails.']
      ),
      link('/topic/arthroplasty-periprosthetic-fractures-guide', 'Periprosthetic fractures')
    ] },
    { id: 'revision', title: 'Revision: one case, whole plan', refs: ['insall-6e-ch174', 'campbell-2021-ch3'], blocks: [
      quickFig('insall-174-1', 'Case 10. Hole in the medial tibia, rim intact. Before and after.', INSALL('174.1', '1937')),
      table('Case 10 on one page', ['Step', 'Write down'], [
        ['Reason', 'Bone hole from wear (osteolysis), medially'],
        ['Infection', 'CRP, needle: clean'],
        ['Class', 'Rim intact, so a contained hole'],
        ['Door', 'Old scar, snip if stiff'],
        ['Out', 'Femur first, tray last, cement in small pieces'],
        ['Build', 'Flat tibia, fill the hole, stem, then flexion, then extension. Here the hole was filled with cement and screws'],
        ['Plan B', 'Cone, more constraint, hinge'],
        ['After', 'Weight as the build allows, film at 6 weeks']
      ], 'Steps from our revision TKR page. “Clean” is part of the teaching story.'),
      fig('camp-hip-3-175', 'One for the hip. After radiation the pelvis has broken in two. A, before. B, cage and graft.', HIP('3.175', '309')),
      ifthen('Why was a simple cup not enough?', [
        ['Radiated bone', 'Does not grow into metal well'], ['Two halves', 'They move against each other'], ['So', 'A cage bridges both halves']
      ], 'Campbell ch. 3, pp. 308–311.'),
      warn('In radiated bone think first of a build that holds without bone growth.'),
      link('/topic/revision-tkr-guide', 'Revision TKR'), link('/topic/revision-thr-guide', 'Revision THR'),
      pearl('Take your next real patient and fill the same five lines. After twenty patients you will do it without paper.'),
      remember(['WHO, WHAT, RISK, PLAN A, PLAN B', 'Five lines for every joint.'])
    ] }
  ]
});
