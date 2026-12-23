import { cards, dodont, facts, fig, how, link, pack, pearl, quickFig, remember, sequence, table, warn } from './kit';
import { AANA_SHOULDER_FIG as AA } from '../courtesy';

const DEL = (ch: number, authors: string, f: string, pg: string) => `Courtesy: DeLee JC, Drez D Jr, Miller MD (eds). DeLee & Drez’s Orthopaedic Sports Medicine, 4th ed (Elsevier, 2015), chapter ${ch} (${authors}), Fig. ${f}, p. ${pg}.`;
const D50 = (f: string, pg: string) => DEL(50, 'Economopoulos K, Brockmeier SF', f, pg);
const A5 = (f: string, pg: string) => AA(5, 'Burks RT, Robins RJ', f, pg);
const A12 = (f: string, pg: string) => AA(12, 'Burkhart SS, Denard PJ', f, pg);

/* ------------------------------------------------------------------ S17 */
export const scopyCuffDecide = pack({
  id: 'scopy-cuff-decide-guide', title: 'Rotator Cuff Tears: Decide, and Partial Tears', place: 'scopyShoulderCuff', updated: '2026-12-23',
  summary: 'Who needs cuff surgery and who does not, the tear patterns, which tears can be repaired, and how to treat partial tears that you find on the monitor',
  aliases: ['rotator cuff tear', 'cuff repair indications', 'partial thickness cuff tear', 'transtendon repair', 'articular sided partial tear', 'bursal sided partial tear', 'crescent tear', 'L shaped tear', 'U shaped tear', 'cuff tear pattern', 'Neer stages', 'impingement stages', 'when to repair cuff'],
  badges: ['AANA Shoulder ch. 5, 12', 'DeLee & Drez ch. 50, 52'],
  basis: 'AANA The Shoulder ch. 5 (Burks, Robins) and ch. 12 (Burkhart, Denard) · DeLee & Drez ch. 50 (Economopoulos, Brockmeier) and ch. 52 (Rudolph et al.)',
  tagline: 'Most cuff problems are treated without surgery. Repair a tear that hurts, that can be pulled back to bone without strain, and in a patient who can heal it.',
  stats: [
    ['6 mm', 'A partial articular-sided tear thicker than 6 mm of the footprint is repaired', 'op', 'DeLee ch. 50: the authors’ rule for partial tears.'],
    ['3–4 mm', 'The tendon edge must reach to within this distance of the edge of the greater tuberosity', 'info', 'AANA ch. 12: the authors’ test of mobility for a double-row repair.'],
    ['2 months', 'An acute tear in a patient over 40: repair early, within about 2 months', 'warn', 'DeLee ch. 52: to limit long-term effects of the injury.']
  ],
  look: [
    ['Tear pattern from the bursal side: crescent, L, U, reverse L, delaminated', 'AANA ch. 5 and 12: the pattern decides the repair.'],
    ['Is the tendon a partial tear or truly full thickness?', 'DeLee ch. 50 and 45: a marker suture shows it.']
  ],
  act: [
    ['Try treatment without surgery first, unless the tear is acute and traumatic', 'DeLee ch. 52: the great majority of athletes are treated without surgery.'],
    ['Check that the torn tendon can reach the bone without strain', 'AANA ch. 5 and 12: overtension fails early.'],
    ['Repair partial tears over 6 mm. Complete a partial tear if the bursal side is poor.', 'DeLee ch. 50.']
  ],
  flags: [
    ['Heavy fat in the cuff muscle', 'AANA ch. 5 lists fat above Goutallier stage II as a controversial indication.'],
    ['Age over 65, smoking, diabetes, renal or immune disease', 'AANA ch. 5: controversial indications. They do not forbid surgery.'],
    ['A cuff tear found by chance in a young person with no symptoms', 'AANA ch. 5: controversial. Not a reason by itself.']
  ],
  numbers: ['Re-tear after repair: 12% to 94%, by tissue, age and chronicity (AANA ch. 5).', 'Large tears: re-tear above 50% to 90% in some studies (AANA ch. 5).', 'Partial tear >6 mm of footprint: repair (DeLee ch. 50).'],
  key: [
    ['Think of the tear in three questions: does it hurt, can it be reached, can it heal.', 'Our summary of AANA ch. 5 and 12 and DeLee ch. 52.'],
    ['Surgery is for a failed trial of treatment, or for an acute traumatic tear.', 'DeLee ch. 52: acute tears in people over 40 are likely true disruptions.'],
    ['The cause is mixed: pressure under the acromion and tendon wear both play a part.', 'DeLee ch. 52: debated to this day.']
  ],
  glance: [
    sequence('Deciding on a cuff tear', 'Confirm the diagnosis with history, exam, X-ray, then MRI', 'Acute traumatic tear: think early repair', 'Degenerative or small: try treatment first', 'Persistent pain and weakness: plan repair', 'Check tendon length and muscle quality', 'Decide: repair, partial repair, or another plan'),
    cards('Repair may be wise', ['Anchor', 'Acute traumatic tear', 'Especially over 40, when it is a real disruption', 'ok'], ['Anchor', 'Failed non-operative care', 'Therapy, tablets and perhaps an injection tried', 'ok'], ['AlertTriangle', 'Weigh carefully', 'Heavy fat, age over 65, smoking, major illness, symptom-free tear', 'warn']),
    dodont(['Mark a partial tear with a suture to see if it is full thickness', 'Repair partial tears over 6 mm of footprint'], ['Repair a symptom-free tear for its own sake', 'Pull the tendon to bone under high tension'])
  ],
  mistakes: [
    ['Operating on every tear seen on the scan', 'A tear can be silent, and most athletes get better without surgery.', 'Treat the shoulder, not the scan. Plan surgery for symptoms and failed treatment, or an acute traumatic tear (DeLee ch. 52).'],
    ['Calling a partial tear partial from the joint side only', 'The tear may go through the bursal side.', 'Mark it with a suture and look from above (DeLee ch. 45 and 50).'],
    ['Forcing a tendon to the footprint', 'High tension is a cause of early failure.', 'Rehearse the reduction first, release the tendon, or choose a partial repair (AANA ch. 5).']
  ],
  from: 'Burks RT, Robins RJ, AANA Shoulder ch. 5; Burkhart SS, Denard PJ, ch. 12; Economopoulos K, Brockmeier SF, DeLee & Drez ch. 50; Rudolph GH et al., ch. 52.',
  refs: ['aana-shoulder-ch5', 'aana-shoulder-ch12', 'delee-4e-ch50', 'delee-4e-ch52', 'delee-4e-ch45'],
  verify: [
    'No named partial-tear grading system (Ellman, Snyder) was found in the books we opened, so none is given. The page uses the 6 mm rule from DeLee ch. 50, which is the authors’ own rule.',
    'Re-tear rates differ widely (12% to 94% in AANA ch. 5, and above 50% to 90% in some large tears). We show the range and do not choose one.',
    'DeLee ch. 52 says repair an acute tear in a patient over 40 within about 2 months. This is a recommendation of the chapter, with no grade given.',
    'AANA ch. 5 treats a fatty muscle above Goutallier stage II as controversial. The cuff MRI page shows how different sources grade fat.'
  ],
  parts: [
    { id: 'decide', title: 'Who is a candidate', blocks: [
      quickFig('scopy-sh-aa5_2', 'The rotator cuff tear seen from the posterolateral portal during a single-row repair.', A5('5-2', '53')),
      link('/topic/scopy-cuff-mri-guide', 'Rotator cuff on MRI', 'Tear size, retraction, fat and the tangent sign'),
      link('/topic/scopy-cuff-exam-guide', 'Cuff and impingement examination', 'Tests that point to a cuff tear'),
      table('Indications and doubts in AANA ch. 5', ['Usually accepted', 'Controversial'], [
        ['Acute disruption after an injury (fall with axial load, dislocation)', 'Fat above Goutallier stage II in a chronic tear'],
        ['Any size of tear with little tendon loss that can be brought back to the tuberosity, after a failed trial of therapy, anti-inflammatory tablets and perhaps an injection', 'Age over 65'],
        ['A symptomatic partial tear, bursal or articular side', 'Long-term tobacco use'],
        ['Loss of tendon length from a degenerative tear', 'Illness that slows tendon healing: kidney disease, diabetes, immune disease'],
        ['Retracted tears that can be mobilised', 'A small partial tear with little pain, a young person with an incidental tear and no symptoms']
      ], 'Source: AANA The Shoulder ch. 5 (Burks, Robins).'),
      facts(
        ['Typical findings: loss of active motion with passive motion kept, crepitus under the acromion, tenderness over the front or back of the shoulder, weak resisted flexion, abduction and external rotation.', 'AANA ch. 5. The tests are on the cuff exam page.'],
        ['A positive drop sign, an external rotation lag or hornblower’s sign point to a bigger tear.', 'AANA ch. 5.'],
        ['MRI with contrast in the joint can help with partial tears.', 'DeLee ch. 52.']
      )
    ] },
    { id: 'when', title: 'Surgery or not', blocks: [
      table('The plan by cause (DeLee ch. 52, athletes)', ['Cause', 'Plan'], [
        ['Acute injury, strain', 'Rest, then stretching and strengthening. Avoid immobilising. Return to sport early depending on severity'],
        ['Acute injury, over 40', 'Often a true tear. Rest first. If pain or weakness lasts, investigate. Consider repair early, within about 2 months'],
        ['Primary impingement', 'Treat without surgery first. If it fails, decompress earlier than in secondary impingement'],
        ['Instability with secondary impingement', 'Long non-operative care. Then stabilise, and decompress as the findings suggest'],
        ['Internal impingement', 'Restrict extremes of abduction and external rotation. Strengthen deltoid, cuff, scapula. Surgery if it persists'],
        ['Overuse', 'Mostly non-operative. Surgery in chronic failure, or when a tear has formed']
      ], 'Source: DeLee & Drez ch. 52 (Rudolph, Moen, Garofalo, Krishnan).'),
      pearl('Neer’s three stages: 1 swelling and bleeding in the tendon, 2 fibrosis and tendinitis, 3 partial or full tear. DeLee ch. 52 says Neer argued that nearly all cuff tears came from impingement and that others argue wear is the cause. The truth is likely a mixture.'),
      warn('Do not repair a tendon that cannot reach the bone without strain. High tension is a cause of early failure (AANA ch. 5). Use mobilisation, or a partial or different plan.')
    ] },
    { id: 'pattern', title: 'Tear patterns and tendon length', blocks: [
      fig('scopy-sh-aa12_2', 'Posterior subacromial view of a right shoulder: a crescent-shaped tear that is suitable for a double-row repair. RC: rotator cuff.', A12('12-2', '137')),
      table('Patterns named in the books', ['Pattern', 'Meaning', 'Source'], [
        ['Crescent', 'A curved tear whose tendon edge can be pulled to the footprint. The authors do a suture-bridge repair when mobility is enough', 'AANA ch. 12'],
        ['L-shaped, U-shaped, reverse L', 'Tear shapes found by pulling with a grasper. They decide where the stitches go', 'AANA ch. 5'],
        ['Delaminated', 'Layers of the tendon torn at different levels', 'AANA ch. 5 and DeLee ch. 50'],
        ['Retracted', 'The tendon edge sits far from the bone. It needs releases', 'AANA ch. 5: see the mobilisation page']
      ], 'Source: AANA The Shoulder ch. 5 and 12; DeLee & Drez ch. 50.'),
      facts(
        ['Assess the pattern with a tissue grasper after a full bursectomy, and note the length of the tendon left from the muscle-tendon junction.', 'AANA ch. 5.'],
        ['A tear that cannot be reduced without strain: the authors of ch. 12 do not rebuild the footprint.', 'AANA ch. 12.'],
        ['In a thrower, if the back of the supraspinatus and the infraspinatus are torn, the medial row goes on the lateral edge of the normal bare area, not into it.', 'DeLee ch. 50: medialising into the bare area alters the mechanics of the shoulder.']
      )
    ] },
    { id: 'partial', title: 'Partial tears', blocks: [
      fig('scopy-sh-dl50_10', 'Transtendon repair of a partial articular-sided tear. A The bare footprint after debridement, more than 6 mm of the tendon thickness. B Anchor insertion through the tendon with a spinal needle as a guide. C Suture limbs from two anchors passing through the tendon. D One suture limb from each anchor tied over an instrument. E Knot delivery seen in the subacromial space. F The other ends tied as a static knot. G Final view from the joint with the footprint restored.', D50('50-10', '562')),
      how(
        ['Look from the joint', 'Debride the partial articular-sided tear to a stable edge.', 'DeLee ch. 50.'],
        ['Mark it and look from above', 'Pass a PDS stitch through the tear. In the subacromial space do a complete bursectomy and acromioplasty. Confirm that the bursal side is not torn.', 'DeLee ch. 50: if the bursal tissue is poor, complete the tear and repair it with anchors.'],
        ['Anchor through the tendon', 'An 18-gauge needle just lateral to the acromion, aimed at the medial edge of the footprint at about 45°. A punch makes a socket along the needle. A second anchor about 1 cm behind the first if the defect is large.', 'DeLee ch. 50.'],
        ['Shuttle and tie', 'Pass the sutures as a mattress with a retrograde device. Tie them in the subacromial space, which compresses the tendon down on the footprint. Use a static knot.', 'DeLee ch. 50: a sliding knot cannot be used because the first knot stops the suture from sliding.']
      ),
      fig('scopy-sh-dl50_11', 'Intratendinous repair of a partial articular-sided tear with delamination. A View from the joint. B The layers reduced and held, with two spinal needles through the tendon. C A PDS passed down each needle. D A No. 2 non-absorbable suture shuttled in place of the PDS. E Sutures retrieved in the subacromial space and tied, closing the delamination.', D50('50-11', '563')),
      facts(
        ['Use the intratendinous method for a partial articular tear of the back of the supraspinatus and front of the infraspinatus, with delamination.', 'DeLee ch. 50.'],
        ['Look from the front to back with the arm in 45° of abduction and external rotation. A 70° scope helps.', 'DeLee ch. 50.'],
        ['Re-tear and outcome numbers for partial tears are not given in the chapters we opened, so none are shown.', 'Listed in the verify notes of this page.']
      )
    ] }
  ]
});

/* ------------------------------------------------------------------ S18 */
export const scopyCuffRepair = pack({
  id: 'scopy-cuff-repair-guide', title: 'Full-Thickness Cuff Repair: Building the Construct', place: 'scopyShoulderCuff', updated: '2026-12-23',
  summary: 'Single-row and double-row (suture-bridge) repair step by step, with real monitor pictures: bursectomy, footprint, rehearsal, anchors, stitches, knots, rehab and the risks',
  aliases: ['rotator cuff repair', 'single row repair', 'double row repair', 'suture bridge', 'transosseous equivalent', 'knotless repair', 'medial row', 'lateral row', 'footprint', 'rehearsal', 'cinch loop', 'rotator cable', 'dog ear', 'poke hole portal', 'cuff repair anchors', 'rotator crescent'],
  badges: ['AANA Shoulder ch. 5, 12', 'DeLee & Drez ch. 50, 52'],
  basis: 'AANA The Shoulder ch. 5 (Burks, Robins) and ch. 12 (Burkhart, Denard) · DeLee & Drez ch. 50 and ch. 52',
  tagline: 'Clear the bursa, rehearse the reduction, put anchors where the tendon reaches without strain, pass the stitches, tie lateral row first (if knotted), and never over-tension.',
  stats: [
    ['5–10 mm', 'Gap between single-row anchors', 'info', 'AANA ch. 5.'],
    ['2–3 mm', 'Medial stitches are placed this far lateral to the muscle-tendon junction', 'op', 'AANA ch. 12: too far medial overtightens the repair, too far lateral undertensions it.'],
    ['12 weeks', 'Before cuff strengthening starts', 'warn', 'AANA ch. 5 and 12: most re-tears happen early, and tendon healing takes about 12 weeks.']
  ],
  look: [
    ['Can you see the muscle-tendon junction?', 'AANA ch. 12: seeing it after a full bursectomy helps avoid overtension.'],
    ['Bleeding bone on the footprint, without removing all the cortex', 'AANA ch. 5: removing all cortex weakens anchor pull-out and healing.']
  ],
  act: [
    ['Rehearse the reduction before the first anchor', 'AANA ch. 5: this sets the tension and the anchor sites.'],
    ['Pass all stitches of one anchor before the next anchor', 'DeLee ch. 52 and AANA ch. 5: park and clamp sutures to avoid tangles.'],
    ['Arm abducted when tying', 'AANA ch. 5: it takes tension off the stitches.']
  ],
  flags: [
    ['Medial stitches too far medial', 'AANA ch. 12: overtension and medial tendon failure.'],
    ['Anchors too close to the lateral edge of the tuberosity', 'AANA ch. 12: risk of tuberosity fracture, so keep at least 5 mm distal to the lateral corner.'],
    ['Poor bone', 'AANA ch. 5: a larger 6.5 mm anchor lowers pull-out.']
  ],
  numbers: ['Bite of tendon 10–15 mm from the edge for a simple stitch (AANA ch. 5).', 'Anchor size 3.5–5.5 mm for cancellous bone (AANA ch. 5).', 'Re-tear 12–94%, stiffness 2–7%, infection 0.2–0.3% (AANA ch. 5).'],
  key: [
    ['Tension is the enemy. Rehearse, release, and place anchors as medial as needed to relieve tension.', 'AANA ch. 5.'],
    ['A double row gives more footprint contact. Whether it gives better results is debated.', 'AANA ch. 5 and ch. 12 disagree: both are shown.'],
    ['Be systematic with sutures: one anchor at a time, parked and clamped, in order.', 'AANA ch. 5 and DeLee ch. 52.']
  ],
  glance: [
    sequence('Cuff repair in order', 'Joint survey, biceps, subscapularis', 'Bursectomy and view of the tear', 'Prepare the footprint, check mobility', 'Rehearse the reduction', 'Anchors and stitches', 'Tie: lateral row first or knotless', 'Check from above and from the joint'),
    cards('Single row or double row', ['Anchor', 'Single row', 'Fewer implants. Place medial as needed. Avoids overtension. Cost-effective, said AANA ch. 5', 'info'], ['Layers', 'Double row (suture bridge)', 'Footprint contact. Linked rows compress the tendon. Healing rates higher in pooled data, AANA ch. 12', 'info']),
    dodont(['Rehearse before every repair', 'Visualise the muscle-tendon junction', 'Keep the medial stitch 2–3 mm lateral to it'], ['Remove all cortex from the footprint', 'Place stitches too far medially', 'Rush the knots without managing sutures'])
  ],
  mistakes: [
    ['Placing the medial row too far medially', 'It overtightens the repair and has been linked with medial tendon failure.', 'Place stitches 2–3 mm lateral to the muscle-tendon junction (AANA ch. 12).'],
    ['Skipping the rehearsal', 'Tension and anchor sites are guessed, and the repair may be too tight.', 'Pull the tendon to the footprint and hold it before the first anchor (AANA ch. 5).'],
    ['Losing control of the sutures', 'Tangles and soft-tissue bridges can trap tissue.', 'Place and pass one anchor at a time, park the sutures in order, clamp them (AANA ch. 5).']
  ],
  from: 'Burks RT, Robins RJ, AANA Shoulder ch. 5; Burkhart SS, Denard PJ, ch. 12; Economopoulos K, Brockmeier SF, DeLee & Drez ch. 50; Rudolph GH et al., ch. 52.',
  refs: ['aana-shoulder-ch5', 'aana-shoulder-ch12', 'delee-4e-ch50', 'delee-4e-ch52'],
  verify: [
    'AANA ch. 5 says no clear functional advantage has been shown for one repair type over another, and that re-tear after large repairs can exceed 50% to 90%. AANA ch. 12 reports that pooled double-row data show lower re-tear rates (19% against 7% under 3 cm, and 45% against 26% over 3 cm, quoted from Duquin) and calls suture-bridge repair the current standard. The two books disagree and we show both.',
    'DeLee ch. 52 uses a “triangle” of one medial and two lateral anchors per 8 to 10 mm of tear, the lateral anchors 5 to 8 mm below the tip of the tuberosity. AANA ch. 12 uses two medial and two lateral anchors with linked tapes. These are different authors’ methods.',
    'Both AANA chapters use brand-named devices. We name no brands. The brand-neutral steps are the same.',
    'Rehab times differ by chapter (active motion at 4 to 6 weeks in ch. 5, sling 6 weeks and strengthening 12 weeks in ch. 12 and DeLee ch. 50). They are the authors’ protocols. The rehab page for cuff repair shows more.',
    'The posterior portal in AANA ch. 12 is printed as “4 cm inferior and 4 cm medial” to the back corner of the acromion. This is much more than other books, so we do not use it.'
  ],
  parts: [
    { id: 'steps', title: 'Step by step (single row)', blocks: [
      quickFig('scopy-sh-aa5_1', 'Right shoulder: anterolateral, midlateral and posterolateral portals for a cuff repair.', A5('5-1', '53')),
      link('/topic/scopy-subacromial-guide', 'Subacromial space: entry, bursa, decompression', 'Get the view first'),
      link('/topic/scopy-cuff-decide-guide', 'Cuff tears: decide, and partial tears', 'Who to repair'),
      how(
        ['1 Joint first', 'Survey the joint. Treat other lesions. Look at the subscapularis for a tear. Decide on biceps tenotomy or tenodesis.', 'AANA ch. 5.'],
        ['2 Bursectomy', 'Posterior portal for the scope. A lateral portal made with a spinal needle in line with the front of the acromion. Remove the bursa so the whole tear and the muscle-tendon junction are clear.', 'AANA ch. 5 and 12.'],
        ['3 Prepare the footprint', 'Clear soft tissue. Make bleeding bone with a burr, but keep some cortex.', 'AANA ch. 5.'],
        ['4 Check mobility', 'Pull the tendon with a grasper forwards and a little laterally. Note the pattern and the length of the tendon.', 'AANA ch. 5. Releases are on the mobilisation page.'],
        ['5 Rehearse', 'Bring the tendon to the footprint and hold it. Decide where the anchors go. Avoid high tension at all costs.', 'AANA ch. 5.'],
        ['6 Anchors', 'Through a small stab portal beside the acromion, with a needle first. Anchors 5 to 10 mm apart, most with two braided stitches, triple-loaded are preferred. Arm adducted helps.', 'AANA ch. 5.'],
        ['7 Pass the stitches', 'Front to back, or what reduces best. Bite 10 to 15 mm from the edge for a simple stitch. Park the stitches in a portal and clamp them in order.', 'AANA ch. 5.'],
        ['8 Tie', 'Abduct the arm. Start where the gap is smallest. Pairs of stitches are tied with a sliding, locking knot and back-up half hitches on alternate posts.', 'AANA ch. 5.'],
        ['9 Check', 'Move the arm through range to test the repair. Look from the joint too.', 'AANA ch. 5.']
      ),
      fig('scopy-sh-aa5_3', 'Mobilising the tear and rehearsing the repair for anchor placement.', A5('5-3', '54')),
      fig('scopy-sh-aa5_4', 'Anchors placed in the footprint of the cuff, with stitches ready.', A5('5-4', '54')),
      fig('scopy-sh-aa5_5', 'A A spinal needle used to find the superolateral “poke-hole” site for anchor placement. B The view in the shoulder.', A5('5-5', '55')),
      fig('scopy-sh-aa5_6', 'Passing sutures through the tendon. The sutures are parked in the anterior portal.', A5('5-6', '55')),
      fig('scopy-sh-aa5_7', 'Sutures clamped and separated outside the shoulder to keep them in order.', A5('5-7', '56')),
      fig('scopy-sh-aa5_8', 'The tied and reduced tendon with triple-loaded anchors.', A5('5-8', '56')),
      pearl('Larger tears: AANA ch. 5 uses three simple stitches per anchor or a modified Mason-Allen stitch (one mattress and one or two simple stitches) to stop tendon pull-out. A trephine of the tuberosity with a small punch gives access to marrow cells.')
    ] },
    { id: 'double', title: 'Double row: suture bridge', blocks: [
      fig('scopy-sh-aa12_3', 'A A spinal needle shows the angle for the anteromedial anchor. B Placing the anchor. A posteromedial anchor follows.', A12('12-3', '138')),
      fig('scopy-sh-aa12_4', 'A An antegrade passer carries a suture through the cuff about 3 mm lateral to the muscle-tendon junction. B The free end is retrieved out of the same portal.', A12('12-4', '139')),
      table('The linked double row in AANA ch. 12', ['Step', 'What is done'], [
        ['Indications', 'Full-thickness tear with enough tendon length and mobility, so the edge reaches within 3 to 4 mm of the lateral edge of the greater tuberosity'],
        ['Medial anchors', 'A bone socket just lateral to the articular margin and about 5 mm behind the bicipital groove, through a stab incision with a needle as a guide. Then a second one behind'],
        ['Passing', 'Stitches go through the tendon 2 to 3 mm lateral to the muscle-tendon junction. Spacing even in front to back'],
        ['Medial mattress', 'An optional double-pulley stitch seals the joint fluid from the repair. The second knot is static'],
        ['Rotator cable', 'Cinch-loop stitches near the front and back cable attachments reduce “dog ears” and strengthen the key part of the cuff'],
        ['Lateral row', 'Cross the tapes and secure them with two more anchors in the lateral tuberosity. At least 5 mm below the lateral corner, with space between the two anchors. A 70° scope helps see the lateral gutter']
      ], 'Source: AANA The Shoulder ch. 12 (Burkhart, Denard). Brand names omitted.'),
      fig('scopy-sh-aa12_6', 'A and B Cinch-loop sutures placed behind (A) and in front (B) of the medial sutures for dog-ear reduction and reinforcement of the cable insertions.', A12('12-6', '142')),
      fig('scopy-sh-aa12_7', 'Placing a posterolateral anchor that holds the posterior dog-ear suture and one tape limb from each medial anchor.', A12('12-7', '142')),
      fig('scopy-sh-aa12_8', 'The finished double-row repair viewed from behind (A) and from the side (B). Green arrows: the cinch stitches. Blue arrow: the medial double-pulley.', A12('12-8', '143')),
      fig('scopy-sh-dl50_12', 'A A crescent-shaped full-thickness supraspinatus tear with two double-loaded anchors at the articular margin. B The suture-bridge repair, two medial and two lateral anchors.', D50('50-12', '564')),
      table('Single row compared with double row: what each book says', ['Point', 'AANA ch. 5 (single row)', 'AANA ch. 12 (double row)'], [
        ['Aim', 'Avoid overtension. Fewer implants. Place anchors medially as needed', 'Compress the whole footprint. Seal the joint at the medial row'],
        ['Outcomes', 'No clear functional advantage for any type is shown', 'Lower re-tear in pooled data, and better function at long follow-up in massive tears (quoted studies)'],
        ['Re-tear', 'Large tears above 50% to 90% in some studies', 'Under 3 cm 19% single against 7% double. Over 3 cm 45% against 26%']
      ], 'Source: AANA The Shoulder ch. 5 and 12. Figures from the studies they quote, not opened by us.')
    ] },
    { id: 'knots', title: 'Knots, tension and the tuberosity', blocks: [
      facts(
        ['Be good at both sliding and non-sliding knots. Sometimes the suture will not slide after passing through the tendon.', 'AANA ch. 5. The knots page has the steps.'],
        ['A 6-throw surgeon’s knot with the 4th and 6th throws flipped, tied with a knot pusher, is used to optimise knot and loop security.', 'AANA ch. 12.'],
        ['Lateral row tied first, if knotted, pulls the cuff laterally. The medial row then compresses it onto the footprint.', 'DeLee ch. 52: the triangle method.'],
        ['The medial mattress stitch seals joint fluid, and was linked with fewer medial failures in a biomechanical study.', 'AANA ch. 12.']
      ),
      link('/topic/scopy-sutures-anchors-guide', 'Sutures, anchors and knots', 'The general rules for every joint'),
      warn('Visualise the muscle-tendon junction before you place the medial stitches. AANA ch. 12 quotes a series where medial tendon failure occurred in 1 of 107 repairs when this was done.')
    ] },
    { id: 'after', title: 'After repair, and risks', blocks: [
      table('Rehab in three sources', ['Source', 'Sling', 'Motion', 'Strength', 'Return'], [
        ['AANA ch. 5', 'Abduction sling', 'Pendulums week 1. Active supine at 4 to 6 weeks', 'Cuff at 12 weeks', 'At least 6 months. Plateau at 12 months'],
        ['AANA ch. 12', '6 weeks', 'Table slides at once. Rope and pulley at 6 weeks', 'At 12 weeks', 'Full activity at 6 months'],
        ['DeLee ch. 50 (throwers)', 'Sling with abduction pillow 6 weeks', 'Overhead stretching avoided to 6 weeks', 'Cuff at 12 weeks', 'Interval throwing at 4 months, mound at 6']
      ], 'Source: AANA Shoulder ch. 5 and 12; DeLee & Drez ch. 50.'),
      table('Risks listed in AANA ch. 5', ['Risk', 'Reported', 'Notes'], [
        ['Re-tear', '12% to 94%', 'Depends on tissue, age, how long the tear has been there, health'],
        ['Stiffness', '2% to 7%', 'Linked with single-tendon repair, partial articular tear repair, calcific tendinitis, labral repair, adhesive capsulitis before surgery'],
        ['Nerve injury', 'Rare', 'Axillary, musculocutaneous, suprascapular. Portals medial or below the coracoid'],
        ['Infection', '0.2% to 0.3%', ''],
        ['Venous clot', 'Under 0.1%', 'Upper limb vein clot or lung clot']
      ], 'Source: AANA The Shoulder ch. 5.'),
      remember(
        ['Rehearse first', 'Rehearse before anchors.'],
        ['Park and clamp', 'Keep sutures in order.'],
        ['2–3', 'Medial stitch 2–3 mm lateral to the muscle-tendon junction.'],
        ['12', 'Weeks before strengthening.']
      ),
      link('/topic/scopy-shoulder-pain-guide', 'Approach to shoulder pain', 'Back to the start of the shoulder pathway')
    ] }
  ]
});
