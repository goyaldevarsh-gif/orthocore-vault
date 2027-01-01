import { DELEE_TABLE } from '../courtesy';
import type { Pack } from './kit';
import { cards, dodont, facts, how, ifthen, link, pack, quickFig, table } from './kit';
import type { PBlock } from './kit';

const CH = 'Johnson RM, Paine R';
const BOOK = 'DeLee JC, Drez D Jr, Miller MD. Orthopaedic Sports Medicine 4e, chapter 37 (Johnson RM, Paine R), pp. 385\u2013400.';
const OVERRIDE = 'These are the weeks printed in one chapter. The operating surgeon\u2019s protocol overrides every number on this page.';


type Row = [string, string, string];
export interface Path {
  id: string; title: string; place: 'rehabPathUpper' | 'rehabAidsWalk' | 'rehabPathLower' | 'rehabPathFracture' | 'rehabPathSpine' | 'rehabPathHip' | 'rehabExLower' | 'rehabExSpine';
  badge?: string; basis?: string; from?: string; refs?: string[]; summary: string; aliases: string[]; tagline: string;
  stats: [string, string, 'ok' | 'warn' | 'op' | 'info', string][];
  look: [string, string][]; act: [string, string][]; flags: [string, string][]; numbers: string[];
  key: [string, string][]; avoid: string[]; allow: string[];
  mistakes: [string, string, string][];
  phases: Row[]; fig: [string, string, string]; facts?: [string, string][]; verify: string[]; links: [string, string, string][];
  tableRows?: { cap: string; head: string[]; rows: string[][] };
  extra?: PBlock[];
}

export const mk = (x: Path): Pack => pack({
  id: x.id, title: x.title, place: x.place, updated: '2026-12-24', summary: x.summary, aliases: x.aliases,
  badges: [x.badge ?? 'DeLee & Drez ch. 37'], basis: x.basis ?? 'DeLee & Drez 4e ch. 37 (Johnson, Paine), the protocol text for this condition and Tables 37-2 to 37-10', tagline: x.tagline,
  stats: x.stats, look: x.look, act: x.act, flags: x.flags, numbers: x.numbers, key: x.key,
  glance: [
    cards('At a glance', ['ShieldCheck', 'Allowed early', x.allow.join('; '), 'ok'], ['Ban', 'Avoid first', x.avoid.join('; '), 'warn']),
    dodont(x.allow.slice(0, 3), x.avoid.slice(0, 3))
  ],
  mistakes: x.mistakes, from: x.from ?? BOOK, refs: x.refs ?? ['delee-4e-ch37', 'delee-4e-ch36'],
  verify: [x.from ? 'The operating surgeon\u2019s plan overrides every week and limit on this page.' : OVERRIDE, ...x.verify],
  parts: [
    { id: 'now', title: 'What do I prescribe now?', blocks: [
      quickFig(x.fig[0], x.fig[1], x.fig[2]),
      ifthen('Phase by phase', x.phases, x.from ? 'Our reading of the McRae and Handbook text cited in each row.' : 'Our reading of DeLee & Drez ch. 37.'),
      how(['Name the operation or condition and the week', 'Find the row above.'], ['Write the order', 'Motion type and arc, weight-bearing term (see Rehab orders).'], ['Pick exercises', 'Use the exercise menu: one from each group, by the weak muscle.'], ['Set the review', 'Review at the week the next restriction lifts.'])
    ], more: [
      ...(x.tableRows ? [table(x.tableRows.cap, x.tableRows.head, x.tableRows.rows, x.from ? 'Source: as cited in this page.' : 'Source: DeLee & Drez ch. 37.')] : []),
      ...(x.facts ? [facts(...x.facts)] : []),
      ...(x.extra ?? []),
      ...x.links.map(([to, l, sub]) => link(to, l, sub))
    ] },
    { id: 'tell', title: 'What to tell the patient', blocks: [
      table('Allowed and avoided early', ['Allowed early', 'Avoid first'], [[x.allow.join('; '), x.avoid.join('; ')]], x.from ? 'Source: as cited in this page.' : 'Source: DeLee & Drez ch. 37, this condition.'),
      facts(...x.key)
    ] }
  ]
});

const SH_LINKS: [string, string, string][] = [['/topic/rehab-ex-shoulder-guide', 'Shoulder exercise menu', 'Each exercise: how, what it trains, when'], ['/topic/scopy-rehab-shoulder-guide', 'Shoulder rehab by operation', 'Other operations: subscapularis, Latarjet, tenodesis'], ['/topic/rehab-orders-guide', 'Rehab orders', 'How to write motion and weight-bearing']];
const KN_LINKS: [string, string, string][] = [['/topic/rehab-ex-knee-guide', 'Knee exercise menu', 'Each exercise: how, what it trains, when'], ['/topic/scopy-rehab-acl-guide', 'ACL rehab after arthroscopy', 'Phases and brace'], ['/topic/rehab-orders-guide', 'Rehab orders', 'How to write motion and weight-bearing']];
const F_CUFF: [string, string, string] = ['rh-ex-cuff', 'Cuff-specific exercises, chosen by the weak muscle from the intermediate phase on.', DELEE_TABLE(37, CH, '37-4', '390')];
const F_DUMB: [string, string, string] = ['rh-ex-dumbbell', 'Dumbbell routines for the shoulder, intermediate and advanced phases.', DELEE_TABLE(37, CH, '37-3', '389')];
const F_KNEE: [string, string, string] = ['rh-ex-knee-1', 'Activation, squatting and single-leg exercises for the knee.', DELEE_TABLE(37, CH, '37-9', '397')];
const F_KNEE2: [string, string, string] = ['rh-ex-knee-2', 'Hamstring and glute exercises, and balance and perturbation training.', DELEE_TABLE(37, CH, '37-9 (continued)', '398')];

export const REHAB_PATH_PACKS: Pack[] = [
  mk({
    id: 'rehab-path-cuff-guide', title: 'Rotator Cuff Repair: What to Advise', place: 'rehabPathUpper',
    summary: 'After rotator cuff repair: passive motion first, full passive motion by week 6, stronger work from about month 4, and what to prescribe at each phase',
    aliases: ['rotator cuff repair rehab', 'cuff repair protocol', 'cuff repair stiffness', 'passive motion after cuff repair', 'shoulder rehab after cuff surgery', 'what to tell patient after cuff repair'],
    tagline: 'Protect the repair but do not let the shoulder stiffen. Therapist-moved passive motion first, active-assisted when healing allows, strength from about month 4.',
    stats: [['Week 6', 'Goal: full passive motion', 'op', 'DeLee ch. 37, rotator cuff repairs.'], ['Month 4', 'More advanced training usually starts', 'op', 'DeLee ch. 37: typically begun during the fourth postoperative month.'], ['Supine', 'Safest position for passive motion', 'info', 'DeLee ch. 37: therapist-performed passive exercises supine.']],
    look: [['What was the tear size and age, the approach and the fixation? The programme depends on them.', 'DeLee ch. 37: depends on age, size and chronicity of the tear, approach and fixation.'], ['Is the shoulder getting stiff? Avoiding stiffness is the first concern.', 'DeLee ch. 37.']],
    act: [['Order passive motion by the therapist, supine, then active-assisted once healing allows.', 'DeLee ch. 37.'], ['Add submaximal, pain-free isometrics of cuff and scapular muscles in the acute phase.', 'DeLee ch. 37, acute phase.']],
    flags: [['No active lifting or strong cuff work early. The repair is at its weakest.', 'Our reading of DeLee ch. 37: stronger work comes at about month 4.'], ['Motion not near full passive by week 6: tell the surgeon.', 'DeLee ch. 37: goal of full passive motion at 6 weeks.']],
    numbers: ['Full passive motion by week 6', 'More advanced training from about month 4', 'Prescription is protocol and surgeon specific early'],
    key: [['Of primary importance is avoiding stiffness through early mobility that does not compromise the repair.', 'DeLee ch. 37.'], ['Passive motion is done by the therapist with the patient supine, then progressed to active-assisted when tissue healing allows.', 'DeLee ch. 37.'], ['Exercise choice depends on age, tear size and chronicity, approach and fixation. Talk to the therapist.', 'DeLee ch. 37.']],
    allow: ['Therapist passive motion', 'Pain-free isometrics', 'Pendulum-type safe motion as the surgeon allows'], avoid: ['Active lifting early', 'Strong cuff loading before month 4', 'Pushing past the surgeon\u2019s limits'],
    mistakes: [['Immobilising until the sixth week with no motion', 'Stiffness is the main early problem after cuff repair.', 'Start safe passive motion early, as the surgeon allows.'], ['Starting strengthening at week 6 because motion is full', 'The chapter puts more advanced training at about the fourth month.', 'Check month 4 and the surgeon\u2019s protocol.'], ['Same programme for a small and a massive tear', 'Tear size, chronicity and fixation change the plan.', 'Ask the surgeon for tear size and fixation.']],
    phases: [['Weeks 0 to 6 (acute)', 'Passive motion supine by the therapist, then active-assisted. Submaximal pain-free isometrics for cuff and scapula. Control pain.', 'DeLee ch. 37, acute phase and rotator cuff repairs.'], ['After week 6, early strength', 'Full passive motion expected. Activate weak scapular and cuff muscles, arm below shoulder level, pain free.', 'DeLee ch. 37, intermediate phase.'], ['About month 4 on', 'More advanced strengthening: dumbbell routine, cuff-specific work, scapular pull and push.', 'DeLee ch. 37, Tables 37-3 to 37-6.'], ['Later', 'Dynamic training and return to activity.', 'DeLee ch. 37, advanced and return phases.']],
    fig: F_CUFF, verify: ['Re-tear rates and when to image are not in this chapter. See the cuff repair pages.', 'Month 4 is described as \u201ctypically\u201d in the chapter, not a rule.'], links: SH_LINKS
  }),
  mk({
    id: 'rehab-path-slap-guide', title: 'SLAP Repair: What to Advise', place: 'rehabPathUpper',
    summary: 'After SLAP repair: no isolated biceps contraction, elevation under 90 degrees for 4 weeks, full motion by week 8, thrower\u2019s motion by week 12',
    aliases: ['SLAP repair rehab', 'superior labrum repair protocol', 'biceps labrum rehab', 'peel back mechanism', 'thrower shoulder rehab after SLAP'],
    tagline: 'Protect the biceps anchor: no biceps curls, no closed-chain loading until week 8, careful external rotation.',
    stats: [['<90\u00b0', 'Passive elevation limit for 4 weeks', 'op', 'DeLee ch. 37, SLAP repairs.'], ['Week 8', 'Full motion; biceps work and closed chain may start', 'op', 'DeLee ch. 37.'], ['Week 12', 'Full thrower\u2019s motion', 'op', 'DeLee ch. 37.']],
    look: [['Is the patient avoiding isolated biceps contraction, including lifting with the arm bent?', 'DeLee ch. 37: educate to avoid all isolated biceps contractions in the early phases.'], ['What are the rotation ranges at week 4? Rotation at 90\u00b0 abduction can start then.', 'DeLee ch. 37.']],
    act: [['Gradual motion in a protective range for 4 weeks, passive elevation under 90\u00b0.', 'DeLee ch. 37.'], ['Progress external rotation cautiously to limit the peel-back strain on the labrum.', 'DeLee ch. 37.']],
    flags: [['Biceps strengthening and closed-chain exercise before week 8 add posterior shear to the repair.', 'DeLee ch. 37.'], ['Pain at the front of the shoulder with load: call the surgeon.', 'Our reading: the repaired complex is under load.']],
    numbers: ['Elevation under 90\u00b0 for 4 weeks', 'Full motion by week 8', 'Thrower\u2019s motion by week 12'],
    key: [['The main concern is controlling forces on the repaired biceps-labrum complex.', 'DeLee ch. 37.'], ['Isolated biceps strengthening is withheld until after week 8.', 'DeLee ch. 37.'], ['All closed-chain upper limb exercises are withheld until week 8 because of posterior shear forces.', 'DeLee ch. 37.']],
    allow: ['Protective passive motion', 'Cuff and scapular work without the biceps', 'Rotation at 90\u00b0 abduction from week 4'], avoid: ['Isolated biceps contraction', 'Elevation above 90\u00b0 for 4 weeks', 'Push-ups and weight-bearing on the arm before week 8'],
    mistakes: [['Starting biceps curls early', 'They load the repaired biceps anchor directly.', 'Withhold until after week 8.'], ['Push-ups at week 4', 'Closed-chain loading adds posterior shear force.', 'No closed-chain work before week 8.'], ['Pushing external rotation hard', 'It strains the labrum through the peel-back mechanism.', 'Progress cautiously, by the protocol.']],
    phases: [['Weeks 0 to 4', 'Protective range. Passive elevation under 90\u00b0. No biceps contraction. Cuff and scapular isometrics.', 'DeLee ch. 37, SLAP repairs.'], ['Week 4 to 8', 'Rotation at 90\u00b0 abduction may start. Motion goal: full by week 8.', 'DeLee ch. 37.'], ['After week 8', 'Biceps strengthening and closed-chain work may begin. Strengthening by the intermediate and advanced phases.', 'DeLee ch. 37.'], ['By week 12', 'Full thrower\u2019s motion; dynamic and sport-specific work.', 'DeLee ch. 37.']],
    fig: F_DUMB, verify: ['The chapter gives no strength criteria for return to throwing.'], links: SH_LINKS
  }),
  mk({
    id: 'rehab-path-bankart-guide', title: 'Anterior Shoulder Stabilisation (Bankart): What to Advise', place: 'rehabPathUpper',
    summary: 'After anterior capsulolabral repair: external rotation under 30 degrees for 3 weeks, 45 degrees by week 6, flexion limits, full motion by week 12',
    aliases: ['Bankart repair rehab', 'anterior shoulder stabilisation rehab', 'shoulder dislocation surgery rehab', 'external rotation limit after Bankart', 'anterior instability protocol'],
    tagline: 'The repair is stressed most by external rotation. Hold it under 30 degrees for 3 weeks, then 45 degrees by week 6. Balance motion against a taut capsule.',
    stats: [['<30\u00b0', 'External rotation for 3 weeks', 'op', 'DeLee ch. 37, anterior stabilisation (cadaver data of Itoi).'], ['45\u00b0 / 135\u00b0', 'External rotation / flexion by week 6', 'op', 'DeLee ch. 37.'], ['Week 12', 'Full motion in all planes', 'op', 'DeLee ch. 37.']],
    look: [['How much external rotation does the patient have, and the week? Compare to the limit.', 'DeLee ch. 37.'], ['Are they lifting or using the arm actively too soon?', 'DeLee ch. 37: active motion and cuff strengthening are withheld early.']],
    act: [['Hold external rotation under 30\u00b0 and flexion under 90\u00b0 for 3 weeks.', 'DeLee ch. 37.'], ['Then progress to 45\u00b0 external rotation and 135\u00b0 flexion by week 6.', 'DeLee ch. 37.']],
    flags: [['External rotation above 90\u00b0 abduction stresses the repair most.', 'DeLee ch. 37.'], ['Too little motion is as bad: the aim is a taut but mobile capsule.', 'DeLee ch. 37: balance restoration of motion with a taut capsulolabral complex.']],
    numbers: ['External rotation under 30\u00b0 for 3 weeks, 45\u00b0 by week 6', 'Flexion under 90\u00b0 for 3 weeks, 135\u00b0 by week 6', 'Full motion at 12 weeks'],
    key: [['The standard repair addresses the anterior-inferior capsule, which external rotation, mostly above 90\u00b0 of abduction, stresses most.', 'DeLee ch. 37.'], ['In a cadaver model, external rotation up to 30\u00b0 with the arm at the side did not separate a simulated Bankart lesion.', 'DeLee ch. 37 (Itoi).'], ['Active motion and cuff strengthening are held back early, though the cuff itself needs no protection, to avoid harming the healing tissue.', 'DeLee ch. 37.']],
    allow: ['Passive motion inside the limits', 'Posture and scapular work', 'Pain control'], avoid: ['External rotation beyond the week limit', 'Early active motion and cuff strengthening', 'Overhead loading'],
    mistakes: [['Stretching external rotation to match the other side early', 'It stretches the repaired capsule.', 'Stay under 30\u00b0 for 3 weeks, 45\u00b0 by week 6.'], ['Chasing full motion by week 3', 'The goal is full motion at 12 weeks.', 'Follow the weekly limits.'], ['Skipping strength later', 'The strengthening should add dynamic stability.', 'Add cuff and scapular work from the intermediate phase.']],
    phases: [['Weeks 0 to 3', 'External rotation under 30\u00b0, flexion under 90\u00b0. Pain control, posture, scapular work.', 'DeLee ch. 37.'], ['Weeks 3 to 6', 'External rotation to 45\u00b0, flexion to 135\u00b0 gradually.', 'DeLee ch. 37.'], ['To week 12', 'Full motion in all planes. Strengthening integrated with the motion progression.', 'DeLee ch. 37.'], ['Later', 'Dynamic stability in progressively dynamic environments, then return to activity.', 'DeLee ch. 37.']],
    fig: F_DUMB, verify: ['Latarjet and bone-block procedures are not covered by this chapter. See the arthroscopy rehab page by operation.', 'The limits come partly from a cadaver study.'], links: SH_LINKS
  }),
  mk({
    id: 'rehab-path-posterior-guide', title: 'Posterior Shoulder Stabilisation: What to Advise', place: 'rehabPathUpper',
    summary: 'After posterior capsulolabral repair: no internal rotation or adduction for 6 weeks, often longer immobilisation, resisted internal rotation not before 6 to 10 weeks',
    aliases: ['posterior shoulder instability rehab', 'posterior capsulolabral repair protocol', 'posterior Bankart rehab', 'posterior stabilisation restrictions'],
    tagline: 'The posterior capsule is thin. For 6 weeks, no internal rotation and no adduction; a longer period in a sling is common.',
    stats: [['6 weeks', 'No internal rotation or adduction', 'op', 'DeLee ch. 37, posterior stabilisation.'], ['6\u201310 wk', 'Resisted internal rotation and horizontal adduction start', 'op', 'DeLee ch. 37.'], ['Week 12', 'Full motion sought', 'op', 'DeLee ch. 37.']],
    look: [['How long was the sling, and what does the surgeon allow? Longer immobilisation is usual.', 'DeLee ch. 37: often a longer period of immobilisation.'], ['Is the patient putting the hand across the body or behind the back?', 'Our reading: adduction and internal rotation are the restricted motions.']],
    act: [['Avoid all internal rotation and adduction for the first 6 weeks.', 'DeLee ch. 37.'], ['Progress full internal rotation and horizontal adduction very gradually, aiming for full motion at 12 weeks.', 'DeLee ch. 37.']],
    flags: [['These motions create posterior shear that loads the repair.', 'DeLee ch. 37.'], ['Closed-chain upper limb work is withheld until week 8 to 12.', 'DeLee ch. 37.']],
    numbers: ['No IR or adduction for 6 weeks', 'Resisted IR and horizontal adduction at 6\u201310 weeks', 'Closed chain at 8\u201312 weeks'],
    key: [['The posterior capsule is much less robust than the anterior capsule, so shear forces are avoided.', 'DeLee ch. 37.'], ['Resisted internal rotation, flexion with internal rotation and horizontal adduction strengthening wait until 6 to 10 weeks.', 'DeLee ch. 37.'], ['Closed-chain exercises wait until the 8th to 12th week.', 'DeLee ch. 37.']],
    allow: ['Sling as the surgeon says', 'Elbow, wrist and hand motion', 'Safe motion outside the restricted directions'], avoid: ['Internal rotation and adduction for 6 weeks', 'Resisted internal rotation before 6\u201310 weeks', 'Push-ups and closed chain before 8\u201312 weeks'],
    mistakes: [['Treating it like an anterior repair', 'The posterior capsule is thinner and shears with internal rotation.', 'Use the posterior limits.'], ['Letting the patient reach across the body early', 'Horizontal adduction shears the repair.', 'Teach the movements to avoid.'], ['Starting push-ups at week 6', 'Closed-chain work is withheld to week 8\u201312.', 'Check the surgeon\u2019s week.']],
    phases: [['Weeks 0 to 6', 'No internal rotation or adduction; often in a sling for longer. Protect.', 'DeLee ch. 37.'], ['Weeks 6 to 10', 'Gradual internal rotation and horizontal adduction motion. Resisted work from 6 to 10 weeks.', 'DeLee ch. 37.'], ['Weeks 8 to 12', 'Closed-chain exercises may begin. Full motion sought by week 12.', 'DeLee ch. 37.'], ['Later', 'Dynamic training and return to activity.', 'DeLee ch. 37.']],
    fig: F_DUMB, verify: ['The chapter gives no strength criteria for return to sport after posterior repair.'], links: SH_LINKS
  }),
  mk({
    id: 'rehab-path-shoulder-nonop-guide', title: 'Non-Operative Shoulder (Cuff, Impingement, Instability): What to Advise', place: 'rehabPathUpper',
    summary: 'For a shoulder treated without surgery: start in the intermediate phase, activate weak scapular and cuff muscles with arms below shoulder level, pain free',
    aliases: ['non operative shoulder rehab', 'shoulder impingement exercises', 'cuff tendinopathy exercises', 'scapular dyskinesis exercises', 'conservative shoulder treatment exercises', 'shoulder instability exercises'],
    tagline: 'No operation: start at the intermediate phase. Wake up the weak scapular and cuff muscles, arms below shoulder level, pain free, then progress.',
    stats: [['Intermediate', 'Where a non-operative patient starts', 'ok', 'DeLee ch. 37: a non-operative person would likely begin in the intermediate phase.'], ['Below shoulder', 'Arm height for the first exercises', 'info', 'DeLee ch. 37: arms below shoulder level, pain free.'], ['AIR', 'Activate, integrate, reinforce', 'info', 'DeLee ch. 37.']],
    look: [['Which muscles are inhibited or weak, scapular or cuff? Test and note them.', 'DeLee ch. 37: activate inhibited and weak periscapular and cuff muscles.'], ['Is the problem a muscle imbalance or a weak point?', 'DeLee ch. 37: the isolating exercises correct imbalances and weak points.']],
    act: [['Prescribe scapular and cuff isolating exercises below shoulder level in pain-free ranges.', 'DeLee ch. 37.'], ['Then dumbbell routines, cuff-specific work and scapular pull and push exercises, then dynamic work.', 'DeLee ch. 37, Tables 37-3 to 37-7.']],
    flags: [['Pain with the exercise: stay below shoulder level and in safe ranges, then call if it persists.', 'DeLee ch. 37.'], ['A traumatic tear, a locked shoulder or night pain with weakness is not for this page. Image and refer.', 'Our reading: DeLee ch. 37 addresses rehab, not diagnosis.']],
    numbers: ['Start at the intermediate phase', 'Arms below shoulder level at first', 'Choose one exercise from each group'],
    key: [['Most people with these problems benefit from conservative treatment and from post-operative rehab when the right exercises are prescribed.', 'DeLee ch. 37.'], ['Exercises in this phase are mostly done in isolation to fix imbalance.', 'DeLee ch. 37.'], ['The scapular and cuff muscles provide the dynamic stability of this very mobile joint.', 'DeLee ch. 37, shoulder summary.']],
    allow: ['Isolated scapular and cuff work', 'Posture and flexibility work', 'Activity modification'], avoid: ['Overhead loading early', 'Painful ranges', 'Doing every exercise on the list'],
    mistakes: [['Only stretching', 'The weak scapular and cuff muscles are the problem.', 'Activate and strengthen them (AIR).'], ['Overhead exercises first', 'The first exercises are below shoulder level.', 'Raise the arm height as pain allows.'], ['No review plan', 'Without a re-test the weak link may remain.', 'Re-test muscle power and motion every visit.']],
    phases: [['Start', 'Activate weak scapular and cuff muscles, below shoulder level, pain free. Posture, flexibility, activity change.', 'DeLee ch. 37, intermediate phase.'], ['Then', 'Dumbbell routine, cuff-specific and scapular pull and push exercises.', 'DeLee ch. 37, Tables 37-3 to 37-6.'], ['Advanced', 'Strength, power and endurance with sport-specific ranges for throwers.', 'DeLee ch. 37, advanced phase.'], ['Return', 'Progress resistance and volume for work or sport demands.', 'DeLee ch. 37.']],
    fig: F_CUFF, verify: ['The chapter does not say how long conservative treatment should be tried before surgery.', 'Frozen shoulder and arthritis programmes are not in this chapter.'], links: SH_LINKS
  }),
  mk({
    id: 'rehab-path-acl-guide', title: 'ACL Reconstruction: What to Advise', place: 'rehabPathLower',
    summary: 'After ACL reconstruction: immediate full passive extension, immediate partial weight-bearing, graduated functional exercise, strength plus balance and neuromuscular control',
    aliases: ['ACL reconstruction rehab', 'ACL rehab protocol', 'full extension after ACL', 'partial weight bearing after ACL', 'neuromuscular training ACL', 'ACL prevention programme'],
    tagline: 'Win full extension at once, load early, build strength, then balance and landing control. Fix hip and trunk weakness.',
    stats: [['Extension', 'Full passive extension from day one', 'ok', 'DeLee ch. 37: protocols with this emphasis have the most favourable outcomes.'], ['Early load', 'Immediate partial weight-bearing', 'ok', 'DeLee ch. 37.'], ['Control', 'Train balance, stability and neuromuscular control', 'info', 'DeLee ch. 37.']],
    look: [['Does the knee reach full extension? It is the first measure.', 'DeLee ch. 37, immediate full passive extension.'], ['Does the knee fall inward on a step or squat? Check hip strength.', 'DeLee ch. 37: female athletes show more genu valgum and hip and trunk weakness.']],
    act: [['Start immediate full passive extension and partial weight-bearing, with progressive functional exercise.', 'DeLee ch. 37.'], ['Add proprioception, dynamic stability and neuromuscular training to the strength work.', 'DeLee ch. 37.']],
    flags: [['A knee that does not reach extension or stays swollen needs the surgeon early.', 'Our reading: stiffness and effusion inhibit the quadriceps (DeLee ch. 36).'], ['No standard test criteria exist for return to sport after ACL surgery.', 'DeLee ch. 98 (see Return to play pages).']],
    numbers: ['Full passive extension from the start', 'Partial weight-bearing immediately', 'No week numbers in this chapter'],
    key: [['Rehabilitation that emphasises immediate full passive extension, immediate partial weight-bearing, graduated functional exercise and progressive strengthening gives the best outcomes.', 'DeLee ch. 37, guidelines and systematic reviews.'], ['Choose exercises for proprioception, dynamic stability and neuromuscular control, not strength only.', 'DeLee ch. 37.'], ['Female athletes: more genu valgum, less relative hamstring strength, a more extended landing knee, hip and trunk weakness. Address these in every patient.', 'DeLee ch. 37.']],
    allow: ['Full passive extension', 'Partial weight-bearing', 'Quadriceps activation and progressive functional exercise'], avoid: ['Letting a flexion contracture settle', 'Strength-only programmes', 'Ignoring hip and trunk control'],
    mistakes: [['Delaying extension work', 'Immediate full passive extension is part of the best-outcome protocols.', 'Start at once and check at every visit.'], ['Strength only', 'Control of landing and cutting is part of prevention.', 'Add proprioception and neuromuscular training.'], ['Ignoring the hip', 'Hip and trunk weakness add valgus.', 'Include hip abduction and external rotation exercises.']],
    phases: [['Early', 'Full passive extension, partial weight-bearing, quadriceps activation: setting, straight leg raises, hip work.', 'DeLee ch. 37; Table 37-9 category A.'], ['Intermediate', 'Squats and single-leg training, flexibility, balance on one leg.', 'DeLee ch. 37, Table 37-9 B and C.'], ['Advanced', 'Strength, power and endurance; more challenging balance and perturbation.', 'DeLee ch. 37, Table 37-9 D to F.'], ['Return', 'Isolate the hard parts of the sport or job and train them in detail.', 'DeLee ch. 37, return-to-activity phase.']],
    fig: F_KNEE, facts: [['Proprioceptive and balance training improves joint position sense, muscle strength, perceived function and hop tests.', 'DeLee ch. 37, advanced phase.']], verify: ['Brace use, graft-specific limits and exact weeks are not in this chapter. See the arthroscopy ACL rehab page.', 'Female injury-rate figures are quoted in the chapter from other studies and were not checked.'], links: KN_LINKS
  }),
  mk({
    id: 'rehab-path-pcl-guide', title: 'PCL Reconstruction: What to Advise', place: 'rehabPathLower',
    summary: 'After PCL reconstruction: partial weight-bearing in a hinged brace locked in extension, quadriceps work, no active flexion for 8 weeks, squats and lunges only in 0 to 60 degrees',
    aliases: ['PCL reconstruction rehab', 'PCL protocol', 'posterior cruciate rehab', 'brace locked in extension', 'posterior tibial sag', 'quadriceps for PCL'],
    tagline: 'More conservative than ACL. Locked in extension, quadriceps do the work, hamstrings stay quiet for 8 weeks.',
    stats: [['Locked', 'Hinged long-leg brace locked in extension', 'op', 'DeLee ch. 37, PCL reconstruction.'], ['8 weeks', 'No active knee flexion', 'warn', 'DeLee ch. 37.'], ['0\u201360\u00b0', 'Range for squats, leg press, step-ups, lunges', 'op', 'DeLee ch. 37.']],
    look: [['Is the brace on and locked while walking? It keeps the tibia reduced.', 'DeLee ch. 37: reduces posterior tibial sag and forces on the PCL.'], ['Is the patient doing active hamstring curls or sitting with the heel pulled in?', 'Our reading: active flexion is avoided for 8 weeks.']],
    act: [['Partial weight-bearing in the locked brace. Quadriceps setting and straight leg raises early in the extended knee immobiliser.', 'DeLee ch. 37.'], ['Keep squat, press, step-up and lunge work within 0 to 60\u00b0.', 'DeLee ch. 37.']],
    flags: [['Hamstring contraction can pull the tibia back and stretch the graft.', 'DeLee ch. 37.'], ['A posterolateral corner injury needs its own protocol. See the arthroscopy pages.', 'Our reading: DeLee ch. 37 mentions the corner structures benefit from the same brace.']],
    numbers: ['Active flexion avoided for 8 weeks', 'Exercise range 0\u201360\u00b0', 'Mainstay: quadriceps strength'],
    key: [['PCL rehab needs to be more conservative than ACL rehab.', 'DeLee ch. 37.'], ['The PCL is the primary restraint to posterior drawer and a secondary restraint to external rotation. Tension rises with knee flexion under posterior load.', 'DeLee ch. 37.'], ['Quadriceps strengthening counteracts posterior tibial subluxation.', 'DeLee ch. 37.']],
    allow: ['Partial weight-bearing in the locked brace', 'Quadriceps setting and straight leg raises', 'Squats and lunges in 0\u201360\u00b0'], avoid: ['Active knee flexion for 8 weeks', 'Deep flexion under load', 'Walking with the brace unlocked'],
    mistakes: [['Starting hamstring curls early', 'The hamstrings pull the tibia back.', 'Avoid active flexion for 8 weeks.'], ['Deep squats', 'More flexion raises posterior shear.', 'Stay in 0\u201360\u00b0.'], ['Using the ACL protocol', 'PCL rehab is deliberately slower.', 'Use this protocol and the surgeon\u2019s.']],
    phases: [['Early', 'Locked brace, partial weight-bearing, quadriceps setting, straight leg raises. Avoid active flexion.', 'DeLee ch. 37.'], ['After 8 weeks', 'Active flexion may begin as the surgeon allows. Squats, press, step-ups and lunges in 0\u201360\u00b0.', 'DeLee ch. 37.'], ['Advanced', 'Strength, balance and control as for the knee menu, inside the stated ranges.', 'DeLee ch. 37, Table 37-9.'], ['Return', 'Surgeon-led criteria.', 'DeLee ch. 37; ch. 98 notes no standard criteria exist.']],
    fig: F_KNEE, verify: ['The chapter gives no week for unlocking the brace or reaching full weight-bearing. Ask the surgeon.', 'Multiligament and posterolateral corner protocols are on the arthroscopy rehab page.'], links: KN_LINKS
  }),
  mk({
    id: 'rehab-path-patellofemoral-guide', title: 'Patellofemoral Pain: What to Advise', place: 'rehabPathLower',
    summary: 'For anterior knee pain without surgery: strengthen the hip, trunk and quadriceps together, since no single treatment is best',
    aliases: ['patellofemoral pain syndrome rehab', 'anterior knee pain exercises', 'runner knee exercises', 'PFPS hip strengthening', 'kneecap pain exercises', 'patellofemoral rehab'],
    tagline: 'Anterior knee pain is a hip and quadriceps problem as much as a knee problem. Use a multi-part programme.',
    stats: [['Hip', 'Weak abduction and external rotation are common', 'op', 'DeLee ch. 37, patellofemoral considerations.'], ['Multi-part', 'No single treatment is best', 'info', 'DeLee ch. 37.'], ['Quadriceps', 'Restore balance at the knee', 'info', 'DeLee ch. 37.']],
    look: [['Does the knee fall inwards on a single-leg squat or step-down?', 'DeLee ch. 37: hip internal rotation and knee valgus raise lateral patellofemoral forces.'], ['Hip abduction and external rotation strength against the other side.', 'DeLee ch. 37.']],
    act: [['Strengthen the hip, pelvis and trunk, restore quadriceps balance, and correct alignment.', 'DeLee ch. 37: best outcomes with these combined.'], ['Use activation, squat, single-leg and control exercises from the knee menu, pain free.', 'DeLee ch. 37, Table 37-9.']],
    flags: [['Locking, giving way or an effusion is not simple PFPS. Examine and image.', 'Our reading: DeLee ch. 37 deals with the rehab of the pain syndrome only.'], ['Pain on squatting deeper than the pain-free range: stay shallower.', 'DeLee ch. 36: exercises should be pain free.']],
    numbers: ['Hip, trunk and quadriceps together', 'Pain-free ranges', 'No single best intervention'],
    key: [['Patellofemoral pain syndrome is one of the most common knee disorders seen in sports rehab.', 'DeLee ch. 37.'], ['Impaired control at the hip, pelvis and trunk affects patellofemoral movement and loads in several planes.', 'DeLee ch. 37.'], ['Gluteal strengthening is stressed, with better function and less pain reported.', 'DeLee ch. 37.']],
    allow: ['Hip abduction and external rotation strengthening', 'Quadriceps work in pain-free ranges', 'Single-leg control training'], avoid: ['Painful deep loaded flexion', 'Quadriceps work alone', 'Single-treatment thinking'],
    mistakes: [['Quadriceps exercises only', 'Hip weakness raises the load on the patella.', 'Add hip and trunk work.'], ['Deep squats through pain', 'Exercises must be pain free.', 'Shorten the range and build up.'], ['Promising one cure', 'The chapter says no single intervention is the most effective.', 'Plan a multi-part programme and review.']],
    phases: [['Start', 'Activation: quadriceps setting, straight leg raises, side-lying hip abduction and external rotation, standing hip abduction.', 'DeLee ch. 37, Table 37-9 A.'], ['Then', 'Squats and single-leg exercises in pain-free ranges; watch the knee alignment.', 'DeLee ch. 37, Table 37-9 B and C.'], ['Advanced', 'Bridging and hip hinge variations; balance and perturbation training.', 'DeLee ch. 37, Table 37-9 D to F.'], ['Back to activity', 'Isolate and train the hard parts of the activity.', 'DeLee ch. 37.']],
    fig: F_KNEE2, verify: ['Taping, bracing, injection and surgery options are not in this chapter.', 'The chapter lists no sets, loads or timing.'], links: KN_LINKS
  }),
  mk({
    id: 'rehab-path-ucl-guide', title: 'UCL Reconstruction (Elbow): What to Advise', place: 'rehabPathUpper',
    summary: 'After ulnar collateral ligament reconstruction: full extension first, hinged brace 30 to 100 degrees, motion unrestricted by week 6, no external rotation work early, pronator and wrist flexor training',
    aliases: ['UCL reconstruction rehab', 'Tommy John rehab', 'ulnar collateral ligament elbow protocol', 'thrower elbow rehab', 'elbow brace 30 to 100', 'valgus elbow instability rehab', 'elbow ligament surgery rehab'],
    tagline: 'Win full extension first. Then build the muscles that resist valgus: the forearm pronators and wrist flexors.',
    stats: [['30\u2013100\u00b0', 'Brace arc after the splint', 'op', 'DeLee ch. 37, UCL reconstruction.'], ['Week 6', 'Goal: full, unrestricted elbow motion', 'op', 'DeLee ch. 37.'], ['+5\u00b0 / +10\u00b0', 'Extension and flexion gained each week', 'info', 'DeLee ch. 37.']],
    look: [['Is full extension returning? It is the main goal of the acute phase.', 'DeLee ch. 37.'], ['Is the patient avoiding valgus load, including external rotation work?', 'DeLee ch. 37.']],
    act: [['Move from the posterior splint to a hinged brace set at 30 to 100\u00b0 of flexion, then widen it each week.', 'DeLee ch. 37.'], ['Train wrist flexors and forearm pronation. Use rhythmic stabilisation drills in different arm positions.', 'DeLee ch. 37, Table 37-8.']],
    flags: [['External rotation exercises are withheld for the first 6 weeks to protect the medial elbow from valgus load.', 'DeLee ch. 37.'], ['Weeks and return-to-throwing steps beyond week 6 are not in this chapter. Use the surgeon\u2019s protocol.', 'Our reading of DeLee ch. 37.']],
    numbers: ['Brace 30 to 100\u00b0, widened +5\u00b0 extension, +10\u00b0 flexion a week', 'Unrestricted motion by week 6', 'No external rotation work for 6 weeks'],
    key: [['The aim of surgery is to restore the ligament that resists valgus force on the medial elbow.', 'DeLee ch. 37.'], ['The pronator and wrist flexor group helps protect the medial elbow against valgus force in throwing.', 'DeLee ch. 37.'], ['Elbow protocols vary little by diagnosis: know which tissue to protect and which motions to avoid.', 'DeLee ch. 37.']],
    allow: ['Splint then hinged brace', 'Weekly increases in motion', 'Wrist flexor and pronation training', 'Rhythmic stabilisation'], avoid: ['External rotation exercise for 6 weeks', 'Valgus loading', 'Pushing motion faster than the weekly steps'],
    mistakes: [['Chasing flexion before extension', 'Full extension is the first goal of the acute phase.', 'Gain extension first, in the weekly steps.'], ['Training only the shoulder and biceps', 'The pronator and wrist flexor group is the key medial stabiliser in throwing.', 'Add wrist flexor and pronation training.'], ['Starting external rotation work early', 'It adds valgus load to the repair for the first 6 weeks.', 'Withhold it until week 6.']],
    phases: [['Acute (to about week 6)', 'Posterior splint, then a hinged brace allowing 30 to 100\u00b0. Add 5\u00b0 of extension and 10\u00b0 of flexion each week to unrestricted motion at week 6. No external rotation exercises.', 'DeLee ch. 37.'], ['After motion is back', 'Dynamic stability: wrist flexor and pronation training, rhythmic stabilisation drills in several positions, then total-arm strength.', 'DeLee ch. 37, Table 37-8.']],
    fig: ['rh-ex-elbow-2', 'Elbow complex outline, part 2: triceps, forearm supination and pronation, wrist motions and rhythmic stabilisation.', DELEE_TABLE(37, CH, '37-8 (continued)', '394')],
    verify: ['The chapter gives the acute phase only. No week for return to throwing is given.', 'Other elbow operations (tennis elbow, fractures, stiff elbow) are not covered here.'], links: [['/topic/rehab-ex-elbow-guide', 'Elbow exercise menu', 'Each exercise: how, what it trains, when'], ['/topic/rehab-orders-guide', 'Rehab orders', 'How to write motion and weight-bearing']]
  }),
  mk({
    id: 'rehab-path-ankle-sprain-guide', title: 'Lateral Ankle Sprain and Instability: What to Advise', place: 'rehabPathLower',
    summary: 'Early motion, then strength and balance for the whole leg, with extra peroneal (evertor) training for an unstable ankle',
    aliases: ['ankle sprain rehab', 'lateral ankle sprain exercises', 'chronic ankle instability rehab', 'peroneal strengthening', 'balance board ankle', 'ankle proprioception training', 'recurrent ankle sprain'],
    tagline: 'Do not rest the ankle. Move it early, then train balance and the peroneals, and strengthen the whole leg, not only the ankle.',
    stats: [['Early', 'Range of motion first', 'ok', 'DeLee ch. 37, ankle.'], ['Balance', 'Proprioception lost after sprain', 'warn', 'DeLee ch. 37: well documented.'], ['Evertors', 'Extra training for an unstable ankle', 'op', 'DeLee ch. 37.']],
    look: [['Is there a repeat sprain or a feeling of giving way? Add evertor training.', 'DeLee ch. 37.'], ['Can the patient balance on one leg? Proprioception is lost after a sprain.', 'DeLee ch. 37.']],
    act: [['Start motion early, then progress to dynamic stability exercises.', 'DeLee ch. 37.'], ['Pick from each group: activation, gastrosoleus, single-leg, balance and neuromuscular control.', 'DeLee ch. 37, Table 37-10.']],
    flags: [['A sprain that keeps recurring needs proprioception and evertor work, not more rest.', 'Our reading of DeLee ch. 37.'], ['Fractures, syndesmosis and tendon injuries are not covered by this chapter.', 'DeLee ch. 37.']],
    numbers: ['Four exercise groups: activate, gastrosoleus, single-leg, balance', 'Pick 1 to 2 gastrosoleus, 2 to 3 single-leg and 2 to 3 balance exercises', 'Train the whole leg'],
    key: [['Most programmes start early motion and then progress exercise to improve dynamic ankle stability.', 'DeLee ch. 37.'], ['Strength and balance training are the most prescribed strategies to prevent sprains.', 'DeLee ch. 37.'], ['Evertor strengthening uses bands or cuff weights, open chain, in eversion.', 'DeLee ch. 37.'], ['Include the whole lower limb chain, and move to functional ground-based work.', 'DeLee ch. 37, summary.']],
    allow: ['Early range of motion', 'Band or cuff eversion work', 'Single-leg training', 'Balance and perturbation training'], avoid: ['Prolonged rest', 'Training only the ankle', 'Returning to sport without balance work'],
    mistakes: [['Treating a sprain with rest and strapping alone', 'Proprioception is lost and needs training.', 'Add balance exercises early.'], ['Ankle-only exercises', 'The chapter stresses training the whole lower limb chain.', 'Add single-leg and hip exercises.'], ['Ignoring the peroneals in a repeat sprain', 'Evertor training is advised for an unstable ankle.', 'Add band eversion work.']],
    phases: [['Early', 'Range of motion, activation of the lower leg and ankle muscles.', 'DeLee ch. 37, ankle.'], ['Intermediate', 'Gastrosoleus training, single-leg exercises, evertor band work, proprioception.', 'DeLee ch. 37, Table 37-10.'], ['Advanced', 'Functional ground-based work, sport and work specific training.', 'DeLee ch. 37, ankle summary.']],
    fig: ['rh-ex-ankle', 'Ankle complex outline: band or cuff training in all planes, gastrosoleus, single-leg, and proprioceptive and neuromuscular control.', DELEE_TABLE(37, CH, '37-10', '399')],
    verify: ['The chapter gives no weeks, no weight-bearing rule and no criteria for return to sport after a sprain.', 'Grading of the sprain and when to image or operate are not in this chapter.'], links: [['/topic/rehab-ex-ankle-guide', 'Ankle exercise menu', 'Each exercise: how, what it trains, when'], ['/topic/rehab-fx-ankle-guide', 'Ankle fracture aftercare', 'If it is a fracture']]
  }),
];
