import { DELEE_TABLE } from '../courtesy';
import { cards, dodont, facts, ifthen, link, pack, pearl, quickFig, sequence, table, warn } from './kit';

export const rehabPhases = pack({
  id: 'rehab-phases-guide', title: 'Phases of Rehabilitation: Acute to Return to Activity', place: 'rehabPrinciples', updated: '2026-12-24',
  summary: 'The four phases of rehab with the goal of each, the AIR rule (activate, integrate, reinforce), the main job of each joint, and examples of how protocols restrict motion by week',
  aliases: ['rehab phases', 'rehabilitation protocol', 'acute subacute advanced return to activity', 'AIR activate integrate reinforce', 'postoperative rehab', 'phase of rehab', 'rehab timeline', 'rehab progression'],
  badges: ['DeLee & Drez ch. 37'],
  basis: 'DeLee & Drez 4e ch. 37 (Johnson, Paine), Tables 37-1 and 37-2 and the shoulder, elbow and knee protocol text',
  tagline: 'Every rehab runs in the same four steps: protect and settle it, then strengthen, then build power, then go back. Move on when the goals of the phase are met, not when the calendar says so.',
  stats: [
    ['4 phases', 'Acute, intermediate, advanced strengthening, return to activity', 'info', 'DeLee ch. 37, Table 37-2 (the four-phase approach of Wilk and colleagues).'],
    ['Week 6', 'Full passive shoulder motion is the usual goal after cuff repair', 'op', 'DeLee ch. 37, rotator cuff repairs.'],
    ['Week 12', 'Full motion goal after SLAP, anterior and posterior shoulder stabilisation', 'op', 'DeLee ch. 37, SLAP and stabilisation sections.']
  ],
  look: [
    ['Which tissue is injured or repaired, and how many weeks since? The phase follows from this, not from the patient\u2019s wish.', 'DeLee ch. 37: the clinician must know which tissues are affected by the injury or the operation.'],
    ['Is the surgeon\u2019s own protocol written down? In the first phase the exercise choice is often protocol and surgeon specific.', 'DeLee ch. 37, acute phase of the shoulder.']
  ],
  act: [
    ['Name the phase and its goal in the notes. Acute: protect, settle pain, keep motion. Then strengthen, then power, then return.', 'DeLee ch. 37, Table 37-2.'],
    ['Start with activation: wake up the weak, inhibited muscles first. Then integrate them into pushing, pulling, squatting and lunging. Then reinforce the pattern for the work or sport.', 'DeLee ch. 37: the AIR continuum.']
  ],
  flags: [
    ['A stiff joint, a hot swollen joint or new pain with exercise means the loading is ahead of the healing. Slow down and call the surgeon.', 'DeLee ch. 37: exercises must be pain free; ch. 36: a stiff joint alters the protocol.'],
    ['Do not let a patient skip ahead because it feels fine. Early phases protect a repair that cannot yet take the load.', 'DeLee ch. 37, SLAP and capsulolabral sections.']
  ],
  numbers: ['Cuff repair: full passive motion by week 6; stronger work from about month 4', 'SLAP repair: elevation under 90\u00b0 for 4 weeks, full motion by week 8, throwing motion by week 12', 'Anterior stabilisation: external rotation under 30\u00b0 for 3 weeks, 45\u00b0 by week 6, full motion by week 12'],
  key: [
    ['Rehab is four phases in a fixed order: acute, intermediate, advanced strengthening, return to activity. Each phase has its own goals.', 'DeLee ch. 37, Table 37-2.'],
    ['Each joint has a main job: ankle and thoracic spine need mobility, knee, lumbar spine and scapula need stability, hip and glenohumeral joint need both. Train the job.', 'DeLee ch. 37, Table 37-1.'],
    ['Protocols name what to avoid in weeks, such as external rotation after a Bankart repair. Learn the limit, then teach the patient the limit.', 'DeLee ch. 37, shoulder protocols.']
  ],
  glance: [
    cards('The four phases', ['ShieldCheck', '1 Acute', 'Protect, settle pain and swelling, keep motion safe', 'info'], ['Dumbbell', '2 Intermediate', 'Strength and neuromuscular control, balance starts', 'info'], ['Zap', '3 Advanced', 'Strength, power, endurance, dynamic balance', 'op'], ['Flag', '4 Return', 'Interval return, sport or work specific training', 'ok']),
    sequence('AIR: how muscles are trained', 'Activate: wake the weak, inhibited muscle in isolation', 'Integrate: use it in push, pull, squat and lunge', 'Reinforce: keep the pattern right in work or sport'),
    dodont(['Move on when the phase goals are met', 'Keep exercises pain free and in safe ranges', 'Know the restriction by week and teach it'], ['Move on by calendar alone', 'Start strong or heavy work in the acute phase', 'Use modalities as a replacement for exercise'])
  ],
  mistakes: [
    ['Jumping a phase because the patient feels fine', 'The repair or graft is still weak. Early strong loading can stretch or tear it.', 'Check the phase goals and the surgeon\u2019s weeks first (DeLee ch. 37).'],
    ['Treating every joint the same', 'Ankle and thoracic spine need mobility, knee and lumbar spine need stability. The training need differs.', 'Use the joint\u2019s main job from Table 37-1 to choose exercises.'],
    ['Strengthening before the muscle is awake', 'An inhibited muscle cannot take the load, so other muscles take over with poor patterns.', 'Activate first, then integrate, then reinforce (the AIR rule).']
  ],
  from: 'DeLee JC, Drez D Jr, Miller MD. Orthopaedic Sports Medicine 4e, chapter 37 (Johnson RM, Paine R), Tables 37-1 and 37-2, pp. 385\u2013400.',
  refs: ['delee-4e-ch37', 'delee-4e-ch36'],
  verify: [
    'The four phases and the AIR rule are the authors\u2019 framework (Wilk and colleagues) as written in DeLee ch. 37. Other textbooks use three or five phases.',
    'The week limits in the examples are DeLee ch. 37 for shoulder and elbow protocols. They are one set of authors\u2019 numbers. The operating surgeon\u2019s protocol overrides every number on this page.',
    'The chapter gives no exit criteria with numbers for moving between phases. This page says to check the goals and does not invent numbers.',
    'The Which phase table is our reading of Table 37-2 and is not printed in the book in this form.'
  ],
  parts: [
    { id: 'phases', title: 'The four phases and their goals', blocks: [
      quickFig('rh-phases-table', 'Goals and focus of training for each of the four phases of rehabilitation.', DELEE_TABLE(37, 'Johnson RM, Paine R', '37-2', '387')),
      ifthen('Which phase is this patient in?', [
        ['Fresh injury or early after surgery, pain and swelling, repair at its weakest', 'Acute: protect the tissue, settle pain and swelling, keep safe motion, teach the patient the limits.', 'Table 37-2: diminish pain and inflammation, minimise the effects of immobilisation, advance motion without overstressing the repair.'],
        ['Pain and swelling settled, motion coming back, repair still healing', 'Intermediate: activate and strengthen weak muscles, begin balance, add posture and flexibility work.', 'Table 37-2, intermediate phase. Someone treated without surgery usually starts here (DeLee ch. 37, shoulder).'],
        ['Good motion and basic strength, ready for harder work', 'Advanced strengthening: strength, power, endurance, dynamic stability, start plyometrics and interval programmes.', 'Table 37-2, advanced strengthening phase.'],
        ['Strong, stable and ready to do the real activity', 'Return to activity: sport or work specific training, interval return programme, strength and conditioning.', 'Table 37-2, return-to-activity phase.']
      ], 'Our reading of DeLee & Drez ch. 37, Table 37-2.')
    ], more: [
      facts(
        ['The aim of the acute phase after surgery is to protect the healing tissue and to limit the damage of immobilisation. Early safe motion is part of that.', 'DeLee ch. 37: a rational approach involves early, safe motion for optimal tissue healing.'],
        ['In the intermediate phase the exercises isolate weak muscles and correct imbalance. Exercises are pain free and in safe ranges.', 'DeLee ch. 37, subacute phase; knee: exercises must be pain free in stable ranges.'],
        ['Return to activity is progressive: the same exercises are advanced in resistance and volume, with sport or work demands added.', 'DeLee ch. 37, return-to-activity phase.'],
        ['Clear communication between the surgeon and the therapist is needed, because the choice of exercise depends on age, tear size, approach and fixation.', 'DeLee ch. 37, rotator cuff repairs; ch. 36 summary.']
      )
    ] },
    { id: 'joints', title: 'What each joint needs most', blocks: [
      table('The main job of each joint', ['Joint', 'Primary function and training need'], [
        ['Ankle', 'Mobility'], ['Knee', 'Stability'], ['Hip', 'Mobility and stability'], ['Lumbar spine', 'Stability'], ['Thoracic spine', 'Mobility'], ['Scapulothoracic', 'Stability'], ['Glenohumeral', 'Mobility and stability']
      ], 'Source: DeLee & Drez ch. 37, Table 37-1 (Johnson RM, Paine R), p. 386.'),
      pearl('A stiff ankle or thoracic spine makes the knee, hip, lumbar spine or shoulder take extra load. Train the joint for its job first.')
    ], more: [
      link('/topic/rehab-principles-guide', 'Principles: muscle inhibition, stiffness, cartilage', 'Why the muscle shuts down and what to protect')
    ] },
    { id: 'examples', title: 'Examples: what protocols restrict, by week', blocks: [
      table('Restrictions named in DeLee ch. 37', ['Operation', 'Early restriction', 'Goal and timing'], [
        ['Rotator cuff repair', 'Passive motion done by the therapist, supine. Active assisted once healing allows.', 'Full passive motion by week 6. More advanced training from about the 4th month.'],
        ['SLAP repair', 'No isolated biceps contraction. Passive elevation under 90\u00b0. External rotation progressed with care.', 'Gradual motion for 4 weeks, full by week 8, full thrower\u2019s motion by week 12. Biceps strengthening and closed-chain work not before week 8.'],
        ['Anterior stabilisation (Bankart)', 'External rotation under 30\u00b0 and flexion under 90\u00b0 for 3 weeks. No active motion or cuff strengthening early.', 'External rotation 45\u00b0 and flexion 135\u00b0 by week 6. Full motion by week 12.'],
        ['Posterior stabilisation', 'No internal rotation or adduction for the first 6 weeks. Often longer immobilisation.', 'Full motion sought at week 12. Resisted internal rotation not before 6 to 10 weeks. Closed-chain work not before week 8 to 12.'],
        ['Ulnar collateral ligament reconstruction (elbow)', 'Posterior splint, then a hinged brace set at 30\u00b0 to 100\u00b0. External rotation withheld for 6 weeks.', 'Full unrestricted motion by week 6, by adding about 5\u00b0 of extension and 10\u00b0 of flexion each week.'],
        ['ACL reconstruction', 'Immediate full passive extension and immediate partial weight bearing.', 'Graduated, progressive functional exercises and strengthening.'],
        ['PCL reconstruction', 'Partial weight bearing in a long-leg hinged brace locked in extension. No active hamstring flexion for the first 8 weeks.', 'Squats, leg press and lunges kept within 0\u00b0 to 60\u00b0 of knee flexion.']
      ], 'Source: DeLee & Drez ch. 37 (Johnson RM, Paine R), shoulder, elbow and knee protocol text, pp. 387\u2013396.'),
      warn('These are one set of authors\u2019 numbers from a general chapter. Always use the operating surgeon\u2019s own protocol. The detailed knee and shoulder protocols are on the Arthroscopy rehab pages.')
    ], more: [
      link('/topic/scopy-rehab-acl-guide', 'ACL rehab', 'Arthroscopy track: week-by-week protocol'),
      link('/topic/scopy-rehab-shoulder-guide', 'Shoulder rehab table by operation', 'Arthroscopy track')
    ] }
  ]
});

export const rehabPrinciples = pack({
  id: 'rehab-principles-guide', title: 'Principles: Muscle Inhibition, Stiffness, Cartilage, Kinetic Chain', place: 'rehabPrinciples', updated: '2026-12-24',
  summary: 'Why the quadriceps and cuff shut down after injury or surgery, how adhesions and a stiff joint form, how to protect articular cartilage, and what open and closed kinetic chain really mean',
  aliases: ['quadriceps inhibition', 'arthrogenic muscle inhibition', 'muscle atrophy after surgery', 'stiff knee after surgery', 'arthrofibrosis rehab', 'patella infera', 'cartilage protection', 'open chain closed chain', 'kinetic chain', 'effusion and quadriceps', 'VMO', 'biofeedback'],
  badges: ['DeLee & Drez ch. 36'],
  basis: 'DeLee & Drez 4e ch. 36 (Paine, Chicas) and ch. 37 (Johnson, Paine), kinetic chain definitions',
  tagline: 'After an injury or an operation the muscle that guards the joint shuts down. Bring it back first, keep the joint moving so it does not stiffen, and do not shear healing cartilage.',
  stats: [
    ['20\u00b0 to 45\u00b0', 'Knee range where the patellofemoral joint carries load: avoid open-chain extension here while cartilage heals', 'warn', 'DeLee ch. 36, articular cartilage protection.'],
    ['10 s on, 10 s off', 'Muscle stimulation cycle used with active contraction in the DeLee protocol', 'info', 'DeLee ch. 38, neuromuscular stimulation.'],
    ['Effusion', 'Joint swelling switches the quadriceps off', 'warn', 'DeLee ch. 36, muscle inhibition.']
  ],
  look: [
    ['Is there an effusion or pain? Both inhibit the antigravity muscles, mainly the quadriceps and vastus medialis obliquus, and the posterior cuff at the shoulder.', 'DeLee ch. 36: muscle inhibition is focused on the antigravity muscles.'],
    ['Can the patient set the quadriceps and glide the patella up? If not, the patella may drift down and the knee will stiffen.', 'DeLee ch. 36: patella infera after immobilisation and lack of quadriceps contraction.']
  ],
  act: [
    ['Restore muscle function first. Weak muscle leaves the ligament, graft and cartilage to take the load.', 'DeLee ch. 36: the primary goal of the early phase is to restore muscle function.'],
    ['Use biofeedback, or muscle stimulation together with an active contraction. Stimulation without an active contraction has not been shown to help.', 'DeLee ch. 36; biofeedback was more effective than stimulation alone after surgery.'],
    ['Keep the joint moving. Motion feeds cartilage and stops adhesions. Continuous passive motion helps keep cartilage healthy and motion.', 'DeLee ch. 36, cartilage and adhesion sections.']
  ],
  flags: [
    ['Loss of motion is the most disabling problem for the patient. Act early on stiffness: patella mobilisation, long-duration stretch, call the surgeon.', 'DeLee ch. 36, adhesions and arthrofibrosis.'],
    ['A healing cartilage graft or lesion must not be sheared. Choose exercises that avoid the loaded range.', 'DeLee ch. 36, articular cartilage protection.']
  ],
  numbers: ['Patellofemoral loading range 20\u00b0 to 45\u00b0 of knee flexion', 'Quadriceps stimulation: 10 s on, 10 s off in the early protocol; later 5 s on, 5 s off', 'Biofeedback: 10 s hold, 10 s rest, for 10 minutes'],
  key: [
    ['Pain and swelling switch off the antigravity muscles first. Restoring that muscle comes before heavy strengthening.', 'DeLee ch. 36, muscle atrophy and inhibition.'],
    ['Scar and adhesions form in a still joint. Muscle activation, patella glide and long-duration stretch help to prevent and treat loss of motion.', 'DeLee ch. 36, adhesions and arthrofibrosis.'],
    ['Cartilage cannot repair itself and needs motion for its nutrition. Early motion protects it, and shear on a healing lesion harms it.', 'DeLee ch. 36, articular cartilage protection.']
  ],
  glance: [
    cards('Three problems after injury or surgery', ['Zap', 'Muscle shut-down', 'Effusion and pain inhibit the quadriceps and the cuff', 'warn'], ['Link', 'Stiffness', 'Adhesions, patella infera, fat pad contracture', 'warn'], ['Layers', 'Cartilage', 'Soft after immobilisation, no repair, needs motion', 'info']),
    sequence('Order of work in the early weeks', 'Settle swelling and pain', 'Wake the quadriceps or cuff', 'Keep motion and patella glide', 'Add load in safe ranges'),
    dodont(['Combine stimulation with active contraction', 'Glide the patella up when the quadriceps will not fire', 'Avoid 20\u00b0 to 45\u00b0 open-chain extension on a healing patellofemoral lesion'], ['Rely on stimulation without a contraction', 'Leave the joint immobile', 'Shear a healing cartilage graft'])
  ],
  mistakes: [
    ['Starting heavy strengthening while the knee is swollen', 'An effusion shuts down the quadriceps, so the knee takes more force on landing and stepping.', 'Settle the effusion and wake the muscle first (DeLee ch. 36).'],
    ['Passive stimulation with the patient relaxed', 'Stimulation without an active contraction has not been shown to help muscle.', 'Pair stimulation with a voluntary contraction, or use biofeedback.'],
    ['Waiting for stiffness to clear by itself', 'Adhesions and a low patella set in and are hard to undo.', 'Mobilise the patella, stretch for long periods, and refer early.']
  ],
  from: 'DeLee JC, Drez D Jr, Miller MD. Orthopaedic Sports Medicine 4e, chapter 36 (Paine R, Chicas E), pp. 383\u2013385; chapter 37 (Johnson RM, Paine R).',
  refs: ['delee-4e-ch36', 'delee-4e-ch37', 'delee-4e-ch38'],
  verify: [
    'The explanations about muscle fibre types and the Ruffini endings are the chapter\u2019s theory. The chapter also quotes a study with an experimental effusion in a normal knee.',
    'The 20\u00b0 to 45\u00b0 patellofemoral range is quoted in DeLee ch. 36 from one source. Contact areas vary with the load and the lesion, so use the operating surgeon\u2019s limits for a graft.',
    'Strong forces to glide the patella are described in the chapter for a quadriceps-inhibited knee in full extension. The wording here is short: do it as taught by the therapist.',
    'Nothing here gives the number of weeks of immobilisation that causes harm. The chapter does not give one.'
  ],
  parts: [
    { id: 'inhibition', title: 'Muscle inhibition and how to wake the muscle', blocks: [
      quickFig('rh-ex-knee-1', 'First exercises after a knee injury or operation: isometric quadriceps setting and straight leg raises, side-lying hip work, standing hip abduction, then squats and single-leg work.', DELEE_TABLE(37, 'Johnson RM, Paine R', '37-9', '397')),
      facts(
        ['The vastus medialis obliquus has more slow-twitch (type I) fibres than the rest of the quadriceps. This may be why it shrinks and switches off first under pain or swelling.', 'DeLee ch. 36.'],
        ['Joint effusion stimulates the Ruffini endings, which tells the spinal cord to damp the quadriceps motor neurons.', 'DeLee ch. 36.'],
        ['In normal knees with an experimental effusion, the forces at the knee were higher on a step-down. A weak quadriceps cannot slow the forces that act on the joint.', 'DeLee ch. 36, Palmieri-Smith and colleagues.'],
        ['The same inhibition affects the posterior cuff (infraspinatus and teres minor) at the shoulder.', 'DeLee ch. 36.']
      )
    ], more: [
      table('Ways to wake an inhibited muscle', ['Method', 'How it works', 'Note'], [
        ['Biofeedback', 'A signal when the patient reaches a set muscle activation, shown by a light', 'More effective than muscle stimulation for strength after surgery (DeLee ch. 36)'],
        ['Muscle stimulation with a voluntary contraction', 'The patient contracts while the current is on', 'Stimulation without active contraction has not been shown to help (DeLee ch. 36)'],
        ['Quadriceps training in the early knee protocol', 'Pads over the vastus medialis and the femoral nerve to fire the whole quadriceps', 'Isolated training of one part of the quadriceps is not supported (DeLee ch. 38)']
      ], 'Source: DeLee & Drez ch. 36 (Paine, Chicas) and ch. 38 (Mangine, Eifert-Mangine).')
    ] },
    { id: 'stiff', title: 'Stiffness: adhesions, patella infera, arthrofibrosis', blocks: [
      facts(
        ['Some people form adhesions more easily. Muscle activation is one factor that protects against loss of motion.', 'DeLee ch. 36.'],
        ['After ACL surgery the patella can drift down (patella infera) because of immobilisation and no quadriceps contraction. A working quadriceps glides the patella up and keeps it free.', 'DeLee ch. 36, Paulos and colleagues.'],
        ['When the quadriceps will not fire, the therapist glides the patella up by hand with the knee fully extended.', 'DeLee ch. 36.'],
        ['Controlled-pressure devices and long-duration stretching lengthen scar. If pain is too severe the muscles co-contract and limit the stretch.', 'DeLee ch. 36.']
      ),
      link('/topic/scopy-complications-ligament-guide', 'Arthrofibrosis and loss of motion after knee surgery', 'Arthroscopy track: causes and treatment')
    ] },
    { id: 'cartilage', title: 'Cartilage and the kinetic chain', blocks: [
      facts(
        ['Immobilisation makes cartilage soft because glycosaminoglycans fall. It then resists compression less and is easily injured.', 'DeLee ch. 36.'],
        ['Cartilage takes up nutrients only with motion. Lack of motion, or high pressure in a stiff joint, starves it.', 'DeLee ch. 36.'],
        ['Early motion protocols and continuous passive motion are used to keep cartilage healthy and restore motion.', 'DeLee ch. 36.']
      ),
      ifthen('Open chain or closed chain: which word to use?', [
        ['A foot or hand that moves freely, as in leg extension or a swing phase', 'Open chain.', 'Steindler: open chain is a distal segment that is free to move.'],
        ['The foot or hand meets heavy resistance, as in a squat, leg press or pull-up', 'Closed chain.', 'Steindler: closed chain is when the distal segment meets considerable resistance.'],
        ['The words do not fit the exercise', 'Say weight-bearing or non-weight-bearing and name the joint.', 'DeLee ch. 36 and 37 prefer this simpler and more exact description.']
      ], 'Source: DeLee & Drez ch. 36 and ch. 37.')
    ], more: [
      pearl('The book notes that the open and closed chain words are ambiguous, but they gave surgeons and therapists a common language during the early years of ACL and PCL reconstruction rehab.')
    ] }
  ]
});
