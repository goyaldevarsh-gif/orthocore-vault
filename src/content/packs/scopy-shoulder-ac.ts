import { cards, dodont, facts, fig, how, ifthen, link, p, pack, pearl, quickFig, remember, sequence, table, warn } from './kit';
import { AANA_SHOULDER_FIG as AA, RANDELLI_FIG } from '../courtesy';

const R50 = (f: string, pg: string) => RANDELLI_FIG(50, 'Kraus N, Scheibel M', f, pg);
const A7 = (f: string, pg: string) => AA(7, 'Bottoni CR, Krul KP', f, pg);
const A8 = (f: string, pg: string, savoie = false) => AA(8, 'Rush LN, O’Brien MJ, Savoie FH III', f, pg) + (savoie ? ' Reprinted in the book with permission from Felix H. Savoie III, MD.' : '');

/* ------------------------------------------------------------------ S29 */
export const scopyAcJoint = pack({
  id: 'scopy-ac-joint-guide', title: 'AC Joint: Repair and Reconstruction', place: 'scopyShoulderAc', updated: '2027-01-02',
  summary: 'Rockwood types, who needs surgery, acute arthroscopic repair within 2 weeks, graft reconstruction after that, distal clavicle excision for painful arthritis, rehab and complications',
  aliases: ['AC joint', 'acromioclavicular', 'acromioclavicular dislocation', 'AC separation', 'shoulder separation', 'Rockwood classification', 'coracoclavicular ligament', 'CC ligament reconstruction', 'ACCR', 'suture button', 'hook plate', 'Weaver-Dunn', 'distal clavicle excision', 'DCE', 'Mumford procedure', 'distal clavicle resection', 'AC arthritis surgery', 'AC joint osteoarthritis', 'direct arthroscopic clavicle resection', 'Zanca view', 'shrug test', 'high riding clavicle'],
  badges: ['AANA Shoulder ch. 7 and 8', 'Randelli ch. 50'],
  basis: 'AANA The Shoulder ch. 7 (Bottoni, Krul: acute AC joint repair) and ch. 8 (Rush, O’Brien, Savoie: reconstruction with allograft or autograft)',
  tagline: 'Types I and II heal in a sling or brace. Types IV to VI need surgery. Type III is a judgement call, and most do well without an operation.',
  stats: [
    ['≤ 2 weeks', 'Best time for an arthroscopic repair of a type V injury', 'op', 'AANA ch. 7. After 10 to 14 days add a graft (ch. 8).'],
    ['1.1–1.3 cm', 'Normal gap between coracoid and clavicle', 'info', 'AANA ch. 7. Zanca view in ch. 8 quotes 13 to 15 mm.'],
    ['6 weeks', 'Sling after repair. No pushing up from a chair', 'warn', 'AANA ch. 7.']
  ],
  look: [
    ['Drooping shoulder, tenting of the skin, pain on cross-body reach', 'AANA ch. 7 and 8.'],
    ['Shrug test: in type III the joint reduces, in type V it does not', 'AANA ch. 7.']
  ],
  act: [
    ['X-rays: front, scapular Y and axillary. Compare the coracoid gap with the other side', 'AANA ch. 7 and 8.'],
    ['Types I and II, and most type III: sling or brace, then therapy', 'AANA ch. 8.'],
    ['Type V in the first 2 weeks: arthroscopic repair. Later: graft reconstruction', 'AANA ch. 7 and 8.']
  ],
  flags: [
    ['Coracoid fracture or an earlier Latarjet', 'AANA ch. 7: a contraindication. Do a CT if in doubt.'],
    ['Posterior displacement (type IV)', 'AANA ch. 8: only the axillary view shows it.'],
    ['Pin off the centre of the coracoid base', 'AANA ch. 7: the coracoid can fracture and the repair is lost.']
  ],
  numbers: ['Type II: gap up 25% or less. Type III: 25 to 100%. Type V: over 100% or over 2 cm (AANA ch. 7).', 'Loss of reduction after reconstruction: 30 to 89%, mostly without symptoms (AANA ch. 8).', 'Full sport at 4 to 6 months after acute repair (AANA ch. 7).'],
  key: [
    ['The AC ligaments hold the clavicle front to back. The CC ligaments hold it up and down.', 'AANA ch. 8: horizontal against vertical stability.'],
    ['A repair needs a stent and a biologic part. The stent holds while the ligaments heal.', 'AANA ch. 8.'],
    ['Time decides the method. Acute repair in 2 weeks, graft after that.', 'AANA ch. 7.']
  ],
  glance: [
    sequence('Acute arthroscopic repair', 'Beach chair, drape the back of the shoulder and the front of the chest', 'Scope the joint, open the rotator interval and find the coracoid base', 'Pin from the top of the clavicle through the centre of the coracoid base', 'Ream, pass the wire, pull the tapes through', 'Flip the button under the coracoid, second button on the clavicle', 'Reduce, tie the first two, check by X-ray, tie the rest'),
    cards('Rockwood types', ['Activity', 'I and II', 'Sprain or partial tear. Sling or brace', 'ok'], ['Activity', 'III', 'Both ligaments torn. Mostly no surgery', 'info'], ['ArrowUp', 'V', 'Clavicle far up. Surgery if fit', 'warn'], ['ArrowDown', 'IV and VI', 'Back (IV) or under the coracoid (VI). Surgery', 'danger']),
    dodont(['Compare with the other shoulder', 'Find the middle of the coracoid base', 'Check the reduction by X-ray before the last knots'], ['Push up from a chair in the first 6 weeks', 'Place knots high on top of the clavicle', 'Repair late with the acute method'])
  ],
  mistakes: [
    ['Treating a type III like a type V', 'The two are hard to tell apart on films. Surgery for type III gives no better function and more complications and a longer return.', 'Use the shrug test and the gap measures. Start a type III in a brace for 3 to 4 weeks (AANA ch. 7 and 8).'],
    ['Drilling off the middle of the coracoid base', 'The coracoid is a round bone. A hole too far medial or lateral can fracture it and the fixation is lost.', 'Use a 70° scope, see the base, curette the pin tip and let it come out only 1 to 2 mm (AANA ch. 7).'],
    ['Loading the arm early', 'The clavicle moves with the scapula. Pushing up from a chair puts the full load on the repair.', 'Sling for 6 weeks, pendulums only, no active lifting (AANA ch. 7).']
  ],
  from: 'AANA The Shoulder ch. 7 (Bottoni CR, Krul KP); AANA The Shoulder ch. 8 (Rush LN, O’Brien MJ, Savoie FH III).',
  refs: ['aana-shoulder-ch7', 'aana-shoulder-ch8', 'randelli-2016-ch50', 'docimo-ac-oa-2008', 'dcr-technical-review-pmc1888780'],
  verify: [
    'Randelli ch. 50 adds the sideways (horizontal) instability of the clavicle (dynamic posterior translation) and a new grouping by CC distance difference above or below 30%. AANA ch. 7 and 8 use Rockwood. The Randelli grouping is the authors’ own, based partly on unpublished data, and is not a standard. Rockwood stays the main system here.',
    'Type III: Randelli ch. 50 says there is no level I evidence for surgery or not, and quotes Smith (better look, longer sick leave, no other difference) and Korsten (8 studies, better scores but more complications). We did not open those papers.',
    'DeLee & Drez (the copy we have) has no chapter on AC joint arthroscopy. This page uses AANA ch. 7 and 8 only, so two chapters from one book.',
    'The coracoclavicular gap is 1.1 to 1.3 cm in ch. 7 and 13 to 15 mm on the Zanca view in ch. 8. We show both.',
    'Side-to-side gap increase that means a full tear: 40 to 50% (Bearden) or 25% (Rockwood and Young), both quoted in ch. 8.',
    'Ch. 8 puts the conoid ligament about 47 mm from the lateral end of the clavicle in the anatomy text and the conoid tunnel at 45 mm in the steps. We show the steps.',
    'Distal clavicle excision for painful AC arthritis (Distal clavicle excision part) comes from Docimo 2008 and Lervick 2005 (technical review, one author’s method). Bone amounts and results are as quoted in those papers, which we did not check against the originals. Nothing in AANA ch. 7 or 8 describes an isolated excision.',
    'Calcific tendinitis now has its own page, from Randelli et al ch. 42. AANA Shoulder has no chapter on it.',
    'The rehab times are the chapter authors’ own plans, not a standard. Loss of reduction rates (30 to 89%) come from studies quoted in ch. 8 that we did not open.',
    'Implant names are left out on purpose. The book uses brand names for the buttons, tapes, cannula and screws.'
  ],
  parts: [
    { id: 'what', title: 'The injury and the types', blocks: [
      quickFig('scopy-sh-aa8_2', 'The Rockwood types of AC joint injury, I to VI.', A8('8-2', '83')),
      facts(
        ['The injury is almost always a fall on the tip of the shoulder with the arm by the side. The acromion is driven down and in, and the whole shoulder girdle drops.', 'AANA ch. 8.'],
        ['The force tears first the AC ligaments, then the CC ligaments. Worse falls also tear the deltoid and trapezius attachments.', 'AANA ch. 8.'],
        ['AC injuries are about 3 in 100 shoulder injuries. They are commoner in young men in contact sport such as rugby, wrestling and hockey.', 'AANA ch. 7.'],
        ['The AC ligaments, the capsule, hold the clavicle front to back. The CC ligaments, conoid and trapezoid, hold it up and down.', 'AANA ch. 8.'],
        ['The conoid is the medial, posterior ligament. The trapezoid is lateral. The trapezoid resists back push most, the conoid resists forward push.', 'AANA ch. 8.']
      ),
      fig('scopy-sh-aa8_1', 'The normal AC joint and coracoclavicular ligaments.', A8('8-1', '82')),
      table('Rockwood types in short', ['Type', 'What is torn or displaced', 'Plan in these chapters'], [
        ['I and II', 'Incomplete tears of the AC and CC ligaments', 'Sling or brace. Type I: 1 week. Type II: up to 2 to 3 weeks'],
        ['III', 'AC and CC ligaments both torn. Clavicle up, shoulder drops', 'Controversial. Most do well in a brace. See below'],
        ['IV', 'Clavicle pushed back. Only the axillary view shows it', 'Surgery if medically fit'],
        ['V', 'Clavicle far up: gap more than doubled, or over 2 cm', 'Surgery if medically fit. Acute repair in 2 weeks'],
        ['VI', 'Clavicle pushed down under the coracoid. Rare. Tingling in the arm can occur', 'Surgery if medically fit']
      ], 'Source: AANA The Shoulder ch. 7 and 8.'),
      remember(['I II sling, III think, IV V VI operate', 'The plan in one line.']),
      link('/topic/trauma-ac-joint-guide', 'AC joint injury in casualty', 'First care and the open options (trauma section)'),
      link('/topic/scopy-subacromial-guide', 'The subacromial space', 'Arthroscopic decompression and the bursa'),
      link('/topic/scopy-shoulder-pain-guide', 'The painful shoulder', 'Where the AC joint fits in the exam')
    ] },
    { id: 'decide', title: 'Examine, image and decide', blocks: [
      facts(
        ['Look at the patient with the arms by the side. The arm is held close and supported to ease pain. Compare with the other side.', 'AANA ch. 8.'],
        ['Shrug test: ask the patient to shrug with the arms hanging. In type III the clavicle reduces. In type V it does not.', 'AANA ch. 7.'],
        ['Tenting of the skin along the distal clavicle is seen in type III or V. Check that the skin is intact and look for open wounds.', 'AANA ch. 7 and 8.'],
        ['Type III and V are hard to tell apart (poor observer agreement). A small injection of local anaesthetic into the AC joint can help the exam.', 'AANA ch. 7.'],
        ['Press on the joint and ask for a cross-body reach. Both hurt in an AC injury.', 'AANA ch. 8.'],
        ['Check the nerves. The brachial plexus lies close under the coracoid. Also look for a sternoclavicular injury: feel the whole clavicle.', 'AANA ch. 7.'],
        ['Can the joint be pushed back down? If it cannot, tissue is stuck in the joint and has to be removed in theatre.', 'AANA ch. 8.']
      ),
      table('X-rays and what they show', ['View', 'Use'], [
        ['Front (AP), scapular Y, axillary', 'The standard series. Add a view of both sides for comparison'],
        ['Axillary', 'Needed to see a type IV: the clavicle has gone back'],
        ['Zanca view', 'Beam from front to back, tilted 10 to 15° upward. The best view of the joint'],
        ['CT', 'If the coracoid may be broken or from an earlier operation']
      ], 'Source: AANA The Shoulder ch. 7 and 8.'),
      table('Numbers to know', ['Item', 'Number'], [
        ['Normal AC joint width', '1 to 3 mm. Pathological at 7 mm or more in men, 6 mm or more in women (ch. 8)'],
        ['Normal coracoid to clavicle gap', '1.1 to 1.3 cm (ch. 7). On the Zanca view 13 to 15 mm (ch. 8)'],
        ['Type II', 'Gap up less than 25% (ch. 7)'],
        ['Type III', 'Gap up 25 to 100% (ch. 7)'],
        ['Type V', 'Gap up more than 100%, or more than 2 cm (ch. 7)'],
        ['Full CC tear on films', '40 to 50% more than the other side (Bearden), or 25% (Rockwood and Young) (ch. 8)']
      ], 'Source: AANA The Shoulder ch. 7 and 8.'),
      fig('scopy-sh-aa7_9', 'A: a type V injury in a 27-year-old man. B: the same shoulder 3 months after repair, with the clavicle back in place and a low implant.', A7('7-9', '79')),
      fig('scopy-sh-aa7_1', 'CT of a coracoid nonunion. This would stop an arthroscopic CC repair.', A7('7-1', '72')),
      table('Who needs surgery?', ['Group', 'Advice in the chapters'], [
        ['Type IV, V, VI, medically fit', 'Operate. Type V: arthroscopic repair within 2 weeks (ch. 7). Later, a graft (ch. 8)'],
        ['Open injury', 'Operate (ch. 8)'],
        ['Acute type III in a high-demand athlete or heavy labourer', 'Controversial. Dominant arm weighs for surgery (ch. 7 and 8)'],
        ['Chronic type III with pain, tenting and poor function after failed care', 'Reconstruction (ch. 8)'],
        ['Type III in general', 'No function gain from surgery, more complications, later return. Start with a brace (ch. 8)'],
        ['Coracoid fracture or nonunion, earlier Latarjet', 'Do not do this repair. CT if unsure (ch. 7)'],
        ['Unfit for surgery or unable to follow the rehab rules', 'Do not operate (ch. 7)']
      ], 'Source: AANA The Shoulder ch. 7 and 8.'),
      warn('MRI is advised before any operation (ch. 8). Other joint problems are found in up to 18% of grade III to V injuries. It is not needed if you treat without surgery.'),
      link('/topic/scopy-shoulder-xray-guide', 'Shoulder X-rays', 'Views and lines'),
      link('/topic/scopy-shoulder-mri-read-guide', 'Reading the shoulder MRI', 'Method and sequences')
    ] },
    { id: 'acute', title: 'Acute arthroscopic repair', blocks: [
      facts(
        ['Use it for a type V injury seen within 2 weeks. The idea is a strong stent while the torn ligaments heal.', 'AANA ch. 7.'],
        ['After 10 to 14 days the ligaments will not heal well. Add a graft (see the next part).', 'AANA ch. 7.'],
        ['Equipment: a 30° and a 70° scope, ACL tibial aiming guide with a 2.4 mm pin, a 4 mm cannulated drill, a looped nitinol wire, two strong suture tapes, a metal button and a second button for the clavicle, and a wide flexible cannula.', 'AANA ch. 7.']
      ),
      how(
        ['Set-up', 'Beach chair or lateral. Drape so that both the back of the shoulder (for the scope) and the front of the chest (for the clavicle) are open. Make the portals a little more lateral than usual.', 'AANA ch. 7.'],
        ['Scope the joint', 'Look for other lesions first and treat them. Open a rotator interval capsulotomy and put a wide flexible cannula through it.', 'AANA ch. 7.'],
        ['Find the coracoid', 'Use the 70° scope. Look for the base, not the tip. It lies 1.5 to 2 cm medial to the glenoid and the brachial plexus is a few cm further. Clear soft tissue with cautery, kept against bone.', 'AANA ch. 7.'],
        ['Clavicle', '3 cm incision over the clavicle. Lift periosteal flaps to close over the bone later. Feed the ACL guide through the front cannula and put its tip at the middle of the coracoid base.', 'AANA ch. 7.']
      ),
      fig('scopy-sh-aa8_3', 'Portal placement in the lateral position, with a spinal needle checked from the lateral viewing portal.', A8('8-3', '87')),
      fig('scopy-sh-aa7_3', 'The wide flexible cannula in the rotator interval, seen from the joint.', A7('7-3', '75')),
      how(
        ['Pin', 'Put the drill sleeve on the top of the clavicle between its front and middle thirds. Aim it straight down about 2.5 to 3 cm from the end of the clavicle. Drill the 2.4 mm pin through clavicle and coracoid. It should leave the base of the coracoid by 1 to 2 mm only, and in the middle of it.', 'AANA ch. 7.']
      ),
      fig('scopy-sh-aa7_4', 'The guide pin passes through the middle of the coracoid base.', A7('7-4', '76')),
      how(
        ['Ream', 'Hold the pin tip with a small curette so it cannot go further. Over-drill with the 4 mm cannulated drill, take the pin out and leave the drill projecting 1 to 2 mm below the coracoid.', 'AANA ch. 7.']
      ),
      fig('scopy-sh-aa7_5', 'A: the curette holds the pin tip while drilling. B: the cannulated reamer after the pin is removed.', A7('7-5', '76')),
      how(
        ['Wire', 'Pass the looped nitinol wire down the drill. Catch it with a grasper out of the front portal and remove the drill.', 'AANA ch. 7.']
      ),
      fig('scopy-sh-aa7_6', 'The grasper retrieves the nitinol wire after the reamer is removed.', A7('7-6', '77')),
      how(
        ['Pull through', 'Use the wire loop to pull the two tapes through the coracoid and out at the clavicle. Fix the button to the tape outside the front cannula, push it into the joint and pull it up under the coracoid. The laser line on the button must run front to back.', 'AANA ch. 7.']
      ),
      fig('scopy-sh-aa7_7', 'A: the button is passed under the coracoid. B: the button in place, with its long axis along the coracoid.', A7('7-7', '77')),
      how(
        ['Tie', 'Pass the four tape ends through the second button and tighten onto the clavicle. Press down on the clavicle and push the elbow up to reduce the joint. Tie the first two knots over the clavicle button. Check the reduction by X-ray. Tie the other two and cut. If it will not reduce, a distal clavicle resection is rarely needed.', 'AANA ch. 7.'],
        ['Close', 'Close the periosteal flaps over the clavicle and the skin.', 'AANA ch. 7.']
      ),
      remember(['Pin, ream, wire, tapes, button, reduce, tie', 'Seven steps of the acute repair.']),
      pearl('Palpation alone does not show whether the joint is reduced. Use X-ray (fluoroscopy) before the second pair of knots (AANA ch. 7).')
    ] },
    { id: 'recon', title: 'Reconstruction with a graft', blocks: [
      facts(
        ['Weaver-Dunn moves the CA ligament to the clavicle. It reaches only about a quarter of the strength of the normal joint (145 N against 815 N) and does not copy the normal motion.', 'AANA ch. 8.'],
        ['A tendon graft in the anatomic CC positions is stronger than a CA ligament transfer, and about as strong as the native ligaments.', 'AANA ch. 8.'],
        ['Three aims: reduce the joint to its normal place, rebuild the CC and AC ligaments, and add a stent that holds the joint while the graft heals.', 'AANA ch. 8.'],
        ['The stent can be a suture, a button, a screw or a synthetic tape. The most common graft is semitendinosus.', 'AANA ch. 8.'],
        ['A chronic case needs a distal clavicle excision of at least 5 mm. A bigger cut makes the clavicle slide back.', 'AANA ch. 8.']
      ),
      table('Three ways to do it (AANA ch. 8)', ['Method', 'Idea', 'Note'], [
        ['Looped graft, arthroscopic assisted', 'Graft passes under the coracoid and through two clavicle tunnels. Held by interference screws', 'The first technique in the chapter'],
        ['Graft and cortical button', 'A button through the clavicle and coracoid as the stent. The graft is looped around the coracoid and screwed', 'Same portals as above'],
        ['Hook plate with graft (not arthroscopic)', 'Plate under the acromion as the stent. Graft passes through it and around the coracoid', 'Second operation at 4 months to remove the plate. Chosen by the authors for revision']
      ], 'Source: AANA The Shoulder ch. 8.'),
      how(
        ['Set-up', 'Lateral position rolled back 30°, neck turned 10 to 15° away. Drape the whole clavicle. Mark clavicle, acromion and coracoid.', 'AANA ch. 8.'],
        ['Scope', 'Diagnostic scope of the joint through the usual back portal. Treat other problems. Move the scope to the subacromial space. A lateral portal 3 cm below the front corner of the acromion, made outside-in with a spinal needle.', 'AANA ch. 8.'],
        ['Coracoid', 'Follow the posterior edge of the CA ligament, which is left in place, down to the tip of the coracoid. Make the front portal right in front of and slightly below the medial coracoid. Use an 8 mm cannula. Clear the top, bottom and front of the coracoid. Keep the cautery against bone. If it is tight, release the pectoralis minor.', 'AANA ch. 8.'],
        ['Clavicle', 'Clean the underside of the clavicle and save the CC remnants as landmarks. Resect at least 5 mm of the distal clavicle in chronic cases.', 'AANA ch. 8.']
      ),
      fig('scopy-sh-aa8_4', 'A: the spinal needle is seen below the coracoid. B: the needle is seen above the coracoid.', A8('8-4', '87', true)),
      fig('scopy-sh-aa8_5', 'The top and bottom of the coracoid are cleaned with cautery, kept in contact with the bone.', A8('8-5', '87', true)),
      fig('scopy-sh-aa8_6', 'The underside of the clavicle is cleaned and the CC ligament remnants kept as a landmark.', A8('8-6', '88', true)),
      how(
        ['Tunnels', 'Make a small cut 2 to 4.5 cm medial to the lateral edge of the clavicle. Place two K-wires where the CC ligaments came from, watching from the lateral portal. Conoid tunnel: medial, at the back and top, about 45 mm from the joint. Trapezoid tunnel: 2.5 cm from the joint, straight on top. Ream over the wires with 4.5 to 6 mm, to match the graft.', 'AANA ch. 8.']
      ),
      fig('scopy-sh-aa8_7', 'View from the lateral portal. The K-wires leave the clavicle where the CC ligaments came from and are over-reamed with a 5 mm reamer.', A8('8-7', '88', true)),
      how(
        ['Pass the graft', 'Use a passing suture from the front portal under the coracoid and out of the medial clavicle tunnel. A second passes over the coracoid and out of the lateral tunnel. Pull the graft under the coracoid and up the medial tunnel. The other end goes over the coracoid into the lateral tunnel. The two limbs cross between coracoid and clavicle.', 'AANA ch. 8.']
      ),
      fig('scopy-sh-aa8_8', 'Passing the graft under and over the coracoid and into the two clavicle tunnels.', A8('8-8', '89', true)),
      how(
        ['Fix', 'Tension the graft over pins. Place the medial screw first. Use the screwdriver to push the clavicle down toward the coracoid. Put the knot of the stent between clavicle and coracoid, not on top of the bone. Retension, then the lateral screw.', 'AANA ch. 8.'],
        ['Rebuild the AC ligaments', 'Stitch the two graft limbs together. Take the extra graft under the skin to the acromion and fix it to the lateral AC capsule. Use X-ray during the case to check the reduction.', 'AANA ch. 8.'],
        ['Button technique', 'Make a 4.5 mm hole in the coracoid, close to the base. Flip the button under the coracoid and watch it turn. Take the graft around the coracoid, behind the conjoint tendon, through its clavicle hole. Reduce, tie the stent, then secure the graft with screws.', 'AANA ch. 8.']
      ),
      fig('scopy-sh-aa8_9', 'A hook plate with an allograft looped through it and around the coracoid.', A8('8-9', '90')),
      remember(['Reduce, tunnel, pass, tension, fix', 'The graft steps.']),
      pearl('Space the clavicle tunnels 20 to 25 mm apart. The outer tunnel should be no closer than 15 to 20 mm to the lateral edge, or the clavicle can break (AANA ch. 8).')
    ] },
    { id: 'dce', title: 'Distal clavicle excision (painful AC arthritis)', refs: ['docimo-ac-oa-2008', 'dcr-technical-review-pmc1888780'], blocks: [
      p('This part is for a painful, worn AC joint with no instability. It is a different operation from the reconstructions above. It comes from two open review papers, not from AANA ch. 7 or 8. We copy no figures from them.'),
      facts(
        ['Try at least 6 months of non-operative care first. Surgery is reasonable when symptoms persist despite injections that only help for a while.', 'Most AC pain settles with rest, drugs and injection. Surgery is only for the few who do not, and a joint that hurts for another reason will not be cured by cutting the clavicle.'],
        ['Confirm the AC joint is the only cause. Tender AC joint, pain on cross-body adduction, behind-the-back and overhead reach. Then inject 0.5 to 2 mL of 1 or 2% lidocaine into the joint: the pain should drop a lot. If it does not, look for another cause, most often the cuff.', 'The injection is a test of where the pain comes from. Diagnostic error is one of the main causes of problems after this operation (Docimo 2008).'],
        ['X-ray first, with a Zanca view to show osteophytes that point downwards. CT shows bone best. MRI shows capsule thickening, fluid and marrow oedema.', 'The Zanca view is the one the review names for osteophytes that point away from the joint. Why they matter: they can press on the cuff (our reasoning).'],
        ['A previous type I or II AC separation, or any unstable distal clavicle, raises the risk of failure.', 'Taking bone off an already loose clavicle makes it looser. MRI of the coracoclavicular ligaments helps decide.']
      ),
      table('How much bone, and which route', ['Route', 'Bone removed', 'Note'], [
        ['Open (3 to 5 cm cut, saw)', '1 to 2 cm (10 to 20 mm)', 'Good for isolated AC disease. Average good result 76% across the studies quoted. Inadequate resection is uncommon.'],
        ['Direct arthroscopic (from above, stays inside the joint)', '4 to 7 mm quoted; typically 6 to 7 mm', 'Spares the subacromial space, so less scar and a quicker recovery. One series: 22 of 41 excellent, 16 good, 3 poor, and the poor ones had distal clavicle instability.'],
        ['Indirect arthroscopic (through the subacromial space)', 'Average 14.8 mm in one series', 'The popular choice because most patients also have impingement, and it combines with acromioplasty or cuff repair. 47 of 50 good or excellent.']
      ], 'Source: Docimo et al, Curr Rev Musculoskelet Med 2008;1:154 (summary of open, direct and indirect series, as quoted). Direct technique: Lervick, Iowa Orthop J 2005;25:149 (PMC1888780).'),
      how(
        ['Set-up', 'Beach chair (or lateral), interscalene block. Mark the scapular spine, coracoid, acromion and clavicle.', 'The marks keep you oriented once the joint is distended and the anatomy is hidden by swelling.'],
        ['Portals', 'Put them 1.5 cm directly in front of and behind the AC joint. Confirm with two 22-gauge needles and about 10 mL saline: flow out of the front needle means you are in the joint. Use a 2.7 mm scope from behind, and make the front portal outside-in.', 'The joint is small and close to the skin. The needles prevent an off-target portal. Small instruments are used because of the tight space.'],
        ['Clear the joint', 'Remove inflamed tissue and the disc remnant with a 3.5 mm shaver. Bare the whole lateral clavicle with an ablation device from the front capsule to the back capsule. Keep the capsule attached.', 'A bare bone edge shows where to cut. The capsule carries the stability of the joint, so it must stay.'],
        ['Cut the bone', 'Use a 6.5 mm oval burr from front to back, or a 3.5 mm round burr to start if the joint is very narrow. Aim for about 6 to 7 mm, even from the top to the bottom.', '6 to 7 mm is enough to stop the clavicle touching the acromion when the scapula rotates. An uneven cut leaves a spike.'],
        ['Check the back', 'Change the scope to the front portal and look at the back of the clavicle. Resect the back part until the joint is decompressed.', 'Inadequate resection of the back is the commonest technical error and gives persistent pain.'],
        ['Check the result', 'An X-ray with Zanca and axillary views confirms the gap.', 'A clear gap on the film shows the resection was enough. Bone still touching would explain ongoing pain (our reasoning).']
      ),
      warn('Do not take more than about 2 cm. The capsule attaches roughly 1.5 cm from the end of the clavicle, and a larger resection can make the joint unstable front to back (average 5.5 mm more motion after both open and arthroscopic resection in one study).'),
      facts(
        ['Aftercare: ice for 3 to 4 days, gentle active-assisted motion from days 3 to 5, full motion and isometrics over the next 7 to 10 days, strengthening from 3 to 4 weeks, full recovery at 8 to 10 weeks.', 'The bone is only trimmed and nothing has to heal, so early motion is safe. It prevents stiffness.']
      ),
      ifthen('Direct or indirect, and when', [
        ['Only the AC joint is the problem, the subacromial space is normal', 'Direct (from above)', 'It keeps the bursa and the superior AC ligaments undisturbed, so less scarring and faster recovery.'],
        ['Impingement or a cuff tear as well', 'Indirect, done with the acromioplasty or cuff repair', 'You are already in the space. The indirect route saves a second set of portals.'],
        ['A prior AC separation, or an unstable clavicle', 'Think again: the AC reconstruction above may be needed', 'Resection alone can leave a loose clavicle and a poor result.']
      ], 'Sources: Docimo 2008; Lervick 2005. The reasons are our reading of those papers.')
    ] },
    { id: 'esske', title: 'The ESSKA view: sideways instability', blocks: [
      quickFig('scopy-rand50_2', 'Axillary or Alexander views, healthy side on the left of each pair. (a) Stable, no posterior translation. (b) Partial: the clavicle overlaps the acromion less. (c) Complete: no overlap, the clavicle sits behind the acromion by more than a shaft width.', R50('50.2', '617')),
      table('Randelli ch. 50 beside AANA ch. 7 and 8', ['Point', 'AANA first', 'Randelli ch. 50 (Kraus, Scheibel)'], [
        ['Grading', 'Rockwood I to VI.', 'Rockwood by CC distance on bilateral stress views with 10 kg: I and II 0 to 25%, III 25 to 100%, V over 100%. Adds dynamic posterior translation, graded none, partial or complete.'],
        ['New grouping', 'Not in AANA.', 'Type I: CC difference under 30%. Type II: over 30%. Each split into A (none or partial translation) and B (complete translation).'],
        ['Why add it', '—', 'Complete translation did worse after surgery, whatever the CC distance. Under 30% did better than over 30%, while types III and V did not differ.'],
        ['Chronic', 'Reconstruct with a graft.', 'Try 3 to 6 months of shoulder-blade muscle training first. Resect the lateral clavicle if secondary arthritis is the main problem. High-grade chronic cases need a graft because the healing capacity is poor. Treat the sideways part as well.'],
        ['Fixation', 'Anchors or graft options.', 'Hook plate or wires (AC), screw or loop (CC). Two pulley-like button implants are stronger than one in the lab, and a cerclage around the AC adds sideways stability. The brand names in the chapter are left out here.']
      ], 'Source: AANA Shoulder ch. 7 and 8; Randelli ch. 50.'),
      facts(
        ['AC injuries are up to 12% of shoulder girdle injuries, 1.8 per 1,000 a year in the general population, and up to 9.2 per 1,000 person-years in young athletes. Lost time averages 18 days for low grade and 64 days for high grade.', 'Randelli ch. 50.'],
        ['Return to work: manual workers 4 to 8 weeks after a minor injury, desk work 1 to 2 weeks. After surgery up to 12 weeks.', 'Randelli ch. 50.'],
        ['No AC provocation test has proven diagnostic accuracy. Check for the sideways clavicle shift by fixing the acromion and moving the clavicle front to back, and compare with the other side.', 'Randelli ch. 50.'],
        ['Arthroscopy shows other joint problems in up to 30% of patients. Nobody has shown that treating them helps.', 'Randelli ch. 50.'],
        ['In one comparison, the hook plate needed removal and a second sick leave, so the arthroscopic double-button method came out better. Hook plates can also cause acromial bone loss or fracture.', 'Randelli ch. 50, quoting Jensen.']
      )
    ] },
    { id: 'after', title: 'After surgery and complications', blocks: [
      table('Rehab', ['When', 'Acute repair (ch. 7)', 'Graft reconstruction (ch. 8)'], [
        ['0 to 6 weeks', 'Sling. Pendulums at once. No active lift. No passive motion beyond 90°', 'Immobiliser with an abduction pad, full time. Elbow, wrist and hand move. Passive motion from 2 weeks. Scapular retraction brace by day and active motion from 4 weeks. No cross-body reach before 8 weeks'],
        ['6 weeks', 'Out of the sling. Daily use. Therapy for motion', 'Stronger rehab starts at 6 to 8 weeks'],
        ['3 months', 'Strengthening begins', 'Normal activity usually by 12 to 16 weeks'],
        ['4 to 6 months', 'Full sport', '—']
      ], 'Source: AANA The Shoulder ch. 7 and 8. The hook plate in ch. 8: pillow sling for 1 week, then normal use, plate out at about 4 months.'),
      warn('Do not let the patient push up on the arm to stand from a chair during the first 6 weeks. That force alone can break the repair (AANA ch. 7).'),
      table('Complications', ['Problem', 'Note'], [
        ['Loss of reduction', 'The commonest. Button pull-out, fracture, tape or graft failure (ch. 7 and 8). Reported in 30 to 89% of reconstructions. Usually without symptoms. A loss like a type II or III is often fine. A loss to type V was symptomatic and needed revision (ch. 8)'],
        ['Coracoid fracture', 'Hole off the middle of the base, or trauma later (ch. 7)'],
        ['Clavicle fracture', 'From an off-centre tunnel and a fall (ch. 7)'],
        ['Painful hardware on top of the clavicle', 'Remove only after healing, 8 to 10 months at the earliest (ch. 7)'],
        ['Suture granuloma or skin erosion', 'A prominent knot. Antibiotic suppression and wound care. Remove the knot under local anaesthetic at about 12 weeks (ch. 8)'],
        ['AC arthritis', 'A common cause of pain. Evidence for or against a routine distal clavicle excision is thin. In one series 14 of 16 with a kept distal clavicle had no AC symptoms (ch. 8)']
      ], 'Source: AANA The Shoulder ch. 7 and 8.'),
      fig('scopy-sh-aa7_8', 'A clavicle fracture after minimal trauma, from an off-centre clavicle tunnel and button.', A7('7-8', '78'))
    ] },
{ id: 'aana-steps', title: 'The operation, step by step (AANA)', refs: ['aana-shoulder-book'], blocks: [
      p('Arthroscopic Acromioclavicular Joint Repair for Acute Injury. Steps from AANA Shoulder ch. 7 (Courtesy: AANA Advanced Arthroscopic Surgical Techniques, The Shoulder, Ryu and Angelo eds, SLACK 2015).'),
      how([ 'The patient is positioned in either a beach chair or lateral decubitus position.', 'The authors prefer a commercially available beach chair positioner that allows easy access to the posterior shoulder for arthroscopy. While draping, the anterior shoulder and clavicle are left exposed. From the anteroinferior portal, an electrocautery (Surface Energy [Stryker Endoscopy]) is used to create a capsulotomy through the rotator interval just anterior to the glenoid between the superior and middle glenohumeral ligaments. Occasionally, an anatomical variant—the sublabral hole—is present, which allows easy access to the base of the coracoid with minimal capsular ablation. At this point, the standard 30-degree arthroscope is switched for a 70-degree arthroscope. Although the procedure can be performed without the 70-degree scope, it facilitates visualization around the anterosuperior labrum and is strongly recommended. The arthroscope follows the cautery approximately 1.5 to 2 cm medial to the glenoid to identify the base of the coracoid. It is important to identify the base of the coracoid and not the tip that often projects well anterolateral from the base. It is also imperative to use the cautery judiciously medial to the base of the coracoid as the brachial plexus is passing inferiorly several centimeters from the base of the coracoid. Once identified, the base of the coracoid is cleared of soft tissue to expose the medial and lateral margins.' ],[ 'Next, a 3-cm incision is made over the superior clavicle and the periosteum incised longitudinally from the center of the clavicle.', 'The periosteum is carefully reflected with electrocautery to expose the anterior and posterior margins of the distal clavicle. These periosteal flaps will be closed over the top of the clavicle to reinforce the repair and to mitigate the complaint of symptomatic hardware over the clavicle. A standard ACL tibial aiming guide is inserted though the anterior arthroscopy portal. The tip of the aiming guide is placed at the base of the coracoid,' ]),
      p('A B'),
      how([ 'While securing the pin tip with a small curette, the pin is overdrilled with a 4-mm cannulated drill (Figure 7-5A).', 'After penetration of the inferior coracoid, the drill is left in place and the guide pin is removed (Figure 7-5B). Through the drill, a flexible 1.1-mm nitinol wire with' ]),
      p('A B'),
      how([ 'The ACJ is reduced with manual pressure on the superior clavicle while applying an upward force on the flexed elbow.', 'While holding the ACJ reduced, the first 2 sutures are tied over the metal button on top of the clavicle. Intraoperative fluoroscopy should be used to ensure adequate reduction. If satisfactory ACJ reduction is confirmed, the remaining 2 sutures are tied over the clavicle button and then cut at the knots. If reduction cannot be obtained, rarely, a distal clavicle resection may need to be performed. The periosteal flaps are now closed over the clavicle with absorbable suture and routine skin closure performed.' ]),
      p('Chapter 8. Steps from AANA Shoulder ch. 8 (Courtesy: AANA Advanced Arthroscopic Surgical Techniques, The Shoulder, Ryu and Angelo eds, SLACK 2015).'),
      how([ 'Each construct consists of a stent and a biologic component.', 'The stent is a synthetic material or rigid implant designed to maintain AC joint stability during the acute phases of healing. The stent is often a suture, cortical fixation button, screw, or synthetic tape.' ],[ 'The use of the biologic component may differ with the timing of the surgery and the severity of the injury.', 'In acute cases, it may be possible to repair the native AC and CC ligaments. In chronic cases, an autograft or allograft tendon is used to reconstruct the AC and CC ligaments. Semitendinosus tendon is the most common graft used.' ],[ 'Described next are 2 techniques for arthroscopic-assisted ACCR.', 'The first technique describes ACCR with a single, looped allograft, and the second describes a combined allograft and cortical fixation button technique. The third technique employs an open approach to introduce an AC hook plate supplemented with allograft semitendinosus. This latter method is the authors’ preferred method for revision AC joint reconstruction.' ]),
      p('Reconstruction With Looped Allograft'),
      how([ 'Positioning' ],[ 'The patient is placed in the lateral decubitus position, rolled back 30 degrees.', 'The neck is directed 10 to 15 degrees laterally away from the operative site to allow for better access and to avoid interference with laterally directed drill approaches during the case. The patient is draped to expose the entire clavicle. The clavicle, acromion, and coracoid are palpated and marked as a guide for portal placement.' ],[ 'Portal Placement and Initial Arthroscopic Approach' ],[ 'An arthroscope is then introduced through a standard posterior portal into the glenohumeral joint for diagnostic arthroscopy.', 'Concomitant pathologies are identified and addressed at that time. Once diagnostic arthroscopy and concomitant procedures are complete, the arthroscope is removed from the glenohumeral joint and placed into the subacromial space through the same posterior skin portal. A lateral portal 3 cm distal to the anterolateral corner of the acromion is then established using an outside-in technique with a spinal needle while visualizing from the posterior portal. The correct placement of the portal is confirmed by arthroscopic visualization. The arthroscope is transferred to the lateral viewing portal. The CA ligament is identified but not taken down. The posterior border of the CA ligament is used as a guide down to the tip of the coracoid.' ],[ 'An anterior portal is made directly anterior and slightly inferior to the medial coracoid by use of an outside-in technique with a spinal needle.', 'The needle must be positioned to allow for easy access above and below the coracoid (Figures 8-3 and 8-4).' ],[ 'An 8-mm cannula is then inserted into this portal.', 'An electrocautery device is used to remove soft tissue from the anterior, inferior, and superior aspect of the coracoid (Figure 8-5). Damage to the nearby neurovascular structures is avoided by keeping the electrocautery in close contact with bone at all times. It may be necessary to release the pectoralis minor tendon from the medial surface of the coracoid at this time, especially in cases of chronic contracture refractory to preoperative stretching, or in cases where visualization of the coracoid is unsatisfactory.' ],[ 'The undersurface of the clavicle is identified and exposed with an electrocautery device and a shaver to improve visualization.', 'Remnants of the CC ligaments are preserved (Figure 8-6). A superior AC portal is established, and the AC joint is inspected. A distal clavicle excision is then performed with the arthroscope in the lateral portal and the shaver in the anterior portal in all chronic cases, resecting at least 5 mm of distal clavicle to allow for adequate reduction and to reduce the risk of painful AC arthrosis. Arthroscopic Acromioclavicular Joint Reconstruction With Allograft/Autograft 87' ]),
      p('A B'),
      how([ 'Mini-Open Procedure and Tunnel Placement' ],[ 'Attention is once again returned to the marked skin incision over the clavicle.', 'An incision is made 2 to 4.5 cm medial to the lateral edge of the clavicle to approximate the insertion site of the CC ligaments. Dissection with a needle-tip electrocautery is completed to the level of the deltotrapezial fascia. Full thickness skin flaps are created using Metzenbaum scissors. The fascia and the AC capsule are incised in one layer parallel to the long axis of the clavicle using electrocautery. Homan retractors are placed anterior and posterior to the clavicle to visualize the distal clavicle.' ]),
      p('Felix H. Savoie III, MD.)'),
      how([ 'Two Kirschner wires are then placed through the clavicle and directed toward the coracoid.', 'They will serve as the medial and lateral clavicular tunnels. These are inserted at the site of the origin of the CC ligaments. This step is visualized arthroscopically from the lateral portal, and the retained edges of the CC ligaments serve as a landmark for Kirschner wire placement (see Figures 8-6 and 8-7).' ],[ 'The conoid ligament tunnel (the medial tunnel) is placed 45-mm medial to the AC joint and at the posterosuperior aspect of the clavicle.', 'The trapezoid ligament tunnel is placed 2.5 cm medial to the AC joint at the direct superior aspect of the clavicle. The Kirschner wires are over-reamed with a cannulated reamer of 4.5 to 6 mm based on the size of the graft. The holes are then tapped to accommodate screw insertion.' ],[ 'Graft Passage' ],[ 'Visualization continues via the anterolateral portal and a passing suture is inserted through the anterior portal, directed under the coracoid, and retrieved out of the medial clavicular tunnel.', 'A second passing suture is then placed through the anterior cannula, retrieved superior to the coracoid, and pulled out the lateral clavicular tunnel.' ],[ 'The medial suture is used to pull the graft from the anterior portal, under the coracoid, and through the medial clavicular tunnel, thus exiting the incision.', 'The lateral suture is used to retrieve the opposite end of the graft with a previously prepared braided PDS suture stent. The other end of the stent is then placed under the coracoid and retrieved out of the AC joint portal. (Figure 8-8). Arthroscopic Acromioclavicular Joint Reconstruction With Allograft/Autograft 89 A B' ]),
      p('Savoie III, MD.)'),
      how([ 'Graft Tensioning and Interference Screw Placement' ],[ 'A nitinol pin is placed through the medial and lateral clavicular tunnels and the graft is then tensioned appropriately.', 'The medial interference screw is placed and tightened first until it is flush against the superior cortex of the clavicle. The screwdriver is left in the screw and used to over-reduce the clavicle toward the coracoid while continuing to visualize the entire AC joint arthroscopically. The suture stent runs around the base of the clavicle with the graft and through the drill holes in the clavicle with the knot between the clavicle and coracoid, not on top of the clavicle, to prevent skin irritation The graft is then retensioned to confirm proper restoration of the CC anatomy, and the lateral interference screw is inserted.' ],[ 'The 2 limbs of the graft are sutured to each other and the excess graft is tunneled under the skin to the acromion and fixed to the acromion or lateral AC capsule using percutaneous suture to reconstruct the anterior and posterior AC ligaments.', 'Surgical C-arm images may be obtained throughout the case to confirm reduction.' ]),
      p('Tendon Graft and Cortical Fixation Button'),
      how([ 'The arthroscope is introduced into the glenohumeral joint utilizing the standard posterior portal.', 'Some authors prefer to keep the arthroscope in the joint, excise the rotator interval, and continue to view from this portal during the procedure. The authors prefer to use the same anterior and lateral portals described previously. Diagnostic arthroscopy is performed and concomitant pathology is addressed. The initial stages of coracoid exposure are as previously detailed in the graft technique. The pectoralis minor attachment to the coracoid is kept intact.' ],[ 'A 5-cm incision is then made longitudinally over the clavicle.', 'Dissection to the level of the deltotrapezial fascia is carried out with electrocautery. With the clavicle adequately visualized, the clavicular drill holes are made with the same technique as described previously.' ],[ 'A 4.5-mm hole is created in the coracoid and must be placed as close to the coracoid base as possible to avoid an iatrogenic fracture.', 'The fixation button is then passed through the conoid hole in the clavicle and inferiorly through the coracoid, and the button is flipped beneath the coracoid. It is important to obtain direct visualization of the cortical fixation button as it is flipped. A passing suture is placed around the coracoid in a medial-to-lateral fashion and posterior to the conjoined tendon. The graft is passed around the coracoid and through the corresponding clavicle hole.' ],[ 'The AC joint is reduced anatomically and the cortical fixation stent is tensioned and tied.', 'Having reduced and secured the AC joint, each end of the graft is then tensioned and secured with a bicortical interference screw.' ]),
      p('Hook Plate Fixation (Nonarthroscopic Technique)'),
      how([ 'For cases in which more rigid fixation is desired, a hook plate may be used as the “stent.” Utilizing this device commits the patient to a second surgery at 4 months to remove the plate, but it does have the advantage of requiring less immobilization in the early postoperative phase.' ],[ 'The patient is placed in the beach chair position.', 'General anesthesia is administered. A 7-cm– long skin incision is made in line with the lateral clavicle and AC joint. The AC joint is exposed and inspected for scar tissue and signs of arthrosis. The AC joint is reduced and a hook plate is positioned with the hook inferiorly beneath the acromion and fixed to the clavicle with screws. Once the plate is properly positioned and this is confirmed under fluoroscopy, a semitendinosus allograft is placed through an empty hole in the hook plate (Figures 8-9 and 8-10).' ],[ 'The graft is looped posteriorly and anteriorly beneath the clavicle and around the coracoid, providing an allograft reconstruction of the CC ligaments.', 'Excess graft is brought onto the posterior and superior portion of the AC ligaments and sutured in place to reinforce the AC joint.' ])
    ] }
  ]
});
