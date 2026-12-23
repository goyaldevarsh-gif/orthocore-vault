import { APLEY_FIG as APLEY, CAMPBELL_FIG as KNEE, CAMPBELL_HIP_FIG as HIP, INSALL_FIG as INSALL } from '../courtesy';
import { cards, dodont, facts, fig, ifthen, link, p, pack, pearl, quickFig, remember, sequence, table } from './kit';

export const comparativeAnatomy = pack({
  id: 'comparative-anatomy-guide', title: 'Hip and Knee, Side by Side', place: 'implantScience', updated: '2026-12-23',
  summary: 'One is a ball held by bone, the other a pair of rockers held by ligaments. This single difference explains almost everything in THR and TKR',
  aliases: ['comparative anatomy', 'hip versus knee', 'THR versus TKR', 'difference between hip and knee replacement', 'joint reaction force', 'body weight', 'congruent joint', 'constraint natural joint'],
  badges: ['Campbell', 'Insall & Scott', 'Apley'],
  basis: 'Campbell (2021) ch. 3 and 7 · Insall & Scott 6th ed. ch. 1 and 20 · Apley 10th ed. ch. 5',
  tagline: 'The hip is held by its shape. The knee is held by its ligaments.',
  stats: [
    ['2.6–3.0×', 'Body weight on a hip, standing on one leg', 'info', 'Measured inside patients with instrumented implants (Campbell). The abductors must balance the body on a short lever, so they add their own pull.'],
    ['Up to 10×', 'Body weight on a hip when running or jumping', 'danger', 'This is why impact sport is discouraged after a replacement.'],
    ['60–70%', 'Of the knee load goes through the inner side', 'warn', 'The line of load passes slightly inside the middle of the knee. So the inner side wears first.'],
    ['5–15%', 'Not happy after a joint replacement, more often a knee', 'warn', 'Apley. The knee has a more complicated movement and thin cover. It is harder to copy.']
  ],
  look: ['Hip: where is the cup, and where is the centre?', 'Knee: are the ligaments whole, and is the leg straight?'],
  act: [
    ['Hip: think position.', 'Cup angle, stem turn, offset and length. The soft tissue follows.'],
    ['Knee: think balance.', 'The bone cuts are quick. Equal gaps make the result.']
  ],
  flags: [
    ['A hip that fails early mostly dislocates. A knee that fails early mostly gets infected, stiff or loose in the ligaments.', 'Shape against ligaments again.']
  ],
  numbers: ['Hip lever: body 2.5 to muscle 1. In arthritis up to 4 to 1.', 'Knee joint line: 3 degrees tilted to the line of load.'],
  key: [
    ['Skin over the knee is the only thing between the implant and the world.', 'The hip has a thick coat of muscle. So a wound problem is much more dangerous in the knee.'],
    ['Pain from the hip is often felt in the knee.', 'The obturator and femoral nerves supply both. Always examine the hip of a painful knee.'],
    ['Three bones make a knee, two make a hip.', 'The patella adds a third joint, with its own problems: tracking, wear and fracture.'],
    ['A hip can be put right by the surgeon’s eye and a guide. A knee needs a feeling hand too.', 'Ligament tension cannot be seen on a film.']
  ],
  glance: [
    cards('In one look', ['CircleDot', 'Hip', 'Ball in a deep socket', 'info'], ['Link', 'Knee', 'Rockers on a table, four ligaments', 'op'], ['Anchor', 'Hip fails', 'By jumping out', 'danger'], ['MoveHorizontal', 'Knee fails', 'By bad balance', 'danger']),
    sequence('Same way of thinking for both', 'Straight limb', 'Right position', 'Balanced soft tissue', 'Firm fixation', 'Test movement'),
    dodont(['Examine hip, knee and spine together', 'Plan leg length and alignment on one long film'], ['Use hip habits in a knee', 'Forget the patella'])
  ],
  mistakes: [
    ['Operating on the knee when the hip is the cause', 'The knee is replaced and the pain stays.', 'Turn the hip in flexion before you look at the knee film. Loss of inward turning? Film the hip.'],
    ['Replacing a knee first when the hip on the same side is also destroyed', 'The leg line and rehabilitation are planned around a stiff, crooked hip.', 'As a rule the hip goes first.'],
    ['Expecting a TKR to feel like a THR', 'Disappointment, although the operation went well.', 'Say it before surgery: many hips are forgotten, many knees are felt.']
  ],
  from: 'Campbell ch. 3, pp. 179–182 and ch. 7; Insall & Scott ch. 1 and 20; Apley pp. 93–102.',
  refs: ['campbell-2021-ch3', 'campbell-2021-ch7', 'insall-6e-ch1', 'insall-6e-ch20', 'apley10-ch5', 'apley10-ch20'],
  verify: [
    'The share of load on the inner side (60 to 70%) is the same figure as on our knee biomechanics page. It changes with the bow of the leg and with each step.',
    '“Hip first, then knee” is a common teaching rule. No trial was opened for it.',
    'Unhappy patients: 5 to 15% is from Apley (2018). Other sources give up to 20% for the knee.'
  ],
  parts: [
    { id: 'shape', title: 'Shape against ligaments', blocks: [
      p('Take the hip apart and the bones still fit: a ball in a cup. Take the ligaments off a knee and nothing holds. Two round condyles stand on an almost flat table.'),
      table('Side by side', ['', 'Hip', 'Knee'], [
        ['Type', 'Ball and socket', 'Hinge that also turns and slides'],
        ['What holds it', 'Bone, labrum, capsule', 'ACL, PCL, MCL, LCL, menisci'],
        ['Movement', 'Three axes, one centre', 'The centre wanders with bending'],
        ['Joints inside', 'One', 'Three: inner, outer, patella'],
        ['Cover', 'Thick muscle', 'Skin and thin fat'],
        ['Blood supply at risk', 'Femoral head', 'Skin and patella'],
        ['Nerve at risk', 'Sciatic', 'Common peroneal']
      ], 'Our own summary of Campbell ch. 3 and 7 and Insall & Scott ch. 1.'),
      quickFig('camp-hip-3-1-lever-arms', 'The hip is a seesaw. The body has the long arm (B), the abductors have the short arm (A).', HIP('3.1', '179')),
      fig('insall-20-1', 'The knee in bending. The coloured contact spots move back, on the outer side more than on the inner side.', INSALL('20.1', '330')),
      pearl('One sentence for the exam: the hip rotates around one point, the knee rolls, slides and turns around many.')
    ] },
    { id: 'load', title: 'Who carries how much?', blocks: [
      p('Both joints feel much more than the weight of the body, because muscles press the bones together.'),
      table('Load in body weights', ['Hip', '', 'Knee', ''], [
        ['One leg, measured', '2.6 to 3.0', 'Standing straight', 'About 0.8'],
        ['One leg, calculated peak', '3.5 to 5.0', 'Exercise bicycle', '0.9'],
        ['Straight leg raise', 'About 3', 'Deep bend, 90 degrees', 'About 2.3, after TKR 3'],
        ['Running, jumping', 'Up to 10', 'Golf swing', '4.4']
      ], 'Hip: Campbell ch. 3, pp. 179–180. Knee: Insall & Scott ch. 20, Figure 20.5, and ch. 157, p. 1767.'),
      fig('insall-20-5', 'Load on the knee rises as it bends. Red: normal knee. Blue: a TKR that bends well. At 90 degrees the TKR carries about three times the body weight.', INSALL('20.5', '333')),
      facts(
        ['Less body weight helps both joints more than you think.', 'Because muscles multiply it: one kilogram off the body is several kilograms off the joint.'],
        ['Bring the hip centre inwards and give offset.', 'Lever arms closer to 1 to 1 can lower the load by 30% (Campbell).'],
        ['Keep the leg straight.', 'In a bow leg the line of load runs over the inner side of the knee and overloads it.']
      ),
      fig('campbell-7-18-limb-axes', 'The line of load runs from the hip centre to the ankle. It should cross the middle of the knee.', KNEE('7.18', '417')),
      link('/topic/hip-biomechanics-guide', 'Hip biomechanics'), link('/topic/knee-biomechanics-guide', 'Knee biomechanics')
    ] },
    { id: 'surgery', title: 'What this means in theatre', blocks: [
      table('Same step, other thought', ['Step', 'THR', 'TKR'], [
        ['Main danger', 'Dislocation', 'Imbalance and stiffness'],
        ['Template tells you', 'Centre, offset, length', 'Size and cutting angles'],
        ['Soft tissue', 'Tension by offset and length', 'Balance by cuts and releases'],
        ['Fixation', 'Mostly cementless, stem by bone', 'Mostly cement'],
        ['Head or insert size', 'Bigger means steadier', 'Thicker means tighter'],
        ['Bleeding', 'No tourniquet possible', 'Tourniquet is a choice'],
        ['First weeks', 'Protect from dislocation', 'Fight for movement']
      ], 'Our own summary of Campbell ch. 3 and 7.'),
      ifthen('Patient with both joints worn', [
        ['Pain in groin, knee film mild', 'Treat the hip', 'Knee pain may come from the hip.'],
        ['Both destroyed, same side', 'Usually hip first', 'A straight, moving hip is needed to position and train the knee.'],
        ['Knee fixed in severe flexion', 'Plan both together', 'A bent knee makes the hip work badly too.']
      ]),
      remember(['HIP = POSITION, KNEE = BALANCE', 'If you remember only one line from this page, take this one.'])
    ] },
    { id: 'wear', title: 'Why hips and knees wear out differently', blocks: [
      p('In a hip, a ball always turns in the same bowl. The plastic is rubbed away in tiny grains. In a knee, small round surfaces roll over plastic. It is pressed and bent again and again, until it cracks below the surface.'),
      table('Wear', ['', 'Hip', 'Knee'], [
        ['Contact', 'Large, matching', 'Small, high pressure'],
        ['Plastic fails by', 'Rubbing: very small grains', 'Fatigue: flakes and pits, plus rubbing'],
        ['Bone holes', 'More', 'Less'],
        ['Crosslinked plastic', 'Clear gain', 'Used with more care']
      ], 'Insall & Scott ch. 24; Campbell ch. 3, pp. 197–199.'),
      fig('apley-5-2', 'Healthy cartilage stays smooth and shiny even in old age. Old is not the same as worn.', APLEY('5.2', '92')),
      link('/topic/implant-tribology-guide', 'Wear, corrosion and fretting')
    ] }
  ]
});
