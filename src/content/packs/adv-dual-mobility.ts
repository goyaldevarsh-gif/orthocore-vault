import { cards, dodont, facts, fig, how, ifthen, link, otTips, p, pack, pearl, quickFig, sequence, table, warn } from './kit';

const TIPS = (n: string) => `Courtesy: Neri T, Boyer B, Batailler C, et al. SICOT J 2020;6:17, Figure ${n}. CC BY 4.0.`;
const IPD = (n: string) => `Courtesy: Hermena S, Tawfeek W, Latimer P. Cureus 2021;13(11):e19858, Figure ${n}. CC BY.`;

export const advDualMobility = pack({
  id: 'adv-dual-mobility-guide', title: 'Dual Mobility Cup: When, How and What Goes Wrong', place: 'hipAdvanced', updated: '2026-12-23',
  summary: 'Who needs a dual mobility cup, one-piece or modular, how to test it on the table, and how to spot the small head that has left the ball',
  aliases: ['dual mobility', 'DMC', 'Bousquet cup', 'double mobility', 'tripolar', 'intraprosthetic dislocation', 'IPD', 'bubble sign', 'modular dual mobility', 'monoblock cup', 'piston sign', 'third articulation', 'bottle opener effect'],
  badges: ['EFORT 2019', 'SICOT-J 2020', 'Meta-analysis 2024', 'Rodríguez-Merchán'],
  basis: 'Blakeney 2019 (EFORT) · Neri 2020 (SICOT-J) · Saroha 2024 (meta-analysis) · French 2021 (metal wear)',
  tagline: 'A small head turns in a big plastic ball. The ball turns in a polished shell. The hip behaves as if it had one very large head.',
  stats: [
    ['0–2%', 'Dislocations after a first hip with dual mobility', 'ok', 'Range over the published series, also in patients at high risk.'],
    ['0.08', 'Odds of revision for dislocation against a normal cup, first hip', 'ok', 'Saroha 2024: eight comparative studies, none of them randomised. 1 would mean no difference.'],
    ['About equal', 'Bending before the neck hits, modular dual mobility against a standard large head', 'info', 'A 2025 laboratory comparison found 122 to 125 degrees in both (Prosthesis 2025;7:59). The idea that dual mobility always bends further may not hold for modular cups.'],
    ['0–0.3%', 'Small head leaves the ball, modern designs', 'warn', 'It was 2 to 4% in the first generation.']
  ],
  look: [
    ['High risk of dislocation? Weak abductors, fracture, nerve disease, stiff spine, revision.', 'These are the patients who gain. In a low-risk hip a normal cup with a large head does well.'],
    ['After any reduction: is the head in the centre of the shell?', 'An off-centre head means that the ball has stayed outside.']
  ],
  act: [
    ['Give more anteversion than you fear, not less.', 'The rim is large. If it stands out anteriorly it rubs the psoas.'],
    ['Smallest cup that holds well.', 'A big cup sticks out and rubs. It is close to the size of the patient’s own head.'],
    ['Reduce a dislocated one only asleep, relaxed and under X-ray.', 'A forced pull can lever the small head out of the ball.']
  ],
  flags: [['Head off centre plus a round shadow in the soft tissue: open surgery.', 'It is the plastic ball. It cannot be put back closed.']],
  numbers: ['Inner head 22 or 28 mm. Plastic ball usually 6 to 8 mm smaller than the shell.', 'Anterior approach series: mean anteversion 25 degrees or more.'],
  key: [
    ['Most movement is at the small joint. The big joint wakes up only when the neck touches the plastic.', 'So everyday wear is that of a small head, and stability is that of a large one.'],
    ['It protects from dislocation. It does not cure a badly placed cup.', 'The neck still hits, the plastic rim wears, and one day the small head comes out.'],
    ['Modular type: one more metal junction.', 'The cobalt-chrome liner sits in a titanium shell. If it is not seated fully it frets and sheds metal.']
  ],
  glance: [
    sequence('Three bearings', 'Head in ball', 'Neck on ball rim', 'Ball in shell'),
    cards('Think of it for', ['Activity', 'No abductors', 'Muscle cannot hold the hip', 'danger'], ['Zap', 'Neck fracture', 'No thick capsule', 'warn'], ['Lock', 'Stiff spine', 'Pelvis does not adapt', 'warn'], ['RefreshCw', 'Revision', 'Most for instability', 'info']),
    dodont(['Lock the head into the ball in the press', 'Pull on the ball before you reduce', 'Write “dual mobility” large in the notes'], ['Lever a closed reduction', 'Leave the anterior rim proud', 'Use a jumbo shell'])
  ],
  mistakes: [
    ['Accepting the film after a closed reduction because the hip “is in”', 'The metal head is in the shell, the plastic ball is in the muscle. It grinds the shell.', 'Check that the head is central. CT if in doubt.'],
    ['Modular liner not fully seated', 'Tilt, fretting and metal debris.', 'Clean and dry the shell, screw heads below the surface, look all around the rim.'],
    ['Using it to save a badly placed cup', 'It fails later, by rim wear.', 'Correct the position first.']
  ],
  from: 'Neri 2020; Blakeney 2019; Hermena 2021; French 2021.',
  refs: ['epinette-2019-dm', 'dm-tips-2020', 'dm-meta-2024', 'dm-modular-2023', 'dm-modular-armd-2021', 'dm-ipd-2021', 'rodriguez-merchan-revision-2015'],
  verify: [
    'Range of motion: a 2025 laboratory study (Prosthesis 7:59) found no larger range for modular dual mobility than for a standard large head. An earlier figure of +30 degrees could not be traced to a source and was removed.',
    'The strongest numbers come from comparative studies without randomisation. Surgeons choose dual mobility for high-risk hips, so real benefit may differ.',
    'Registry data are not all in favour: in the Australian registry, 5,669 first hips with dual mobility for arthritis had no lower revision rate than standard cups (quoted in Blakeney 2019).',
    'The 25-degree anteversion figure is one group’s habit with one design (Neri 2020), not a general rule.',
    'The first-generation cups had only 77% survival at 22 years in patients under 50. Newer plastics and shapes have shorter follow-up.'
  ],
  parts: [
    { id: 'idea', title: 'How it works and who needs it', refs: ['epinette-2019-dm', 'dm-meta-2024', 'rodriguez-merchan-revision-2015'], blocks: [
      p('Gilles Bousquet built it in France in 1974. He joined two ideas: a small head for low wear and a large ball for stability.'),
      quickFig('dm-epinette-2-bearings', 'Panel a: 1, ball in shell. 2, head in ball. 3, neck against the ball rim. The other panels show the ball following the neck.', 'Courtesy: Blakeney WG, Epinette JA, Vendittoli PA. EFORT Open Rev 2019;4:541-547, Figure 2. CC BY-NC.'),
      table('Against a normal cup', ['Question', 'Result', 'Source'], [
        ['First hip: revision for dislocation', 'Odds 0.08 (0.02 to 0.28)', 'Saroha 2024'],
        ['First hip: any revision', 'No clear difference', 'Saroha 2024'],
        ['Revision hip: revised again for dislocation', 'Odds 0.14 (0.04 to 0.53)', 'Saroha 2024'],
        ['First hip in a low-risk patient', 'No proven gain', 'Blakeney 2019']
      ]),
      ifthen('Who?', [
        ['Weak or missing abductors', 'Yes', 'There is no muscle to hold the head in.'],
        ['Displaced neck fracture, THR planned, dementia or fall risk', 'Good choice', 'The hip was mobile last week and the patient cannot follow rules.'],
        ['Fused lumbar spine, nerve disease', 'Good choice', 'The pelvis cannot adapt when sitting.'],
        ['Revision for instability', 'First thought', 'After other causes are corrected.'],
        ['Healthy, planned hip', 'Not needed', 'Dislocation is already rare and long-term data in the young are weaker.']
      ], 'Blakeney 2019; Rodríguez-Merchán ch. on instability. Second column is our summary.'),
      link('/topic/constraint-principles-guide', 'The stability ladder', 'Where dual mobility sits between a large head and a locked liner')
    ] },
    { id: 'types', title: 'One-piece or modular?', refs: ['dm-modular-2023', 'dm-modular-armd-2021', 'dm-tips-2020'], blocks: [
      table('Two families', ['', 'One-piece', 'Modular'], [
        ['Shell', 'Polished steel or cobalt-chrome inside, one block', 'Titanium shell plus a polished cobalt-chrome liner'],
        ['Screws through the dome', 'No. Some have pegs, hooks or plates', 'Yes'],
        ['Good for', 'Good bone, tight fit', 'Doubtful bone, revision, late change of mind'],
        ['Weak point', 'You cannot see if it is fully down', 'Extra metal junction: fretting']
      ], 'Moghnie 2023; French 2021.'),
      facts(
        ['Modular type: raised metal ions in about 8%, very high in about 2%.', 'French 2021, pooled. A true tissue reaction needing revision was rare: 0.3%.'],
        ['Use a ceramic head on it when you can.', 'It leaves out one more source of cobalt and chromium.'],
        ['Painful modular dual mobility: think of metal.', 'Same work-up as for a corroding taper: ions and a metal-reducing MRI.']
      ),
      fig('dm-tips-1-options', 'Choosing the shell by the bone that is left, from press-fit to a cup cemented into a cage.', TIPS('1')),
      link('/topic/thr-bearings-guide', 'Bearings and metal debris')
    ] },
    { id: 'do', title: 'Put it in', refs: ['dm-tips-2020'], blocks: [
      how(
        ['Ream small and vertical first', 'Clear the osteophytes around the fossa, then change to the true direction.', 'You find the floor and the true centre before you make the socket wide.'],
        ['Follow the transverse ligament', 'Lower edge of the reamer in line with it.', 'It gives the patient’s own anteversion.'],
        ['Choose the size by the removed head', 'About head size or slightly larger in arthritis. In a fracture 1 to 2 mm larger.', 'A big shell stands proud and hurts the psoas.'],
        ['No hold? Change the cup, not the size', 'Tripod type, or a modular shell with screws.', 'Upsizing removes the walls.'],
        ['Accept a small gap behind and above', 'Do not turn the cup to hide it.', 'It has no consequence. A turned cup does.'],
        ['Join head and ball on the table', 'Press until it locks. Pull and turn to prove it.', 'The lock is what keeps the small head in.'],
        ['Test', 'Bend to 90 and turn in. Stable beyond 45 degrees is good.', 'Same test as in a normal hip.']
      ),
      fig('dm-tips-2-exposure', 'Posterior approach. The cup lies in line with the transverse ligament.', TIPS('2')),
      fig('dm-tips-3-piston', 'Piston sign. Left, knee straight: a little play. Right, knee bent: the play has gone.', TIPS('3')),
      pearl('Knee straight: the ball may glide a little. Knee bent: no glide. If there is play in both, the hip is too short or lacks offset.'),
      otTips('Neri 2020.',
        ['Anterior approach: release the femur first', 'Without it the femur pushes the reamer.'],
        ['Retractor in the teardrop', 'Too high on the anterior wall it injures the psoas tendon.'],
        ['Test in extension and outward rotation too', 'That is where a hip goes out anteriorly.']
      )
    ] },
    { id: 'ipd', title: 'When the small head leaves the ball', refs: ['dm-ipd-2021', 'dm-tips-2020', 'rodriguez-merchan-revision-2015'], blocks: [
      p('Intraprosthetic dislocation exists only in dual mobility. The metal head slips out of the plastic and then rubs on the shell.'),
      fig('dm-ipd-3-eccentric', 'Head off centre in the shell. In a normal hip you would think of wear. Here the ball is gone.', IPD('3')),
      fig('dm-ipd-2-bubble', '“Bubble sign”: the plastic ball lies in the soft tissue (arrows).', IPD('2')),
      table('Three ways (Philippot)', ['Type', 'Cause'], [
        ['1', 'Rim of the plastic worn by the neck'],
        ['2', 'Outer joint blocked by scar or bone, so the rim takes all the movement'],
        ['3', 'Cup has loosened']
      ], 'Quoted in Hermena 2021. A fourth, made by us: the closed reduction.'),
      warn('Closed reduction can cause it. The rim of the shell holds the ball while you pull the head out, like a bottle opener. In one study it happened in 71% of attempts.'),
      how(
        ['Before you pull', 'Read the operation note. Is it dual mobility?', 'The films may look like a normal large head.'],
        ['Theatre, asleep, muscles fully relaxed', 'Gentle, under X-ray, no levering.', 'The soft pull keeps head and ball together.'],
        ['Film after', 'Head central? No bubble?', 'If unsure, CT.'],
        ['Ball outside', 'Open revision: find the ball, new ball and head, and change every damaged or loose part.', 'It can have moved far from the joint. Plan with a CT.']
      ),
      ifthen('Whole hip dislocated, ball still on the head', [
        ['First time', 'Reduce as above, look for the cause'],
        ['Twice, or large gluteal loss', 'Removable hip spica with the knee free for one month (Neri 2020)'],
        ['Still unstable', 'Muscle transfer']
      ], 'Neri 2020, Table 5.'),
      link('/topic/adv-abductor-guide', 'Muscle transfer for lost abductors'), link('/topic/instability-dislocation-guide', 'Dislocated joint: first steps')
    ] },
    { id: 'revision', title: 'In revision', refs: ['dm-tips-2020', 'rodriguez-merchan-revision-2015', 'dm-meta-2024'], blocks: [
      table('What the bone allows', ['Bone', 'Dual mobility option'], [
        ['Good rim', 'Press-fit or modular shell'],
        ['Weak rim', 'Tripod cup, or hook and plates'],
        ['Cage or ring needed', 'Cup made for cement, cemented into the cage'],
        ['Old shell firmly fixed, right position', 'Cup for cement inside the old shell']
      ], 'Neri 2020.'),
      facts(
        ['Leave 4 to 6 mm between the cage and the cup that you cement in.', 'The cement needs a real layer to hold.'],
        ['Avoid a jumbo dual mobility shell.', 'The rim is high and polished. A large one rubs on psoas and bone.'],
        ['After a two-stage exchange for infection it helped too.', 'Dislocation risk was more than three times lower in the series quoted by Rodríguez-Merchán.']
      ),
      link('/topic/adv-cup-bone-loss-guide', 'Cup with little bone left')
    ] }
  ]
});
