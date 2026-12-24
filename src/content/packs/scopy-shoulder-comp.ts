import { cards, dodont, facts, fig, link, pack, pearl, quickFig, remember, sequence, table, warn } from './kit';
import { AANA_SHOULDER_FIG as AA } from '../courtesy';

const A2 = (f: string, pg: string) => AA(2, 'Song FS, Abrams JS', f, pg);

/* ------------------------------------------------------------------ S31 */
export const scopyShoulderComp = pack({
  id: 'scopy-shoulder-complications-guide', title: 'Shoulder Arthroscopy: What Can Go Wrong', place: 'scopyShoulderAfter', updated: '2026-12-24',
  summary: 'Overall risks, positioning, heat and chondrolysis, a nerve danger map, and the main problems after each shoulder operation',
  aliases: ['shoulder arthroscopy complications', 'chondrolysis', 'axillary nerve injury', 'suprascapular nerve', 'musculocutaneous nerve', 'brachial plexus', 'neurapraxia', 'beach chair hypoperfusion', 'stiffness after shoulder surgery', 'infection P. acnes', 'anchor cyst', 'osteolysis', 'bioabsorbable anchor', 'glenoid fracture anchor holes', 'Popeye sign', 're-tear', 'recurrent instability'],
  badges: ['DeLee & Drez ch. 45, 47, 48, 50, 55', 'AANA Shoulder ch. 1 to 25'],
  basis: 'The complication sections of DeLee & Drez (ch. 45 to 55) and of the AANA Shoulder chapters. There is no separate chapter on shoulder arthroscopy complications in the books we have, so this page gathers what each chapter says',
  tagline: 'Shoulder arthroscopy is safe: about 5 to 10 in 100 have a problem. The common ones are stiffness, a re-tear or recurrence, and a nerve palsy that settles.',
  stats: [
    ['4.5–10.5%', 'Overall complication rate after shoulder arthroscopy', 'info', 'DeLee ch. 50.'],
    ['< 2%', 'Infection after shoulder arthroscopy in most studies', 'ok', 'DeLee ch. 50. Cuff repair series: 0.2 to 0.3% (AANA ch. 5).'],
    ['15–20 lb', 'Most traction to use in the lateral position', 'warn', 'DeLee ch. 50.']
  ],
  look: [
    ['Pain and loss of motion weeks or months after surgery, with joint space narrowing and no spurs: think chondrolysis', 'DeLee ch. 45.'],
    ['A stiff shoulder that is not improving: act early, do not wait', 'DeLee ch. 50 and AANA ch. 20.']
  ],
  act: [
    ['Pad every pressure point. Keep the neck neutral. Use the least traction', 'DeLee ch. 50.'],
    ['Use heat sparingly and never put a local anaesthetic pump in the joint', 'DeLee ch. 45.'],
    ['Know where the nerves run before you place a portal, an anchor or a release', 'DeLee ch. 47, 48 and AANA ch. 11.']
  ],
  flags: [
    ['Axillary nerve at 6 o’clock on the glenoid', 'DeLee ch. 47 and AANA ch. 11: 2.5 mm from the capsule.'],
    ['Front-lower portal', 'DeLee ch. 50: the greatest risk to nerves.'],
    ['Heat devices and joint pain pumps', 'DeLee ch. 45: linked to chondrolysis.']
  ],
  numbers: ['Lateral position: about 10% brief nerve palsy, mostly gone in 48 hours (DeLee ch. 45).', 'Chondrolysis in one review: 13% of 375 shoulders, all with a pain pump (DeLee ch. 45).', 'Cuff re-tear 12 to 94%. Stiffness 2 to 7% (AANA ch. 5).'],
  key: [
    ['Most problems are stiffness, failure of the repair, or a nerve palsy that settles.', 'DeLee ch. 50 and AANA chapters.'],
    ['Nerve injury comes from three places: position, portals and anchors, and releases.', 'DeLee ch. 50.'],
    ['The cure for stiffness is a clear plan from day 1. Release is only needed sometimes.', 'DeLee ch. 50.']
  ],
  glance: [
    sequence('Avoiding a nerve injury', 'Position: neutral neck, padded, light traction', 'Portals: know the anatomy, avoid deep front-lower ones', 'Anchors and suture passers: do not over-penetrate near 6 o’clock', 'Releases: stay near the labrum, 1.5 cm limit medially for cuff slides', 'Wake up and check the nerves'),
    cards('Most common problem by operation', ['Repeat', 'Bankart, posterior', 'Instability comes back. Stiffness next', 'warn'], ['Activity', 'Cuff', 'Re-tear first. Stiffness next', 'warn'], ['Lock', 'Stiff shoulder', 'Stiffness comes back. Axillary nerve', 'danger'], ['Anchor', 'Latarjet', 'Graft position, osteolysis, nerve', 'info']),
    dodont(['Use light traction and padding', 'Place the posterior portal for a high angle to the glenoid', 'Give an antibiotic before the incision'], ['Put a pain pump in the joint', 'Use heat without suction and cool fluid', 'Push a suture passer deep at 6 o’clock'])
  ],
  mistakes: [
    ['Pain pump or heat in the joint', 'Cartilage can melt away (chondrolysis). It starts with pain and loss of motion weeks later and cannot be fixed.', 'Do not infuse local anaesthetic into the joint. Use heat devices sparingly, with flow and suction (DeLee ch. 45).'],
    ['Going deep near 6 o’clock', 'The axillary nerve lies about 2.5 mm from the capsule and about 12 mm from the glenoid rim.', 'Put the lowest anchor and the suture passer with care. Do not use heat shrinkage there (DeLee ch. 47, AANA ch. 11).'],
    ['Letting stiffness settle in', 'Pain makes people guard the arm. Throwers feel even a small loss.', 'Plan the rehab before surgery, start it early, and release only if supervised rehab fails (DeLee ch. 50).']
  ],
  from: 'DeLee & Drez ch. 45, 47, 48, 49, 50, 51, 53 and 55; AANA The Shoulder ch. 1 to 6, 11 to 17, 19 to 21, 23 to 25.',
  refs: ['delee-4e-ch45', 'delee-4e-ch47', 'delee-4e-ch48', 'delee-4e-ch49', 'delee-4e-ch50', 'delee-4e-ch51', 'delee-4e-ch53', 'delee-4e-ch55', 'aana-shoulder-ch1', 'aana-shoulder-ch2', 'aana-shoulder-ch5', 'aana-shoulder-ch11', 'aana-shoulder-ch17', 'aana-shoulder-ch20'],
  verify: [
    'There is no chapter on shoulder arthroscopy complications in the books we have. The numbers are gathered from the complication sections of many chapters and come from different studies, so they cannot be added up or compared.',
    'Nerve distances differ between studies. The axillary nerve is 12.4 mm from the rim at 6 o’clock in DeLee ch. 47. AANA ch. 11 gives 10 mm for the posterior branch and 12.4 to 18 mm for the teres minor branch. DeLee ch. 48 quotes 3.2 mm from the inferior capsule, and ch. 47 and AANA ch. 11 both say 2.5 mm. We show them as written.',
    'Infection is under 2% in DeLee ch. 50 and 0.2 to 0.3% in the cuff repair series quoted in AANA ch. 5. Different groups of patients.',
    'DeLee ch. 45 says the blood pressure and the pump pressure should be within 49 mm Hg. This number looks odd and is also on the positioning page. We have not seen the original.',
    'Latarjet figures are from one senior author’s 500 cases. SLAP and biceps tenodesis rates are from small series.',
    'Heat and chondrolysis: DeLee ch. 45 says cartilage cells die at 45°C and devices run above 100°C. Both facts are quoted from other studies we did not open.'
  ],
  parts: [
    { id: 'big', title: 'The big picture', blocks: [
      quickFig('scopy-sh-aa2_17', 'A glenoid rim fracture through old anchor holes after a new injury. Many close holes weaken the bone.', A2('2-17', '27')),
      facts(
        ['Shoulder arthroscopy is very safe. The overall complication rate is 4.5 to 10.5%.', 'DeLee ch. 50.'],
        ['Most problems are loss of motion, infection, a nerve injury, chondrolysis and a blood clot. Failure of the repair is the other common one.', 'DeLee ch. 50.'],
        ['Infection is under 2% and deep infection is rare. A dose of antibiotic before the cut is advised.', 'DeLee ch. 50.'],
        ['A clot in the leg is rare after shoulder arthroscopy (0.08% in one review, a tenth of that after shoulder replacement). No firm advice exists. One group gives aspirin for 2 weeks. Another says leg pumps for everyone and drugs for high-risk patients (an interscalene block, a long operation, or a clotting problem).', 'DeLee ch. 45 and ch. 50.'],
        ['In throwers the two common problems are stiffness and failure of treatment. Even a small loss of motion matters to them.', 'DeLee ch. 50.'],
        ['Anchors and knots: a big knot can scratch the cartilage and the patient may complain of a squeaky shoulder. Use mattress sutures or alternate with simple ones to keep the knots away from the joint edge.', 'AANA ch. 2.'],
        ['Many anchors close together weaken the glenoid. Keep them apart and use implants with narrow drill holes.', 'AANA ch. 2.']
      ),
      fig('scopy-sh-aa2_18', 'Cysts in the glenoid around anchors. They can be a problem if revision is needed.', A2('2-18', '27')),
      facts(
        ['A painful or cystic glenoid around anchors: X-ray, 3D CT and a test for hidden infection. Debridement and removal of the hardware is rare and used only if symptoms need it.', 'AANA ch. 2.'],
        ['Metal anchors: they can move into the joint and spoil the MRI. Early absorbable anchors (polylactic acid) have been linked with rare early absorption, bone loss, synovitis, cysts and loose fragments. New materials are said to be better but are not proven.', 'DeLee ch. 47.'],
        ['If a patient has pain, stiffness or catching and is not progressing, think of an implant reaction.', 'DeLee ch. 47.'],
        ['Knots can tangle. Keep only the two working strands in the cannula. A modern suture is so strong that the anchor can pull out of osteoporotic bone before the suture breaks.', 'AANA ch. 1.']
      ),
      link('/topic/scopy-sutures-anchors-guide', 'Sutures and anchors', 'Types and how to choose'),
      link('/topic/scopy-shoulder-positioning-guide', 'Shoulder positioning', 'Beach chair and lateral steps')
    ] },
    { id: 'setup', title: 'Position, heat and fluid', blocks: [
      table('Position', ['Position', 'Problem', 'How to lower the risk'], [
        ['Lateral', 'About 10% have a brief nerve palsy, mostly gone in 48 hours. It is thought to be traction on the brachial plexus', 'No more than 15 to 20 lb of traction. Axillary roll under the down arm. Keep the neck neutral. In a cadaver study, 45° of forward flexion with 0° or 90° of abduction gave the best view and the least strain on the plexus'],
        ['Beach chair', 'Nerve injury (skin nerves of the neck) from the head rest. Rare reports of brain and cord damage when the blood pressure is lowered', 'Padded head rest, avoid neck flexion. Measure the blood pressure on the other arm and keep the pump pressure close to the systolic pressure']
      ], 'Source: DeLee & Drez ch. 45 and ch. 50.'),
      facts(
        ['Heat: cartilage cells can die at 45°C. Heat devices run above 100°C. Use them mainly for bleeding, not for debridement.', 'DeLee ch. 45.'],
        ['The old use of heat to shrink the capsule gave many complications, including chondrolysis and axillary nerve injury. Avoid it.', 'DeLee ch. 45 and ch. 47.'],
        ['Chondrolysis is the melting of the cartilage of the head and the glenoid. Pain and stiffness begin weeks or months after surgery. X-rays show narrowing of the joint space and cysts under the cartilage, without spurs.', 'DeLee ch. 45.'],
        ['It has been reported after heat, after contrast injected into the joint, and most of all after a local anaesthetic infusion into the joint. In one review of 375 shoulders, 13% had it. It was more common in young patients, with anchors in the glenoid, and every one had a pain pump.', 'DeLee ch. 45.'],
        ['So: do not use a pain pump in the joint. Heat needs suction and a cool fluid.', 'DeLee ch. 45 and ch. 55.'],
        ['Visibility and swelling: keep the systolic pressure at 90 to 100 mm Hg if it is safe and the pump at about 60 mm Hg, with short rises to 75 mm Hg. High pump pressure swells the shoulder.', 'DeLee ch. 45.']
      ),
      warn('Epinephrine in the fluid helps the view. Some lab studies suggest it may harm cartilage, so the authors use the weakest mixture (DeLee ch. 45).'),
      link('/topic/scopy-fluid-guide', 'Fluid and pumps', 'Pressure and flow'),
      link('/topic/scopy-stiff-shoulder-guide', 'Stiff shoulder', 'Stages and capsular release')
    ] },
    { id: 'nerves', title: 'Nerve danger map', blocks: [
      table('Where the nerves are', ['Nerve', 'Where it is close', 'What puts it at risk'], [
        ['Axillary', 'Lowest part of the glenoid at 6 o’clock. About 2.5 mm from the capsule. About 10 to 18 mm from the glenoid rim. Also about 5 cm lateral to the acromion', 'Suture passer pushed too deep, the lowest anchor, heat shrinkage, a deep front-lower portal, an inferior capsule release. Seven axillary palsies after MDI surgery were reported and all recovered'],
        ['Suprascapular', 'About 18 mm from the middle of the back of the glenoid rim. About 29 mm from the 7 o’clock portal on average. Spinoglenoid notch', 'A posterior portal at 7 o’clock in the wrong place. A long superior screw in a Latarjet. Cuff releases more than 1.5 cm medial to the glenoid'],
        ['Posterior circumflex humeral artery', 'About 39 mm from the 7 o’clock portal on average', 'The same 7 o’clock portal'],
        ['Musculocutaneous and brachial plexus', 'Plexus as near as 5 mm to the glenoid rim. Below and medial to the coracoid', 'Portals medial and below the coracoid. A front-lower portal. Retractors on the scapular neck. A blunt rod pushed through the subscapularis'],
        ['Dorsal scapular nerve and artery, spinal accessory nerve, pleura', 'Edge of the scapula', 'Scapulothoracic portals less than 3 cm medial to the scapular border, or above the scapular spine. Keep instruments parallel to the chest wall']
      ], 'Source: DeLee & Drez ch. 47, 48 and 50; AANA The Shoulder ch. 3, 5, 6, 11, 16, 17 and 23.'),
      facts(
        ['About 0.2 to 3% of shoulder arthroscopies have nerve symptoms.', 'AANA ch. 11.'],
        ['The front-lower portal has the greatest nerve risk.', 'DeLee ch. 50.'],
        ['For a cuff slide or release, do not go more than 1.5 cm medial to the glenoid. Stop when you see the fatty layer around the scapular spine.', 'AANA ch. 6.'],
        ['A posterior portal that gives a high angle to the glenoid (over 30°) avoids a low tangential drill hole and damage to the cartilage.', 'DeLee ch. 47.']
      ),
      remember(['Axillary at 6, suprascapular behind, plexus below the coracoid', 'Three places to think of before every portal.']),
      link('/topic/scopy-shoulder-anatomy-guide', 'Shoulder anatomy for the arthroscopist', 'Nerves and structures'),
      link('/topic/scopy-cuff-mobilise-guide', 'Cuff mobilisation', 'Releases and slides')
    ] },
    { id: 'byop', title: 'Problems by operation', blocks: [
      table('Instability operations', ['Operation', 'Main problems'], [
        ['Anterior Bankart', 'Recurrence is the commonest: about 10% in a best-guess estimate (DeLee ch. 46). Risk factors: young age, bone loss, contact sport, loose joints, male. Stiffness is less common. Hardware knots, glenoid cysts and rim fracture through old anchor holes (AANA ch. 2)'],
        ['Revision Bankart', 'Recurrence 12.7% in a review of 16 articles and 349 patients. Loss of motion, deep infection and nerve injury (AANA ch. 4)'],
        ['HAGL repair', 'Stiffness from over-tightening, and axillary nerve injury from front-lower or deep portals (AANA ch. 3)'],
        ['Bony Bankart', 'Poor reduction and fixation. Breaking the fragment, poor fixation, cartilage damage while drilling (AANA ch. 13)'],
        ['Remplissage', 'Loss of motion is the main concern (AANA ch. 10)'],
        ['Posterior Bankart', 'Recurrence 3 to 20%. Stiffness (loss of internal turn) is likely under-reported (AANA ch. 21). Cartilage damage from a low drill angle (DeLee ch. 47)'],
        ['Capsular plication, MDI', 'Axillary nerve. Transient nerve palsies reported and recovered (AANA ch. 11, DeLee ch. 48)'],
        ['Panlabral repair', 'Stiffness needing surgery in 2 to 5%. Recurrence 5 to 11% (AANA ch. 24)'],
        ['Latarjet', 'Haematoma. Infection, mostly P. acnes. Transient suprascapular palsy from a long top screw, one axillary palsy in 500. Graft position (too high, too low, too medial, or too lateral, which is the worst). Osteolysis, nonunion, stiffness if done within 10 days of a dislocation or with chondral loss (AANA ch. 17). Hardware breakage or pain, fibrous union or migration (DeLee ch. 46)'],
        ['Bone block', 'Damage to the nerves and vessels behind. Graft fracture, wrong screw direction or length, glenoid cartilage damage (AANA ch. 16)']
      ], 'Source: as listed. Rates come from different studies and cannot be compared.'),
      table('Cuff, biceps, SLAP and stiff shoulder', ['Operation', 'Main problems'], [
        ['Cuff repair', 'Re-tear 12 to 94%. Stiffness 2 to 7%: more likely with a single tendon repair, a partial articular-sided avulsion repair, calcific tendinitis, a labral repair at the same time, or adhesive capsulitis before (AANA ch. 5). Too tight a repair can fail at the medial row, so look at the muscle-tendon junction (AANA ch. 12). Poor bone: greater tuberosity fracture from badly placed lateral anchors (AANA ch. 12)'],
        ['Transtendon partial tear repair', 'Stiffness, long pain, failure to heal, a defect at the mattress row, construct failure (AANA ch. 20)'],
        ['Subscapularis', 'Missed tear, re-tear and adhesions. Axillary nerve when freeing adhesions in the front. Risks of re-tear: poor compliance, low vitamin D, poor bone (AANA ch. 19, DeLee ch. 53)'],
        ['Greater tuberosity fracture', 'Loss of reduction, suture cut-out and anchor pull-out (AANA ch. 22)'],
        ['SLAP repair', 'Persisting pain, arthrofibrosis, regional pain syndrome, infection (AANA ch. 25). Loose hardware, cuff defects where a portal crossed the tendon, cartilage damage, stiffness and weak return to sport (DeLee ch. 49). Over age 40, a biceps tenodesis may be better (DeLee ch. 49)'],
        ['Biceps tenodesis', 'Popeye sign in 4 of 46 (8.6%) and groove pain in 3 (6.5%) in one author series (AANA ch. 14). Wound infection, clot, haematoma, fracture through the humeral tunnel, reaction to an absorbable screw, failed tenodesis. The commonest is long pain from tenosynovitis of the biceps sheath (DeLee ch. 51)'],
        ['Stiff shoulder release', 'Stiffness again, front dislocation, axillary nerve palsy (AANA ch. 15). Force can fracture the humerus, dislocate the head, tear the cuff or labrum and stretch the plexus; entry through a thick capsule can scratch the cartilage (DeLee ch. 55)']
      ], 'Source: as listed. Rates come from different studies and cannot be compared.'),
      link('/topic/scopy-cuff-repair-guide', 'Cuff repair', 'Steps and pitfalls'),
      link('/topic/scopy-instability-repair-guide', 'Bankart repair', 'Steps and pitfalls'),
      link('/topic/scopy-slap-guide', 'SLAP lesions', 'Repair or tenodesis'),
      link('/topic/scopy-biceps-guide', 'Biceps tenotomy and tenodesis', 'Steps and pitfalls'),
      link('/topic/scopy-ac-joint-guide', 'AC joint repair', 'Loss of reduction and hardware')
    ] },
    { id: 'plan', title: 'What to do when it goes wrong', blocks: [
      table('First moves', ['Problem', 'First move'], [
        ['Stiffness', 'A clear rehab plan and supervised therapy. Most improve without surgery. A selective release is sometimes needed (DeLee ch. 50). See the stiff shoulder page'],
        ['Re-tear or recurrence', 'Re-assess the patient and the cause. Try non-operative care first. Some patients will do well without a second operation (DeLee ch. 50)'],
        ['Pain, swelling and fever', 'Think of infection. For a late cyst or pain near anchors do X-ray, 3D CT and a test for hidden infection (AANA ch. 2). In a Latarjet the organism is often P. acnes (AANA ch. 17)'],
        ['Nerve palsy', 'Most brief palsies of positioning settle in 2 days and most portal and surgery palsies recover. Look at the cause: a long screw may need to be changed to a shorter one (AANA ch. 17)'],
        ['Joint pain and narrowing months later', 'Chondrolysis. Stop any infusion and stay off heat. No cure is described in these chapters (DeLee ch. 45)']
      ], 'Source: DeLee & Drez ch. 45 and 50; AANA The Shoulder ch. 2 and 17.'),
      pearl('Plan the rehab before the operation. A written and consistent plan is the best protection against stiffness, and it is the athlete’s biggest fear (DeLee ch. 50).')
    ] }
  ]
});
