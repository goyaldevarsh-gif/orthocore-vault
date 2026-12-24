import { DELEE_SM_FIG } from '../courtesy';
import { cards, dodont, facts, fig, link, pack, quickFig, sequence, table, warn } from './kit';

const D122 = (f: string, pg: string) => DELEE_SM_FIG(122, 'Syré PP, Jaumard NV, Winkelstein BA, Welch WC', f, pg);
const D123 = (f: string, pg: string) => DELEE_SM_FIG(123, 'Petteys RJ, Nair NM', f, pg);
const D124 = (f: string, pg: string) => DELEE_SM_FIG(124, 'Sayah A, Berkowitz F', f, pg);
const D126 = (f: string, pg: string) => DELEE_SM_FIG(126, 'Even JL, Eskander MS, Donaldson WF III', f, pg);
const D127 = (f: string, pg: string) => DELEE_SM_FIG(127, 'Goodwin D, Kalantar SB', f, pg);
const D25 = (f: string, pg: string) => DELEE_SM_FIG(25, 'Grove AJ, Gómez J', f, pg);

/* ------------------------------------------------------------------ concussion on the sideline */
export const sportsConcussionSideline = pack({
  id: 'sports-concussion-sideline-guide', title: 'Concussion on the Sideline: Recognise, Remove, Examine', place: 'sportsOnfield', updated: '2026-12-24',
  summary: 'What to do in the first minutes after a blow to the head: cervical spine first, red flags for the hospital, a standard symptom and memory check, why a normal CT does not exclude concussion, and no play on the same day',
  aliases: ['concussion', 'sideline concussion assessment', 'SCAT', 'SCAT2', 'post concussion symptom scale', 'balance error scoring', 'head injury sports', 'mild traumatic brain injury', 'sport related concussion', 'head injury red flags', 'when to CT head athlete', 'second impact syndrome', 'standardized assessment of concussion'],
  badges: ['DeLee & Drez ch. 123, 124, 125'],
  basis: 'DeLee & Drez 4e ch. 123 (Petteys, Nair), ch. 124 (Sayah, Berkowitz) and ch. 125 (Rossetti, Barth, Broshek, Freeman); the book reflects the Zurich consensus (2008 and 2013)',
  tagline: 'Most concussed athletes look normal. Suspect it after any significant blow, check the neck and red flags first, use a standard tool, and do not return to play the same day.',
  stats: [
    ['Under half', 'Of concussed athletes spontaneously report their symptoms', 'warn', 'DeLee ch. 125: fewer than half report; they doubt it was serious or want to stay in the game.'],
    ['2–10 days', 'Usual natural recovery curve for a single uncomplicated concussion', 'info', 'DeLee ch. 125: most recover in 2 to 10 days.'],
    ['Not same day', 'Once concussion is diagnosed, no return to play on the date of injury', 'danger', 'DeLee ch. 123.']
  ],
  look: [
    ['Confusion, dazed look, loss of balance, headache, dizziness, slow answers. Most athletes show none of these clearly, so assess anyone with a significant blow or who is not “himself or herself”.', 'DeLee ch. 125.'],
    ['Airway, breathing and circulation first. Immobilise if neck pain, limb weakness or numbness, or if neurology cannot be assessed.', 'DeLee ch. 123: consider a coincident cervical spine injury.']
  ],
  act: [
    ['Remove from play and keep under observation. Use a standard symptom checklist plus event-specific memory questions (score, opponent, plays), not just orientation.', 'DeLee ch. 123: person, place, time questions are unreliable.'],
    ['Repeat the assessment at intervals after injury (2–3, 24, 48 and 72 hours were suggested). Rest, physical and cognitive.', 'DeLee ch. 123.']
  ],
  flags: [
    ['More than brief loss of consciousness, focal deficit, declining consciousness, repeat loss of consciousness or a seizure: emergency department with CT or MRI.', 'DeLee ch. 123.'],
    ['Worsening headache, repeated vomiting or drowsiness after a blow is a hospital problem, not a sideline problem. This list is our reading of the red flags, not a printed box.', 'Our own working list, built from the DeLee ch. 123 and 124 statements.']
  ],
  numbers: ['Symptoms in the first 4 weeks belong to the concussion; beyond 4 weeks (DeLee ch. 123) the diagnosis of post-concussion syndrome can be made', 'Computer-based tests alone: sensitivity and specificity 80–90%', 'Most concussions show nothing on CT or MRI'],
  key: [
    ['Concussion is a clinical diagnosis. A tool supports it; it does not replace the clinician.', 'DeLee ch. 123: tools are used as aids, not stand-alone diagnostic instruments.'],
    ['Normal CT does not mean no concussion. CT is to rule out bleeding and skull fracture.', 'DeLee ch. 125 and 124.'],
    ['Old grading systems (grade 1 to 3 by loss of consciousness) are obsolete.', 'DeLee ch. 125: grading systems are considered obsolete; use an individual approach.']
  ],
  glance: [
    cards('Sideline in 4 steps', ['Siren', '1. Airway and neck', 'ABC, immobilise if neck pain, weakness, numbness or unconscious', 'danger'], ['Search', '2. Red flags', 'Long loss of consciousness, focal deficit, seizure, worsening: hospital', 'danger'], ['Activity', '3. Standard check', 'Symptom scale, memory of the game, balance, cranial nerves', 'warn'], ['Shield', '4. Out of play', 'No same-day return. Rest, repeat checks, graded return', 'ok']),
    sequence('Sideline order', 'Airway, breathing, circulation and neck', 'Red flags: hospital or continue', 'Symptoms, memory, concentration, balance', 'Remove from play and observe', 'Written advice for the athlete and family'),
    dodont(['Ask event-specific questions', 'Observe over the next hours', 'Treat any doubt as concussion'], ['Return the same day', 'Rely on person, place, time alone', 'Order a CT for every athlete'])
  ],
  mistakes: [
    ['Letting a dazed athlete go back on because the orientation questions were right', 'Orientation to person, place and time is unreliable.', 'Ask about the score, the opponent, the plays (DeLee ch. 123).'],
    ['Waiting for a loss of consciousness to call it a concussion', 'It occurs in a minority of concussed athletes.', 'Use symptoms and signs; grading by loss of consciousness is obsolete (DeLee ch. 125).'],
    ['Thinking a normal CT clears the athlete', 'CT and MRI are normal in most concussions.', 'Use imaging to exclude bleeding or fracture, then manage clinically (DeLee ch. 124, 125).']
  ],
  from: 'DeLee & Drez 4e ch. 123 (Petteys, Nair), ch. 124 (Sayah, Berkowitz), ch. 125 (Rossetti, Barth, Broshek, Freeman).',
  refs: ['delee-4e-ch123-127'],
  verify: [
    'The book (2015) follows the Zurich consensus statements (2008 and 2013) and the SCAT-2 tool. Later consensus statements and later SCAT versions exist. They were not opened, so their recommendations are not given. Check the current consensus statement and tool before using this page as a protocol.',
    'The pages used do not print the SCAT-2 form, the Balance Error Scoring System scoring sheet or a full list of red flags. The red-flag row is our own working list, labelled as such.',
    'The book gives no age-specific sideline rules beyond a conservative approach for children and adolescents (Zurich 2013, AAN 2013).',
    'Computer-based neurocognitive tools are named in the book by commercial name. They are not named here.'
  ],
  parts: [
    { id: 'recognise', title: 'Recognise and remove', blocks: [
      quickFig('sp-ct-head-epidural', 'Axial CT of the head: a right convexity epidural haematoma with a blood collection (arrowheads) and a frontal contusion. This is what a CT is for after a head blow: bleeding and fracture, not concussion itself.', D124('124-1', '1485')),
      table('Which one, and when', ['Situation', 'What to do', 'Source'], [
        ['Unconscious, neck pain, limb weakness or numbness, or neurology cannot be assessed', 'Immobilise the cervical spine, check ABC, treat as a spine injury (see the on-field spine page)', 'DeLee ch. 123, 126'],
        ['Loss of consciousness longer than brief, focal deficit, worsening consciousness, repeated loss of consciousness, seizure', 'Emergency transfer with CT or MRI of the head', 'DeLee ch. 123'],
        ['Conscious, walking, suspected concussion', 'Bring to the sideline for a detailed neurological examination and a standard symptom-based tool. No return to play that day', 'DeLee ch. 123, 125'],
        ['No obvious symptoms but a significant blow', 'Still assess. Exertional manoeuvres such as push-ups or jumping jacks may bring out symptoms', 'DeLee ch. 125']
      ], 'Source: DeLee & Drez ch. 123 and 125.')
    ], more: [
      facts(
        ['Up to 20% of athletes get a headache during competition and about 3% of healthy people have unequal pupils, so know the athlete’s baseline.', 'DeLee ch. 125.'],
        ['Symptoms may appear hours to days after the blow, so ask about the time since injury, not only the moment of impact.', 'DeLee ch. 123.']
      ),
      link('/checklists/sports-concussion-sideline', 'Concussion sideline checklist'),
      link('/topic/sports-concussion-rtp-guide', 'Concussion: recovery and return to play')
    ] },
    { id: 'examine', title: 'The sideline examination', blocks: [
      table('What to check', ['Domain', 'How', 'Notes (DeLee ch. 125)'], [
        ['Symptoms', 'Standard symptom scale such as the Post-Concussion Symptom Scale, a 21-item scale scored 0 to 6 per item', 'Self-report. Athletes may under-report'],
        ['Orientation and memory', 'Event-specific questions (score, opponent, plays) and recall of three items', 'Orientation to person, place and time alone is unreliable'],
        ['Concentration', 'Digits backward, months in reverse, serial subtraction', 'Part of the Standardized Assessment of Concussion (30-point composite)'],
        ['Balance', 'Balance Error Scoring System: double, single and tandem stance for 20 seconds, eyes closed, hands on hips; six types of error over six trials', 'A 5-minute sideline test'],
        ['Neurology', 'Cranial nerves, motor, sensory, coordination, gait', 'Any focal deficit means hospital'],
        ['Exertion', 'Push-ups or jumping jacks when there are no obvious symptoms', 'Brings out symptoms of raised intracranial pressure']
      ], 'Source: DeLee & Drez ch. 123 and 125.')
    ], more: [
      facts(
        ['SCAT-2 combines the symptom scale, the Standardized Assessment of Concussion, a modified Balance Error Scoring System and the Glasgow Coma Scale, with a total of 100. The authors’ preferred sideline method; it can be freely copied.', 'DeLee ch. 125.'],
        ['After the sideline check, a repeat brief cognitive evaluation at 24 to 48 hours, or better at 7 days, adds information.', 'DeLee ch. 125.']
      ),
      warn('These are tools to support the diagnosis. Concussion remains a clinical diagnosis made by qualified personnel.')
    ] },
    { id: 'why', title: 'What it is and why it matters', blocks: [
      table('Concussion in brief', ['Point', 'Source'], [
        ['A complex pathophysiological process of the brain from traumatic biomechanical forces, with rapid onset of short-lived functional impairment, usually normal structural imaging, and no required loss of consciousness', 'DeLee ch. 125 (consensus definition)'],
        ['Rotational and linear acceleration cause a metabolic cascade: energy demand rises while blood flow falls', 'DeLee ch. 123, 125'],
        ['One concussion makes another in the same season three times more likely, usually within 10 days', 'DeLee ch. 125'],
        ['Second impact syndrome is rare, mostly young athletes: a second blow before the first has resolved can cause brain swelling and death', 'DeLee ch. 123, 125'],
        ['Repeated concussions are linked with long-term problems (chronic traumatic encephalopathy); how many is too many is unknown', 'DeLee ch. 125']
      ], 'Source: DeLee & Drez ch. 123 and 125.')
    ], more: [
      facts(
        ['An estimated 1.6 to 3.8 million sports concussions a year in the United States, many unreported.', 'DeLee ch. 123.'],
        ['Computed tomography is the choice to exclude haemorrhage and skull fracture; MRI with angiography if carotid dissection or stroke is suspected. Advanced imaging is research.', 'DeLee ch. 125.']
      )
    ] }
  ]
});

/* ------------------------------------------------------------------ concussion RTP */
export const sportsConcussionRtp = pack({
  id: 'sports-concussion-rtp-guide', title: 'Concussion: Recovery, Graduated Return and When to Stop', place: 'sportsOnfield', updated: '2026-12-24',
  summary: 'The six-step graduated return protocol with its 24-hour rule, rest rules that include school, children and adolescents, second impact syndrome, post-concussion syndrome after 4 weeks and when an athlete should retire',
  aliases: ['return to play concussion', 'graduated return to play', 'Zurich protocol', 'concussion rehabilitation', 'post concussion syndrome', 'persistent concussion symptoms', 'second impact syndrome', 'chronic traumatic encephalopathy', 'retire from sport concussion', 'concussion children school', 'cognitive rest', 'stepwise return to sport'],
  badges: ['DeLee & Drez ch. 123, 125'],
  basis: 'DeLee & Drez 4e ch. 123 and ch. 125; Zurich graduated return-to-play protocol (Tables 123-1 and 125-1)',
  tagline: 'Six steps, at least 24 hours each, and only when symptom-free at rest. Any symptom at a step means back one step after 24 hours of rest. Children return to school first.',
  stats: [
    ['6 steps', 'From complete rest to normal play, about 24 hours each', 'info', 'DeLee ch. 123, Table 123-1.'],
    ['1 week', 'At the very least, for the whole graduated programme', 'info', 'DeLee ch. 123: about one week.'],
    ['>4 weeks', 'Symptoms beyond 4 weeks: post-concussion syndrome; refer', 'warn', 'DeLee ch. 123.']
  ],
  look: [
    ['Is the athlete asymptomatic at rest and with exertion, physical and mental?', 'DeLee ch. 125: held out until completely asymptomatic at rest and exertion.'],
    ['Are there warning features: slow recovery, symptoms from milder blows, several earlier concussions, comorbid conditions?', 'DeLee ch. 125.']
  ],
  act: [
    ['Follow the six-step ladder, about 24 hours each. If any symptom recurs, rest 24 hours and drop back one step.', 'DeLee ch. 123, Table 123-1.'],
    ['Include cognitive rest: school, video games and texting count as exertion.', 'DeLee ch. 125.']
  ],
  flags: [
    ['A second blow before recovery can cause second impact syndrome, which is rare and can be fatal.', 'DeLee ch. 123, 125.'],
    ['Symptoms beyond 4 weeks, slower recovery each time or symptoms from milder blows: expert review and consider retirement.', 'DeLee ch. 123, 125.']
  ],
  numbers: ['Natural recovery: usually 2 to 10 days', 'Clinical neuropsychological testing: no significant effect 7 to 10 days after injury in the athletic population at large (one meta-analysis)', 'Stage 2 intensity: under 70% of maximum predicted heart rate'],
  key: [
    ['No definitive medical treatment exists; the only effective therapy is physical and cognitive rest.', 'DeLee ch. 123.'],
    ['Adolescents return to school before sport.', 'DeLee ch. 125: Zurich 2013.'],
    ['Return to play is individual and monitored, with a licensed health professional trained in concussion.', 'DeLee ch. 125: AAN 2013.']
  ],
  glance: [
    cards('Ladder', ['Pill', 'Rest', 'Complete physical and mental rest', 'ok'], ['Activity', 'Light aerobic', 'Walking, swimming, stationary cycle under 70% max heart rate. No resistance', 'ok'], ['Layers', 'Sport-specific', 'Running or skating drills, no head impact', 'warn'], ['Trophy', 'Contact then play', 'Non-contact drills, full-contact practice after medical clearance, then play', 'warn']),
    sequence('Every step', 'Do the activity for about 24 hours', 'No symptoms: go up one step', 'Any symptom: rest 24 hours', 'Restart one step lower', 'Medical clearance before contact'),
    dodont(['Progress only when symptom-free', 'Tell school, coach and family', 'Re-test over days'], ['Skip steps', 'Return to play on the day', 'Ignore school'])
  ],
  mistakes: [
    ['Giving the athlete a date for return', 'Recovery is individual and non-linear.', 'Move step by step on symptoms (DeLee ch. 125).'],
    ['Restricting sport but not screen or study time', 'Cognitive exertion is as important as physical.', 'Rest from both (DeLee ch. 125).'],
    ['Clearing a child for sport before school', 'Zurich 2013 says children return to sport after returning to academics.', 'School first (DeLee ch. 125).']
  ],
  from: 'DeLee & Drez 4e ch. 123 (Petteys, Nair) and ch. 125 (Rossetti, Barth, Broshek, Freeman), Tables 123-1 and 125-1.',
  refs: ['delee-4e-ch123-127'],
  verify: [
    'The protocol is the Zurich 2008 version as printed in a 2015 book. Later consensus statements changed the approach to early rest and the timing of steps. They were not opened, so nothing from them is given. Check the current statement.',
    'No evidence-based timeline is printed for a given athlete; “about 24 hours per step” is the book’s statement.',
    'The book gives no rules for how many concussions end a career; only the factors to weigh.',
    'The licensed SCAT forms and neurocognitive software are not reproduced.'
  ],
  parts: [
    { id: 'ladder', title: 'The graduated return', blocks: [
      quickFig('sp-concussion-grtp-table', 'Graduated return-to-play protocol, from complete rest through light aerobic exercise, sport-specific drills, non-contact drills and full-contact practice to normal play.', D123('123-1', '1481')),
      table('Which one, and when', ['Step', 'What is allowed', 'Goal'], [
        ['1. No activity', 'Complete physical and cognitive rest', 'Recovery'],
        ['2. Light aerobic', 'Walking, swimming or stationary cycle at under 70% maximum predicted heart rate. No resistance training', 'Raise heart rate'],
        ['3. Sport-specific', 'Skating or running drills. No head-impact activities', 'Add movement'],
        ['4. Non-contact drills', 'Complex drills such as passing. Resistance training may begin', 'Exercise, coordination and cognitive load'],
        ['5. Full-contact practice', 'Normal training after medical clearance', 'Restore confidence; coaches assess skills'],
        ['6. Return to play', 'Normal game play', '']
      ], 'Source: DeLee & Drez ch. 123 (Table 123-1) and ch. 125 (Table 125-1), from the Zurich 2008 statement.')
    ], more: [
      facts(
        ['Each stage lasts about 24 hours and the programme takes about a week. If symptoms recur, rest 24 hours and restart at the earlier stage.', 'DeLee ch. 123 and 125.'],
        ['The plan can be tailored to the severity of the injury and the athlete’s history, especially earlier concussions.', 'DeLee ch. 123.']
      ),
      link('/checklists/sports-concussion-sideline', 'Concussion sideline checklist'),
      link('/checklists/sports-rtp-general', 'Return to play: general checklist')
    ] },
    { id: 'long', title: 'When recovery is slow', blocks: [
      table('Problems', ['Problem', 'What the book says', 'Action'], [
        ['Post-concussion syndrome', 'Symptoms beyond 4 weeks (headache, dizziness, nausea, attention and memory problems, mood change). Symptoms alone do not prove it', 'Refer to a head injury specialist or clinical psychologist'],
        ['Second impact syndrome', 'Rare. A second concussion before the first has resolved. Collapse, coma, respiratory failure, death, with brain swelling', 'Prevention: no return until symptom-free'],
        ['Repeated concussions', 'Greater deficits than a single blow. More vulnerable: younger athletes', 'Consider longer rest and expanded assessment'],
        ['Chronic traumatic encephalopathy', 'Long-term executive, mood and motor problems after repeated head trauma, years after the career', 'Part of the retirement conversation'],
        ['When to retire', 'Longer recoveries, symptoms from milder forces, not back to baseline cognitive function, or problems at school or home', 'Decide with the athlete, family and a specialist; no fixed rule']
      ], 'Source: DeLee & Drez ch. 123 and 125.')
    ], more: [
      facts(
        ['Some experts suggested repeating the assessment tool at 2–3, 24, 48 and 72 hours.', 'DeLee ch. 123.'],
        ['Education, prevention (rules such as banning spear tackling, helmets that absorb impact but do not stop rotation) and objective testing are the three areas of intervention.', 'DeLee ch. 125.']
      ),
      link('/topic/sports-concussion-sideline-guide', 'Concussion on the sideline')
    ] }
  ]
});

/* ------------------------------------------------------------------ on-field spine */
export const sportsCspineOnfield = pack({
  id: 'sports-cspine-onfield-guide', title: 'On-Field Cervical Spine Injury: Plan, Move, Clear', place: 'sportsOnfield', updated: '2026-12-24',
  summary: 'The plan before the match, who leads, the four-person log-roll, face mask and helmet rules, airway manoeuvres, the NEXUS rule to clear the spine, imaging choice and return-to-play criteria',
  aliases: ['cervical spine injury on field', 'spine board', 'log roll', 'helmet removal football', 'face mask removal', 'NEXUS criteria', 'cervical spine clearance athlete', 'transient quadriplegia', 'cervical cord neurapraxia', 'Torg ratio', 'jaw thrust', 'neck injury sport', 'spinal immobilisation athlete', 'spinal cord injury sport', 'on field neck injury'],
  badges: ['DeLee & Drez ch. 122, 126'],
  basis: 'DeLee & Drez 4e ch. 122 (Syré, Jaumard, Winkelstein, Welch) and ch. 126 (Even, Eskander, Donaldson)',
  tagline: 'Unconscious or neurology unclear: treat as a neck injury. Immobilise first, airway second via face mask removal, helmet and pads stay on, and move as one unit.',
  stats: [
    ['4 people', 'Log-roll: a leader at the head and three at shoulders, hips and legs', 'info', 'DeLee ch. 126, Fig. 126-2.'],
    ['99.8%', 'NEXUS negative predictive value (5 criteria)', 'info', 'DeLee ch. 126: 818 injuries in 34,000 patients; all but 8 identified.'],
    ['1.33 vs 10.66', 'Quadriplegia per 100,000 college football players after spear tackling was banned vs 1976', 'info', 'DeLee ch. 126.']
  ],
  look: [
    ['Cues of a spine injury: altered consciousness, bilateral neurological symptoms, midline pain or deformity. All unconscious athletes are treated as having a neck injury.', 'DeLee ch. 122 and 126.'],
    ['Conscious athlete: brief history and spine-focused examination. Athletes minimise symptoms to keep playing.', 'DeLee ch. 122.']
  ],
  act: [
    ['The leader holds the head and neck manually while airway, breathing and circulation are assessed. Cut or remove the face mask only; leave helmet and shoulder pads on.', 'DeLee ch. 126: consensus is to leave pads and helmet; remove the face mask if the athlete is not breathing.'],
    ['Log-roll with four people onto a spine board and transfer in full uniform to a hospital able to treat spine trauma.', 'DeLee ch. 126.']
  ],
  flags: [
    ['Do not apply traction. If there is pain, spasm, new neurology or resistance on realigning the neck, stop and splint in the position found.', 'DeLee ch. 122: stop if movement causes pain or neurological symptoms, or if mechanical resistance is met.'],
    ['Bilateral arm symptoms, leg symptoms, neck pain or restricted neck motion after a stinger: not a stinger.', 'DeLee ch. 127.']
  ],
  numbers: ['Cervical neurapraxia (stinger) in up to 50% of collegiate football players across a season', 'Transient quadriplegia: 7 per 10,000 football participants; usually minutes, up to 36–48 hours', 'CT 100% sensitive vs radiographs 36% for clinically significant injury in one trauma study'],
  key: [
    ['Have a plan, a leader and the equipment before the match: spine board, stretcher, collar, helmet removal set and communication.', 'DeLee ch. 122, 126.'],
    ['NEXUS: no midline tenderness, no focal deficit, normal alertness, no intoxication, no painful distracting injury. All five absent: the spine is cleared.', 'DeLee ch. 126.'],
    ['CT, not plain films, is the test when neurology is abnormal. MRI for persistent deficit or ligament or disc concern.', 'DeLee ch. 126.']
  ],
  glance: [
    cards('On the field', ['Siren', 'Leader and plan', 'One person directs; board, collar, tools and phone at the field', 'danger'], ['Shield', 'Hold the head', 'Manual immobilisation first, then ABC', 'danger'], ['Activity', 'Face mask off', 'Cut the loops, remove the whole mask. Helmet and pads stay', 'warn'], ['Layers', 'Log-roll', 'Four people, leader commands, transfer in uniform', 'ok']),
    sequence('Sequence', 'Plan and equipment ready', 'Manual immobilisation, ABC', 'Face mask off if airway needed', 'Four-person log-roll', 'Transfer to a spine-capable hospital with a team member'),
    dodont(['Treat unconscious as neck injury', 'Leave helmet and pads on', 'Take a team member with the athlete'], ['Pull traction', 'Remove the helmet routinely', 'Return a player with new neurology'])
  ],
  mistakes: [
    ['Taking the helmet and shoulder pads off on the field', 'Studies agree to leave them on during transport, to limit neck movement.', 'Remove only the face mask for access (DeLee ch. 126).'],
    ['Using traction to realign the neck', 'Traction should not be applied; movement can worsen injury.', 'Stabilise in the position found (DeLee ch. 122).'],
    ['Calling bilateral arm symptoms a stinger', 'Stingers are unilateral and short-lived.', 'Treat bilateral or leg symptoms as a spinal cord problem (DeLee ch. 127).']
  ],
  from: 'DeLee & Drez 4e ch. 122 (Syré, Jaumard, Winkelstein, Welch), ch. 126 (Even, Eskander, Donaldson) and ch. 127 (Goodwin, Kalantar).',
  refs: ['delee-4e-ch123-127'],
  verify: [
    'The book is 2015 and describes American football equipment. For other sports (hockey, rugby, cycling, motor sport) the helmet rules differ and should follow the sport’s own protocol; the book only says motor sports need extraction equipment and water sports marine rescue equipment.',
    'The pages used give no sequence for airway intervention after face-mask removal beyond jaw thrust or head-tilt jaw lift and an oral or nasal airway in the kit.',
    'No fixed time to clear a cervical spine in a conscious athlete beyond the NEXUS rule is given.',
    'Surgical stabilisation, bracing and long-term sport restrictions for fractures are decided by the spine surgeon with the team physician; the book gives no list.',
    'Tools are named in the book (Trainer’s Angel, power screwdriver); none are recommended here.'
  ],
  parts: [
    { id: 'move', title: 'Plan, hold, roll', blocks: [
      quickFig('sp-cspine-logroll', 'Log-rolling an athlete onto a spine board: A, the leader holds the head and four people are placed (shoulders, hips, lower legs); B, the leader’s crossed-arm technique; C, the three assistants keep body alignment during the roll.', D126('126-2', '1503')),
      fig('sp-cspine-onfield-pos', 'A, an athlete with a suspected cervical spine injury may or may not be unconscious; all unconscious athletes are managed as having a neck injury. B, immediate manual immobilisation of the head and neck: first check for breathing.', D126('126-1', '1503')),
      table('Which one, and when', ['Situation', 'Do', 'Source'], [
        ['Unconscious, altered consciousness, bilateral neurological symptoms, midline pain or deformity', 'Spinal protocol. Manual stabilisation, ABC, face mask removal if airway is needed', 'DeLee ch. 122'],
        ['Not breathing in a helmet', 'Remove the face mask only. Leave the chin strap. Jaw thrust or head-tilt jaw lift if needed', 'DeLee ch. 126'],
        ['Alert, following commands, cardiopulmonary status intact', 'Baseline neurological examination, then transfer in full uniform to a spine hospital', 'DeLee ch. 126'],
        ['Conscious, painless, full range, normal neurology, NEXUS criteria all absent', 'Spine can be cleared with very high confidence; no imaging needed', 'DeLee ch. 126'],
        ['Any NEXUS criterion present or neurology abnormal', 'Imaging: three-view radiographs minimum, CT for any neurological deficit', 'DeLee ch. 126']
      ], 'Source: DeLee & Drez ch. 122 and 126.')
    ], more: [
      facts(
        ['Pre-event kit: screwdriver or power driver, wire cutters, an 18-gauge needle to deflate air-bladder padding, hard cervical collar, spine board, reflex hammer and sensation needle, oral or nasal airway.', 'DeLee ch. 122.'],
        ['A power screwdriver produced less head movement than a manual screwdriver or a cutting tool in the studies cited.', 'DeLee ch. 122.']
      ),
      link('/topic/sports-stinger-guide', 'Stingers and burners')
    ] },
    { id: 'face', title: 'Face mask, airway and helmet', blocks: [
      fig('sp-cspine-facemask', 'The head and helmet must be securely immobilised. A, cut the plastic loops of a cage-type mask on the side away from the face. B, remove the entire mask so that it does not interfere with resuscitation.', D126('126-3', '1504')),
      fig('sp-cspine-airway', 'Left, the jaw-thrust manoeuvre to open the airway in a suspected cervical injury. Right, the head tilt–jaw lift, used if the jaw thrust is inadequate or the athlete wears a helmet.', D126('126-4 and 126-5', '1504'))
    ], more: [
      warn('The consensus in the book is to leave shoulder pads and helmet on during transport. A recent cadaver model found significant movement even with spine board precautions, which is why the helmet stays.')
    ] },
    { id: 'clear', title: 'Clearing and imaging', blocks: [
      fig('sp-cspine-algorithm', 'Algorithm for on-field evaluation of the cervical spine: neck pain and extremity symptoms, unilateral or bilateral, lead to the possible diagnoses (fracture, ligament or disc injury, nerve root or plexus neurapraxia, transient quadriplegia, central disc herniation, congenital anomaly).', D122('122-1', '1473')),
      table('Imaging', ['Test', 'When', 'Source'], [
        ['Plain films (AP, lateral, open-mouth; swimmer’s view for C7–T1)', 'Possibility of injury, NEXUS not met and neurology normal. Flexion-extension if no fracture', 'DeLee ch. 126'],
        ['CT with reconstructions', 'Any neurological deficit, partial or complete paralysis, tender with normal films. 100% sensitive vs 36% for radiographs in one study', 'DeLee ch. 126, 127'],
        ['MRI', 'Persistent neurological deficit, suspected disc herniation or posterior ligament complex injury, spinal cord concern', 'DeLee ch. 126'],
        ['Emergent MRI', 'Quadriplegia or paraplegia with a normal film or CT', 'DeLee ch. 126']
      ], 'Source: DeLee & Drez ch. 126 and 127.')
    ], more: [
      facts(
        ['The NEXUS study included more than 34,000 patients; the criteria cut radiograph use by 12.9%.', 'DeLee ch. 126.'],
        ['Mental status worse than baseline raises the chance of a spinal injury; assume one until proven otherwise.', 'DeLee ch. 122.']
      )
    ] },
    { id: 'return', title: 'Return to play after neck injury', blocks: [
      quickFig('sp-cspine-rtp-neurapraxia', 'Guidelines for return to play after cervical cord neurapraxia: no contraindication, relative contraindication and absolute contraindication, by Torg ratio, MRI findings, instability and number of episodes.', D126('126-2 (Table 126-2)', '1513')),
      fig('sp-cspine-rtp-table', 'Current return-to-play criteria for cervical spine injuries in athletes by number and duration of burners and transient quadriplegia episodes.', D126('126-1 (Table 126-1)', '1513'))
    ], more: [
      facts(
        ['Incidental spinous process, transverse process or avulsion fractures are usually treated with a collar for 4 to 6 weeks or until pain-free motion returns and need no permanent restrictions.', 'DeLee ch. 126.'],
        ['Fractures needing reduction or surgery may preclude return; the surgeon and team physician decide together.', 'DeLee ch. 126.'],
        ['A healed anterior cervical discectomy and fusion should not by itself exclude return to sport.', 'DeLee ch. 126.']
      ),
      warn('Absolute contraindication after cervical cord neurapraxia: MRI cord defect or oedema, ligamentous instability, symptoms over 36 hours, or multiple episodes (Table 126-2).')
    ] }
  ]
});

/* ------------------------------------------------------------------ stingers */
export const sportsStinger = pack({
  id: 'sports-stinger-guide', title: 'Stingers and Burners: Grade, Image, Return', place: 'sportsOnfield', updated: '2026-12-24',
  summary: 'The one-sided burning arm after a tackle: three mechanisms, grade 1 to 3 by nerve injury, mild, moderate and severe grade 1, when to image, when EMG, the Torg ratio and when it is not a stinger',
  aliases: ['stinger', 'burner', 'brachial plexus neurapraxia', 'cervical nerve root neurapraxia', 'burning hands syndrome', 'Torg ratio', 'Erb point', 'brachial plexus injury football', 'stinger return to play', 'stinger EMG', 'cowboy collar', 'recurrent stingers'],
  badges: ['DeLee & Drez ch. 126, 127'],
  basis: 'DeLee & Drez 4e ch. 127 (Goodwin, Kalantar) and ch. 126 (Even, Eskander, Donaldson)',
  tagline: 'A stinger is one arm, burning, with transient weakness. Grade 1 mild can return at once; anything longer needs withdrawal, review and imaging. Neck pain or two sides is a spine injury.',
  stats: [
    ['Up to 50%', 'Of collegiate football players across a season', 'info', 'DeLee ch. 126.'],
    ['49–65%', 'Chance of another stinger after one', 'warn', 'DeLee ch. 126.'],
    ['3 weeks', 'Wait before EMG for baseline in persistent cases', 'info', 'DeLee ch. 126: delay EMG 3 to 4 weeks.']
  ],
  look: [
    ['One arm: burning pain from shoulder into arm and hand, numbness, weakness (deltoid, biceps, C5–C6). Usually lasts seconds to minutes.', 'DeLee ch. 126.'],
    ['Neck pain, bilateral arm symptoms, leg symptoms or restricted neck motion mean something else.', 'DeLee ch. 127.']
  ],
  act: [
    ['Examine on the sideline: motor, sensory and cervical range. Allow return only if all symptoms and findings have resolved.', 'DeLee ch. 127.'],
    ['Longer symptoms: withdraw, re-examine over time, image by grade (algorithm).', 'DeLee ch. 127, Fig. 127-4.']
  ],
  flags: [
    ['Symptoms in both arms, neck pain or tenderness or reduced neck motion: cervical spine injury until proven otherwise.', 'DeLee ch. 127.'],
    ['Weakness lasting over 12 hours (severe neurapraxia) or persisting: image and follow closely.', 'DeLee ch. 127.']
  ],
  numbers: ['Grade 1: most resolve in minutes, up to 6 weeks', 'Grade 2: recovery 12–18 months', 'Torg ratio below 0.8 (some say 0.7): higher stinger risk'],
  key: [
    ['Most stingers are traction, compression or hyperextension of the brachial plexus or root; the injury is usually grade 1 neurapraxia.', 'DeLee ch. 127.'],
    ['Return depends on symptoms resolved, full painless neck motion and full strength.', 'DeLee ch. 127.'],
    ['Recurrent stingers need an aggressive year-round neck and shoulder strengthening programme.', 'DeLee ch. 126, Fig. 126-21.']
  ],
  glance: [
    cards('Grades', ['Activity', 'Grade 1', 'Neurapraxia, EMG normal. Most resolve within minutes', 'ok'], ['Layers', 'Grade 2', 'Axonotmesis. EMG positive waves; recovery 12–18 months', 'warn'], ['AlertTriangle', 'Grade 3', 'Neurotmesis, acute denervation; possible complete loss', 'danger'], ['Search', 'Not a stinger', 'Neck pain, bilateral, leg symptoms', 'danger']),
    sequence('Management', 'Sideline exam: motor, sensory, neck motion', 'Mild: back to play if normal; moderate or severe: withdraw', 'Radiographs at 24 hours; CT, MRI or EMG by grade', 'Serial exams over 2 weeks for grade 2 and 3', 'Strengthen, then return'),
    dodont(['Examine neck and both arms', 'Image if symptoms persist or neck is painful', 'Strengthen neck and shoulder'], ['Return with weakness', 'Order EMG immediately', 'Miss bilateral symptoms'])
  ],
  mistakes: [
    ['Sending an athlete back with residual weakness', 'The athlete should not return until neurological symptoms have resolved.', 'Re-examine; withdraw if any deficit (DeLee ch. 127).'],
    ['Ordering an EMG on day one', 'Early EMG is not informative; it is delayed 3 to 4 weeks.', 'Examine and observe first (DeLee ch. 126).'],
    ['Trusting plain films alone when suspicion is high', 'Radiographs found only 36–47% of fractures that CT found.', 'Use CT when the mechanism or findings suggest fracture (DeLee ch. 127).']
  ],
  from: 'DeLee & Drez 4e ch. 127 (Goodwin, Kalantar) and ch. 126 (Even, Eskander, Donaldson).',
  refs: ['delee-4e-ch123-127'],
  verify: [
    'The book says most stinger management is based on expert opinion and has not been tested in randomised trials, and that how to manage an athlete with an abnormal EMG who is otherwise symptom-free is unresolved.',
    'The Torg ratio threshold differs: 0.8 (Torg, Meyer) and 0.7 (Castro). Both are shown. The ratio predicts recurrence better than a first stinger.',
    'No orthosis dose or brace choice is recommended; the study cited found limited efficacy against traction injury.',
    'The “authors’ preferred” steps in the chapter are the authors’ opinion and are marked so.'
  ],
  parts: [
    { id: 'grade', title: 'Mechanism, grade and what to do', blocks: [
      quickFig('sp-stinger-algorithm', 'Management of stingers by grade: grade 1 mild, moderate or severe; grade 2 and 3 need withdrawal from competition, serial examination over 2 weeks, radiographs and EMG; grade 3 also surgical consultation.', D127('127-4', '1521')),
      table('Which one, and when', ['Grade', 'Nerve injury', 'EMG', 'What to do'], [
        ['1 mild', 'Neurapraxia: symptoms seconds, normal exam', 'Normal', 'Immediate return to play, no imaging'],
        ['1 moderate', 'Neurapraxia: minutes to hours, weak or numb in one muscle group', 'Normal', 'Withdraw. Examine after the game. Radiographs at 24 hours'],
        ['1 severe', 'Neurapraxia: unresolved at 12 hours', 'Normal', 'Withdraw. Radiographs at 24 hours. Consider MRI, CT, EMG'],
        ['2', 'Axonotmesis', 'Positive waves with fibrillation', 'Withdraw. Serial exams over 2 weeks. Radiographs. EMG if symptoms over 2 weeks. MRI if root injury is a concern. Recovery 12–18 months'],
        ['3', 'Neurotmesis', 'Acute denervation', 'Withdraw. Serial exams, radiographs, EMG. Surgical consultation for possible repair']
      ], 'Source: DeLee & Drez ch. 127 (Table 127-2, Fig. 127-4).')
    ], more: [
      facts(
        ['Allow return once neck motion is full and painless, with no motor or sensory deficit; long-lasting symptoms are not grade 1.', 'DeLee ch. 127.'],
        ['EMG helps in persistent neurapraxia: delay 3–4 weeks; no motor units points to a preganglionic injury with a poor prognosis.', 'DeLee ch. 126, 127.']
      ),
      link('/topic/sports-cspine-onfield-guide', 'On-field cervical spine injury')
    ] },
    { id: 'mech', title: 'Mechanism, Torg ratio and risk', blocks: [
      fig('sp-stinger-mechanisms', 'Mechanisms of stingers: A, traction to the brachial plexus from shoulder depression and lateral neck flexion to the other side; B, a direct blow to Erb’s point; C, compression of the cervical roots or plexus from ipsilateral lateral flexion and hyperextension.', D127('127-3', '1519')),
      fig('sp-torg-ratio', 'The Torg ratio on a lateral cervical radiograph: canal diameter (a) divided by the vertebral body diameter (b).', D127('127-2', '1517'))
    ], more: [
      facts(
        ['In young athletes the most common mechanism is compression at Erb’s point. In one prospective study of 266 collegiate players, 85% of stingers were compression type and 15% traction; no hyperextension cases were reported.', 'DeLee ch. 127.'],
        ['A Torg ratio below 0.8 carried about three times the stinger risk in one study. Another found it did not predict a first stinger but a ratio below 0.7 was linked to recurrence.', 'DeLee ch. 127.']
      ),
      warn('Burning hands syndrome (burning and weakness of both hands) and transient quadriplegia are different: they point to the cord, not the plexus.')
    ] }
  ]
});

/* ------------------------------------------------------------------ heat illness */
export const sportsHeat = pack({
  id: 'sports-heat-illness-guide', title: 'Exertional Heat Illness: Exhaustion, Heat Stroke, Hyponatraemia', place: 'sportsOnfield', updated: '2026-12-24',
  summary: 'Tell heat exhaustion from heat stroke from low sodium on the field, what to do first (cool, do not wait for a temperature), rhabdomyolysis, and the return-to-play criteria the book lists',
  aliases: ['heat stroke', 'exertional heat stroke', 'heat exhaustion', 'hyponatremia athlete', 'exercise associated hyponatraemia', 'rhabdomyolysis exertional', 'cold water immersion', 'rectal temperature', 'heat cramps', 'heat syncope', 'marathon collapse', 'football heat illness', 'return to play after heat stroke', 'sickle cell trait collapse'],
  badges: ['DeLee & Drez ch. 25'],
  basis: 'DeLee & Drez 4e ch. 25, Environmental illness (Grove, Gómez), Boxes 25-1 and 25-2',
  tagline: 'Hot skin, confusion and collapse is heat stroke until proven otherwise: cool the whole body in cold water at once, before measuring a temperature, and call for help.',
  stats: [
    ['Over 40 °C', 'Rectal temperature typical in exertional heat stroke (104 °F)', 'danger', 'DeLee ch. 25.'],
    ['38.6 °C', 'Stop cooling at this rectal temperature to avoid overcooling (101.4 °F)', 'info', 'DeLee ch. 25.'],
    ['1 week to 1 month', 'No exercise after uncomplicated heat stroke (1 week) or complicated (1 month)', 'info', 'DeLee ch. 25, Box 25-2.']
  ],
  look: [
    ['Hot skin, mental status change (confusion, lethargy, obtundation), fast pulse, hyperthermia in a hard-working athlete.', 'DeLee ch. 25: exertional heat stroke.'],
    ['Heat exhaustion: fatigue, dizziness, cramps, headache, nausea, pallor, mild confusion but fluid-responsive.', 'DeLee ch. 25.']
  ],
  act: [
    ['Suspected heat stroke: remove clothing and equipment, immerse the whole body in cold water, start CPR if needed and call emergency services. Do not delay cooling to take a temperature.', 'DeLee ch. 25.'],
    ['Heat exhaustion: rest in a cool place, oral fluids. IV 5% dextrose in saline only if vomiting or orthostatic.', 'DeLee ch. 25.']
  ],
  flags: [
    ['Not improving with water: think hyponatraemia. Obtunded, encephalopathic or seizing: IV hypertonic saline (3%) and emergency services.', 'DeLee ch. 25.'],
    ['Severe muscle pain, weakness and dark urine after heavy exertion: rhabdomyolysis; CPK often above 20,000 IU/L.', 'DeLee ch. 25.']
  ],
  numbers: ['Heat exhaustion: 10% or more of body weight lost as sweat', 'Rehydration: 1.5 L per kg of body weight lost', 'Heat stroke is 1.8% of exertional heat illness cases; heat exhaustion 72.7%'],
  key: [
    ['The outcome in heat stroke depends on early recognition and minimal delay to cooling.', 'DeLee ch. 25.'],
    ['Rectal temperature is the most reliable core measure; do not delay cooling for it.', 'DeLee ch. 25.'],
    ['Avoid overhydration with plain water in long events; it can cause hyponatraemia.', 'DeLee ch. 25.']
  ],
  glance: [
    cards('Which is it', ['Pill', 'Exhaustion', 'Dehydrated, may be sweaty, fluid-responsive; rest and rehydrate', 'warn'], ['Siren', 'Heat stroke', 'Hot, confused, over 40 °C: cool at once, call emergency services', 'danger'], ['AlertTriangle', 'Hyponatraemia', 'Not improving with water; sodium under 135; do not give more plain water', 'danger'], ['Activity', 'Rhabdomyolysis', 'Severe muscle pain, high CPK, kidney risk', 'warn']),
    sequence('Suspected heat stroke', 'Remove equipment and clothing', 'Whole-body cold-water immersion', 'CPR and emergency services as needed', 'Rectal temperature while cooling', 'Stop at 38.6 °C'),
    dodont(['Cool first, measure second', 'Use cold water immersion', 'Monitor rectal temperature'], ['Wait for a thermometer', 'Give more plain water to a confused athlete', 'Use IV cooling devices over water'])
  ],
  mistakes: [
    ['Waiting for a temperature before cooling', 'Delay raises the risk of encephalopathy and death.', 'Start cooling and measure rectally during it (DeLee ch. 25).'],
    ['Treating a collapsed, confused athlete with more plain water', 'It may be hyponatraemia; fluids make it worse if sodium is low.', 'Oral rehydration with sodium for mild; hypertonic saline for severe (DeLee ch. 25).'],
    ['Clearing return the next day', 'The criteria need 1 to 4 weeks and normal tests.', 'Use the criteria in the figures (DeLee ch. 25).']
  ],
  from: 'DeLee & Drez 4e ch. 25 (Grove, Gómez), Boxes 25-1 and 25-2; the book cites Armstrong 2007 and O’Connor 2010 for heat stroke return to play.',
  refs: ['delee-4e-ch25'],
  verify: [
    'The book says no evidence-based guideline exists for return to play after heat exhaustion; the criteria in Box 25-1 are the authors’ recommendations.',
    'For heat stroke the book notes no validated test of exercise tolerance in the heat exists to guide return.',
    'No fluid volumes for IV use are printed except 5% dextrose in normal saline, 3% hypertonic saline and the 1.5 L per kg rule; none are repeated here as an order.',
    'Exertional sickling collapse and sickle cell trait are in the same chapter but not covered here.'
  ],
  parts: [
    { id: 'which', title: 'Which illness, and what to do', blocks: [
      quickFig('sp-heat-box-stroke', 'Return-to-play criteria after heat stroke: normal mental status, normal laboratory tests and echocardiogram, 1 month rest if complicated or 1 week if uncomplicated, then gradual exercise in a cool environment.', D25('Box 25-2', '278')),
      table('Which one, and when', ['Illness', 'Signs', 'Treat'], [
        ['Heat exhaustion', 'Fatigue, weakness, dizziness, cramps, headache, nausea, pallor, mild confusion', 'Rest in the cool. Oral rehydration (1.5 L per kg lost). IV only if vomiting or orthostatic'],
        ['Hyponatraemic dehydration', 'Heat exhaustion that does not improve with water; sodium under 135 mEq/L; can progress to collapse, coma and seizures', 'Emergency. Oral fluid with sodium if mild. Withhold plain fluids. 3% saline if obtunded or seizing'],
        ['Exertional heat stroke', 'Hot skin, confusion or lethargy, fast pulse, rectal temperature over 40 °C', 'Cold-water immersion of the whole body. Remove clothing and equipment. CPR and emergency services'],
        ['Exertional rhabdomyolysis', 'Severe diffuse muscle pain, weakness, swelling, dark urine; CPK often above 20,000 IU/L', 'Hospital: correct acidosis, hydrate carefully, watch kidneys. Outpatient only if CPK under 15,000, normal kidneys, no sickle trait']
      ], 'Source: DeLee & Drez ch. 25.')
    ], more: [
      facts(
        ['Other cooling: pouring cold water continuously, ice bags on scalp, neck, axillae, groin and popliteal fossae, ice massage. Invasive methods are no better than cold water immersion.', 'DeLee ch. 25.'],
        ['Risk reduction: acclimatise (12 days in college athletes), change practice in extreme heat, shed equipment, easy access to water, urine colour check.', 'DeLee ch. 25.']
      ),
      link('/topic/sports-nsaid-medicines-guide', 'NSAIDs and medicines in athletes')
    ] },
    { id: 'rtp', title: 'Return to play', blocks: [
      fig('sp-heat-box-exhaustion', 'Return-to-play criteria after heat exhaustion: at least 24 to 48 hours rest, no symptoms, normal tolerance of food and fluids, normal electrolytes if disturbed, normal-looking urine.', D25('Box 25-1', '277'))
    ], more: [
      facts(
        ['After heat stroke: follow-up 7 days after discharge; return when clinically normal after 2 to 4 weeks of monitored, progressive training.', 'DeLee ch. 25.'],
        ['After exertional rhabdomyolysis, return needs no soreness, normal strength, CPK under five times normal and normal urine and kidney tests; severe cases rest 2 to 4 weeks after discharge.', 'DeLee ch. 25, Box 25-3.']
      ),
      warn('Neurological damage from heat stroke may be present; heart, liver and kidney function are checked before return.')
    ] }
  ]
});
