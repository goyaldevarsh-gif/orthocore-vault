import { cards, dodont, facts, fig, how, link, p, pack, pearl, quickFig, remember, sequence, table, warn } from './kit';
import { AANA_SHOULDER_FIG as AA } from '../courtesy';

const A15 = (f: string, pg: string) => AA(15, 'Morris K, Esch J', f, pg);
const D55 = (f: string, pg: string) => `Courtesy: DeLee JC, Drez D Jr, Miller MD (eds). DeLee & Drez’s Orthopaedic Sports Medicine, 4th ed (Elsevier, 2015), chapter 55 (Harris JD, Griesser MJ, Jones GL), Fig. ${f} (from Gartsman GM, Shoulder Arthroscopy, 2003), p. ${pg}.`;

/* ------------------------------------------------------------------ S30 */
export const scopyStiffShoulder = pack({
  id: 'scopy-stiff-shoulder-guide', title: 'Stiff Shoulder: Capsular Release', place: 'scopyShoulderStiff', updated: '2026-12-24',
  summary: 'Frozen and stiff shoulders: stages, when to stop waiting, manipulation against release, and the pancapsular release step by step',
  aliases: ['frozen shoulder', 'adhesive capsulitis', 'pancapsular release', 'capsular release', 'arthroscopic capsular release', '360 degree release', 'manipulation under anaesthesia', 'MUA', 'stiff shoulder', 'postoperative stiffness', 'rotator interval release', 'Neviaser stages', 'axillary nerve release'],
  badges: ['AANA Shoulder ch. 15', 'DeLee & Drez ch. 55', 'Randelli ch. 52'],
  basis: 'AANA The Shoulder ch. 15 (Morris, Esch: pancapsular release) and DeLee & Drez ch. 55 (Harris, Griesser, Jones: stiff shoulder)',
  tagline: 'Most frozen shoulders settle. Release the capsule only after 4 to 6 months of gentle stretching has failed, never in the early painful stage.',
  stats: [
    ['4–6 months', 'Gentle stretching before surgery is considered', 'info', 'AANA ch. 15 (4 to 6 months); DeLee ch. 55 (at least 6 months).'],
    ['>30°', 'Loss of outward turn or elevation compared with the other side: moderate stiffness', 'info', 'DeLee ch. 55, Box 55-5.'],
    ['1–2 cm', 'Stay this close to the labrum when you cut the capsule', 'warn', 'AANA ch. 15: protects the nerves.']
  ],
  look: [
    ['Loss of both active and passive motion, worst in outward turn, with night pain', 'AANA ch. 15 and DeLee ch. 55.'],
    ['Stiffness after surgery, injury or arthritis: find the cause first', 'DeLee ch. 55.']
  ],
  act: [
    ['Treat first with gentle stretching, injections and time', 'AANA ch. 15 and DeLee ch. 55.'],
    ['Release only after 4 to 6 months of failed care, once pain has settled', 'AANA ch. 15; DeLee ch. 55: not in the freezing stage.'],
    ['Release 360°, near the labrum, and then check motion. Start therapy on day 0 or 1', 'AANA ch. 15.']
  ],
  flags: [
    ['Freezing (painful) stage', 'DeLee ch. 55: surgery can make it worse.'],
    ['Axillary nerve at about 6 o’clock', 'AANA ch. 15: it lies in fat between infraspinatus and teres minor.'],
    ['Heat devices without care, or a pain pump in the joint', 'DeLee ch. 55: risk of chondrolysis.']
  ],
  numbers: ['Joint volume: about 15 mL normal, as little as 5 mL in adhesive capsulitis (DeLee ch. 55).', 'Release against manipulation: twice as likely to have painless motion at 2 years (AANA ch. 15, level III).', 'Release followed for a mean of 7 years: motion like the other side, no complications in 43 patients (DeLee ch. 55).'],
  key: [
    ['Four stages: painful, freezing, frozen, thawing. Operate in the frozen stage, not the freezing one.', 'AANA ch. 15 and DeLee ch. 55.'],
    ['Anterior structures limit outward turn. The posterior capsule limits inward turn.', 'DeLee ch. 55.'],
    ['Release the interval, the middle ligament and the front-lower band for sure. The posterior capsule is debated.', 'AANA ch. 15.']
  ],
  glance: [
    sequence('Pancapsular release', 'Block, exam under anaesthesia and gentle manipulation', 'Rotator interval, coracohumeral and superior ligaments', 'Anterior capsule 1 to 6 o’clock', 'Top capsule 11 to 1 o’clock', 'Posterior capsule 11 to 6 o’clock, near the labrum', 'Check motion again and start therapy at once'),
    cards('Stages (Neviaser, with Romeo’s biopsies)', ['Activity', 'I', 'Night pain, loss of outward turn. Full motion after an injection', 'info'], ['Activity', 'II, freezing', 'Pain stays, motion lost even after injection', 'warn'], ['Lock', 'III, frozen', 'Stiff, pain at the end of motion. Axillary fold lost', 'op'], ['Activity', 'IV, thawing', 'Less pain, motion slowly returns', 'ok']),
    dodont(['Stretch gently and painlessly for months', 'Release close to the labrum', 'Show the patient the motion won in theatre'], ['Operate in the painful freezing stage', 'Force a manipulation first on a tight shoulder', 'Use heat devices without suction, or a joint pain pump'])
  ],
  mistakes: [
    ['Operating too early', 'Many frozen shoulders settle with time and gentle care. The early stage is inflamed and surgery can add to it.', 'Wait for 4 to 6 months of failed stretching and a frozen, not freezing, stage (AANA ch. 15, DeLee ch. 55).'],
    ['Cutting far from the labrum', 'The axillary nerve lies close to the capsule at 6 o’clock. Nerve palsy and instability are known complications.', 'Stay within 1 to 2 cm of the labrum and look for the nerve in its fat (AANA ch. 15).'],
    ['Letting the patient stiffen again', 'Pain stops people moving. Recurrent stiffness is the main complication.', 'Start therapy on day 0 or 1, with a nerve block, and keep it painless (AANA ch. 15, DeLee ch. 55).']
  ],
  from: 'AANA The Shoulder ch. 15 (Morris K, Esch J); DeLee & Drez ch. 55 (Harris JD, Griesser MJ, Jones GL).',
  refs: ['aana-shoulder-ch15', 'delee-4e-ch55', 'randelli-2016-ch52'],
  verify: [
    'Stage timing: Randelli ch. 52 gives freezing 0 to 3 months, frozen 3 to 9, thawing 9 to 18 (Reeves) and Neviaser arthroscopic stages at 0 to 3, 4 to 9 and 10 to 15 months, and says the course is a spectrum, so treat by symptoms and not by stage. The other chapters give their own stage bands. We show each.',
    'Randelli ch. 52 prefers hydrodilatation before surgery for pain with stiffness, but says it works less well in severe stiffness. DeLee ch. 55 only lists it. The Randelli success figures are the authors’ own series.',
    'The minimum time before surgery differs: 4 to 6 months of stretching (AANA ch. 15) against at least 6 months (DeLee ch. 55 Box 55-5). We show both.',
    'The severity bands are from different chapters. AANA ch. 15: mild outward turn over 45°, moderate under 45°, severe under 10°. DeLee Box 55-5: moderate means over 30° loss against the other side, severe means 0° of outward turn. We show both.',
    'Whether to release the posterior capsule is debated. AANA ch. 15 quotes a trial (Snow) with no gain. The 360° release is popular but we did not find a comparison in the opened books.',
    'Natural history figures differ between studies (96%, 100% and 59% good results; up to 40% with problems at 2 years). They are quoted in DeLee ch. 55 and AANA ch. 15 and we did not open the original papers.',
    'AANA ch. 15 does the gentle manipulation first. DeLee ch. 55 describes both orders (manipulation first or release first). Both are shown.',
    'The MRI and arthrogram findings are on the shoulder MRI pages. Only the joint volume numbers are repeated here.'
  ],
  parts: [
    { id: 'what', title: 'What it is and how to stage it', blocks: [
      quickFig('scopy-sh-aa15_2', 'The anterior release. A: the intact capsule and middle glenohumeral ligament. B: after resection, with the subscapularis muscle fibres showing.', A15('15-2', '185')),
      facts(
        ['Frozen shoulder is a loss of both passive and active motion, worst in outward turn. The cause is unknown.', 'AANA ch. 15.'],
        ['Up to 5% of people, more women, usually middle-aged. About one third get it in the other shoulder. Diabetes is linked to it, and autoimmune disease has been suggested but tests have not shown a clear link.', 'DeLee ch. 55.'],
        ['The capsule scars after a synovitis. Joint volume falls from about 15 mL to as little as 5 mL.', 'DeLee ch. 55.'],
        ['Natural history: in some studies nearly all patients recover (Grey 96%, Miller 100%). In others up to 40% still struggle at 2 years and up to half have pain or lost motion after 4 years.', 'DeLee ch. 55.'],
        ['Loss of outward turn means the front structures are tight: capsule, rotator interval, front-lower capsule. Loss of inward turn (hand behind the back) points to the posterior capsule.', 'DeLee ch. 55.'],
        ['X-rays are normal. MRI is not needed. It may show a thick coracohumeral ligament and interval capsule.', 'AANA ch. 15.']
      ),
      table('Stages (Neviaser, with Romeo’s biopsies)', ['Stage', 'Picture', 'Biopsy and arthroscopy'], [
        ['I', 'Night pain and loss of outward turn. Full motion after an injection', 'Red, thick synovium. Capsule normal'],
        ['II, freezing', 'Pain stays. Motion lost even after injection', 'Same synovitis plus scarring in and under the capsule'],
        ['III, frozen', 'Stiffness and pain at the ends of motion', 'Axillary fold lost. Dense collagen, less synovitis'],
        ['IV, thawing', 'Less pain, slow return of motion', 'Mature adhesions (no biopsy data)']
      ], 'Source: AANA The Shoulder ch. 15.'),
      table('Other causes of a stiff shoulder (DeLee ch. 55)', ['Cause', 'Note'], [
        ['After surgery or injury', 'The commonest acquired loss of motion. After cuff repair: transient stiffness 10%, stiffness needing release 3.3% in one series'],
        ['Arthritis, cuff tear, labral tear, malunion', 'Find the cause. The treatment is different'],
        ['After immobilisation or front instability surgery', 'The front structures shorten']
      ], 'Source: DeLee & Drez ch. 55.'),
      link('/topic/scopy-cuff-mri-guide', 'Cuff and capsule on MRI', 'Capsule and interval signs'),
      link('/topic/scopy-shoulder-pain-guide', 'The painful shoulder', 'Where frozen shoulder sits')
    ] },
    { id: 'treat', title: 'Treatment before surgery', blocks: [
      facts(
        ['Mild stiffness with little pain: anti-inflammatory tablets and gentle therapy are enough.', 'DeLee ch. 55.'],
        ['Next steps: an injection into the joint, with or without the subacromial space, then gentle therapy. Night pain that wakes the patient is a key reason to move on.', 'DeLee ch. 55.'],
        ['Injections help early but the gain is gone by 1 year (a review of 8 studies, 409 shoulders). Oral steroids help for pain only in the short term. A Cochrane review found no strong proof for therapy alone. Gentle stretching and painless active motion are supported by lower-level evidence.', 'DeLee ch. 55 and AANA ch. 15.'],
        ['Hydrodilation and suprascapular nerve block are other options.', 'DeLee ch. 55.'],
        ['Patients are more likely to need surgery if they are young at onset, have severe early pain and stiffness, or do not respond to 4 months of therapy.', 'AANA ch. 15.']
      ),
      table('Surgery: manipulation or release?', ['', 'Manipulation under anaesthesia', 'Arthroscopic release'], [
        ['Idea', 'Rupture the tight capsule by force', 'Cut the capsule under vision'],
        ['Evidence', 'Level IV series help. One level I trial: a little better flexion at 3 months than home exercise', 'Twice as likely to have painless motion at 2 years than manipulation (level III). Results held for 7 years (Le Lievre and Murrell)'],
        ['Risks', 'Fracture, dislocation, soft tissue or nerve injury', 'Cartilage damage on entry, nerve injury, stiffness again']
      ], 'Source: AANA The Shoulder ch. 15 and DeLee & Drez ch. 55.'),
      table('When to operate (DeLee ch. 55, Box 55-5)', ['Item', 'Detail'], [
        ['Indication', 'Failed non-operative care. At least 6 months of pain and limited motion'],
        ['Moderate stiffness', 'Over 30° loss of outward turn and over 30° loss of elevation or abduction compared with the other side'],
        ['Severe stiffness', '0° outward turn, or under 30° abduction or elevation'],
        ['Not for', 'The freezing stage, hardware that must come out, malunion needing an osteotomy, or a past front operation that took down the subscapularis (open release)']
      ], 'Source: DeLee & Drez ch. 55. AANA ch. 15 uses 4 to 6 months of failed stretching.'),
      warn('Controversial in AANA ch. 15: a one-stage cuff repair in a stiff shoulder, superior head migration with a cuff tear, and release combined with debridement for arthritis.')
    ] },
    { id: 'esske', title: 'The ESSKA view of the stiff shoulder', blocks: [
      table('Treatment ladder in Randelli ch. 52 (Funk, Mandaleson)', ['Picture', 'What they do'], [
        ['Pain predominant', 'Simple painkillers and gentle stretching with a physiotherapist. If pain rises, an intra-articular steroid injection for painful synovitis. If stiffness limits use too, a low threshold for hydrodilatation.'],
        ['Stiffness predominant', 'Physiotherapy, with an injection if needed. Hydrodilatation is less effective in severe stiffness but less invasive than surgery.'],
        ['Surgery', 'Prolonged stiffness-predominant shoulder, or failure of the above. Arthroscopic release has replaced manipulation alone. Start physiotherapy early.']
      ], 'Source: Randelli ch. 52. AANA ch. 15 and DeLee ch. 55 are on the earlier parts.'),
      facts(
        ['Frozen shoulder is a diagnosis of exclusion. Passive motion is reduced, and X-rays rule out glenohumeral arthritis. Arthroscopy should not be used to make the diagnosis.', 'Randelli ch. 52.'],
        ['Risk factors in the chapter: previous injury or surgery, surgery near the shoulder girdle, diabetes (2 to 5% in the general population, both shoulders in up to 40% of diabetics), thyroid disease, cervical disc disease, cardiac and lung disease, Parkinson disease, and some drugs (isoniazid, protease inhibitors). Usual age 40 to 60.', 'Randelli ch. 52.'],
        ['Suprascapular nerve block: the nerve carries about 70% of the sensory supply of the shoulder. Under ultrasound a needle goes to the suprascapular notch below the transverse ligament. Promising, outpatient.', 'Randelli ch. 52.'],
        ['Hydrodilatation: 18 gauge needle into the joint under fluoroscopy, contrast to confirm, then local anaesthetic, steroid and saline until no more goes in or a pop is heard. Physiotherapy within a week. Two-year data from the authors show gains.', 'Randelli ch. 52. Capsular rupture did not change the result in the studies quoted.'],
        ['Manipulation: more than 90% satisfied at 6 months in some series, sustained up to 15 years in one. Risks: humeral fracture, subscapularis tear, labral and biceps injury. Release allows a precise capsulotomy and checking for other pathology.', 'Randelli ch. 52, quoting reviews we did not open.']
      )
    ] },
    { id: 'steps', title: 'Pancapsular release step by step', blocks: [
      how(
        ['Set-up', 'Side position, arm in suspension at 50 to 60° abduction with 10 to 12 lb. Ultrasound-guided nerve block, single shot or catheter. Beach chair also works.', 'AANA ch. 15.'],
        ['Exam', 'Passive motion of both shoulders: elevation, outward and inward turn at 0° and 90° of abduction, and cross-body motion.', 'AANA ch. 15.'],
        ['Gentle manipulation', 'Flexion first, then rotation, then adduction. Flexion, adduction and outward turn usually improve. Inward turn at 90° does not.', 'AANA ch. 15.'],
        ['Entry', 'Back portal. Front portal outside-in or inside-out. The thick capsule and small joint make entry hard. Take care of the cartilage until the release has made room.', 'AANA ch. 15 and DeLee ch. 55.']
      ),
      fig('scopy-sh-dl55_3', 'Where the joint is entered, with the superior and inferior entry points.', D55('55-3', '624')),
      fig('scopy-sh-aa15_1', 'A: synovitis in the rotator interval. B and C: the synovium is removed.', A15('15-1', '184')),
      fig('scopy-sh-dl55_4', 'A contracted rotator interval.', D55('55-4', '624')),
      how(
        ['1. Interval', 'Release the rotator interval tissue, the superior glenohumeral ligament and the coracohumeral ligament. Find the coracoid so you do not go too far medial. Use a shaver or radiofrequency.', 'AANA ch. 15.']
      ),
      fig('scopy-sh-dl55_5', 'A contracted anterior capsule.', D55('55-5', '625')),
      how(
        ['2. Front', 'Release from 1 to 6 o’clock, close to the labrum. This frees the anterior capsule, the middle glenohumeral ligament and the front band of the inferior ligament. Subscapularis fibres show when it is enough. A 70° scope from behind helps for the lower part.', 'AANA ch. 15.']
      ),
      fig('scopy-sh-aa15_3', 'The superior release. A: synovitis. B: the superior capsule and synovium are resected.', A15('15-3', '185')),
      how(
        ['3. Top', 'Release from 11 to 1 o’clock, the whole superior glenohumeral ligament and superior capsule. Do not release the biceps or damage the cuff.', 'AANA ch. 15.']
      ),
      fig('scopy-sh-aa15_4', 'The posterior release. A: synovitis and thick capsule. B: the posterior capsule and synovium are resected.', A15('15-4', '185')),
      fig('scopy-sh-dl55_6', 'A shaver cuts the posterior capsule.', D55('55-6', '625')),
      how(
        ['4. Back', 'Swap the scope to the front portal with switching sticks and use the shaver or radiofrequency from behind. Cut from 11 to 6 o’clock, close to the labrum. It should meet the lower end of the front release.', 'AANA ch. 15.']
      ),
      fig('scopy-sh-dl55_7', 'A contracted inferior capsule.', D55('55-7', '625')),
      fig('scopy-sh-dl55_8', 'The inferior capsule is resected, viewed from the back portal.', D55('55-8', '625')),
      fig('scopy-sh-aa15_5', 'The inferior capsule. A: resection. B: the axillary nerve, wrapped in fat, between the infraspinatus and teres minor.', A15('15-5', '186')),
      how(
        ['5. Below', 'Stay within 1 to 2 cm of the labrum. The axillary nerve shows in fat at about 6 o’clock. A 70° scope from the front shows the back-lower capsule.', 'AANA ch. 15.'],
        ['6. Bursa', 'Look in the subacromial space. Release adhesions. A decompression is usually not needed.', 'AANA ch. 15.'],
        ['7. Check', 'Move the shoulder again and record the motion.', 'AANA ch. 15.']
      ),
      fig('scopy-sh-dl55_9', 'The finished subacromial bursectomy and adhesion release.', D55('55-9', '625')),
      remember(['Interval, front, top, back, bursa, check', 'The order of the 360° release.']),
      pearl('If the capsule is thick, a 70° scope helps and the order matters: free the interval and front first. Joint volume is low and the cartilage is easy to scratch (DeLee ch. 55).')
    ] },
    { id: 'after', title: 'After surgery', blocks: [
      table('Rehab and after-care', ['What', 'Detail'], [
        ['Therapy', 'Start on day 0 or 1. Five sessions a week for 3 weeks (AANA ch. 15)'],
        ['Home exercises', '4 to 5 times a day for 5 to 6 minutes. Passive and active-assisted motion. Keep it painless (AANA ch. 15)'],
        ['Pain control', 'One-shot or catheter nerve block. Oral steroid course unless diabetic. No intra-articular injection or pain pump (DeLee ch. 55)'],
        ['Machine', 'Continuous passive motion between sessions in AANA ch. 15. DeLee uses it only if therapy goes badly'],
        ['Strength', 'Only after near-full painless motion (AANA ch. 15)'],
        ['Tell the patient', 'Show on the ward that full motion was won in theatre (DeLee ch. 55)']
      ], 'Source: AANA The Shoulder ch. 15 and DeLee & Drez ch. 55.'),
      table('Complications', ['Problem', 'Note'], [
        ['Recurrent stiffness', 'The main risk (AANA ch. 15)'],
        ['Front dislocation', 'AANA ch. 15'],
        ['Axillary nerve palsy', 'AANA ch. 15'],
        ['Chondrolysis', 'Heat devices without suction and cool fluid, and joint pain pumps (DeLee ch. 55)'],
        ['Cartilage injury on entry', 'Thick capsule, small joint (DeLee ch. 55)'],
        ['Steroid effects', 'High blood sugar in diabetics (DeLee ch. 55)']
      ], 'Source: AANA The Shoulder ch. 15 and DeLee & Drez ch. 55.')
    ] },
{ id: 'aana-steps', title: 'The operation, step by step (AANA)', refs: ['aana-shoulder-book'], blocks: [
      p('Arthroscopic Pancapsular Release. Steps from AANA Shoulder ch. 15 (Courtesy: AANA Advanced Arthroscopic Surgical Techniques, The Shoulder, Ryu and Angelo eds, SLACK 2015).'),
      how([ 'Peripheral nerve block administered by anesthesia using ultrasound. Single injection vs continuous infusion via a catheter' ],[ 'Examination under anesthesia: evaluate the passive range of motion of both the affected and unaffected shoulders. Document forward elevation, external rotation, and internal rotation in 0 degrees of abduction and 90 degrees of abduction and cross-body motion. A B C' ],[ 'Place the patient in a lateral decubitus position with suspension/tension as outlined previously.' ],[ 'Gentle MUA: Begin with flexion followed by rotation and then adduction. Usually, a patient’s flexion, adduction, and external rotation improve. One does usually not obtain internal rotation with the arm at 90 degrees.' ],[ 'Sterile preparation of the skin with sterile draping' ],[ 'Establish posterior portal' ],[ 'Anterior portal established using either the inside-out or outside-in technique' ],[ 'Diagnostic intra-articular shoulder examination. Evaluate for findings of synovitis, thickened capsule, and loss of intra-articular volume.' ],[ 'Complete the release of the rotator interval tissue, including the superior glenohumeral ligament. Identification of the coracoid process is key to avoiding debriding too far medially. Use of an arthroscopic shaver and/or radiofrequency device is acceptable. The coracohumeral ligament should also be released at this time (Figure 15-1).' ],[ 'Complete the anterior release from the 1 to 6 o’clock position along the labrum. Care should be taken to stay in the capsule adjacent to the labrum to protect other structures. This will free the anterior capsule, subscapularis bursa, middle glenohumeral ligament, and anterior band of the inferior glenohumeral ligament. Underlying subscapularis tendon and muscle tissue is visible following adequate release. Use of a 70-degree arthroscope from the posterior portal can facilitate viewing the release as it proceeds to the inferior capsule (Figure 15-2).' ],[ 'Complete the superior release from the 11 to 1 o’clock position. This includes the complete release of the superior glenohumeral ligament and superior capsule. Care is taken not to release the biceps or violate the rotator cuff/supraspinatus (Figure 15-3).' ],[ 'Using switching sticks, place arthroscopic camera through anterior portal and shaver/radiofrequency device through the posterior portal.' ],[ 'Complete the posterior release, resecting the capsule from the 11 to the 6 o’clock position. The release should be performed close to labrum. This will free the posterior capsule and posterior band of the glenohumeral ligament. The release should connect to the inferior extent of the anterior release. The axillary nerve can be visualized encased in adipose tissue in the interval between the infraspinatus and teres minor muscle tissue around the 6 o’clock position. Utilizing a 70-degree arthroscope from the anterior portal can facilitate visualization of the posterior-inferior capsular during the release (Figures 15-4 and 15-5).' ],[ 'Subacromial evaluation: perform lysis of any adhesions if adhesions are present. Subacromial decompression is usually not necessary, and many patients with idiopathic frozen shoulder have a normal subacromial bursoscopy.' ],[ 'Re-manipulate and document the range of motion achieved.' ])
    ] }
  ]
});
