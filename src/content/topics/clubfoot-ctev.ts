import type { Topic } from '../types';

const APLEY = (fig: string, page: string) => `Courtesy: Apley & Solomon’s System of Orthopaedics and Trauma, 10th ed. (CRC Press, 2018), Figure ${fig}, p. ${page}.`;

export const clubfootCtev: Topic = {
  id: 'ctev',
  title: 'Clubfoot (CTEV, Talipes Equinovarus)',
  area: 'cold',
  category: 'paeds',
  region: 'Paediatric',
  crumb: 'Cold Orthopaedics / Paediatric',
  summary: 'Newborn foot turned in: Pirani score, Ponseti casts step by step, tenotomy, brace for 4 years, and relapse',
  aliases: ['CTEV', 'congenital talipes equinovarus', 'clubfoot', 'club foot', 'Ponseti', 'Ponseti method', 'Pirani score', 'Dimeglio score', 'Achilles tenotomy', 'foot abduction brace', 'Dennis Browne bar', 'Kite angle', 'tibialis anterior transfer', 'relapsed clubfoot', 'metatarsus adductus'],
  status: 'full',
  review: { status: 'draft' },
  verify: [
    'Treatment recommendations come from the Dutch Orthopaedic Association guideline on primary idiopathic clubfoot (Besselaar et al., Acta Orthop 2017;88:305–309). It was read through a web summary tool. The guideline used GRADE, but the page read gives a grade only for one statement (a strong recommendation for the standard Ponseti method). The other grades are in supplementary data that was not opened, so no grade is shown for them.',
    'The Ponseti casting steps, Pirani items, brace schedule, relapse and surgery are from Apley 10e chapter 21 (a textbook). Apley gives the tenotomy rate as about 85% in the text and about 80% in a figure legend. Both are shown as "about 80 to 85%".',
    'The Pirani score is listed with its six items and scores (0, 0.5, 1) from Apley. The scoring details of the Diméglio score and any treatment cut-off scores were not found.',
    'Number of casts is "about five on average" (Apley). The Dutch summary gives no cast count.',
    'No AAOS, POSNA, EPOS or other society guideline was opened for clubfoot. No JBJS paper was opened. The PMC articles found by search were not read.',
    'Casting technique details beyond the three corrections and the lateral talar head fulcrum (cast padding, application, tenotomy technique) are not given because no source for them was opened.'
  ],
  updated: '2026-12-11',
  badges: ['Dutch NOV 2017', 'Apley 10e'],
  quickCard: {
    basis: 'Dutch Orthopaedic Association guideline on primary idiopathic clubfoot (Acta Orthopaedica 2017) and Apley and Solomon 10e, chapter 21',
    look: [
      'Fixed foot at birth: heel in equinus and varus, forefoot adducted and supinated, high arch. Boys 2:1. One-third are on both sides.',
      'Diagnosis is by examination. Score with Pirani and Diméglio. X-ray only if the diagnosis is in doubt, correction stalls or it recurs.',
      'Always examine the hips and the spine. Absent creases suggest arthrogryposis.'
    ],
    act: [
      'Standard Ponseti method (strong recommendation). Not the Kite method. Plaster of Paris, not synthetic casts.',
      'Start in the first 2 weeks. Weekly casts, about 5 on average. Order: raise the first ray, abduct the forefoot around the lateral talar head, then correct equinus.',
      'Achilles tenotomy in about 80 to 85%, under local anaesthetic if possible. Then a cast for 3 weeks.',
      'Brace: full time 3 months, then night and nap time until age 4. Compliance decides relapse.'
    ],
    flags: [
      'Do not push the heel up first. A rocker-bottom foot means a midfoot break.',
      'Severe or syndromic feet need more casts and relapse more.'
    ],
    numbers: [
      'Incidence 1 to 2 per 1,000 births (Apley); 1.4 per 1,000 in Sweden (Dutch guideline).'
    ]
  },
  keyPoints: [
    'Start Ponseti casting in the first weeks of life.',
    'Correct in order: cavus, then forefoot adduction and heel varus, then equinus.',
    'Most feet need a percutaneous Achilles tenotomy.',
    'The brace to age 4 is the main way to prevent relapse.',
    'Surgery is now rarely needed (under 5% in Apley).'
  ],
  refs: ['besselaar-clubfoot-2017', 'apley10-ch21-foot'],
  sections: [
    {
      kind: 'fundamentals',
      quick: [
        { t: 'list', items: [
          'In full clubfoot the heel is in equinus, the whole hindfoot is in varus, the mid and forefoot are adducted and supinated, and the first ray is flexed, giving a high arch (cavus).',
          'The calcaneus is rotated inward around the talus. The talar neck points down and inward. The calf and the inner side of the foot are short. If untreated, bone growth changes become permanent.',
          'The cause is not known. It can come with spina bifida and other neural tube defects, arthrogryposis, diastrophic dysplasia, Freeman-Sheldon syndrome and amniotic bands. Such “teratological” feet are more severe and resist treatment.',
          'A postural foot from a crowded womb corrects easily with gentle movement and does well.',
          'Even after good treatment the foot may stay short, the calf thin, and the below-knee length difference may be under 2 cm (Apley).'
        ], always: true }
      ],
      refs: ['apley10-ch21-foot']
    },
    {
      kind: 'evaluation',
      quick: [
        { t: 'pathway', id: 'clubfoot-pathway', label: 'Newborn foot turned in: step-by-step', always: true },
        { t: 'steps', items: [
          { title: 'Is it fixed?', text: 'A true clubfoot is fixed. A postural foot can be corrected by gentle passive movement. A normal baby’s foot can be abducted, everted and dorsiflexed. In clubfoot this meets resistance.' },
          { title: 'Check for other problems', text: 'Examine the hips for dislocation and the back for spina bifida. Look at other joints: missing creases can mean arthrogryposis.' },
          { title: 'Pirani score', text: 'Score six features, each 0, 0.5 or 1: medial crease, lateral border of the foot, lateral head of talus, posterior crease, empty heel, ankle dorsiflexion. Hold the foot in its best position before scoring. Example: no or minimal correction of the lateral border scores 1, partial correction 0.5, full straightening 0.' },
          { title: 'Also score Diméglio', text: 'The Dutch guideline advises using both the Pirani and Diméglio scores.' }
        ], always: true },
        { t: 'figure', src: 'figures/apley-21-7-clubfoot.webp', caption: 'True clubfoot is fixed (a); a postural foot corrects easily (b). Heel higher than the forefoot, forefoot pointing down and in (c, d). Always check the spine (e).', credit: APLEY('21.7', '615'), always: true }
      ],
      refs: ['apley10-ch21-foot', 'besselaar-clubfoot-2017']
    },
    {
      kind: 'imaging',
      quick: [
        { t: 'rec', org: 'Dutch NOV 2017', text: 'Diagnose by physical examination. Do not use routine X-rays. Use them only if the diagnosis is doubtful, correction stops progressing, or the foot relapses. (Grade not shown in the page read.)', ref: 'besselaar-clubfoot-2017', always: true },
        { t: 'list', items: [
          'X-rays are mainly used in older children to follow treatment (Apley).',
          'AP view: foot 30° plantarflexed, tube angled 30°. Draw a line along the talus parallel to its medial border and a line along the calcaneus parallel to its lateral border. They normally cross at 20° to 40° (Kite angle). In clubfoot they are almost parallel.',
          'Lateral view: foot in forced dorsiflexion. Lines along the middle of the talus and the lower border of the calcaneus meet at about 40°. Under 20° means the calcaneus cannot tilt up. The foot may look dorsiflexed but has broken at the midtarsal joint (rocker-bottom).',
          'Incomplete ossification makes the lines hard to place, so observers often disagree.'
        ], always: true },
        { t: 'figure', src: 'figures/apley-21-8-clubfoot-xrays.webp', caption: 'Left clubfoot: talocalcaneal angle 5° on AP (normal right foot 42°), 10° and 15° on lateral views. A normal foot stays at about 44° in any position.', credit: APLEY('21.8', '616'), always: true }
      ],
      refs: ['besselaar-clubfoot-2017', 'apley10-ch21-foot']
    },
    {
      kind: 'classification',
      quick: [
        { t: 'list', items: [
          'Pirani score: six features, each scored 0, 0.5 or 1.0: medial crease, lateral border of the foot, lateral head of talus, posterior crease, empty heel, ankle dorsiflexion.',
          'Lateral border example: no or minimal correction scores 1, partial correction 0.5, complete straightening 0 (Apley, p. 614). Scoring rules for the other five features and the total were not given in the source.'
        ], always: true },
        { t: 'p', text: 'Complex (atypical) feet: rigid equinus, all metatarsals severely plantarflexed, a deep crease above the heel, a transverse crease on the sole and a short, hyperextended big toe. The forefoot abducts only to about 30°, not 70°, and a tenotomy is always needed (Apley, after Ponseti).' }
      ],
      refs: ['apley10-ch21-foot']
    },
    {
      kind: 'decision',
      quick: [
        { t: 'rec', org: 'Dutch NOV 2017', strength: 'Strong', text: 'Treat primary idiopathic clubfoot with the standard Ponseti method. Not the Kite method. Use Plaster of Paris, not synthetic casts. Use a foot abduction brace in follow-up, not foot orthotics. (Strong recommendation for the Ponseti method; GRADE evidence for surgical versus Ponseti comparison was low quality.)', ref: 'besselaar-clubfoot-2017', always: true },
        { t: 'rec', org: 'Dutch NOV 2017', text: 'Do the Achilles tenotomy under local anaesthetic if possible. Operate for primary idiopathic clubfoot only as described in the standard Ponseti method. (Grade not shown in the page read.)', ref: 'besselaar-clubfoot-2017' },
        { t: 'rec', org: 'Dutch NOV 2017', text: 'Strongly motivate parents to use a Dennis Browne-type brace with high compliance up to age 4. Warn parents of severe feet that more casts and recurrence are likely. (Grade not shown in the page read.)', ref: 'besselaar-clubfoot-2017' },
        { t: 'table', head: ['Care organisation (Dutch NOV 2017)', 'Statement'], rows: [
          ['Referral', 'Newborn to a local orthopaedic surgeon, ideally within 48 hours and at most one week after birth. Suspected clubfoot on antenatal scan: refer to a clubfoot team'],
          ['Who treats', 'A trained team with at least 2 orthopaedic surgeons and 2 plaster physicians, in a designated centre'],
          ['Visits', 'Weekly during primary treatment, with frequent contact between 3 and 6 months'],
          ['Physiotherapy', 'Not routinely advised in the first year']
        ], credit: 'Besselaar AT et al. Acta Orthop 2017;88:305–309. Summarised. Grades not shown in the page read.', always: true },
        { t: 'warn', text: 'Start early, in the first 2 weeks. Brace compliance is closely linked to relapse. Skilled brace fitting matters (Apley).', always: true }
      ],
      refs: ['besselaar-clubfoot-2017', 'apley10-ch21-foot']
    },
    {
      kind: 'surgical',
      quick: [
        { t: 'steps', items: [
          { title: '1. Raise the first metatarsal', text: 'This corrects the cavus and makes a flat inner border of the foot.' },
          { title: '2. Abduct the forefoot', text: 'Abduct in the plane of the metatarsals, with your thumb on the lateral head of the talus as the fulcrum. The whole calcaneus-and-foot block rotates under the talus. This corrects supination and brings the heel out of varus. Over-correct the forefoot to about 70° of external rotation.' },
          { title: '3. Correct equinus', text: 'Dorsiflex the foot at the ankle. Do a percutaneous Achilles tenotomy in about 80 to 85% of feet (Apley) once the ankle cannot reach at least 15° of dorsiflexion.' },
          { title: '4. Hold the correction', text: 'Cast for a further 3 weeks, then a foot abduction brace: full time (23 hours a day) for 3 months, then night and nap time until age 4. Boots are held at 70° abduction. In a one-sided case the normal foot sits at 30°. The bar must match the width of the shoulders and grow with the child.' }
        ], always: true },
        { t: 'figure', src: 'figures/apley-21-9-ponseti.webp', caption: 'Ponseti treatment: fulcrum at the lateral talar head (a), cast (b, c), series of casts (d), foot abduction brace (e).', credit: APLEY('21.9', '616'), always: true },
        { t: 'warn', text: 'Careful with a flexible foot that has a very tight hindfoot. Wrong forces can break the midfoot (Apley).', always: true },
        { t: 'table', head: ['Problem', 'Apley’s approach'], rows: [
          ['Primary surgery', 'Rarely needed: under 5%, compared with 80% before Ponseti. Release of joint tethers and tendon lengthening through posteromedial, Cincinnati or two-incision approaches, then a cast for 8 to 12 weeks'],
          ['First sign of relapse', 'Loss of dorsiflexion, then equinus and varus return'],
          ['Dynamic forefoot supination (tibialis anterior overactive, peroneals weak)', 'Transfer the whole tibialis anterior tendon to the lateral cuneiform once the ossific nucleus has formed, usually at 3 to 4 years'],
          ['Residual adductus over age 6, hindfoot good', 'Double tarsal wedge osteotomy'],
          ['Severe or relapsed feet', 'Ilizarov or Taylor spatial frame is possible. Painful and long, kept for very difficult cases'],
          ['Stiff painful foot in adolescence', 'Extra-articular osteotomies and tendon transfers. Avoid fusion if possible']
        ], credit: 'Apley 10e, chapter 21, pp. 614–617. Summarised.', always: true }
      ],
      refs: ['apley10-ch21-foot', 'besselaar-clubfoot-2017']
    },
    {
      kind: 'postop',
      quick: [
        { t: 'p', text: 'After tenotomy: cast for 3 weeks, then the abduction brace as above. After open release: cast for 8 to 12 weeks, K-wires may help hold the position (Apley).' }
      ],
      refs: ['apley10-ch21-foot']
    },
    {
      kind: 'rehab',
      quick: [
        { t: 'p', text: 'Routine physiotherapy is not advised in the first year (Dutch NOV 2017). Keep reviewing the child at intervals after bracing for relapse (Apley).' }
      ],
      refs: ['besselaar-clubfoot-2017', 'apley10-ch21-foot']
    },
    {
      kind: 'complications',
      quick: [
        { t: 'list', items: [
          'Relapse: more common with poor brace use and with syndromic or neuromuscular feet.',
          'Midfoot break (rocker-bottom) if the heel is pushed up before the forefoot is abducted.',
          'Residual deformity: short foot, thin calf, small length difference.',
          'Dynamic supination from a strong tibialis anterior.',
          'Late presentation: severe deformity with bone changes, more often in low-resource settings. The Ponseti programme has reduced this in many areas (Apley).'
        ] }
      ],
      refs: ['apley10-ch21-foot']
    },
    {
      kind: 'guidelines',
      quick: [
        { t: 'p', text: 'Main sources: Dutch Orthopaedic Association guideline (2017) and Apley 10e. The Dutch guideline covers idiopathic clubfoot treated in the first 6 months. It does not cover delayed treatment, relapse or syndromic feet. No AAOS, POSNA, EPOS or JBJS source was opened.' },
        { t: 'link', to: '/topic/limping-child', label: 'Limping child', sub: 'Other paediatric foot and hip problems', always: true }
      ],
      refs: ['besselaar-clubfoot-2017', 'apley10-ch21-foot']
    },
    { kind: 'references', quick: [] }
  ]
};
