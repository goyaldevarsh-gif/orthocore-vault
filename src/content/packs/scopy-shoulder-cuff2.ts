import { cards, dodont, facts, fig, how, ifthen, link, p, pack, pearl, quickFig, remember, sequence, table, warn } from './kit';
import { AANA_SHOULDER_FIG as AA } from '../courtesy';

const DEL = (ch: number, authors: string, f: string, pg: string) => `Courtesy: DeLee JC, Drez D Jr, Miller MD (eds). DeLee & Drez’s Orthopaedic Sports Medicine, 4th ed (Elsevier, 2015), chapter ${ch} (${authors}), Fig. ${f}, p. ${pg}.`;
const D53 = (f: string, pg: string) => DEL(53, 'Abrams JS, Song FS', f, pg);
const A6 = (f: string, pg: string) => AA(6, 'Lo IK', f, pg);
const A9 = (f: string, pg: string) => AA(9, 'May NR, Snyder SJ', f, pg);
const A19 = (f: string, pg: string) => AA(19, 'Ryu RK, Provencher MT', f, pg);

/* ------------------------------------------------------------------ S19 */
export const scopyCuffMobilise = pack({
  id: 'scopy-cuff-mobilise-guide', title: 'Mobilising a Stiff Cuff: Releases and Interval Slides', place: 'scopyShoulderCuff', updated: '2026-12-23',
  summary: 'The five releases that free a tight rotator cuff tendon, in order, with the landmark and the danger for each',
  aliases: ['cuff release', 'interval slide', 'posterior interval slide', 'anterior interval slide', 'bursal leader', 'excavation of the cuff', 'capsular release cuff', 'massive contracted cuff tear', 'traction stitch cuff', 'suprascapular nerve danger', 'scapular spine landmark', 'irreparable tear release'],
  badges: ['AANA Shoulder ch. 6'],
  basis: 'AANA The Shoulder ch. 6 (Lo): Arthroscopic Rotator Cuff Mobilization Techniques',
  tagline: 'Most cuff tears need only a bursal release. Test how far the tendon moves first. Free it only as much as it needs, and stop when you see the fatty tissue that guards the suprascapular nerve.',
  stats: [
    ['1–1.5 cm', 'Gain from a release of the joint capsule under the tendon', 'info', 'AANA ch. 6: it rarely turns an irreparable tear into a repairable one.'],
    ['3–4 cm', 'Gain from the posterior interval slide', 'op', 'AANA ch. 6: the author’s experience. It is the first advanced release to do.'],
    ['1.5–2 cm', 'The suprascapular nerve lies this far medial to the glenoid rim', 'danger', 'AANA ch. 6: keep the release lateral and away from the glenoid.']
  ],
  look: [
    ['A tear that will not come to the bone under a grasper', 'AANA ch. 6: this is the test of mobility.'],
    ['Stiff shoulder before surgery', 'AANA ch. 6: stiffness points to adhesive capsulitis and the need for a capsular release.']
  ],
  act: [
    ['Do a bursal release first, and expose the scapular spine', 'AANA ch. 6: the spine is the guide for the next steps.'],
    ['Place traction stitches, then try to reduce the tendon', 'AANA ch. 6: traction shows what is tight and guides the release.'],
    ['Go up one step at a time: capsule, then posterior slide, then anterior slide', 'AANA ch. 6: the author does the posterior slide first.']
  ],
  flags: [
    ['Fibrofatty tissue near the scapular spine', 'AANA ch. 6: it warns that the suprascapular nerve is close. Stop the release.'],
    ['Stage III fat in the muscle, or marked wasting', 'AANA ch. 6: less strength gain from repair with releases. Counsel the patient.'],
    ['Upward head, acetabularised acromion', 'AANA ch. 6: repair is usually not possible even with releases.']
  ],
  numbers: ['Capsular release: 1–1.5 cm gain.', 'Posterior interval slide: 3–4 cm gain.', 'Anterior interval slide: 1–2 cm gain.'],
  key: [
    ['Test the tendon before you cut anything.', 'AANA ch. 6: most tears do not need advanced releases once their natural mobility is known.'],
    ['One landmark for each slide: the scapular spine behind, the coracoid base in front.', 'AANA ch. 6.'],
    ['Traction stitches make every release easier and safer.', 'AANA ch. 6, pearl 3.']
  ],
  glance: [
    sequence('Releases in order', 'Bursal release and expose the scapular spine', 'Excavate the cuff if scar hides the edges', 'Release the capsule under the tendon', 'Posterior interval slide', 'Anterior interval slide only if still tight'),
    cards('What each step gains', ['Layers', 'Capsule release', '1–1.5 cm', 'info'], ['Scissors', 'Posterior slide', '3–4 cm', 'op'], ['ArrowUp', 'Anterior slide', '1–2 cm', 'ok'], ['AlertTriangle', 'Nerve', '1.5–2 cm medial to the glenoid rim', 'danger']),
    dodont(['Use a traction stitch for every release', 'Cut lateral and away from the glenoid', 'Stop at fibrofatty tissue by the scapular spine'], ['Do an interval slide on every tear', 'Push the instrument deeper than 1.5 cm medial to the glenoid', 'Expect a release to save any tear'])
  ],
  mistakes: [
    ['Doing interval slides on every cuff tear', 'Most tears move well enough. Extra cuts add risk and time.', 'Free the tear margins, test mobility with a grasper, and release only what stops the tendon reaching the bone (AANA ch. 6).'],
    ['Cutting the capsule close to the glenoid', 'The suprascapular nerve lies 1.5–2 cm medial to the glenoid rim.', 'Cut lateral, lift the scissor tips off the glenoid, and stop when fibrofatty tissue shows (AANA ch. 6).'],
    ['Hoping a release will rescue an irreparable tear', 'A capsular release gives only 1–1.5 cm. Severe upward migration with a worn acromion cannot be repaired.', 'Look at the X-rays first. Plan a partial repair or other options if the tear stays fixed (AANA ch. 6).']
  ],
  from: 'Lo IK. Arthroscopic Rotator Cuff Mobilization Techniques. AANA The Shoulder (2016), chapter 6, pp. 61–69.',
  refs: ['aana-shoulder-ch6'],
  verify: [
    'The gains of 1–1.5 cm, 3–4 cm and 1–2 cm are the author’s experience in AANA ch. 6, not trial data.',
    'AANA ch. 6 uses brand names for instruments and sutures. We removed them.',
    'DeLee & Drez has no chapter on cuff mobilisation techniques in the pages we opened, so this page rests on one chapter.'
  ],
  parts: [
    { id: 'when', title: 'Do you need a release', blocks: [
      quickFig('scopy-sh-aa6_1', 'Right shoulder from the lateral subacromial portal: the scapular spine looks like a keel at the back and medial edge of the acromion. It guides every release.', A6('6-1', '64')),
      table('Which release for which tear (AANA ch. 6)', ['Release', 'When', 'Gain'], [
        ['Bursal release', 'Every cuff repair. Shows the tear margins', 'Needed to see the tear'],
        ['Excavation', 'Scar hides the tendon edges, for example in a revision', 'Finds the true edge'],
        ['Capsular release (intra-articular)', 'Crescent tears with moderate tension. Selected L-shaped tears. Cuff repair with a stiff shoulder', '1–1.5 cm'],
        ['Posterior interval slide', 'A massive contracted tear that does not move in either direction', '3–4 cm'],
        ['Anterior interval slide', 'Still tight after the posterior slide', '1–2 cm']
      ], 'Source: AANA The Shoulder ch. 6 (Lo).'),
      facts(
        ['Tears are described as crescent, U, L, reverse L, or massive contracted and immobile. The last kind is about 5% of massive tears.', 'AANA ch. 6.'],
        ['The decision to slide the intervals depends on age, tendon and muscle quality, and whether the patient has more pain or more weakness.', 'AANA ch. 6.'],
        ['MRI: look at the sagittal oblique slices medial to the scapular spine for wasting and fat. Stage III fat or more means less benefit, mostly in strength.', 'AANA ch. 6.']
      ),
      link('/topic/scopy-cuff-decide-guide', 'Cuff tears: decide', 'Who to repair'),
      link('/topic/scopy-cuff-mri-guide', 'Rotator cuff on MRI', 'Retraction, fat and wasting')
    ] },
    { id: 'basic', title: 'Basic releases', blocks: [
      how(
        ['1. Bursal release', 'Clear the bursa and separate the tendon from the acromion and the inner deltoid fascia. Make a clear gap in front, at the side and behind. This is usually done with the acromioplasty.', 'AANA ch. 6: the tendon must be free before you can judge its mobility.'],
        ['Expose the scapular spine', 'View from the lateral portal. Use the shaver and cautery from behind to clear the spine. It looks like a keel at the back and inner acromion.', 'AANA ch. 6: it marks the gap between the supraspinatus and infraspinatus.'],
        ['2. Excavate the cuff (when scar hides the edges)', 'Look from the lateral portal. From behind, slide an instrument “blind” along the underside of the acromion, starting at the back and following inward. Work forward and to the side, staying against the bone.', 'AANA ch. 6: staying on the bone protects the little cuff that is left, especially in a revision.']
      ),
      fig('scopy-sh-aa6_2', 'Left shoulder from the lateral subacromial portal: an instrument is slid “blind” from behind into the fatty gap between the acromion and the cuff.', A6('6-2', '64')),
      fig('scopy-sh-aa6_3', 'Left shoulder from the lateral subacromial portal: the bursal “leader” beside the cuff tendon. The leader must be cut away to show the true edge of the cuff.', A6('6-3', '65')),
      facts(
        ['A bursal leader is thin, loose tissue. It does not insert into the humerus. It runs on into the inner deltoid fascia.', 'AANA ch. 6: this separates it from true tendon.'],
        ['Cut the leader away. Then you can see the true tendon margin and test how far it moves.', 'AANA ch. 6.']
      ),
      remember(['Keel', 'The scapular spine looks like a keel at the back of the acromion. Find it first.'], ['Leader', 'A leader runs to the deltoid. Tendon runs to the humerus.'])
    ] },
    { id: 'capsule', title: 'Capsular release under the tendon', blocks: [
      fig('scopy-sh-aa6_4', 'Right shoulder from the lateral subacromial portal: traction stitches in the supraspinatus and infraspinatus, brought out through the modified Neviaser portal and the back portal.', A6('6-4', '65')),
      how(
        ['Place traction stitches', 'One stitch along the edge of the supraspinatus and one along the infraspinatus. Bring them out through the modified Neviaser and back portals.', 'AANA ch. 6: they pull the tendon up and out for a better view and more excursion.'],
        ['Make an extra lateral portal', 'About 1–2 cm behind the lateral portal. Use a needle first to check the angle to the capsule above the glenoid rim.', 'AANA ch. 6: this gives a direct line to the capsule under the tendons.'],
        ['Cut the capsule just above the glenoid rim', 'Go as far lateral and away from the bone as you can. Tension on the stitches helps. Stop when the muscle fibres under the capsule show.', 'AANA ch. 6: the suprascapular nerve is 1.5–2 cm medial to the rim.']
      ),
      fig('scopy-sh-aa6_5', 'Right shoulder from the lateral subacromial portal. A Cautery or an elevator through an extra lateral portal cuts the capsule at the glenoid. B The release is finished when the cuff muscle shows under the capsule.', A6('6-5', '66')),
      facts(
        ['This release is most useful when the tear has moderate tension and can still be brought to bone.', 'AANA ch. 6.'],
        ['In a stiff shoulder with adhesive capsulitis, this release is essential when you repair the cuff.', 'AANA ch. 6: the whole capsule is tight.']
      ),
      warn('The capsular release gains only 1–1.5 cm. It rarely makes an irreparable tear repairable (AANA ch. 6).')
    ] },
    { id: 'slides', title: 'Interval slides', blocks: [
      how(
        ['Choose the slide', 'In the author’s experience the posterior slide is done more often and usually gives enough. The anterior slide is done only if needed.', 'AANA ch. 6.'],
        ['Posterior slide: cut between the supraspinatus and the infraspinatus', 'Traction stitches in both tendons. An extra lateral portal in line with the gap. Cut toward the scapular spine with scissors. Tension on the stitches opens the gap.', 'AANA ch. 6: the spine guides the direction.'],
        ['Keep the scissor tips off the glenoid', 'Continue until you see fibrofatty tissue next to the spine. That tissue tells you the suprascapular nerve is near. Stop there.', 'AANA ch. 6.'],
        ['Join the cuts', 'If you have not done it, release the capsule under both tendons so the slide connects to the capsular release.', 'AANA ch. 6.']
      ),
      fig('scopy-sh-aa6_6', 'Left shoulder through an extra lateral portal: the spine of the scapula is the landmark that sets the direction of the posterior interval slide.', A6('6-6', '67')),
      fig('scopy-sh-aa6_7', 'Left shoulder through an extra lateral portal. A Scissors cut the tissue between the supraspinatus and the infraspinatus. B The slide is finished when fibrofatty tissue shows beside the scapular spine. That fat marks the suprascapular nerve.', A6('6-7', '67')),
      how(
        ['Anterior slide: cut the anterior edge of the supraspinatus free', 'It frees the rotator interval, the coracohumeral ligament and the coracoid and subscapularis attachments.', 'AANA ch. 6.'],
        ['Landmark: the coracoid base', 'It lies in front of and medial to the root of the biceps. Put a traction stitch in the supraspinatus. Make an extra lateral portal in line with the front interval. Cut toward the coracoid base until you meet bone.', 'AANA ch. 6.']
      ),
      fig('scopy-sh-aa6_8', 'Left shoulder through the lateral portal: the anterior interval slide runs toward the base of the coracoid. The base can be felt in front of and medial to the root of the biceps.', A6('6-8', '68')),
      pearl('If you do only one advanced release, do the posterior interval slide (AANA ch. 6, pearl 4).')
    ] },
    { id: 'after', title: 'After surgery and risks', blocks: [
      table('Authors’ general plan after a repair with releases (AANA ch. 6)', ['Time', 'What is allowed'], [
        ['From the start', 'Sling for 6 weeks. Hand, wrist and elbow movement. Passive turning out with the arm at the side'],
        ['About 6 weeks', 'Start forward lifting: passive, then helped, then active'],
        ['12–14 weeks', 'Start strengthening'],
        ['6–8 months', 'Work and sport specific training']
      ], 'Source: AANA The Shoulder ch. 6 (Lo). The plan depends on tear size and how secure the repair is. Massive tears are treated more slowly. A stiff shoulder may be treated more actively.'),
      facts(
        ['The suprascapular nerve is the special risk of capsular release and the posterior slide.', 'AANA ch. 6: keep instruments no deeper than 1.5 cm medial to the glenoid, and stop at fibrofatty tissue.'],
        ['Other risks are the same as for any cuff repair.', 'AANA ch. 6.']
      ),
      link('/topic/scopy-cuff-repair-guide', 'Full-thickness cuff repair', 'Build the repair after the release'),
      link('/topic/scopy-cuff-irreparable-guide', 'Massive and irreparable tears', 'What to do if releases are not enough')
    ] },
{ id: 'aana-steps', title: 'The operation, step by step (AANA)', refs: ['aana-shoulder-book'], blocks: [
      p('Arthroscopic Rotator Cuff Mobilization Techniques. Steps from AANA Shoulder ch. 6 (Courtesy: AANA Advanced Arthroscopic Surgical Techniques, The Shoulder, Ryu and Angelo eds, SLACK 2015).'),
      p('Basic Rotator Cuff Releases'),
      how([ 'Step 1: Bursal Release (Video 6-1)' ],[ 'Prior to rotator cuff repair, the tendon must be exposed and separated from the bursa, overlying acromion, and inner deltoid fascia.', 'In the majority of cases, the bursal release is performed in conjunction with a subacromial decompression. This involves performing a partial subacromial bursectomy to delineate and expose the margins of the rotator cuff tear. A clear view of the interval between the rotator cuff and the surrounding deltoid should be created anteriorly, laterally, and posteriorly.' ],[ 'Standard anterior and lateral subacromial portals are established and the subacromial space is cleared of overlying bursa using a power shaver (and electrocautery device or radiofrequency device).', 'While viewing through a lateral subacromial portal, instruments are introduced through the posterior portal (ie, shaver, electrocautery) to expose the scapular spine. The scapular spine will appear as a “keel”-shaped structure at the posterior medial portion of the acromion (Figure 6-1). This bony landmark is routinely exposed during rotator cuff repair and is helpful for determining the interval between the supraspinatus and infraspinatus tendons. Once the margins of the tendon tear are delineated, the mobility of the tear may be determined.' ],[ 'Step 2: Excavating the Rotator Cuff (Video 6-2)' ],[ 'In some cases of massive tearing, the margins of the rotator cuff tendon will become obscured due to scarring and adhesions between the rotator cuff and the undersurface of the acromion and inner deltoid fascia.', 'This may occur during revision rotator cuff repair where scar tissue can obliterate tissue planes and anatomic landmarks.4 This can make rotator cuff repair extremely difficult and tedious. In these cases, the rotator cuff must first be separated from the overlying acromion and the inner deltoid fascia. Then, the margins are secondarily identified and delineated.' ],[ 'To perform this technique, the subacromial space is viewed through a lateral subacromial portal.', 'Instruments are then introduced through the posterior portal in the fibrofatty interval between' ],[ 'As the tissue planes are defined, the rotator cuff will be separated along with a large bursal leader, which will extend into the inner deltoid fascia (Figure 6-3).', 'The true margins of the rotator cuff are then delineated by excising the bursal leader. Bursal leaders may be differentiated from the rotator cuff tendon as the tissue is usually thin and adventitial, not inserting into the humerus but extending into the inner deltoid fascia. Once the margins of the tendon are identified and exposed, the mobility of the tendon may be assessed.' ],[ 'Step 3: Intra-articular Release (Video 6-3)' ],[ 'Following assessment of mobility (and classification of the tear), an intra-articular or capsular release may be performed in select cases.', 'This release is most valuable in tears that have moderate tension but are still reducible to the bone bed. This release will provide approximately 1 to 1.5 cm of excursion and therefore may decrease repair tension, but it rarely allows an “irreparable tear” to be repairable.' ],[ 'An intra-articular release is most commonly performed in crescent-shaped tears but may be performed in select L-shaped or reverse L-shaped tears.', 'In addition, because of the global capsular contracture present in most patients with adhesive capsulitis, this release is essential when repairing rotator cuff tears in the presence of significant stiffness.' ],[ 'To perform an intra-articular release, the arthroscope is placed in the lateral or posterior lateral subacromial portal.', 'A traction stitch is placed along the margin of the supraspinatus and infraspinatus tendons and retrieved through the modified Neviaser and posterior portals, respectively (Figure 6-4). These stitches are used to provide superior and lateral traction of the tendon margin to improve exposure and excursion. In addition, a switching stick or hook probe may be used as well.' ],[ 'While viewing through the lateral or posterolateral portal, an electrocautery device and/or elevator is introduced through an accessory lateral portal.', 'This portal is established approximately 1 to 2 cm posterior to the lateral portal to allow a direct approach to the capsule above the glenoid rim and beneath the supraspinatus and infraspinatus tendons. Needle localization is utilized to ensure the correct angle of approach.' ],[ 'The capsule is carefully incised just above the glenoid rim (Figure 6-5A).', 'Care is taken to perform the release as lateral and away from the bony glenoid as possible because the suprascapular nerve lies approximately 1.5 to 2 cm medial to the glenoid rim. The release is complete when the A B' ]),
      p('Advanced Releases'),
      how([ 'Step 4: Interval Slides (Video 6-4)' ],[ 'When faced with a rotator cuff tear with minimal mobility in the medial-to-lateral and anterior-to-posterior direction, interval slides may be performed to improve tendon excursion.', 'Many of these tears have previously been considered irreparable but may be repaired using anterior and/ or posterior interval slides.3,4 The anterior interval slide releases the interval between the supraspinatus tendon and rotator interval while the posterior interval slide releases the interval between the supraspinatus and infraspinatus tendons.' ],[ 'In some cases, the inherent mobility of the rotator cuff tear may direct which slide should be performed.', 'However, in the author’s experience, a posterior interval slide is more commonly performed and will provide sufficient mobility. An anterior interval slide is only performed when necessary.' ],[ 'The posterior interval slide releases the interval between the supraspinatus and infraspinatus tendons and therefore can improve excursion of both tendons.', 'In general, the posterior interval slide is performed as an initial release, and improved excursion of 3 to 4 cm may be obtained.' ],[ 'The key anatomic landmark for the posterior interval slide is the scapular spine, which directs and orients the release between the supraspinatus and infraspinatus tendons (Figure 6-6).5 The rotator cuff is viewed through a lateral or accessory lateral portal and traction stitches are again placed through the supraspinatus and infraspinatus tendons.', 'The traction stitches are retrieved through the anterior and posterior portals, respectively.' ],[ 'An accessory lateral portal is established in line with the direction of the posterior interval.', 'An arthroscopic scissor is then introduced through the accessory lateral portal and the posterior interval is incised toward the scapular spine (Figure 6-7A). Tension is applied to the traction stitches, which will help direct the rotator cuff and separate the tendons as the release is performed. This' ]),
      p('A B'),
      how([ 'Care is taken to lift the tips of the scissors away from the bony glenoid to protect the suprascapular nerve.', 'The release is continued until the fibrofatty tissue, which heralds the presence of the suprascapular nerve, is exposed (Figure 6-7B). If not previously performed, the capsule in now released under the supraspinatus and infraspinatus tendons, connecting the intra-articular release to the posterior interval slide.' ],[ 'Excursion of the supraspinatus tendon and the infraspinatus tendons is then evaluated.', 'If sufficient mobility is obtained to allow tendon repair to bone, then definitive fixation may proceed with standard suture anchor repair to bone. If there is still insufficient excursion, then further mobility may be obtained with an anterior interval slide.' ],[ 'Step 5: The Anterior Interval Slide' ],[ 'The anterior interval slide involves the release of the leading edge of the supraspinatus tendon from the rotator interval, coracohumeral ligament, and coracoid and subscapularis.3,5 The key anatomic landmark for performing an anterior interval slide is the base of the coracoid, which lies anterior and medial to the base of the long head of the biceps tendon (Figure 6-8).' ]),
      p('The anterior slide is performed toward the'),
      how([ 'To perform this release, the rotator cuff is viewed from a lateral or accessory lateral subacromial portal.', 'A traction stitch is placed in the supraspinatus tendon and retrieved through the posterior or posterolateral portal. The base of the coracoid may be palpated as a bony prominence anterior and medial to the base of biceps root.' ],[ 'An accessory lateral portal is established in line with the anterior interval toward the base of the coracoid.', 'An arthroscopic scissor is introduced through the accessory lateral portal and the release is performed in line and toward the base of the coracoid. Tension on the traction stitch again will facilitate release and enhance visualization. The anterior release is complete when the bony prominence of the base of the coracoid is encountered. The intra-articular release may then be completed to connect with the anterior interval release. With the anterior interval release, increased excursion of 1 to 2 cm of the supraspinatus is anticipated.' ])
    ] }
  ]
});

/* ------------------------------------------------------------------ S20 */
export const scopyCuffIrreparable = pack({
  id: 'scopy-cuff-irreparable-guide', title: 'Massive, Irreparable and Failed Cuff Repairs: Options', place: 'scopyShoulderCuff', updated: '2027-01-02',
  summary: 'What to offer when a cuff tear cannot be fully repaired or has failed: partial repair, a graft patch, nerve release, or reverse arthroplasty',
  aliases: ['irreparable cuff tear', 'massive cuff tear', 'failed cuff repair', 're-tear', 'revision cuff repair', 'cuff augmentation', 'extracellular matrix graft', 'dermal allograft cuff', 'bridging graft cuff', 'partial repair of cuff', 'suprascapular nerve release', 'reverse shoulder for cuff', 'superior capsular reconstruction', 'SCR', 'tendon transfer cuff', 'latissimus dorsi transfer', 'LDTT', 'lower trapezius transfer', 'LTTT', 'L’Episcopo', 'subacromial balloon spacer', 'irreparable cuff algorithm', 'pseudoparesis', 'Hamada'],
  badges: ['AANA Shoulder ch. 6, 9, 18, 19', 'DeLee & Drez ch. 53', 'AGA 2023 review'],
  basis: 'AANA The Shoulder ch. 9 (May, Snyder: extracellular matrix augmentation), ch. 6 (Lo), ch. 18 (Plancher, Petterson) and ch. 19 (Ryu, Provencher) · DeLee & Drez ch. 53',
  tagline: 'A tear that cannot be fully repaired is not always lost. Release it, repair what you can, patch it if it is large and the patient is fit, or choose a reverse replacement for a worn joint. Treat a patient with no symptoms without surgery.',
  stats: [
    ['15–60%', 'Re-tear rate after repair of full-thickness tears', 'warn', 'AANA ch. 9: it can reach 94% in large or massive tears.'],
    ['>2 cm', 'A degenerative tear larger than this is a candidate for a graft patch', 'op', 'AANA ch. 9.'],
    ['>130°', 'Active forward lift that marks the ideal graft patient', 'info', 'AANA ch. 9: with some outward turning power.']
  ],
  look: [
    ['Upward head, worn acromion, tendon not mobile', 'AANA ch. 6: repair is usually not possible.'],
    ['Stage III fat, wasting, a failed first repair', 'AANA ch. 9: these raise the risk of re-tear.']
  ],
  act: [
    ['No symptoms or little pain: treat without surgery, or do the minimum', 'AANA ch. 9: loose bodies, biceps, AC joint and impingement can be treated alone.'],
    ['Try releases and a partial or full repair first in a patient under 65', 'AANA ch. 6: most can be improved this way.'],
    ['Weigh a patch for a large tear in a younger patient at risk of re-tear', 'AANA ch. 9: it spares them a reverse replacement.']
  ],
  flags: [
    ['Active infection, severe stiffness, a weak deltoid', 'AANA ch. 9: contraindications to a graft.'],
    ['Severe arthritis or no tendon stump to attach to', 'AANA ch. 9: contraindications to a graft.'],
    ['A repairable tear or an adequate stump', 'AANA ch. 9: do not choose a reverse replacement in this case.']
  ],
  numbers: ['Re-tear 15–60%, up to 94% (AANA ch. 9).', 'Graft patch: tear >2 cm, active lift >130°.', 'Partial repair can give a useful result (AANA ch. 19).'],
  key: [
    ['Ask first whether any surgery is needed. Silent tears are treated without surgery.', 'AANA ch. 9.'],
    ['Reverse replacement suits the older, lower-demand patient with arthritis. It is not the first choice if repair or a graft patch is possible.', 'AANA ch. 9.'],
    ['SCR and tendon transfers are not in AANA or DeLee. They are described here from open review papers (AGA 2023, Kholinne 2021, Clark 2018): idea, selection, steps and results, with the limits stated.', 'See the parts Choosing, Tendon transfers and SCR.']
  ],
  glance: [
    sequence('Choosing for a tear that will not repair', 'Does the patient have symptoms? If not, no surgery', 'Treat biceps, AC joint, loose bodies if they hurt', 'Releases then partial or full repair', 'Large tear, young, high risk: graft patch', 'Old, low demand, arthritis: reverse replacement'),
    cards('Options', ['Hand', 'Treat without surgery', 'No or little pain', 'ok'], ['Scissors', 'Release and repair', 'Most under 65', 'op'], ['Layers', 'Graft patch', 'Large tear, high risk', 'info'], ['Anchor', 'Reverse replacement', 'Older, arthritis', 'warn']),
    dodont(['Judge the patient’s symptoms, not only the scan', 'Measure the tear before cutting a graft', 'Tell the patient the re-tear risk'], ['Do a reverse replacement when repair or a patch is possible', 'Operate on a silent tear to “fix the scan”', 'Use a graft with infection, a weak deltoid or no tendon stump'])
  ],
  mistakes: [
    ['Calling every large tear irreparable', 'Many can be repaired after release or in part.', 'Excavate, release and test the tendon first (AANA ch. 6). A partial repair may be enough (AANA ch. 19).'],
    ['Choosing a reverse replacement before looking for options', 'It limits future options and is meant for older, lower-demand patients with arthritis.', 'AANA ch. 9: not when a repairable tear or a good stump is present.'],
    ['Using a graft patch in a stiff, infected or weak shoulder', 'These are true contraindications.', 'Check motion, infection, deltoid, stump and arthritis before booking (AANA ch. 9).']
  ],
  from: 'May NR, Snyder SJ, AANA The Shoulder ch. 9; Lo IK, ch. 6; Plancher KD, Petterson SC, ch. 18; Ryu RK, Provencher MT, ch. 19; Abrams JS, Song FS, DeLee & Drez ch. 53.',
  refs: ['aana-shoulder-ch9', 'aana-shoulder-ch6', 'aana-shoulder-ch18', 'aana-shoulder-ch19', 'delee-4e-ch53', 'aga-irreparable-2023', 'kholinne-scr-2021', 'clark-elhassan-transfers-2018'],
  verify: [
    'SCR, the spacer and the tendon transfers are not in AANA Shoulder or DeLee ch. 53. They come from three open papers: Pogorzelski 2023 (CC BY, algorithm and numbers), Kholinne and Jeon 2021 (SCR steps, one team’s technique, text only) and Clark and Elhassan 2018 (transfers, text only). The algorithm is an expert proposal. Its figure uses Hamada 2 or less, its text says below 2: we follow the figure.',
    'SCR graft failure is 13 to 14% in two reviews and 23.9% in a third. The LTTT against SCR comparison is a single study. We did not open the original papers behind these numbers. Brand names of anchors and meshes in the SCR paper were left out.',
    'Operative steps for LDTT and LTTT are given as an outline only (incision, route, fixation), not a script, because the open papers give a summary. Arthroscopic-assisted LDTT steps are not written here.',
    'We found no results data (scores, healing rates) for graft patches in AANA ch. 9. It says mid-term human studies are “promising”. We copy no numbers.',
    'AANA ch. 9 gives the graft stitch spacing as 5 to 7 mm in the text and “usually 8 mm” in the caption of Fig. 9-4. Both are shown.',
    'Suprascapular nerve release for a large irreparable tear is listed as a controversial indication in AANA ch. 18. We state it that way.',
    'AANA ch. 6 and ch. 9 use brand names for instruments and graft products. We removed them.',
    'Revision repair has no chapter of its own in what we opened. The page uses ch. 6 (excavation), ch. 9 (failed repairs) and ch. 5 (re-tear).'
  ],
  parts: [
    { id: 'options', title: 'The options', blocks: [
      quickFig('scopy-sh-aa9_1', 'Right shoulder MRI. A Coronal T2: a large retracted supraspinatus tear. B Sagittal T1: heavy fat in the muscle. These findings raise the risk of re-tear.', A9('9-1', '97')),
      table('Options for a tear that is hard to repair', ['Option', 'Who', 'Source'], [
        ['Treat without surgery, or the minimum for loose bodies, biceps, AC joint, impingement', 'Little or no pain, or silent tear', 'AANA ch. 9'],
        ['Releases, then a partial or full repair', 'Most patients under 65 who want less pain and better function', 'AANA ch. 6'],
        ['Partial repair that includes the subscapularis and some of the infraspinatus', 'Massive tear that cannot be fully closed', 'AANA ch. 19'],
        ['Graft patch (augmentation) or bridge', 'Large degenerative tear over 2 cm, or high risk of re-tear, younger or higher demand', 'AANA ch. 9'],
        ['Suprascapular nerve release', 'Controversial for a large irreparable tear', 'AANA ch. 18'],
        ['Reverse total shoulder', 'Older, lower demand, arthritis. Not if a repairable tear or a good stump is present', 'AANA ch. 9'],
        ['Debridement', 'Severe upward migration with a worn acromion, where repair is not possible', 'AANA ch. 6']
      ], 'Source: AANA The Shoulder ch. 6, 9, 18, 19.'),
      facts(
        ['A tear that is not repaired can still be treated well if the patient has no pain. Surgery is aimed at the symptoms.', 'AANA ch. 9.'],
        ['In patients under 65 who want better pain and function, a partial or even complete repair after releases helps in most.', 'AANA ch. 6.'],
        ['Re-tear after a repair of a full-thickness tear is 15% to 60%. It is as high as 94% in large or massive tears.', 'AANA ch. 9. Age, size, fat, smoking, wasting and a long-standing tear all play a part.']
      ),
      link('/topic/scopy-cuff-mobilise-guide', 'Mobilising a stiff cuff', 'Releases and slides'),
      link('/topic/scopy-cuff-decide-guide', 'Cuff tears: decide', 'Who to repair')
    ] },
    { id: 'graft', title: 'Graft patch (extracellular matrix)', blocks: [
      table('Who is a candidate (AANA ch. 9)', ['Ideal', 'Possible but a poorer result', 'Not suitable'], [
        ['Large degenerative tear over 2 cm, or at risk of re-tear', 'Poor motion', 'Active infection'],
        ['Little cartilage wear in the joint', 'Severe pain', 'Severe stiffness'],
        ['Mild to moderate pain', 'A failed earlier repair', 'A weak deltoid'],
        ['Active forward lift over 130°', 'Early cartilage wear', 'Severe arthritis'],
        ['Some outward turning power', '', 'No cuff stump at the medial edge']
      ], 'Source: AANA The Shoulder ch. 9 (May, Snyder). Cost, surgeon skill and extra operating time are relative cautions.'),
      facts(
        ['High risk of re-tear: a failed earlier repair, marked retraction, fat or wasting on MRI, or a failed repair of the other shoulder.', 'AANA ch. 9.'],
        ['Check the MRI for tendon retraction and a good stump. Look at the subscapularis, biceps and remaining cuff.', 'AANA ch. 9.'],
        ['X-rays: four views (AP, Zanca for the AC joint, axillary and outlet). They show arthritis, the acromion shape, cysts and old anchors.', 'AANA ch. 9.']
      ),
      fig('scopy-sh-aa9_2', 'Right shoulder: portals for graft passage. The anterior and posterior portals, and a larger lateral portal. Two suture stacks from the anchors are clamped to the skin, and the graft sutures are shuttled between the stacks so they do not cross.', A9('9-2', '98')),
      fig('scopy-sh-aa9_3', 'A The measuring suture is knotted every 1 cm and marked with a pen. B The suture is drawn across the tear with a knot pusher to measure the graft.', A9('9-3', '99')),
      fig('scopy-sh-aa9_4', 'A A first template of the graft is drawn from the measurements. B The graft is cut, and stitches are passed along the back, medial and front edges. The shiny side faces the acromion.', A9('9-4', '99')),
      how(
        ['Set up', 'Lateral position. Joint work with the arm at 70° abduction and 5° flexion and 10–15 lb traction. Bursal work at 15° abduction. 45° for the lateral edge of the tuberosity.', 'AANA ch. 9.'],
        ['Look in the joint first', 'Do the full joint check. Deal with the labrum, subscapularis and articular side of the tendon. Release the capsule from the glenoid to free the stump.', 'AANA ch. 9.'],
        ['Measure the tear', 'Make a measuring suture with knots at exactly 1 cm. Draw it across the tear from front to back and from medial to lateral.', 'AANA ch. 9: an exact measure prevents an undersized graft.'],
        ['Cut and stitch the graft', 'Cut it 3 mm bigger on each side. Place stitches 3 mm from the edge. The text says every 5–7 mm. The caption of Fig. 9-4 says usually 8 mm. 3–5 stitches around the back, medial and front edges.', 'AANA ch. 9: alternate the colours.'],
        ['Fix the cuff', 'In the augmentation method, repair the cuff in the usual way with 2–3 medial anchors. Keep one suture from each anchor aside for later. Punch 5–7 vents in the tuberosity so marrow blood covers the repair.', 'AANA ch. 9.'],
        ['Pass the graft', 'Pass the stitches through the cuff with a suture hook and a shuttle. Roll the graft and push it through the cannula while pulling the stitches. Unfold it and tie.', 'AANA ch. 9: always pass new instruments in front of or behind the old stitches, in parallel, to avoid twists.'],
        ['Fix the lateral edge', 'Anchors just lateral to the graft. Pass and tie. In a bridge, the graft fills the gap, with anchors at the anterior and posterior of the footprint and the graft tied to them.', 'AANA ch. 9.']
      ),
      fig('scopy-sh-aa9_6', 'Right shoulder: the graft is delivered through the lateral cannula. The stitches are pulled evenly, the graft is rolled on itself, and a push-pull method moves it through the cannula.', A9('9-6', '101')),
      fig('scopy-sh-aa9_7', 'Right shoulder, lateral subacromial portal: a rotator cuff reconstruction with a dermal allograft after the final tying.', A9('9-7', '101')),
      table('After surgery (the authors say it is the same for a patch and for a bridge)', ['When', 'Plan'], [
        ['Day 1', 'Sling with a 15° abduction pillow for 6 weeks. Pendulum, elbow, wrist and hand exercises 3 times a day'],
        ['About 6 weeks', 'Formal therapy, passive motion first, then active as comfortable'],
        ['Strengthening', 'Only after full painless active lifting']
      ], 'Source: AANA The Shoulder ch. 9. The pearl on page 104 says the sling is worn for 5 to 6 weeks.'),
      warn('Suture tangling and graft twisting are the common problems. Keep stitch paths parallel, use colours and measure exactly (AANA ch. 9).')
    ] },
    { id: 'failed', title: 'Failed repair and revision', blocks: [
      facts(
        ['A failed earlier repair is a risk factor for a new tear and a reason to think about a graft patch.', 'AANA ch. 9.'],
        ['Scar can hide the tendon edges in a revision. Excavate between the acromion and the cuff, and cut away the bursal leader.', 'AANA ch. 6: stay against the bone to protect the little cuff that is left.'],
        ['Look for anchors already in the bone on X-ray. Titanium anchors show up well.', 'AANA ch. 9.'],
        ['Check the MRI for stump quality, retraction, fat and the state of the subscapularis.', 'AANA ch. 9.']
      ),
      link('/topic/scopy-cuff-mobilise-guide', 'Excavation and bursal leader', 'Pictures of how to find the true tendon edge in scar'),
      ifthen('Choosing after a failed repair', [
        ['A usable stump and a stiff, tight tendon', 'Excavate, release (capsule, then posterior slide) and re-repair', 'AANA ch. 6.'],
        ['A usable stump, a large tear in a younger patient', 'Think of a graft patch', 'AANA ch. 9: a failed repair is a high-risk indication.'],
        ['Worn joint, older and low demand', 'Think of a reverse replacement', 'AANA ch. 9.'],
        ['Upward head with a worn acromion', 'Debridement as a limited aim', 'AANA ch. 6.']
      ], 'Source: AANA The Shoulder ch. 6 and 9.')
    ] },
    { id: 'nerve', title: 'Nerve release and partial repair', blocks: [
      facts(
        ['Suprascapular nerve release for a large or massive irreparable cuff tear is a controversial indication, with or without nerve changes on EMG.', 'AANA ch. 18.'],
        ['The usual indication is wasting of the supraspinatus and infraspinatus with nerve compression and EMG proof, or a cyst pressing on the nerve.', 'AANA ch. 18.'],
        ['Partial repair of the subscapularis and some of the infraspinatus may give enough movement, strength and pain relief in a massive irreparable tear.', 'AANA ch. 19.']
      ),
      link('/topic/scopy-subscapularis-guide', 'Subscapularis', 'The anterior part of the cuff'),
      p('Superior capsule reconstruction and tendon transfers have their own parts on this page: Choosing, Tendon transfers and SCR.')
    ] },
    { id: 'algorithm', title: 'Choosing: the decision order (AGA algorithm)', refs: ['aga-irreparable-2023'], blocks: [
      fig('scopy-sh-agaalg', 'Treatment algorithm for an irreparable posterosuperior cuff tear. Top (blue): cuff arthropathy Hamada 2 or less. Bottom (orange): Hamada above 2. ER: external rotation. SCR: superior capsule reconstruction. RTSA: reverse total shoulder. LDTT and LTTT: latissimus dorsi and lower trapezius transfer. LHBT: long head of biceps.', 'Courtesy: Pogorzelski J, Rupp M-C, Scheiderer B, Lacheta L, et al. Management of Irreparable Posterosuperior Rotator Cuff Tears: a current concepts review and proposed treatment algorithm by the AGA Shoulder Committee. J Pers Med 2023;13:191, Figure 1 (CC BY 4.0), PMC9964754.'),
      p('This algorithm is an expert proposal from a current-concepts review, not a guideline. It sits next to the AANA view above and does not replace it. It applies to the back-and-top cuff (supraspinatus and infraspinatus), not to the subscapularis.'),
      facts(
        ['“Irreparable” means the torn tendon cannot be fixed to its footprint with the arm below 60° of abduction, even after a full release. “Massive” means two or more tendons torn, retracted to the glenoid, or 67% of the greater tuberosity bare. The two words are not the same.', 'A tear is called irreparable only after you have tried to release it. A tear can be massive and still be repairable, so the label must come from the operation, not the MRI.'],
        ['Risk factors for a tear being irreparable: a stiff tendon, fatty change in the muscle, a long front-to-back tear, and a slide towards cuff arthropathy.', 'Each one stops the tendon reaching the bone without tension: stiffness and fat stop it moving out, a long tear needs more length, and an upward head changes the joint shape.']
      ),
      ifthen('Step by step: which operation for which patient', [
        ['Step 1. Look at the X-ray: Hamada grade 2 or less, or more than 2?', 'Grade 2 or less keeps all options open. Grade more than 2 leaves only a few.', 'Transfers, SCR and the spacer need a joint that is not yet worn. In a worn joint they cannot rebuild the smooth ball-and-socket they rely on.'],
        ['Step 2. Hamada 2 or less, main complaint is pain, arm still lifts', 'Partial repair plus debridement plus biceps tenotomy or tenodesis. Non-operative care is the other choice.', 'Pain usually comes from the biceps and the torn edge. Closing part of the tear restores the front-back balance of the cuff, and that keeps the head centred.'],
        ['Step 3. Hamada 2 or less, the arm cannot lift (pseudoparesis): inject local anaesthetic into the subacromial space first', 'If the lift returns, treat as in step 2. If it does not, go to step 4.', 'The injection separates a painful, guarding arm from a truly failed cuff. Only a true cuff failure needs a bigger operation.'],
        ['Step 4. The lift stays weak after the injection: which direction is worst?', 'Forward lift or abduction: SCR or spacer, or partial repair with margin convergence. Reverse replacement if over 65.', 'Here the head migrates up. SCR and the spacer hold it down. An older patient may do better with a reverse replacement than with a long rehab.'],
        ['Step 4b. Outward turn (ER) worst', 'LDTT or LTTT. A partial repair, with or without SCR, is the other choice.', 'The lost job is turning the arm out. A transferred muscle can do that job. A capsule graft or a spacer cannot.'],
        ['Step 4c. Forward lift weak and an ER lag sign', 'LDTT or LTTT. Over 65: reverse replacement, with or without LDTT.', 'Both the lift and the outward turn are lost. Only a transfer or a reverse replacement can give back both.'],
        ['Step 5. Hamada more than 2, pain is the main complaint', 'Partial repair, debridement with biceps tenotomy or tenodesis, non-operative care, or a reverse replacement. If surgery is not safe: non-operative care.', 'In a worn joint, pain relief is the goal. The smaller operations do this without the cost of a prosthesis.'],
        ['Step 6. Hamada more than 2 with weakness that stays after the injection', 'High demand: reverse replacement, with or without LDTT. Low demand: reverse replacement or non-operative care.', 'A reverse replacement gives a lift without a cuff. A transfer added to it gives back the outward turn in a young, active patient.']
      ], 'Source: Pogorzelski et al, J Pers Med 2023;13:191 (CC BY), Figure 1 and text. The figure uses Hamada 2 or less; the text says below 2. We follow the figure.'),
      table('What each option delivers, in the review’s numbers', ['Option', 'Numbers quoted', 'Caution'], [
        ['Non-operative (anterior deltoid re-education, injection, drugs)', '17 patients, mean age 80: Constant score 26 to 60 at 9 months. A second study of 30 (mean 74): only 12 gained more than 20 ASES points.', 'Works best for the old and low-demand. It fails when pain or joint movement stays poor.'],
        ['Debridement, biceps cut, reverse acromioplasty', '19 patients, mean age 68: ASES up by more than 30 at 10 years, but 26% later had a reverse replacement.', 'Good for pain, not strength. Tell the patient one in four may need more surgery.'],
        ['Partial repair', 'ASES 76 at 1 year and 74 at 2 years; 48% of 31 were “the same” or dissatisfied (Shon). 28 patients at 5 years: satisfaction 75%, failure 29% (Cuff).', 'Teres minor fat predicts dissatisfaction. Results slip with time.'],
        ['Balloon spacer (subacromial)', 'Short-term gain in Constant 60 to 70 or ASES 70 to 80. One trial found debridement alone was slightly better at 12 months. About 60% kept the gain at 5 years in one small study.', 'The balloon dissolves in about 12 months. Evidence is mixed, so keep it for the right patient.'],
        ['Reverse replacement', '60 shoulders without arthritis: survivorship 91% at 52 months. Complications up to 39% when used in low-grade arthritis.', 'Loosening is the main failure in patients under 65. A patient with a good lift before surgery may lose it.']
      ], 'Source: Pogorzelski et al 2023 (CC BY), quoting the studies named. We did not open those papers.'),
      link('/topic/scopy-cuff-repair-guide', 'Cuff repair', 'The repair that comes first, if the tear can be closed')
    ] },
    { id: 'transfer', title: 'Tendon transfers: latissimus dorsi and lower trapezius', refs: ['aga-irreparable-2023', 'clark-elhassan-transfers-2018'], blocks: [
      p('Use these when the main loss is outward turn, the joint is not worn, and the subscapularis works. The books we opened for the other parts of this page do not describe them, so this part comes from two open review papers and gives the idea, the selection and the results, not a full operative script.'),
      table('The two transfers side by side', ['Point', 'Latissimus dorsi (LDTT)', 'Lower trapezius (LTTT)'], [
        ['Idea', 'The muscle moves from the front of the humerus to the back-top greater tuberosity. It turns the arm out and pushes the head down.', 'The lower trapezius has almost the same line of pull as the infraspinatus. Its tendon is short, so a graft (Achilles allograft or semitendinosus) is added for length.'],
        ['Who', 'Young or active patient, no arthritis, working subscapularis.', 'Same, and the review authors call it the more anatomic transfer with less re-training.'],
        ['How', 'Two-incision open (Gerber) or one incision with a scope. The tendon is passed between deltoid and cuff and fixed to the tuberosity.', 'A 5 cm incision 1 cm medial to the medial scapular spine. Graft sewn on. Tendon passed under the deltoid and through the infraspinatus fascia, then fixed with transosseous sutures.'],
        ['Results', 'Ten studies pooled: Constant 45.9 to 73.2; forward lift 102° to 137°; ER 17° to 27°; complications 9.5%. Gerber at 10 years: 74% good or excellent. Scope-assisted (Castricini, 86 patients): 82% good or excellent at 3 years.', '33 patients (Elhassan), mean age 53, 47 months: SSV 54% to 78%; DASH 52 to 18; 1 failure went to fusion. Those with over 60° forward lift before surgery gained more.'],
        ['Main risks', 'Axillary haematoma, frozen shoulder, tendon pull-off, deltoid weakness (two-incision).', 'Seroma from the tunnel; nerve symptoms from the brace (resolved in 1 to 3 months); the spinal accessory nerve lies 2 cm medial to the scapular border under the trapezius fascia.']
      ], 'Source: Pogorzelski 2023 (CC BY); Clark and Elhassan, Curr Rev Musculoskelet Med 2018;11:141. Numbers are as quoted there.'),
      facts(
        ['Good selection for LDTT: a working subscapularis, passive lift above 80°, no pseudoparalysis, Hamada below III, teres minor fat Goutallier 2 or less.', 'The transfer has to work with a stable, centred head. A stiff, high-riding head or a fat-filled teres minor leaves it nothing to pull against.'],
        ['A previous cuff repair or biceps tenodesis gave worse motion, strength and satisfaction after a scope-assisted LDTT.', 'Scar and lost tissue planes make the muscle harder to free and the bed harder to prepare. Tell a re-do patient this before surgery.'],
        ['Adding the teres major (L’Episcopo) gave no proven gain. In one comparison, isolated LDTT gave better lift and abduction.', 'More muscle moved means more loss of the donor job (turning in) and more scar. The review’s default is isolated LDTT.'],
        ['LTTT against SCR at 2 years or more: ASES 84.8 against 76.8; graft re-tear 8.3% against 63.6%; arthritis progress 2.8% against 22.7%.', 'The transferred muscle is alive and pulls. A dermal or fascia graft is a passive sling, and it often fails. This is one comparison, so treat it as a signal.']
      ),
      ifthen('Which transfer, and when', [
        ['Outward turn lost, subscapularis works, Hamada 2 or less, active and not old', 'LDTT or LTTT', 'The lost job is ER. A transfer gives an active ER muscle.'],
        ['Teres minor is fatty (Goutallier 3 or 4)', 'LDTT results are worse. The review says the extra teres major transfer may help, but the benefit is not proven.', 'A weak teres minor cannot help the transfer turn the arm out.'],
        ['Subscapularis torn and not repairable, or Hamada above 2', 'No transfer. Think reverse replacement.', 'The transfer needs a working front cuff and a joint that is not yet worn.'],
        ['Over 65, forward lift and ER lag', 'Reverse replacement, with or without LDTT', 'Rehab after a transfer is long, and age and function matter more than the calendar (Clark and Elhassan).']
      ], 'Source: Pogorzelski 2023; Clark and Elhassan 2018.'),
      warn('Rehab is long and needs a committed patient. After an LTTT the arm often sits in an external-rotation brace for 6 to 8 weeks, and the brace itself can press on nerves.')
    ] },
    { id: 'scr', title: 'Superior capsule reconstruction (SCR)', refs: ['aga-irreparable-2023', 'kholinne-scr-2021'], blocks: [
      p('SCR puts a graft over the top of the joint to hold the head down. Mihata developed it with a fascia lata autograft; donor skin (dermal) allograft is the other common choice. It is less invasive than a transfer, but the graft often fails, so it is not a first choice.'),
      table('Who gets it, and who does not', ['Point', 'Rule', 'Why'], [
        ['Indications', 'Pseudoparesis (active lift in the scapular plane above 45° and below 90°). Subscapularis intact or repairable. No ER lag sign. Hamada 2 or less.', 'The graft holds the head down, but it needs a working front cuff to do the turning and a joint not yet worn.'],
        ['Contraindications', 'Hamada above 2. Weak deltoid. Irreparable subscapularis.', 'Without a deltoid or a front cuff the patient cannot lift, and a worn joint will not be rescued by a patch.']
      ], 'Source: Pogorzelski 2023 (CC BY).'),
      how(
        ['1. Diagnostic scope', 'Check cartilage and the subscapularis. Clear the bursa and release the joint. Try to pull the tendon edge to the footprint with a grasper. Measure the gap from the planned glenoid anchor to the planned medial humeral anchor, front and back.', 'The subscapularis decides the outcome. The measured gap decides the graft size, so the graft is made only when the tear is confirmed irreducible.'],
        ['2. Make the graft', 'A fascia lata autograft folded into two layers, 5 mm bigger than the gap, at least 6 mm thick. One author adds a layer of mesh inside. Mark the bursal side. Put a pair of heavy sutures on the humeral side.', 'The extra 5 mm leaves room for sutures and knots. Thickness gives the bulk that holds the head down. The mark stops the graft going in upside down.'],
        ['3. Acromioplasty', 'A standard anterolateral acromioplasty.', 'It reduces the contact between the acromion and the graft and so cuts wear on the graft.'],
        ['4. Glenoid side', 'Clear the labrum and biceps stump. Put at least 3 small all-suture anchors at 10, 12 and 2 o’clock on the upper glenoid.', 'Three points spread the load. Small anchors reduce the risk to the suprascapular nerve.'],
        ['5. Pass the graft in', 'Enlarge the lateral portal to 2 to 2.5 cm. Sew the graft to the glenoid sutures outside, then push it in with a clamp while an assistant pulls the suture limbs. View from behind. Tie when fully seated and cross-tie the 12 o’clock sutures to the others.', 'This is the hardest step. The marked side and the suture limbs must stay in view or the graft twists. A stiff graft can break a needle, so a free needle is used outside.'],
        ['6. Humeral side', 'Two medial-row anchors. Tension the graft and tie it at 30° of abduction.', 'Tensioning with the arm at 30° is from a biomechanical study quoted by the authors. Too tight stiffens the shoulder; too loose does nothing (our reasoning from the page text).'],
        ['7. Cover and lateral row', 'Lay the leftover bursal tissue over the graft. Fix the lateral edge with two knotless anchors.', 'The humeral edge is where the graft most often fails, from shear under the acromion. The lateral row and the bursal cover share that load.']
      ),
      facts(
        ['The whole operation takes about 135 to 150 minutes with a trained team (one assistant at the scope, one preparing the graft).', 'Many steps must be done in order, and the graft can be prepared while the scope work goes on.'],
        ['After surgery: abduction brace at 30° to 45° for 6 weeks, pendulum exercises early, strengthening at 3 months.', 'The graft needs the arm taken off the acromion while it heals.'],
        ['Outcomes: ASES 70 to 90 after SCR in two reviews. Graft failure 13 to 14% in two, and 23.9% in a third. A ruptured graft did not always mean a worse score.', 'Early scores are good. The gap between graft failure and scores suggests the graft may help in ways other than simply holding the head down. A matched comparison with partial infraspinatus repair found no short-term difference.']
      ),
      pearl('Because long-term results are missing and graft re-tear is common, the AGA review places SCR beside the spacer and partial repair, not above them.')
    ] },
    { id: 'which', title: 'Which one, and when', blocks: [
      ifthen('Which one, and when', [
        ['No or little pain, silent tear', 'No surgery, or the minimum', 'Loose bodies, biceps, AC joint, impingement can be treated alone (AANA ch. 9).'],
        ['Under 65, wants better pain and function', 'Releases, then partial or full repair', 'AANA ch. 6: most improve.'],
        ['Massive tear that cannot be closed', 'Partial repair with subscapularis and part of infraspinatus', 'AANA ch. 19.'],
        ['Degenerative tear over 2 cm, or high risk of re-tear, younger, forward lift over 130°', 'Graft patch', 'Not in infection, severe stiffness, weak deltoid, severe arthritis, or no stump.'],
        ['Older, lower demand, arthritis', 'Reverse total shoulder', 'Not if a repairable tear or a good stump is present.'],
        ['Upward head, worn acromion, tendon not mobile', 'Debridement', 'AANA ch. 6: repair is usually not possible.'],
        ['Hamada 2 or less with pseudoparesis that stays after an injection', 'SCR or spacer (lift weak), or LDTT or LTTT (outward turn lost), or partial repair', 'AGA review 2023: an expert proposal. Long-term data are missing for SCR and the spacer. See the Choosing part.'],
        ['Suprascapular nerve release', 'Not settled', 'Controversial (AANA ch. 18).']
      ], 'AANA The Shoulder ch. 6, 9, 18, 19; DeLee & Drez ch. 53.')
    ] },
{ id: 'aana-steps', title: 'The operation, step by step (AANA)', refs: ['aana-shoulder-book'], blocks: [
      p('Arthroscopic Extracellular Matrix Rotator Cuff Replacement/Augmentation. Steps from AANA Shoulder ch. 9 (Courtesy: AANA Advanced Arthroscopic Surgical Techniques, The Shoulder, Ryu and Angelo eds, SLACK 2015).'),
      p('Initial Arthroscopic Exam'),
      how([ 'A complete 15-point arthroscopic evaluation of the glenohumeral joint is performed, viewing from both the posterior and anterior portals.', 'Any intra-articular surgery that is needed is performed at this time, including labral debridement, subscapularis repair, and preparation of the articular side of the rotator cuff. The superior capsule is released from the glenoid to mobilize the retracted stump of the rotator cuff. The arm is adjusted to 15 degrees of abduction and the bursal space is entered. A lateral portal for viewing is established in addition to the standard anterior and posterior portals. To aid in visualization, bursal tissue is debrided and a subacromial decompression and distal clavicle resection is performed as needed. Arthroscopic Extracellular Matrix Rotator Cuff Replacement/Augmentation 99 A B' ]),
      p('Graft Preparation'),
      how([ 'The frayed edges of the rotator cuff tear are debrided and the tear size is measured in anteriorto-posterior and medial-to-lateral dimensions using a knotted suture (Figure 9-3) as a measuring device.', 'The knotted suture measuring device is created by tying a loop STIK on one end in a #1 suture and placing simple half-hitch knots in exact 1-cm increments. The allograft patch is hydrated if necessary and cut to size on the back operating room table after creating a measurement template (Figure 9-4A). It is important to intentionally oversize the graft by 3 mm on each side to allow for placement of the STIK sutures 3 mm away from the edge. A loop-STIK suture consists of a bulky interference knot (mulberry-type knot) tied on the end of a #2 suture after looping it over a 1-mm metal rod. A mark is placed using a surgical marking pencil at the midline on the lateral aspect of the graft and blue dots are placed to indicate the location of all perimeter STIKs. The authors recommend placing 3 to 5 STIK sutures circumferentially around' ]),
      p('Initial Cuff Repair'),
      how([ 'An arthroscopic rotator cuff repair is performed in standard fashion as the majority of tears can be completely repaired back to bone.', 'The authors prefer to use the Southern California Orthopedic Institute (SCOI) row technique: a single row of 2 or 3 medially based, triple-loaded suture anchors located just lateral to the articular margin. One suture from each anchor is not used to repair the cuff. Rather, these sutures are stored outside of the cannula for later lateral graft fixation. Five to 7 bone marrow vents are punched in the prepared lateral tuberosity bone to facilitate creation of the crimson duvet, the red velvety bone marrow clot that extends from the tuberosity over the cuff and allograft and supplies the fibrin matrix containing mesenchymal stem cells, platelets with growth factors, and a permanent neovascular blood supply.' ]),
      p('Suture Passage'),
      how([ 'An 8.5- to 10-mm cannula is utilized in the midlateral portal.', 'The graft is positioned on the lateral arm in the correct orientation (Figure 9-5). A suture hook is inserted through the posterior cannula and penetrates the most posterior and lateral cuff tissue, creating a small full-thickness “pinch.” A suture shuttle device is passed through the suture needle and retrieved out of the lateral cannula. The free end of the corresponding STIK suture is loaded in the shuttle and then carried through the cuff tendon and back out of the posterior cannula. This shuttling technique is repeated, progressing along the posterior cuff, then medially, and finally anteriorly, shuttling all of the STIK sutures. It is critical that the STIK sutures are not tangled during these steps. This is accomplished by keeping the path of each subsequent shuttle, grasper, and STIK suture anterior and parallel to the previously passed sutures as they are retrieved into the lateral cannula.' ]),
      p('Graft Insertion'),
      how([ 'The slack must first be pulled out of the STIK sutures, thus positioning the graft at the lateral cannula aperture.', 'The graft is then folded on and advanced down the cannula (Figure 9-6) using a Arthroscopic Extracellular Matrix Rotator Cuff Replacement/Augmentation 101' ]),
      p('Initial Arthroscopic Exam'),
      how([ 'The initial 15-point glenohumeral exam and bursal exam utilize the same techniques as the augmentation method described earlier.', 'The greater tuberosity and the frayed cuff edges are debrided.' ]),
      p('Placement of Anterior and Posterior Anchors'),
      how([ 'A triple-loaded suture anchor is inserted into the posterior aspect of the footprint just lateral to the articular margin.', 'The most posterior suture in the anchor is passed through the posterior cuff using standard shuttle technique and tied using a sliding, locking knot to establish a stable posterior edge of the tear for measurement purposes. A second anchor is then inserted into the anterior aspect of the footprint, again just lateral to the articular margin and slightly posterior to the biceps tendon or groove. The most anterior suture from this anchor is passed through the interval tissue and tied to establish the anterior edge of the tear.' ]),
      p('Graft Preparation'),
      how([ 'The dimensions of the tear, both anteroposterior and mediolateral, are measured using a knotted measuring suture as described previously (see Figure 9-3).', 'The graft is prepared on the back table in a similar fashion as the augmentation technique after a sample template is created (see' ]),
      p('Suture Passage'),
      how([ 'The arthroscope is maintained in an anterior viewing portal and an 8.5- to 10-mm lateral cannula is used for suture shuttling and graft passage.', 'The graft is positioned on the lateral arm in the correct orientation to aid in suture management (see Figure 9-5). The most posterior, medial limb from the posterior anchor is retrieved out of the midlateral cannula. A straight Keith needle is used to pass this suture through the posterolateral corner of the graft from its undersurface to the upper surface. A bulky STIK knot is tied so the knot rests on the upper surface of the graft. A crescent-shaped suture hook is inserted through the posterior cannula and used to penetrate the most posterior and lateral cuff tissue and exit under the edge of the cuff. A suture shuttle is retrieved out of the lateral cannula with a grasper. The free end of the corresponding posterior STIK suture is then loaded in the shuttle and carried through the cuff tendon and back out of the posterior cannula. The stitching and shuttling technique is repeated for all of the STIK sutures. The anterior stitches are passed with the suture hook in the anterior cannula. To keep the sutures from becoming tangled, the paths of each subsequent suture hook, shuttling suture, grasper, and STIK suture must all be kept anterior and parallel to the previously passed sutures. After all sutures are passed through the cuff, a small suprascapular notch portal is created and all of the sutures from the medial portion of the graft are retrieved out of this portal. Positioning the medial sutures in this portal facilitates the task of pulling the graft into the shoulder. The most anterior medial limb of the anterior anchor is retrieved out of the lateral operating cannula and is passed through the anterolateral corner of the graft using a straight Keith needle. A STIK knot is tied, which rests upon the upper side of the graft.' ]),
      p('Graft Seating'),
      how([ 'The slack is pulled out of all the free ends of the STIK sutures, docking the graft at the aperture of the lateral cannula.', 'The graft is rolled onto itself to aid in passage through the diaphragm of the cannula (see Figure 9-6) and the push-pull technique described earlier is used. The STIK suture ends stored in the supraclavicular notch portal are pulled first as leader sutures for graft passage. Once the graft passes through the cannula, each suture end is sequentially tightened to unfold the graft. Clamps are placed on the medial and lateral STIKs adjacent to the skin to hold the graft taut. The sutures are then retrieved and tied through any convenient cannula, but the authors often prefer to tie via the lateral cannula while viewing through the posterior or anterior cannula.' ]),
      p('Lateral Fixation'),
      how([ 'The final suture from the posterior anchor is then passed through the posterior portion of the lateral edge of the graft using a shuttle technique.', 'This process is repeated for the remaining suture in the anterior anchor. These sutures are stored outside of the posterior and anterior cannula, respectively, using plastic suture covers if desired. One or 2 additional double-loaded sutures anchors are placed just lateral to the graft. These anchors are positioned halfway anterior and posterior to the midline mark on the lateral edge of the graft. The 4 sutures from the anchors are then passed through the lateral edge of the graft from posterior to anterior using standard shuttle technique. Each suture pair is retrieved and stored outside of the posterior cannula. The lateral sutures are then tied via the lateral cannula from anterior to posterior using a sliding locking knot (see Figure 9-7).' ]),
      p('Chapter 18. Steps from AANA Shoulder ch. 18 (Courtesy: AANA Advanced Arthroscopic Surgical Techniques, The Shoulder, Ryu and Angelo eds, SLACK 2015).'),
      p('Step 1'),
      how([ 'The standard subacromial portals, including posterior, anterolateral, and lateral subacromial portals, are used for decompression at the transverse scapular ligament.', 'An additional portal for successful completion of the decompression is a portal made from outside-in, first with an 18-gauge spinal needle, 3 cm medial and slightly anterior to Neviaser’s portal. This portal is created and altered with visualization located anterior to the leading edge of the supraspinatus. The portal is approximately 6 to 8 cm medial to the anterolateral border of the acromion in between the clavicle and scapular spine (Figure 18-5).' ],[ 'The arthroscope is introduced into the subacromial space and a subacromial decompression is completed, if needed, and encouraged for the surgeon attempting this procedure for the first few' ]),
      p('Coracoclavicular Ligament'),
      how([ 'A spinal needle is placed in the center of the AC joint and a second spinal needle is placed in Neviaser’s portal to help guide the procedure (Figure 18-7).', 'Identify and follow the coracoacromial ligament to its medial side of the coracoid. Soft tissue is either ablated with a radiofrequency device or removed with a mechanical shaver while ensuring hemostasis and unrestricted visualization occurs throughout the procedure (Figure 18-8A). The anterior edge of the supraspinatus must always be maintained in view while proceeding medially in the subacromial space when attempting to release the transverse scapular ligament. Upon identification of the coracoid, the coracoclavicular ligaments are identified first, the trapezoid laterally, and subsequently the more medial conoid ligament (Figure 18-8B). The conoid is always more posterior in position and there Arthroscopic Suprascapular Nerve Release: The Transverse Scapular Ligament 225' ]),
      p('Final Steps'),
      how([ 'An additional portal is created with the 18-gauge spinal needle that was placed approximately 3 cm medial to Neviaser’s portal (Figure 18-10).', 'The skin incision is made large enough to introduce the blunt obturator from the arthroscope that will aid in gently pushing away tissue' ]),
      p('Release of the Spinoglenoid Ligament'),
      how([ 'While the lateral decubitus position may be used, the authors have found the beach chair position easier when performing a suprascapular nerve decompression at the spinoglenoid ligament.11,12 The patient is placed in a beach chair position with arm placed at its side for arthroscopic release of the spinoglenoid ligament.', 'The patient should be prepped and draped from the midsternum to the midposterior spine with the neck and scapular areas included. The anesthesiologist should maintain a systolic blood pressure slightly below 100 mm Hg. To avoid unnecessary swelling and to increase visibility, the pump pressure is kept low at 45 mm Hg maximum.' ],[ 'Step-by-Step Description: Arthroscopic Release of the Spinoglenoid Ligament' ],[ 'Arthroscopic release of the suprascapular nerve at the spinoglenoid notch should be approached from the posterior shoulder.', 'The authors utilize a posteromedial and posterolateral portal in the infraspinatus fossa. A subacromial approach can also be used as previously described by others, but the authors have found the following described technique quite simple.13 Step 1' ],[ 'The portals selected include 2 portals: 1) the viewing portal, which is placed 8 cm medial to the posterolateral corner of the acromion, just inferior to the scapula spine, and 2) the working portal, which is placed 4 cm medial to the posterolateral corner of the acromion, just inferior to the scapula spine.', 'Measurements are adjusted by 1 mm for the size of the patient, large or small.' ],[ 'The blunt trocar is introduced into the viewing portal and is directed toward the infraspinatus fossa inferior to the spine and gently moved anatomically posterior until it makes contact with the infraspinatus fossa and bone.', 'The infraspinatus fibers must be swept away, and the trocar is directed medially, passing over the suprascapular nerve and falling into the spinoglenoid notch. Riding the fossa always keeping bone in sight is an easy way to land in the spinoglenoid notch. The key step that allows for visualization is to ensure that the trocar sweeps tissue under the roof of the infraspinatus spine, feeling the curvature of the infraspinatus fossa.' ],[ 'The arthroscope replaces the trocar and the spinoglenoid ligament is visualized.' ]),
      p('Step 2: Triangulation for Working Portal'),
      how([ 'An 18-gauge spinal needle is placed to triangulate with the arthroscope.', 'The trocar is now introduced into the working portal and the soft tissue is teased away laterally, as the course of the nerve can always be located at the medial aspect of the spinoglenoid notch. A radiofrequency wand or a small radius, nonaggressive shaver with the suction turned off can be utilized at this point to clear the tissue superior and, more specifically, the spinoglenoid ligament (Figure 18-14). This ligament resembles ligamentum mucosa seen in the knee. Resection is similar to resection in the knee as a ligamentum mucosa may be excised leaving the anterior cruciate ligament alone. The spinoglenoid ligament laterally resected will leave the nerve seen heading medially untouched. The ligament can be followed to the glenohumeral joint at its insertion to understand and visualize safely the complete resection of the ligament. By staying on the spine of the scapula during resection, bleeding will be minimized. Arthroscopic Suprascapular Nerve Release: The Transverse Scapular Ligament 229' ]),
      p('Step 3'),
      how([ 'The spinoglenoid notch should now be evaluated for any variations in anatomy such as the presence of a ganglion cyst or a bifid nerve that may be compressing the suprascapular nerve (Figure 18-15).', 'The portals are closed by surgeon preference.' ]),
      p('Chapter 18. Steps from AANA Shoulder ch. 18 (Courtesy: AANA Advanced Arthroscopic Surgical Techniques, The Shoulder, Ryu and Angelo eds, SLACK 2015).'),
      p('Release of the Spinoglenoid Ligament'),
      how([ 'Arthroscopic release of the suprascapular nerve at the spinoglenoid notch should be approached from the posterior shoulder.', 'The authors utilize a posteromedial and posterolateral portal in the infraspinatus fossa. A subacromial approach can also be used as previously described by others, but the authors have found the following described technique quite simple.13 Step 1' ],[ 'The portals selected include 2 portals: 1) the viewing portal, which is placed 8 cm medial to the posterolateral corner of the acromion, just inferior to the scapula spine, and 2) the working portal, which is placed 4 cm medial to the posterolateral corner of the acromion, just inferior to the scapula spine.', 'Measurements are adjusted by 1 mm for the size of the patient, large or small.' ],[ 'The blunt trocar is introduced into the viewing portal and is directed toward the infraspinatus fossa inferior to the spine and gently moved anatomically posterior until it makes contact with the infraspinatus fossa and bone.', 'The infraspinatus fibers must be swept away, and the trocar is directed medially, passing over the suprascapular nerve and falling into the spinoglenoid notch. Riding the fossa always keeping bone in sight is an easy way to land in the spinoglenoid notch. The key step that allows for visualization is to ensure that the trocar sweeps tissue under the roof of the infraspinatus spine, feeling the curvature of the infraspinatus fossa.' ],[ 'The arthroscope replaces the trocar and the spinoglenoid ligament is visualized.' ]),
      p('Step 2: Triangulation for Working Portal'),
      how([ 'An 18-gauge spinal needle is placed to triangulate with the arthroscope.', 'The trocar is now introduced into the working portal and the soft tissue is teased away laterally, as the course of the nerve can always be located at the medial aspect of the spinoglenoid notch. A radiofrequency wand or a small radius, nonaggressive shaver with the suction turned off can be utilized at this point to clear the tissue superior and, more specifically, the spinoglenoid ligament (Figure 18-14). This ligament resembles ligamentum mucosa seen in the knee. Resection is similar to resection in the knee as a ligamentum mucosa may be excised leaving the anterior cruciate ligament alone. The spinoglenoid ligament laterally resected will leave the nerve seen heading medially untouched. The ligament can be followed to the glenohumeral joint at its insertion to understand and visualize safely the complete resection of the ligament. By staying on the spine of the scapula during resection, bleeding will be minimized. Arthroscopic Suprascapular Nerve Release: The Transverse Scapular Ligament 229' ]),
      p('Step 3'),
      how([ 'The spinoglenoid notch should now be evaluated for any variations in anatomy such as the presence of a ganglion cyst or a bifid nerve that may be compressing the suprascapular nerve (Figure 18-15).', 'The portals are closed by surgeon preference.' ])
    ] }
  ]
});

/* ------------------------------------------------------------------ S21 */
export const scopySubscapularis = pack({
  id: 'scopy-subscapularis-guide', title: 'Subscapularis Tears: Find, Classify and Repair', place: 'scopyShoulderCuff', updated: '2026-12-23',
  summary: 'The anterior part of the cuff. How to suspect a tear, see it on the monitor, and repair it from the lower edge up',
  aliases: ['subscapularis tear', 'subscapularis repair', 'lesser tuberosity', 'comma sign', 'lift off test', 'belly press test', 'bear hug test', 'anterosuperior cuff tear', 'biceps pulley', 'hidden lesion', 'roller wringer', 'coracoid impingement', 'LaFosse classification', 'Pfirrmann subscapularis', 'extra-articular subscapularis repair'],
  badges: ['DeLee & Drez ch. 53', 'AANA Shoulder ch. 19'],
  basis: 'DeLee & Drez ch. 53 (Abrams, Song): Subscapularis Injury · AANA The Shoulder ch. 19 (Ryu, Provencher): Arthroscopic Subscapularis Repair, the Extra-Articular Technique',
  tagline: 'The subscapularis is the front of the cuff, and it is often missed. Think of it when the biceps is unstable. Look for the comma sign, repair from the lower edge up, and deal with the biceps in the same operation.',
  stats: [
    ['27%', 'Of shoulders operated by scope had a subscapularis tear', 'info', 'DeLee ch. 53: 27% of 165 (Bennett) and 27.4% of 435 (Arai).'],
    ['36%', 'MRI sensitivity for a subscapularis tear in one study (specificity 100%)', 'warn', 'DeLee ch. 53 (Adams): MRI saw 16 of 44 tears at arthroscopy.'],
    ['~50%', 'Of the cuff force comes from the subscapularis alone', 'op', 'DeLee ch. 53.']
  ],
  look: [
    ['Front shoulder pain, weak internal rotation, positive belly press, lift-off or bear hug', 'DeLee ch. 53 and AANA ch. 19.'],
    ['Biceps out of the groove or frayed at the monitor', 'DeLee ch. 53: biceps instability went with a subscapularis tear in all the cases of one series.']
  ],
  act: [
    ['Look at the axial MRI slices with care. A tear can be easily missed', 'AANA ch. 19.'],
    ['Repair a full-thickness tear, inferior to superior, and deal with the biceps', 'AANA ch. 19 and DeLee ch. 53.'],
    ['Repair the subscapularis first in a multi-tendon tear', 'DeLee ch. 53: it eases the rest of the repair.']
  ],
  flags: [
    ['Comma sign tissue retracted medially', 'DeLee ch. 53 and AANA ch. 19: it marks the top edge of the torn subscapularis.'],
    ['Axillary nerve at the lower border', 'DeLee ch. 53: use blunt dissection. Motorised instruments and suction can injure it.'],
    ['Coracohumeral distance under 6–7 mm', 'AANA ch. 19 and DeLee ch. 53: the coracoid pinches the tendon.']
  ],
  numbers: ['Subscapularis = about 50% of cuff force.', 'One triple-loaded anchor per cm of tear. Usually two.', 'Axillary nerve 32.8 ± 6.0 mm from the lower border (cadaver study, DeLee).'],
  key: [
    ['Test with three tests: lift-off, belly press, bear hug.', 'DeLee ch. 53.'],
    ['Start at the lower edge of the tear and work up. The top edge is the strong tendon.', 'DeLee ch. 53 and AANA ch. 19.'],
    ['The comma sign tells you where the top edge is.', 'AANA ch. 19.']
  ],
  glance: [
    sequence('Repairing a subscapularis tear', 'Look at the biceps and the anterior edge from behind', 'Deal with the biceps: tenodesis or tenotomy', 'Find the edge with the comma sign, release the tendon', 'Prepare the lesser tuberosity', 'Anchors, then stitches from the lower edge up'),
    cards('Three tests', ['Hand', 'Lift-off', 'Hand behind the back. Cannot lift it away', 'info'], ['Hand', 'Belly press', 'Elbow falls back, wrist bends', 'info'], ['Hand', 'Bear hug', 'Cannot hold the hand on the other shoulder', 'info']),
    dodont(['Protect the axillary nerve with blunt dissection', 'Treat the biceps at the same time', 'Repair the subscapularis before the supraspinatus'], ['Rely on the MRI report alone to rule out a tear', 'Include the conjoint tendon in the repair', 'Use motorised instruments on the lower border'])
  ],
  mistakes: [
    ['Trusting a normal MRI report to rule out a tear', 'In one study MRI found only 16 of 44 tears seen at arthroscopy. A tear seen on MRI was always real.', 'Look at the axial slices yourself, examine the shoulder, and check the anterior edge and biceps at the scope (DeLee ch. 53 and AANA ch. 19).'],
    ['Leaving an unstable biceps behind', 'The biceps can pull on the repair and cause pain or fail it.', 'Do a tenodesis or tenotomy at the first operation (DeLee ch. 53 and AANA ch. 19).'],
    ['Cutting near the lower border with motorised tools', 'The axillary nerve is there. The musculocutaneous nerve is near the coracoid.', 'Use blunt dissection and go slowly from below upward (DeLee ch. 53).']
  ],
  from: 'Abrams JS, Song FS, DeLee & Drez ch. 53; Ryu RK, Provencher MT, AANA The Shoulder ch. 19.',
  refs: ['delee-4e-ch53', 'aana-shoulder-ch19'],
  verify: [
    'The two chapters differ in technique. DeLee ch. 53 uses a joint view and a bursal view, anchors from the lower edge up with simple and mattress stitches. AANA ch. 19 uses an extra-articular view, a 70° scope, retrograde stitches and a double row with knotless lateral anchors. We show both.',
    'After surgery the books differ. DeLee ch. 53 lets the patient do passive outward turning to 20° from about 1 week. AANA ch. 19 avoids outward turning beyond neutral for 6 weeks. We show both in a table.',
    'MRI sensitivity of 36% (40% without contrast, 36% with arthrography) comes from small studies quoted in DeLee ch. 53. We did not open the original papers.',
    'AANA ch. 19 says a coracohumeral distance under 7 mm needs decompression until 11–12 mm. DeLee ch. 53 gives under 6 mm as the roller-wringer risk. Both are shown.',
    'Both chapters name classifications (Pfirrmann, LaFosse). We copy the definitions from DeLee ch. 53 only.'
  ],
  parts: [
    { id: 'know', title: 'Why it matters', blocks: [
      quickFig('scopy-sh-dl53_8', 'Medial retraction of a torn subscapularis with detachment of the medial biceps pulley, the comma sign. The arrow points to the comma tissue where it joins the upper border of the subscapularis.', D53('53-8', '608')),
      facts(
        ['The subscapularis is the largest and strongest cuff muscle. Alone it gives about half of the cuff force.', 'DeLee ch. 53.'],
        ['It turns the arm inward and works with the back cuff as a force couple. It also stops the head from slipping forward.', 'DeLee ch. 53.'],
        ['The top edge of the tendon is the strongest and widest part of the footprint. Tears start there.', 'DeLee ch. 53.'],
        ['The top edge also holds the biceps pulley. When it tears, the biceps can slip inward.', 'DeLee ch. 53.'],
        ['About 27% of shoulders operated by scope had a subscapularis tear. It was part of 35% of all cuff pathology in one series.', 'DeLee ch. 53 (Bennett; Arai).']
      ),
      table('Who gets which injury (DeLee ch. 53)', ['Age group', 'Typical injury'], [
        ['Teenage athlete', 'Break of the growth plate of the lesser tuberosity, or the tendon pulled off'],
        ['Middle-aged athlete', 'A sudden tear alone, or a front and top cuff tear, from a part tear with an unstable biceps to a large tear with stiffness'],
        ['Older person', 'A massive tear, often a chronic tear that suddenly got bigger. The head can slip forward']
      ], 'Source: DeLee & Drez ch. 53 (Abrams, Song).'),
      facts(
        ['Sudden injuries happen with the arm pushed back and turned outward (hyperextension and external rotation).', 'DeLee ch. 53.'],
        ['Slow tears have been linked to the coracoid pinching the tendon when the gap is under 6 mm (the roller-wringer effect).', 'DeLee ch. 53 and AANA ch. 19.']
      ),
      fig('scopy-sh-dl53_1', 'Bursal view of a retracted subscapularis tear with the lesser tuberosity. A traction stitch has been placed in the subscapularis.', D53('53-1', '603')),
      fig('scopy-sh-dl53_2', 'An anterosuperior tear that includes the subscapularis and supraspinatus tendons.', D53('53-2', '603')),
      fig('scopy-sh-dl53_3', 'MRI of an unstable shoulder with the head slipping forward because of a massive cuff tear. The head can press on the front of the coracoid (arrow).', D53('53-3', '603'))
    ] },
    { id: 'find', title: 'Examine and image', blocks: [
      table('Three tests (DeLee ch. 53 and AANA ch. 19)', ['Test', 'How', 'Positive when', 'Notes'], [
        ['Lift-off', 'Hand behind the back, palm out, resting on the lower back', 'Cannot lift or hold the hand away from the back', 'Needs little pain and enough inward turning. May test the lower part'],
        ['Belly press', 'Palms on the belly, wrists straight, elbows forward', 'The wrist bends and the elbow falls back', 'Easier when the shoulder is stiff or sore. May test the upper part'],
        ['Bear hug', 'Palm of the tested side on the other shoulder, fingers straight. The examiner pulls the hand away', 'Cannot hold the hand on the shoulder', 'Tests the upper part']
      ], 'Source: DeLee & Drez ch. 53 (Abrams, Song); AANA The Shoulder ch. 19 (Ryu, Provencher). The books disagree on which part of the muscle each test checks. Pain and weakness fit a tear.'),
      facts(
        ['A person with a long-standing tear uses other inward turners (the latissimus, pectoralis major and teres major), which hides the weakness.', 'DeLee ch. 53.'],
        ['The arm can turn outward more than the other side with a massive retracted tear.', 'AANA ch. 19.'],
        ['X-rays: AP in outward turn, outlet and axillary. They may show the head forward or a small gap under the coracoid. Their value is limited.', 'DeLee ch. 53 and AANA ch. 19.'],
        ['MRI is the main test. Look at the axial slices with care, because the tear is easy to miss.', 'AANA ch. 19.'],
        ['Ultrasound in expert hands is helpful. In a small study of 17 tears, 14 (82%) were found.', 'DeLee ch. 53 (Farin and Jaroma).']
      ),
      table('How well MRI finds the tear (quoted in DeLee ch. 53)', ['Study', 'Result'], [
        ['Adams: 120 repairs', 'All 16 tears seen on MRI were real (specificity 100%). Only 16 of 44 tears at arthroscopy were seen (sensitivity 36%)'],
        ['Foad and Wijdicks', 'The scope found 40 tears and MRI 15. Sensitivity 40% without contrast and 36% with arthrography']
      ], 'Source: DeLee & Drez ch. 53 (quoting Adams et al. and Foad and Wijdicks). We did not open the original papers.'),
      fig('scopy-sh-dl53_5', 'MRI of a subscapularis insertion tear with the long head of the biceps dislocated medially out of its groove (arrow).', D53('53-5', '605')),
      link('/topic/scopy-instability-exam-guide', 'Instability examination', 'Front shoulder tests'),
      link('/topic/scopy-cuff-mri-guide', 'Rotator cuff on MRI', 'Fat, wasting and retraction')
    ] },
    { id: 'classify', title: 'Classification and options', blocks: [
      table('Two classifications named in DeLee ch. 53', ['Name', 'Grades'], [
        ['Pfirrmann (MR arthrogram)', 'I: under 25% of the top-to-bottom length. II: over 25%. III: full-thickness'],
        ['LaFosse (surgery and CT)', 'I: part tear of the top third. II: complete tear of the top third. III: complete tear of the top two thirds. IV: complete tear with a centred head and fat stage 3 or less. V: complete tear with an off-centre head, coracoid pinching and fat above stage 3']
      ], 'Source: DeLee & Drez ch. 53 (Pfirrmann et al.; LaFosse et al.).'),
      facts(
        ['A full-thickness tear should be repaired to restore the balance of the cuff.', 'AANA ch. 19: there is little doubt about this.'],
        ['A part tear is debated.', 'AANA ch. 19.'],
        ['Heavy fat and wasting are linked with failure. Some authors still repair for the tenodesis effect.', 'AANA ch. 19 (controversial).'],
        ['Fraying at the top edge may be harmless or may hide a tear and biceps instability.', 'AANA ch. 19 (controversial).'],
        ['Late tears with retraction and muscle change do poorly. A graft or a pectoralis major transfer may be needed when repair is not possible.', 'DeLee ch. 53.']
      ),
      remember(['Comma', 'The comma is the top edge. Find the comma, find the tendon.'], ['Low to high', 'Stitch from the lower edge to the top.'], ['Biceps too', 'Unstable biceps means do a tenodesis or tenotomy now.'])
    ] },
    { id: 'repair', title: 'Repair on the monitor', blocks: [
      fig('scopy-sh-aa19_4', 'Right shoulder from the back portal: the frayed biceps (BT) lies inside the joint behind the torn upper third of the subscapularis (arrows). G: glenoid. HH: humeral head.', A19('19-4', '238')),
      fig('scopy-sh-aa19_5', 'Right shoulder from the back portal: the upper border of the subscapularis (arrows) is found by the comma sign (C), made of the superior glenohumeral ligament and the coracohumeral ligament. HH: humeral head. SSc: subscapularis.', A19('19-5', '238')),
      fig('scopy-sh-dl53_7', 'A subluxed biceps tendon with a subscapularis tear.', D53('53-7', '608')),
      how(
        ['Position', 'Lateral decubitus, tilted back a little. The authors of AANA ch. 19 use 20–30° abduction, slight inward turn and 10–15° flexion with 10 lb suspension.', 'AANA ch. 19. DeLee ch. 53 uses about 30° abduction and 20° flexion.'],
        ['Look at the joint', 'See the biceps and its entrance, the pulleys and the top outer part of the subscapularis. Turn the arm inward and push the head back to show a small defect.', 'DeLee ch. 53: the bursal side can be misleading, because those fibres are not torn (a “hidden lesion”).'],
        ['Deal with the biceps', 'If the biceps is dislocated or badly frayed, do a tenodesis (preferred in most cases in AANA ch. 19) or a tenotomy. Tenodesis low in the groove opens a clear view of the footprint.', 'AANA ch. 19 and DeLee ch. 53.'],
        ['Find the edge', 'Use a 70° scope. The edge looks rolled up and thick. In a chronic retracted tear use the comma sign. The comma tissue can be used in the repair, or cut if the tendon will not move.', 'AANA ch. 19 and DeLee ch. 53.'],
        ['Check for coracoid pinch', 'Under 7 mm of room needs a decompression. Cut the back and outer coracoid until there is 11–12 mm.', 'AANA ch. 19. DeLee gives under 6 mm as the roller-wringer risk.'],
        ['Release the tendon', 'Put a traction stitch in the free edge. Free it with an elevator: joint side first, then the top under the coracoid arch, then the front. Go slowly near the axillary nerve at the lower medial border. DeLee: free it on three sides.', 'AANA ch. 19 and DeLee ch. 53.']
      ),
      fig('scopy-sh-dl53_9', 'Articular view of a traction stitch that helps to reduce a retracted subscapularis tear.', D53('53-9', '609')),
      fig('scopy-sh-aa19_9', 'Right shoulder from the anterolateral portal: a switching stick through the anterosuperior portal retracts the deltoid (D) to make more room. LT: lesser tuberosity. SSc: front border of the subscapularis.', A19('19-9', '241')),
      how(
        ['Prepare the footprint', 'Take it to bleeding bone with a shaver and curette. A push backward on the upper arm opens the space. For a massive retracted tear, moving the footprint 5–6 mm inward can prevent too much tension.', 'AANA ch. 19.'],
        ['Anchors', 'One triple-loaded anchor for each cm of tear. Two are enough in most. Tip the inserter handle down and turn the arm outward so the anchor does not go through the joint surface. DeLee: lower anchor on the inner footprint, upper anchor on the top medial edge of the lesser tuberosity.', 'AANA ch. 19 and DeLee ch. 53.'],
        ['Stitches from low to high', 'Start at the lower edge. A suture hook through the front inner portal, 5–6 mm from the edge, with a shuttle to bring the stitch out. Then the upper border: a mattress stitch, with the other limb through the tissue inside the pulley (comma).', 'AANA ch. 19 and DeLee ch. 53.'],
        ['Finish', 'Vertical mattress stitches from each anchor. DeLee: leave the mattress stitches tied and uncut and add a knotless lateral anchor after the supraspinatus is repaired. AANA: knotless lateral anchors for a double row.', 'AANA ch. 19 and DeLee ch. 53.']
      ),
      fig('scopy-sh-dl53_10', 'A suture anchor placed in the top edge of the lesser tuberosity.', D53('53-10', '609')),
      fig('scopy-sh-aa19_11', 'A The suture hook is passed through the front inner portal, medial to the coracoid. B From the anterolateral portal the hook passes through the edge of the torn subscapularis, and a shuttle suture is used to bring a stitch through the tendon.', A19('19-11', '242')),
      fig('scopy-sh-dl53_11', 'Stitches passed through the upper border of the subscapularis, a mix of mattress and simple stitches.', D53('53-11', '609')),
      fig('scopy-sh-dl53_12', 'Posterior view through an interval window: the torn subscapularis tendon reduced on the joint and bursal sides.', D53('53-12', '609')),
      fig('scopy-sh-aa19_12', 'Right shoulder from the anterolateral portal: a transosseous stitch pattern with two knotless lateral anchors gives full cover and compression of the lesser tuberosity footprint. LT: lesser tuberosity. SSc: subscapularis.', A19('19-12', '242')),
      fig('scopy-sh-dl53_6', 'Drawing of a subscapularis repair from the bursal view. A Portals and preparing the lesser tuberosity. B Anchor placement. C Sutures retrieved through the tendon. D A mattress stitch (yellow) and a simple stitch (blue). E The finished repair with lower and upper anchors.', D53('53-6', '607')),
      fig('scopy-sh-aa19_10', 'Axial MRI after repair of a chronic retracted subscapularis tear with the footprint moved inward. LT: lesser tuberosity.', A19('19-10', '241')),
      warn('Keep the conjoint tendon out of the repair, and avoid cutting the deltoid fascia in the front. Swelling will cloud the view (AANA ch. 19).'),
      pearl('Order of repair when a multi-tendon tear includes the subscapularis and biceps: biceps first, then subscapularis, then supraspinatus and infraspinatus, then acromioplasty, then the clavicle (AANA ch. 19). It helps because fluid swells the space as the case goes on.')
    ] },
    { id: 'after', title: 'After surgery, risks and results', blocks: [
      table('Rehab in the two chapters (they differ)', ['Time', 'DeLee ch. 53', 'AANA ch. 19'], [
        ['First weeks', 'Sling with a small pillow. Elbow, wrist and hand motion. After 1 week passive outward turning to 20°, 2–3 times a day, for 4 more weeks. Avoid forward lift and inward turn behind the back', 'No outward turning beyond neutral for 6 weeks. Passive forward lifting (dangling) at 1–2 weeks. Passive outward turning at 2–3 weeks'],
        ['About week 5–6', 'Sling off after week 5. Table slides, passive flexion lying, scapular exercises. Outward turning stretch to 30°', 'Active forward lift and outward turn up 10–15° a week until function returns'],
        ['Inward turn', 'Stretches usually at 8–9 weeks', 'Delay until 6–8 weeks'],
        ['Strength', 'Resistance exercises at 10–12 weeks', 'Not before 3 months. Full return no sooner than 6 months']
      ], 'Source: DeLee & Drez ch. 53 (Abrams, Song); AANA The Shoulder ch. 19 (Ryu, Provencher).'),
      facts(
        ['Axillary nerve: along the lower border. Use blunt dissection. Motorised tools and suction can injure it.', 'DeLee ch. 53.'],
        ['Musculocutaneous nerve: about 2 cm below the coracoid, though it varies. Do not use cautery near it.', 'DeLee ch. 53.'],
        ['Stiffness is less common after scope repair than after open repair. Medial anchors and using the whole tendon length help.', 'DeLee ch. 53.'],
        ['Old women with weak bone may have anchors pull out. Keep the arm immobilised in inward turn and delay rehab.', 'DeLee ch. 53.'],
        ['Risk factors for a re-tear: multiple tendons, fat and wasting, a poor compliance with the sling, and low vitamin D.', 'DeLee ch. 53.'],
        ['Fluid swelling can limit the view after about 90 minutes. Tell the anaesthetist, because fluid may track to the neck.', 'DeLee ch. 53.']
      ),
      table('What results look like (as reported in DeLee ch. 53)', ['Study', 'Result'], [
        ['Gerber, open repair', 'Good or excellent in 13 of 16. Two thirds lost a positive lift-off sign'],
        ['Deutsch, younger patients', '10 of 14 had good pain relief and strength. 12 returned to sport and work'],
        ['Edwards, 84 patients aged 23–77', 'Biceps tenodesis or tenotomy reduced pain. Delay and heavy fat gave worse results']
      ], 'Source: DeLee & Drez ch. 53. These are open repair series quoted by the chapter.'),
      pearl('Delay makes it worse. Early diagnosis and repair give better pain, strength and function (DeLee ch. 53).'),
      link('/topic/scopy-cuff-irreparable-guide', 'Massive and irreparable tears', 'When the subscapularis cannot be fully repaired')
    ] },
{ id: 'aana-steps', title: 'The operation, step by step (AANA)', refs: ['aana-shoulder-book'], blocks: [
      p('Arthroscopic Subscapularis Repair: The Extra-Articular Technique. Steps from AANA Shoulder ch. 19 (Courtesy: AANA Advanced Arthroscopic Surgical Techniques, The Shoulder, Ryu and Angelo eds, SLACK 2015).'),
      how([ 'The authors’ preferred position is the lateral decubitus with 2 posterior kidney rests and one anteriorly.', 'The patient is tilted posteriorly 10 to 15 degrees to align the glenoid with the floor. During the case, the table is tilted back another 15 to 20 degrees to make the anterior shoulder more accessible from a posterior position. The arm is positioned in 20 to 30 degrees of abduction, slight internal rotation, and 10 to 15 degrees of forward flexion with 10 lbs of balanced suspension.' ]),
      p('Step 1'),
      how([ 'The landmarks and portals are drawn first with a skin scribe followed by local anesthetic injections into the portal sites (Figure 19-3).', 'Several portals must be established: the standard posterior viewing portal (PP); an anterolateral viewing and working portal (ALP); a biceps portal (BP) for direct instrumentation of the biceps and lesser tuberosity; an anteroinferior portal (AIP) for access to the glenohumeral joint as well as the subscapularis and biceps; an anterosuperior portal (ASP; anterolateral corner of the acromion), which can be used to grasp and manipulate the subscapularis and biceps as well as serve as a portal for a switching stick functioning as a retractor; and an anteromedial portal (AMP), through which a suture hook is utilized to retrograde sutures through the torn edge of the subscapularis. It is noteworthy that the suture hook is used in the subdeltoid plane and travels medial to lateral underneath the coracoid arch.' ],[ 'A standard PP (2 to 3 cm inferior and 1 cm medial to the posterolateral corner of the acromion) is used to evaluate the glenohumeral articulation and the subacromial space.', 'Intra-articular structures are assessed for their integrity. The subscapularis attachment to the lesser tuberosity can be' ]),
      p('Step 2'),
      how([ 'If the biceps is dislocated medially or substantially frayed, a tenotomy or tenodesis can be performed.', 'The authors’ preference in the majority of cases is to proceed with a tenodesis. Spinal needles are placed percutaneously while viewing intra-articularly, straddling the biceps at the A B' ]),
      p('Step 3'),
      how([ 'Using the 70-degree arthroscope at this time promotes a direct view of the leading edge of the subscapularis and footprint (Figure 19-7).', 'Its “rolled” up, thicker appearance is easily identified as it blends with the overlying rotator interval structure (Figure 19-8). Grasping instruments, placed through the BP, can facilitate manipulation of the soft tissues as well as tying sutures. The space between the coracoid process and the anterior border of the subscapularis should be evaluated for subcoracoid impingement anatomy. Less than 7 mm of clearance requires a decompression during which the posterolateral aspect of the coracoid is resected until 11 to 12 mm of clearance is achieved.' ]),
      p('Step 4'),
      how([ 'A traction stitch consisting of #1 PDS can be placed through the lateral free edge of the subscapularis tear so that the cuff can be placed on tension and mobilization enhanced.', 'This suture can be brought outside of the working cannula and clamped at the skin level, freeing up an extra A B' ]),
      p('Step 5'),
      how([ 'With the 70-degree arthroscope in the ALP, the lesser tuberosity footprint is prepared to bleeding bone with a shaver and curette.', 'If the lesser tuberosity is difficult to visualize, a posteriorly directed force on the proximal humerus can “open” up the subdeltoid space. In difficult exposure cases due to soft tissue swelling, a switching stick can be placed through the ASP and used to retract the deltoid muscle anteriorly to improve visualization (Figure 19-9). One triple-loaded anchor is placed for every 1 cm of the tear, and in most cases, 2 suture anchors are sufficient. For massive, retracted tears, medializing the footprint 5 to 6 mm 22 can help prevent overtensioning of the final construct without jeopardizing the healing process (Figure 19-10).' ]),
      p('Step 6'),
      how([ 'Once the anchors have been inserted, suturing is initiated at the inferior aspect of the torn tendon, working inferior to superior.', 'Through the BP, a grasper is used to reduce the subscapularis to the footprint. One must ascertain that the superior border of the subscapularis is reduced to the superior-most portion of the lesser tuberosity footprint.23 A crescent suture hook is introduced through the AMP perpendicular to the superior surface of the tendon, 5 to 6 mm medial to the leading edge (Figure 19-11). An absorbable #1 PDS suture is passed through the cuff as a suture shuttle for retrograde suture passage. The suture shuttle is grasped through the BP, loaded with a suture tail, and retrograded, exiting the AMP percutaneously.' ]),
      p('Step 7'),
      how([ 'Vertical mattress sutures from the first anchor are placed and tied followed by insertion of the second anchor and creation of additional vertical mattress sutures with the same retrograde shuttling technique.' ]),
      p('A B'),
      how([ 'If adequate tissue is available, the repair is completed with the insertion of knotless lateral row anchors bordering on the bicipital groove laterally (Figure 19-12).', 'Two knotless anchors usually suffice in creating a transosseous repair with optimum coverage of the footprint.' ])
    ] }
  ]
});
