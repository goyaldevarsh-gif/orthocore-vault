import { KIM_FIG } from '../courtesy';
import { cards, dodont, facts, fig, link, p, pack, pearl, quickFig, sequence, table, warn } from './kit';

const K6 = (f: string, pg: string) => KIM_FIG(6, 'Song G-Y, Feng H', f, pg);

/* ------------------------------------------------------------------ K43 */
export const scopyAclPivot = pack({
  id: 'scopy-acl-pivot-guide', title: 'High-Grade Pivot Shift: What Else Is Torn', place: 'scopyKneeAcl', updated: '2026-12-24',
  summary: 'Why some ACL knees jerk and clunk much more than others, the lateral meniscus root, the anterolateral structures and the tibial slope, and what to check and add at the same operation',
  aliases: ['pivot shift', 'high grade pivot shift', 'grade 3 pivot shift', 'residual pivot shift', 'rotatory laxity', 'posterior tibial slope', 'lateral meniscus root tear ACL', 'Lemaire tenodesis', 'slope reducing osteotomy', 'static anterior tibial translation', 'lateral compartment translation', 'ACL residual laxity'],
  badges: ['Kim, Knee Arthroscopy ch. 6'],
  basis: 'Kim (ed), Knee Arthroscopy: An Up-to-Date Guide (2021) ch. 6 (Song, Feng)',
  tagline: 'A high-grade pivot shift means more than the ACL is injured. Check the back of the lateral meniscus, the lateral structures and the tibial slope, and test again under anaesthesia after you have fixed them.',
  stats: [
    ['Grade 2–3', 'Counts as high-grade', 'op', 'Kim ch. 6: a jerk (II) or a big clunk with locking (III).'],
    ['6 mm', 'Forward shift of the lateral side after lateral meniscectomy in a cadaver ACL-deficient knee', 'info', 'Kim ch. 6 (Musahl).'],
    ['>12°', 'Slope the authors say to correct in a second revision', 'warn', 'Kim ch. 6 (Dejour).']
  ],
  look: [
    ['The lateral meniscus posterior horn and root on the scope and the MRI', 'Kim ch. 6: a lateral root tear was a risk factor for high-grade pivot shift.'],
    ['The slope on a true lateral X-ray, and the forward shift of the lateral tibia on sagittal MRI', 'Kim ch. 6: slope and static forward shift go together.']
  ],
  act: [
    ['Do the pivot shift under anaesthesia before and after the operation', 'Kim ch. 6: the first key point.'],
    ['Repair the posterolateral meniscal root first, if it can be repaired', 'Kim ch. 6: a repair brought a grade 2 down to grade 1 on the table.'],
    ['If it cannot be repaired, add a lateral extra-articular tenodesis', 'Kim ch. 6: Lemaire in the chronic case.']
  ],
  flags: [
    ['Slope above about 15 degrees and forward shift above 10 mm', 'Kim ch. 6: the authors then added a slope-reducing osteotomy.'],
    ['Imaging of the anterolateral structures is still debated', 'Kim ch. 6.'],
    ['This chapter is case-based, not a trial', 'Kim ch. 6: the authors say there is no evidence-based summary.']
  ],
  numbers: ['Slope in high-grade knees 11.2° against 9.2° in low-grade (Kim ch. 6, Brandon).', 'Each 10° more slope gave 6 mm more forward shift (Kim ch. 6, Dejour and Bonnin).', 'Lateral compartment translation 14 mm before, 1 mm after, in the case with a 20° slope (Kim ch. 6).'],
  key: [
    ['The pivot shift is a forward slide of the lateral tibia and a rotation, felt as it reduces at about 20 to 30 degrees of flexion.', 'Kim ch. 6.'],
    ['Four things add to it: the lateral meniscus, the anterolateral capsule, the iliotibial band and a steep posterior slope.', 'Kim ch. 6, Table 1.'],
    ['The chapter does not give a rule for every knee. It gives three cases and says to test again afterwards.', 'Kim ch. 6.']
  ],
  glance: [
    cards('What adds to the jerk', ['Layers', 'Lateral meniscus', 'Back horn and root', 'warn'], ['Link', 'Lateral capsule and ITB', 'Rotation restraints', 'info'], ['ArrowUp', 'Steep slope', 'More forward slide', 'danger']),
    sequence('At the operation', 'Pivot shift under anaesthesia', 'Look at the lateral meniscus root', 'Repair it if you can', 'Reconstruct the ACL', 'Test again', 'Still high? Lateral procedure or slope'),
    dodont(['Test before and after', 'Repair the root', 'Measure the slope'], ['Ignore a grade 3', 'Assume the ACL graft alone will fix it', 'Skip the sagittal MRI'])
  ],
  mistakes: [
    ['Only grading the pivot shift awake', 'It is hard to do well and varies between examiners.', 'Grade it under anaesthesia before and after, as the chapter says.'],
    ['Treating only the ACL', 'The lateral meniscus, the capsule and the slope also decide the pivot shift.', 'Check each one and fix what you can.'],
    ['Leaving a posterior lateral root tear', 'It was an independent risk factor for a high-grade pivot shift.', 'Repair it if it is repairable.']
  ],
  from: 'Song G-Y, Feng H. High-grade pivot injuries and quantitative evaluation of degree of instability. In: Kim JG, ed. Knee Arthroscopy: An Up-to-Date Guide. Springer; 2021: chapter 6.',
  refs: ['kim-2021-ch6', 'kim-2021-ch10'],
  verify: [
    'This page comes from one chapter. The chapter is a review plus three of the authors’ own cases; it says there is no evidence-based summary of how to treat high-grade pivot shift. The numbers are from cadaver and imaging studies the chapter quotes. We did not open those studies.',
    'The slope numbers differ: the chapter quotes a threshold of 12 degrees (to correct in a second revision) and the authors’ own cases used more than 15 degrees. Both are shown, with their reasons.',
    'The AANA books are the main source for ACL surgery. We did not find a separate AANA discussion of high-grade pivot shift or slope correction in the ACL chapters we used, so there is no AANA view beside this one. This is a gap, not an agreement.',
    'Tibial slope: the app’s revision ACL page, from Kim ch. 11, also mentions a steep lateral posterior slope. Different slope methods give different numbers, and the chapter does not say which was used.',
    'Quantitative measures (a sensor of tibial acceleration, image analysis of lateral compartment translation) are described as a future direction, not a clinical tool.'
  ],
  parts: [
    { id: 'what', title: 'What the test shows', blocks: [
      quickFig('scopy-kim6_1', 'Repaired posterolateral meniscal root tear in an ACL-injured knee, using a pull-out suture. LFC, lateral femoral condyle. LM, lateral meniscus. LPT, lateral tibial plateau.', K6('1', '68')),
      facts(
        ['The pivot shift tests the turn and forward slide of the tibia that happen when the ACL is torn. It is graded 0 normal, I glide, II jerk with subluxation, III a big clunk with locking against the femur.', 'Kim ch. 6.'],
        ['The forward slide of the lateral compartment follows the clinical grade. The reduction is felt at about 20 to 30 degrees of flexion.', 'Kim ch. 6.'],
        ['Grade has been linked to a feeling of instability, to results and to later arthritis.', 'Kim ch. 6.']
      ),
      link('/topic/scopy-ligament-exam-guide', 'How to do the pivot shift')
    ] },
    { id: 'causes', title: 'What makes it high-grade', blocks: [
      table('Structures behind a high-grade pivot shift', ['Structure', 'What the chapter says'], [
        ['ACL only', 'Low-grade pivot shift'],
        ['Lateral meniscus', 'A second brake on rotation. Taking out the lateral meniscus in an ACL-deficient cadaver increased the forward slide by 6 mm. Taking out the medial did not. In patients a lateral tear, and especially a posterior root tear, was linked with a high-grade shift.'],
        ['Anterolateral complex', 'Cutting the anterolateral capsular ligament in an ACL-deficient cadaver gave more rotation and a higher shift. Torn capsule was found in 54 of 60 acute ACL knees. MRI showed more ALL abnormality in high-grade knees.'],
        ['Iliotibial band', 'Cutting it in an ACL-deficient knee gave a high-grade shift.'],
        ['Posterior tibial slope', 'Steeper slope, more forward slide. Mean 11.2 degrees in high-grade against 9.2 in low-grade.']
      ], 'Kim ch. 6, Table 1 and text.'),
      fig('scopy-kim6_3', 'Deficient posterior horn of the lateral meniscus in a chronic ACL-deficient knee. PT, popliteal tendon. LFC, lateral femoral condyle. LPT, lateral tibial plateau.', K6('3', '69')),
      link('/topic/scopy-acl-all-guide', 'The anterolateral ligament and lateral procedures'),
      link('/topic/scopy-meniscus-root-guide', 'Meniscus root tears')
    ] },
    { id: 'slope', title: 'The tibial slope', blocks: [
      facts(
        ['Every 10 degrees more slope gave about 6 mm more forward slide of the tibia in single-leg stance in ACL-deficient knees.', 'Kim ch. 6 (Dejour and Bonnin).'],
        ['Knees with 6 mm or more static forward shift of the lateral side had a steeper slope.', 'Kim ch. 6 (Song).'],
        ['A resting forward shift may need a bigger notchplasty to avoid graft impingement.', 'Kim ch. 6 (Zuiderbaan).'],
        ['In nine second-revision knees with slope over 12 degrees, slope correction plus ACL gave good results and the authors advise correcting it above 12 degrees.', 'Kim ch. 6 (Dejour).']
      ),
      fig('scopy-kim6_7', 'The measured posterior tibial slope on a lateral X-ray: 20 degrees.', K6('7', '70')),
      fig('scopy-kim6_6', 'Sagittal MRI showing the forward shift of the lateral tibia: 14 mm before (a) and 1 mm after (b) ACL reconstruction with an osteotomy that reduced the slope.', K6('6', '71'))
    ] },
    { id: 'cases', title: 'Three cases, three answers', blocks: [
      table('The authors’ cases', ['Case', 'Finding', 'What they did', 'Result at 2 years'], [
        ['1: acute, 29 years', 'Grade II shift. Posterolateral meniscal root torn.', 'Pull-out suture repair of the root, then hamstring ACL. Shift fell to grade I on the table after the repair.', 'Shift negative. Second look: root healed.'],
        ['2: chronic, 26 years', 'Grade III. Back horns of both menisci worn away.', 'Lateral extra-articular tenodesis (Lemaire, iliotibial band) and hamstring ACL. Shift fell to grade I after the tenodesis.', 'Shift negative. Lateral translation 11 mm to 2 mm on MRI.'],
        ['3: chronic, 39 years', 'Grade III. Slope 20 degrees. Forward shift 14 mm.', 'Closing-wedge osteotomy to cut the slope, with the ACL. Slope fell to 9 degrees.', 'Shift negative. Translation 14 mm to 1 mm.']
      ], 'Kim ch. 6. One knee each, from the authors’ clinic. Not trial evidence.'),
      fig('scopy-kim6_4', 'The Lemaire tenodesis, a strip of the iliotibial band routed under the lateral collateral ligament. ITB, iliotibial band. LCL, lateral collateral ligament.', K6('4', '70')),
      pearl('If the root can be repaired, repair it. If not, think of a lateral tenodesis. If the slope is steep and the tibia sits forward, think of the slope (Kim ch. 6).'),
      warn('These are three single cases. The chapter says there is no summary of evidence. Use the criteria as a way of thinking, not as a rule.')
    ], more: [
      p('The last section of the chapter describes sensors and image analysis for measuring the pivot shift in numbers. They are still research tools. The authors note that the clinical test varies between examiners.')
    ] }
  ]
});
