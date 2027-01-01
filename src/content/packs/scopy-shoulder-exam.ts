import { cards, dodont, facts, fig, link, pack, pearl, quickFig, sequence, table, warn } from './kit';

const DEL = (ch: number, authors: string, f: string, pg: string) => `Courtesy: DeLee JC, Drez D Jr, Miller MD (eds). DeLee & Drez’s Orthopaedic Sports Medicine, 4th ed (Elsevier, 2015), chapter ${ch} (${authors}), Fig. ${f}, p. ${pg}.`;
const D43 = (f: string, pg: string) => DEL(43, 'Matzkin EG, Hampton DM, Gill TA', f, pg);
const D50 = (f: string, pg: string) => DEL(50, 'Economopoulos K, Brockmeier SF', f, pg);
const SO = (ch: number, f: string) => `Courtesy: Itoi E. Shoulderology: Searching for Whys Related to the Shoulder (Springer, 2023), chapter ${ch}, Fig. ${f}.`;

/* ------------------------------------------------------------------ S5 */
export const scopyCuffExam = pack({
  id: 'scopy-cuff-exam-guide', title: 'Cuff and Impingement Examination', place: 'scopyShoulderAssess', updated: '2026-12-23',
  summary: 'Painful arc, Neer, Hawkins, palpating the defect, empty can and full can, lag signs, hornblower, lift-off, belly press and bear hug: how, what it shows, and what it misses',
  aliases: ['rotator cuff examination', 'impingement test', 'Neer sign', 'Hawkins sign', 'painful arc', 'empty can', 'full can', 'supraspinatus test', 'external rotation lag sign', 'hornblower sign', 'dropping sign', 'lift-off test', 'internal rotation lag sign', 'belly press', 'bear hug', 'subscapularis test', 'infraspinatus test', 'teres minor test'],
  badges: ['Shoulderology ch. 2', 'DeLee & Drez ch. 43'],
  basis: 'Itoi, Shoulderology (2023) ch. 2 · DeLee & Drez ch. 43 (Matzkin, Hampton, Gill)',
  tagline: 'Match each test to one muscle. Supraspinatus: full can. Infraspinatus: lag at the side. Teres minor: hornblower and dropping. Subscapularis: lift-off, belly press, bear hug.',
  stats: [
    ['75% / 70%', 'Accuracy of full can / empty can for a supraspinatus tear', 'info', 'Shoulderology ch. 2 (Itoi 1999). The difference was not significant.'],
    ['40°', 'External rotation lag: under 40° = infraspinatus only; over 40° = teres minor too', 'warn', 'Shoulderology ch. 2 (Collin 2015).'],
    ['Same as MRI', 'Palpating a supraspinatus defect (reported)', 'ok', 'Shoulderology ch. 2: equal to MRI or ultrasound for a full-thickness tear.']
  ],
  look: [
    ['Wasting of supraspinatus and infraspinatus from behind.', 'Shoulderology ch. 2. Wasting of both fits a massive cuff tear; infraspinatus alone fits suprascapular nerve palsy.'],
    ['Active versus passive motion, both sides.', 'Shoulderology ch. 2. Active lost, passive kept = weakness or pain on moving.']
  ],
  act: [
    ['Use the full can test if pain stops you doing the empty can.', 'Shoulderology ch. 2: thumb-down tends to cause subacromial pain.'],
    ['Test each cuff muscle alone and compare with the other side.', 'Shoulderology ch. 2.'],
    ['Use lag signs: they show weakness without needing the patient’s effort.', 'Shoulderology ch. 2.']
  ],
  flags: [
    ['Belly press with the elbow behind the body: latissimus is helping, not the subscapularis.', 'DeLee ch. 43. Bring the elbow forward.'],
    ['Pain inhibits strength. A weak, painful test can mean pain, not tear.', 'Shoulderology ch. 2: an injection into the bursa separates pain from weakness.'],
    ['Neer and Hawkins are not specific for one tendon.', 'DeLee ch. 43. A positive test is pain in the subacromial space: impingement or cuff injury.']
  ],
  numbers: ['Empty can: 90° elevation in the scapular plane, thumb down.', 'Lift-off: hand on the lower back, lift it away.', 'Bear hug: upper subscapularis with the elbow low, lower part with the elbow high (DeLee ch. 43).'],
  key: [
    ['Tests give a probability, not a diagnosis. Put them next to the history and imaging.', 'DeLee ch. 43.'],
    ['Lag signs are better than push tests: they show a muscle that cannot hold a position, not just pain.', 'Shoulderology ch. 2.'],
    ['Weakness can be failure to make force (wasted or paralysed muscle) or failure to carry force (ruptured tendon).', 'Shoulderology ch. 2.']
  ],
  glance: [
    cards('One test for each muscle', ['Hand', 'Supraspinatus', 'Full can or empty can', 'info'], ['Hand', 'Infraspinatus', 'External rotation lag at the side', 'info'], ['Hand', 'Teres minor', 'Hornblower and dropping sign', 'info'], ['Hand', 'Subscapularis', 'Lift-off, belly press, bear hug', 'info']),
    sequence('Cuff examination in order', 'Look from behind for wasting', 'Move: active, then passive', 'Neer and Hawkins for impingement', 'Strength of each muscle, compare sides', 'Lag signs', 'Local anaesthetic test if pain blocks strength'),
    dodont(['Test both shoulders, the good one first', 'Say which test and which side was positive'], ['Call it a tear from pain alone', 'Use one test to rule a tear out'])
  ],
  mistakes: [
    ['Reading a weak, painful empty can as a tear', 'The thumb-down position often hurts the subacromial space, and pain alone weakens the push.', 'Try the full can, test the lag signs, or inject local anaesthetic into the bursa and repeat.'],
    ['Testing the subscapularis only with a hand-behind-back', 'Many patients cannot get the hand behind the back. In belly press the latissimus can take over if the elbow is behind the body.', 'Use belly press (elbow forward) and bear hug, and look at the internal rotation lag.'],
    ['Missing the teres minor', 'A tear of the infraspinatus alone looks the same as one with the teres minor unless you test at 90° of abduction.', 'Test the hornblower and dropping signs in abduction. Over 40° of lag points to teres minor too.']
  ],
  from: 'Itoi E, Shoulderology (Springer, 2023), ch. 2 Physical Examination of the Shoulder; Matzkin EG, Hampton DM, Gill TA, DeLee & Drez ch. 43.',
  refs: ['itoi-shoulderology-2023', 'delee-4e-ch43'],
  verify: [
    'The accuracy numbers (75% and 70%, and the 40° lag cut-off) come from single studies quoted in Shoulderology (Itoi 1999; Collin 2015). We did not open the original papers.',
    'Shoulderology says palpation of a supraspinatus defect is as accurate as MRI or ultrasound; no number is given, so none is shown here.',
    'DeLee notes that some investigators question the value of the Neer and Hawkins tests for impingement. Sensitivity and specificity for each test are not given in these two sources, and we do not show any.',
    'The drop arm test and Jobe’s test are not described in these two sources and are left out. A later update can add them from another opened source.',
    'Page numbers of the Shoulderology figures are not printed in the PDF we have, so figures are cited by number only.'
  ],
  parts: [
    { id: 'impinge', title: 'Pain tests: arc, Neer, Hawkins', blocks: [
      quickFig('scopy-sh-dl43_2', 'Cuff strength tests. A empty can (supraspinatus). B resisted external rotation (infraspinatus). C lift-off (subscapularis).', D43('43-2', '448')),
      table('Impingement signs', ['Sign', 'How', 'Positive when'], [
        ['Painful arc', 'The patient raises and lowers the arm', 'Pain on the way up or down (active)'],
        ['Neer', 'Hold the scapula still. Lift the arm forwards passively, with the arm turned in or out', 'Pain around 90° of elevation'],
        ['Hawkins', 'Arm at 90° of forward flexion (or the modified test at 90° abduction). Turn the arm inwards', 'Pain in the subacromial space'],
        ['Impingement test', 'Repeat the sign after local anaesthetic in the bursa', 'Pain goes away']
      ], 'Source: Shoulderology ch. 2; DeLee & Drez ch. 43.'),
      facts(
        ['Pain on active movement is a “painful arc”. Pain on passive movement is the “impingement sign”.', 'Shoulderology ch. 2.'],
        ['The site of impingement changes with arm rotation, so doing Neer in internal and in external rotation helps to find the site.', 'Shoulderology ch. 2.'],
        ['Neer and Hawkins both show pain in the subacromial space. That can be impingement or a cuff injury.', 'DeLee ch. 43.']
      )
    ], more: [
      fig('scopy-sh-so2_6', 'Neer sign: the scapula is held; the arm is lifted forwards and lowered, turned inwards (a) or outwards (b).', SO(2, '2.6')),
      fig('scopy-sh-so2_7', 'Hawkins sign: arm turned inwards at 90° of flexion (a). The modified method uses 90° of abduction (b).', SO(2, '2.7')),
      fig('scopy-sh-so2_4', 'Palpating a defect: with the shoulder in slight extension the supraspinatus tendon comes out in front of the acromion, so a full-thickness tear can be felt.', SO(2, '2.4')),
      facts(
        ['Palpate with the shoulder in slight extension. The tendon lies just in front of the acromion. Turning the arm helps.', 'Shoulderology ch. 2.']
      )
    ] },
    { id: 'strength', title: 'Supraspinatus, infraspinatus and teres minor', blocks: [
      table('Posterior cuff tests', ['Test', 'How', 'Positive means'], [
        ['Empty can', 'Arms at 90° elevation in the scapular plane, thumbs down. Push down against the patient', 'Weak: supraspinatus tear (but painful)'],
        ['Full can', 'Same, thumbs up. Less pain', 'Weak: supraspinatus tear'],
        ['External rotation lag', 'Elbow at 90° at the side. Rotate out fully and let go', 'Arm drifts back: infraspinatus tear'],
        ['Hornblower', 'Hand to the mouth', 'Lifts the elbow high and bends the wrist back: infraspinatus and teres minor'],
        ['Dropping sign', 'Hold the arm in abduction and external rotation, then let go', 'It drops: teres minor not working']
      ], 'Source: Shoulderology ch. 2; DeLee & Drez ch. 43.'),
      facts(
        ['Full can (75%) and empty can (70%) are about as accurate.', 'Shoulderology ch. 2.'],
        ['Isolated infraspinatus tear: lag under 40°, negative hornblower and negative dropping sign. Infraspinatus plus teres minor: lag over 40°, positive hornblower and positive dropping sign.', 'Shoulderology ch. 2 (Collin 2015).'],
        ['A horn blower’s sign suggests severe infraspinatus and teres minor weakness and possibly a massive cuff tear.', 'DeLee ch. 43.']
      ),
      pearl('Memory aid: “can” for supraspinatus, “lag” for infraspinatus, “horn and drop” for teres minor.')
    ], more: [
      fig('scopy-sh-so2_8', 'Empty can test: both arms at 90° in the scapular plane, thumbs down; the examiner pushes down. If the patient cannot hold, the test is positive (b).', SO(2, '2.8')),
      fig('scopy-sh-so2_9', 'Full can test: thumbs up. Positive if the patient cannot hold the arm up (b).', SO(2, '2.9')),
      fig('scopy-sh-so2_10', 'External rotation lag, normal side: the arm stays in full external rotation when released.', SO(2, '2.10')),
      fig('scopy-sh-so2_11', 'External rotation lag, torn infraspinatus: the arm drifts back, here by about 60°.', SO(2, '2.11')),
      fig('scopy-sh-so2_12', 'Hornblower sign: the elbow lifts and the wrist bends back to reach the mouth.', SO(2, '2.12')),
      fig('scopy-sh-so2_13', 'Dropping sign, normal: the arm stays up when released.', SO(2, '2.13')),
      fig('scopy-sh-so2_14', 'Dropping sign, torn teres minor: the forearm falls back to neutral.', SO(2, '2.14'))
    ] },
    { id: 'subscap', title: 'Subscapularis', blocks: [
      table('Subscapularis tests', ['Test', 'How', 'Positive'], [
        ['Lift-off', 'Back of the hand on the lower back; lift it away', 'Cannot lift it off'],
        ['Internal rotation lag', 'Lift the hand passively off the back and let go', 'The hand drops on to the back'],
        ['Belly press', 'Press the belly with hand and elbow in the same plane', 'Cannot; extends the shoulder and bends the wrist'],
        ['Bear hug', 'Palm on the opposite shoulder, resist the examiner pulling it off', 'The examiner can easily lift the hand off']
      ], 'Source: Shoulderology ch. 2; DeLee & Drez ch. 43.'),
      facts(
        ['At the lower-back position the other internal rotators stop working, so only the subscapularis can lift the hand off.', 'Shoulderology ch. 2.'],
        ['If the hand cannot get to the back, use belly press.', 'Shoulderology ch. 2.'],
        ['In belly press the latissimus can take over. Bringing the elbow forward isolates the subscapularis.', 'DeLee ch. 43.'],
        ['Bear hug: with the elbow low it tests the upper subscapularis; with the elbow raised, the lower part.', 'DeLee ch. 43.']
      ),
      link('/topic/scopy-cuff-biceps-anatomy-guide', 'Rotator cuff and biceps anatomy')
    ], more: [
      fig('scopy-sh-so2_15', 'Lift-off test: the left hand lifts off the back (normal). The right cannot (positive).', SO(2, '2.15')),
      fig('scopy-sh-so2_16', 'Internal rotation lag, normal side: the hand stays lifted off the back when released.', SO(2, '2.16')),
      fig('scopy-sh-so2_17', 'Internal rotation lag, torn subscapularis: the hand drops to the back.', SO(2, '2.17')),
      fig('scopy-sh-so2_18', 'Belly press: normal (a). With a weak subscapularis the patient extends the shoulder and bends the wrist (b).', SO(2, '2.18')),
      fig('scopy-sh-so2_19', 'Bear-hug test: on the normal side (a) the examiner cannot lift the hand. On the torn side (b) it lifts easily.', SO(2, '2.19'))
    ] }
  ]
});

/* ------------------------------------------------------------------ S6 */
export const scopyBicepsSlapExam = pack({
  id: 'scopy-biceps-slap-exam-guide', title: 'Biceps, SLAP and AC Examination', place: 'scopyShoulderAssess', updated: '2026-12-23',
  summary: 'Speed, Yergason, Popeye sign, O’Brien, resisted supination external rotation, crank, biceps tension test, AC tenderness and cross-body adduction',
  aliases: ['Speed test', 'Yergason test', 'Popeye sign', 'O’Brien test', 'active compression test', 'crank test', 'SLAP test', 'biceps tension test', 'resisted supination external rotation', 'cross-body adduction', 'AC joint examination', 'biceps tendinitis', 'labral tear examination'],
  badges: ['DeLee & Drez ch. 43', 'Shoulderology ch. 2, 8, 9'],
  basis: 'DeLee & Drez ch. 43 (Matzkin, Hampton, Gill) · Itoi, Shoulderology ch. 2, 8, 9',
  tagline: 'For the biceps, look and feel in the groove, then Speed and Yergason. For the labrum, SLAP tests are many but none is clearly the best, so combine them with the story.',
  stats: [
    ['Groove pain', 'Speed and Yergason are positive when pain is felt in the bicipital groove', 'info', 'Shoulderology ch. 8.'],
    ['60%', 'Of patients with a cuff tear also have biceps tendinitis', 'warn', 'Shoulderology ch. 8.'],
    ['Similar', 'Accuracy of the many SLAP tests', 'warn', 'Shoulderology ch. 9: diagnostic accuracy is almost the same.']
  ],
  look: [
    ['Popeye sign: biceps belly shifted down and bulging.', 'Shoulderology ch. 8. In a heavy arm, bend the elbow and turn the palm up to show it.'],
    ['Bruising down the arm after the injury.', 'Shoulderology ch. 8: a bruise from a torn tendon can reach the elbow.']
  ],
  act: [
    ['Press the bicipital groove and note tenderness.', 'Shoulderology ch. 8: groove tenderness is a common finding of tendinitis.'],
    ['Do two or three SLAP tests, not one.', 'Shoulderology ch. 9. They have similar accuracy.'],
    ['For the AC joint: tenderness on the joint plus cross-body or abduction-internal rotation pain.', 'DeLee ch. 43; Shoulderology ch. 2.']
  ],
  flags: [
    ['Catching, locking or popping with overhead sport: labral tear.', 'DeLee ch. 43.'],
    ['A bulge that comes after a pull: proximal biceps rupture.', 'Shoulderology ch. 8. The tendon often fails near its labral attachment.'],
    ['In the resisted supination test, pain behind the shoulder or fear is a negative result.', 'DeLee ch. 43.']
  ],
  numbers: ['O’Brien: arm at 90° forward flexion, elbow straight, 10–15° across the body.', 'Crank: arm elevated 160° in the scapular plane, axial load, rotate in and out.', 'Resisted supination test: shoulder abducted 90°, elbow 65–70°.'],
  key: [
    ['Biceps tendinitis and SLAP lesions often live together with cuff tears. Examine the cuff as well.', 'Shoulderology ch. 8.'],
    ['An injection of local anaesthetic in the groove that removes the pain in Speed and Yergason confirms the biceps as the source.', 'Shoulderology ch. 8.'],
    ['SLAP lesions run from back to front, ending before the middle notch of the glenoid, and include the biceps attachment.', 'DeLee ch. 43.']
  ],
  glance: [
    cards('Which test for which problem', ['Search', 'Biceps in the groove', 'Speed, Yergason, groove tenderness', 'info'], ['Search', 'SLAP lesion', 'O’Brien, crank, resisted supination, biceps tension', 'warn'], ['Search', 'AC joint', 'Tender joint, cross-body adduction', 'info']),
    sequence('Labral screen', 'Ask about catching, locking, popping and overhead pain', 'Do O’Brien (pain in pronation, less in supination)', 'Add crank or resisted supination test', 'Compare with imaging'),
    dodont(['Combine tests and the history', 'Check the cuff as well'], ['Rely on a single SLAP test', 'Count back pain as positive'])
  ],
  mistakes: [
    ['Calling O’Brien positive for any pain', 'The test is positive when the thumb-down position hurts and the palm-up position hurts less. Pain in both is not a clear SLAP sign, and can come from the AC joint.', 'Compare both positions and ask where it hurts: inside the joint, or on top at the AC joint.'],
    ['Ignoring the AC joint', 'Pain on top of the shoulder with cross-body movement is often the AC joint, and O’Brien can also hurt there.', 'Palpate the AC joint and use cross-body adduction.'],
    ['Treating biceps pain alone', 'Biceps tendinitis goes with a cuff tear in about 60% of patients, and with a subscapularis tear the tendon can slip out of its groove.', 'Test the cuff and look for subscapularis weakness.']
  ],
  from: 'Matzkin EG, Hampton DM, Gill TA, DeLee & Drez ch. 43; Itoi E, Shoulderology (2023) ch. 2, 8 and 9.',
  refs: ['delee-4e-ch43', 'itoi-shoulderology-2023'],
  verify: [
    'That O’Brien can also hurt at the AC joint is suggested by the title of a paper in DeLee’s reference list (a test for labral tears and AC joint abnormality), which we did not open.',
    'No sensitivity or specificity numbers are shown for any SLAP test: DeLee names meta-analyses (Hegedus 2008, Luime 2004) and Shoulderology says all tests have similar accuracy, but we did not open those papers.',
    'The Kim test, the jerk test for the labrum and the biceps load tests are on the shortlist but are not described in the two sources we opened, so they are left out for now.',
    'The "60%" and "6%" biceps figures in Shoulderology ch. 8 come from other studies. DeLee (ch. 51, proximal biceps) was not read for this page.',
    'For the resisted supination external rotation test, DeLee gives the starting position and what is positive. No accuracy is given.'
  ],
  parts: [
    { id: 'biceps', title: 'Biceps tendon', blocks: [
      quickFig('scopy-sh-so8_19', 'Speed test: elbow straight, forearm turned up; the patient lifts the arm forward against resistance. Pain in the bicipital groove is positive.', SO(8, '8.19')),
      table('Biceps tests', ['Test', 'How', 'Positive'], [
        ['Groove tenderness', 'Press the bicipital groove', 'Local tenderness'],
        ['Speed', 'Elbow straight, palm up. Lift forward against resistance', 'Pain in the groove'],
        ['Yergason', 'Elbow at 90°, forearm turned down. Turn the palm up against resistance', 'Pain in the groove'],
        ['Popeye sign', 'Look at the arm, bend the elbow and turn the palm up', 'Biceps belly bulges lower down']
      ], 'Source: Shoulderology ch. 8; DeLee & Drez ch. 43.'),
      facts(
        ['Biceps tendinitis comes from repeated stress, from bursitis with a cuff tear, or from impingement. With a subscapularis tear the tendon can slip out of the groove and back in, which irritates it.', 'Shoulderology ch. 8.'],
        ['A torn long head tendon: traumatic in athletes, degenerative over 50 years (often with a cuff tear). Most tears occur at the top, where the tendon joins the superior labrum and its blood supply is poor.', 'Shoulderology ch. 8.']
      )
    ], more: [
      fig('scopy-sh-so8_18', 'Yergason test: elbow at 90° and forearm turned down; the patient turns the palm up against resistance.', SO(8, '8.18')),
      fig('scopy-sh-so8_20', 'Popeye sign: the biceps belly bulges after a rupture of the proximal tendon (arrow).', SO(8, '8.20')),
      facts(
        ['In MRI, effusion around the tendon is not specific for tendinitis. A torn tendon often moves down the arm.', 'Shoulderology ch. 8.']
      )
    ] },
    { id: 'slap', title: 'SLAP and labrum tests', blocks: [
      fig('scopy-sh-dl43_5', 'O’Brien active compression test. A arm forward 90°, across the body 10–15°, thumb down, press down. B repeat with the palm up.', D43('43-5', '450')),
      table('SLAP tests in DeLee and Shoulderology', ['Test', 'How', 'Positive'], [
        ['O’Brien (active compression)', 'Arm forward 90°, elbow straight, 10–15° across, thumb down. Press down. Repeat palm up', 'Pain with thumb down, less or none with palm up'],
        ['Resisted supination external rotation', 'Supine, shoulder abducted 90°, elbow 65–70°. Supinate against resistance while the arm is rotated out', 'Deep or front pain, clicking or catching, or the throwing pain. Not positive if pain is behind'],
        ['Crank', 'Arm up 160° in the scapular plane. Axial load; rotate in and out', 'Pain or the usual catching'],
        ['Biceps tension', 'Same as Speed', 'Pain inside the joint rather than in the groove']
      ], 'Source: DeLee & Drez ch. 43; Shoulderology ch. 9.'),
      facts(
        ['The commonest mechanism is a fall onto the outstretched arm in abduction and slight flexion.', 'DeLee ch. 43.'],
        ['SLAP lesions begin behind, run forward, and stop before the middle glenoid notch. The biceps attachment is included.', 'DeLee ch. 43.'],
        ['Symptoms: pain on raising the arm and catching or popping.', 'DeLee ch. 43.'],
        ['There are many SLAP tests and they have about the same accuracy. Dr Itoi prefers the biceps tension test.', 'Shoulderology ch. 9.']
      ),
      warn('A test that is positive for the labrum does not prove a SLAP lesion needs surgery. Many labral changes are normal variants or age changes. See the SLAP page.')
    ] },
    { id: 'ac', title: 'AC joint', blocks: [
      facts(
        ['Tenderness directly over the AC joint points to AC pathology.', 'DeLee ch. 43.'],
        ['Cross-body adduction: arm forward 90°, pushed across the chest. The patient resists a downward force. Localised pain and weakness across the AC joint suggest AC problems.', 'DeLee ch. 43.'],
        ['Also pain with horizontal flexion or abduction with internal rotation.', 'Shoulderology ch. 2.'],
        ['An AC dislocation is easy to see: the outer end of the clavicle sticks up.', 'Shoulderology ch. 2.']
      ),
      link('/topic/scopy-cuff-exam-guide', 'Cuff and impingement examination')
    ] }
  ]
});

/* ------------------------------------------------------------------ S7 */
export const scopyInstabilityExam = pack({
  id: 'scopy-instability-exam-guide', title: 'Instability Examination', place: 'scopyShoulderAssess', updated: '2026-12-23',
  summary: 'Apprehension and relocation, posterior apprehension, painful jerk, load and shift, sulcus sign, hyperabduction and the difference between laxity and instability',
  aliases: ['shoulder instability exam', 'apprehension test', 'relocation test', 'release test', 'sulcus sign', 'load and shift', 'jerk test', 'Gagey hyperabduction', 'ABIS test', 'posterior apprehension', 'laxity', 'MDI', 'multidirectional instability', 'TUBS', 'AMBRI', 'first dislocation', 'recurrent dislocation'],
  badges: ['Shoulderology ch. 2', 'DeLee & Drez ch. 43'],
  basis: 'Itoi, Shoulderology (2023) ch. 2 · DeLee & Drez ch. 43 (Matzkin, Hampton, Gill)',
  tagline: 'Laxity is not instability. Loose and painless is normal for that person. Instability is loose with symptoms. Test front, back and down, and ask: is this my patient’s own feeling?',
  stats: [
    ['97%', 'Of first-time or recurrent dislocations are anterior', 'info', 'Shoulderology ch. 2.'],
    ['3%', 'Are posterior', 'info', 'Shoulderology ch. 2.'],
    ['>105°', 'Passive abduction that signals a stretched or torn inferior ligament', 'warn', 'Shoulderology ch. 2 (Gagey); DeLee ch. 43 adds “or 15° more than the other side”.']
  ],
  look: [
    ['Sulcus under the acromion with the arm hanging.', 'Shoulderology ch. 2. The head sits low in multidirectional instability.'],
    ['Empty space under the acromion after an anterior dislocation.', 'Shoulderology ch. 2.']
  ],
  act: [
    ['Apprehension test at 60°, 90° and 120° of abduction.', 'Shoulderology ch. 2: the angle at which fear appears shows how far the ligament injury goes.'],
    ['After a positive apprehension, push back on the head: fear goes if the shoulder was unstable (relocation).', 'DeLee ch. 43.'],
    ['Ask: is this the same feeling as in daily life?', 'Shoulderology ch. 2.']
  ],
  flags: [
    ['A sulcus sign that stays in external rotation means the rotator interval is damaged.', 'DeLee ch. 43.'],
    ['Strong apprehension: hold the head so you do not cause a dislocation.', 'Shoulderology ch. 2.'],
    ['A painful jerk test suggests a worse result with non-operative treatment.', 'DeLee ch. 43.']
  ],
  numbers: ['Standard apprehension: 90° abduction, 90° external rotation, horizontal extension.', 'Normal passive abduction with the scapula held: under 90°.', 'Normal translation 8–14 mm with manual testing (DeLee ch. 42).'],
  key: [
    ['Laxity is how loose the shoulder is. Instability is laxity that causes symptoms. There is no “normal” laxity value.', 'Shoulderology ch. 2.'],
    ['TUBS: traumatic, unilateral, Bankart, surgery. AMBRI: atraumatic, multidirectional, bilateral, rehab, rarely inferior shift.', 'DeLee ch. 43.'],
    ['Always test both shoulders. Normal looseness differs between people.', 'DeLee ch. 43.']
  ],
  glance: [
    cards('Which direction', ['Lock', 'Front', 'Apprehension and relocation', 'danger'], ['Lock', 'Back', 'Posterior apprehension, jerk', 'warn'], ['Lock', 'Below', 'Sulcus, ABIS, hyperabduction', 'info']),
    sequence('Instability examination', 'Inspect: sulcus or empty space', 'Load and shift: anterior and posterior', 'Sulcus sign at 0° and in external rotation', 'Hyperabduction', 'Apprehension at 60°, 90°, 120°', 'Relocation'),
    dodont(['Compare both sides', 'Ask if it reproduces the patient’s symptom'], ['Treat looseness without symptoms', 'Force the test in a frightened patient'])
  ],
  mistakes: [
    ['Operating on laxity', 'A loose shoulder that does not hurt or give way is physiological. Surgery for it can leave a stiff, painful shoulder.', 'Operate for instability, which means symptoms that match the test.'],
    ['Testing apprehension at only one angle', 'The angle where fear appears depends on which part of the ligament is injured.', 'Test at 60°, 90° and 120°.'],
    ['Missing posterior instability', 'It is rare (about 3%) and the patient may not describe a dislocation. A painful jerk or posterior apprehension is the clue.', 'Test posterior apprehension (flexion, internal rotation, push back) and the jerk test.']
  ],
  from: 'Itoi E, Shoulderology (Springer, 2023), ch. 2; Matzkin EG, Hampton DM, Gill TA, DeLee & Drez ch. 43.',
  refs: ['itoi-shoulderology-2023', 'delee-4e-ch43', 'delee-4e-ch42'],
  verify: [
    'The 97% and 3% split is given in Shoulderology as the share of dislocations; other studies may differ.',
    'Gagey’s hyperabduction cut-off: Shoulderology gives over 105°; DeLee gives over 105° or over 15° more than the other side. We show both.',
    'We did not open the papers on test accuracy. No sensitivity or specificity is given for the apprehension, relocation or release tests, and the release test is not described in these two sources.',
    'First-time dislocation treatment and bone loss are covered on the instability and imaging pages.'
  ],
  parts: [
    { id: 'anterior', title: 'Anterior and posterior', blocks: [
      quickFig('scopy-sh-dl43_4', 'A anterior apprehension: arm at 90° of abduction and external rotation with a forward force on the humerus. B relocation: a backward force on the humerus in the same position.', D43('43-4', '449')),
      table('Instability tests', ['Test', 'How', 'Positive'], [
        ['Anterior apprehension', 'Arm at 90° abduction and external rotation, push the head forward (sitting or lying)', 'Pain or fear that it will come out'],
        ['Relocation', 'In the same position push the head backward', 'Fear goes or is less: front instability'],
        ['Posterior apprehension', 'Arm at 90° forward flexion and internal rotation. Gentle push backward', 'Pain and fear'],
        ['Painful jerk', 'Arm at 90° abduction and internal rotation. Axial force. Move the arm across the body', 'A jerk or clunk as the head reaches the edge: back and lower instability'],
        ['Load and shift', 'Hold the scapula. Load the head into the glenoid, then slide it forward and back', 'More slide than the other side; head rides up the rim']
      ], 'Source: DeLee & Drez ch. 43; Shoulderology ch. 2.'),
      facts(
        ['Most patients with front instability fear the position of abduction, external rotation and horizontal extension. The anteroinferior ligament should be tight there, and in recurrent instability it fails.', 'Shoulderology ch. 2.'],
        ['The standard position matches an injury of the inferior ligament at about 4–5 o’clock. A lesion higher (2–3 o’clock) causes fear at lower angles; lower (6–7 o’clock) at higher angles. Test 60°, 90° and 120°.', 'Shoulderology ch. 2.'],
        ['Recurrent posterior instability: the posteroinferior ligament cannot stop the head going back in flexion and internal rotation.', 'Shoulderology ch. 2.']
      )
    ], more: [
      fig('scopy-sh-so2_20', 'Anterior apprehension at 60° (a), 90° (b, standard) and 120° (c) of abduction.', SO(2, '2.20')),
      fig('scopy-sh-so2_21', 'Posterior apprehension: arm at 90° of flexion and internal rotation, with a backward force through the elbow.', SO(2, '2.21')),
      fig('scopy-sh-so2_22', 'Load and shift (laxity test): posterior drawer (a), neutral (b), anterior drawer (c).', SO(2, '2.22')),
      facts(
        ['In painful jerk, the pain with the jerk is a sign of a higher failure rate of non-operative care.', 'DeLee ch. 43.'],
        ['Load and shift also tells you about the glenoid lip.', 'DeLee ch. 43.']
      )
    ] },
    { id: 'inferior', title: 'Loose in many directions', blocks: [
      table('Looseness tests', ['Test', 'How', 'Positive'], [
        ['Sulcus sign', 'Arm hanging. Pull the arm down', 'A dent under the acromion. Present also in external rotation: rotator interval injury'],
        ['Gagey hyperabduction', 'Hold the scapula down. Abduct passively', 'Over 105°, or 15° more than the other side: loose inferior ligament'],
        ['ABIS (abduction inferior stability)', 'Arm in abduction. Push down on the upper arm', 'A step on the skin as the head moves down']
      ], 'Source: DeLee & Drez ch. 43; Shoulderology ch. 2.'),
      facts(
        ['In most multidirectional instability the underlying problem is one direction of true instability with looseness in other directions. The term MDI is still used for all of them.', 'Shoulderology ch. 2.'],
        ['After each test ask whether it reproduces the patient’s own symptom.', 'Shoulderology ch. 2.'],
        ['Multidirectional instability is more common in younger women with weaker muscles, and in swimmers and throwers. It becomes less common as the capsule stiffens with age.', 'DeLee ch. 43.']
      ),
      pearl('Memory aid: sulcus = down, drawer = anterior and posterior, Gagey = how far the arm goes up.'),
      link('/topic/scopy-shoulder-stability-guide', 'How the shoulder stays stable and moves')
    ], more: [
      fig('scopy-sh-so2_23', 'Sulcus sign: arm hanging (a); pulled down, a dent appears under the acromion (b).', SO(2, '2.23')),
      fig('scopy-sh-so2_24', 'Abduction inferior stability test (ABIS): a step appears on the skin in hyperlax shoulders.', SO(2, '2.24')),
      fig('scopy-sh-so2_25', 'Hyperabduction test: passive abduction over 105° on both sides in a person without symptoms, a sign of born looseness.', SO(2, '2.25'))
    ] }
  ]
});

/* ------------------------------------------------------------------ S8 */
export const scopyDyskinesis = pack({
  id: 'scopy-dyskinesis-guide', title: 'Scapular Dyskinesis and the Overhead Athlete', place: 'scopyShoulderAssess', updated: '2026-12-23',
  summary: 'The throwing motion in six phases, internal impingement, GIRD, humeral retroversion, SICK scapula, scapular tests and the stretching and rehab plan',
  aliases: ['scapular dyskinesis', 'SICK scapula', 'throwing shoulder', 'thrower’s shoulder', 'GIRD', 'glenohumeral internal rotation deficit', 'internal impingement', 'peel-back', 'Little Leaguer’s shoulder', 'sleeper stretch', 'scapular slide test', 'scapular assistance test', 'winging', 'overhead athlete', 'pitching phases', 'kinetic chain'],
  badges: ['DeLee & Drez ch. 50', 'Shoulderology ch. 9'],
  basis: 'DeLee & Drez ch. 50 (Economopoulos, Brockmeier) · Itoi, Shoulderology (2023) ch. 9',
  tagline: 'The thrower’s shoulder is a chain: legs, trunk, scapula, cuff. Check the whole chain. Lost internal rotation (GIRD) and a drooped, protracted scapula (SICK) feed the same pain.',
  stats: [
    ['Late cocking', 'Most injured pitchers feel pain in this phase', 'warn', 'Shoulderology ch. 9. External rotation reaches about 170–180° here.'],
    ['>18°', 'Internal rotation loss that is pathological (or an arc loss over 5°)', 'warn', 'Shoulderology ch. 9 (2013 Disabled Throwing Shoulder Summit).'],
    ['1.5 cm', 'Side-to-side difference in the scapular slide test that counts as asymmetry', 'info', 'DeLee ch. 50.']
  ],
  look: [
    ['Scapula at rest: low, protracted, inferior medial border prominent.', 'DeLee ch. 50: the SICK scapula (scapular malposition, inferior medial border prominence, coracoid pain, dyskinesis).'],
    ['Scapula during slow raising and lowering of the arm.', 'DeLee ch. 50. Dyskinesis is most often seen in the lowering phase.']
  ],
  act: [
    ['Measure internal and external rotation of both arms at 90° of abduction.', 'DeLee ch. 50. GIRD must be found.'],
    ['Scapular assistance test: help the scapula up and see if the pain goes.', 'DeLee ch. 50.'],
    ['Treat the stiff back of the shoulder first: sleeper’s stretch.', 'DeLee ch. 50.']
  ],
  flags: [
    ['Do not call every internal rotation loss pathological: dominant arms of professionals lose about 7° and gain about 7° of external rotation.', 'Shoulderology ch. 9 (Wilk 2002).'],
    ['Posterior pain only with a tight posterior capsule: think internal impingement.', 'DeLee ch. 50.'],
    ['Young thrower with a growth plate: Little Leaguer’s shoulder.', 'Shoulderology ch. 9.']
  ],
  numbers: ['Six phases: windup, early cocking, late cocking, acceleration, deceleration, follow-through.', 'Humeral retroversion: 65° in infants, 20–30° in adult non-throwers, 30–40° in throwers.', 'GIRD peaks 4–18 hours after pitching.'],
  key: [
    ['Throwing gives a cascade: tight posterior capsule, scapula that droops and protracts, then labrum and articular-side cuff damage.', 'DeLee ch. 50.'],
    ['Part of GIRD is bone (more humeral retroversion) and is physiological. Part is soft tissue, which can be treated.', 'Shoulderology ch. 9.'],
    ['Most injured throwers are treated without surgery. Rehab fixes the whole chain.', 'DeLee ch. 50.']
  ],
  glance: [
    cards('The thrower’s triangle', ['Activity', 'GIRD', 'Tight posterior capsule, lost internal rotation', 'warn'], ['Activity', 'SICK scapula', 'Low, protracted, tilted forward', 'warn'], ['Activity', 'Internal impingement', 'Cuff and labrum pinched behind', 'danger']),
    sequence('Pitch, phase by phase', 'Windup', 'Early cocking', 'Late cocking: pain begins, front instability', 'Acceleration: very fast internal rotation', 'Deceleration: cuff and biceps work hard', 'Follow-through'),
    dodont(['Check hips, trunk and legs, not only the shoulder', 'Stretch the posterior capsule first'], ['Call all internal rotation loss GIRD', 'Operate before a full rehab'])
  ],
  mistakes: [
    ['Treating GIRD as one number', 'A dominant arm normally shifts its arc: more external rotation and less internal rotation, with the total arc kept. Only a loss of the total arc, or a loss over about 18° is pathological.', 'Measure both arms and compare the total arc and the internal rotation loss.'],
    ['Looking only at the shoulder', 'The scapula and trunk carry the energy of the throw. A weak chain shifts the load to the cuff and labrum.', 'Check balance, hip and trunk mobility, scapula control and the cuff.'],
    ['Repairing a labrum or cuff before fixing the stiffness', 'A tight posterior capsule makes the head shear on the labrum. Stiffness keeps causing damage if left.', 'Stretch the posterior capsule and rebuild scapular control first.']
  ],
  from: 'Economopoulos K, Brockmeier SF, The Thrower’s Shoulder, DeLee & Drez ch. 50; Itoi E, Shoulderology (2023), ch. 9.',
  refs: ['delee-4e-ch50', 'itoi-shoulderology-2023'],
  verify: [
    'GIRD definitions differ: pathological GIRD was once over 20° or 25°. The 2013 summit used over 18° or an arc loss over 5°. A meta-analysis gave over 11.4° (adolescents) and over 13.8° (adults). DeLee notes GIRD over 20° was treated successfully without surgery. We show all of these.',
    'The scapular slide cut-off (1.5 cm) and the idea that the glenohumeral to scapulothoracic motion ratio is 2:1 are quoted by DeLee from other studies. The 2:1 ratio is a simple average, not a rule.',
    'The internal impingement description and peel-back mechanism come from DeLee; the cause is still debated (DeLee says our understanding is incomplete).',
    'The rehab plan is the DeLee summary of Wilk’s phases; the 6–12 week return-to-throwing period is a general statement, not a protocol.'
  ],
  parts: [
    { id: 'throw', title: 'The throw and what it breaks', blocks: [
      quickFig('scopy-sh-dl50_3', 'Internal impingement on the monitor: the superior labrum touches the back of the supraspinatus.', D50('50-3', '552')),
      table('Pitching phases and typical injuries', ['Phase', 'What happens', 'What can go wrong'], [
        ['Windup', 'Lift the leg, balance', '—'],
        ['Early cocking', 'Arm elevated above 90°, external rotation to about 45°', '—'],
        ['Late cocking', 'External rotation up to about 170°', 'Front instability, pain in most injured pitchers'],
        ['Acceleration', 'Internal rotation about 80°, very fast (about 7000°/s)', 'Cuff and labral injury'],
        ['Deceleration', 'Cuff, teres minor and scapular muscles act eccentrically (they lengthen while working); biceps slows the elbow', 'SLAP lesion, Bennett lesion'],
        ['Follow-through', 'Arm lowers; strong pull on the posterior capsule', 'SLAP, Bennett lesion, subacromial impingement']
      ], 'Source: Shoulderology ch. 9.'),
      facts(
        ['Internal impingement: the deep side of the cuff and the labrum are pinched against the back and top of the glenoid when the arm is in abduction and external rotation.', 'DeLee ch. 50.'],
        ['Common findings: superior labral tears, partial articular tears of the back of the supraspinatus and front of the infraspinatus, a tight posterior capsule, and front instability.', 'DeLee ch. 50.'],
        ['In one series (Andrews), labral tears were present in all 36 athletes with partial articular cuff tears.', 'DeLee ch. 50.'],
        ['Peel-back: a tight posterior capsule pushes the head backward and up in cocking, and the labrum peels from the bone.', 'DeLee ch. 50 (Burkhart and Morgan).']
      )
    ], more: [
      facts(
        ['In children with open growth plates, repeated throwing can separate the plate: Little Leaguer’s shoulder.', 'Shoulderology ch. 9.'],
        ['In a thrower’s examination add the other parts of the chain: ankles, hips, spine and shoulder-girdle mobility.', 'DeLee ch. 50.']
      )
    ] },
    { id: 'gird', title: 'GIRD: the stiff back of the shoulder', blocks: [
      facts(
        ['GIRD means the throwing arm turns in less than the other arm at 90° abduction. The posterior capsule is tight and the humerus is more retroverted.', 'DeLee ch. 50.'],
        ['Professional baseball players: the dominant shoulder shows about 7° more external rotation and 7° less internal rotation, so the arc shifts without changing the total.', 'Shoulderology ch. 9 (Wilk 2002).'],
        ['Causes: more humeral retroversion (bone, physiological), a tight posterior capsule, and stiff muscle after eccentric work (thixotropy, peaking 4–18 hours after pitching).', 'Shoulderology ch. 9.'],
        ['Humeral retroversion is about 65° in infants and falls to 20–30° in adults. Throwing slows this fall, so throwers keep 30–40°.', 'Shoulderology ch. 9.']
      ),
      table('How much GIRD is too much?', ['Definition', 'Source'], [
        ['Over 20° or 25° (older definitions)', 'Shoulderology ch. 9'],
        ['Over 18°, or total arc loss over 5°', '2013 Disabled Throwing Shoulder Summit, in Shoulderology ch. 9'],
        ['Over 11.4° in adolescents, over 13.8° in adults', 'Meta-analysis, in Shoulderology ch. 9'],
        ['Over 20° treated successfully without surgery', 'DeLee ch. 50']
      ], 'Sources disagree. Compare the total arc and the symptoms.')
    ] },
    { id: 'scap', title: 'Scapular dyskinesis', blocks: [
      facts(
        ['Dyskinesis is an altered resting position or altered movement of the scapula as the arm moves.', 'DeLee ch. 50 (Kibler and Thomas).'],
        ['SICK scapula: Scapular malposition, Inferior medial border prominence, Coracoid pain, and dyskinesis. The scapula sits protracted and tilted up.', 'DeLee ch. 50 (Burkhart).'],
        ['Protraction tightens the front of the inferior ligament, pushes the back of the glenoid toward the head, and so promotes articular cuff tears and SLAP lesions.', 'DeLee ch. 50.'],
        ['The scapula transfers energy from legs and trunk to the arm.', 'DeLee ch. 50.']
      ),
      table('Scapular tests', ['Test', 'How', 'Positive'], [
        ['Observation', 'Slow raising and lowering in abduction and forward flexion', 'Winging or uneven movement. Often in the lowering phase'],
        ['Scapular assistance', 'Help the scapula rotate up as the arm is raised', 'Impingement, click or weakness improves'],
        ['Scapular slide', 'Measure inferior angle to spine on both sides in 3 positions (arms at side; 45° abduction and internal rotation, hands on hips; 90° abduction and internal rotation)', 'Side-to-side difference over 1.5 cm']
      ], 'Source: DeLee & Drez ch. 50.'),
      link('/topic/scopy-shoulder-stability-guide', 'How the shoulder stays stable and moves')
    ], more: [
      fig('scopy-sh-so2_5', 'Trapezius palsy: the scapula turns downward and the medial border sticks out (winging). A nerve cause of winging.', SO(2, '2.5')),
      facts(
        ['Marked winging with uncontrolled scapular movement suggests palsy of the serratus anterior or trapezius. Mild winging when lowering may come from impingement.', 'Shoulderology ch. 2.']
      )
    ] },
    { id: 'rehab', title: 'The plan', blocks: [
      fig('scopy-sh-dl50_5', 'Sleeper’s stretch: lie on the side with the shoulder and elbow at 90°; the other arm turns the forearm toward the table.', D50('50-5', '557')),
      table('Four phases of rehab (Wilk)', ['Phase', 'Aim'], [
        ['Acute', 'Rest from throwing; settle pain; normalise motion including GIRD; restore external rotator, scapular and leg strength'],
        ['Intermediate', 'Stronger and more flexible: external rotators, scapular retractors, protractors and depressors; core and legs; jogging and sprinting'],
        ['Strengthening and power', 'Aggressive strengthening, plyometrics, dynamic stability; start an interval throwing program when the exam, motion and strength are satisfactory'],
        ['Return to throwing', 'A stepped program over about 6–12 weeks, with a short rest and step back if symptoms return']
      ], 'Source: DeLee & Drez ch. 50.'),
      facts(
        ['Most injured throwers are treated without surgery: rest from the activity and rehab of the whole chain.', 'DeLee ch. 50.'],
        ['The sleeper’s stretch treats posterior capsule tightness.', 'DeLee ch. 50.']
      ),
      warn('Do not restart throwing until the shoulder is pain-free, motion is normal and strength is satisfactory.')
    ] }
  ]
});
