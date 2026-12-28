import { APLEY_FIG as APLEY } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, otTips, p, pack, pearl, quickFig, rec, sequence, table, warn } from './kit';

export const advNeckFemur = pack({
  id: 'adv-neck-femur-guide', title: 'Neck of Femur Fracture: Fix, Half Hip or THR', place: 'hipAdvanced', updated: '2026-12-23',
  summary: 'Which fracture to fix and which to replace, half hip against THR, cement, approach, dual mobility, and what to do when a half hip hurts',
  aliases: ['NOF', 'neck of femur', 'femoral neck fracture', 'hip fracture arthroplasty', 'hemiarthroplasty', 'bipolar', 'unipolar', 'Austin Moore', 'Thompson', 'HEALTH trial', 'WHiTE 5', 'cemented hemi', 'conversion of hemiarthroplasty', 'acetabular erosion', 'Garden'],
  badges: ['AAOS 2021', 'NICE CG124', 'HEALTH trial', 'WHiTE 5'],
  basis: 'AAOS hip fracture guideline 2021 · NICE CG124 · HEALTH 2019 · WHiTE 5 2022 · Campbell ch. 3 · Apley ch. 30',
  tagline: 'Old and displaced: replace, with cement, within a day or two, and let the patient stand on it the next morning.',
  stats: [
    ['43% / 6%', 'Failed after screws / after replacement, displaced, elderly', 'danger', 'Rogmark: 450 patients, quoted in Campbell.'],
    ['Same', 'Second operations at 2 years, THR against half hip', 'info', 'HEALTH: 1,495 patients. 7.9% against 8.3%.'],
    ['4.7% / 2.4%', 'Dislocated, THR / half hip', 'warn', 'HEALTH trial. A little better function is paid for with this.'],
    ['0.5% / 2.1%', 'Femur broke around a cemented / uncemented half hip', 'op', 'WHiTE 5: 1,225 patients.']
  ],
  look: [
    ['Displaced or not, on both views?', 'It decides if the head can live. The side view often shows the tilt.'],
    ['How did the patient walk last week? Clear mind?', 'It decides between half hip and THR.']
  ],
  act: [
    ['Operate on the day of admission or the day after.', 'NICE. AAOS says within 24 to 48 hours.'],
    ['Cemented stem.', 'Soft wide bone. Better quality of life at 4 months and fewer broken femurs.'],
    ['Full weight from day one.', 'A frail patient cannot walk with half weight. The order “partial” means staying in bed.']
  ],
  flags: [
    ['Pain, normal film, cannot walk: MRI.', 'A hidden fracture can slip later.'],
    ['Say “cement now” to the anaesthetist.', 'Pressure can fall when cement goes in.']
  ],
  numbers: ['Blood: transfuse without symptoms only at 8 g/dL or lower (AAOS).', 'Head dies in about 30% of displaced and 10% of undisplaced fractures (Apley).'],
  key: [
    ['Young patient: save the head. Old patient: save the walking.', 'A young person will outlive a replacement. An old person may not survive a second operation.'],
    ['THR only for the fit walker.', 'In the trial the gain in function was real but too small for most patients to feel in 2 years.'],
    ['Avoid the posterior approach for a half hip.', 'Dislocation is almost three times more likely than from the side (61,487 patients).']
  ],
  glance: [
    sequence('First day', 'Pain block', 'Warm, hydrate, blood tests', 'Fix what can be fixed fast', 'Theatre', 'Sit and stand'),
    cards('Choose', ['Settings', 'Screws', 'Not displaced, or young', 'info'], ['CircleDot', 'Half hip', 'Frail, displaced', 'ok'], ['CircleDot', 'THR', 'Fit walker, or bad joint', 'warn'], ['Shield', 'Dual mobility', 'THR at high risk', 'info']),
    dodont(['Block before the ward', 'Cement', 'Bone treatment and fall check before discharge'], ['Skin traction', 'Wait for a perfect blood test', 'Partial weight in the frail'])
  ],
  mistakes: [
    ['Screws in a displaced fracture at 80 “because it is smaller”', 'Nearly half need a second operation.', 'Replace.'],
    ['Uncemented stem in soft bone', 'Four times the odds of a broken femur.', 'Cement, with the safety steps.'],
    ['Neck cut by eye', 'Short neck and lost offset: slack muscles, limp, dislocation.', 'Template the healthy side. Compare neck length and offset with it on the trial.']
  ],
  from: 'AAOS 2021; NICE CG124; HEALTH 2019; WHiTE 5 2022; Robertson and Wood 2018.',
  refs: ['aaos-hip-2021', 'nice-cg124', 'health-2019', 'white5-2022', 'cemented-hemi-2024', 'hemi-review-2018', 'dementia-dm-2019', 'dm-fnf-2025', 'campbell-2021-ch3', 'apley10-ch30', 'ao-hemi'],
  verify: [
    'AAOS finds no best approach for replacement after a fracture. NICE and Robertson and Wood advise against the posterior approach because of dislocation. Both are shown.',
    'HEALTH included only patients who walked without help before the fracture. It says nothing about the frail.',
    'Dual mobility in fractures: dislocation is lower than with a standard THR, second operations are not. Most studies are not randomised. The trial in dementia had only 60 patients.',
    'One pooled study (13 studies, 2021) found shorter surgery and fewer infections without cement. The newer and larger WHiTE 5 trial and AAOS favour cement.'
  ],
  parts: [
    { id: 'decide', title: 'Fix, half or total?', refs: ['aaos-hip-2021', 'nice-cg124', 'health-2019', 'apley10-ch30', 'campbell-2021-ch3'], blocks: [
      p('The blood to the head runs up along the neck. When the fracture is displaced these vessels tear. That is why screws work in the undisplaced one and fail in the old displaced one.'),
      ifthen('Decide', [
        ['Not displaced on both views', 'Three screws or a sliding screw', 'In the very frail a replacement may still be the safer single operation.'],
        ['Displaced, young', 'Exact reduction and fixation, urgently', 'If you cannot reduce it closed, open it.'],
        ['Displaced, old, walks outside with at most a stick, clear mind, expected to live on independently over 2 years', 'THR', 'NICE criteria. All of them.'],
        ['Displaced, old, all others', 'Cemented half hip', 'One shorter operation, less dislocation.'],
        ['Hip already worn, rheumatoid, or weeks old', 'THR', 'A metal head on bad cartilage hurts.']
      ], 'NICE CG124; Apley ch. 30; Campbell ch. 3.'),
      rec('AAOS 2021', 'Displaced fracture in an older adult: replacement is recommended over fixation.', 'aaos-hip-2021', 'Strong'),
      table('Half hip or THR: HEALTH trial, 2 years', ['', 'THR', 'Half hip'], [
        ['Second operation', '7.9%', '8.3%'],
        ['Dislocation or instability', '4.7%', '2.4%'],
        ['Serious medical event', '41.8%', '36.7%'],
        ['Died', '14.3%', '13.1%'],
        ['Function (WOMAC)', '6 points better', 'Difference people notice starts at 9']
      ], 'HEALTH Investigators, NEJM 2019.'),
      facts(['Look at the second year.', 'In year one THR had slightly more second operations. In year two it was the half hip, because the cartilage starts to wear. So long life expectancy speaks for THR.'])
    ] },
    { id: 'fix', title: 'If you fix it', refs: ['apley10-ch30'], blocks: [
      fig('apley-30-10-garden-alignment', 'Is the reduction good? Anterior view: bone lines meet the medial shaft at 160 degrees (155 to 180 accepted). Side view: one straight line.', APLEY('30.10', '889')),
      fig('apley-30-11-screw-fixation', 'Three parallel screws: one low on the strong medial neck, two higher, anterior and posterior.', APLEY('30.11', '889')),
      facts(
        ['Lowest screw enters above the lower edge of the lesser trochanter.', 'A hole below it is where the femur breaks.'],
        ['Not reduced: do not fix.', 'Position is the strongest thing you control.'],
        ['After screws, watch for 18 months.', 'The head can collapse late.']
      ),
      link('/topic/thr-special-hips-guide', 'Failed screws: how to change to a THR')
    ] },
    { id: 'half', title: 'The half hip', refs: ['hemi-review-2018', 'white5-2022', 'cemented-hemi-2024', 'aaos-hip-2021', 'nice-cg124', 'campbell-2021-ch3', 'ao-hemi'], blocks: [
      quickFig('hemi-wjo-1-types', 'A, one-piece head. B, bipolar: a second joint inside the head. C, stem without cement. D, with cement.', 'Courtesy: Robertson GA, Wood AM. World J Orthop 2018;9(11):235-244, Figure 1. CC BY-NC.'),
      table('Three choices', ['Choice', 'Take', 'Reason'], [
        ['Head', 'One-piece is enough', 'Bipolar shows less wear at 1 year, no difference later, and costs more'],
        ['Stem', 'Cemented', 'Quality of life better at 4 months, 0.5% against 2.1% broken femurs'],
        ['Approach', 'Lateral or anterior', 'Posterior: odds of dislocation 2.6 to 2.9']
      ], 'Robertson and Wood 2018; WHiTE 5 (2022). The steps below follow the AO Surgery Reference.'),
      rec('AAOS 2021', 'Cemented stems are recommended for replacement after a neck fracture.', 'aaos-hip-2021', 'Strong'),
      how(
        ['Measure the removed head', 'The new one is the same size.', 'Then turn a trial head by hand in the socket: it must sit and glide.'],
        ['Keep labrum and capsule, look at the cartilage', 'Bad cartilage: change to a THR now.', 'Labrum and capsule add stability after a half hip.'],
        ['Take all bone pieces out of the socket', '', 'AO: small pieces must not stay in the joint.'],
        ['Cut the neck as templated', 'From the hollow below the trochanter to the calcar. Then length and offset on trial.', 'Its height sets the leg length and the tension of the muscles.'],
        ['Wash, dry, vent, cement', 'Tell the anaesthetist first.', 'Marrow pressed into the veins causes the drop in pressure.'],
        ['Repair the capsule and tendons', '', 'After a posterior approach: capsule and short rotators back to the bone.']
      ),
      link('/topic/cementing-guide', 'Cementing and cement reaction')
    ] },
    { id: 'thr', title: 'If you do a THR', refs: ['campbell-2021-ch3', 'dementia-dm-2019', 'dm-fnf-2025'], blocks: [
      p('It is not the same THR as for arthritis. The hip was supple a week ago, and the bone is thin.'),
      facts(
        ['From 8% to 2% dislocations.', 'One unit did it by moving from the posterior to the anterolateral approach (372 fractures).'],
        ['Posterior approach anyway? Large head and full repair.', 'A small series had no dislocation with both.'],
        ['Dual mobility lowers dislocation.', 'Pooled studies against standard THR agree on that. Second operations were not fewer.']
      ),
      table('Dementia and displaced fracture: small randomised trial', ['', 'Dual mobility THR', 'Bipolar half hip'], [
        ['Patients', '30', '30'],
        ['Dislocated in 1 year', '0', '5 (16.6%)'],
        ['Deaths, second operations, stay', 'No difference', 'No difference'],
        ['Time in theatre', 'Longer', 'Shorter']
      ], 'Iorio 2019.'),
      link('/topic/adv-dual-mobility-guide', 'Dual mobility cup')
    ] },
    { id: 'around', title: 'Around the operation', refs: ['nice-cg124', 'aaos-hip-2021', 'apley10-ch30'], blocks: [
      table('The first two days', ['Do', 'Guideline'], [
        ['Nerve block and simple painkillers before surgery', 'AAOS, strong'],
        ['No traction on the leg', 'AAOS, strong'],
        ['Surgery today or tomorrow', 'NICE; AAOS moderate'],
        ['Spinal or general: both are right', 'AAOS, strong'],
        ['Tranexamic acid', 'AAOS, strong'],
        ['Clot prevention', 'AAOS, strong'],
        ['Out of bed the day after, then daily', 'NICE'],
        ['Shared care with a physician for the elderly', 'AAOS, strong']
      ], 'AAOS 2021; NICE CG124.'),
      warn('Do not let “fit for surgery” become a reason for waiting. Correct low blood, sugar, heart failure and blood thinners in hours, not days.'),
      pearl('One broken hip is a warning for the next. Bone treatment and a fall check belong in the discharge letter.')
    ] },
    { id: 'later', title: 'Half hip that hurts later', refs: ['apley10-ch30', 'campbell-2021-ch3', 'hemi-review-2018'], blocks: [
      p('In active patients the metal head wears through the cartilage. Apley quotes up to 66% with erosion in the active and independent. Groin pain on starting to walk is typical.'),
      ifthen('Work-up', [
        ['Any pain', 'Infection first: ESR, CRP, aspirate', 'The only cause that changes the whole plan.'],
        ['Groin pain, joint space gone', 'Erosion: change to a THR', 'The stem may stay if it is firm, in good position and takes a separate head.'],
        ['Thigh pain, uncemented stem', 'Loose stem or a crack', 'Compare with the first film.'],
        ['Dislocated twice', 'Look for a wrong position, then think of dual mobility', 'A second closed reduction does not remove the cause.']
      ], 'Apley ch. 30; Campbell ch. 3. Order put together by us.'),
      otTips('Our summary from Campbell ch. 3 (failed hip surgery and revision).',
        ['Bring the old operation note', 'Head and taper sizes differ from maker to maker.'],
        ['Expect the dislocation risk of a revision', 'Large head or dual mobility ready.'])
    ] },
    { id: 'which', title: 'Which one, and when', blocks: [
      ifthen('Which one, and when', [
        ['Not displaced', 'Screws or sliding screw', 'In the very frail, a replacement can be the safer single operation.'],
        ['Displaced, young', 'Reduce exactly and fix, urgently', 'If it cannot be reduced closed, open it.'],
        ['Displaced, old, walks outside with at most a stick, clear mind, expected to live on independently over 2 years', 'THR', 'NICE criteria; all must be met. The HEALTH trial showed no big gap to a half hip at 2 years.'],
        ['Displaced, old, anything else', 'Cemented half hip', 'One-piece head is enough; side or front approach.'],
        ['Worn hip, rheumatoid, or weeks old', 'THR', 'A metal head on bad cartilage hurts.'],
        ['Dementia and displaced', 'Not settled', 'One small trial (60 patients) favoured dual mobility for dislocation; deaths and re-operations did not differ. Too small to decide.']
      ], 'NICE CG124; AAOS 2021; Apley ch. 30; Campbell ch. 3; HEALTH 2019. Same as the page, in one place.')
    ] }
  ]
});
