import { APLEY_FIG as APLEY, CAMPBELL_HIP_FIG as CAMPBELL } from '../courtesy';
import { cards, dodont, facts, fig, ifthen, link, pack, pearl, quickFig, rec, remember, sequence, table, warn } from './kit';

export const thrFixation = pack({
  id: 'thr-fixation-guide', title: 'Cemented or Cementless THR?', place: 'hipSurgery', updated: '2026-12-23',
  summary: 'Two ways to hold a hip in bone. Who gets which, what the registries say, and how each one fails',
  aliases: ['cemented vs cementless', 'cemented vs uncemented', 'hybrid THR', 'reverse hybrid', 'osseointegration', 'press fit', 'bone ingrowth', 'ongrowth', 'uncemented hip', 'fixation THR', 'stress shielding', 'thigh pain', 'periprosthetic fracture cementless'],
  badges: ['AAOS 2023', 'Campbell', 'Khanuja 2022', 'Apley'],
  basis: 'AAOS hip OA guideline (2023) · Campbell ch. 3, pp. 186–195 · Khanuja et al. 2022 · Apley 10th ed. ch. 19',
  tagline: 'Cement holds from the first hour. Bone holds for life, if it grows. Ask how good the bone is and how long it must last.',
  stats: [
    ['Older', 'Cemented stem (AAOS, moderate)', 'op', 'In older adults it lowers the risk of a fracture around the stem.'],
    ['Younger', 'Cementless stem and cup', 'ok', 'Series in patients under 50 show no stem revised for loosening at 20 years (Campbell).'],
    ['3 months', 'Until bone holds a cementless part', 'info', 'Until then it depends only on the press fit you gave it.'],
    ['Cup', 'Mostly cementless at any age', 'info', 'The socket is hard to keep dry, and cemented cups have not improved much over the years.']
  ],
  look: ['Cortex: thick or thin? Canal: funnel or stovepipe?', 'Age, falls, tumour, irradiation, heart and lungs.'],
  act: [
    ['Over 75 or thin bone: choose a cemented stem.', 'Registries show fewer revisions for fracture in this group.'],
    ['Cementless: accept only a stem that does not sink and does not turn.', 'More than a tiny movement grows scar, not bone.'],
    ['Cement: tell the anaesthetist before you put it in.', 'Pressure can drop within minutes in frail patients.']
  ],
  flags: [
    ['Frail patient with heart and lung disease: cement needs a plan.', 'Wash, dry, vent, watch the pressure. It is still often the better choice, because a fracture is worse.'],
    ['Pain in the thigh a year after a cementless stem: look for loosening.', 'It may be only a stiff stem, but you must prove that.']
  ],
  numbers: ['UK registry at 8 years: taper slip 97.9%, composite beam 97.5% still in place (Khanuja 2022).'],
  key: [
    ['Cement is grout, not glue.', 'It fills the gaps and locks into the holes of the bone. It does not stick.'],
    ['Cementless has two steps: tight today, grown tomorrow.', 'You give the first step. The bone gives the second.'],
    ['Hybrid: cementless cup, cemented stem.', 'It takes the best of both for an older patient.'],
    ['Reverse hybrid: cemented cup, cementless stem.', 'Used mostly in some northern European units.'],
    ['Cemented stems fail late and slowly. Cementless stems fail early or hardly ever.', 'Early: fracture and sinking. If bone has grown in, loosening is rare.'],
    ['The best fixation is the one your team does every week.', 'Differences between good methods are small. Differences between good and poor technique are large.']
  ],
  glance: [
    cards('Four mixes', ['Layers', 'All cemented', 'Old, low demand, lower cost', 'info'], ['CheckCircle2', 'All cementless', 'Young, good bone', 'ok'], ['Scale', 'Hybrid', 'Older, active', 'op'], ['RefreshCw', 'Reverse hybrid', 'Special cases', 'info']),
    sequence('How bone grows in', 'Press fit', 'Clot', 'Young bone', 'Bridges at the coat', 'Strong bone'),
    dodont(['Decide on the film, before theatre', 'Have both systems in the room', 'Wire a weak calcar early'], ['Cementless in a stovepipe canal by habit', 'Cement on a wet bed', 'Change the method because a tray is missing'])
  ],
  mistakes: [
    ['Cementless stem in an 82-year-old with thin bone', 'Fracture at surgery or in the first months.', 'Cemented stem, good technique.'],
    ['Poor cementing in a young patient', 'Loosens in the second decade.', 'Cementless in good bone, or first class cementing.'],
    ['Reading a thin line under a taper slip shoulder as loosening', 'Unneeded revision.', 'One to two millimetres of sinking in the first two years is how it works.']
  ],
  from: 'AAOS 2023; Campbell ch. 3, pp. 186–195; Khanuja 2022; Apley pp. 563–565.',
  refs: ['aaos-hip-oa-2023', 'campbell-2021-ch3', 'khanuja-2022-stems', 'apley10-ch19', 'pennington-2013'],
  verify: [
    'AAOS 2023 was read as an infographic: a cemented stem “can be considered” in older adults, moderate evidence.',
    'The age of 75 is the group discussed in Campbell. It is not a fixed border.',
    'Reverse hybrid in northern Europe is general knowledge. No source was opened for it.',
    'The table on failure is our summary.'
  ],
  parts: [
    { id: 'compare', title: 'Side by side', blocks: [
      table('Cemented and cementless', ['', 'Cemented', 'Cementless'], [
        ['Holds', 'At once', 'Press fit now, bone after about three months'],
        ['Best bone', 'Thin, wide canal', 'Strong, funnel canal'],
        ['Time in theatre', 'Longer', 'Shorter'],
        ['Danger today', 'Cement reaction', 'Crack of the femur'],
        ['Danger later', 'Loosening', 'Fracture, stress shielding, thigh pain'],
        ['Antibiotic', 'Can be mixed in', 'None'],
        ['Removal', 'Cement must come out', 'Hard if bone has grown in']
      ], 'Campbell ch. 3; Khanuja 2022; Apley ch. 19.'),
      fig('apley-19-48-cemented-stems', 'Cemented. (a) Composite beam, “sit up and stay”. (b) Taper slip, “slip and slide”.', APLEY('19.48', '564')),
      quickFig('apley-19-49-uncemented-tha', 'Cementless hip: porous cup, tapered stem with a coat at the top, ceramic head.', APLEY('19.49', '565')),
      rec('AAOS 2023', 'A cemented femoral stem can be considered in older adults, for a lower risk of fracture around the implant.', 'aaos-hip-oa-2023', 'Moderate')
    ] },
    { id: 'who', title: 'Who gets which?', blocks: [
      ifthen('Choose', [
        ['Under 65, good bone', 'All cementless', 'Bone growth can last for decades.'],
        ['65 to 75', 'Look at the canal and the cortex', 'Bone matters more than the birthday.'],
        ['Over 75, or a neck fracture', 'Cemented stem', 'Fewer fractures.'],
        ['Dorr C at any age', 'Cemented stem', 'A stem that fills this canal would be huge and stiff.'],
        ['Metastasis or irradiated bone', 'Cement', 'Bone may not grow in.'],
        ['Narrow or twisted canal', 'Cementless, small or modular', 'There is no room for a good mantle.']
      ], 'Our summary of Campbell ch. 3, pp. 186–195, AAOS 2023 and Khanuja 2022.'),
      fig('camp-hip-3-3-dorr', 'Bone first. A strong funnel, B in between, C thin stovepipe.', CAMPBELL('3.3', '181')),
      fig('camp-hip-3-109', 'Measure the cortex 10 cm below the lesser trochanter: outer width (a) minus canal (b), divided by a. The smaller the number, the thinner the bone.', CAMPBELL('3.109', '258')),
      pearl('Put the decision on the plan: “cementless, change to cement if it turns”. Then both sets are in the room.')
    ] },
    { id: 'fail', title: 'How each one fails', blocks: [
      table('Failure', ['Type', 'When', 'You see'], [
        ['Cementless, early', 'Weeks to months', 'Sinking, thigh pain, crack'],
        ['Cementless, late', 'Years', 'Thin upper bone (stress shielding), fracture after a fall'],
        ['Cemented composite beam', 'Years', 'Dark line between cement and bone, broken cement, sinking'],
        ['Cemented taper slip', 'Years', 'Fracture of the femur around the stem'],
        ['Cemented cup', 'Second decade', 'Line all around, cup turns']
      ], 'Campbell ch. 3; Khanuja 2022. Our summary.'),
      fig('camp-hip-3-4-stress-shielding', 'Stress shielding: the stem carries the load, and the bone at the top becomes thin.', CAMPBELL('3.4', '182')),
      facts(
        ['Thin upper bone looks bad but usually gives no trouble.', 'It makes a later revision harder.'],
        ['A cementless stem that sinks a little in the first weeks and then stops can still grow in.', 'One that goes on sinking will not. So compare films, do not judge one.']
      ),
      warn('Any stem, any type: new pain after good years means film, CRP and a clear answer. Not only tablets.'),
      remember(['OLD bone, CEMENT', 'Thin or wide: cement the stem.'], ['STILL and CLOSE', 'Bone grows only into a stem that is still and touches bone.']),
      link('/topic/cementing-guide', 'Cementing: the complete guide'),
      link('/topic/thr-stem-guide', 'Six shapes of cementless stem'),
      link('/classifications/gruen', 'Gruen zones', 'Where is the line?')
    ] }
  ]
});
