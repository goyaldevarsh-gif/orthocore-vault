import { cards, dodont, facts, fig, how, link, p, pack, pearl, quickFig, remember, sequence, table, warn } from './kit';
import { AANA_SHOULDER_FIG as AA } from '../courtesy';

const A2 = (f: string, pg: string) => AA(2, 'Song FS, Abrams JS', f, pg);
const A3 = (f: string, pg: string) => AA(3, 'Mallo GC, Golijanin P, Doran M, Provencher MT', f, pg);
const A10 = (f: string, pg: string) => AA(10, 'Faulkner ND, Driscoll MD, Getelman MH', f, pg);

/* ------------------------------------------------------------------ S23 */
export const scopyInstabilityChoose = pack({
  id: 'scopy-instability-choose-guide', title: 'Front Instability: Choosing the Operation', place: 'scopyShoulderInstab', updated: '2026-12-23',
  summary: 'Surgery or not, then Bankart repair, Bankart with remplissage, or a bone procedure: the scores and measurements that decide',
  aliases: ['anterior shoulder instability', 'instability severity index score', 'ISIS score', 'glenoid track', 'on track off track', 'Hill-Sachs lesion', 'engaging Hill-Sachs', 'inverted pear glenoid', 'glenoid bone loss decision', 'Bankart or Latarjet', 'first time dislocation surgery', 'contact athlete shoulder'],
  badges: ['AANA Shoulder ch. 2, 4, 10', 'DeLee & Drez ch. 46'],
  basis: 'DeLee & Drez ch. 46 (anterior instability) · AANA The Shoulder ch. 2 (Song, Abrams), ch. 4 (Cole et al.) and ch. 10 (Faulkner et al.)',
  tagline: 'Age, sport and bone loss decide the operation. A soft-tissue repair fails when the glenoid or the humeral head has lost too much bone.',
  stats: [
    ['>6', 'ISIS score: recurrence about 70% after arthroscopic repair', 'danger', 'DeLee ch. 46 and AANA ch. 4 (Balg and Boileau).'],
    ['25%', 'Glenoid bone loss at or above this: bone procedure in the Di Giacomo plan', 'warn', 'AANA ch. 10, Table 10-2. Other sources use 20%.'],
    ['GT = 0.83 D − d', 'The glenoid track', 'info', 'AANA ch. 10: D is the normal lower glenoid width, d the bone lost.']
  ],
  look: [
    ['Age under 20, contact or overhead sport, loose joints', 'DeLee ch. 46 and AANA ch. 4: each adds to the ISIS score.'],
    ['Inverted pear glenoid on the monitor, or a Hill-Sachs that engages', 'DeLee ch. 46: signs of important bone loss.']
  ],
  act: [
    ['Add up the ISIS score and measure the bone with a 3D CT', 'AANA ch. 4 and ch. 2: CT with humeral head subtraction when bone loss is suspected.'],
    ['Work out whether the Hill-Sachs is on or off the track', 'AANA ch. 10.'],
    ['Pick the operation from the table, then talk it through with the patient', 'AANA ch. 10: above 20% glenoid bone loss, decide together with the patient (a trend to more recurrence, 21.4% against 6.1%, not significant). AANA ch. 4 lists over 20% as a contraindication to arthroscopic repair alone.']
  ],
  flags: [
    ['Glenoid loss above 20 to 25%', 'AANA ch. 4 and ch. 10: arthroscopic soft-tissue repair alone is not enough.'],
    ['Off-track Hill-Sachs with glenoid loss', 'AANA ch. 4: a contraindication to arthroscopic revision stabilisation.'],
    ['Poor capsule, voluntary dislocation', 'AANA ch. 4: contraindications.']
  ],
  numbers: ['ISIS ≤3: recurrence 5%. Above 6: 70% (AANA ch. 4).', 'Age under 20: recurrence 70–95% (DeLee ch. 46).', 'Inverted pear glenoid: failure 61% vs 4% (DeLee ch. 46).'],
  key: [
    ['Three questions: how old and how active, how much bone is gone, is the Hill-Sachs on track.', 'Our summary of DeLee ch. 46 and AANA ch. 10.'],
    ['A bad Hill-Sachs can be treated with remplissage. A bad glenoid needs bone.', 'AANA ch. 10, Table 10-2.'],
    ['Measure the bone before you pick the operation.', 'AANA ch. 2 and ch. 4.']
  ],
  glance: [
    sequence('Choosing the operation', 'Operate or not: age, sport, first or recurrent', 'Score: ISIS', 'Bone: 3D CT, glenoid loss and Hill-Sachs', 'On or off track', 'Pick the operation from the table'),
    cards('Bone loss plan (Di Giacomo, in AANA ch. 10)', ['Anchor', 'Glenoid <25%, on track', 'Bankart repair', 'ok'], ['Anchor', 'Glenoid <25%, off track', 'Bankart repair plus remplissage', 'op'], ['Layers', 'Glenoid ≥25%, on track', 'Latarjet', 'warn'], ['AlertTriangle', 'Glenoid ≥25%, off track', 'Latarjet, with or without a humeral procedure', 'danger']),
    dodont(['Use a 3D CT to measure bone', 'Check the Hill-Sachs against the glenoid track', 'Tell contact athletes the risk of failure'], ['Do a soft-tissue repair alone with big bone loss', 'Judge bone loss on a plain film only', 'Forget that a small Hill-Sachs can matter if the glenoid is short'])
  ],
  mistakes: [
    ['Repairing a Bankart lesion alone when there is big bone loss', 'Failure was up to 67% with major bone loss, and 89% with bone loss in a contact athlete.', 'Measure the bone. Use remplissage or a bone procedure as the plan says (AANA ch. 2 and ch. 10).'],
    ['Calling a Hill-Sachs “small” by its size alone', 'What matters is where it sits against the glenoid track. A small one can engage if the glenoid is short.', 'Calculate the track and the interval (AANA ch. 10).'],
    ['Using one score for every patient', 'The score is a guide. Books give different cut-offs.', 'Use the ISIS with imaging, sport and the patient’s wishes (DeLee ch. 46 and AANA ch. 4).']
  ],
  from: 'DeLee & Drez ch. 46; Song FS, Abrams JS, AANA ch. 2; Cole BJ et al., ch. 4; Faulkner ND et al., ch. 10.',
  refs: ['delee-4e-ch46', 'aana-shoulder-ch2', 'aana-shoulder-ch4', 'aana-shoulder-ch10'],
  verify: [
    'The ISIS cut-offs differ. AANA ch. 4: 3 or less = 5% recurrence, above 6 = 70%, and 4 to 6 is debated. DeLee ch. 46: 6 or less = 10%, above 6 = 70%. We show both.',
    'The size of glenoid loss that needs a bone procedure differs: above 10% in a revision (AANA ch. 4, Fig. 4-1), 15–20% debated and above 20% a contraindication to arthroscopic revision (AANA ch. 4), 25% in the Di Giacomo plan (AANA ch. 10), about 20% of glenoid length critical in a lab study (DeLee ch. 46). We show them all and give no single number.',
    'Burkhart and De Beer’s case series is described as 194 patients in AANA ch. 2 and 197 in AANA ch. 10. We did not open the original paper.',
    'DeLee ch. 46 says its clinic offers contact athletes under 20 either a Latarjet or an arthroscopic Bankart repair, after counselling. That is the authors’ own practice.',
    'The Hill-Sachs grading schemes (Rowe, Calandra, Flatow and Warner) are listed in AANA ch. 10 with the comment that none has been shown to guide treatment. DeLee ch. 46 says the same.'
  ],
  parts: [
    { id: 'whether', title: 'Surgery or not', blocks: [
      quickFig('scopy-sh-aa10_3', 'The glenoid track. I: the Hill-Sachs interval (HSI) is shorter than the track (GT), so the lesion is on track and cannot engage. II: the lesion reaches past the medial edge of the track, so it is off track and can engage.', A10('10-3', '111')),
      table('Risk of another dislocation by age (DeLee ch. 46)', ['Age at first dislocation', 'Recurrence'], [
        ['Under 20', '70–95% (about 90% in one classic study)'],
        ['20 to 30', '60–80%'],
        ['Over 40', '15–20% (10% in the classic study)'],
        ['Children with open growth plates', '100% in one series'],
        ['Over 60', '22% in one series']
      ], 'Source: DeLee & Drez ch. 46 (Provencher et al.), quoting McLaughlin, Rowe, Hovelius, Marans and Gumina.'),
      facts(
        ['After a first dislocation surgery is controversial. Pooled results show Bankart repair lowers recurrence at 2 to 10 years compared with a sling.', 'DeLee ch. 46: four randomised trials and two meta-analyses.'],
        ['An athlete with a first in-season dislocation, with bone loss under 25% and early in the season, can try therapy and a brace. In one study 75% returned to sport, 37% had another episode, and 53% had surgery in the end.', 'DeLee ch. 46.'],
        ['In contact sports surgery is usually needed. Open Bankart was the old standard. The authors now offer a Latarjet or an arthroscopic Bankart.', 'DeLee ch. 46.'],
        ['A trial comparing open and arthroscopic repair found failure in 22% of arthroscopic and 11% of open repairs.', 'AANA ch. 2 (Mohtadi et al.).'],
        ['Older patients: about 15% have a greater tuberosity fracture, 10% a cuff tear and 5% a nerve palsy. Fix a tuberosity fracture displaced more than 5 mm. Rule out a cuff tear in a suspected axillary nerve palsy.', 'DeLee ch. 46.']
      ),
      link('/topic/scopy-instability-exam-guide', 'Instability examination', 'Apprehension, relocation, load and shift'),
      link('/topic/scopy-labrum-mri-guide', 'Labrum on MRI', 'Bankart and its variants')
    ] },
    { id: 'score', title: 'The ISIS score', blocks: [
      table('Instability Severity Index Score (Balg and Boileau, as in DeLee ch. 46)', ['Factor', 'Points'], [
        ['Age 20 or under', '2'],
        ['Competitive sport', '2'],
        ['Contact sport or forced overhead sport', '1'],
        ['Loose joints (anterior or inferior)', '1'],
        ['Hill-Sachs lesion visible on the AP X-ray in outward turn', '2'],
        ['Loss of glenoid outline on the AP X-ray', '2'],
        ['Total', '10 at most']
      ], 'Source: DeLee & Drez ch. 46, Table 46-2 (Balg and Boileau).'),
      table('What the books say about the score', ['Score', 'DeLee ch. 46', 'AANA ch. 4'], [
        ['3 or less', '', 'Recurrence 5%'],
        ['6 or less', 'Recurrence 10%. Arthroscopic Bankart is acceptable', ''],
        ['4 to 6', '', 'Open or arthroscopic is debated'],
        ['Above 6', 'Recurrence 70%. The authors of the score advise an open Latarjet', 'Recurrence 70%. They advise an open bone block']
      ], 'Source: DeLee & Drez ch. 46 and AANA The Shoulder ch. 4.'),
      remember(['2 + 2 + 1 + 1 + 2 + 2', 'Young, competitive, contact, loose, Hill-Sachs, glenoid line.']),
      pearl('The score uses a plain X-ray. It does not replace a 3D CT when you suspect bone loss.')
    ] },
    { id: 'bone', title: 'Bone loss and the track', blocks: [
      fig('scopy-sh-aa10_1', 'How to find the glenoid track. GT = 0.83 D − d. D is the normal lower glenoid diameter and d is the width of bone lost. A2–B2 is the long axis of the glenoid.', A10('10-1', '110')),
      fig('scopy-sh-aa10_2', 'How to find the Hill-Sachs interval: HSI = HS + BB. HS is the width of the lesion and BB is the bony bridge between the lesion and the cuff attachment. L1 is the medial edge of the cuff footprint and L2 the medial edge of the lesion.', A10('10-2', '110')),
      table('Plan by bone loss and track (Di Giacomo, AANA ch. 10, Table 10-2)', ['Group', 'Glenoid defect', 'Hill-Sachs', 'Treatment'], [
        ['1', 'Under 25%', 'On track', 'Arthroscopic Bankart repair'],
        ['2', 'Under 25%', 'Off track', 'Bankart repair plus remplissage'],
        ['3', '25% or more', 'On track', 'Latarjet'],
        ['4', '25% or more', 'Off track', 'Latarjet, with or without a humeral procedure (bone graft or remplissage), depending on engagement after remplissage']
      ], 'Source: AANA The Shoulder ch. 10 (Faulkner et al.), quoting Di Giacomo et al.'),
      facts(
        ['The track is the zone where the glenoid meets the posterior head when the arm is out to the side, turned out and pulled back. It is about 83% of the lower glenoid diameter.', 'AANA ch. 10 (Itoi; Omori).'],
        ['Glenoid bone loss makes the track narrower. A lesion that reaches past the medial edge of the track is off track and can engage.', 'AANA ch. 10 and DeLee ch. 46.'],
        ['Measure on 3D CT with the humerus subtracted, or in the operating room with a calibrated probe.', 'AANA ch. 10.'],
        ['A lab study found a 6 mm glenoid defect (about 28% of the width, or 20% of the length) lost stability. An inverted pear glenoid on the monitor was seen at about 6.5 mm (29% of the width).', 'DeLee ch. 46 (Itoi; Lo, Parten and Burkhart).'],
        ['Many Hill-Sachs grading schemes exist (Rowe: mild 2 cm by 3 mm, moderate 4 cm by 3 mm to 1 cm, severe 4 cm by 1 cm or more; Flatow and Warner: under 20% unimportant, over 40% important). None has been shown to guide the surgery.', 'AANA ch. 10.'],
        ['In a revision, glenoid loss above 10% on 3D CT points to an open bone block. Above 20% is a contraindication to arthroscopic revision.', 'AANA ch. 4.']
      ),
      link('/topic/scopy-bone-loss-guide', 'Bone loss on imaging', 'How to measure glenoid and humeral loss'),
      warn('The Hill-Sachs on-track plan is a recent concept. DeLee ch. 46 says it has not yet been shown clearly in clinical use, though it is a good framework.')
    ] },
    { id: 'imaging', title: 'Imaging for the decision', blocks: [
      facts(
        ['X-rays: AP, glenoid view, scapular Y and axillary. Add the Stryker notch (Hill-Sachs), West Point (front lower glenoid rim) and Bernageau (lower anterior rim).', 'AANA ch. 2.'],
        ['MRI or MR arthrogram for soft tissue, biceps and cuff.', 'AANA ch. 2 and ch. 10.'],
        ['3D CT with humeral subtraction if you suspect bone loss, or in any failed surgery. It is the gold standard for measuring bone defects.', 'AANA ch. 2 and ch. 10.'],
        ['Apprehension at mid abduction and low outward turn is a clue to bone loss. At the exam under anaesthesia a large Hill-Sachs may clunk as it engages.', 'AANA ch. 10.']
      ),
      link('/topic/scopy-shoulder-xray-guide', 'Shoulder X-rays', 'The views'),
      link('/topic/scopy-instability-repair-guide', 'Bankart repair and HAGL', 'The operation step by step')
    ] }
  ]
});

/* ------------------------------------------------------------------ S24 */
export const scopyInstabilityRepair = pack({
  id: 'scopy-instability-repair-guide', title: 'Arthroscopic Bankart Repair and HAGL', place: 'scopyShoulderInstab', updated: '2026-12-23',
  summary: 'Step by step on the monitor: portals, freeing the capsule, anchors from low to high, rotator interval, rehab and the HAGL lesion',
  aliases: ['Bankart repair', 'arthroscopic Bankart', 'anterior labral repair', 'IGHL', 'capsular shift', 'anchors at 6 o clock', 'rotator interval closure', 'HAGL', 'humeral avulsion of the glenohumeral ligament', 'reverse HAGL', 'bipolar lesion', 'J sign', 'Bankart rehab'],
  badges: ['AANA Shoulder ch. 2, 3', 'Randelli ch. 38'],
  basis: 'AANA The Shoulder ch. 2 (Song, Abrams): Arthroscopic Anterior Bankart Repair · ch. 3 (Mallo et al.): Arthroscopic HAGL Repair',
  tagline: 'Free the capsule until you see the subscapularis muscle. Put anchors in from the lowest point up, and shift the tissue up as you tie. Check for a HAGL if the joint still feels loose.',
  stats: [
    ['4 anchors', 'Lowest (6 to 7 o’clock), lower front, middle and upper', 'info', 'AANA ch. 2: anchors about 8–10 mm apart.'],
    ['2 mm', 'Distance of the lower front anchor from the joint surface edge', 'op', 'AANA ch. 2.'],
    ['43%', 'Of HAGL lesions in one series also had a Bankart or labral tear', 'warn', 'AANA ch. 3.']
  ],
  look: [
    ['The labrum torn and the capsule stuck down on the glenoid neck', 'AANA ch. 2: it has to be freed.'],
    ['The muscle seen deep to the freed capsule', 'AANA ch. 2: this tells you the release is enough.']
  ],
  act: [
    ['Use the lateral position and two front portals, high and low in the rotator interval', 'AANA ch. 2.'],
    ['Place the lowest anchor first and shift the capsule up', 'AANA ch. 2: stab the capsule below the anchor to get the shift.'],
    ['Look for a HAGL and repair it first if present', 'AANA ch. 3.']
  ],
  flags: [
    ['Bone loss or an engaging Hill-Sachs', 'AANA ch. 2: consider remplissage or a bone procedure.'],
    ['A sublabral foramen anteriorly', 'AANA ch. 2: tying it down can cost much outward turn.'],
    ['Overtight capsule', 'AANA ch. 2 and ch. 3: stiffness.']
  ],
  numbers: ['Anchor spacing 8–10 mm (AANA ch. 2).', 'Lower anchor 2 mm from the joint edge.', 'Sling 4 weeks after HAGL repair (AANA ch. 3).'],
  key: [
    ['Free it, shift it, fix it: mobilise, shift up, anchor.', 'Our summary of AANA ch. 2.'],
    ['Watch the muscle: if you can see the subscapularis through the capsule, you have freed enough.', 'AANA ch. 2.'],
    ['Do not close the rotator interval in a thrower.', 'AANA ch. 2: it loses outward turn.']
  ],
  glance: [
    sequence('Bankart repair', 'Exam under anaesthesia', 'Portals and diagnostic scope', 'Free the capsule off the glenoid neck', 'Lowest anchor, then lower front, middle, upper', 'Rotator interval if lax, then sling'),
    cards('Common problems', ['Lock', 'Stiffness', 'Overtight, or a tied sublabral foramen', 'warn'], ['AlertTriangle', 'Glenoid rim fracture', 'Many anchors close together', 'danger'], ['Anchor', 'Squeaky shoulder', 'Prominent knots', 'info'], ['Hand', 'Recurrence', 'Bone loss, contact sport, loose joints', 'warn']),
    dodont(['Free the capsule until the muscle shows', 'Keep anchor holes spaced out', 'Check the humeral side for HAGL'], ['Burr the glenoid neck hard', 'Crowd the two front cannulas', 'Close the interval in a thrower'])
  ],
  mistakes: [
    ['Tying down tissue that is not freed', 'The capsule does not reach, so the shift is lost.', 'Free it until you see the subscapularis through the tissue, then shift up (AANA ch. 2).'],
    ['Missing a HAGL lesion', 'Instability persists after a perfect labral repair. In one series 43% of HAGLs also had a Bankart.', 'Check the humeral insertion of the ligaments. Repair both (AANA ch. 3).'],
    ['Placing anchors too close and with big holes', 'It makes a weak line in the bone, and a fall can break the rim.', 'Keep spacing and use narrow holes (AANA ch. 2).']
  ],
  from: 'Song FS, Abrams JS, AANA The Shoulder ch. 2; Mallo GC et al., ch. 3.',
  refs: ['aana-shoulder-ch2', 'aana-shoulder-ch3', 'randelli-2016-ch38'],
  verify: [
    'HAGL frequency: AANA ch. 3 quotes 7.5% of 547 unstable shoulders (Bokor). Randelli ch. 38 quotes 1 to 9% of recurrent instability. These agree. Randelli adds that 7% of HAGLs are posterior and about 20% have a bone fragment.',
    'Whether every HAGL needs repair: Randelli ch. 38 says the indication is not well known, that small lesions (about 18 mm) did not destabilise a cadaver shoulder while large ones (about 36 mm) did, and that MRI probably over-diagnoses it. AANA ch. 3 advises repairing it. Both are shown, and neither is a trial.',
    'Portal numbers differ in detail: AANA uses a 7 and a 5 o’clock portal. Randelli uses a 5:30 portal 8 to 10 cm below the coracoid. Both are one centre’s technique.',
        'This page rests on two AANA chapters. DeLee ch. 46 technique text was not used, so books are not compared.',
    'Rotator interval closure and capsular plication have mixed results. AANA ch. 2 says so and does not recommend interval closure in throwers. The separate capsular plication chapter (AANA ch. 11) was not used.',
    'AANA ch. 2 and ch. 3 use brand names. We removed them.',
    'The rehab timetable is the authors’ own plan, not a trial.'
  ],
  parts: [
    { id: 'setup', title: 'Set-up and portals', blocks: [
      quickFig('scopy-sh-aa2_4', 'Anterior Bankart lesion seen from the back portal.', A2('2-4', '19')),
      facts(
        ['Lateral position is preferred, with the glenoid parallel to the floor. It gives a view and access to the low part of the joint. A beach chair makes it harder to retension the lower ligament.', 'AANA ch. 2.'],
        ['Back portal: 2 cm below the lateral edge of the corner of the acromion, 1 to 2 cm further out than usual. This helps the 30° scope see forward without levering on the glenoid rim.', 'AANA ch. 2.'],
        ['Two front portals through the rotator interval: upper one under the AC joint, just behind the biceps. Lower one about 2 cm lateral to the coracoid, just above the upper edge of the subscapularis.', 'AANA ch. 2: keep the cannulas apart so they do not crowd.'],
        ['Check the exam under anaesthesia first: range, load and shift in neutral and in 45° abduction and 45° outward turn, sulcus sign, back translation.', 'AANA ch. 2.']
      ),
      how(
        ['Diagnostic scope', 'Look at the whole joint. Measure any Hill-Sachs against the track. Check the front and the top and bottom ends of the labral tear.', 'AANA ch. 2.'],
        ['View from the upper front portal', 'It gives the best view of the lower front pathology. Rotate and shift the arm to see if the Hill-Sachs engages.', 'AANA ch. 2.']
      ),
      fig('scopy-sh-aa2_5', 'Anterior and lower Bankart lesion seen from the anterosuperior portal.', A2('2-5', '19'))
    ] },
    { id: 'steps', title: 'The repair step by step', blocks: [
      how(
        ['Free the capsule', 'Use an elevator through anterior and posterior portals until the tissue can slide up and the defect closes. Seeing the subscapularis muscle through the freed tissue means the release is enough. The tear may reach past 6 o’clock, so extra anchors are needed.', 'AANA ch. 2.'],
        ['Prepare the bone', 'Roughen the glenoid neck gently with a shaver. Do not burr hard, because that makes more bone loss.', 'AANA ch. 2.']
      ),
      fig('scopy-sh-aa2_6', 'The capsule and labrum freed from the glenoid neck and the subscapularis muscle below.', A2('2-6', '19')),
      fig('scopy-sh-aa2_7', 'Gentle roughening of the glenoid neck before the anchors.', A2('2-7', '20')),
      how(
        ['Lowest anchor (6 to 7 o’clock)', 'A side portal 2 cm in front of and 2 cm lateral to the back portal. Check the angle with a spinal needle. Curved hooks re-tension the back band of the lower ligament with simple or mattress stitches. Add stitches for a big lower pouch.', 'AANA ch. 2.']
      ),
      fig('scopy-sh-aa2_8', 'A mattress stitch through an anchor at 7 o’clock re-establishes the back band of the inferior glenohumeral ligament.', A2('2-8', '20')),
      how(
        ['Remplissage first if needed', 'A big engaging Hill-Sachs is filled by taking the infraspinatus into the defect. Doing it before the Bankart gives a better view.', 'AANA ch. 2.']
      ),
      fig('scopy-sh-aa2_9ab', 'Remplissage for a big Hill-Sachs. A An anchor is placed in the defect. B Sutures are retrieved through the posterior capsule and infraspinatus as mattress stitches.', A2('2-9 A and B', '21')),
      fig('scopy-sh-aa2_9c', 'The finished tenodesis and capsule plication fill the head defect.', A2('2-9 C', '21')),
      how(
        ['Lower front anchor', 'Through a drill guide in the lower front portal, viewed from the upper front portal. The guide pushes the head back. The hole sits about 2 mm from the joint edge. Use a mattress stitch if the tissue is strong, and simple stitches if it is thin.', 'AANA ch. 2.'],
        ['Shift', 'Take the capsule with a curved hook below the anchor so it moves up as you tie. A second simple stitch placed further in gives extra hold. Tie before the next anchor.', 'AANA ch. 2.']
      ),
      fig('scopy-sh-aa2_10', 'The lower front anchor on the joint edge of the glenoid, placed through the lower front portal with a drill guide.', A2('2-10', '22')),
      fig('scopy-sh-aa2_11', 'Taking the capsule below the anchor gives a shift upward as the stitches are tied.', A2('2-11', '23')),
      fig('scopy-sh-aa2_12', 'A multistitch anchor allows a mattress stitch and a simple stitch together.', A2('2-12', '23')),
      fig('scopy-sh-aa2_13', 'A plication made when the hook takes the capsule and the labrum separately.', A2('2-13', '23')),
      how(
        ['Middle anchor', 'About 8 to 10 mm above the lower anchor. A reinforced mattress stitch supports the upper third of the lower ligament.', 'AANA ch. 2.'],
        ['Upper anchor', 'Near the glenoid notch on the joint edge, with a simple stitch. It fixes the upper border of the lower ligament and part of the middle ligament.', 'AANA ch. 2.'],
        ['Rotator interval (select cases)', 'Only for lax shoulders. A stitch takes the middle ligament, the top of the subscapularis and the superior ligament. Not for overhead throwers.', 'AANA ch. 2.'],
        ['Finish', 'Close the portals. Pillow splint with the arm in slight inward turn.', 'AANA ch. 2.']
      ),
      fig('scopy-sh-aa2_14', 'The middle anchor strengthens the upper third of the lower glenohumeral ligament with a reinforced mattress stitch.', A2('2-14', '24')),
      fig('scopy-sh-aa2_15', 'The upper anchor placed with a simple stitch.', A2('2-15', '25')),
      fig('scopy-sh-aa2_16', 'Rotator interval closure. A Suture introduction and retrieval. B The interval closed.', A2('2-16', '25'))
    ] },
    { id: 'haglpart', title: 'HAGL', blocks: [
      facts(
        ['HAGL is a tear of the glenohumeral ligament off the humerus. It may be front, lower, back (reverse HAGL) or a mix.', 'AANA ch. 3.'],
        ['It was found in 7.5% of 547 shoulders with instability in one series.', 'AANA ch. 3 (Bokor).'],
        ['No test tells HAGL from Bankart. Think of it if instability and no grating sensation as the head slides. MR arthrogram is the best test.', 'AANA ch. 3.'],
        ['MR signs: thick, bright inferior capsule, contrast running down the medial humeral neck, and a J-shaped axillary pouch instead of the normal U.', 'AANA ch. 3.'],
        ['Repair first if you also have a Bankart, then the labrum. Treat bone loss or an engaging Hill-Sachs too.', 'AANA ch. 3.']
      ),
      fig('scopy-sh-aa3_1a', 'MR arthrogram: contrast runs down the humeral neck in a HAGL.', A3('3-1 A', '32')),
      fig('scopy-sh-aa3_1bc', 'B MRI with an intact capsule. C MRI with an obvious HAGL: the lower capsule is torn off the humerus.', A3('3-1 B and C', '32')),
      fig('scopy-sh-aa3_3', 'HAGL tear of the lower anterior capsule showing the classic striations and the tear off the humeral head.', A3('3-3', '35')),
      fig('scopy-sh-aa3_4', 'A reverse HAGL: the back lower capsule is torn off the humerus. The infraspinatus muscle shows through the tear (arrow).', A3('3-4', '35')),
      fig('scopy-sh-aa3_2', 'A Two horizontal stitches in the capsule for repair to the humerus in a reverse HAGL. B A bipolar lesion: the Bankart is repaired and the HAGL will be repaired.', A3('3-2', '34')),
      how(
        ['Portals', 'Back portal, upper front portal, an extra back-outer portal at 7 o’clock (about 4 cm lateral to the back corner of the acromion), a low front portal, and a 5 o’clock portal through the subscapularis for the best angle to the humerus. Arm in about 50° abduction and 15° flexion with 10 lb.', 'AANA ch. 3.'],
        ['Look', 'A 70° scope from behind shows the humeral insertion well. Probe the ligament.', 'AANA ch. 3.'],
        ['Prepare and anchor', 'Lift the capsule off the subscapularis. Roughen the bone of the humeral neck. Place anchors through the 7 o’clock or 5 o’clock portal and pass mattress stitches through the capsule just inside the avulsion.', 'AANA ch. 3: the humeral bone is soft. Use a screw-in anchor over 3.5 mm.']
      ),
      warn('The axillary nerve is at risk with deep front or lower portals, and about 5 cm lateral to the acromion. Use the portals the chapter names and keep lateral to the humerus (AANA ch. 3).')
    ] },
    { id: 'hagl-esske', title: 'HAGL: the ESSKA view', blocks: [
      table('HAGL: AANA ch. 3 first, Randelli ch. 38 beside it', ['Point', 'AANA ch. 3', 'Randelli ch. 38 (Proier, Buchmann, Imhoff)'], [
        ['How often', '7.5% of 547 unstable shoulders.', '1 to 9% of recurrent instability. 7% are posterior. About 20% carry a bone fragment that shows on X-ray.'],
        ['Think of it when', 'Instability and no grating as the head slides.', 'Traumatic instability without a Bankart. High-energy or contact sport (hockey, rugby, football). Also throwers from repeated strain. 68 to 95% have other injuries too.'],
        ['MRI', 'MR arthrogram best. J-shaped pouch.', 'MR arthrogram sensitivity about 70% against surgery. Arthrogram needed if there is no effusion. Over-diagnosis is possible, so confirm at arthroscopy.'],
        ['Repair or watch', 'Repair, first if there is also a Bankart.', 'Indication not well known. Small tears may be harmless and some have healed on later imaging. Repair mainly large tears, and only if history and exam fit.'],
        ['Anchors', 'Humeral neck, stitches through the capsule.', 'Anchors on the humeral neck restore anterior restraint better than juxtachondral ones. Two or three anchors for open repair. Repair HAGL first, then the labrum or shift.'],
        ['Portal', 'Extra 7 o’clock and 5 o’clock portals.', 'Low 5:30 portal 8 to 10 cm below the coracoid and lateral to the axillary fold. It goes through the lower third of the subscapularis with no long-term harm shown. Alternate 30° and 70° scopes.']
      ], 'Source: AANA The Shoulder ch. 3; Randelli ch. 38.'),
      facts(
        ['Arm position at injury (cadaver): front HAGL at about 105° of hyperabduction and outward turn. Back HAGL from a cross-body push on a flexed, adducted arm turned slightly outward.', 'Randelli ch. 38, quoting Nicola.'],
        ['Posterior HAGL gives vague pain or posterior instability. The one sign found regularly was back-of-shoulder pain on flexion and inward turn.', 'Randelli ch. 38.'],
        ['West Point system (Bui-Mansfield) from MRI: six types by front or back band, bone fragment, and labral tear. A floating IGHL means the Bankart is also torn.', 'Randelli ch. 38.'],
        ['The first arthroscopic repair (Wolf) pulled the capsule into a bone trough and tied over the subscapularis, but it does not fix the ligament to bone directly. Burkhart’s 2004 anchor repair is the model for today.', 'Randelli ch. 38.'],
        ['Open or mini-open repair is described with the arm abducted to 60° and turned outward so the capsule is not overtightened. Mini-open approach splits above the subscapularis. Axillary nerve lies just below the subscapularis.', 'Randelli ch. 38. Most published repairs were open.']
      )
    ] },
    { id: 'after', title: 'After surgery and risks', blocks: [
      table('Bankart rehab (authors’ plan, AANA ch. 2)', ['Time', 'What'], [
        ['Week 1', 'Sling. Elbow, wrist, grip, scapula posture'],
        ['Weeks 2 to 5', 'Pendulum. Outward turn helped to 20° with the elbow at the side'],
        ['Weeks 5 to 8', 'Forward lift to 150°. Outward turn to 40°. Scapula exercises. Wean from the sling'],
        ['Weeks 8 to 12', 'Nearly full lift. Outward turn to 50°. Start cuff and scapula strength'],
        ['Weeks 12 to 16', 'Sport motion. Closed chain work. Throwing motion without the ball'],
        ['16 weeks to 6 months', 'Gradual weights. No contact until the shoulder is symptom free'],
        ['Months 4 to 8', 'Return to sport if symptom free']
      ], 'Source: AANA The Shoulder ch. 2 (Song, Abrams).'),
      table('HAGL repair rehab (AANA ch. 3)', ['Time', 'What'], [
        ['4 weeks', 'Sling. Lift to 90° by the other hand. Outward turn at the side to 30°. Grip and hand motion'],
        ['4 to 6 weeks', 'Active and helped lift to 140°. Outward turn to 40°. Scapula exercises'],
        ['8 weeks', 'Full motion, gentle stretches, light resistance'],
        ['10 to 12 weeks', 'Outward turn in 45° abduction'],
        ['After 3 months', 'Strengthening. Return to sport usually 5 to 6 months']
      ], 'Source: AANA The Shoulder ch. 3 (Mallo et al.).'),
      facts(
        ['The commonest failure is another subluxation or dislocation. Risk is higher in young, contact, loose and bone-loss patients.', 'AANA ch. 2 (Balg and Boileau).'],
        ['Stiffness: some loss of outward turn is normal. Severe loss is not. Tying a sublabral foramen can cost throwing motion.', 'AANA ch. 2.'],
        ['Knots can rub the cartilage. Mattress stitches or alternating stitches help.', 'AANA ch. 2.'],
        ['Many anchors can leave stress risers. A fall can fracture the rim through the holes. Keep spacing and use narrow holes.', 'AANA ch. 2.'],
        ['Cysts around anchors have been reported. Check with X-ray, 3D CT and tests for hidden infection.', 'AANA ch. 2.']
      ),
      pearl('Pearls from the chapter: avoid cannula crowding, free the capsule until you see the subscapularis, use the 6 o’clock anchor for the lower capsule, and add remplissage in an at-risk shoulder (AANA ch. 2).'),
      link('/topic/scopy-instability-choose-guide', 'Choosing the operation', 'Scores and bone loss')
    ] },
{ id: 'aana-steps', title: 'The operation, step by step (AANA)', refs: ['aana-shoulder-book'], blocks: [
      p('Arthroscopic Anterior Bankart Repair. Steps from AANA Shoulder ch. 2 (Courtesy: AANA Advanced Arthroscopic Surgical Techniques, The Shoulder, Ryu and Angelo eds, SLACK 2015).'),
      p('Step 1: Examination Under Anesthesia'),
      how([ 'In a supine position, shoulder range of motion is recorded.', 'An anterior load and shift test in neutral rotation, and with the arm at 45 degrees abduction and 45 degrees external rotation, is performed. Unstable shoulders will have a palpable endpoint if the shoulder is positioned at 90 degrees of abduction with external rotation. At lesser degrees of abduction and rotation, translation and subluxation may be more easily detected as the remaining glenohumeral ligaments are placed in a less taut configuration. Crepitus and locking are other important palpable findings that may reflect the quality of the static restraints and articular surface. The sulcus sign and posterior translation measurements are important to appreciate joint laxity and may be useful when compared to the contralateral shoulder.' ]),
      p('Step 2: Positioning and Portals'),
      how([ 'The lateral decubitus position is preferred for anterior instability surgery, orienting the glenoid parallel to the floor.', 'Visualization and access to the critical inferior quadrant are essential for a successful repair, and viewing from an anterosuperior portal permits direct visualization of this region. Use of a commercially available arm holder can facilitate proper positioning of the shoulder in addition to the balanced suspension required during the procedure. Direct plication of inferior pouch and supporting capsular ligament bands is best achieved with glenohumeral distraction, permitting direct access to the inferior pouch. With the beach chair position, the weight of the anesthetized arm can create a potential obstacle to overcome when attempting to retension the IGHL. The posterior viewing portal is created initially with a spinal needle, followed by joint inflation. The skin landmark is 2 cm inferior to the lateral edge of junction of the posterior acromion with the spine of the scapula. This is 1 to 2 cm lateral to the customary posterior viewing portal (Figure 2-1). The advantage of this portal placement is the ability to visualize anteromedially with a 30-degree scope, and to avoid levering on the glenoid rim.' ],[ 'The most common technique utilizes dual anterior portals that enter the joint through the rotator interval.', 'The anterosuperior portal is placed inferior to the acromioclavicular joint and enters directly behind the biceps at the upper border of the rotator interval. This portal can be utilized for viewing as well as assisting in the shuttling process and suture management.' ],[ 'The anteroinferior portal is created 2 cm lateral to the coracoid, entering the joint above the superior border of the subscapularis tendon.', 'This will provide an optimal angle for suture anchor placement along the anteroinferior glenoid quadrant. This usually requires a larger cannula to' ]),
      p('A B'),
      how([ 'Additional portals can be added in selected cases.', 'An anteroinferior portal (5 o’clock portal) through the subscapularis can be helpful in a bony bridge Bankart repair in which an anchor must be placed medially on the neck of the glenoid and in those HAGL lesions that are amenable to an arthroscopic repair. This is made approximately 2 to 3 cm inferior to the anteroinferior portal, passing dilating instruments through the intra-articular portion of the subscapularis until an appropriately sized cannula can be introduced (Figure 2-3).' ],[ 'Placing larger diameter cannulas both anteriorly and posteriorly can facilitate the insertion of angled suture hooks in the most efficient and ergonomically fashion, enhancing the ability to capture and shift compromised labroligamentous capsule.' ]),
      p('Step 3: Diagnostic Arthroscopy'),
      how([ 'The diagnostic arthroscopy begins with carefully evaluating the entire joint in a systematic fashion.', 'A significant humeral head defect or Hill-Sachs lesion can be measured and quantified to establish if the glenoid track is insufficient and requires a more aggressive approach.29 Confirmation of the anterior labral tear and identifying potential superior and inferior extensions of the lesion are completed prior to creating the 2 anterior working portals described previously (Figure 2-4). The anteroinferior portal and the posterior portals typically accommodate larger diameter cannulae to allow for passing instrumentation, especially the suture hooks. The optimal view of the anteroinferior pathology is achieved with the arthroscope in the anterosuperior portal (Figure 2-5). Confirmation of an engaging Hill-Sachs lesion is easily achieved while viewing from this portal while the shoulder is rotated and translated.' ]),
      p('Step 4: Tissue Mobilization'),
      how([ 'A critical step in the Bankart repair is capsular mobilization.', 'Through the anterior and posterior portals, an elevator is used to liberate the labral pathology so that the tissue is easily shifted from inferior to superior in addition to closing the defect. Visualizing the subscapularis muscle through the mobilized labral-ligamentous complex indicates a satisfactory degree of soft tissue liberation (Figure 2-6). Not uncommonly, the labral pathology can extend to and beyond the 6 o’clock position on the glenoid. If so, the full extent of the labral abnormalities must be recognized and mobilized, and additional anchors are used to address extended lesions. The glenoid neck and reattachment margins are prepared with a shaver, avoiding any aggressive burring that risks increased bone loss (Figure 2-7). At the completion of the step, the entire IGHL hammock can be easily positioned in the anticipated repair site.' ]),
      p('Step 5: Posteroinferior Suture Anchor'),
      how([ 'Inferior capsular plication is an important step in repairing the unstable shoulder.', 'One distinct advantage of arthroscopy is the ability to visualize the entire IGHL insertion. Capsular stretching combined with labral detachments are commonly found in the recurrent dislocator. Direct capsule labral repair can be performed with a series of sutures or anchors placed along the inferior rim. The 30-degree scope will visualize this from the anterosuperior portal.' ],[ 'Create an accessory portal 2 cm anterior and 2 cm lateral to the posterior portal after visualizing the angle of entry with a spinal needle.', 'The posterior cannula may need to be partially removed to avoid crowding for this step. If the spinal needle can access the appropriate portions of the glenoid, then a drill guide can be inserted. A singleor double-loaded suture anchor can be inserted.' ],[ 'The posterior cannula can be reinserted if it has been removed for the previous step.', 'Thirtydegree curved suture hooks can be inserted to retension the posterior band of the IGHL. This can be accomplished with simple or mattress sutures (Figure 2-8). These sutures can be tied at this time or following the anteroinferior anchor placement in tight shoulders. Additional plication sutures can be added if a large inferior pouch is determined. An absorbable monofilament suture A B C Figure 2-9. Remplissage procedure for large Hill- Sachs lesion. (A) A multistich anchor is placed within the impression defect of the humeral head. (B) The suture retrieved through the posterolateral capsule and infraspinatus to create mattress sutures. (C) The completed tenodesis and capsule plicate, filling in the humeral head defect. can be placed using the suture hook, creating tension with simple sutures, reducing the capacity of the inferior pouch.' ]),
      p('Step 6: Remplissage Augmentation'),
      how([ 'When a significant humeral head defect is considered large and potentially problematic, a remplissage procedure may be an important adjunctive intervention.', 'The purpose of the remplissage in which the lateral aspect of the infraspinatus is tenodesed into the Hill-Sachs lesion is to render the defect extra-articular while also providing for translational control.20,21 Performing this procedure before the anterior labral repair offers much better visualization and working space. The remplissage sutures can be tied at the conclusion of the completed anteroinferior labral repair.' ],[ 'Selected patients with humeral head defect felt to be “at risk” for engagement have this step added prior to the anterior repair.', 'After debridement of the defect through the posterior cannula, a drill can be inserted into a hole placed in the central region of the Hill-Sachs defect. A multistitched rotator cuff anchor with threads can be placed (Figure 2-9).' ],[ 'The cannula is partially withdrawn, allowing the posterior capsule and infraspinatus to close in front of the opening of the cannula when visualized from an anterior portal.', 'Creating a lateralto-medial trajectory, a piercing retrieving instrument is introduced through the cannula and sutures are individually retrieved, creating a mattress suture effect. Special care to avoid medial capsule penetration near the glenoid will avoid overtensioning the posterior capsule. As sutures are retrieved, the knots can be tied on the bursal surface of the infraspinatus and upper teres minor. If this step is completed prior to anterior suture anchor placement, the tied sutures are left and can be used to apply gentle traction during the anterior repair. Some surgeons prefer to tie these sutures after the anteroinferior anchor is placed and secured for maximal visualization.' ]),
      p('Step 7: Anteroinferior Suture Anchor'),
      how([ 'The anterior and inferior suture anchor is placed through a drill guide entering the shoulder through the anteroinferior cannula.', 'The placement of this anchor is best visualized from the anterosuperior portal, and the drill guide permits posterior displacement of the humeral head during the insertion, allowing for the drill hole and anchor to be located approximately 2 mm from the edge of the articular margin (Figure 2-10). Some surgeons have elected to visualize from the posterior portal with either a 70- or 30-degree arthroscope. A singleor multistitched suture anchor can be selected. If the quality of the capsule is robust, a mattress suture configuration can be constructed. If the tissue is thin or deficient, a simple suture configuration is more secure.' ],[ 'After anchor placement, a 30-degree curved suture hook is placed in the anteroinferior cannula.', 'The capsule is penetrated inferior to the anchor to create a superior shift when secured (Figure 2-11). This step is repeated if a mattress suture is being performed. In glenoids in which a multistitch anchor is placed, a mattress suture is placed first but not tied. The second stitch can be a simple stitch placed medially to create reinforcement to the tissue fixation (Figure 2-12). The suture hook penetrates the capsule and can manually be drawn superiorly as it enters the articulation under the detached labrum, creating a plication effect (Figure 2-13). The sutures are tied prior to placement of the next suture anchor.' ]),
      p('Step 8: Anterior Mid-Glenoid Anchor'),
      how([ 'The second anterior suture anchor is placed approximately 8 to 10 mm superior from the inferior anchor.', 'The ideal drill hole is performed using a drill guide through the anteroinferior portal' ]),
      p('Step 9: Anterosuperior Anchor'),
      how([ 'The third anchor is located adjacent or slightly above the glenoid fovea on the articular margin.', 'The drill guide will need to be readjusted to penetrate the articular surface at a near perpendicular angle of entry. A single suture anchor is often used and a simple suture configuration is chosen due to thinning tissue along the middle and inferior capsular ligament junction. After retrieving a suture with a 30-degree suture hook, the upper border of the IGHL and portions of the middle glenohumeral ligament (MGHL) are secured to the glenoid (Figure 2-15).' ]),
      p('Step 10: Rotator Interval Plication'),
      how([ 'The rotator interval closure has been added to select shoulders that are considered lax prior to their dislocation history.', 'Using the anteroinferior cannula and removing the anterosuperior cannula allows placement of a suture hook through the upper portion of the MGHL along with fibers of the subscapularis. This is best performed approximately halfway from the glenoid margin to the articular insertion and is visualized from the posterior portal (Figure 2-16). A monofilament suture can be selected as this will come in contact with the humeral head articular surface during extension. The larger cannula is partially withdrawn and a penetrating retriever is placed through the superior glenohumeral ligament The suture is retrieved, creating a vertical mattress suture. This is knotted extra-articularly through the anteroinferior cannula.' ]),
      p('Step 11: Bracing'),
      how([ 'Portals are closed with monofilament nylon sutures and dressings are secured.', 'A pillow splint is applied in the operating room, placing the arm in modest internal rotation.' ]),
      p('Arthroscopic Humeral Avulsion of the Glenohumeral Ligament Repair. Steps from AANA Shoulder ch. 3 (Courtesy: AANA Advanced Arthroscopic Surgical Techniques, The Shoulder, Ryu and Angelo eds, SLACK 2015).'),
      how([ 'After reviewing the preoperative imaging, the surgeon positively identifies the patient and general or laryngeal mask airway anesthesia is initiated.', 'An intraoperative exam under anesthesia is then performed to confirm the diagnosis of instability or to access additional pathology.' ],[ 'The patient is then placed in the lateral decubitus position with a well-padded roll under the down-facing axilla.', 'The patient is then prepped and draped in the usual sterile fashion with the arm hanging in 10 lbs of balanced suspension. The limb is positioned in 15 degrees of forward flexion and 50 degrees of abduction in order to distend the joint and separate the humeral head from the glenoid.' ],[ 'A B' ],[ 'The standard posterior portal is made and a diagnostic arthroscopy is then initiated.', 'An anterior portal is established in the superior aspect of the rotator interval using an outside-in or inside-out technique. A clear 5.25-mm cannula is then placed and the arthroscope is switched to this location to complete the diagnostic arthroscopy.' ],[ 'Next, while viewing from the anterosuperior portal, an 18-gauge spinal needle is used for localization and establishing the accessory posterolateral or 7 o’clock portal.', 'The needle insertion and portal site is typically located 4 cm directly lateral to the posterior corner of the acromion. A cannula is introduced over a smooth metal rod.9 Establishing the 7 o’clock portal is a critical element of the arthroscopic HAGL repair technique.' ],[ 'Next, the arthroscope is returned to the posterior portal and a mid-to-low glenoid portal is established directly above the subscapularis tendon.', 'The proper position for this portal is determined using an 18-gauge spinal needle. This portal is necessary for the proper angle of approach to the humeral bone bed as well as the anterior glenoid if necessary (Figure 3-2).10' ],[ 'Once the portals are established, the HAGL pathology is further evaluated (Figure 3-3).', 'The anterior glenohumeral ligaments are inspected from their glenoid/labral origin to their attachment on the humeral neck.' ],[ 'Typically, an HAGL presents with an avulsion of all or part of the middle and IGHL complexes from their humeral insertion and may be anterior, inferior, posterior, or a combination of all three.', 'A 70-degree scope in the posterior portal provides excellent visualization of the humeral insertion of this complex. Alternatively, visualization can be achieved with a 30-degree scope placed in the anterosuperior portal (Figure 3-4). A probe is then placed through the anterior midto-low glenoid portal to assess the competency of the ligaments.' ]),
      p('Concomitant Pathology: Bone Loss or Labral Injury'),
      how([ 'If a large, engaging Hill-Sachs lesion or significant glenoid bone defect is identified, the treatment plan is changed to an alternative procedure to address the area of bone deficiency.', 'If a Bankart lesion is identified along with an HAGL, the glenohumeral ligaments are first reduced to the humeral neck with a grasper to assess the tension of the capsule. The HAGL is then repaired first to avoid overtightening of the capsule medially. A burr is placed through the anterior midglenoid portal and the original humeral insertion site of the IGHL complex is gently debrided to create a bleeding bony bed for reattachment. The Bankart repair is completed in standard fashion using glenoid suture with care taken not to overtension the repair so there is sufficient tissue left to anchor the capsule to the humeral neck avulsion site.' ]),
      p('Glenohumeral Ligament Repair'),
      how([ 'Attention is then turned toward percutaneous suture anchor insertion onto the medial neck of the humerus at the previously prepared footprint.', 'Under direct visualization, an 18-gauge needle is used to establish the correct path for suture anchor placement. The approximate starting point is between the standard posterior portal and the accessory posterolateral portal (7 o’clock). This is obtained in a percutaneous fashion with the anchor-inserting device and drill. Once the appropriate path is established, an appropriate suture anchor is placed and one of the suture limbs is retrieved from the anterosuperior portal. The remaining suture limb is left outside the skin. A straight suture repair device is advanced through a cannula in the 7 o’clock portal and passed through the inferior/lateral capsule just inside of the avulsion borders for shuttling. This can be repeated to create a mattress suture configuration, which is then tied through the 7 o’clock portal with a knot pusher. As the repair continues anteriorly, an accessory low anterior portal is required for correct anchor placement. This portal is created in a trans-subscapularis fashion, staying lateral to the humerus to minimize the risk of axillary nerve injury. This portal can be used to place an anchor percutaneously or a small 5-mm cannula can be used. It is important to use the rotation of the humerus to help control access to all areas of the humeral capsular avulsion site. Once the anchor is in place, sutures are passed through the torn capsule in a similar fashion as described previously using a corkscrew suture-passing device. The sutures are shuttled and brought out of the anterior midlateral portal. In general, sutures are passed in a mattress fashion, allowing the knot to be placed outside of the capsule (see Figure 3-2).' ])
    ] }
  ]
});
