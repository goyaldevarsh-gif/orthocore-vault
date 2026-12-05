import type { Topic } from '../types';
import { DRAFT } from '../review';

export const footwearOrthoses: Topic = {
  id: 'footwear-orthoses',
  dept: 'casting',
  title: 'Footwear and Foot Orthoses: Fit and Basic Prescribing',
  summary: 'How to size and check a shoe, what the parts of a shoe do, which shoe type suits which foot, and which shoe change or insole helps common foot and ankle problems.',
  aliases: ['shoe fit', 'footwear', 'insole', 'orthosis', 'orthotic', 'arch support', 'heel counter', 'last', 'toe box', 'motion control shoe', 'neutral shoe', 'rocker sole', 'metatarsal pad', 'diabetic foot shoe', 'flat foot insole', 'hallux limitus', 'pronation', 'prefabricated insole'],
  tags: ['ward', 'casting', 'footwear', 'orthoses', 'foot and ankle'],
  order: 4,
  review: {
    ...DRAFT,
    checkpoints: [
      'Paraphrased from Athletic Footwear and Orthoses in Sports Medicine (2nd ed., 2017), chapters 5 and 6, pp. 67 to 90. It is a sports podiatry text, so check the advice against local orthotics and diabetic-foot protocols before applying it to patients.',
      'Shoe and insole choices are first-line suggestions only; custom orthoses and surgery are decided by the consultant.',
      'Page numbers were taken from the printed numbers; the scan’s page breaks were approximate.'
    ]
  },
  references: ['werd2017'],
  related: ['braces-and-orthoses', 'foot-ankle-examination'],
  sections: [
    {
      id: 'overview',
      kind: 'overview',
      title: 'Overview',
      quick: [
        { t: 'p', text: 'A good shoe must first fit: no shoe works well on a foot it does not fit (Ch. 5, p. 70). Then match the shoe’s shape and control to the foot, and add an insole or modification only if the problem needs it.' },
        { t: 'table', caption: 'Parts of a shoe (Ch. 5, pp. 68 to 69)', head: ['Part', 'What it does'], rows: [
          ['Last', 'The mould the shoe is built on; decides width, toe depth, toe spring and heel height'],
          ['Toe box', 'Width and depth at the toes; contracted or overlapping toes need a deep box'],
          ['Vamp', 'The laced part; a high instep needs more room here'],
          ['Upper', 'Encloses the foot; sets style and breathability'],
          ['Outer sole', 'Meets the ground'],
          ['Midsole', 'Between sole and upper; cushioning and some motion control'],
          ['Heel counter', 'Supports the heel from both sides for motion control']
        ] }
      ],
      refs: ['werd2017']
    },
    {
      id: 'fit',
      kind: 'assessment',
      title: 'Fitting a Shoe',
      quick: [
        { t: 'steps', title: 'Fit checks (Ch. 5, p. 70; Ch. 6, pp. 76 to 81)', items: [
          { title: 'Measure the foot standing', text: 'Take foot length and arch length (heel to the ball of the foot). The book says arch length matters more, because it decides where the shoe flexes relative to the foot.' },
          { title: 'Width and volume', text: 'Check width at the ball and the depth of the foot. Two feet of the same length can fill a shoe differently. A narrow foot is the hardest to fit.' },
          { title: 'Thumb space', text: 'Leave about 1/2 to 5/8 inch (roughly 1.3 to 1.6 cm) between the longest toe and the end of the shoe.' },
          { title: 'Shape', text: 'The shoe shape must match the foot: a straight-inner foot with a broad forefoot suits a universal shape; a curved foot a curved shape; a flat foot wide through the middle a straight shape.' },
          { title: 'Test it', text: 'Squeeze the heel counter: stable shoes resist. Twist the shoe: a torsionally stable one resists. Walk in them; the heel must not slip.' }
        ] },
        { t: 'pearl', text: 'Sizes are not standard between brands. If a foot has been in too-small shoes for a long time, the right size feels too big. Encourage a trial if the heel does not slip (Ch. 6, p. 81).' }
      ],
      refs: ['werd2017']
    },
    {
      id: 'choosing',
      kind: 'management',
      title: 'Which Shoe for Which Foot',
      quick: [
        { t: 'table', head: ['Foot', 'Shoe the book suggests'], rows: [
          ['Neutral foot, normal gait', 'Neutral shoe: cushioned and flexible, without extra pronation control'],
          ['Mild to moderate overpronation, low to normal arch', 'Stability shoe: support plus midsole cushioning'],
          ['Low arch with moderate to severe overpronation, or a large patient', 'Motion-control shoe: firm medial heel, wider heel'],
          ['Rigid high arch, little pronation, poor shock absorption', 'Neutral cushioned shoe with maximum cushioning and little medial support; prone to shin splints, stress fractures and Achilles problems'],
          ['Court sports', 'Strong medial and lateral forefoot support'],
          ['Walking', 'Running shoes are fine for walking; walking shoes should not be used for running']
        ] },
        { t: 'p', text: 'Prefabricated insoles are first-line for mild to moderate needs. Cushioning can be as thin as 1/8 inch, and neoprene foam, polyurethane or silicone gel give the best mix of cushioning and durability. For cushioning of the ball of the foot, the cushion must run the whole length of the shoe (Ch. 6, p. 82).' }
      ],
      refs: ['werd2017']
    },
    {
      id: 'conditions',
      kind: 'management',
      title: 'Shoe and Insole Advice by Problem',
      quick: [
        { t: 'table', caption: 'From Ch. 6, pp. 88 to 90', head: ['Problem', 'What the book advises'], rows: [
          ['Chondromalacia patellae (related to overpronation)', 'Control pronation with a supportive insole and motion-control shoe'],
          ['Recurrent ankle sprains', 'Wide lateral flare on the outsole, broad midfoot, good torsional stability; a prefabricated ankle support limits side-to-side motion but lets the ankle bend'],
          ['Hallux limitus', 'If due to overpronation, control it with an insole. A reverse Morton’s extension can help. If movement is lost from bone change, a rocker-bottom sole is the only way to keep a normal gait'],
          ['Painful plantar callus under a metatarsal head', 'First control pronation; relieve pressure with an accommodative insole or by scooping out the midsole; a rocker sole can help'],
          ['Corns', 'Relieve pressure with a deeper, soft shoe; a stretcher over the spot'],
          ['Swollen foot', 'Compression socks to the calf; shoes with laces that open low on the foot, stretchy uppers and removable spacers'],
          ['Hammer toes', 'Flexible: an insole with a metatarsal raise can help; otherwise treat like corns with a deep toe box and silicone cushion over the joint'],
          ['Neuropathy', 'Fit properly: do not rely on how the foot feels. Keep 1/2 inch beyond the longest toe, cushioned socks, a shoe as wide as the forefoot, and a semi-rigid or cushioned insole to spread load. Teach daily foot checks: redness, calluses and blisters come before ulcers']
        ] },
        { t: 'warning', text: 'A foot with no feeling cannot judge a shoe. In diabetes or neuropathy, follow your unit’s diabetic foot protocol and review the shoe regularly.' }
      ],
      refs: ['werd2017']
    },
    {
      id: 'takeaways',
      kind: 'takeaways',
      title: 'Key Takeaways',
      quick: [
        { t: 'list', items: [
          'Fit first: measure arch length, width and depth; leave 1/2 to 5/8 inch at the toe.',
          'Match the last shape to the foot, then the control to the gait.',
          'Heel counter and torsion tests judge stability.',
          'Prefabricated insoles are first-line for mild to moderate problems.',
          'Neuropathic feet need professional fitting and daily checks.'
        ] }
      ]
    }
  ]
};
