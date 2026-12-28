import { CAMPBELL_FIG as KNEE, CAMPBELL_HIP_FIG as HIP, INSALL_FIG as INSALL } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, otTips, p, pack, pearl, quickFig, remember, sequence, table, warn } from './kit';

export const fixationPrinciples = pack({
  id: 'fixation-principles-guide', title: 'How an Implant Gets Firm', place: 'implantScience', updated: '2026-12-23',
  summary: 'Cement holds today. Bone holds in three months, if you give it a tight bed and no movement. When to use which, in hip and knee',
  aliases: ['fixation principles', 'cemented vs cementless', 'press fit', 'line to line', 'osseointegration', 'micromotion', '150 micron', 'bone ingrowth', 'hybrid fixation', 'reverse hybrid', 'hybrid TKR', 'cementless knee', 'primary stability', 'secondary stability', 'interlock', 'metaphyseal fixation', 'cones and sleeves', 'three-point fixation', 'spot welds'],
  badges: ['Campbell', 'Insall & Scott', 'Kohli 2021'],
  basis: 'Campbell (2021) ch. 3 and 7 · Insall & Scott 6th ed. ch. 143 and 144 · Kohli et al., Scientific Reports 2021',
  tagline: 'Bone grows into a part that sits still. It builds scar around a part that moves.',
  stats: [
    ['Under 40 µm', 'Movement of hip stems that had grown in', 'ok', 'Measured after death (in Kohli 2021). Half the width of a hair.'],
    ['About 150 µm', 'Movement of a stem that had not grown in', 'danger', 'The famous limit of 150 comes from few early studies. The 2021 review says: there is no single magic number. Less is better.'],
    ['1–2 mm', 'Cup larger than the last reamer', 'info', 'The bone is stretched like a rubber ring and grips the rim. More than this breaks the socket or stops the cup from going down.'],
    ['13% against 3%', 'Early knee revisions for a cementless part that never grew in, against loose cement', 'warn', 'Fehring, 440 revisions. Old designs. It explains why cement is still the standard in the knee.']
  ],
  look: ['Bone: strong or thin?', 'Is the bed whole, dry and flat?', 'Does the trial move when you push it?'],
  act: [
    ['No movement on the table, or change the plan.', 'Bone never makes a wobbly part firm. It makes a scar.'],
    ['Doubt about the bone? Use cement.', 'Cement does not need living bone. It needs clean, dry, open bone.']
  ],
  flags: [
    ['Cementless knee: the tibia is the weak spot.', 'The femur sits like a cap on five cuts. The tray sits on a flat table and can lift.'],
    ['Irradiated bone, tumour, severe osteoporosis: do not wait for ingrowth.', 'Dead or diseased bone does not grow.']
  ],
  numbers: ['Biological fixation: about 3 months.', 'Pores: 100 to 400 µm.'],
  key: [
    ['Cement is strong in pressure, weak in pull.', 'So the shape of the stem should press the cement, not tear it.'],
    ['First hold is made by you, second hold by the bone.', 'Primary stability comes from shape, friction and screws. Secondary stability from ingrowth.'],
    ['Cement can only get weaker with the years. Ingrowth can last.', 'This is why young patients get cementless hips.'],
    ['Even a thin gap can stay soft.', 'A gap of more than 50 to 150 µm can fill with scar and not with bone (Vajapey 2024). So a cementless bone cut must be more exact than a cemented one. Cement hides small faults, press fit does not.']
  ],
  glance: [
    cards('Three ways to hold', ['Droplet', 'Cement', 'Holds in 12 minutes', 'ok'], ['Anchor', 'Press fit', 'Holds now, bone later', 'info'], ['Bolt', 'Screws, stems, cones', 'Extra help', 'op']),
    sequence('Cementless: how it gets firm', 'Exact bed', 'Tight fit', 'No movement', 'New bone in the pores', 'Firm for decades'),
    dodont(['Test the trial with a finger', 'Protect weak fixation with crutches', 'Coat all around'], ['Hope that a loose part will grow in', 'Hammer a cup that is much too large', 'Cement on a wet, sclerotic surface'])
  ],
  mistakes: [
    ['Accepting a stem that still turns a little', 'Thigh pain, sinking, revision within two years.', 'One size up, another shape, or cement. Decide now.'],
    ['Cementless tray on soft or uneven bone', 'It rocks. The medial anterior edge sinks.', 'Push each edge of the trial with one finger. If the other side lifts, cement it.'],
    ['Smooth, hard, sclerotic bone under cement', 'Cement lies on it like paint and peels off.', 'Drill small holes, wash with pulse, dry, press.']
  ],
  from: 'Campbell ch. 3, pp. 183–195 and 210; ch. 7; Insall & Scott ch. 143 and 144; Kohli 2021.',
  refs: ['campbell-2021-ch3', 'campbell-2021-ch7', 'insall-6e-ch143', 'insall-6e-ch144', 'kohli-2021-micromotion', 'vajapey-2024', 'antiresorptive-tka-2026', 'bone-health-2025', 'denosumab-revision-2026'],
  verify: [
    'Bisphosphonate numbers are pooled figures from the FP-UCBM Knee Study Group systematic review (level IV, high heterogeneity). Single studies range from 0.7 to 2.9%. The fracture effect is called inconclusive by the authors.',
    'Micromotion: Kohli and colleagues reviewed the animal and human studies in 2021. The averages were 112 µm for implants that grew in and 349 µm for those that did not, with a wide overlap. The human figure comes from one study after death.',
    'Cementless knees: old series with bad designs pull the numbers down. Newer porous trays do better, but follow-up is shorter.',
    'Gap size: Vajapey 2024 (review) gives 50 to 150 µm as the limit for bare metal, and says that a hydroxyapatite coat can bridge gaps up to 400 µm. Your trial must sit flat, with no gap you can see.',
    '“12 minutes” is an average setting time. It depends on the cement and the room. See the cementing guide.'
  ],
  parts: [
    { id: 'cement', title: 'Cement: a lock, not a glue', blocks: [
      p('Cement runs into the small holes of spongy bone and sets hard. Like a key in thousands of locks. Clean, dry, open bone gives many locks. Blood, fat and polished bone give none.'),
      facts(
        ['Two ideas for a cemented hip stem.', 'Composite beam: rough stem, stuck to the cement for ever. Taper slip: polished stem that sinks a little and presses the cement tighter.'],
        ['Do not mix the two ideas.', 'A rough stem that comes loose grinds the cement to powder. A polished stem with a collar cannot sink.'],
        ['Good at once.', 'Full load on the same day.']
      ),
      fig('camp-hip-3-30', 'A plastic cup for cement: grooves for grip, small pegs to keep the cement 3 mm thick everywhere.', HIP('3.30', '194')),
      quickFig('insall-143-1-cemented-22-years', 'Cemented knee after 22 years. No line, no loose part.', INSALL('143.1', '1573')),
      link('/topic/cementing-guide', 'Cementing: the complete guide', 'Clock, canal, pressure, cement reaction')
    ] },
    { id: 'press', title: 'Press fit: the first three months', blocks: [
      p('You make a bed that is a little too small. The bone is stretched and grips the part. Now it must sit still, until new bone has grown into the surface.'),
      how(
        ['Cup', 'Ream to bleeding bone. Shell 1 to 2 mm larger.', 'Grip comes from the rim, not from the floor.'],
        ['Stem', 'Shape decides: wedge, cylinder or cone.', 'A wedge grips on top, a cylinder over its whole length, a cone where the canal narrows.'],
        ['Knee', 'Flat, exact cuts. Pegs, keel or screws.', 'A tray must not rock, not lift, not slide.'],
        ['Test', 'Pull, twist and push the trial.', 'The whole bone should move with it.'],
        ['Afterwards', 'If the hold was not perfect: crutches for six weeks.', 'Less load, less movement.'])
      ,
      quickFig('camp-hip-3-5', 'Cup: strain near the rim holds it. Strain deeper in the bowl pushes it out. So the rim must be tight, not the floor.', HIP('3.5', '183')),
      fig('camp-hip-3-32', 'A, porous shell with holes for screws. B, inside, the lock for the liner.', HIP('3.32', '195')),
      fig('insall-143-2-ingrowth-failure', 'The beam runs exactly along the tray and shows a dark line: this cementless knee never grew in.', INSALL('143.2', '1575')),
      facts(
        ['How do you see that bone has grown in?', 'New bone bridges to the coat, no line around it, upper bone a little thinner because the load now goes through the stem.'],
        ['How do you see that it has not?', 'It sinks or turns, lines on both sides of the coat, a shelf of bone below the tip.']
      ),
      link('/topic/thr-postop-xray-guide', 'Fixed or loose on the film')
    ] },
    { id: 'knee', title: 'The knee: why cement still wins', blocks: [
      p('In the hip the choice is free. In the knee cement is the standard, and there are honest numbers behind it.'),
      table('Cemented and cementless knees', ['Source', 'Cement', 'No cement'], [
        ['Under 55 years, register, 14 years', '15.5% revised', '34.1% revised'],
        ['Same patient, one knee each, 14 years', 'Tray 100%', 'Tray 98%'],
        ['100 patients, randomised, 2 years', 'Same', 'Same, more lines on film'],
        ['Old porous design, 5 years', '–', '19% failed, all on the tibia']
      ], 'Insall & Scott ch. 143, pp. 1573–1574 and ch. 144, p. 1576.'),
      facts(
        ['Read the table like a detective.', 'Bad numbers come from old designs: metal-backed patellae, patches of coating, thin plastic. New trays are porous everywhere and do well so far.'],
        ['What cementless could give.', '15 to 20 minutes less in theatre, no loose cement bits, perhaps longer life in young patients.'],
        ['Hybrid knee: femur without, tibia with cement.', 'Results go both ways: 87 to 89% in two series, but in Norway better than all cement (96 against 94% at 11 years).']
      ),
      fig('campbell-7-30', 'A modern porous, printed tray without cement.', KNEE('7.30', '424')),
      fig('insall-144-7-cementless-femur', 'Cementless femur: the trial must touch bone everywhere.', INSALL('144.7', '1582')),
      link('/topic/tkr-cementing-closure-guide', 'Cementless tray in a picture'),
    ] },
    { id: 'choose', title: 'Which one today?', blocks: [
      table('Words on the consent form', ['Name', 'Cup or tray', 'Stem or femur'], [
        ['Cemented', 'Cement', 'Cement'],
        ['Cementless', 'No cement', 'No cement'],
        ['Hybrid hip', 'No cement', 'Cement'],
        ['Reverse hybrid hip', 'Cement', 'No cement'],
        ['Hybrid knee', 'Cement', 'No cement']
      ]),
      ifthen('Choose', [
        ['Hip, strong funnel bone', 'Cementless', 'Bone can hold for decades.'],
        ['Hip, over 75, thin cortex or neck fracture', 'Cemented stem', 'Fewer fractures around the stem.'],
        ['Knee, almost everyone', 'Cement'],
        ['Knee, young and heavy, perfect bone', 'Cementless is an option', 'With a proven porous tray.'],
        ['Big bone loss near the joint', 'Cone or sleeve deeper in the bone, plus stem', 'Go where the bone is good.'],
        ['Tumour or radiation', 'Cement']
      ], 'Campbell ch. 3 and 7; Insall & Scott ch. 143.'),
      table('Weak bone: does a bone drug help the implant?', ['Question', 'What the studies show'], [
        ['How common?', 'About 1 in 4 joint patients has osteoporosis, 4 in 10 have osteopenia'],
        ['Bisphosphonate after TKR', 'Fewer revisions: 1.5% against 2.3% (any cause), 1.1% against 2.5% (aseptic). Observational data, low certainty (FP-UCBM Knee Study Group review)'],
        ['Bisphosphonate and fractures', 'Inconclusive: 0.7% against 0.5% around the implant, and the studies disagree'],
        ['Denosumab around TKR', 'More revisions than alendronate in one registry (6.8% against 1.9%). Cause not proven']
      ], 'Wong 2025; Huffman 2026; Ciaffi 2026. All mostly registry data.'),
      pearl('Treat osteoporosis because the patient has osteoporosis. Do not promise that the drug saves the implant.'),
      fig('campbell-7-58', 'Bone lost near the joint? Hold further down. A porous cone fills the hole, the cement holds the tray to the cone.', KNEE('7.58', '452')),
      otTips('Campbell ch. 3, pp. 183 and 210; Insall & Scott ch. 144; our own wording.',
        ['One finger on the edge', 'Press the anterior, posterior, medial and lateral edges of the trial tray. Any lift on the other side means no press fit.'],
        ['Change of sound', 'The blow gets higher and stops moving the part: it is seated. One more blow breaks bone.'],
        ['Shell does not go down', 'Look through the holes. Ream again by 1 mm. Do not hit harder.'],
        ['Keep the bone of the reamers', 'It fills small holes posterior to the cup.']),
      warn('A crack that opens during press fit is not a detail. Take the part out, look, wire it, and only then go on.'),
      pearl('Ask yourself before you close: would I hang from it? If not, change it now.'),
      remember(['SNUG, STILL, THEN STRONG', 'Tight bed, no movement, bone does the rest.']),
      link('/topic/thr-fixation-guide', 'Hip: cemented or cementless')
    ] }
  ]
});
