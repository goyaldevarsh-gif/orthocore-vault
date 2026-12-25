import { AANA_KNEE_FIG, AANA_SHOULDER_FIG } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, p, pack, pearl, quickFig, sequence, table, warn } from './kit';

const KNEE = (fg: string, page: string) => AANA_KNEE_FIG(1, 'Goradia VK', fg, page);

export const scopyPositioning = pack({
  id: 'scopy-positioning-guide', title: 'Positioning, Tourniquet and Anaesthesia for Arthroscopy', place: 'scopyBasics', updated: '2026-12-23',
  summary: 'Leg holder or lateral post for the knee, beach chair or lateral for the shoulder, what to pad, and which anaesthetic fits which job',
  aliases: ['positioning', 'leg holder', 'lateral post', 'beach chair', 'lateral decubitus', 'traction', 'tourniquet arthroscopy', 'knee arthroscopy anaesthesia', 'interscalene block', 'local anaesthesia knee arthroscopy', 'controlled hypotension shoulder', 'cerebral hypoperfusion', 'arm holder', 'time-out wrong side', 'peroneal nerve padding', 'axillary roll', 'figure 4 position', 'shoulder arthroscopy position'],
  badges: ['AANA Knee ch. 1', 'Atlas ch. 1', 'AANA Shoulder', 'McDermott 2023', 'Higgins 2017'],
  basis: 'AANA The Knee ch. 1 and 6 · Atlas of Knee Arthroscopy ch. 1 · AANA The Shoulder ch. 17, 19, 24 · McDermott et al, Clin Shoulder Elb 2023 · Higgins et al, Arthrosc Tech 2017 (open access)',
  tagline: 'Check the side, set the position so every compartment can be reached, pad every nerve, and keep the blood pressure safe in a sitting shoulder.',
  stats: [
    ['300 mmHg', 'Usual thigh tourniquet pressure in the AANA author’s knee routine', 'op', 'AANA Knee ch. 1: 250 mmHg for children or very small legs, and 350 mmHg for obese patients or those with high blood pressure.'],
    ['< 2 h', 'Tourniquet time and under 350 mmHg lower the risk of nerve injury', 'warn', 'AANA Knee ch. 1, citing Rodeo et al 1993.'],
    ['> 90 mmHg', 'Systolic pressure to stay above in a beach chair shoulder case, and within 20% of baseline', 'warn', 'McDermott 2023: this is what is typically recommended to lower cerebral hypoperfusion. The paper says there is controversy about the exact parameters.'],
    ['60°', 'Back of the bed for the beach chair position', 'info', 'Higgins 2017: raise slowly to about 60°, with the buttocks at the break of the bed so the lumbar spine sits well. McDermott 2023 says slow raising lowers the chance of low blood pressure.']
  ],
  look: [
    ['Before sedation: the surgeon sees the patient, confirms the side and initials the limb.', 'AANA Knee ch. 1: a time-out is done before positioning and again after draping.'],
    'Can you get the X-ray images and move the leg to the positions you will need, before you scrub?'
  ],
  act: [
    ['Do a time-out before positioning and another after draping. The surgeon’s initials must be visible on the right limb.', 'AANA Knee ch. 1: a missing time-out can lead to wrong-site surgery.'],
    ['Plan for the bigger operation too. If it might become an ACL or a repair, set up so that you do not need a new prep.', 'AANA Knee ch. 1: a tourniquet or leg holder placed too low can limit the sterile field and need a re-prep.'],
    ['Pad the other leg and put the hip in flexion if it is held in a holder. Pad the peroneal nerve.', 'AANA Knee ch. 1: a holder on the other leg raises the risk of peroneal compression, and an extended hip can stretch the femoral nerve.']
  ],
  flags: [
    ['Blood pressure dropping as the back of the bed is raised.', 'Higgins 2017: raise slowly. McDermott 2023: most beach chair complications occur at the first positioning.'],
    ['Traction on the arm in the lateral position without checking the weight.', 'McDermott 2023: the weight should be carefully chosen to avoid a nerve injury.'],
    ['A fixed holder with a hard valgus stress.', 'AANA Knee ch. 1: this can rupture the MCL.']
  ],
  numbers: ['Beach chair: back 60°, hips 45 to 60°, knees about 30°.', 'Pump starting pressure in a shoulder: 40 mmHg (Higgins).', 'Arm balanced suspension 10 lb (one author, panlabral repair).'],
  key: [
    ['Knee: pick the leg holder or lateral post by the plan. Each has a cost.', 'AANA Knee ch. 1: the post is faster and allows free movement, but the leg slides over it with valgus stress. The fixed holder risks MCL injury and limits flexion.'],
    ['Shoulder: beach chair for most cuff and subacromial work, lateral for instability, or by your habit and the case.', 'McDermott 2023: authors use lateral for instability and beach chair for cuff, biceps and subacromial work, and say the choice depends on surgeon and surgery.'],
    ['The knee tourniquet is a choice, not a rule.', 'AANA Knee ch. 1: use it judiciously based on the operation, the patient and bleeding. Two randomised trials are cited: one found routine knee arthroscopy can be done adequately without one, the other a slight, not proven, trend to less early pain and better strength at 2 weeks. Atlas ch. 1 says a bloodless field gives the best view but that a discriminating approach is needed.']
  ],
  glance: [
    cards('Knee holders', ['Anchor', 'Lateral post', 'Fast, free leg, can flex fully', 'op'], ['Lock', 'Fixed leg holder', 'Steady valgus, limited flexion, MCL risk', 'info'], ['AlertTriangle', 'Other leg', 'Pad peroneal nerve. Keep hip flexed.', 'warn'], ['Clock', 'Tourniquet', 'Under 2 h, under 350 mmHg', 'warn']),
    sequence('Before draping a knee', 'Surgeon sees patient and initials the knee', 'Time-out 1', 'Check the exam under anaesthesia', 'Position leg and pad the other leg', 'Tourniquet if planned', 'Drape, time-out 2'),
    dodont(['Raise the shoulder chair slowly', 'Keep the head neutral in the beach chair', 'Pad nerves, in both legs and both arms'], ['Use a holder on the non-operated leg without padding', 'Apply a big traction weight without checking', 'Reinflate a tourniquet after a long deflation'])
  ],
  mistakes: [
    ['Skipping the time-out or the initials', 'Wrong-site surgery.', 'Do a time-out before positioning and after draping. The initials must show on the right limb.'],
    ['Setting up for a simple scope when the case may grow', 'You may need to re-prep and re-drape if you need a back portal, a superior portal, or an open procedure.', 'Place the tourniquet and holder so the sterile field is large enough, and plan for conversion.'],
    ['Raising a beach chair quickly or ignoring blood pressure', 'Brain blood flow can fall, with serious harm.', 'Raise slowly. Keep systolic above 90 mmHg and within 20% of baseline. Measure the pressure at heart level.']
  ],
  from: 'AANA The Knee ch. 1 and 6; Atlas ch. 1; AANA The Shoulder ch. 17, 19 and 24; McDermott 2023; Higgins 2017.',
  refs: ['aana-knee-ch1', 'atlas-knee-ch1', 'aana-knee-book', 'aana-shoulder-book', 'mcdermott-2023', 'higgins-2017'],
  verify: [
    'Local anaesthetic volumes and strengths in this page are what the named authors use. They are not guideline doses. Your anaesthetist decides the plan.',
    'Beach chair blood pressure limits come from one review (McDermott 2023). The review says the parameters are still debated, and that blood pressure should be taken at heart level because a calf cuff can read very differently.',
    'We did not find in our sources a figure for the risk of VTE after knee arthroscopy. AANA Knee ch. 1 asks that VTE risk be identified and addressed. The arthroplasty VTE page is for arthroplasty, not scopy.',
    'Which position is better for the shoulder is debated. We show the advantages and costs from our sources and do not pick for you.'
  ],
  parts: [
    { id: 'knee-pos', title: 'Knee: leg holder or lateral post', refs: ['aana-knee-ch1', 'atlas-knee-ch1'], blocks: [
      p('The patient lies on the back, on a table whose foot can be lowered. A leg holder or a lateral post gives you the valgus stress you need to open the medial compartment. Choose by the plan and your habit.'),
      quickFig('scopy-leg-holders', 'Leg holders and a lateral post: (A) both legs, (B) one leg with the tourniquet inside the holder, (C) one leg with the tourniquet outside, (D) lateral post.', KNEE('1-10', '12')),
      table('Lateral post compared with leg holder', ['', 'Lateral post', 'Leg holder'], [
        ['Good', 'Fast set-up. The leg moves freely. Full flexion and figure-4 are easy. Makes conversion to ACL or cartilage work simpler.', 'A steady hold for valgus stress'],
        ['Cost', 'The leg slides over the post when you push into valgus. An assistant must press down on the thigh.', 'MCL can rupture with too much valgus. The lowered table and fixed holder limit flexion. Cannot abduct the leg for the posteromedial portal unless an assistant helps, or the holder is loosened or removed under the drapes.'],
        ['Used by the AANA author for', 'ACL reconstruction, patellar realignment, cartilage transfer that needs great flexion', 'Most other arthroscopy']
      ], 'AANA Knee ch. 1. The Atlas describes the same two choices as straight-leg with a side post, and a leg held at 90° flexion in a leg holder.'),
      fig('scopy-lateral-post-valgus', 'Valgus stress against a lateral post: an assistant presses down on the thigh so the leg does not slip over the post.', KNEE('1-12', '13')),
      facts(
        ['The hip should be flexed about 30° with the leg holder, so the knee is free.', 'AANA Knee ch. 6, Figure 6-4.'],
        ['A large pad under the other thigh keeps its hip flexed and the nerve safe.', 'AANA Knee ch. 1: a holder on the other leg raises the risk of peroneal compression and, with the hip extended, femoral nerve stretch.'],
        ['Add foam over the peroneal nerve in thin patients.', 'AANA Knee ch. 1.'],
        ['A small sandbag or hip bump helps if the leg turns out into external rotation.', 'AANA Knee ch. 1: useful in larger patients.']
      )
    ], more: [
      fig('scopy-well-leg-pad', 'The black pad beneath the right non-operated leg protects it.', KNEE('1-11', '13')),
      p('Rare problems with a leg holder include femur fracture (AANA Knee ch. 1). The Atlas requires a position that lets all compartments be reached and conversion to open surgery without a new set-up.')
    ] },
    { id: 'tourniquet', title: 'Knee: tourniquet', refs: ['aana-knee-ch1', 'atlas-knee-ch1'], blocks: [
      p('Use a tourniquet as a decision for each patient. One randomised trial found routine knee arthroscopy can be done adequately without one. A second found no tourniquet complications and a slight trend to less early pain and better strength without one (both cited in AANA Knee ch. 1).'),
      facts(
        ['A bloodless field gives the best view. Without a tourniquet bleeding can obscure vision, but not in every case.', 'Atlas ch. 1: a discriminating approach is needed.'],
        ['Decide by the planned operation, the patient’s risk factors and bleeding during surgery.', 'AANA Knee ch. 1.'],
        ['Wide and curved cuffs lower the risk of muscle and nerve injury.', 'AANA Knee ch. 1.'],
        ['Keep tourniquet time under 2 hours and pressure under 350 mmHg.', 'AANA Knee ch. 1, citing Rodeo 1993: this lowers the risk of nerve injury.'],
        ['Do not reinflate after deflation for reperfusion.', 'AANA Knee ch. 1: several authors showed that reinflation should be avoided.'],
        ['Place it on the upper thigh, over soft padding, about a handbreadth above the patella (AANA author). Higher if the thigh is short and thick.', 'AANA Knee ch. 1 and Atlas ch. 1: Atlas says to put it on the proximal third of the thigh, and more proximal in short thick thighs or if an ACL reconstruction is planned.']
      ),
      table('Pressure the AANA author uses', ['Patient', 'Tourniquet pressure'], [
        ['Most patients', '300 mmHg'],
        ['Children or very small legs', '250 mmHg'],
        ['Obese or raised blood pressure', '350 mmHg']
      ], 'AANA Knee ch. 1 (author’s practice, not a guideline).')
    ] },
    { id: 'knee-an', title: 'Knee: anaesthesia', refs: ['atlas-knee-ch1', 'aana-knee-book'], blocks: [
      table('Anaesthetic choices for knee arthroscopy', ['Choice', 'Good', 'Watch for', 'Source'], [
        ['General', 'Best muscle relaxation for tight joints. Easy to control. Quick recovery with ultra-short-acting drugs.', '', 'Atlas ch. 1'],
        ['Spinal or epidural', 'Predictable onset', 'Circulatory effects, spinal headache, bladder problems', 'Atlas ch. 1'],
        ['Local', 'Prevents minor portal bleeding and numbs the lining. Little portal pain afterwards.', 'No muscle relaxation. Hard to see the back of the medial meniscus or work in a tight joint. Recommended only for selected cases. A standby anaesthetist is needed.', 'Atlas ch. 1'],
        ['In practice for meniscectomy', 'Spinal or general are generally preferred', '', 'AANA Knee ch. 6']
      ], 'Atlas ch. 1 and AANA Knee ch. 6.'),
      facts(
        ['Local infiltration of the portal sites (author’s practice): 0.25% bupivacaine with epinephrine 1:200,000. The Atlas gives about 5 mL of the same mixture.', 'AANA Knee ch. 6 and Atlas ch. 1. Quoted as authors’ practice, not as a dose guide.'],
        ['One author distends the joint first with 50 mL of 1% lidocaine with epinephrine 1:100,000, before prepping, to do arthroscopy without a tourniquet.', 'AANA Knee ch. 6.'],
        ['At the end, one author injects 30 mL of 0.5% bupivacaine into the joint for pain control.', 'AANA Knee ch. 1: author’s practice.']
      ),
      link('/topic/anaesthesia-eras-guide', 'Anaesthesia and fast-track care (arthroplasty)', 'For the wider peri-operative plan')
    ] },
    { id: 'shoulder-pos', title: 'Shoulder: beach chair or lateral', refs: ['mcdermott-2023', 'higgins-2017', 'aana-shoulder-book'], blocks: [
      p('Both positions are used for nearly all shoulder arthroscopy. The literature does not name one winner for every operation. McDermott’s authors use lateral for instability and beach chair for rotator cuff, biceps and subacromial work.'),
      quickFig('scopy-beach-chair-setup', 'Beach chair set-up with the arm free draped. No traction is used.', AANA_SHOULDER_FIG(17, 'Gupta A, LaFosse L', '17-5', '204')),
      table('Beach chair compared with lateral decubitus', ['', 'Beach chair', 'Lateral decubitus'], [
        ['Good', 'Upright and familiar anatomy. Easy airway access. Easy to move the arm. Easy to convert to open surgery. Fewer traction nerve injuries than lateral.', 'Better access to the inferior glenoid. Traction opens the joint. Lower risk of cerebral hypoperfusion. Bubbles float out of the view. Arm at the side.'],
        ['Cost', 'Cerebral hypoperfusion and its harms, usually seen during first positioning. Hypotensive bradycardic events. Harder low-anterior portal and access to the inferior glenoid.', 'Traction injury of the nerves or brachial plexus. Portal-related neurovascular injury. May need a tube. Re-prep to convert to open. Reach round the patient for the anterior portal. Fluid extravasation reported more often. Interscalene block is poorly tolerated.'],
        ['Anaesthesia', 'General, or interscalene block with sedation', 'Usually general']
      ], 'McDermott 2023, Higgins 2017. Some of the statements are the authors’ opinion and the paper cites studies we did not open.'),
      warn('Cerebral hypoperfusion is the main danger of the beach chair. Keep the head neutral, raise slowly, watch the blood pressure at heart level, and discuss pressure goals with the anaesthetist (McDermott 2023; Higgins 2017).')
    ], more: [
      how(
        ['Position on the table', 'Lie supine so that when the back is raised the buttocks sit at the break of the bed, with no gap.', 'Higgins 2017: this keeps the lumbar spine in a good position and stops the patient from sliding.'],
        ['Raise the back to about 60°', 'Raise slowly. Put the medial border of the scapula at the edge of the bed. Folded towels medial to the scapula can help.', 'Higgins 2017; McDermott 2023: slow raising reduces hypotension.'],
        ['Legs and the other arm', 'Large pad or pillows under the legs, hips 45 to 60° and knees about 30°. Pad the knees and the other elbow, and keep that elbow at 90° or less.', 'Higgins 2017; McDermott 2023: the aim is to protect the sciatic, peroneal and ulnar nerves.'],
        ['Head and neck', 'Neutral. Use a headrest or a foam pad and tape. Protect the eyes and ears. Know how the head-holder works.', 'Higgins 2017: neutral head protects blood flow in the vertebral artery.'],
        ['Arm holder and strap', 'Put the arm in a holder. Be careful with traction. Add a safety belt and tape at the thigh and torso.', 'Higgins 2017.'],
        ['Rotate the table 60° to 90°', 'To give the team room and still allow the anaesthetist access.', 'Higgins 2017.']
      ),
      fig('scopy-arm-holder-lateral', 'A pneumatic arm holder in the lateral position, giving traction downward and sideways.', AANA_SHOULDER_FIG(24, 'Warner JJP et al', '24-1', '287')),
      facts(
        ['In the lateral position: pad all bony prominences, put an axillary roll under the chest, keep the lateral knee free of pressure.', 'AANA Shoulder ch. 24: the brachial plexus and the common peroneal nerve are at risk.'],
        ['One author suspends the arm in about 10 lb of balanced traction, in 15° of forward flexion and 50° of abduction, for panlabral repair.', 'AANA Shoulder ch. 24: author’s practice. McDermott 2023 says the weight must be chosen with care to avoid a traction injury.'],
        ['Do the examination under anaesthesia before the prep.', 'Higgins 2017 and AANA Shoulder ch. 24.']
      )
    ] },
    { id: 'shoulder-bp', title: 'Shoulder: blood pressure and anaesthesia', refs: ['mcdermott-2023', 'higgins-2017'], blocks: [
      ifthen('Beach chair and blood pressure', [
        ['You are going to raise the back of the bed', 'Raise slowly. Check the pressure often during the first positioning.', 'McDermott 2023: cerebral complications are most often seen at the first positioning.'],
        ['You want a clear field with a lower pressure', 'Keep systolic above 90 mmHg and the fall in systolic and mean pressure within 20% of baseline.', 'McDermott 2023: this is typically recommended for the beach chair. The paper says there is controversy over the exact parameters.'],
        ['Where do you read the pressure?', 'At heart level. A calf cuff can give a much higher reading and make you lower the pressure too far.', 'McDermott 2023, citing Papadonikolakis.'],
        ['Slow pulse and low pressure under interscalene block', 'Hypotensive bradycardic events occur in about 13 to 28% of cases in one review. Most are brief. Treatment is an alpha-agonist or ephedrine.', 'McDermott 2023, citing a review by Song and Roh. Prevention remains a challenge.']
      ]),
      facts(
        ['Interscalene block works well for shoulder surgery and cuts opioid use. It is poorly tolerated in the lateral position.', 'McDermott 2023.'],
        ['Start the pump at 40 mmHg in the shoulder, with epinephrine in the fluid (1 mL of 1:1000 in a 5 L bag, in one author group).', 'Higgins 2017: one group’s practice. See the fluid page for the pump and for other authors.'],
        ['Beach chair can be done under general anaesthesia, or under an interscalene block with sedation.', 'Higgins 2017: this group prefers one of these two.']
      ),
      pearl('Some surgeons use cerebral oxygen monitoring in the beach chair. It is a practice in one chapter, not a rule (AANA Shoulder ch. 17).'),
      link('/topic/scopy-fluid-guide', 'Fluid, pump and swelling'),
      link('/topic/hypotensive-anaesthesia-guide', 'Hypotensive anaesthesia (arthroplasty page)', 'Different limits apply there: read this page first for the shoulder')
    ] },
    { id: 'which', title: 'Which one, and when', blocks: [
      ifthen('Which one, and when', [
        ['Knee: ACL, patellar realignment, cartilage work needing great flexion', 'Lateral post', 'The AANA author uses it for these. Needs an assistant to press the thigh in valgus.'],
        ['Knee: most other arthroscopy', 'Leg holder', 'Steady valgus hold, but limits flexion and can strain the MCL.'],
        ['Knee: tourniquet', 'Decide per patient', 'Two randomised trials did not need one for routine arthroscopy; no source decides for every case.'],
        ['Knee: anaesthetic for meniscectomy', 'Spinal or general', 'Local only for selected cases; it gives no muscle relaxation.'],
        ['Shoulder: instability', 'Lateral decubitus', 'McDermott’s authors’ choice.'],
        ['Shoulder: cuff, biceps, subacromial work', 'Beach chair', 'Also McDermott’s authors’ choice. The literature does not name one winner for every operation.']
      ], 'AANA Knee ch. 1 and 6; Atlas ch. 1; McDermott 2023; Higgins 2017. Author practice, not a guideline.')
    ] }
  ]
});
