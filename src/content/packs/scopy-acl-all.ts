import { KIM_FIG } from '../courtesy';
import { cards, dodont, facts, fig, link, p, pack, pearl, quickFig, sequence, table, warn } from './kit';

const K10 = (f: string, pg: string, orig: string) => `${KIM_FIG(10, 'Delaloye J-R, Murar J, Pioger C, Franck F, Vieira TD, Sonnery-Cottet B', f, pg)} Reproduced there from ${orig}.`;

/* ------------------------------------------------------------------ K42 */
export const scopyAclAll = pack({
  id: 'scopy-acl-all-guide', title: 'Anterolateral Ligament and Lateral Procedures With the ACL', place: 'scopyKneeAcl', updated: '2026-12-24',
  summary: 'What the ALL is, how an ACL tear hurts the front-outside of the knee, who may need an extra lateral procedure, the gracilis technique step by step, and what the studies show',
  aliases: ['ALL', 'anterolateral ligament', 'anterolateral complex', 'lateral extra-articular tenodesis', 'LET', 'Segond fracture', 'pivot shift ACL', 'rotatory instability', 'ALL reconstruction', 'combined ACL and ALL', 'lateral tenodesis', 'extra-articular ACL', 'SANTI', 'Gerdy tubercle', 'high grade pivot shift'],
  badges: ['Kim, Knee Arthroscopy ch. 10', 'Insall & Scott ch. 1'],
  basis: 'Kim (ed), Knee Arthroscopy: An Up-to-Date Guide (2021) ch. 10 (Delaloye, Sonnery-Cottet and colleagues) · anatomy cross-checked with Insall & Scott ch. 1',
  tagline: 'An ACL graft does not always stop the knee turning. If the front-outside ligament is also torn, an extra lateral procedure can protect the graft. The evidence is good but still mostly comparison studies.',
  stats: [
    ['4%', 'Graft rupture with ACL plus ALL, against 11% for hamstring alone and 17% for patellar tendon', 'op', 'Kim ch. 10, SANTI comparison in a high-risk group, mean follow-up 38 months.'],
    ['90%', 'Of acute ACL tears have a lateral injury at surgery', 'info', 'Kim ch. 10: Ferretti, 76 patients.'],
    ['8–9 mo', 'Return to pivoting contact sport', 'warn', 'Kim ch. 10: same rehab as an ACL.']
  ],
  look: [
    ['Pivot shift grade 2 or 3, hyperlaxity, a Segond fracture or a revision', 'Kim ch. 10 Table 1: these are decisive reasons to add an ALL procedure.'],
    ['A bony flake off the lateral tibia on the X-ray', 'Kim ch. 10: the Segond fracture sits where the ALL inserts.']
  ],
  act: [
    ['Add the ALL step when one decisive or two secondary criteria are present', 'Kim ch. 10 (expert group criteria).'],
    ['Place the femoral socket behind and above the epicondyle', 'Kim ch. 10: the suture must be tight in extension and a little slack in flexion.'],
    ['Tension the graft in full extension and neutral rotation', 'Kim ch. 10 technique step 8.']
  ],
  flags: [
    ['A normal MRI or ultrasound does not rule out an ALL tear', 'Kim ch. 10: imaging misses many tears.'],
    ['Tight in flexion means the femoral socket is too far forward and low', 'Kim ch. 10.'],
    ['Over-tight tension may lock internal rotation', 'Kim ch. 10: 88 N over-constrained a cadaver knee, 20 N did not.']
  ],
  numbers: ['ALL: about 35 to 40 mm long, 7 mm wide, 1 to 3 mm thick (Kim ch. 10).', 'Found in 83 to 100% of dissected knees (Kim ch. 10).', 'Insertion midway between Gerdy tubercle and the fibular head (Kim ch. 10).'],
  key: [
    ['The ALL is part of the anterolateral complex, which also holds the iliotibial band and the capsule.', 'Kim ch. 10: 2018 expert consensus.'],
    ['Rotation is the issue. An isolated ACL graft is not always enough in a knee with an ALL injury.', 'Kim ch. 10: cadaver studies.'],
    ['Most of the clinical evidence comes from one group that developed the technique.', 'Kim ch. 10 and verify note.']
  ],
  glance: [
    cards('Who may need it', ['Repeat', 'Revision ACL', 'A second failure is costly', 'warn'], ['Zap', 'Pivot shift 2 or 3', 'High rotation laxity', 'danger'], ['Layers', 'Hyperlax or pivoting athlete', 'Higher graft stress', 'info']),
    sequence('The operation', 'Mark epicondyle, fibular head, Gerdy tubercle', 'Three stab incisions, three K-wires', 'Check the length change with a suture', 'Three sockets, join the two tibial ones', 'Gracilis, femoral anchor, pass under the band', 'Tension in full extension'),
    dodont(['Use the three bony landmarks', 'Check that the suture is tight in extension and slack in flexion', 'Rehab like an ACL'], ['Rely on MRI to exclude a tear', 'Over-tension the graft', 'Add it to every ACL'])
  ],
  mistakes: [
    ['Adding an ALL procedure to every ACL', 'The chapter gives criteria because the clinical evidence is still limited.', 'Use one decisive or two secondary criteria (Kim ch. 10 Table 1).'],
    ['Ruling out an ALL tear because the MRI is normal', 'The ligament is thin and imaging misses many tears.', 'Trust the pivot shift and the history of the injury.'],
    ['Putting the femoral socket in the wrong place', 'Too far forward and low makes the graft tight in flexion.', 'Check with a suture around the wires: tight in extension, slightly slack in flexion.']
  ],
  from: 'Delaloye J-R, Murar J, Pioger C, Franck F, Vieira TD, Sonnery-Cottet B. The role of anterolateral ligament reconstruction in anterior instability. In: Kim JG, ed. Knee Arthroscopy: An Up-to-Date Guide. Springer; 2021: chapter 10. Insall & Scott ch. 1 for anatomy.',
  refs: ['kim-2021-ch10', 'insall-6e-ch1'],
  verify: [
    'The authors of Kim ch. 10 are the group that developed this technique. Almost all the comparative data they quote is from the same group (SANTI). We found no independent trial in the books we opened. The chapter says a randomised trial was due in 2019 and we did not open it.',
    'Seen on MRI: Kim ch. 10 says the whole ligament is seen in 20.6 to 100% of cases (several studies). Insall & Scott ch. 1 says it is fully seen on 1.5 T MRI in only 11 to 72%. The ranges differ because the studies differ. Both are shown.',
    'The printed tibial insertion distance in the Kim text is garbled in our copy. The figure legend says the tibial incisions are 8 mm below the joint line. We give only that.',
    'Table 1 in Kim ch. 10 prints the secondary criterion for side-to-side laxity as “<7 mm”. This is probably a misprint for a larger difference, but we show it as printed.',
    'AANA Knee ch. 28 (revision ACL) does not discuss the ALL. Kim ch. 11 mentions it for revisions. This page is a Kim ch. 10 view only. Ask the AANA chapters for any other lateral procedure.',
    'Kim ch. 10 describes one technique (gracilis, bony sockets). Other techniques and lateral tenodesis are named but not described.'
  ],
  parts: [
    { id: 'what', title: 'What it is', blocks: [
      quickFig('scopy-kim10_4', 'Injuries of the anterolateral complex found at surgery in acute ACL tears (Ferretti). Types I to IV. ALL, anterolateral ligament. LCL, lateral collateral ligament. GT, Gerdy tubercle. SF, Segond fracture.', K10('4', '109', 'Ferretti A et al, Arthroscopy 2017;33:147–154')),
      facts(
        ['The ALL starts behind and above the lateral epicondyle and runs over the LCL. It inserts on the tibia midway between Gerdy tubercle and the fibular head, and has some attachment to the lateral meniscus.', 'Kim ch. 10.'],
        ['Layers of the anterolateral complex, from outside to inside: superficial iliotibial band and iliopatellar band, deep iliotibial band with the Kaplan fibres, the ALL, the capsule.', 'Kim ch. 10, 2018 consensus.'],
        ['It is a restraint against internal rotation and forward slide of the tibia, and helps stop pivot shift in an ACL-deficient knee. Its role in a knee with an intact ACL is still argued.', 'Kim ch. 10.']
      ),
      warn('In a dissection, lift the iliotibial band carefully from above down. Near the epicondyle the band is thin and sticks to the ALL (Kim ch. 10).'),
      p('The Segond fracture is an old name for a small flake off the lateral tibia. It sits where the ALL attaches. The 2018 consensus could not say which of the structures there is the one that avulses.')
    ] },
    { id: 'injury', title: 'Injury and diagnosis', blocks: [
      table('Lateral injury in acute ACL tears (Ferretti, 76 knees)', ['Type', 'What was found', 'Share'], [
        ['I', 'Several layers torn at different levels, bleeding limited to the ALL area and anterior capsule', '31.6%'],
        ['II', 'The same, spreading to the posterior capsule', '26.7%'],
        ['III', 'Complete transverse tear near the tibial attachment, always below the lateral meniscus', '21.7%'],
        ['IV', 'Bony avulsion, the Segond fracture', '10%']
      ], 'Kim ch. 10 (quoting Ferretti et al, Arthroscopy 2017). Total 90% injured.'),
      fig('scopy-kim10_5', 'MRI types of the ALL in ACL-deficient knees. A: normal, a continuous low-signal band. B: abnormal, with warping, thinning or iso-signal. C: abnormal, no clear continuity. Arrowheads mark the ligament.', K10('5', '110', 'Muramatsu K et al, Arthroscopy 2018;34:2207–17')),
      table('How well do tests find it?', ['Test', 'What the studies found'], [
        ['Pivot shift', 'The most reliable clinical test. Grade 3 in a cadaver needed both the ALL and ACL to be cut, but not every study agrees.'],
        ['Standard MRI', 'ALL abnormal in 33 to 79% of ACL injuries across studies. A 3D MRI found 87.5%.'],
        ['Ultrasound', 'ALL tear in 53% (MRI 63%) in one study of 30 acute knees. Segond fracture seen in 3% on X-ray, 13% on MRI, 50% on ultrasound.'],
        ['Where to look', 'Tears are mostly at the tibial insertion. For ultrasound, flex and internally rotate the knee, find the tibial insertion first.']
      ], 'Kim ch. 10.'),
      pearl('A negative scan does not rule out an ALL injury. Use the history, the pivot shift and the pattern (Kim ch. 10).')
    ] },
    { id: 'who', title: 'Who gets an ALL procedure', blocks: [
      table('Criteria from the expert group', ['Decisive', 'Secondary'], [
        ['ACL revision', 'Opposite ACL rupture'],
        ['Pivot shift grade 2 or 3', 'Side-to-side laxity difference (printed as under 7 mm)'],
        ['Segond fracture', 'Deep lateral femoral notch sign'],
        ['Hyperlaxity', 'Age under 25'],
        ['Pivoting sport at high level', ''],
        ['Medial meniscus repair', '']
      ], 'Kim ch. 10 Table 1. One decisive or two secondary criteria means ACL plus ALL.'),
      p('The consensus group also agreed that revision, high-grade pivot shift, hyperlaxity and young athletes returning to pivoting sport are suitable reasons. The authors admit that the clinical evidence for these criteria is still limited.'),
      link('/topic/scopy-acl-revision-guide', 'Revision ACL'),
      link('/topic/scopy-ligament-exam-guide', 'How to do the pivot shift')
    ] },
    { id: 'technique', title: 'The technique, step by step', blocks: [
      fig('scopy-kim10_8', 'Right knee, lateral view. Three stab incisions are marked beside the three bony landmarks: lateral epicondyle (LE), Gerdy tubercle (GT), fibular head (FH).', K10('8', '113', 'Sonnery-Cottet B et al, Arthrosc Tech 2016;5:e1253–9')),
      p('This is the technique of the group that described it (Sonnery-Cottet). It uses the gracilis tendon.'),
      table('Steps', ['Step', 'What to do'], [
        ['1', 'Knee at 90 degrees. Mark the epicondyle, the fibular head and Gerdy tubercle.'],
        ['2', 'One femoral stab incision just above and behind the epicondyle. Two tibial stab incisions about 1 cm below the joint line: one just above the top-lateral edge of Gerdy tubercle, one midway between the fibular head and Gerdy tubercle.'],
        ['3', 'Drill three 2.4 mm wires. Wrap a suture round the wires to check length: it must be tight in extension and slightly slack in flexion. If it is tight in flexion the femoral wire is too low and too far forward.'],
        ['4', 'Over-drill with a 4.5 mm cannulated bit to make three sockets, each 20 mm deep. Join the two tibial sockets with a right-angled clamp to make a bone bridge. Pass a suture loop through them.'],
        ['5', 'Harvest the gracilis. Whip-stitch both ends with a No. 2 suture.'],
        ['6', 'Fix one end in the femoral socket with a 4.75 mm anchor.'],
        ['7', 'Pass the graft under the iliotibial band, through the tibial bridge, and back under the band to the femoral wound. This makes a triangle.'],
        ['8', 'Tension in full extension and neutral rotation. Fix the end with the anchor sutures.']
      ], 'Kim ch. 10 (Delaloye et al, after Sonnery-Cottet).'),
      fig('scopy-kim10_9', 'Graft handling in a right knee. (a) Femoral fixation. (b) A suture relay through the two tibial tunnels. (c) The graft passes from femur to tibia under the iliotibial band. (d) Through the tibial tunnel. (e) Back to the femoral incision under the band.', K10('9', '114', 'Delaloye JR et al, Arthrosc Tech 2019;8:e23–9'))
    ] },
    { id: 'results', title: 'After surgery and what the studies show', blocks: [
      facts(
        ['Rehabilitation is the same as after an ACL. Full weight bearing without a brace, progressive motion, check that extension is full at 3 weeks. Non-pivoting sport from 4 months, pivoting non-contact from 6, pivoting contact from 8 to 9 months.', 'Kim ch. 10.'],
        ['Graft failure in a high-risk group at about 3 years: ACL with ALL 4.13%, hamstring alone 10.77%, patellar tendon alone 16.77%. In hyperlax patients, 3.3% against 21.7%. In revision or chronic injury the difference was smaller and not significant.', 'Kim ch. 10 (SANTI group, Helito, Lee).'],
        ['A repaired medial meniscus lasted longer: 91.2% against 83.8% at 3 years. The risk of failure was more than two times lower.', 'Kim ch. 10 (Sonnery-Cottet 2018).'],
        ['Return to the same sport: 68.8% with the ALL step against 63.5 and 59.9% without, not significant. After a revision, 57.1% against 25.6%. In professional athletes 85.7%, at about 8 months.', 'Kim ch. 10.'],
        ['Reoperation 8.7% in the first 92 patients and 14.1% in 548 patients. Problems from the ALL step itself were few, mostly femoral hardware that needed removing.', 'Kim ch. 10.']
      ),
      table('Strength, for comparison', ['Tissue', 'Load to failure'], [
        ['Native ALL', '175 to 205 N'],
        ['Gracilis graft', 'about 838 N'],
        ['Semitendinosus graft', 'about 1216 N']
      ], 'Kim ch. 10. Both grafts are strong enough.'),
      warn('Over-constraint was seen in a cadaver study when a semitendinosus ALL graft was tensioned at 88 N. At 20 N it was not. The authors found no clinical sign of over-constraint, and one study at 10 years found no extra arthritis after an ACL plus a lateral tenodesis (Kim ch. 10).')
    ], more: [
      p('The same chapter tells the history: Segond described a “pearly, resistant, fibrous band” in 1879 when a forced internal rotation tore a flake off the tibia. The name “anterolateral ligament” was first written in 1986 and became widely known after Claes and colleagues described it again.')
    ] }
  ]
});
