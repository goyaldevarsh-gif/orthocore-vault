import type { ExamGuide } from './types';

const EO = (figs: string, page: string) => `Courtesy: Varshney MK, ed. Essential Orthopedics (Principles and Practice) (Jaypee Brothers, 2016), ch. 31, ${figs}, p. ${page}.`;
const APLEY = (fig: string, page: string) => `Courtesy: Apley & Solomon’s System of Orthopaedics and Trauma, 10th ed. (CRC Press, 2018), Figure ${fig}, p. ${page}.`;

export const ctevExam: ExamGuide = {
  id: 'ctev-examination',
  title: 'Clubfoot (CTEV) Examination',
  topic: 'ctev',
  summary: 'Newborn foot turned in: is it fixed, what else is wrong, and score it with Pirani at every visit',
  aliases: ['clubfoot exam', 'CTEV exam', 'talipes equinovarus examination', 'newborn foot', 'Pirani score', 'Pirani', 'Harrold Walker', 'dorsiflexion test', 'postural foot', 'midfoot score', 'hindfoot score', 'medial crease', 'empty heel'],
  updated: '2026-12-11',
  order: [
    'Look at the foot with the baby undressed, on the mother’s lap. Name the four parts of the deformity: heel pointing down (equinus), heel turned in (varus), forefoot turned in (adduction) and a high arch (cavus).',
    'Try to correct the foot gently: push it up (dorsiflex) and turn it out. A true clubfoot is fixed. A postural foot corrects easily.',
    'Look for skin creases at the inside and the back of the foot, and for a small calf and small foot.',
    'Examine everything else: hips, knees, spine, hands, and the other joints. Think about syndromes.',
    'Score the foot with the Pirani score. Write it down at each visit.',
    'Explain to the parents that they did not cause it and that treatment starts early.'
  ],
  flags: [
    'A foot that corrects fully on gentle movement is not a true idiopathic clubfoot (a postural foot).',
    'Stiff feet with other joints stiff, missing creases or muscle wasting: arthrogryposis or a syndrome. These feet are harder to treat.',
    'Spina bifida or a skin dimple or tuft over the spine: examine the back and the legs.',
    'Hip dislocation (DDH) can go with clubfoot: examine the hips.'
  ],
  tests: [
    {
      id: 'ct-look-fixed', name: 'Look, and is the foot fixed?', alias: ['inspection', 'clubfoot deformity', 'dorsiflexion test', 'postural foot', 'equinus varus adduction cavus', 'medial crease'], group: 'Child',
      quick: {
        finding: 'Heel down and turned in, forefoot turned in, high arch, and no dorsiflexion even with firm gentle pressure.',
        meaning: 'Clubfoot (CTEV). A newborn’s normal foot can touch the front of the leg. A foot that corrects easily is only postural.',
        next: 'Check hips and spine, score with Pirani, and start Ponseti casts as soon as possible. See the Clubfoot topic.'
      },
      position: 'Baby undressed on the mother’s lap or on the couch. Both legs visible to the knee.',
      steps: [
        'Look at the foot from the front, side and behind. Note: equinus (heel up off the ground, foot pointing down), varus of the heel, adduction of the forefoot with supination, and cavus (a high arch).',
        'Look for a deep crease on the inner side of the foot, a crease above the heel, thin or tight skin on the outer side of the foot, and a smaller foot and thinner calf than the other side.',
        'Try to push the foot up (dorsiflexion) with gentle firm pressure. A normal newborn foot can touch the front of the leg. In clubfoot, dorsiflexion is absent.',
        'Try to turn the forefoot out and the heel back. Note how stiff it is.',
        'Look at the knee. A fixed equinus can give knee hyperextension.'
      ],
      positive: 'A foot that cannot be corrected to neutral by gentle movement.',
      normal: 'A foot that dorsiflexes to the leg and can be moved out easily. That is a postural foot, not a clubfoot.',
      means: [
        'The book states that absence of dorsiflexion even on strong pressure is the characteristic sign of idiopathic clubfoot.',
        'Deformities that correct fully on first manipulation are not considered true idiopathic clubfeet.',
        'A short, stubby foot with a short first ray that barely changes with manipulation is called rigid. A longer, more pliable foot is called supple.',
        'The medial crease and the posterior crease are marks of severity and part of the Pirani score.'
      ],
      next: ['Examine for other conditions (next card).', 'Score with Pirani.', 'Start Ponseti casting early. See the Clubfoot topic.'],
      pitfalls: [
        'Do not force the foot. The test is firm but gentle pressure, not painful.',
        'Do not call every turned-in foot a clubfoot: check that it is fixed.',
        'Never evert the heel against the talus when manipulating. That is part of treatment, not examination (see the topic).'
      ],
      figures: [
        { src: 'figures/exam-ctev-clinical.webp', caption: 'Clinical pictures of a clubfoot: front, outer side, and the medial crease and heel varus.', credit: EO('Figs 1A to C', '800') },
        { src: 'figures/apley-21-7-clubfoot.webp', caption: 'True clubfoot is fixed (a); a postural foot corrects easily (b). Heel higher than the forefoot, forefoot pointing down and in (c, d). Always check the spine (e).', credit: APLEY('21.7', '615') }
      ],
      ref: 'varshney-eo-2016'
    },
    {
      id: 'ct-associated', name: 'Check for other problems', alias: ['hips', 'DDH', 'spina bifida', 'arthrogryposis', 'syndrome', 'knee', 'plumb line', 'tibial torsion'], group: 'Child',
      quick: {
        finding: 'A dislocatable hip, spine defect, stiff other joints, a limb that is smaller.',
        meaning: 'A syndromic or secondary clubfoot is harder to treat and may need different care.',
        next: 'Refer for assessment of the syndrome. Hip ultrasound if there is any doubt.'
      },
      position: 'Baby undressed, lying on the couch.',
      steps: [
        'Examine both hips for dislocation (see the Hip guide for Barlow and Ortolani).',
        'Look at and feel the spine for a dimple, a tuft of hair or a gap.',
        'Check the knees and hips for restricted movement, and the hands and other joints.',
        'Look at the calf and the whole leg for wasting and shortening. The overall limb length may be reduced.',
        'Look at the face and body for features of a syndrome.',
        'Optional: plumb line test for tibial torsion. Drop a line from the centre of the patella to the tibial tubercle and carry it down. Normally it passes through the first web space. In CTEV, with medial rotation of the tibia, it passes through the third web space.'
      ],
      positive: 'Any of these findings.',
      normal: 'Normal hips, spine and other joints. The clubfoot is the only problem (idiopathic).',
      means: [
        'The book states that a significant number of clubfoot patients have DDH and may have hypermobile hips, and that the movements of knee and hip should be checked because they can be restricted in arthrogryposis.',
        'More than 200 associations are listed. These include chromosome disorders, spina bifida, Marfan and Ehlers-Danlos syndromes and other malformations. Associated anomalies are found in about 10–11% of clubfoot patients.',
        'Paralytic clubfoot is a different condition and is not called clubfoot in the book.'
      ],
      next: ['Refer to a paediatric orthopaedic or genetics clinic if a syndrome is suspected.', 'Check the spine and legs for nerve problems if the back looks abnormal.'],
      pitfalls: ['Do not stop at the foot. Missing a dislocated hip is common.'],
      ref: 'varshney-eo-2016'
    },
    {
      id: 'ct-pirani', name: 'Pirani score', alias: ['midfoot contracture score', 'hindfoot contracture score', 'MFCS', 'HFCS', 'curved lateral border', 'posterior crease', 'empty heel', 'lateral head of talus', 'rigid equinus'], group: 'Special tests',
      quick: {
        finding: 'Six signs, each scored 0 (normal), 0.5 (moderate) or 1 (severe). Midfoot score plus hindfoot score.',
        meaning: 'How bad the foot is, how treatment is going, and when to do the Achilles tenotomy and stop casting.',
        next: 'Record it at every visit. Tenotomy is needed if the hindfoot score is above 1 and the midfoot score below 1, with the talar head covered.'
      },
      position: 'Baby comfortable, ideally on the mother’s lap.',
      steps: [
        'Midfoot contracture score (MFCS): score the curved lateral border, the medial crease and the coverage of the lateral head of the talus. Each is 0, 0.5 or 1.',
        'Hindfoot contracture score (HFCS): score the posterior crease, rigid equinus and the empty heel. Each is 0, 0.5 or 1.',
        'Example for the lateral border: no or minimal correction scores 1, partial correction 0.5, complete straightening of the border scores 0.',
        'Add the three items of each score. Write down MFCS, HFCS and the total, for each foot, with the date.',
        'Repeat at every visit, including during bracing.'
      ],
      positive: 'Higher scores are worse. The maximum is 6 for a foot.',
      normal: 'A score of 0 for each item.',
      means: [
        'The book states that the Pirani system has been widely accepted for assessing the progress of correction with the Ponseti method, that it has good intra-observer reliability, and that it identifies when to move to the next stage, when treatment is finished, and when relapse has occurred.',
        'The book states that the Achilles tenotomy is needed if the HFCS is greater than 1 and the MFCS is less than 1, with the head of the talus covered.'
      ],
      next: ['Keep a score chart for each foot.', 'Use the Ponseti steps in the Clubfoot topic.', 'The Dutch guideline in the topic advises using both the Pirani and Diméglio scores.'],
      pitfalls: [
        'Score with the foot in its best position, and score the same way each time.',
        'The scoring rules for the other five items are given in full by the Pirani chart, which is not reproduced in our books. Check the item definitions in the original Pirani sheet before using the score for decisions.'
      ],
      figneed: [{ what: 'Pirani score sheet with the six items and their 0, 0.5 and 1 definitions', suggest: 'Cure Clubfoot Worldwide scoring sheet (cited in EO Fig. 7 as source; EO shows only the abbreviations). Not yet sourced.' }],
      ref: 'varshney-eo-2016'
    },
    {
      id: 'ct-grade', name: 'Harrold–Walker grade', alias: ['Harrold Walker', 'classification', 'correctable', 'Dimeglio', 'Catterall', 'Ponseti and Smoley'], group: 'Special tests',
      quick: {
        finding: 'Grade I: correctable beyond neutral. II: reaches neutral but fixed equinus or heel varus under 20°. III: fixed equinus or heel varus over 20°.',
        meaning: 'A simple grade of how stiff the foot is at first examination.',
        next: 'Treat all with Ponseti casts. Use Pirani to follow progress.'
      },
      position: 'As for the fixed-foot test.',
      steps: [
        'Apply firm pressure that is not painful.',
        'Note whether the foot goes beyond neutral, just reaches neutral, or cannot reach neutral.',
        'Estimate the fixed equinus or heel varus in degrees.',
        'Grade I, II or III using the table.'
      ],
      positive: 'Grade II or III.',
      normal: 'Not applicable.',
      means: ['Harrold and Walker classified clubfoot by the ability to correct the deformity at first examination (Table 2 in the book).', 'The book also lists the Catterall, Diméglio and Ponseti–Smoley systems.'],
      next: ['All idiopathic clubfeet start with Ponseti casts. See the Clubfoot topic.'],
      pitfalls: ['These grades are for description. Our books do not link a grade to a specific number of casts.'],
      figures: [{ src: 'figures/exam-ctev-harrold-walker.webp', caption: 'Harrold–Walker classification of congenital talipes equinovarus.', credit: EO('Table 2', '807') }],
      ref: 'varshney-eo-2016'
    }
  ],
  together: [
    { finding: 'Fixed equinus, varus, adduction and cavus; no dorsiflexion; medial and posterior creases', points: 'True idiopathic clubfoot', next: 'Pirani score and start Ponseti casts in the first weeks. See Clubfoot.' },
    { finding: 'Foot corrects fully on gentle movement', points: 'Postural foot, not true clubfoot', next: 'Reassure. Review if it does not correct.' },
    { finding: 'Stiff joints, missing creases, small muscles', points: 'Arthrogryposis or a syndrome', next: 'Refer. Treatment is harder and may need earlier surgery.' },
    { finding: 'Spine defect or abnormal legs', points: 'Neurological clubfoot (spina bifida and others)', next: 'Spine and nerve assessment.' },
    { finding: 'Hip instability', points: 'DDH with clubfoot', next: 'Hip ultrasound. See DDH.' },
    { finding: 'Hindfoot score above 1, midfoot below 1, talar head covered', points: 'Ready for the Achilles tenotomy', next: 'See the Clubfoot topic for the tenotomy and the brace.' }
  ],
  refs: ['varshney-eo-2016', 'apley10-ch21-foot'],
  verify: [
    'The clinical features, the Pirani structure (MFCS and HFCS items, scores 0, 0.5, 1, the tenotomy rule), the Harrold–Walker table and the associated anomalies are from Essential Orthopedics ch. 31 (Varshney 2016). The figure of true versus postural foot is from Apley 10e.',
    'The six Pirani items are listed with different names in the book and in the topic (rigid equinus versus ankle dorsiflexion). Check the item names against the original Pirani chart.',
    'The scoring rules for the items other than the lateral border are not in our books and are not stated here.',
    'No AAOS, POSNA, or Dutch guideline text on how to examine the foot was opened. The Dutch NOV guideline is used in the Clubfoot topic for treatment.',
    'The point that a foot that corrects fully is not a true idiopathic clubfoot is stated in the book. The “normal newborn foot touches the front of the leg” statement is also from the book.'
  ],
  gaps: [
    'Pirani score sheet with item definitions (Cure Clubfoot Worldwide sheet; our book shows only abbreviations).',
    'Figures of each Pirani item (curved lateral border, medial crease, posterior crease, empty heel).',
    'Diméglio score table (Essential Orthopedics Table 4, not cropped).',
    'Photos of dorsiflexion testing.'
  ]
};
