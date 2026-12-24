import { DELEE_SM_FIG } from '../courtesy';
import { cards, dodont, facts, fig, link, pack, quickFig, sequence, table } from './kit';

const D37 = (f: string, pg: string) => DELEE_SM_FIG(37, 'Overview of Rehabilitation Protocols (Johnson, Paine)', f, pg);

/* ------------------------------------------------------------------ principles */
export const sportsRehabPrinciples = pack({
  id: 'sports-rehab-principles-guide', title: 'Rehabilitation Principles: Four Phases, AIR and Protecting Cartilage', place: 'sportsRtp', updated: '2026-12-24',
  summary: 'The four rehab phases and what each aims for, activate then integrate then reinforce, why muscle switches off after injury, stiffness, protecting cartilage, open versus closed chain, and what each joint mainly needs',
  aliases: ['rehab phases', 'rehabilitation principles', 'AIR activate integrate reinforce', 'muscle inhibition', 'quadriceps inhibition', 'arthrofibrosis', 'kinetic chain', 'open chain closed chain', 'weight bearing exercise', 'cryotherapy', 'modalities', 'plyometrics', 'proprioception', 'neuromuscular control', 'cartilage protection', 'biofeedback'],
  badges: ['DeLee & Drez ch. 36, 37'],
  basis: 'DeLee & Drez 4e ch. 36 (Principles of rehabilitation) and ch. 37 (Overview of rehabilitation protocols)',
  tagline: 'Four phases, each with a goal. Switch the muscle back on, move early, protect the cartilage and the repair, then build strength, power and the sport.',
  stats: [
    ['4 phases', 'Acute, intermediate, advanced strengthening, return to activity', 'info', 'DeLee ch. 37, Table 37-2 (Wilk and colleagues).'],
    ['A, I, R', 'Activate weak muscles, Integrate them into movement, Reinforce the pattern in sport', 'info', 'DeLee ch. 37.'],
    ['20–45°', 'Knee flexion range where the patellofemoral contact is: avoid open-chain extension here after cartilage injury', 'warn', 'DeLee ch. 36.']
  ],
  look: [
    ['Start from a clinical examination of which tissues are hurt and what protects them. The exercise follows the tissue.', 'DeLee ch. 37: exercise must rest on a continual clinical evaluation.'],
    ['Look for the inhibited muscle: swelling and pain switch the antigravity muscles off first (quadriceps, vastus medialis, posterior cuff).', 'DeLee ch. 36.']
  ],
  act: [
    ['Early safe motion, pain-free ranges, isometric work, then strengthen in isolation, then in movement patterns.', 'DeLee ch. 37: acute phase and AIR.'],
    ['Move to the next phase when the goals of the present phase are met, not on the calendar alone.', 'DeLee ch. 37: phases are progressive and sequential.']
  ],
  flags: [
    ['A joint that is getting stiff after surgery changes the whole plan. Treat loss of motion early.', 'DeLee ch. 36: stiffness is the most debilitating complication.'],
    ['Pain and inflammation that persist: look for the cause. Modalities do not replace that.', 'DeLee ch. 37.']
  ],
  numbers: ['Cartilage nutrition needs motion. Immobilisation softens it (loss of glycosaminoglycans)', 'Patella can drift low after ACL surgery if the quadriceps does not fire: glide it upward by hand'],
  key: [
    ['Muscle that is switched off cannot protect the joint, so the first job is to switch it on.', 'DeLee ch. 36: swelling and pain inhibit the quadriceps.'],
    ['Cartilage cannot heal itself, so every exercise must spare it shear and load.', 'DeLee ch. 36: protecting cartilage is the first goal.'],
    ['Surgery restores the static restraints. Rehabilitation builds the dynamic ones.', 'DeLee ch. 36 summary.']
  ],
  glance: [
    cards('The four phases', ['Clock', 'Acute', 'Protect the tissue, settle pain and swelling, restore motion', 'warn'], ['Activity', 'Intermediate', 'Strength and control, begin movement patterns, core', 'ok'], ['Medal', 'Advanced', 'Power, plyometrics, interval return', 'ok'], ['Trophy', 'Return to activity', 'Sport-specific strength and conditioning', 'ok']),
    sequence('AIR', 'Activate weak muscles', 'Strengthen them in isolation', 'Integrate in push, pull, squat, lunge', 'Reinforce in the sport pattern'),
    dodont(['Keep exercise pain-free in stable ranges', 'Move early when it is safe', 'Talk to the surgeon and the therapist'], ['Stretch a repair too early', 'Let the joint stiffen', 'Load cartilage in the 20–45° range after a lesion'])
  ],
  mistakes: [
    ['Strengthening before the muscle can contract', 'A muscle inhibited by swelling and pain cannot be strengthened by resistance alone.', 'Activate it first: isometrics, biofeedback or stimulation together with active effort (DeLee ch. 36 and 37).'],
    ['Using electrical stimulation without active contraction', 'Stimulation without active contraction has not been shown to help.', 'Combine it with effort, and prefer biofeedback (DeLee ch. 36).'],
    ['Waiting for stiffness to settle by itself', 'Adhesions and a tight patella can lock a knee.', 'Start motion and patellar glides early (DeLee ch. 36).']
  ],
  from: 'DeLee & Drez 4e ch. 36 (Paine, Chicas) and ch. 37 (Johnson, Paine), Tables 37-1 and 37-2.',
  refs: ['delee-4e-ch36', 'delee-4e-ch37'],
  verify: [
    'DeLee gives the phases and the goals but no time limits that apply to every injury. Time frames on the joint pages are those printed for the named operation.',
    'The chapters give no sets, repetitions or weights for any exercise, so none are given here.',
    'Cryotherapy and other modalities are named as options in the acute phase. No doses, durations or temperatures were found, so none are given.'
  ],
  parts: [
    { id: 'phases', title: 'The four phases', blocks: [
      quickFig('sp-rehab-knee-ex1', 'Early exercises in the knee outline: straight leg raise, side-lying hip abduction and standing hip abduction to switch muscles on (A to C), then leg press, wall squat and goblet squat (below).', D37('Table 37-9', '397')),
      table('Which one, and when', ['Phase', 'Goals', 'Focus of training'], [
        ['Acute', 'Less pain and inflammation. Limit the harm of immobilisation. Restore motion without overstressing the repair. Activate and strengthen weak muscles', 'Education, modalities as needed, flexibility, strength and neuromuscular training'],
        ['Intermediate', 'More strength and neuromuscular control. Start integrating strength into functional movement. Normalise motion and posture. Dynamic stability', 'Kinetic-chain flexibility, core training'],
        ['Advanced strengthening', 'Reinforce the exercises, more aggressive strength training. Strength, power, muscular endurance', 'Plyometrics, interval return to activity'],
        ['Return to activity', 'Sport- or work-specific strength and conditioning, then return', 'Plyometrics, interval return programme']
      ], 'Source: DeLee & Drez ch. 37, Table 37-2.')
    ], more: [
      facts(
        ['A non-operative patient usually starts in the intermediate phase.', 'DeLee ch. 37.'],
        ['The phases are progressive and sequential, and each is more demanding than the last.', 'DeLee ch. 37.'],
        ['After education, the second most important link is communication between the therapist, the athletic trainer and the surgeon.', 'DeLee ch. 36.']
      ),
      table('What each joint mainly needs', ['Joint', 'Main training need'], [
        ['Ankle', 'Mobility'], ['Knee', 'Stability'], ['Hip', 'Mobility and stability'], ['Lumbar spine', 'Stability'], ['Thoracic spine', 'Mobility'], ['Scapulothoracic', 'Stability'], ['Glenohumeral', 'Mobility and stability']
      ], 'Source: DeLee & Drez ch. 37, Table 37-1.')
    ] },
    { id: 'air', title: 'AIR and the language of exercise', blocks: [
      table('Words used in rehab, in plain terms', ['Term', 'Meaning'], [
        ['Neuromuscular activation', 'Exercises that wake up weak or inhibited muscles'],
        ['Neuromuscular control', 'Responding correctly to a stimulus, built on proprioception (where a joint is) and kinaesthesia (how it is moving)'],
        ['Dynamic stability', 'Controlling and stabilising a joint during a functional activity'],
        ['Power', 'A burst of strength: how quickly and forcefully a movement is done'],
        ['Plyometrics', 'Jumping and throwing that use a quick pre-stretch. Jump training for the knee, medicine ball throws for the arm'],
        ['Closed chain', 'The far end meets resistance: squat, pull-up. DeLee prefers to say weight bearing or non-weight bearing, and to name the joint involved'],
        ['Open chain', 'The far end moves freely: swinging leg']
      ], 'Source: DeLee & Drez ch. 36 and 37.')
    ], more: [
      facts(
        ['Keep the basics: a core group of established exercises, built on, with some variety. Form and motor control should never be compromised.', 'DeLee ch. 37.'],
        ['Modalities such as cryotherapy, electrical stimulation, moist heat, whirlpool, ultrasound, iontophoresis and phonophoresis help mostly in the acute phase by calming inflammation and pain.', 'DeLee ch. 37.']
      )
    ] },
    { id: 'inhibit', title: 'Muscle, stiffness and cartilage', blocks: [
      table('Why it matters, and what to do', ['Problem', 'What happens', 'What helps'], [
        ['Muscle inhibition', 'Swelling and pain switch off antigravity muscles first: quadriceps (especially vastus medialis) and the posterior cuff (infraspinatus, teres minor)', 'Biofeedback, or stimulation done together with active contraction. Biofeedback worked better than stimulation alone'],
        ['Stiffness and adhesions', 'After ACL surgery the patella can sit low when the quadriceps does not fire. The fat pad contracts', 'Manual upward patellar glides in extension until the quadriceps takes over. Long-duration stretching to fatigue scar. Devices that give controlled overpressure'],
        ['Cartilage', 'Immobilisation drops glycosaminoglycans, so cartilage softens and is easier to injure. Cartilage needs motion for nutrition', 'Early motion programmes, continuous passive motion, and avoiding shear on healing cartilage. Avoid open-chain knee extension from 20° to 45°']
      ], 'Source: DeLee & Drez ch. 36.')
    ], more: [
      facts(
        ['Muscle inhibition seems focused on antigravity muscles, which have more slow-twitch fibres. Immobilisation harms them most.', 'DeLee ch. 36.'],
        ['Experimental knee effusion in normal knees increased ground-reaction forces on a step-down: a weak quadriceps cannot slow down outside forces.', 'DeLee ch. 36.'],
        ['Degenerative joint disease often ends an athlete’s career, so protecting cartilage is a main goal.', 'DeLee ch. 36.']
      ),
      link('/topic/sports-healing-load-guide', 'Tissue healing and load'),
      link('/topic/sports-rtp-model-guide', 'Return to play model')
    ] }
  ]
});

/* ------------------------------------------------------------------ knee */
export const sportsRehabKnee = pack({
  id: 'sports-rehab-knee-guide', title: 'Knee Rehabilitation: ACL, Meniscus, MCL, PCL and Patellofemoral', place: 'sportsRehab', updated: '2026-12-24',
  summary: 'What each knee injury needs from rehab and the return-to-play criteria that DeLee actually prints, with the knee exercise outline in photographs',
  aliases: ['ACL rehab', 'ACL rehabilitation', 'meniscus rehab', 'MCL return to play', 'PCL rehab', 'patellofemoral pain rehab', 'hip strengthening', 'return to sport knee', 'return to running ACL', 'knee exercise progression', 'hamstring bridge', 'single leg squat', 'step up'],
  badges: ['DeLee & Drez ch. 37, 96, 98, 100'],
  basis: 'DeLee & Drez 4e ch. 37 (knee protocols) with ch. 96 (menisci), 98 (ACL) and 100 (MCL)',
  tagline: 'Knees need stability. Full extension early, quadriceps back on, single-leg and hip strength, then agility. The criteria below are the ones DeLee prints.',
  stats: [
    ['No standard', 'There is no standard objective test for return to sport after ACL reconstruction', 'warn', 'DeLee ch. 98.'],
    ['68%', 'Hop-test abnormal when fatigued at 11 months, though normal when fresh', 'warn', 'DeLee ch. 98: Augustsson and colleagues.'],
    ['>80% and <15%', 'Meniscal repair: strength over 80% and hop deficit under 15% before play', 'info', 'DeLee ch. 96.']
  ],
  look: [
    ['Check range, effusion, quadriceps control and stability at every visit.', 'DeLee ch. 98 and 100: full range, no effusion, ligament stable before full activity.'],
    ['Check the hip and trunk too. Weak hip abductors and external rotators go with patellofemoral pain and with knee valgus.', 'DeLee ch. 37.']
  ],
  act: [
    ['ACL: immediate full passive extension, early partial weight bearing, progressive strengthening and functional exercise.', 'DeLee ch. 37: protocols that emphasise these have the best outcomes.'],
    ['Test strength and hops, and test again when the athlete is tired.', 'DeLee ch. 98.']
  ],
  flags: [
    ['Giving way, effusion or lost extension in the rehab period: stop the progression and re-examine.', 'DeLee ch. 98 and 100: ligament stable and no effusion required before full activity.'],
    ['Active hamstring flexion in the first 8 weeks after PCL surgery pulls the tibia back.', 'DeLee ch. 37.']
  ],
  numbers: ['PCL: squats, leg press, step-ups and lunges kept within 0° to 60° of flexion', 'ACL: running in a straight line from about 3 months and full sport at 8–9 months if range and strength have returned (the authors’ plan)', 'MCL: strength 85% of the other side'],
  key: [
    ['Rehab after ACL is about extension, the quadriceps and neuromuscular control, not only strength.', 'DeLee ch. 37.'],
    ['Return to sport is a decision, not a date. The criteria below are authors’ guides.', 'DeLee ch. 98: no standard criteria.'],
    ['After PCL surgery protect the tibia from sagging: brace in extension and train the quadriceps.', 'DeLee ch. 37.']
  ],
  glance: [
    cards('Which injury', ['Activity', 'ACL', 'Full passive extension at once, early partial weight bearing, functional training', 'ok'], ['Layers', 'Meniscus repair', 'Range at once, weight bearing depends on the tear type, return after phase 3', 'warn'], ['Shield', 'MCL', 'Return at 85% strength, no tenderness, no effusion', 'ok'], ['AlertTriangle', 'PCL', 'More conservative. Brace in extension, no active flexion at first', 'danger']),
    sequence('ACL outline', 'Brace locked, weight bear on crutches', 'Range, patella mobilisation, quadriceps', 'Stationary bike when out of brace', 'Straight-line running about 3 months', 'Full sport 8–9 months if criteria met'),
    dodont(['Test when tired as well', 'Include hip and trunk work', 'Use weight-bearing exercises'], ['Clear on a calendar date alone', 'Skip the effusion check', 'Squat deeply after PCL surgery'])
  ],
  mistakes: [
    ['Clearing an ACL patient on a single fresh hop test', 'Fresh results can be normal while fatigued hops are abnormal in most.', 'Include fatigue and weight bearing before clearance (DeLee ch. 98).'],
    ['Treating all knee ligament surgery like an ACL', 'PCL rehab is more conservative: partial weight bearing in a brace in extension, no early active flexion.', 'Follow the PCL outline (DeLee ch. 37).'],
    ['Ignoring the hip in anterior knee pain', 'Weak hip abduction and external rotation raise lateral patellofemoral forces.', 'Strengthen the hip and lumbopelvic region (DeLee ch. 37).']
  ],
  from: 'DeLee & Drez 4e ch. 37 (Table 37-9), ch. 96 (Maak, Rodeo), ch. 98 (ACL) and ch. 100 (MCL, Box 100-1).',
  refs: ['delee-4e-ch37', 'delee-4e-ch96', 'delee-4e-ch98', 'delee-4e-ch100'],
  verify: [
    'No standard return-to-sport test exists after ACL reconstruction (DeLee ch. 98). The numbers shown are what individual chapters use.',
    'The posterolateral corner four-phase table was not read here, so PLC numbers are only on the checklist page.',
    'No sets, repetitions or loads are printed for the exercises in Table 37-9. None are given.',
    'DeLee reports return to sport at the same level or higher in 70–90% after ACL reconstruction, quoted second-hand.'
  ],
  parts: [
    { id: 'which', title: 'What each injury needs', blocks: [
      quickFig('sp-rehab-knee-ex2', 'Knee exercise outline, middle section: lunge variations, multiplanar lunges, step-ups and single-leg squats (single-leg training), then bridging and hamstring curl variations.', D37('Table 37-9', '397')),
      table('Which one, and when', ['Injury', 'What DeLee says', 'Return to play'], [
        ['ACL reconstruction', 'Brace locked in extension, crutches, therapy starts at once with range, patella mobilisation and strengthening. Brace off at 1–2 weeks. Bike when out of the brace. Meniscal repair at the same time does not change the programme', 'No standard criteria. Agility work is safe when range is 0–120° and quadriceps strength is 60% of the other side. Straight-line running at about 3 months, full sport at 8–9 months if range and strength are back'],
        ['Meniscal repair', 'Range at once, flexion limited to 90° for 4 weeks after radial or complex tears. Vertical or bucket-handle repairs: weight bearing in extension encouraged. Radial or complex tears: toe-touch 4–6 weeks. Phase 1 about 6 weeks, phase 3 weeks 14–22 with running and agility', 'After phase 3: full range, no mechanical symptoms, strength over 80% of the other side, single-leg and crossover hop deficit under 15%. Most about 6 months'],
        ['MCL', 'Grade I and II do well without surgery. Combined ACL and MCL: ACL rehab takes precedence', 'Box 100-1: full range, no instability, strength 85% of the other side, satisfactory proprioception, no tenderness over the MCL, no effusion'],
        ['PCL reconstruction', 'More conservative than ACL. Partial weight bearing in a long-leg hinged brace locked in extension. Quadriceps sets and straight-leg raises early. Active flexion avoided for 8 weeks. Squat, press, step-up and lunge within 0–60°', 'No criteria printed in the pages read'],
        ['Patellofemoral pain', 'No single treatment is best. Strengthen the trunk and hip and balance the quadriceps', 'Symptom-led']
      ], 'Source: DeLee & Drez ch. 37, 96, 98 and 100.')
    ], more: [
      facts(
        ['Female basketball players were reported eight times and female soccer players six times more likely than males to tear the ACL. Females show more knee valgus, lower relative hamstring strength, a straighter knee on landing and weaker hip and trunk control. The programme should address these.', 'DeLee ch. 37.'],
        ['Neuromuscular electrical stimulation may beat exercise alone for quadriceps strength after ACL surgery, but the studies used different protocols. Biofeedback was better than stimulation for peak quadriceps torque.', 'DeLee ch. 98.'],
        ['Cryotherapy controls pain but did not change long-term outcome in a meta-analysis.', 'DeLee ch. 98.']
      ),
      link('/tools/limb-symmetry', 'Limb symmetry calculator'),
      link('/checklists/sports-rts-knee', 'Knee return-to-sport checklist')
    ] },
    { id: 'exercise', title: 'The exercise outline', blocks: [
      fig('sp-rehab-knee-ex3', 'Table 37-9, second half: hamstring and gluteal exercises, bent-leg (bridges, curls, glute-ham raise) and straight-leg (dead lifts, hip machine), then balance and perturbation training.', D37('Table 37-9', '398')),
      table('Pick one from each group (DeLee outline)', ['Group', 'Choose'], [
        ['A. Neuromuscular activation', 'Isometric quadriceps and hamstring setting, straight leg raises, side-lying hip abduction with external rotation (clams), standing hip abduction'],
        ['B. Quadriceps-dominant squats', 'Leg press, wall squats, dumbbell goblet squat'],
        ['C. Single-leg training', 'Lunge variations, multiplanar lunges, step-ups, single-leg wall squats or press'],
        ['D. Hamstring and gluteal, bent leg', 'Bridges, single-leg bridges, ball and slide-board bridges and curls, glute-ham raise'],
        ['E. Hamstring and gluteal, straight leg', 'Straight-leg dead lift, single-leg dead lift, hip machine. Alternate D and E on different days'],
        ['F. Proprioception and control', 'Dynamic gait, squats on unstable surfaces, perturbation training, balance and reach. Resist hip internal rotation, adduction and knee valgus']
      ], 'Source: DeLee & Drez ch. 37, Table 37-9.')
    ], more: [
      facts(
        ['Exercises must be pain free and done in stable ranges of motion.', 'DeLee ch. 37.'],
        ['Balance and proprioceptive exercise improved joint position sense, muscle strength, perceived knee function and hop testing.', 'DeLee ch. 37.']
      )
    ] }
  ]
});

/* ------------------------------------------------------------------ shoulder and elbow */
export const sportsRehabShoulderElbow = pack({
  id: 'sports-rehab-shoulder-elbow-guide', title: 'Shoulder and Elbow Rehabilitation: Protected Ranges after Repair', place: 'sportsRehab', updated: '2026-12-24',
  summary: 'What each shoulder operation protects and when, the elbow brace progression, and the rotator cuff and scapular exercise outline in photographs',
  aliases: ['rotator cuff repair rehab', 'SLAP repair rehab', 'Bankart rehab', 'anterior stabilisation rehab', 'posterior stabilisation rehab', 'shoulder protected range', 'elbow rehab', 'thrower rehab', 'shoulder exercises', 'external rotation limit', 'scapular exercises', 'periscapular'],
  badges: ['DeLee & Drez ch. 37'],
  basis: 'DeLee & Drez 4e ch. 37 (Overview of rehabilitation protocols), shoulder and elbow sections',
  tagline: 'Know which structure is healing and which movement stresses it. Protect that movement, move everything else early. Build the cuff and the scapular muscles.',
  stats: [
    ['6 weeks', 'Goal for full passive range after rotator cuff repair', 'info', 'DeLee ch. 37.'],
    ['<30° / 45°', 'External rotation limit after anterior stabilisation: under 30° for 3 weeks, 45° by week 6', 'warn', 'DeLee ch. 37: Itoi cadaver work.'],
    ['Week 8', 'Before isolated biceps strengthening after SLAP repair', 'warn', 'DeLee ch. 37.']
  ],
  look: [
    ['Ask the surgeon what was repaired and the planned protected range. The protocols differ by procedure, age, tear size and fixation.', 'DeLee ch. 37.'],
    ['Check stiffness and strength of the cuff and the scapular muscles at each phase.', 'DeLee ch. 37.']
  ],
  act: [
    ['Passive motion first (supine, therapist-led), then active assisted, then strengthen in pain-free ranges below shoulder level.', 'DeLee ch. 37.'],
    ['After stabilisation, balance restoring motion against keeping the capsule taut.', 'DeLee ch. 37.']
  ],
  flags: [
    ['After SLAP repair: no isolated biceps contraction early. Closed chain upper limb exercise withheld until week 8.', 'DeLee ch. 37.'],
    ['Posterior capsule repair: no internal rotation and adduction for the first 6 weeks.', 'DeLee ch. 37.']
  ],
  numbers: ['SLAP: elevation under 90° for the first 4 weeks, full range by 8 weeks, thrower’s motion by week 12', 'Anterior repair: flexion under 90° for 3 weeks, 135° by week 6, full range at 12 weeks', 'Elbow: brace 30–100° early, full range by week 6, add 5° extension and 10° flexion per week'],
  key: [
    ['The rotator cuff and scapular muscles give the shoulder its dynamic stability.', 'DeLee ch. 37.'],
    ['Each repair has one movement that strains it. Name it and protect it.', 'DeLee ch. 37.'],
    ['The elbow needs full extension back first, and the pronator and wrist flexors protect it in throwers.', 'DeLee ch. 37.']
  ],
  glance: [
    cards('Protect this', ['Shield', 'Rotator cuff repair', 'Do not force active motion. Full passive range by week 6', 'warn'], ['AlertTriangle', 'SLAP repair', 'No isolated biceps work. Elevation under 90° for 4 weeks', 'danger'], ['Anchor', 'Anterior stabilisation', 'External rotation under 30° for 3 weeks', 'warn'], ['Layers', 'Posterior stabilisation', 'No internal rotation or adduction for 6 weeks', 'warn']),
    sequence('Shoulder progression', 'Protect and move passively', 'Active assisted', 'Strength: cuff, scapula, arm below shoulder', 'Dynamic strength, overhead', 'Sport-specific, interval return'),
    dodont(['Start from the operation', 'Use supine passive motion first', 'Train the scapula'], ['Strengthen the biceps early after SLAP', 'Push external rotation early after a Bankart', 'Rush closed-chain work'])
  ],
  mistakes: [
    ['Applying one shoulder protocol to every operation', 'The movement that stresses the repair differs: external rotation for anterior, internal rotation for posterior, biceps for SLAP.', 'Follow the protocol for the procedure (DeLee ch. 37).'],
    ['Skipping early passive motion after cuff repair', 'Stiffness is the main risk, so early mobility is the priority.', 'Passive range supine from the start, active assisted when healing allows (DeLee ch. 37).'],
    ['Loading a SLAP repair with closed-chain or biceps work early', 'It adds posterior shear and biceps traction to the repair.', 'Withhold until week 8 (DeLee ch. 37).']
  ],
  from: 'DeLee & Drez 4e ch. 37 (Johnson, Paine), shoulder and elbow sections and Tables 37-3, 37-4, 37-8.',
  refs: ['delee-4e-ch37'],
  verify: [
    'The protocols are the chapter authors’ own and say that exercise prescription is often protocol and surgeon specific. Time frames are not universal.',
    'No sets, repetitions or loads are printed. None are given.',
    'Tables 37-5 to 37-7 (scapular and dynamic exercises) are not reproduced; only the dumbbell, cuff-specific and elbow tables are.'
  ],
  parts: [
    { id: 'shoulder', title: 'Shoulder: protected ranges', blocks: [
      quickFig('sp-rehab-shoulder-dumbbell', 'Dumbbell routines for the rotator cuff and scapular muscles: standing flexion, scapular-plane elevation and abduction (intermediate), prone horizontal abduction with external rotation, and the same on a stability ball (advanced).', D37('Table 37-3', '389')),
      table('Which one, and when', ['Operation', 'Protect', 'Timeline printed in DeLee'], [
        ['Rotator cuff repair', 'Avoid stiffness without compromising the repair', 'Passive range supine, active assisted when healed. Full passive range by week 6. More advanced training in about the fourth month'],
        ['SLAP repair', 'The biceps-labrum complex from load and peel-back', 'No isolated biceps contraction. Passive elevation under 90° and cautious external rotation for the first 4 weeks. Rotation to 90° abduction from week 4. Full range by week 8. Isolated biceps strength and closed chain work after week 8. Thrower’s motion by week 12'],
        ['Anterior capsulolabral repair', 'External rotation, mostly above 90° abduction', 'External rotation under 30° for 3 weeks, 45° by week 6. Flexion under 90° for 3 weeks, 135° by week 6. Full range at 12 weeks. Active range and cuff strengthening deliberately delayed'],
        ['Posterior capsulolabral repair', 'Posterior shear from internal rotation and adduction', 'Avoid internal rotation and adduction for 6 weeks. Immobilisation is often longer. Full internal rotation and horizontal adduction at 12 weeks. Resisted internal rotation and horizontal adduction strengthening 6–10 weeks. Closed chain work 8–12 weeks']
      ], 'Source: DeLee & Drez ch. 37.')
    ], more: [
      fig('sp-rehab-shoulder-cuff-ex', 'Cuff-specific exercises: side-lying abduction for supraspinatus, external rotation (side lying, scapular plane, tubing at 90°) for the posterior cuff, and tubing diagonal internal rotation for subscapularis.', D37('Table 37-4', '390')),
      facts(
        ['In a cadaver study the arm at the side could be externally rotated to 30° without separating a simulated Bankart lesion.', 'DeLee ch. 37: Itoi and colleagues.'],
        ['The cuff needs no special protection after an arthroscopic stabilisation, but active range and cuff strengthening are held back early because they may harm the healing tissue.', 'DeLee ch. 37.'],
        ['A person with a non-operative shoulder usually starts in the intermediate phase, with cuff and scapular exercises arms below shoulder level, in pain-free ranges.', 'DeLee ch. 37.']
      ),
      link('/topic/scopy-cuff-repair-guide', 'Rotator cuff repair'),
      link('/topic/scopy-biceps-slap-exam-guide', 'SLAP and biceps tests')
    ] },
    { id: 'elbow', title: 'Elbow', blocks: [
      fig('sp-rehab-elbow-ex', 'Elbow outline: triceps training, forearm supination and pronation, wrist flexion and extension (dumbbell, Plyoball flips, wrist roller), radial and ulnar deviation, and rhythmic stabilisation.', D37('Table 37-8', '394')),
      table('Elbow progression', ['Stage', 'What DeLee prints'], [
        ['Splint to brace', 'Posterior splint, then an elbow range-of-motion brace set to 30–100° of flexion'],
        ['Range target', 'Full unrestricted range by week 6. Add about 5° of extension and 10° of flexion per week'],
        ['First goal', 'Full elbow extension back first'],
        ['External rotation', 'Withheld in the first 6 weeks to control valgus load'],
        ['Strength', 'Forearm pronator and wrist flexor muscles are the key medial stabilisers in a thrower. Rhythmic stabilisation drills in different arm positions']
      ], 'Source: DeLee & Drez ch. 37.')
    ], more: [
      facts(
        ['Protocols for specific elbow diagnoses actually vary little. Know which tissues to protect and which motions to avoid.', 'DeLee ch. 37.']
      ),
      link('/topic/sports-epicondylitis-guide', 'Tennis and golfer’s elbow')
    ] }
  ]
});

/* ------------------------------------------------------------------ ankle */
export const sportsRehabAnkle = pack({
  id: 'sports-rehab-ankle-guide', title: 'Ankle Rehabilitation after Sprain: Motion, Peroneals, Balance', place: 'sportsRehab', updated: '2026-12-24',
  summary: 'The ankle needs mobility first, then evertor strength, calf work, single-leg training and balance with perturbations, with the exercise outline in photographs',
  aliases: ['ankle sprain rehab', 'ankle instability exercises', 'peroneal strengthening', 'evertor strengthening', 'balance training ankle', 'calf raises', 'proprioception ankle', 'perturbation training', 'wobble board', 'chronic ankle instability'],
  badges: ['DeLee & Drez ch. 37'],
  basis: 'DeLee & Drez 4e ch. 37, ankle section and Table 37-10',
  tagline: 'Early range of motion, then evertor strength, calf strength, single-leg training, and balance with disturbances. Proprioception is lost after a sprain and must be retrained.',
  stats: [
    ['Mobility', 'The ankle’s main training need is mobility', 'info', 'DeLee ch. 37, Table 37-1.'],
    ['Balance', 'Sense of joint position is lost after an ankle injury', 'warn', 'DeLee ch. 37.'],
    ['Evertors', 'Add specific evertor training in ankle instability', 'info', 'DeLee ch. 37.']
  ],
  look: [
    ['Check range early and compare sides. Check evertor strength and single-leg balance.', 'DeLee ch. 37.'],
    ['Instability after a sprain needs evertor training and proprioception, not only rest.', 'DeLee ch. 37.']
  ],
  act: [
    ['Start range-of-motion work early, then progressive exercises for dynamic stability.', 'DeLee ch. 37.'],
    ['Resistance bands or cuff weights for eversion, then single-leg and unstable-surface training.', 'DeLee ch. 37.']
  ],
  flags: [
    ['Recurrent giving way, locking or catching: look for another cause (osteochondral lesion, loose body, peroneal tendon).', 'DeLee ch. 110.'],
    ['Persistent pain above the ankle after a sprain: examine for syndesmosis injury.', 'DeLee ch. 110 and ch. 116.']
  ],
  numbers: ['Choose two or three balance exercises, one or two calf exercises, two or three single-leg exercises', 'No sets, repetitions or loads are printed in the chapter'],
  key: [
    ['After a sprain the ankle loses position sense, so balance training is part of the treatment.', 'DeLee ch. 37.'],
    ['Strengthen the evertors with bands or cuff weights, open chain, in eversion.', 'DeLee ch. 37.'],
    ['Plantar flexors are often weak and are trained in closed-chain progression.', 'DeLee ch. 37.']
  ],
  glance: [
    cards('Ankle outline', ['Activity', 'Activation', 'Band or cuff weights in all planes', 'ok'], ['Anchor', 'Calf', 'Standing, leg-press and seated calf raises', 'ok'], ['Layers', 'Single leg', 'Lunges and calf-raise lunges', 'ok'], ['Shield', 'Balance', 'Gait, unstable-surface squats, perturbation, reach', 'ok']),
    sequence('Order', 'Range of motion', 'Band work in all planes', 'Calf and single-leg strength', 'Balance and perturbation', 'Sport-specific'),
    dodont(['Train eversion', 'Retrain balance', 'Progress to unstable surfaces'], ['Rest only', 'Ignore a persistent mechanical symptom', 'Skip the calf'])
  ],
  mistakes: [
    ['Resting an ankle until it stops hurting', 'Position sense is lost after injury and does not return by itself.', 'Start early range and balance training (DeLee ch. 37).'],
    ['Training plantar flexion and dorsiflexion but not eversion', 'Evertors are the active guard against inversion.', 'Add band or cuff-weight eversion (DeLee ch. 37).'],
    ['Calling every recurrent sprain instability', 'Osteochondral lesions and tendon disease also cause giving way.', 'Re-examine and image if mechanical symptoms continue (DeLee ch. 110, 111).']
  ],
  from: 'DeLee & Drez 4e ch. 37 (Table 37-10) with ch. 110 and 111.',
  refs: ['delee-4e-ch37', 'delee-4e-ch110'],
  verify: [
    'The chapter only covers lateral ankle sprain. Syndesmosis and Achilles protocols are on their own pages.',
    'No time limits or exercise doses are given by the chapter.'
  ],
  parts: [
    { id: 'outline', title: 'Exercise outline', blocks: [
      quickFig('sp-rehab-ankle-ex', 'Ankle outline: band or cuff-weight training in all planes, standing, leg-press and seated calf raises, lunge variations, and balance exercises including a wobble board, perturbation and reach.', D37('Table 37-10', '399')),
      table('Which one, and when', ['Group', 'Choose', 'Purpose'], [
        ['Neuromuscular activation', 'Band or cuff weights in plantar flexion, dorsiflexion, eversion, inversion', 'Wake up the muscles early'],
        ['Gastrosoleus', 'One or two: standing, leg-press or seated calf raises', 'Closed-chain plantar flexor strength'],
        ['Single-leg training', 'Two or three: lunges, multiplanar lunges, lunge into calf raise', 'Whole-leg strength and control'],
        ['Proprioception and neuromuscular control', 'Two or three: dynamic gait, squats on unstable surfaces, perturbation, balance and reach', 'Functional balance']
      ], 'Source: DeLee & Drez ch. 37, Table 37-10.')
    ], more: [
      facts(
        ['Strategies to prevent sprains are mainly proprioceptive and strength training. Evertor muscle work is added for instability, using resistance bands or cuff weights in open chain, uniplanar eversion.', 'DeLee ch. 37.']
      ),
      link('/topic/sports-ankle-sprain-guide', 'Ankle sprain: grades, brace and syndesmosis'),
      link('/topic/sports-foot-ankle-assess-guide', 'Foot and ankle: examine and image')
    ] },
    { id: 'fails', title: 'When rehab is not enough', blocks: [
      table('Which one, and when', ['Symptom', 'Most likely cause', 'Next step'], [
        ['Giving way that comes without warning', 'Osteochondral lesion of the talus or a loose body', 'MRI, then see the talar dome section on the examine-and-image page'],
        ['Locking or catching', 'Loose body or unstable osteochondral flap', 'Imaging'],
        ['Ankle feels loose, with giving way', 'Lateral collateral ligament laxity', 'Stability tests (drawer and tilt), compare with the other side'],
        ['Giving way with pain and swelling behind the lateral malleolus', 'Peroneal tendon disease (a secondary stabiliser)', 'Examine the peroneals, ultrasound for subluxation or MRI']
      ], 'Source: DeLee & Drez ch. 110.')
    ], more: [
      facts(
        ['These conditions can occur together, so even when one diagnosis fits, ask about the others.', 'DeLee ch. 110.'],
        ['After an acute sprain, reduced sensation along the superficial peroneal nerve is not uncommon.', 'DeLee ch. 110.']
      ),
      link('/topic/sports-foot-ankle-assess-guide', 'Foot and ankle: examine and image')
    ] }
  ]
});
