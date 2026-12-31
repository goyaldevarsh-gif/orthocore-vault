import type { Pack } from './kit';
import { ifthen } from './kit';
import { mk } from './rehab-pathology';

const L = (to: string, label: string, sub: string): [string, string, string] => [to, label, sub];

const HIP_FROM = 'Stastny P et al. Strengthening the gluteus medius using various bodyweight and resistance exercises. Strength Cond J 2016;38(3):91\u2013101 (PMC4890828); Moore D, Semciw AI, Pizzari T. Systematic review and meta-analysis of therapeutic exercises that generate the highest muscle activity in gluteus medius and minimus segments. Int J Sports Phys Ther 2020;15(6):856\u2013881 (PMC7727410). Open-access papers read through PMC; source to confirm.';
const BACK_FROM = 'Dimitrijevi\u0107 V et al. Pain and disability therapy with stabilization exercises in patients with chronic low back pain: a meta-analysis. Healthcare (Basel) 2025;13(9):960 (PMC12072060), CC BY. Open-access paper read through PMC; source to confirm.';
const FOOT_FROM = 'Boonchum H et al. Home stretching programme for plantar fasciitis. J Musculoskelet Neuronal Interact 2020;20(3):411\u2013420 (PMC7493445), CC BY-NC-SA 4.0; Boob MA, Phansopkar P, Somaiya KJ. Comprehensive physiotherapy rehabilitation protocol of plantar fasciitis: a case report. Cureus 2024;16(1):e51585, CC BY 4.0. Open-access papers read through PMC; source to confirm.';

export const REHAB_EXERCISE_B_PACKS: Pack[] = [
  mk({
    id: 'rehab-ex-hip-guide', title: 'Hip Exercise Menu: What to Prescribe for the Abductors', place: 'rehabExLower', badge: 'Open-access papers, source to confirm', basis: 'Stastny 2016 (Strength Cond J) and Moore 2020 (Int J Sports Phys Ther), both open access', from: HIP_FROM, refs: ['stastny-2016-gmed', 'moore-2020-gmed'],
    summary: 'Which exercises load the gluteus medius and minimus: bridge, side-lying abduction, side-step, step-up, split squat, and when to progress',
    aliases: ['hip abductor exercises', 'gluteus medius exercises', 'hip strengthening menu', 'Trendelenburg exercises', 'glute med weakness', 'hip exercises after surgery', 'hip abduction weakness', 'single leg bridge', 'clam exercise', 'side step with band', 'hip ki kamzori ki exercise'],
    tagline: 'Weak hip abductors drop the pelvis in walking. Pick exercises by how hard the muscle works: start with the easy ones, progress to single-leg and resisted work.',
    stats: [
      ['Papers', 'Two open-access reviews, no book chapter', 'warn', 'Neither DeLee ch. 37 nor our other books list hip exercises. Source to confirm.'],
      ['>10%', 'Hip abduction strength deficit worth treating', 'info', 'Stastny 2016: a deficit above 10% between sides, or an abduction to adduction ratio under 90%, is a marker of weakness.'],
      ['Isometric first', 'Standing isometric abduction loads the muscle with low joint stress', 'ok', 'Moore 2020 lists standing isometric hip abduction for anterior and posterior segments.']
    ],
    look: [
      ['Does the pelvis drop on the opposite side when the patient stands on one leg, or does the trunk lean over the hip when walking?', 'Our reading: the usual bedside sign of abductor weakness.'],
      ['What side-to-side difference in hip abduction strength is there? A deficit above 10% counts as weak.', 'Stastny 2016.']
    ],
    act: [
      ['Choose one exercise from each level: easy (side-lying or isometric abduction, bridge), moderate (side-step, step-up), hard (single-leg squat, lunge, single-leg bridge).', 'Moore 2020; Stastny 2016.'],
      ['Move up a level when the easier one is done without pelvic drop.', 'Our reading.']
    ],
    flags: [
      ['After hip surgery the surgeon\u2019s precautions come first. Check them before choosing any exercise.', 'Our reading.'],
      ['Pain in the groin or lateral hip that is sharp or worsens with the exercise: stop and review.', 'Our reading.']
    ],
    numbers: ['Deficit above 10% = weak', 'Abduction to adduction ratio under 90% = weak', 'No sets or reps are given by these papers as a prescription'],
    key: [
      ['The gluteus medius and minimus work hardest in single-leg weight-bearing tasks and in resisted side-stepping.', 'Moore 2020: single-leg bridge, lateral step-up, resisted side-step, side-lying abduction and the single-leg squat.'],
      ['Stastny grouped exercises by muscle activity: moderate (about 41 to 60% of maximum voluntary contraction) and high (above 60%). Loaded lunges and single-leg squats were in the higher group.', 'Stastny 2016.'],
      ['Exercise choice follows the muscle segment: the anterior, middle and posterior parts do not respond to the same exercise.', 'Moore 2020.']
    ],
    allow: ['Side-lying hip abduction', 'Bridge and single-leg bridge', 'Resisted side-step and lateral step-up'], avoid: ['Starting with single-leg squats in a patient who cannot hold a pelvic level', 'Ignoring surgical precautions', 'Painful ranges'],
    mistakes: [
      ['Giving the same clam exercise to everyone', 'The muscle works at different levels in different exercises, and the clam is low load.', 'Choose by level, from the menu, and progress.'],
      ['Skipping the strength check', 'Without a side-to-side comparison there is no baseline and no goal.', 'Test abduction on both sides and note the percentage.'],
      ['Starting hard exercises after hip surgery', 'Single-leg loading may break the surgeon\u2019s precautions.', 'Ask the operating surgeon, then progress from the easy level.']
    ],
    phases: [
      ['Level 1: low load', 'Standing isometric abduction, side-lying abduction, double-leg bridge.', 'Moore 2020; Stastny 2016.'],
      ['Level 2: moderate', 'Resisted side-step, lateral step-up, quadruped hip extension.', 'Moore 2020; Stastny 2016.'],
      ['Level 3: high', 'Single-leg bridge, single-leg squat, split squat, forward lunge with load on the opposite side, walking lunge, farmer\u2019s walk.', 'Moore 2020; Stastny 2016.'],
      ['Doses', 'Not stated as a programme in either paper. Ask the therapist to set sets, repetitions and weeks.', 'Moore 2020: details are per study.']
    ],
    fig: ['rh-ex-knee-2', 'Hamstring and glute exercises and balance work from the DeLee knee menu, as the nearest sourced figure; hip-specific figures are not taken from the open-access papers.', 'Courtesy: DeLee JC, Drez D Jr, Miller MD. Orthopaedic Sports Medicine 4e, chapter 37 (Johnson RM, Paine R), Table 37-9 (continued), p. 398.'],
    facts: [['Hip abductor weakness is graded by comparing the two sides and by the abduction to adduction ratio.', 'Stastny 2016.']],
    extra: [ifthen('Which one, and when', [
      ['Pain, early after injury or surgery, or cannot hold the pelvis level', 'Level 1: standing isometric abduction, side-lying abduction, double-leg bridge.', 'Moore 2020; Stastny 2016.'],
      ['Pelvis stays level on level 1 work', 'Level 2: resisted side-step, lateral step-up, quadruped hip extension.', 'Moore 2020.'],
      ['Needs more load, or athlete', 'Level 3: single-leg bridge, single-leg squat, split squat, loaded lunge. Highest activity group in Stastny 2016.', 'Stastny 2016.'],
      ['Hip surgery in the last weeks', 'Follow the surgeon\u2019s precautions first; use the hip rehab pages, not this menu.', 'Our reading.']
    ], 'Moore 2020; Stastny 2016. Source to confirm.')],
    verify: ['Source to confirm: both papers are open-access articles, read online, not a clinical guideline. Exercise tables in Stastny 2016 are images and were not readable; the exercise names come from the text and abstracts.', 'Stastny 2016 is marked CC BY-NC-ND on its page, so the text is paraphrased and no figure is copied.', 'No sets, repetitions, loads or weeks. No hip-specific figure was available. The figure shown is the knee menu.', 'Hip precautions after replacement, arthroscopy or fracture fixation: see the hip rehab pages, not this menu.'],
    links: [L('/topic/rehab-hip-tha-guide', 'Hip replacement rehab', 'Precautions and phases'), L('/topic/rehab-hip-arthroscopy-guide', 'Hip arthroscopy rehab', 'Phases'), L('/topic/rehab-ex-knee-guide', 'Knee exercise menu', 'Glute and hamstring work'), L('/topic/rehab-gait-guide', 'Gait', 'Trendelenburg gait')]
  }),
  mk({
    id: 'rehab-ex-foot-guide', title: 'Foot and Heel Exercise Menu: Plantar Fasciitis and Calf Tightness', place: 'rehabExLower', badge: 'Open-access papers, source to confirm', basis: 'Boonchum 2020 (J Musculoskelet Neuronal Interact) and Boob 2024 (Cureus), open access', from: FOOT_FROM, refs: ['boonchum-2020-pf', 'boob-2024-pf'],
    summary: 'Calf and plantar fascia stretches with hold times, eccentric calf raises, and foot-muscle strengthening for heel pain, with the dose each paper gives',
    aliases: ['plantar fasciitis exercises', 'heel pain exercises', 'calf stretch', 'plantar fascia stretch', 'towel stretch', 'eccentric calf raise', 'foot strengthening exercises', 'short foot', 'towel curl', 'heel pain home programme', 'edi ke dard ki exercise'],
    tagline: 'For heel pain, give a stretch routine that the patient can do daily at home, then add eccentric calf and foot-muscle work.',
    stats: [
      ['20\u201330 s', 'Hold each stretch; rest 10 s between', 'ok', 'Boonchum 2020: calf, soleus and plantar fascia stretches.'],
      ['3 weeks', 'Length of the stretch programme tested', 'op', 'Boonchum 2020: about 20 minutes a day, 5 days a week, for 3 weeks.'],
      ['4 weeks', 'Length of the case-report programme', 'info', 'Boob 2024: outcomes measured before and after 4 weeks.']
    ],
    look: [
      ['Is the pain worst with the first steps in the morning, and is the ankle dorsiflexion limited by a tight calf?', 'Our reading: classic plantar fasciitis pattern.'],
      ['Has the cause been settled? Heel pain may also be fat-pad, nerve or stress-fracture pain.', 'Our reading; see the plantar fasciitis topic.']
    ],
    act: [
      ['Teach three stretches: gastrocnemius (straight knee), soleus (bent knee) and plantar fascia (toes pulled up). Hold 20 to 30 seconds each.', 'Boonchum 2020.'],
      ['Add eccentric calf raises and towel curls with foot-muscle strengthening as pain settles.', 'Boob 2024, Table 1.']
    ],
    flags: [
      ['No improvement after a full programme, night pain, numbness or a swollen heel: review and image.', 'Our reading.'],
      ['Steroid or botulinum injections were part of the case report, not of the exercise protocol.', 'Boob 2024.']
    ],
    numbers: ['Hold 20 to 30 seconds, 10 seconds rest', '10 sets, about 20 minutes a day, 5 days a week, 3 weeks (Boonchum)', 'Eccentric calf raises 10 to 15 per day, intrinsic work 2 to 3 sets of 10 (Boob)'],
    key: [
      ['Stretch the gastrocnemius, the soleus and the plantar fascia as three separate exercises.', 'Boonchum 2020.'],
      ['Progress by week: standing on an inclined block in week 2, a step stretch with eccentric work in week 3.', 'Boonchum 2020.'],
      ['Strengthening menu from the case report: wall calf stretch (15 to 30 s, 2 to 3 sets a day), towel stretch, plantar fascia stretch (30 s), eccentric calf raises, towel curls and ball rolls (2 to 3 sets of 10), resistance band (10 to 15 reps), single-leg balance, wobble board.', 'Boob 2024, Table 1.']
    ],
    allow: ['Daily home stretching', 'Eccentric calf raises', 'Towel curls and foot-muscle work'], avoid: ['Stretching into sharp pain', 'Expecting a change in a few days', 'Running or jumping while pain is high'],
    mistakes: [
      ['Giving only a plantar fascia stretch', 'The calf is part of the problem and needs its own stretch.', 'Teach gastrocnemius, soleus and plantar fascia stretches.'],
      ['Stopping at 1 or 2 weeks', 'The tested programmes ran 3 to 4 weeks or more.', 'Set a 3 to 4 week review.'],
      ['Copying the case report as a protocol', 'It is one patient with injections and physiotherapy together.', 'Use it as a menu of exercise types, not as proof.']
    ],
    phases: [
      ['Week 1', 'Daily calf (gastrocnemius, soleus) and plantar fascia stretches, 20 to 30 s each.', 'Boonchum 2020.'],
      ['Week 2', 'Inclined block stretch.', 'Boonchum 2020.'],
      ['Week 3', 'Step stretch with eccentric work.', 'Boonchum 2020.'],
      ['Weeks 3 to 4+', 'Add eccentric calf raises, intrinsic foot strengthening, band work, balance and wobble board.', 'Boob 2024, Table 1.']
    ],
    fig: ['rh-ex-ankle', 'Ankle complex outline from the DeLee menu (calf, single-leg, balance); no foot-specific figure is taken from the open-access papers.', 'Courtesy: DeLee JC, Drez D Jr, Miller MD. Orthopaedic Sports Medicine 4e, chapter 37 (Johnson RM, Paine R), Table 37-10, p. 399.'],
    extra: [ifthen('Which one, and when', [
      ['First 1 to 2 weeks, morning heel pain', 'Gastrocnemius, soleus and plantar fascia stretches, 20 to 30 s each, daily.', 'Boonchum 2020.'],
      ['Week 2 to 3, stretches tolerated', 'Inclined block stretch, then step stretch with eccentric work.', 'Boonchum 2020.'],
      ['Pain settling, calf still weak', 'Eccentric calf raises and band work.', 'Boob 2024, Table 1.'],
      ['Weak arch or foot muscles', 'Towel curls, ball rolls, toe spreading; later balance and wobble board.', 'Boob 2024, Table 1.']
    ], 'Boonchum 2020; Boob 2024. Source to confirm.')],
    verify: ['Source to confirm: two open-access papers (one trial, one case report), read online. Not a guideline. Case report evidence is weak.', 'No figure of the stretches was copied; the figure shown is the DeLee ankle table.', 'Boonchum 2020 gives the dose for the stretch programme only. Boob 2024 gives sets and repetitions for strengthening only for some items.', 'Heel pain work-up, footwear, taping and injections are in the plantar fasciitis topic, not here.'],
    links: [L('/topic/plantar-fasciitis', 'Plantar fasciitis', 'Diagnosis and treatment'), L('/topic/rehab-ex-ankle-guide', 'Ankle exercise menu', 'Band, calf, balance'), L('/topic/rehab-orders-guide', 'Rehab orders', 'How to write the order')]
  }),
  mk({
    id: 'rehab-ex-back-guide', title: 'Back Exercise Menu: What to Prescribe for Chronic Low Back Pain', place: 'rehabExSpine', badge: 'Open-access meta-analysis, source to confirm', basis: 'Dimitrijevi\u0107 2025 meta-analysis of stabilisation exercises (Healthcare), open access', from: BACK_FROM, refs: ['dimitrijevic-2025-lbp'],
    summary: 'Stabilisation exercises for chronic low back pain: what types exist, how long and how often the trials ran, and when to send the patient back to the surgeon',
    aliases: ['back exercises', 'low back pain exercises', 'core stability exercises', 'lumbar stabilisation exercises', 'multifidus exercises', 'transversus abdominis', 'chronic low back pain exercise programme', 'back strengthening', 'kamar dard ki exercise', 'spine exercise menu'],
    tagline: 'For chronic low back pain without red flags, prescribe a supervised stabilisation programme for 4 to 12 weeks. Pick the types below and let the therapist set the details.',
    stats: [
      ['4\u201312 wk', 'Length of most programmes in the trials', 'op', 'Dimitrijevi\u0107 2025: studies ran 2 to 12 weeks.'],
      ['3 \u00d7 30\u201360 min', 'Session length and frequency in many trials', 'info', 'Dimitrijevi\u0107 2025.'],
      ['Meta-analysis', 'Stabilisation exercises reduced pain and disability', 'ok', 'Dimitrijevi\u0107 2025; certainty and effect size to be confirmed from the paper.']
    ],
    look: [
      ['Is the pain truly mechanical and chronic, with no red flags? Exclude fracture, infection, tumour, cauda equina and a progressive deficit first.', 'Our reading; see the spine topics.'],
      ['Is there leg pain, weakness or numbness? That is a different pathway.', 'Our reading.']
    ],
    act: [
      ['Prescribe a supervised stabilisation programme: core and lumbar stability (transversus abdominis, multifidus, diaphragm, pelvic floor), motor control, stretching including the hamstrings, then strengthening of back extensors, abdominals and glutes.', 'Dimitrijevi\u0107 2025.'],
      ['Set 4 to 12 weeks and review, using pain and disability scores.', 'Dimitrijevi\u0107 2025.']
    ],
    flags: [
      ['New leg weakness, saddle numbness, bladder or bowel change, fever, weight loss or night pain: urgent assessment, not exercise.', 'Our reading; see the spine emergency pages.'],
      ['Pain that rises through the programme or spreads down the leg: stop and review.', 'Our reading.']
    ],
    numbers: ['Programmes 2 to 12 weeks', 'About 3 sessions a week of 30 to 60 minutes', 'No loads or repetitions are given'],
    key: [
      ['The common exercise types are core stability, motor control, stretching and strengthening.', 'Dimitrijevi\u0107 2025.'],
      ['The trials describe programmes by type and by session length and frequency, not by exercise instructions.', 'Dimitrijevi\u0107 2025.'],
      ['This page covers the lumbar spine. Neck exercises are not covered because no opened source was found.', 'Our note.']
    ],
    allow: ['Supervised stabilisation work', 'Hamstring stretching', 'Gradual return to activity'], avoid: ['Bed rest', 'Exercise before red flags are excluded', 'Pushing through worsening leg pain'],
    mistakes: [
      ['Starting exercises before excluding red flags', 'A tumour, infection or cord compression is not treated by exercise.', 'Take the history and examine first.'],
      ['Writing "back exercises" without a type', 'The trials used four different kinds of exercise.', 'Name the type and the review date.'],
      ['Expecting a quick change', 'The programmes ran 4 to 12 weeks.', 'Review at 4 to 6 weeks, not in days.']
    ],
    phases: [
      ['Start', 'Core and lumbar stability: transversus abdominis, multifidus, diaphragm, pelvic floor. Add stretching, including the hamstrings.', 'Dimitrijevi\u0107 2025.'],
      ['Then', 'Motor control, then strengthening of back extensors, abdominals and glutes.', 'Dimitrijevi\u0107 2025.'],
      ['Review', 'At 4 to 12 weeks check pain and disability against the baseline.', 'Dimitrijevi\u0107 2025.']
    ],
    fig: ['rh-sp-graded-motion', 'Graded exposure to lumbar motion, from the spine surgery rehab review; the nearest sourced spine figure. No exercise figures were copied from the meta-analysis.', 'Courtesy: Haddas R, Remis A, et al. Therapeutic exercise following lumbar spine surgery: a narrative review. N Am Spine Soc J 2025;23:100620, Fig. 2. Open access, CC BY 4.0, https://pmc.ncbi.nlm.nih.gov/articles/PMC12268588/'],
    extra: [ifthen('Which one, and when', [
      ['Chronic mechanical back pain, no red flags', 'Stabilisation programme: core and lumbar stability first.', 'Dimitrijevi\u0107 2025.'],
      ['Tight hamstrings or stiff back', 'Add stretching, including the hamstrings.', 'Dimitrijevi\u0107 2025.'],
      ['Pain controlled, ready to progress', 'Motor control, then strengthening of back extensors, abdominals and glutes.', 'Dimitrijevi\u0107 2025.'],
      ['Leg weakness, saddle numbness, fever, night pain', 'Not an exercise problem. Urgent assessment.', 'Our reading.']
    ], 'Dimitrijevi\u0107 2025. Source to confirm.')],
    verify: ['Source to confirm: one open-access meta-analysis, read online, not a guideline. Effect size and certainty of evidence not recorded here.', 'The figure shown is from the fusion page and is only the nearest spine figure. Verify the figure name exists before release.', 'Neck exercises, McKenzie, Williams and yoga-based programmes are not covered.', 'After discectomy or fusion see the spine rehab pages.'],
    links: [L('/topic/rehab-spine-discectomy-guide', 'After discectomy', 'Phases'), L('/topic/rehab-spine-fusion-guide', 'After spinal fusion', 'Phases'), L('/topic/rehab-orders-guide', 'Rehab orders', 'How to write the order')]
  })
];
