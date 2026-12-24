import { cards, dodont, facts, fig, how, link, pack, pearl, quickFig, remember, sequence, table, warn } from './kit';
import { AANA_SHOULDER_FIG as AA, RANDELLI_FIG } from '../courtesy';

const R40 = (f: string, pg: string) => RANDELLI_FIG(40, 'Ciais G, Hardy P', f, pg);
const A10 = (f: string, pg: string) => AA(10, 'Faulkner ND, Driscoll MD, Getelman MH', f, pg);
const DEL = (ch: number, authors: string, f: string, pg: string) => `Courtesy: DeLee JC, Drez D Jr, Miller MD (eds). DeLee & Drez’s Orthopaedic Sports Medicine, 4th ed (Elsevier, 2015), chapter ${ch} (${authors}), Fig. ${f}, p. ${pg}.`;
const D47 = (f: string, pg: string) => DEL(47, 'Bradley JP, Tejwani SG', f, pg);

/* ------------------------------------------------------------------ S25 */
export const scopyRemplissage = pack({
  id: 'scopy-remplissage-bone-guide', title: 'Remplissage, Failed Bankart and Bone Procedures', place: 'scopyShoulderInstab', updated: '2026-12-24',
  summary: 'How remplissage fills a Hill-Sachs lesion, when a failed Bankart needs more, and the principles of bony Bankart, bone block and Latarjet',
  aliases: ['remplissage', 'Hill-Sachs remplissage', 'infraspinatus tenodesis', 'posterior capsulodesis', 'Bankart remplissage', 'failed Bankart', 'revision stabilisation', 'Latarjet', 'coracoid transfer', 'bone block', 'bony Bankart', 'glenoid bone loss surgery', 'triple block effect'],
  badges: ['AANA Shoulder ch. 4, 10, 13, 16, 17', 'Randelli ch. 40'],
  basis: 'AANA The Shoulder ch. 10 (Faulkner et al., remplissage), ch. 4 (Cole et al., revision), ch. 13 (Shaffer, Mantell: bony Bankart), ch. 16 (Sugaya: bone block), ch. 17 (Gupta, LaFosse: Latarjet)',
  tagline: 'Remplissage turns a Hill-Sachs dent into a dent outside the joint. Big glenoid bone loss needs bone, not more soft tissue.',
  stats: [
    ['5.3%', 'Recurrence after Bankart with remplissage in a review of 7 studies (220 patients)', 'ok', 'AANA ch. 10.'],
    ['8°', 'Average loss of outward turn in one series (Boileau)', 'warn', 'AANA ch. 10.'],
    ['>20–25%', 'Glenoid bone loss: think about bone, not a soft-tissue repair alone', 'danger', 'AANA ch. 4, 10, 13, 16 and 17 use 20 to 25%.']
  ],
  look: [
    ['Recurrent front dislocation, a Hill-Sachs lesion and mild glenoid bone loss', 'AANA ch. 10: the main indication.'],
    ['A fragment of bone on the front of the glenoid (bony Bankart)', 'AANA ch. 13.']
  ],
  act: [
    ['Look at the Hill-Sachs from the front-top portal, then prepare a bleeding bone bed in it', 'AANA ch. 10, steps 2 and 3.'],
    ['Put the anchors in first, pass the stitches through the back capsule and the infraspinatus, tie last', 'AANA ch. 10: tie only after the Bankart repair is finished.'],
    ['Measure the bone loss first. Above 20 to 25% plan a bone procedure', 'AANA ch. 4, 10, 16 and 17.']
  ],
  flags: [
    ['Sutures put medial instead of lateral on the back capsule', 'AANA ch. 10: a tight capsule and a lost outward turn.'],
    ['Failed Bankart with glenoid loss above 20%', 'AANA ch. 4: contraindication to arthroscopic revision.'],
    ['Latarjet graft in the wrong place', 'AANA ch. 17: graft position is the “Achilles heel”.']
  ],
  numbers: ['Remplissage recurrence 5.3%; 72% back to the old level of sport (AANA ch. 10).', 'Glenoid loss above 20%: recurrence 21.4% vs 6.1% (AANA ch. 10).', 'Triple block effect after Latarjet (AANA ch. 17).'],
  key: [
    ['Remplissage = fill the dent. The infraspinatus and back capsule are stitched into the Hill-Sachs, so the dent is out of the joint.', 'AANA ch. 10.'],
    ['It adds to a Bankart repair. It does not replace it.', 'AANA ch. 10.'],
    ['Bone loss that is too big needs bone: bone block or Latarjet.', 'AANA ch. 16 and 17.']
  ],
  glance: [
    sequence('Remplissage in six steps', 'See the Hill-Sachs from the front-top portal', 'Prepare a bleeding bone bed', 'Inferior anchor first, then the second', 'Pass the stitches through the infraspinatus and back capsule', 'Finish the Bankart repair', 'Tie the remplissage stitches last'),
    cards('Which operation for which bone loss', ['Layers', 'Small Hill-Sachs, glenoid <20%', 'Bankart repair alone', 'ok'], ['Anchor', 'Engaging Hill-Sachs, mild glenoid loss', 'Bankart with remplissage', 'op'], ['Ban', 'Glenoid loss >20 to 25%', 'Bone: bone block or Latarjet', 'danger']),
    dodont(['Tie the remplissage stitches last', 'Put the sutures lateral on the capsule', 'Tell the patient about the small loss of outward turn'], ['Add remplissage to a big glenoid defect and hope', 'Repeat a soft-tissue repair after a failure with big bone loss', 'Place a Latarjet graft by feel'])
  ],
  mistakes: [
    ['Tying the remplissage stitches before the Bankart repair', 'The capsule is pulled back and the labrum cannot be brought up.', 'Pass the stitches, repair the Bankart, then tie (AANA ch. 10).'],
    ['Treating a big glenoid defect with remplissage alone', 'With more than 20% glenoid loss recurrence was 21.4% against 6.1%.', 'Measure the bone and plan a bone procedure above 20 to 25% (AANA ch. 4, 10).'],
    ['Repeating the same repair after a failure', 'In one series 75% of 16 failures were due to technique, but bone loss and an off-track lesion are also causes.', 'Find the cause first: bone, capsule, anchors or injury (AANA ch. 4).']
  ],
  from: 'AANA The Shoulder: ch. 4 (Cole BJ et al.), ch. 10 (Faulkner ND et al.), ch. 13 (Shaffer B, Mantell M), ch. 16 (Sugaya H), ch. 17 (Gupta A, LaFosse L).',
  refs: ['aana-shoulder-ch4', 'aana-shoulder-ch10', 'aana-shoulder-ch13', 'aana-shoulder-ch16', 'aana-shoulder-ch17', 'randelli-2016-ch40'],
  verify: [
    'Hill-Sachs size: AANA ch. 10 uses the glenoid track (on or off track) and lists the grading schemes. Randelli ch. 40 uses the depth-to-radius ratio over 15% (Hardy), depth over 3.9 mm on X-ray (Itoi), and a 20 to 40% of head rule for when to act. These are different yardsticks, not the same cut-off. AANA first, Randelli in the ESSKA part. Neither chapter proves one is best.',
    'Remplissage recurrence: AANA ch. 10 quotes 5.3% in a review of 220 patients. Randelli ch. 40 quotes 5.4% against 25.7% for Bankart alone in one study (Cho), and a review of 167 patients (Buza). Close, from different papers.',
    'This page gives principles only. Bone block and Latarjet steps are not written here: we did not copy a technique from the chapters.',
    'The glenoid bone loss level that calls for bone differs between chapters: 20 to 25% (ch. 13, 16, 17), more than 20% as a contraindication to arthroscopic revision (ch. 4). Remplissage is called controversial up to 25% loss (ch. 10). We show the range.',
    'The rehab for remplissage is the authors’ own plan (AANA ch. 10). The Bankart-with-remplissage results are from short-term series quoted in the chapter.',
    'We did not open the original papers (Franceschi, Boileau, Wolf) behind the numbers. They are as quoted in AANA ch. 10.',
    'Other Hill-Sachs options (rotational osteotomy, graft, disimpaction, resurfacing, arthroplasty) are named in ch. 10 only. We do not describe them.'
  ],
  parts: [
    { id: 'idea', title: 'What remplissage does', blocks: [
      quickFig('scopy-sh-aa10_12', 'A: before. The Hill-Sachs lesion (HSL) shows and the head sits forward on the glenoid. B: after Bankart repair with remplissage, the head is centred.', A10('10-12', '118')),
      facts(
        ['Remplissage is French for “filling”. The infraspinatus tendon and the back capsule are stitched into the Hill-Sachs dent. The dent is then outside the joint and cannot catch on the glenoid.', 'AANA ch. 10: arthroscopic infraspinatus tenodesis with posterior capsulodesis.'],
        ['It is added to a Bankart repair. The front soft tissue still has to be repaired.', 'AANA ch. 10.'],
        ['Main use: recurrent front instability with a Hill-Sachs lesion and mild glenoid bone loss.', 'AANA ch. 10.'],
        ['It is still debated when glenoid bone loss is up to 25%.', 'AANA ch. 10.']
      ),
      link('/topic/scopy-instability-choose-guide', 'Choosing the operation', 'ISIS score, glenoid track and bone-loss plan'),
      link('/topic/scopy-bone-loss-guide', 'Bone loss on imaging', 'How the loss is measured')
    ] },
    { id: 'steps', title: 'Steps of remplissage', blocks: [
      fig('scopy-sh-aa10_4', 'An 18-gauge needle is used to find the front-top (anterosuperior) portal.', A10('10-4', '114')),
      fig('scopy-sh-aa10_5', 'The spread between the mid-glenoid (AMG) and front-top (ASP) portals.', A10('10-5', '114')),
      how(
        ['Set-up', 'Scope at the 15-point. Arm in about 70° of abduction and 10 to 15° of flexion, with 10 to 12 lb of traction.', 'AANA ch. 10.'],
        ['Portals', 'The front-top portal is made outside-in, high in the rotator interval just behind the biceps. A mid-glenoid portal is also used.', 'AANA ch. 10.'],
        ['Look', 'View the Hill-Sachs from the front-top portal. Judge its size and how it meets the glenoid.', 'AANA ch. 10.']
      ),
      fig('scopy-sh-aa10_6', 'A large Hill-Sachs lesion seen from the front-top portal (left shoulder).', A10('10-6', '115')),
      fig('scopy-sh-aa10_7', 'A: drawing. B: a curette or shaver prepares a bleeding bed of bone in the Hill-Sachs.', A10('10-7', '115')),
      how(
        ['Prepare the bed', 'Make the bone bleed. The tendon and capsule will heal onto it.', 'AANA ch. 10.'],
        ['Anchors', 'One or two 4.5 or 5.5 mm triple-loaded anchors. The lower anchor goes first, a few mm off the cartilage edge.', 'AANA ch. 10.']
      ),
      fig('scopy-sh-aa10_8', 'A: drawing. B: the ideal position of the inferior anchor, a few mm from the joint surface.', A10('10-8', '116')),
      fig('scopy-sh-aa10_9', 'A: a penetrating grasper pierces the back capsule. B: drawing of the extra-articular cannula.', A10('10-9', '116')),
      how(
        ['Pass the stitches', 'A penetrating grasper passes the limbs through the infraspinatus tendon and capsule, laterally. This makes mattress stitches.', 'AANA ch. 10.'],
        ['Work order', 'Go from inferior to superior.', 'AANA ch. 10.'],
        ['Tie last', 'Finish the Bankart repair first. Then tie the remplissage stitches with sliding-locking knots, blind, in the space above the capsule.', 'AANA ch. 10.']
      ),
      fig('scopy-sh-aa10_10', 'Drawings of a correct and an incorrect suture position on the back capsule. The stitch must lie lateral.', A10('10-10', '117')),
      fig('scopy-sh-aa10_11', 'The second triple-loaded anchor placed in the Hill-Sachs (drawing).', A10('10-11', '117')),
      warn('Stitches placed medial to the dent tether the capsule and cost outward turn. Keep them lateral.'),
      remember(['Dent, bleed, anchor, grasp, repair, tie', 'The order of remplissage.'])
    ] },
    { id: 'results', title: 'Results and rehab', blocks: [
      table('Remplissage numbers quoted in AANA ch. 10', ['Study', 'Result'], [
        ['Review of 7 studies, 220 patients', '98% satisfied, recurrence 5.3%, 72% back to the old level of sport'],
        ['Franceschi', 'Recurrence 0% with remplissage, 12% with Bankart repair alone'],
        ['Boileau', 'About 8° less outward turn'],
        ['Wolf, 45 patients', 'Recurrence 4.4%'],
        ['Glenoid loss above 20%', 'Recurrence 21.4% against 6.1% with less loss']
      ], 'Source: AANA The Shoulder ch. 10 (Faulkner et al.). Cadaver work in the chapter shows the loss of motion is mostly in adduction.'),
      table('Rehab after Bankart with remplissage (authors’ plan)', ['Time', 'What'], [
        ['0 to 4 weeks', 'Sling, arm in neutral turn'],
        ['From 4 weeks', 'Physiotherapy begins'],
        ['After 3 months', 'Strengthening'],
        ['About 6 months', 'Return to sport']
      ], 'Source: AANA The Shoulder ch. 10. This is the authors’ own plan, not a trial result.')
    ] },
    { id: 'esske', title: 'Humeral head defects: the ESSKA view', blocks: [
      quickFig('scopy-rand40_6', 'Arthroscopic remplissage. (a) The Hill-Sachs lesion is prepared. (b) Anchors with sutures pass through the infraspinatus tendon to fill the defect.', R40('40.6', '518')),
      table('Which yardstick, and which operation', ['Question', 'AANA ch. 10 first', 'Randelli ch. 40'], [
        ['Size rule', 'Is the lesion on or off the glenoid track (Hill-Sachs interval against track).', 'Depth over 15% of the head radius (Hardy). Depth over 3.9 mm on a 135° flexion, 15° inward-turn X-ray (Itoi). Specific treatment from about 20 to 40% of the head; above 40% it is a must.'],
        ['Most Hill-Sachs', 'Remplissage added to Bankart for an off-track lesion.', 'Remplissage is the most used technique. ISIS over 3 with a clean glenoid points to remplissage with Bankart.'],
        ['With a Latarjet', 'Bone procedure covers the glenoid.', 'The humeral lesion rarely needs its own treatment because the coracoid transfer is enough.'],
        ['Acute or young, under 40% loss', 'Not covered.', 'Humeroplasty if under 3 weeks (lift the depressed bone with a balloon, open or through the skin). Fresh or frozen humeral allograft in a young patient.'],
        ['Older patient, enough bone', 'Not covered.', 'Partial metal resurfacing. Not for weak bone.'],
        ['Over 40% loss, older', 'Not covered.', 'Hemiarthroplasty, or total shoulder if the glenoid is eroded.']
      ], 'Source: AANA The Shoulder ch. 10; Randelli ch. 40 (Ciais, Hardy). AANA has no chapter on allograft or resurfacing here.'),
      fig('scopy-rand40_2', 'Hardy’s method on an AP X-ray in inward turn: a circle is fitted to the head and the defect depth (D, marked P here) is set against the radius (R). A ratio over 15% carried a higher risk of repeat dislocation.', R40('40.2', '516')),
      fig('scopy-rand40_3', 'Arthroscopic view of an engaging Hill-Sachs lesion.', R40('40.3', '516')),
      facts(
        ['Hill-Sachs lesions are present in 40 to 90% of anterior dislocations. An engaging lesion sits in front of the glenoid rim with the arm out and turned outward (Burkhart and De Beer).', 'Randelli ch. 40.'],
        ['Remplissage covers the defect with the infraspinatus tendon so it becomes outside the joint and cannot engage. Usually two anchors, more for a big defect.', 'Randelli ch. 40, after Wolf.'],
        ['In one comparison of engaging lesions, recurrence was 25.7% with Bankart alone and 5.4% with Bankart and remplissage. Outward turn lost 8° after remplissage against 3° after Bankart alone, with no loss of strength.', 'Randelli ch. 40, quoting Cho.'],
        ['Complications of remplissage: stiffness and back-of-shoulder pain from a tight tenodesis. A suture line too medial costs outward turn.', 'Randelli ch. 40.'],
        ['Graft problems: infection transmission, resorption, non-union, and screw irritation that may need removal. Allograft review: 35 patients, mean defect 3 cm.', 'Randelli ch. 40, quoting Saltzman.'],
        ['Reverse Hill-Sachs (McLaughlin lesion) after posterior dislocation: the literature is thin. Size and place matter as they do in front.', 'Randelli ch. 40.']
      )
    ] },
    { id: 'failed', title: 'Failed Bankart', blocks: [
      facts(
        ['In one series of 16 failed primary repairs, 75% were due to technique. The rest had other causes such as new injury, bone loss or poor tissue.', 'AANA ch. 4.'],
        ['Contraindications to arthroscopic revision: glenoid loss above 20%, off-track Hill-Sachs with glenoid loss, poor capsule, voluntary dislocation.', 'AANA ch. 4.'],
        ['If bone loss is above 10% in a revision, an open bone block is advised.', 'AANA ch. 4.']
      ),
      warn('Find why it failed before choosing the next operation. Measure the bone with a 3D CT.'),
      link('/topic/scopy-instability-repair-guide', 'Bankart repair', 'Steps, anchors and rehab')
    ] },
    { id: 'bone', title: 'Bone procedures: the principles', blocks: [
      table('Three ways to treat bone loss (principles only)', ['Operation', 'Idea', 'When'], [
        ['Bony Bankart repair', 'The loose fragment is fixed back with anchors. A double-row bridge is used if the fragment lies more than 4 to 5 mm from its bed to the rim.', 'Glenoid loss under 20 to 25% (AANA ch. 13)'],
        ['Anterior bone block (Sugaya)', 'A bone block restores the glenoid.', 'Loss above 20 to 25% of the lower glenoid with a healthy capsule (AANA ch. 16). Coracoid transfer if the capsule is poor.'],
        ['Latarjet (coracoid transfer)', 'The coracoid is moved to the front of the glenoid. It gives a triple block effect: bone, sling of the joined tendon and capsule repair.', 'Bone loss, contact athletes, high-risk jobs, poor capsule, a failed Bankart (AANA ch. 17)']
      ], 'Source: AANA The Shoulder ch. 13, 16 and 17.'),
      facts(
        ['Glenoid bone loss is found in up to 90% of recurrent dislocators. A bone fragment is seen in about half.', 'AANA ch. 16.'],
        ['No clinical data prove a double-row bony Bankart repair is better than single-row. Screws are rarely possible.', 'AANA ch. 13.']
      ),
      table('Complications of the Latarjet (AANA ch. 17)', ['Problem', 'Note'], [
        ['Wrong graft position (too high, low, medial or lateral)', 'The “Achilles heel”'],
        ['Graft melting (osteolysis)', 'Starts at the top, very common'],
        ['Non-union', 'Graft does not heal'],
        ['Stiffness', 'More likely if done within 10 days of an acute dislocation'],
        ['Nerve injury', 'Suprascapular (a long top screw); axillary, about 1 in 500 and temporary'],
        ['Haematoma and infection', 'Including slow-growing skin bacteria (P. acnes)']
      ], 'Source: AANA The Shoulder ch. 17 (Gupta, LaFosse).'),
      pearl('The steps of bone procedures are not given here. Use the book chapter and an experienced surgeon.')
    ] }
  ]
});

/* ------------------------------------------------------------------ S26 */
export const scopyPosteriorMdi = pack({
  id: 'scopy-posterior-mdi-guide', title: 'Posterior Instability and MDI', place: 'scopyShoulderInstab', updated: '2026-12-24',
  summary: 'Back instability and multidirectional instability: examination, MRI, when to operate, the repair and the rehab',
  aliases: ['posterior shoulder instability', 'posterior labral tear', 'reverse Bankart', 'Kim lesion', 'multidirectional instability', 'MDI', 'sulcus sign', 'Beighton score', 'capsular plication', 'inferior capsular shift', 'posterior capsular tear', 'push-pull test', 'jerk test'],
  badges: ['DeLee & Drez ch. 47 and 48', 'Randelli ch. 37'],
  basis: 'DeLee & Drez ch. 47 (Bradley, Tejwani: posterior instability) and ch. 48 (Tokish: multidirectional instability)',
  tagline: 'Posterior instability and MDI both start with long, good physiotherapy. Surgery repairs the labrum or tightens the capsule, then the muscles are woken up early.',
  stats: [
    ['6 months', 'Least time of therapy before surgery for posterior instability', 'info', 'DeLee ch. 47.'],
    ['>3 of 9', 'Beighton score: general loose joints', 'info', 'DeLee ch. 48, Table 48-1.'],
    ['6 weeks', 'Neutral-rotation sling after plication, with early muscle work from day 1', 'warn', 'DeLee ch. 48 (author’s plan).']
  ],
  look: [
    ['Vague pain, clicking, a shoulder that feels loose above the horizontal', 'DeLee ch. 47: two thirds of athletes who needed surgery had trouble outside sport.'],
    ['Loose joints, a sulcus sign that reproduces the symptoms', 'DeLee ch. 48.']
  ],
  act: [
    ['Test with the jerk, Kim and circumduction tests. Check Beighton and sulcus', 'DeLee ch. 47 and 48.'],
    ['Treat with 6 months of rehab first. Use MRI arthrogram to plan', 'DeLee ch. 47 and 48.'],
    ['Repair inferior to superior with anchors. Do not use heat', 'DeLee ch. 47: thermal capsulorrhaphy is not advised.']
  ],
  flags: [
    ['Chondrolabral retroversion above 10°', 'DeLee ch. 47: an indication for surgery.'],
    ['Collagen disorder (Ehlers-Danlos, Marfan)', 'DeLee ch. 48: poorer results after stabilisation.'],
    ['Posterior anchor angle too flat (under 30°)', 'DeLee ch. 47: risk of damaging the cartilage.']
  ],
  numbers: ['Skin dimple over the back of the deltoid: 62% sensitive, 92% specific (DeLee ch. 47).', 'Kim plus jerk test: 97% sensitive for a back-lower labral tear (DeLee ch. 47).', 'Each plication stitch cuts joint volume by 10%. Five equal an open shift (DeLee ch. 48).'],
  key: [
    ['Posterior instability is 2 to 10% of instability. Its results are less steady than front repairs.', 'DeLee ch. 47.'],
    ['MDI: loose joints plus a loose capsule, usually worst below. Laxity is not instability.', 'DeLee ch. 48.'],
    ['After MDI surgery: still the arm, but wake the cuff and scapular muscles from day 1.', 'DeLee ch. 48.']
  ],
  glance: [
    sequence('Posterior repair', 'Diagnose: exam and MRI arthrogram', 'Rehab for 6 months', 'Portals: back, front, 7 o’clock', 'Prepare the rim', 'Anchors inferior to superior', 'Sling in 30° abduction, no internal turn'),
    cards('Two conditions, one rule: rehab first', ['Layers', 'Posterior labral tear', 'Anchor repair', 'op'], ['Activity', 'MDI', 'Plication of the loose capsule', 'op'], ['Ban', 'Heat shrinkage', 'Not advised', 'danger']),
    dodont(['Reproduce the patient’s symptoms with the test', 'Look for a collagen disorder', 'Start cuff and scapular muscle work early'], ['Call laxity instability', 'Use thermal shrinkage', 'Leave the arm in a sling with no muscle work'])
  ],
  mistakes: [
    ['Calling a loose shoulder unstable because the sulcus sign is positive', 'Laxity is common in healthy people and athletes. Elite swimmers rely on it.', 'The sulcus must reproduce the patient’s symptoms (DeLee ch. 48).'],
    ['Using heat to shrink the capsule', 'In published series 21% to 47% failed, with stiffness and nerve problems.', 'Use sutures. Thermal capsulorrhaphy is not advised (DeLee ch. 47 and 48).'],
    ['Operating before a full course of rehab', 'Therapy helps up to 70% of athletes with posterior instability.', 'Rehab for at least 6 months first (DeLee ch. 47).']
  ],
  from: 'DeLee & Drez: ch. 47 (Bradley JP, Tejwani SG) and ch. 48 (Tokish JM).',
  refs: ['delee-4e-ch47', 'delee-4e-ch48', 'randelli-2016-ch37'],
  verify: [
    'Glenoid retroversion: DeLee ch. 47 gives above 10° of chondrolabral retroversion as an indication for surgery. Randelli ch. 37 calls more than −7° in the sagittal plane excessive, with an average of −10° in posterior instability against −4° in controls, and says even CT measures it poorly. These are different measurements and thresholds. AANA has no posterior instability chapter beyond ch. 21, which we did not use.',
    'Non-operative success: Randelli ch. 37 gives 70 to 89% for atraumatic and 16% for traumatic instability (one study). DeLee ch. 47 gives no matching split in the parts we used. We show Randelli only.',
    'Open posterior repair series in DeLee ch. 47 give recurrence 13.3% (33 shoulders) and 19% (44 shoulders). Arthroscopic series were not read in full. We show only what the chapter states.',
    'Rehab times are the chapter authors’ own plans. DeLee ch. 47 allows return to sport at 6 to 9 months, and ch. 48 at about 6 months.',
    'The Kim test, jerk test and circumduction tests are described by the chapter authors. Their sensitivity comes from the quoted studies, which we did not open.',
    'AANA ch. 21 (posterior Bankart) was not used. DeLee ch. 47 and 48 give a single view of the technique.',
    'The push-pull test and the hyperabduction test (above 105°) are as given in ch. 48.'
  ],
  parts: [
    { id: 'post-exam', title: 'Posterior instability: findings', blocks: [
      quickFig('scopy-sh-dl47_1', 'A posterior labral tear from the glenoid (right shoulder, viewed from the front portal).', D47('47-1', '518')),
      facts(
        ['Posterior instability is about 2 to 10% of shoulder instability. It follows a fall on the arm, or repeated loading such as weight-lifting, rowing and throwing follow-through.', 'DeLee ch. 47.'],
        ['Symptoms are vague: pain, weakness, clicking, and a loose feeling. 90% of patients with symptoms noticed clicking in one study.', 'DeLee ch. 47.'],
        ['Look for a skin dimple over the back of the deltoid. It is 62% sensitive and 92% specific.', 'DeLee ch. 47.'],
        ['Jerk test: a clunk as the head slides back. Kim test with the jerk test: 97% sensitive for a back-lower labral tear. Circumduction test: a clunk as the head reduces.', 'DeLee ch. 47.']
      ),
      fig('scopy-sh-dl47_2', 'Posterior labral splitting and tear (right shoulder, viewed from the back portal, patient on the side).', D47('47-2', '518')),
      table('Kim classification of the back labral tear', ['Type', 'What'], [
        ['I', 'Incomplete detachment'],
        ['II (the Kim lesion)', 'Hidden complete detachment'],
        ['III', 'Erosion of the cartilage where it meets the labrum'],
        ['IV', 'Flap tear']
      ], 'Source: DeLee & Drez ch. 47.'),
      fig('scopy-sh-dl47_6', 'MR arthrogram, axial, left shoulder: type I Kim lesion, a fissure at the back chondrolabral junction without displacement (arrow).', D47('47-6', '522')),
      fig('scopy-sh-dl47_8', 'MR arthrogram, axial, left shoulder: type III Kim lesion, chondrolabral erosion with loss of contour (arrow).', D47('47-8', '522')),
      link('/topic/scopy-labrum-mri-guide', 'Labrum on MRI', 'Posterior labrum and Kim lesions'),
      link('/topic/scopy-instability-exam-guide', 'Instability examination', 'Jerk test, Kim test and the others')
    ] },
    { id: 'post-esske', title: 'Posterior instability: the ESSKA view', blocks: [
      table('Where Randelli ch. 37 adds to DeLee ch. 47', ['Point', 'DeLee ch. 47 (shown first)', 'Randelli ch. 37 (Kovacic, Funk, Gleyze)'], [
        ['Exam', 'Jerk, Kim and circumduction tests. Kim plus jerk 97% sensitive.', 'Same 97% for Kim plus jerk. Adds the Wrightington test: resisted flexion in full adduction and inward turn, sensitivity 83% but low specificity.'],
        ['Glenoid shape', 'Retroversion above 10° is an indication for surgery.', 'Retroversion beyond −7° is excessive. CT measures version poorly, and it is not known if shape change comes before or after instability.'],
        ['Imaging', 'MRI arthrogram.', 'MR arthrogram is the gold standard but not 100%. Strong clinical suspicion should override a normal scan and lead to arthroscopy. Add bone-enhancing T1 sequences. CT for bone loss and version.'],
        ['Without surgery', 'Rehab for 6 months first.', 'About two thirds improve with strengthening and nerve-muscle retraining. Success 70 to 89% in atraumatic and only 16% in traumatic instability. Surgery rarely works for voluntary or pure muscle-pattern instability.'],
        ['Arthroscopic repair', 'Anchors inferior to superior.', 'Mean 2.3 anchors (1 to 4), first portal much more lateral than the usual soft spot, capsular plication added if the lower capsule is lax. Arthroscopic results equal or better than open in the reviews quoted.'],
        ['Bone problems', 'Not detailed here.', 'Reverse bony Bankart, glenoid hypoplasia, large reverse Hill-Sachs: open or arthroscopic bone block (iliac crest or acromion). Reverse Hill-Sachs from about 10% of the surface may matter. Over 50% needs rotational osteotomy or a big reconstruction.']
      ], 'Source: DeLee ch. 47; Randelli ch. 37. Figures from the authors are series, not trials.'),
      facts(
        ['Posterior instability comes from one injury, from cumulative microtrauma (the commonest, in weight lifters, throwers, racket sports, rugby, swimmers), or from lax joints without a true dislocation.', 'Randelli ch. 37.'],
        ['Early open series failed often: Hawkins 50% after assorted procedures and Tibone 40% in athletes after staples. Those groups mixed in multidirectional and inferior instability.', 'Randelli ch. 37.'],
        ['Options for a large reverse Hill-Sachs: lesser tuberosity transfer (Neer) is more used than the original subscapularis tendon transfer (McLaughlin). Arthroscopic reverse remplissage fixes the subscapularis into the defect with anchors.', 'Randelli ch. 37.']
      )
    ] },
    { id: 'post-plan', title: 'Posterior instability: who gets surgery', blocks: [
      facts(
        ['Start with rehab for at least 6 months: cuff, back of the deltoid and shoulder-blade muscles. Up to 70% of athletes improve.', 'DeLee ch. 47.'],
        ['It works better in an atraumatic cause than in loose joints or one clear injury.', 'DeLee ch. 47.'],
        ['The authors operate if 6 months or more of therapy fail, MRI arthrogram shows a large labral tear, chondrolabral retroversion is above 10°, there is a reverse HAGL or a posterior capsular tear, or the athlete cannot return to sport.', 'DeLee ch. 47 (authors’ indications).'],
        ['Open repairs gave 13.3% recurrence (33 shoulders, 25 months) and 19% (44 shoulders, poor if older than 37 or with chondral damage). Results are less steady than for front repairs.', 'DeLee ch. 47.'],
        ['Heat shrinkage of the capsule gave poor results (21% to 47% failure in series quoted). The authors do not advise it.', 'DeLee ch. 47.']
      ),
      warn('A rotator interval closure is not needed for posterior instability alone. It is added in MDI with a posterior part, when the sulcus is 2+ and does not drop with the arm turned out 30°.')
    ] },
    { id: 'post-repair', title: 'Posterior repair step by step', blocks: [
      how(
        ['Portals', 'Back portal, front portal and a modified back portal 1 cm lower and 1 cm lateral to the usual one. A 7 o’clock portal gives the angle for the lowest anchor.', 'DeLee ch. 47.'],
        ['Look', 'Check the back labrum from both front and back portals. Look for a capsular tear, a split in the labrum and a loose capsule.', 'DeLee ch. 47.'],
        ['Prepare', 'A chisel or elevator frees the torn labrum. A shaver roughens the glenoid rim so that the tissue will heal.', 'DeLee ch. 47.'],
        ['Anchors', 'Use an offset drill guide. Aim at more than 30° to the rim. A flatter angle, under 30°, risks cartilage damage.', 'DeLee ch. 47.'],
        ['Order', 'Inferior to superior. For a tear from 6 to 9 o’clock in a right shoulder: anchors at 6:30, 7:30, 8:30 and 9:30. The first anchor sits higher than the lowest edge of the tear so the tissue is shifted up.', 'DeLee ch. 47.'],
        ['Knot', 'Turn the anchor so the sutures lie square to the rim. The knot sits away from the cartilage.', 'DeLee ch. 47.']
      ),
      fig('scopy-sh-dl47_10', 'A discrete posterior capsular tear in an athlete with repeated back subluxation (right shoulder, viewed from the front portal).', D47('47-10', '525')),
      fig('scopy-sh-dl47_11', 'A chisel lifts the scarred labrum off the glenoid rim (right shoulder, front portal).', D47('47-11', '525')),
      fig('scopy-sh-dl47_12', 'A motorised shaver roughens the rim at the back-top end of the tear (right shoulder, back portal).', D47('47-12', '525')),
      fig('scopy-sh-dl47_13', 'An offset drill guide places the lowest anchor on the edge of the glenoid face (right shoulder, front portal).', D47('47-13', '525')),
      fig('scopy-sh-dl47_16', 'The finished posterior labral repair (right shoulder, front portal).', D47('47-16', '527')),
      pearl('If the back band of the lower capsule is tight, the authors release it from 10 to 8 o’clock in a right shoulder, about 5 mm from the rim (DeLee ch. 47).'),
      table('Rehab after posterior labral repair', ['When', 'What'], [
        ['Day 0', 'Sling with an abduction pillow (30° abduction, no internal turn). Ice for 3 days'],
        ['Day 1', 'Elbow, wrist and finger motion'],
        ['Week 1', 'Physio starts: passive flexion and scapular-plane abduction to 90°'],
        ['Weeks 1 to 6', 'Full passive motion'],
        ['Week 6', 'Sling off. Active-assisted motion'],
        ['By 3 months', 'Full active motion. Strength work from 2 to 3 months'],
        ['At 80% strength', 'Sport-specific rehab, about 4 to 6 months'],
        ['6 to 9 months', 'Return to sport. Throwers follow a throwing programme over 2 to 3 months']
      ], 'Source: DeLee & Drez ch. 47 (authors’ plan).')
    ] },
    { id: 'mdi-exam', title: 'MDI: diagnosis', blocks: [
      facts(
        ['MDI: front and back instability with a loose joint below. Neer and Foster named it in 1980.', 'DeLee ch. 48.'],
        ['Laxity is not instability. Many healthy people and athletes (elite swimmers) are lax. A test counts only if it reproduces the symptoms.', 'DeLee ch. 48.'],
        ['Check the whole patient: Beighton score, skin and scars for a collagen disorder (Ehlers-Danlos, Marfan).', 'DeLee ch. 48.'],
        ['Sulcus sign: pull the arm down. A gap under the acromion above 2 cm, or a sulcus at 90° of abduction, means major lower laxity.', 'DeLee ch. 48.'],
        ['Hyperabduction test (Gagey): passive abduction above 105° is positive. Normal averages more than 90°.', 'DeLee ch. 48.']
      ),
      table('Beighton score (DeLee ch. 48, Table 48-1)', ['Test', 'Points'], [
        ['Little finger bent back beyond 90°', '1 each hand'],
        ['Thumb touches the forearm', '1 each hand'],
        ['Elbow hyperextends beyond 10°', '1 each elbow'],
        ['Knee hyperextends beyond 10°', '1 each knee'],
        ['Palms flat on the floor, knees straight', '1'],
        ['Total', '9 at most. Above 3 = general laxity']
      ], 'Source: DeLee & Drez ch. 48, Table 48-1.'),
      table('Load and shift grades (Table 48-2)', ['Grade', 'What the head does'], [
        ['0', 'Little or no movement'],
        ['1', 'Rides up to the labrum'],
        ['2', 'Moves off the glenoid and goes back on its own'],
        ['3', 'Moves off and stays out']
      ], 'Source: DeLee & Drez ch. 48. Posterior shift: the push-pull test controls the back movement.'),
      remember(['Sulcus, Beighton, shift, symptoms', 'Four checks for MDI. The symptom match matters most.'])
    ] },
    { id: 'mdi-treat', title: 'MDI: treatment', blocks: [
      facts(
        ['Rehab first for 6 months to a year, then keep exercising for life. Fix the shoulder-blade motion too.', 'DeLee ch. 48.'],
        ['Results are mixed. Burkhead and Rockwood: 83% good or excellent in atraumatic instability, nearly 90% in MDI. Kiss: 61%. Misamore (64 patients): at 2 years 66% had surgery or only a fair or poor result, and at 8 years only 30% avoided surgery with a good result.', 'DeLee ch. 48.'],
        ['Surgery is for failed long rehab, after a frank talk about the need for rehab afterwards. The fault is a loose capsule, mostly below.', 'DeLee ch. 48.'],
        ['Open inferior capsular shift was the original operation. High satisfaction and few recurrences.', 'DeLee ch. 48.'],
        ['Arthroscopic plication: each stitch reduces joint volume 10% and five equal an open shift. Gartsman: 47 patients, 35 months, 94% good or excellent, 2% recurrence, 85% back to sport.', 'DeLee ch. 48.'],
        ['Heat shrinkage has been largely abandoned (failures, cartilage damage and nerve injury).', 'DeLee ch. 48.'],
        ['Rotator interval closure is debated. In the lab it does not reduce lower translation but does limit outward turn. Use it with care.', 'DeLee ch. 48.']
      ),
      warn('Collagen disorders do worse. Series are short-term and may worsen over time.'),
      how(
        ['Author’s method', 'Fix any other lesion first, then plicate the capsule. Start low on the side of the main problem. Prepare the capsule with a rasp or shaver (no suction).', 'DeLee ch. 48 (authors’ preferred technique).'],
        ['Anchors', 'Double-loaded anchors at about 5:30 and 7:30, grasping both sides of the cardinal ligaments. Take only a full-thickness bite of capsule to protect the axillary nerve.', 'DeLee ch. 48.'],
        ['Amount', 'About 1 cm. Each stitch builds on the last, moving superiorly. No routine interval closure. Re-check the shift at the end.', 'DeLee ch. 48.']
      ),
      table('Rehab after MDI plication (author’s plan)', ['When', 'What'], [
        ['0 to 6 weeks', 'Neutral turn in a sling with a small abduction pillow. Hand, wrist and elbow at once. Isometric cuff and scapular exercises from day 1'],
        ['6 weeks', 'Check stiffness and muscle rhythm. Sling off. Move toward the goals'],
        ['By 3 months', 'Smooth shoulder-blade rhythm and most motion back'],
        ['3 to 6 months', 'Fine-tune motion. Load low to high, slow to fast, one direction to many'],
        ['About 6 months', 'Full activity. Return to play is a team decision']
      ], 'Source: DeLee & Drez ch. 48. In one study muscle strength fell 54% after 7 weeks of immobilisation.')
    ] }
  ]
});
