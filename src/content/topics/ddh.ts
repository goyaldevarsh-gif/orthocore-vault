import type { Topic } from '../types';

const APLEY = (fig: string, page: string) => `Courtesy: Apley & Solomon’s System of Orthopaedics and Trauma, 10th ed. (CRC Press, 2018), Figure ${fig}, p. ${page}.`;

export const ddh: Topic = {
  id: 'ddh',
  title: 'Developmental Dysplasia of the Hip (DDH)',
  area: 'cold',
  category: 'paeds',
  region: 'Paediatric',
  crumb: 'Cold Orthopaedics / Paediatric',
  summary: 'Who needs a hip scan, how to do Barlow and Ortolani, read a Graf ultrasound, and when to brace, reduce or operate',
  aliases: ['DDH', 'developmental dysplasia of the hip', 'congenital dislocation of the hip', 'CDH', 'Barlow', 'Ortolani', 'Galeazzi', 'Graf', 'alpha angle', 'Pavlik harness', 'von Rosen splint', 'hip spica', 'safe zone of Ramsey', 'Salter osteotomy', 'Pemberton osteotomy', 'periacetabular osteotomy', 'newborn hip screening', 'hip click', 'AAOS DDH guideline'],
  status: 'full',
  review: { status: 'draft' },
  verify: [
    'Recommendations come from the AAOS clinical practice guideline on detection and nonoperative management of DDH in infants up to six months (published 2014, recommendations updated 2022). The PDF was read through a web summary tool and the last 13,260 characters of the document were not read. The wording and strengths of the recommendations were cross-checked against the 2015 American Family Physician summary of the 2014 version. The 2022 update changed some strengths (shown as in the update).',
    'Rating labels from the AAOS 2018 Appropriate Use Criteria (general paediatrician version) were also read through the same tool. Only the headline ratings are used.',
    'Surgery, harness details and the Graf table come from Apley 10e chapter 19 (a textbook, not a guideline).',
    'No IOA, EPOS or other European society guideline, and no JBJS paper, was opened for this topic.',
    'Over 6 months of age (late presentation) is only covered by Apley’s surgical overview.'
  ],
  updated: '2026-12-11',
  badges: ['AAOS 2022', 'Apley 10e'],
  quickCard: {
    basis: 'AAOS CPG: Detection and Nonoperative Management of Pediatric DDH in Infants up to Six Months (2014, updated 2022), plus Apley and Solomon 10e, chapter 19',
    look: [
      'Examine every newborn hip: Barlow (provoke dislocation) and Ortolani (reduce a dislocated hip). Later: leg-length difference, Galeazzi sign, reduced abduction.',
      'Risk factors for imaging: breech, family history, previous clinical instability. Re-examine at later visits until 6 months.',
      'Imaging: ultrasound before 4 months. AP pelvis X-ray from 4 months. Graf alpha angle 60° or more is normal.'
    ],
    act: [
      'No universal ultrasound screening of newborns (moderate evidence). Imaging study before 6 months if a risk factor is present (strong).',
      'Positive instability exam: brace now or after a 2 to 9 week delay. The von Rosen splint is preferred (moderate).',
      'Stable hip with ultrasound abnormalities: observe without a brace.',
      'Pavlik harness: 24 hours a day, about 12 weeks. Stop if the hip is not reduced at 3 to 4 weeks. Not beyond 20 weeks.',
      'Failed brace or late: examination under anaesthesia, arthrogram, closed reduction, then open reduction and osteotomy if needed.'
    ],
    flags: [
      'Pavlik risks: avascular necrosis, femoral nerve palsy.',
      'A hip “click” is a poorly defined term. Do not use it alone.'
    ],
    numbers: [
      'Breech: 3% of births, and 23% of these have some DDH (Apley).'
    ]
  },
  keyPoints: [
    'Examine every newborn hip, and screen at later visits until 6 months.',
    'Image babies with breech presentation, a family history or past instability.',
    'Treat Ortolani-positive hips soon. Barlow-positive hips may wait up to 2 weeks (Apley).',
    'Ultrasound is best before 6 months. After that use an X-ray.',
    'Later diagnosis means a harder treatment and a worse outcome.'
  ],
  refs: ['aaos-ddh-2022', 'apley10-ch19'],
  sections: [
    {
      kind: 'fundamentals',
      quick: [
        { t: 'list', items: [
          'DDH is a range from a shallow socket to a fully dislocated hip. Up to 10% of newborn girls may have some transient abnormality, but not all need treatment.',
          'Four groups: (1) reduced and stable but dysplastic. (2) Reduced but dislocatable (Barlow positive). (3) Dislocated but reducible (Ortolani positive). (4) Dislocated and irreducible: stiff hip, asymmetrical abduction, tight adductors.',
          'Risk factors: breech, oligohydramnios, female, first-born, family history, twins. Swaddling the legs straight and together adds risk. The left hip is more often affected.',
          'AAOS did not find foot abnormalities, sex, oligohydramnios or torticollis supported as risk factors in its review. Apley lists several of these. Use the AAOS list to decide imaging.',
          'Hips dislocated early in pregnancy with other conditions (Ehlers-Danlos, Down syndrome, arthrogryposis) are called teratological and are managed differently.',
          'Breech: 3% of births, and of these 23% have some DDH (Apley).'
        ], always: true }
      ],
      refs: ['aaos-ddh-2022', 'apley10-ch19']
    },
    {
      kind: 'evaluation',
      quick: [
        { t: 'pathway', id: 'ddh-pathway', label: 'Infant hip: step-by-step', always: true },
        { t: 'steps', items: [
          { title: 'Barlow test (provocation)', text: 'Baby on its back, hips flexed. Palms over the knees, middle finger over the greater trochanter. Adduct the hip and press gently backward. If the head slips out of the socket, it is Barlow positive.' },
          { title: 'Ortolani test (reduction)', text: 'Gently move the flexed hip from adduction to abduction. If a dislocated head moves forward back into the socket with a clunk, it is Ortolani positive.' },
          { title: 'Older infant', text: 'Check leg length, the Galeazzi sign (a shorter affected limb) and reduced abduction in flexion. Skin folds are usually not significant. Bilateral DDH is harder to see because both sides look alike.' }
        ], always: true },
        { t: 'figure', src: 'figures/apley-19-1-2-barlow-ortolani.webp', caption: 'Barlow (left) and Ortolani (right) manoeuvres.', credit: APLEY('19.1 and 19.2', '531'), always: true },
        { t: 'figure', src: 'figures/apley-19-3-galeazzi.webp', caption: 'Positive Galeazzi sign (a) and reduced abduction in flexion of the left hip (b).', credit: APLEY('19.3', '533'), always: true }
      ],
      refs: ['aaos-ddh-2022', 'apley10-ch19']
    },
    {
      kind: 'imaging',
      quick: [
        { t: 'list', items: [
          'Ultrasound is best before 6 months of age. After that the bones ossify and X-rays become more useful.',
          'AAOS: from 4 months an AP pelvis X-ray can be used instead of ultrasound (limited evidence).',
          'AAOS: in an infant under 6 weeks with a positive instability exam, ultrasound can help decide whether to brace (limited evidence).',
          'Graf method: a static coronal image. Alpha angle (ilium line to acetabular roof): 60° or more is normal. Beta angle measures cartilage cover of the head (normal 55°, little used).',
          'Harcke: dynamic images with stress, in transverse view. The Graf and Harcke consensus is the Dynamic Standard Minimum Examination: a coronal static image plus a transverse stress image.'
        ], always: true },
        { t: 'table', head: ['Graf type', 'Alpha (°)', 'Beta (°)', 'Age (months)', 'Roof', 'Head'], rows: [
          ['I', '>60', '<55', 'Any', 'Normal', 'Central'],
          ['IIa', '43–60', '55–77', '0–3', 'Normal', 'Central'],
          ['IIb', '43–60', '55–77', '>3', 'Normal, delayed ossification', 'Central'],
          ['IIIa', '<43', '>77', 'Any', 'Upward displacement', 'Lateralised'],
          ['IIIb', '<43', '>77', 'Any', 'Upward displacement and bending', 'Lateralised'],
          ['IV', '—', '—', 'Any', 'Stretched', 'Dislocated']
        ], credit: 'Apley 10e, Table 19.1, p. 533 (ultrasound hip types of Graf).', always: true },
        { t: 'figure', src: 'figures/apley-19-4-ddh-ultrasound.webp', caption: 'Coronal static ultrasound of a moderately dysplastic right hip with an alpha angle of 53°.', credit: APLEY('19.4', '533'), always: true },
        { t: 'table', head: ['AAOS Appropriate Use Criteria (2018)', 'Rating'], rows: [
          ['Birth to 4 weeks, no risk factors, normal exam: routine well-baby exams only', 'Appropriate'],
          ['Birth to 4 weeks, no risk factors, normal exam: ultrasound, X-ray or referral', 'Rarely appropriate'],
          ['Birth to 4 weeks, risk factors, normal exam: ultrasound', 'Appropriate'],
          ['Birth to 4 weeks, risk factors, hip instability: referral', 'Appropriate'],
          ['4 to 6 months, risk factors, normal exam: AP pelvis X-ray', 'Appropriate'],
          ['4 to 6 months, no risk factors, hip instability: referral', 'Appropriate']
        ], credit: 'AAOS. Management of DDH in infants up to six months of age. Appropriate Use Criteria for general paediatricians and referring physicians. Adopted by the AAOS Board 5 March 2018. Selected ratings.' }
      ],
      refs: ['aaos-ddh-2022', 'apley10-ch19']
    },
    {
      kind: 'classification',
      quick: [
        { t: 'table', head: ['Group', 'What the exam finds', 'Ultrasound'], rows: [
          ['1. Reduced and stable but dysplastic', 'Normal or slightly lax', 'Shallow acetabular cup'],
          ['2. Reduced but dislocatable (Barlow +)', 'Head in socket but can be pushed out', 'Unstable on stress'],
          ['3. Dislocated but reducible (Ortolani +)', 'Head out at rest, reduces with manoeuvre', 'Head outside the socket'],
          ['4. Dislocated and irreducible', 'Stiff, asymmetric abduction, tight adductors', 'Head outside the socket']
        ], credit: 'Apley 10e, chapter 19, pp. 531–532. Summarised.', always: true },
        { t: 'p', text: 'For ultrasound grading use the Graf table in the Imaging section.' }
      ],
      refs: ['apley10-ch19']
    },
    {
      kind: 'decision',
      quick: [
        { t: 'table', head: ['Situation', 'AAOS recommendation (strength)'], rows: [
          ['Universal newborn ultrasound', 'Do not perform (moderate)'],
          ['Breech, family history or history of clinical instability', 'Perform an imaging study before 6 months (strong)'],
          ['Previously normal exam', 'Re-examine at later visits before 6 months (moderate)'],
          ['Under 6 weeks with a positive instability exam', 'May obtain an ultrasound to guide bracing (limited)'],
          ['4 months or older', 'May use an AP pelvis X-ray instead of ultrasound (limited)'],
          ['Stable hip with ultrasound abnormality', 'Observe without a brace (limited)'],
          ['Positive instability exam', 'Brace immediately or after a delay of 2 to 9 weeks (limited)'],
          ['Choice of brace', 'von Rosen splint over Pavlik, Craig or Frejka splints (moderate)'],
          ['During bracing', 'Serial physical exams and periodic imaging (limited)']
        ], credit: 'AAOS CPG, Detection and Nonoperative Management of Pediatric DDH in Infants up to Six Months of Age (2014; recommendations updated 2022). Strengths as in the 2022 update.', always: true },
        { t: 'table', head: ['Apley (textbook)', 'Detail'], rows: [
          ['Ortolani positive', 'Start treatment as soon as practical'],
          ['Barlow positive', 'May delay up to 2 weeks. If no improvement clinically or on ultrasound at 2 weeks, start treatment'],
          ['Pavlik harness', 'Worn 24 hours a day. Usually about 12 weeks, not over 20 weeks, few clinicians under 6 weeks. If a dislocated hip is not reduced in 3 to 4 weeks, stop it. Success is best if started before 8 weeks'],
          ['Stable but dysplastic, or unstable only on dynamic ultrasound', 'Complex and controversial. Decide on several data points and keep monitoring'],
          ['Cannot reduce or hold reduction in a brace', 'Examination under anaesthesia, arthrogram, closed reduction']
        ], credit: 'Apley 10e, chapter 19, p. 533–534. Summarised.', always: true },
        { t: 'warn', text: 'Stop the Pavlik harness if a complication such as femoral nerve palsy or avascular necrosis develops.', always: true }
      ],
      refs: ['aaos-ddh-2022', 'apley10-ch19']
    },
    {
      kind: 'surgical',
      quick: [
        { t: 'steps', items: [
          { title: 'Closed reduction', text: 'Under general anaesthetic with a dynamic arthrogram. Apply longitudinal traction, flex and abduct the hip, and lift the greater trochanter forward toward the socket. Pre-operative traction is controversial.' },
          { title: 'Check the arthrogram', text: 'Medial dye pooling over 7 mm means a high chance that closed reduction will fail.' },
          { title: 'Immobilise', text: 'Hip spica in the safe zone of Ramsey (the arc where the hip stays reduced without forced abduction). Adductor tenotomy is often added. Confirm with 3D imaging. About 12 weeks.' },
          { title: 'Open reduction if closed fails', text: 'Causes of failure: tight adductors, tight iliopsoas (hourglass on the arthrogram), contracted capsule, transverse acetabular ligament, ligamentum teres. Anterior approach with T-shaped capsulotomy. Excise the ligamentum teres and transverse ligament. Keep the labrum. Repair the capsule. Spica up to 12 weeks.' }
        ], always: true },
        { t: 'table', head: ['Osteotomy', 'Use'], rows: [
          ['Salter (innominate)', 'Rotates the socket around the pubic symphysis. Does not change socket volume. Increases stability and loading area'],
          ['Pemberton', 'Pericapsular, volume-changing. For a shallow socket with anterolateral deficiency. The triradiate cartilage must be open'],
          ['Proximal femoral varus derotation', 'Valgus and anteversion are typical. Corrects them if the hip is stable in internal rotation and abduction but subluxes in flexion'],
          ['Femoral shortening', 'Long-standing high dislocation in an older child, to lower the pressure on the head and reduce AVN risk'],
          ['Periacetabular (Ganz)', 'Teenagers with closed growth plates and young adults with dysplasia']
        ], credit: 'Apley 10e, chapter 19, pp. 534–536. Summarised.', always: true },
        { t: 'p', text: 'Timing of open reduction is debated: some wait for the ossific nucleus, others reduce early. A medial approach in children under 1 year is used by some but may carry a higher late AVN risk.' }
      ],
      refs: ['apley10-ch19']
    },
    {
      kind: 'postop',
      quick: [
        { t: 'list', items: [
          'Spica cast about 12 weeks after closed or open reduction. Keep control of the limb until the cast is on.',
          'Confirm reduction with 3D imaging.',
          'AAOS: examine serially during bracing and image from time to time (ultrasound or X-ray by age).'
        ], always: true }
      ],
      refs: ['aaos-ddh-2022', 'apley10-ch19']
    },
    {
      kind: 'rehab',
      quick: [
        { t: 'p', text: 'No rehabilitation protocol beyond bracing and casting was found in the sources.' }
      ],
      refs: ['apley10-ch19']
    },
    {
      kind: 'complications',
      quick: [
        { t: 'list', items: [
          'Pavlik harness: avascular necrosis of the femoral head, femoral nerve palsy, brachial plexus palsy, failure with poor positioning, prolonged treatment or poor parental compliance.',
          'Failed closed reduction from soft-tissue blocks.',
          'Later diagnosis: less favourable outcome and more surgery.',
          'Residual dysplasia: needs osteotomy.'
        ] }
      ],
      refs: ['apley10-ch19']
    },
    {
      kind: 'guidelines',
      quick: [
        { t: 'p', text: 'AAOS clinical practice guideline (2014, recommendations updated 2022) and AAOS Appropriate Use Criteria (2018) are the main sources. Apley 10e adds the technique. No IOA, European society or JBJS source was opened.' },
        { t: 'link', to: '/topic/limping-child', label: 'Limping child', sub: 'Older child with hip pain', always: true }
      ],
      refs: ['aaos-ddh-2022', 'apley10-ch19']
    },
    { kind: 'references', quick: [] }
  ]
};
