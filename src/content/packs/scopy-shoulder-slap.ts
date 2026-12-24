import { cards, dodont, facts, fig, how, link, pack, pearl, quickFig, remember, sequence, table, warn } from './kit';
import { AANA_SHOULDER_FIG as AA } from '../courtesy';

const A25 = (f: string, pg: string) => AA(25, 'Romeo AA, Chalmers PN, Mellano CR', f, pg);
const D49 = (f: string, pg: string) => `Courtesy: DeLee JC, Drez D Jr, Miller MD (eds). DeLee & Drez’s Orthopaedic Sports Medicine, 4th ed (Elsevier, 2015), chapter 49 (Weber SC), Fig. ${f}, p. ${pg}.`;

/* ------------------------------------------------------------------ S27 */
export const scopySlap = pack({
  id: 'scopy-slap-guide', title: 'SLAP Lesions: Repair or Tenodesis', place: 'scopyShoulderBiceps', updated: '2026-12-24',
  summary: 'Which SLAP tears are real, who needs a repair, who needs a biceps tenodesis, and how a repair is done',
  aliases: ['SLAP tear', 'SLAP repair', 'superior labrum anterior posterior', 'Snyder classification', 'type II SLAP', 'peel-back', 'knotless SLAP repair', 'portal of Wilmington', 'trans-rotator cuff portal', 'paralabral cyst', 'biceps anchor', 'labral tape'],
  badges: ['DeLee & Drez ch. 49', 'AANA Shoulder ch. 25'],
  basis: 'DeLee & Drez ch. 49 (Weber: SLAP tears) and AANA The Shoulder ch. 25 (Romeo, Chalmers, Mellano: SLAP repair)',
  tagline: 'SLAP tears are real but rare. Repair a young, active patient with a clear story. Think biceps tenodesis in an older patient.',
  stats: [
    ['Under 30–40', 'Repair is for young active patients. Over 40: think tenodesis', 'warn', 'AANA ch. 25 (under 30 best, 30 to 40 relative). DeLee ch. 49 (over 40: tenodesis).'],
    ['≈2/3', 'Of elite athletes return to the same level after repair', 'info', 'AANA ch. 25. DeLee ch. 49 quotes lower figures (31% in one baseball series).'],
    ['4.5 months', 'Pitchers start throwing. Mound at 6 months', 'info', 'AANA ch. 25 (authors’ plan).']
  ],
  look: [
    ['Overhead athlete or a traction or fall injury, pain with overhead work, catching, popping', 'DeLee ch. 49 and AANA ch. 25.'],
    ['Pain in the biceps groove or at the front: treat biceps first', 'AANA ch. 25.']
  ],
  act: [
    ['Rehab first. Almost everyone starts without surgery', 'DeLee ch. 49: a high success rate; AANA ch. 25.'],
    ['Make sure history, tests and imaging agree. Look at the labrum on arthroscopy with a probe', 'AANA ch. 25.'],
    ['Repair with suture anchors in a young athlete. Tenodesis if older, revision or type IV', 'DeLee ch. 49.']
  ],
  flags: [
    ['MRI report alone (“possible SLAP”)', 'DeLee ch. 49 and AANA ch. 25: not a reason for surgery.'],
    ['Stiffness after repair: 78% in one failed-repair series', 'DeLee ch. 49 (Katz et al.).'],
    ['Anchor or suture placed in front of the biceps root', 'AANA ch. 25: tightens the interval, loses outward turn.']
  ],
  numbers: ['SLAP repairs were 3.3 to 4.7% of cases in the first series. Over 11% of candidates in a US board survey (DeLee ch. 49).', 'MR arthrogram: sensitivity 91%, specificity 89% (AANA ch. 25).', 'O’Brien test: sensitivity 47 to 78%, specificity 11 to 73% (AANA ch. 25).'],
  key: [
    ['Rehab first. Surgery only if the story, the tests and the scan all fit.', 'DeLee ch. 49 and AANA ch. 25.'],
    ['A normal gap in the labrum is common. Probe it and look for a worn or red base.', 'DeLee ch. 49: granulation tissue is a sign of a real lesion.'],
    ['Young and active: repair. Over 40 or a failed repair: tenodesis.', 'DeLee ch. 49 and AANA ch. 25.']
  ],
  glance: [
    sequence('Deciding on a SLAP lesion', 'Overhead or traction injury, pain, mechanical symptoms', 'Rehab and treat other causes', 'Exam and MRI arthrogram agree', 'Scope: probe the labrum, look for a worn base', 'Under 40: repair with anchors', 'Over 40, failed repair or type IV: biceps tenodesis'),
    cards('Snyder types (DeLee ch. 49, Fig. 49-1)', ['Layers', 'Type I', 'Fraying. Biceps firmly attached. Debride', 'ok'], ['Anchor', 'Type II', 'Labrum and biceps pulled off the glenoid. Repair or tenodesis', 'op'], ['Layers', 'Type III', 'Bucket-handle tear. Biceps attached. Debride if small', 'info'], ['Ban', 'Type IV', 'Tear runs into the biceps. Tenodesis or repair', 'warn']),
    dodont(['Probe the labrum', 'Put anchors behind the biceps root', 'Tell athletes return to sport is not certain'], ['Operate on the MRI report alone', 'Put anchors or stitches in front of the biceps root', 'Treat a tear found by chance in a pain-free story'])
  ],
  mistakes: [
    ['Repairing a type II tear found by chance', 'Many labral clefts are normal. Even experts disagree on which tears matter.', 'Repair only if the history and exam fit (AANA ch. 25, DeLee ch. 49).'],
    ['Repairing an older patient’s tear', 'Labral wear increases with age. Repairs in patients older than 40 did poorly and often had other pain sources.', 'Consider a biceps tenodesis (DeLee ch. 49, AANA ch. 25).'],
    ['Putting an anchor or stitch in front of the biceps', 'It tightens the rotator interval and limits outward turn.', 'Keep anchors at and behind the biceps root (AANA ch. 25).']
  ],
  from: 'DeLee & Drez ch. 49 (Weber SC); AANA The Shoulder ch. 25 (Romeo AA, Chalmers PN, Mellano CR).',
  refs: ['delee-4e-ch49', 'aana-shoulder-ch25'],
  verify: [
    'Age limits differ. AANA ch. 25: repair for under 30, relative at 30 to 40. DeLee ch. 49: over 40 is better served by tenodesis. We show both.',
    'Return to sport differs. AANA ch. 25: about two thirds of elite athletes. DeLee ch. 49 quotes 87% (Burkhart and Morgan), 48% with tacks, 31% across a baseball organisation and 84% at one centre after 12 months. We did not open the original papers.',
    'The DeLee ABOS Part II figures (pain absent 26.3%, normal function 13.1%, excellent 40.1%) are self-reported by candidates and were not checked.',
    'Types V to X of the extended classification are only partly described in the chapters. We show types I to IV, and VI to VIII in one line.',
    'We did not describe the tenodesis technique on this page. See the biceps page when it is live. Rehab times are the authors’ own plans.',
    'The AANA ch. 25 technique uses named brand implants. We removed the brand names.'
  ],
  parts: [
    { id: 'types', title: 'Types and who gets what', blocks: [
      quickFig('scopy-sh-dl49_1', 'The original Snyder types of SLAP lesion. A: type I, frayed superior labrum with the biceps attached. B: type II, labrum and biceps detached from the glenoid. C: type III, bucket-handle tear with the biceps attached. D: type IV, tear runs up into the biceps.', D49('49-1', '544')),
      table('Snyder types and the usual plan', ['Type', 'What', 'Usual plan'], [
        ['I', 'Worn, frayed labrum. Biceps firmly attached', 'Debride if it is the cause (DeLee ch. 49)'],
        ['II', 'Labrum and biceps root pulled off the bone', 'Repair in a young active patient; tenodesis if older (both books)'],
        ['III', 'Bucket-handle tear. Biceps attached', 'Debride. Repair only a large tear with a good blood supply (AANA ch. 25)'],
        ['IV', 'Tear runs into the biceps tendon', 'Tenodesis is often chosen (DeLee ch. 49)']
      ], 'Source: DeLee & Drez ch. 49 and AANA The Shoulder ch. 25.'),
      facts(
        ['AANA ch. 25 also lists type VI (biceps avulsion with an unstable flap), type VII (extends below the middle glenohumeral ligament) and type VIII (extends to the back).', 'AANA ch. 25.'],
        ['SLAP lesions are uncommon. The first series put repairs at 3.3% and then 4.7% of cases. Some call them “the plica of the shoulder”.', 'DeLee ch. 49.'],
        ['The US repair rate is far higher than in Europe. Up to 35% of community MRI reads called a labral tear or a possible tear.', 'DeLee ch. 49.']
      ),
      link('/topic/scopy-biceps-slap-exam-guide', 'Biceps and SLAP examination', 'O’Brien, Speed, Yergason and the others'),
      link('/topic/scopy-labrum-mri-guide', 'Labrum on MRI', 'Tear or normal cleft')
    ] },
    { id: 'decide', title: 'Who needs surgery', blocks: [
      facts(
        ['Typical history: an overhead or throwing injury, a traction injury, or a fall on the outstretched arm. The “peel-back” comes from a tight front capsule.', 'DeLee ch. 49 and AANA ch. 25.'],
        ['After age 40 SLAP lesions are less common. Other problems often cause the pain.', 'DeLee ch. 49.'],
        ['Overuse below shoulder height rarely causes a labral tear. Treat a positive MRI in this group with suspicion.', 'DeLee ch. 49.'],
        ['No clinical test is reliable. The O’Brien test has the highest sensitivity (47 to 78%), but specificity is low (11 to 73%). Speed and Yergason find biceps disease, not a SLAP tear.', 'AANA ch. 25.'],
        ['MRI needs a closed scanner of at least 1.5 T. MR arthrogram: sensitivity 91%, specificity 89%. A signal that follows the curve of the glenoid cartilage is usually a normal variant.', 'AANA ch. 25.'],
        ['Start with therapy. Blaine et al. had a high success rate with it. Use selective injections to find the real pain source.', 'DeLee ch. 49.'],
        ['Surgery if mechanical symptoms or all non-operative care has failed, and history, exam and MRI agree.', 'AANA ch. 25.']
      ),
      fig('scopy-sh-aa25_1', 'MRI, coronal, T2 fat-suppressed: SLAP tear with signal inside the labrum and a paralabral cyst.', A25('25-1', '299')),
      fig('scopy-sh-dl49_4', 'MR arthrograms. Dye leaks under the biceps attachment in four cases (arrowheads). This can show a type II SLAP lesion.', D49('49-4', '546')),
      table('Repair or tenodesis?', ['Patient', 'Choice'], [
        ['Young, active, clear type II', 'Suture-anchor repair'],
        ['Over 40', 'Biceps tenodesis (DeLee ch. 49)'],
        ['Failed SLAP repair, or type IV', 'Tenodesis (DeLee ch. 49)'],
        ['Low demand', 'Biceps tenotomy is quick but can leave a painful deformity (DeLee ch. 49)'],
        ['Cuff tear, arthritis, biceps instability, tendinitis', 'Relative reasons not to repair (AANA ch. 25)']
      ], 'Source: DeLee & Drez ch. 49; AANA The Shoulder ch. 25.'),
      warn('An MRI report of a “possible SLAP lesion” is never an indication for surgery on its own.')
    ] },
    { id: 'scope', title: 'Seeing a real lesion', blocks: [
      facts(
        ['Move the arm through its range to look for peel-back and internal impingement. Probe the labrum. If it lifts off the glenoid and the base is torn, it is a real SLAP lesion.', 'AANA ch. 25.'],
        ['Granulation tissue at the base of the labrum is a specific sign. Types III and IV are easy to see. Types I and II are hard.', 'DeLee ch. 49.'],
        ['A type II tear found by chance, with no matching history, should be left alone.', 'AANA ch. 25 (senior author).']
      ),
      fig('scopy-sh-dl49_5', 'A type II SLAP lesion. Synovitis behind the labrum shows trauma (arrow). Granulation tissue is a sign of a real lesion.', D49('49-5', '547')),
      fig('scopy-sh-dl49_6', 'A flap-type SLAP lesion seen from the back portal. The flap is attached behind (arrow).', D49('49-6', '547')),
      fig('scopy-sh-dl49_7', 'A type IV SLAP lesion with a tear into the substance of the biceps tendon.', D49('49-7', '547')),
      fig('scopy-sh-aa25_3', 'A SLAP tear with posterior extension.', A25('25-3', '301')),
      fig('scopy-sh-aa25_4', 'The labrum is lifted off the glenoid with the shaver to prove the tear.', A25('25-4', '302'))
    ] },
    { id: 'repair', title: 'Repair step by step', blocks: [
      fig('scopy-sh-aa25_2', 'Portals. 1 back; 2 mid-front, in the interval; 3 front-top, in the interval; 4 usual trans-cuff SLAP portal; 5 side portal for subacromial work; 6 portal of Wilmington; 7 Neviaser.', A25('25-2', '301')),
      how(
        ['Set-up', 'Beach chair or side position. The senior author prefers the side position with 10 lb of longitudinal and abduction traction, arm 30 to 40° abducted and 20° flexed.', 'AANA ch. 25.'],
        ['Look first', 'Exam under anaesthesia: motion, laxity, sulcus. Back portal 2 cm medial and 1 cm distal to the back corner of the acromion. Check peel-back and internal impingement.', 'AANA ch. 25.'],
        ['Front portal', 'Outside-in through the interval, a little higher than for a Bankart repair, so suture passers fit.', 'AANA ch. 25.'],
        ['Plan', 'If the tear reaches back to the mid-glenoid, repair the back first, then move forward to the biceps root.', 'AANA ch. 25.']
      ),
      fig('scopy-sh-aa25_5', 'The glenoid bone bed is prepared before the labral repair.', A25('25-5', '303')),
      how(
        ['Bone bed', 'Burr or shaver from the front portal. Start the burr off the bone with the teeth facing medial, to protect the cartilage.', 'AANA ch. 25.'],
        ['Anchor portal', 'The front cannula cannot reach the right angle. Add an accessory portal: a second portal in the interval, a trans-cuff portal at the “deadman’s angle” (45° to the glenoid) through a small 5 mm cannula, or the portal of Wilmington, 1 cm front and 1 cm lateral to the back corner of the acromion.', 'AANA ch. 25.']
      ),
      fig('scopy-sh-aa25_6', 'A shuttling suture is passed under the labrum from the front-top portal.', A25('25-6', '304')),
      fig('scopy-sh-aa25_7', 'The shuttling suture is retrieved through the same front-top portal.', A25('25-7', '305')),
      fig('scopy-sh-aa25_8', 'The shuttling stitch pulls the broad labral tape back through, giving a simple stitch.', A25('25-8', '305')),
      fig('scopy-sh-aa25_9', 'A second shuttling suture is passed for a mattress stitch.', A25('25-9', '305')),
      fig('scopy-sh-aa25_10', 'The tape is passed so that both free ends lie at the joint surface.', A25('25-10', '306')),
      fig('scopy-sh-aa25_11', 'The portal of Wilmington is used for drilling the anchor hole.', A25('25-11', '306')),
      fig('scopy-sh-aa25_12', 'The portal of Wilmington is used for inserting the anchor.', A25('25-12', '307')),
      fig('scopy-sh-aa25_13', 'Cutting the suture.', A25('25-13', '308')),
      fig('scopy-sh-aa25_14', 'The completed repair. Extra simple stitches were added behind the knotless mattress.', A25('25-14', '308')),
      how(
        ['Knotless order', 'Pass the suture under the labrum first, then drill, thread the suture through the anchor outside the body, then insert the anchor. Keep both limbs on the same side of the biceps so the tendon is not caught.', 'AANA ch. 25.'],
        ['Drill', 'Put the drill sleeve off the joint edge and drill at 45° to the glenoid. Too shallow leaves a prominent anchor that rubs the humeral head.', 'AANA ch. 25.'],
        ['Knotted order', 'Anchor first, then pass the suture, then tie. Keep the knot stack medial, away from the cartilage.', 'AANA ch. 25.'],
        ['Limits', 'A mattress stitch gives a better labral bumper. No evidence that it is stronger than a simple stitch.', 'AANA ch. 25.'],
        ['Do not', 'Do not put an anchor or stitch in front of the biceps root.', 'AANA ch. 25.']
      ),
      remember(['Look, bleed, bridge, drill 45°, anchor, behind the biceps', 'The order of a SLAP repair.']),
      pearl('Tacks were used at first. They were largely given up because of complications. Suture anchors are now the standard (DeLee ch. 49).')
    ] },
    { id: 'old', title: 'DeLee’s technique (knotted anchor)', blocks: [
      fig('scopy-sh-dl49_8', 'The superior glenoid is debrided in preparation for the anchor.', D49('49-8', '548')),
      fig('scopy-sh-dl49_9', 'Anchor insertion into the prepared bed of the superior glenoid.', D49('49-9', '548')),
      fig('scopy-sh-dl49_10', 'Sutures are retrieved out of the front-top cannula, ready for knots.', D49('49-10', '548')),
      fig('scopy-sh-dl49_11', 'The final repair.', D49('49-11', '548')),
      facts(
        ['Make a front-top portal with a spinal needle. Enter just in front of the supraspinatus, in the interval.', 'DeLee ch. 49 (author’s technique).'],
        ['Burr the superior glenoid to bleeding bone. Pass a permanent No. 2 suture through the root of the biceps anchor with a spinal needle. Thread an anchor on the inside limb and push it into the drilled hole. Retrieve the sutures out of the front-top cannula and tie.', 'DeLee ch. 49.'],
        ['The author prefers a biceps tenodesis for most patients over 40.', 'DeLee ch. 49.']
      )
    ] },
    { id: 'after', title: 'After surgery, results, complications', blocks: [
      table('Rehab after SLAP repair (AANA ch. 25, authors’ plan)', ['When', 'What'], [
        ['0 to 4 weeks', 'Sling. Gentle supervised motion. No internal turn behind the back, no outward turn behind the head, no resisted flexion'],
        ['4 weeks', 'Goal: 90° flexion and 20° outward turn'],
        ['6 weeks', 'Isometric strength for the cuff and shoulder-blade muscles'],
        ['8 weeks', 'Goals: 140° flexion, 40° outward turn, 60° abduction, internal turn to the waist. Light weights'],
        ['12 weeks', 'Eccentric strengthening'],
        ['4.5 months', 'Pitchers begin a throwing programme'],
        ['6 months', 'Throwing from the mound']
      ], 'Source: AANA The Shoulder ch. 25. DeLee ch. 49 says return to play is often delayed up to 12 months.'),
      table('What is reported', ['Study', 'Result'], [
        ['Burkhart and Morgan (short term)', '87% returned to sport'],
        ['Repair with tacks (Cohen)', '14 of 29 (48%) returned to sport'],
        ['One baseball organisation, many surgeons', '31% returned'],
        ['One centre, single surgeon', '84% returned after 12 months'],
        ['US board candidates (Weber)', 'Pain absent 26.3%, normal function 13.1%, complications 4.4%'],
        ['Failed SLAP repair (Weber, 24 patients)', '14 had cartilage injury, 10 were stiff, 6 had loose hardware (4 tacks). UCLA score 29.2 (fair)'],
        ['Failed SLAP repair (Katz)', 'Stiffness 78%, prominent hardware 19%, 68% satisfied with the revision']
      ], 'Source: DeLee & Drez ch. 49. Numbers are as quoted in the chapter.'),
      facts(
        ['Complications: persistent pain, loose hardware, cuff damage at a trans-cuff portal, cartilage injury, stiffness, synovitis, complex regional pain, infection.', 'DeLee ch. 49 and AANA ch. 25.']
      ),
      warn('Plan the repair only if the reward is greater than the risk. Tell the patient that return to sport is not certain.')
    ] }
  ]
});
