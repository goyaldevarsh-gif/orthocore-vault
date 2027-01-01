import { cards, dodont, facts, fig, how, ifthen, link, p, pack, quickFig, sequence, table, warn } from './kit';

/** Staying Out of Trouble in Pediatric Orthopaedics 2e: chapter and figure number as printed in the book. */
const S = (ch: number, f: string) => `Courtesy: Skaggs DL, Flynn JM, Kocher MS, Noonan KJ, Vitale MG (eds). Staying Out of Trouble in Pediatric Orthopaedics, 2nd ed. (Wolters Kluwer, 2021), Figure ${ch}-${f}.`;
/** Varshney, Essential Orthopedics: book page printed on the page (pdf page minus 29 in this section). */
const E = (ch: number, f: string, pg: string) => `Courtesy: Varshney MK (ed). Essential Orthopedics (Principles and Practice), 2 vols (Jaypee, 2016), chapter ${ch}, Figure ${f}, p. ${pg}.`;

/* ------------------------------------------------------------------ LLD: MEASURE, PREDICT, DECIDE */
export const paedsLldAssess = pack({
  id: 'paeds-lld-assess-guide', title: 'Leg Length Discrepancy: Measure, Predict, Decide', place: 'paedsLimb', updated: '2026-12-31',
  summary: 'The child with one leg shorter: which leg is abnormal, the clinical and block test, the long-leg film and scanogram, the pitfalls (contractures, foot height, pelvic obliquity), growth rules, the multiplier table, and the cut-offs that decide shoe lift, epiphysiodesis, shortening or lengthening. With pictures',
  aliases: ['leg length discrepancy', 'LLD', 'limb length inequality', 'short leg', 'one leg shorter', 'scanogram', 'teleoroentgenogram', 'long leg film', 'CT scanogram', 'EOS', 'bone age', 'Greulich Pyle', 'multiplier method', 'Paley multiplier', 'Moseley straight line', 'Anderson Green', 'Menelaus', 'White Menelaus', 'growth remaining', 'skeletal age', 'apparent leg length', 'true leg length', 'block test', 'pelvic obliquity', 'hemihypertrophy', 'Beckwith Wiedemann', 'Proteus', 'Klippel Trenaunay', 'fibular hemimelia short leg', 'ek pair chhota', 'ek taang chhoti'],
  badges: ['Staying Out of Trouble 2e ch. 28', 'Essential Orthopedics ch. 29'],
  basis: 'Staying Out of Trouble in Pediatric Orthopaedics 2e ch. 28 (Iobst and others) · Varshney, Essential Orthopedics ch. 29, pp. 731 to 737',
  tagline: 'Treat the discrepancy predicted at maturity, not today’s. Find which leg is abnormal, measure it standing and on film, and check every number twice before any permanent surgery.',
  stats: [
    ['Under 2 cm', 'Predicted at maturity: no treatment, or a shoe lift if it bothers the child', 'ok', 'Staying Out of Trouble ch. 28, Table 28-2; Essential Orthopedics ch. 29.'],
    ['2 to 6 cm', 'Epiphysiodesis if enough growth remains; acute shortening if mature', 'info', 'Staying Out of Trouble ch. 28, Table 28-2.'],
    ['6 to 20 cm', 'Limb reconstruction with one to three lengthenings', 'warn', 'Staying Out of Trouble ch. 28, Table 28-2 (Essential Orthopedics: 6 to 17 cm).']
  ],
  look: [
    ['Which leg is abnormal: the short one or the long one? A short leg often has coxa vara, bowing, a missing ACL or fibular hemimelia; a long leg often has skin or vascular anomalies (Proteus, Klippel-Trenaunay, neurofibromatosis).', 'Staying Out of Trouble ch. 28.'],
    ['Stand the child with knees straight, fingers on the iliac crests, and put blocks under the short leg until the pelvis is level. Look for contractures, scoliosis and pelvic tilt.', 'Staying Out of Trouble ch. 28.'],
    ['Standing long-leg film with a ruler; scanogram or CT scanogram when contractures are present; foot height on a lateral.', 'Staying Out of Trouble ch. 28.']
  ],
  act: [
    ['Write the scanogram as a table: femur, tibia and total on each side, and check that the two ways of adding agree.', 'Staying Out of Trouble ch. 28, Table 28-1.'],
    ['Predict the discrepancy at maturity with more than one method; trust it only when they agree.', 'Staying Out of Trouble ch. 28.'],
    ['Decide with the table of cut-offs, then plan to leave the short leg 0.5 to 1 cm shorter.', 'Staying Out of Trouble ch. 28.']
  ],
  flags: [
    ['A growth arrest or infection can make growth unpredictable. The final discrepancy is predictable only after a complete physeal arrest.', 'Staying Out of Trouble ch. 28.'],
    ['Bone age and chronological age differ by more than 2 years: pause before a permanent epiphysiodesis.', 'Staying Out of Trouble ch. 28.']
  ],
  numbers: ['3 cm apparent difference for every 10° of hip adduction or abduction', 'Physeal growth: proximal femur 4, distal femur 10, proximal tibia 6, distal tibia 5 mm a year', 'Growth ends about age 14 in girls and 16 in boys'],
  key: [
    ['A small discrepancy is normal: 32% of military recruits had 0.5 to 1.5 cm, 4% over 1.5 cm.', 'Staying Out of Trouble ch. 28.'],
    ['Most errors in leg-length surgery are miscalculations, not operative errors.', 'Staying Out of Trouble ch. 28.'],
    ['Function matters more than length.', 'Staying Out of Trouble ch. 28.']
  ],
  glance: [
    cards('Measure it three ways', ['Ruler', 'Standing and blocks', 'Level the pelvis with blocks under the short leg.', 'ok'], ['Search', 'Long-leg film or scanogram', 'Femur, tibia, foot height; look for joint problems.', 'info'], ['Move', 'Contractures', 'Adducted hip, flexed knee or equinus change the apparent length.', 'warn']),
    sequence('Child with a short leg, in order', 'Which limb is abnormal; cause: congenital or developmental', 'Block test, check joints, spine and neurology', 'Long-leg film or scanogram; chart femur and tibia', 'Predict the discrepancy at maturity by two or more methods', 'Decide by the cut-offs: shoe, epiphysiodesis, shortening, lengthening'),
    dodont(['Use a ruler or a marker on every film', 'Chart femur, tibia and total and check both sums', 'Examine the sitting spine to separate scoliosis from LLD'], ['Measure from the anterior superior iliac spine to the malleolus and trust it', 'Treat a 1-inch rule as a rule', 'Predict final length in a child with infections or physeal arrests'])
  ],
  mistakes: [
    ['Trusting a tape measure from the spine to the medial malleolus', 'It varies a lot, and misses foot height and contractures.', 'Use the standing block test and a long-leg film (Staying Out of Trouble ch. 28).'],
    ['Believing the scanogram shows every level of the discrepancy', 'It leaves out the foot and the shafts. A 4 cm clinical difference had only 2 cm at the tibia; the rest was lost foot height.', 'Add a lateral foot film and a standing long-leg film (Staying Out of Trouble ch. 28).'],
    ['Timing a permanent epiphysiodesis on one prediction', 'Studies show 51% to 71% of patients ended with more than 1 to 1.5 cm discrepancy because of timing errors.', 'Check with two methods and cross-check the arithmetic (Staying Out of Trouble ch. 28).']
  ],
  from: 'Skaggs et al., Staying Out of Trouble in Pediatric Orthopaedics 2e ch. 28; Varshney, Essential Orthopedics ch. 29, pp. 731 to 737.',
  parts: [
    { id: 'clinic', title: 'Examine: which leg, true or apparent', refs: ['sootp-ch28', 'varshney-2016'], blocks: [
      facts(
        ['LLD is structural (the bones differ) or functional (the bones match but a joint is contracted). Some children have both.', 'Staying Out of Trouble ch. 28.'],
        ['An adducted hip makes the leg look shorter and an abducted hip longer: about 3 cm of apparent difference for each 10°. A flexed knee shortens and an equinus ankle lengthens the leg.', 'Staying Out of Trouble ch. 28.'],
        ['Block test: standing, knees straight, fingers on both iliac crests, put blocks under the short leg until the pelvis is level. Less accurate in obese children, after Salter osteotomy, and when the child bends the long knee or has an equinus on the short side.', 'Staying Out of Trouble ch. 28.'],
        ['The child usually feels best with the short limb slightly undercorrected. Sacral dimples show pelvic obliquity in a thin child. Prone with knees flexed 90°, you can compare thigh and leg segments and show the parents.', 'Staying Out of Trouble ch. 28.'],
        ['Look for the cause: neurofibromatosis, tumours, neurological disorders. Examine the spine sitting to separate scoliosis from LLD.', 'Staying Out of Trouble ch. 28.'],
        ['Before lengthening: hip, knee (is the ACL missing?), patella and ankle stability, rotation, scars, blood flow and nerve function; a drop foot may be best left slightly short.', 'Staying Out of Trouble ch. 28.']
      ),
      quickFig('paeds-lld-apparent-real', 'Apparent length (A) and real length (B) are different measurements; assess pelvic obliquity and contractures first.', E(29, '42A and B', '732')),
      fig('paeds-lld-pelvic-obliquity', 'Pelvic obliquity can cause an apparent leg length difference on the examining table.', S(28, '2')),
      table('Causes of LLD (Essential Orthopedics, Table 3)', ['Shortens the limb', 'Lengthens the limb'], [
        ['Femoral deficiency, tibial and fibular hemimelia, pseudarthrosis of the tibia', 'Post-traumatic overgrowth, osteomyelitis, inflammatory arthritis'],
        ['Polio, hemimyelomeningocele, peripheral neuropathy', 'Overgrowth: neurofibromatosis, Klippel-Trenaunay, Beckwith-Wiedemann, Proteus, hemihypertrophy'],
        ['Malunion, physeal injury', ''],
        ['Blount disease, Perthes, DDH', ''],
        ['Russell-Silver, infection, tumour, irradiation, iatrogenic physeal damage', '']
      ], 'Source: Essential Orthopedics ch. 29, p. 731.')
    ] },
    { id: 'imaging', title: 'Measure on film', refs: ['sootp-ch28', 'varshney-2016'], blocks: [
      facts(
        ['Standing teleoroentgenogram (long-leg AP, hips to ankles, patellae forward) is the first film. It shows whole-limb length and alignment and the shafts; the beam is oblique at the hip and ankle and magnifies by up to about 10% (equal on both sides).', 'Staying Out of Trouble ch. 28.'],
        ['Put a ruler or marker in the picture. Stand the child on blocks under the short leg and note the block size on the film.', 'Staying Out of Trouble ch. 28.'],
        ['Scanogram: accurate for femur and tibia length if there is no contracture, but not weight-bearing, and it leaves out the foot and the shafts. CT scanogram where there are contractures, and it measures rotation too.', 'Staying Out of Trouble ch. 28.'],
        ['Foot height: take a standing lateral. Up to 2 cm of discrepancy can lie in the foot (fibular hemimelia, over-corrected clubfoot).', 'Staying Out of Trouble ch. 28.'],
        ['EOS biplanar imaging gives lower dose and measures alignment together with length, but few hospitals have it and the child must stand still for 30 seconds.', 'Staying Out of Trouble ch. 28.'],
        ['Essential Orthopedics lists four techniques: teleradiograph, orthoradiograph (separate exposures at hip, knee and ankle), scanogram (the cassette is moved) and CT scanogram, the current standard.', 'Essential Orthopedics ch. 29.']
      ),
      table('Chart the scanogram (Table 28-1 in the book)', ['', 'Femur', 'Tibia', 'Femur + tibia'], [
        ['Right', '32.7 cm', '26.8', '59.5'],
        ['Left', '35.0', '22.3', '57.3'],
        ['Difference', '−2.3', '4.5', '2.2 = LLD']
      ], 'Source: Staying Out of Trouble ch. 28, Table 28-1. The total is worked out two ways: subtract the totals, and add the differences.'),
      fig('paeds-lld-radiology-techniques', 'Three film techniques: teleradiogram (single exposure), orthoradiogram (three exposures) and scanogram (the cassette is slid).', E(29, '43A to C', '732')),
      fig('paeds-lld-clinical-vs-scanogram', 'A 14-year-old with a 4 cm clinical difference: the scanogram shows 2 cm at the tibia; the other 2 cm is lost foot height after a pantalar release for clubfoot.', S(28, '3')),
      fig('paeds-lld-foot-height', 'Fibular hemimelia: foot height is lower on the affected side (A, 63 mm) than on the normal side (B, 75.8 mm). A scanogram does not show it.', S(28, '4')),
      fig('paeds-lld-scanogram-check', 'Quick check of your arithmetic: lay a tape or ruler along the film from the top of the femur to the bottom of the tibia on both sides; the difference should equal the calculated LLD.', S(28, '5'))
    ] },
    { id: 'growth', title: 'Growth rules and predicting the discrepancy', refs: ['sootp-ch28', 'varshney-2016'], blocks: [
      facts(
        ['Aim for the discrepancy predicted at skeletal maturity, not the current one.', 'Staying Out of Trouble ch. 28.'],
        ['Growth ends about age 14 in girls and 16 in boys, later or earlier in skeletal dysplasia, metabolic disease or after chemotherapy. One third of spina bifida children have precocious puberty; Blount disease often has an advanced bone age.', 'Staying Out of Trouble ch. 28.'],
        ['Rough rates a year: proximal femur 4 mm, distal femur 10 mm, proximal tibia 6 mm, distal tibia 5 mm. Standing height is about 50% of adult height at 2 years, 60% at 5, 80% at 9. After age 5, tibial length stays about 80% of femoral length.', 'Staying Out of Trouble ch. 28.'],
        ['Final height rule: half the sum of the parents’ heights, plus 6.5 cm for a boy or minus 6.5 cm for a girl.', 'Staying Out of Trouble ch. 28.'],
        ['Skeletal age: the Greulich and Pyle atlas is subject to wide variation (in one study half the children differed by more than 1 year between readers). When bone age and chronological age differ by more than 2 years, pause before an epiphysiodesis.', 'Staying Out of Trouble ch. 28.'],
        ['White-Menelaus rule (arithmetic): girls stop at 14, boys at 16; the distal femur grows 10 mm a year and the proximal tibia 6 mm; the discrepancy grows 3 mm a year. Simple, but best only for the last few years of growth in a congenital difference.', 'Essential Orthopedics ch. 29, p. 734.']
      ),
      fig('paeds-lld-growth-rates', 'Annual growth of the lower limb physes: proximal femur 4, distal femur 10, proximal tibia 6, distal tibia 5 mm per year.', S(28, '6')),
      table('Four methods, one idea', ['Method', 'What it uses', 'Note'], [
        ['Arithmetic (White-Menelaus)', 'Chronological age; fixed growth rates', 'Simple; rough'],
        ['Growth remaining (Anderson-Green)', 'Skeletal age, growth percentile', 'Needs a reliable bone age; tall children gain more from an epiphysiodesis'],
        ['Straight-line graph (Moseley)', 'Several measurements over time and percentiles', 'Gold standard but needs many data points; use the sex-specific chart'],
        ['Multiplier (Paley)', 'One measurement, age and sex', 'Quick; reliable for congenital differences; not for acquired growth disturbance']
      ], 'Source: Staying Out of Trouble ch. 28; Essential Orthopedics ch. 29, pp. 733 to 736.'),
      fig('paeds-lld-growth-remaining', 'Growth remaining in the distal femur and proximal tibia by skeletal age, for girls (left) and boys (right).', E(29, '45', '735')),
      fig('paeds-lld-straight-line', 'Moseley straight-line graph: assessment of past growth, prediction of future growth and effect of surgery.', E(29, '47A to C', '737'))
    ], more: [
      warn('Use more than one method. If the chart, the rule of thumb and the multiplier agree, the prediction is probably safe (Staying Out of Trouble). After neonatal sepsis, a physeal arrest, infection, tumour or a malunion, growth is not predictable, so the final discrepancy cannot be calculated; in a femoral malunion the leg can speed up and recover 1 to 2 cm.')
    ] },
    { id: 'multiplier', title: 'The multiplier table', refs: ['varshney-2016', 'sootp-ch28'], blocks: [
      p('How to use it: the discrepancy at maturity is the discrepancy now times the multiplier for the child’s age and sex. Use the column of the bone that is short. This is reliable for a congenital difference, where the percentage difference stays constant; do not use it where the growth rate changed after infection, fracture or surgery.'),
      table('Multipliers (Fig. 46 in the book)', ['Age (years)', 'Boys femur', 'Boys tibia', 'Girls femur', 'Girls tibia'], [
        ['0', '5.90', '5.40', '4.64', '4.76'], ['1', '3.26', '3.21', '2.94', '2.99'], ['2', '2.60', '2.56', '2.39', '2.39'], ['3', '2.24', '2.22', '2.05', '2.06'],
        ['4', '2.00', '2.00', '1.82', '1.84'], ['5', '1.82', '1.82', '1.66', '1.67'], ['6', '1.68', '1.69', '1.53', '1.54'], ['7', '1.56', '1.57', '1.42', '1.43'],
        ['8', '1.46', '1.47', '1.33', '1.34'], ['9', '1.37', '1.38', '1.26', '1.26'], ['10', '1.30', '1.31', '1.19', '1.18'], ['11', '1.24', '1.24', '1.12', '1.12'],
        ['12', '1.18', '1.17', '1.07', '1.06'], ['13', '1.12', '1.11', '1.03', '1.02'], ['14', '1.07', '1.06', '1.00', '1.00'], ['15', '1.03', '1.03', '', ''],
        ['16', '1.01', '1.01', '', ''], ['17', '1.00', '1.00', '', '']
      ], 'Source: Essential Orthopedics ch. 29, Fig. 46, p. 736. Transcribed from the figure; the book gives the formula m = Δ × M.'),
      p('Example (ours, not the book’s): a boy aged 8 with a femur 2.0 cm short has 2.0 × 1.46 = 2.9 cm predicted at maturity.'),
      fig('paeds-lld-multiplier-table', 'The multiplier chart as printed.', E(29, '46', '736'))
    ] },
    { id: 'which', title: 'Which one, and when', refs: ['sootp-ch28', 'varshney-2016'], blocks: [
      table('Traditional guideline (Table 28-2)', ['Predicted at maturity', 'What to do'], [
        ['Under 2 cm', 'No treatment; shoe lift if symptomatic'],
        ['2 to 6 cm', 'Epiphysiodesis if enough growth remains; acute shortening if mature; lengthening if an osteotomy is needed for deformity anyway'],
        ['6 to 20 cm', 'Limb reconstruction: one to three lengthenings, with or without growth arrest'],
        ['Over 20 cm', 'Amputation and prosthesis']
      ], 'Source: Staying Out of Trouble ch. 28, Table 28-2 (to be adjusted to the child). Essential Orthopedics ch. 29 gives 6 to 17 cm for lengthening and over 17 cm for amputation or rotationplasty.'),
      ifthen('Which one, and when', [
        ['Predicted under 2 cm, no symptoms', 'Leave alone and review', 'Staying Out of Trouble ch. 28.'],
        ['2 to 6 cm, growth remaining, reliable prediction', 'Epiphysiodesis of the long side', 'Staying Out of Trouble ch. 28.'],
        ['2 to 6 cm, skeletally mature', 'Acute shortening (proximal femur)', 'Staying Out of Trouble ch. 28.'],
        ['6 to 20 cm', 'Lengthening, perhaps combined with epiphysiodesis', 'Staying Out of Trouble ch. 28.'],
        ['Over 20 cm, or a bad foot and joints', 'Amputation and prosthesis (consider second opinions)', 'Staying Out of Trouble ch. 28.'],
        ['Paralysed short leg', 'Undercorrect by 1 to 2 cm so the foot clears the ground', 'Essential Orthopedics ch. 29.']
      ], 'Staying Out of Trouble ch. 28; Essential Orthopedics ch. 29. The steps are the authors’ practice, not a rule.'),
      link('/topic/paeds-lld-treat-guide', 'Leg length: treatment', 'Shoe lift, epiphysiodesis, shortening, lengthening')
    ] }
  ],
  refs: ['sootp-ch28', 'varshney-2016'],
  verify: [
    'The treatment cut-offs differ by book: Staying Out of Trouble gives 6 to 20 cm for lengthening and over 20 cm for amputation; Essential Orthopedics gives 6 to 17 cm and over 17 cm. We show both.',
    'The multiplier table was transcribed from the printed figure in Essential Orthopedics. Paley’s original paper was not opened.',
    'No calculator is built from this table yet. The multiplier is a ratio of two numbers the surgeon already has, so we show the table and a worked example instead.',
    'Anderson-Green growth charts and the Moseley graph are shown as printed in Essential Orthopedics; the original sources were not opened.'
  ]
});

/* ------------------------------------------------------------------ LLD: TREATMENT */
export const paedsLldTreat = pack({
  id: 'paeds-lld-treat-guide', title: 'Leg Length Discrepancy Treatment: Shoe Lift, Epiphysiodesis, Shortening, Lengthening', place: 'paedsLimb', updated: '2026-12-31',
  summary: 'The four ways to equalise leg length: shoe lift, epiphysiodesis (staples, screws, percutaneous drill), acute shortening, and lengthening with a fixator or a magnetic nail. Timing, technique, pitfalls and what to watch in the joints. With pictures',
  aliases: ['epiphysiodesis', 'physiodesis', 'Phemister', 'percutaneous epiphysiodesis', 'Canale', 'transphyseal screws', 'Blount staples', 'eight plate', 'femoral shortening', 'limb lengthening', 'distraction osteogenesis', 'Ilizarov', 'external fixator lengthening', 'Precice nail', 'magnetic nail', 'lengthening nail', 'regenerate', 'pin site infection', 'shoe lift', 'shoe raise', 'heel lift', 'amputation Syme', 'rotationplasty', 'taang lambi karna', 'physeal arrest leg length'],
  badges: ['Staying Out of Trouble 2e ch. 28', 'Essential Orthopedics ch. 29'],
  basis: 'Staying Out of Trouble in Pediatric Orthopaedics 2e ch. 28 (Iobst and others) · Varshney, Essential Orthopedics ch. 29, pp. 736 to 741',
  tagline: 'Shoe lift for small and unwilling, epiphysiodesis for 2 to 6 cm with growth left, shortening when mature, lengthening for more. Aim 0.5 to 1 cm short, never long.',
  stats: [
    ['5 cm', 'Most children tolerate up to 4 to 5 cm; lifts over 5 cm cause ankle sprains', 'info', 'Staying Out of Trouble ch. 28; Essential Orthopedics ch. 29.'],
    ['0.5 to 1 cm', 'Undercorrection to aim for', 'ok', 'Staying Out of Trouble ch. 28.'],
    ['20% of length', 'Where complications multiply in congenital lengthening', 'warn', 'Staying Out of Trouble ch. 28.']
  ],
  look: [
    ['Predicted discrepancy at maturity (from the assessment page), bone age, remaining growth, joints above and below.', 'Staying Out of Trouble ch. 28.'],
    ['What the child and family want: shoe lift, a smaller operation, or a long lengthening they can support.', 'Staying Out of Trouble ch. 28.'],
    ['Soft tissues: contractures, scars, nerves, blood flow.', 'Staying Out of Trouble ch. 28.']
  ],
  act: [
    ['Small: shoe lift 1 to 2 cm less than the film discrepancy.', 'Staying Out of Trouble ch. 28.'],
    ['2 to 6 cm with growth left: percutaneous drill epiphysiodesis, timed by two methods and a few months late rather than early.', 'Staying Out of Trouble ch. 28.'],
    ['Mature, or over 6 cm: femoral shortening or lengthening; stabilise adjacent joints first.', 'Staying Out of Trouble ch. 28.']
  ],
  flags: [
    ['A loss of knee extension during lengthening comes before knee subluxation: stop and release.', 'Staying Out of Trouble ch. 28.'],
    ['Stop lengthening when there is no regenerate on the film by the third week, or when the joint will not move.', 'Staying Out of Trouble ch. 28.']
  ],
  numbers: ['Lift up to 5 cm; keep it 1 to 2 cm below the standing film value', 'Shortening: not over 15% of bone length or 5 to 6 cm; proximal femur', 'Lengthening: start the soft tissue counts at 10%; trouble at 20% or about 6 cm in congenital cases'],
  key: [
    ['Function is more important than length.', 'Staying Out of Trouble ch. 28.'],
    ['An epiphysiodesis of the long leg is a compensation, not a cure: it slows the long side.', 'Essential Orthopedics ch. 29.'],
    ['Lengthening is a process of surgery, distraction and consolidation, not a single operation.', 'Staying Out of Trouble ch. 28.']
  ],
  glance: [
    cards('Four tools', ['Footprints', 'Shoe lift', 'Under 5 cm; first for the reluctant.', 'ok'], ['Ruler', 'Epiphysiodesis', 'Slow the long leg; timing is everything.', 'op'], ['Scissors', 'Shortening', 'Mature child; proximal femur.', 'info'], ['Move', 'Lengthening', 'Nail or fixator; watch the joints.', 'warn']),
    sequence('Epiphysiodesis, in order', 'Predict maturity discrepancy by two methods; check bone age', 'Pick the physes (distal femur, proximal tibia)', 'Percutaneous drill under fluoroscopy, ablating about half the physis', 'Check for angular drift at 6 months; repeat early if partial', 'Follow to maturity; the short leg ends slightly shorter'),
    dodont(['Add a few months to the planned date for a drill epiphysiodesis', 'Explain to the family that only one or two plates are closed', 'Stabilise the hip, knee and ankle before lengthening'], ['Use tension band plates for LLD (screws fracture, deformity)', 'Drill the proximal femur for osteomyelitis as a routine (one expert has stopped)', 'Walk on a lengthening for a bone that has not consolidated'])
  ],
  mistakes: [
    ['Operating too early on the long leg', 'The long leg becomes the short one; families are upset. Undercorrect by 0.5 to 1 cm.', 'Add months to the predicted date for a drill method (Staying Out of Trouble ch. 28).'],
    ['Lengthening without looking after the joints', 'The knee or hip may subluxate; loss of extension warns first.', 'Examine the joints at every visit and take films that include them; stop or release if movement falls (Staying Out of Trouble ch. 28).'],
    ['Taking off the fixator early', 'Regenerate fractures occur in 10% to 15% in some series.', 'It is better to remove a month too late than a day too early; use film evidence of cortex in two planes (Staying Out of Trouble ch. 28).']
  ],
  from: 'Skaggs et al., Staying Out of Trouble in Pediatric Orthopaedics 2e ch. 28; Varshney, Essential Orthopedics ch. 29, pp. 736 to 741.',
  parts: [
    { id: 'lift', title: 'Shoe lift', refs: ['sootp-ch28', 'varshney-2016'], blocks: [
      facts(
        ['Most children manage 4 to 5 cm by flexing the long knee or walking on the toes of the short leg. A shoe lift does not prevent hip or spine arthritis.', 'Staying Out of Trouble ch. 28.'],
        ['Reasonable reasons for a lift: the child wants it, or the short leg is getting a fixed equinus contracture. Use a lift 1 to 2 cm less than the standing film value, especially with a knee contracture or drop foot.', 'Staying Out of Trouble ch. 28.'],
        ['Up to 2 cm can go inside the shoe to hide it and the rest outside. Lifts over 5 cm are poorly tolerated and cause ankle sprains, because the subtalar muscles cannot resist inversion; add an orthotic extension up the back for a higher lift.', 'Essential Orthopedics ch. 29.'],
        ['In some children a short leg helps: a stiff ankle or a drop foot with an AFO clears the toes better. In a fixed pelvic obliquity the discrepancy may be a compensation; equalising it can unbalance the spine.', 'Staying Out of Trouble ch. 28.']
      ),
      fig('paeds-lld-shoe-lift', 'A built-up shoe. Lifts over 5 cm are poorly tolerated.', E(29, '48', '738'))
    ] },
    { id: 'epi', title: 'Epiphysiodesis: slow the long leg', refs: ['sootp-ch28', 'varshney-2016'], blocks: [
      facts(
        ['Explain it to the family: only one or two growth plates are closed, not the child’s whole growth. A long-leg film showing the four physes helps. Let the child stand on the long leg and then the short leg.', 'Staying Out of Trouble ch. 28.'],
        ['Timing is an educated guess about growth remaining. Aim for the short leg to end slightly shorter. Two series found 71% of patients with more than 1.5 cm and 51% with more than 1.0 cm left because of timing errors.', 'Staying Out of Trouble ch. 28.'],
        ['In a physeal arrest, closing the matching plate of the other leg stops the discrepancy getting worse but does not correct it unless another plate in the long limb is closed.', 'Staying Out of Trouble ch. 28.'],
        ['Methods: open Phemister-type block rotation (four incisions, unsightly scar); Blount staples (temporary, rebound growth and failure; do not use tension-band plates for LLD); transphyseal screws (6.5 mm fully threaded, distal femur or fibula; tends to undercorrect; avoid in the proximal tibia); percutaneous drill (the gold standard, about half of the physis removed).', 'Staying Out of Trouble ch. 28; Essential Orthopedics ch. 29.'],
        ['Drill technique: a K-wire in the physis guides a cannulated drill or 7 mm reamer (3.5 or 4.5 mm in the distal tibia and fibula). Image often, because the instrument slides into the soft cancellous bone; follow the undulating distal femoral physis with a curved curette. Remove fluid by suction before the image.', 'Staying Out of Trouble ch. 28.'],
        ['In a proximal tibial epiphysiodesis in a young child, consider the proximal fibula as well so the head does not become prominent (identify the peroneal nerve; ultrasound can help).', 'Staying Out of Trouble ch. 28.'],
        ['Complications: incomplete closure gives angular growth or continued growth; look for arrest lines within 6 months and repeat early.', 'Staying Out of Trouble ch. 28.']
      ),
      quickFig('paeds-lld-physiodesis-types', 'Techniques of physiodesis: Phemister block rotation (A, B), Blount staples (C, D), percutaneous methods (E to G) and the 8-plate (H).', E(29, '49A to H', '739')),
      fig('paeds-lld-epiph-drill-technique', 'Minimalist percutaneous epiphysiodesis from one side: drill almost to the far side with multiple passes, windshield-wipe, then curette the part near the entry point.', S(28, '11')),
      fig('paeds-lld-epiph-drill-ankle', 'A 9-year-old girl with a partial distal tibial arrest after an ankle fracture: bilateral distal tibia ablation with a 4.5 mm cannulated drill.', S(28, '10')),
      fig('paeds-lld-epiph-screws-oi', 'A boy with osteogenesis imperfecta: percutaneous transphyseal screws, chosen because a drill would risk a pathological fracture.', S(28, '9'))
    ] },
    { id: 'shorten', title: 'Acute shortening', refs: ['sootp-ch28', 'varshney-2016'], blocks: [
      facts(
        ['For a mature child, or one whose remaining growth is too little to correct the discrepancy. Knee heights will differ but this is not a functional problem if the family is told.', 'Staying Out of Trouble ch. 28.'],
        ['Shorten the femur, not the tibia. Tibial shortening needs a fibular osteotomy and has a higher risk of compartment syndrome, neurovascular injury and nonunion.', 'Staying Out of Trouble ch. 28; Essential Orthopedics ch. 29.'],
        ['Do it proximally, at the lesser trochanter level, proximal to most of the quadriceps origin; mid-shaft shortening weakens the knee extensors more. Avoid shortening over 15% of the bone or about 5 to 6 cm. Control rotation and use an intramedullary rod, blade plate or locking plate.', 'Staying Out of Trouble ch. 28; Essential Orthopedics ch. 29.'],
        ['Closed intramedullary femoral shortening is difficult: the saw needs a canal of about 12 mm, you must vent the femur first to avoid fat embolism, and the cuts are awkward. It looks easy but is a “futzy” operation.', 'Staying Out of Trouble ch. 28.']
      ),
      fig('paeds-lld-shortening-sites', 'Sites for shortening procedures in the femur and tibia.', E(29, '50A to D', '740')),
      fig('paeds-lld-femoral-shortening-closed', 'Closed femoral shortening in a 16-year-old with fibular hemimelia and a 3.5 cm discrepancy: initial cut, check with a radiopaque ruler, nail, and healing at 4 months. The osteotomy could have been more proximal.', S(28, '12'))
    ] },
    { id: 'lengthen', title: 'Lengthening: plan and prepare', refs: ['sootp-ch28', 'varshney-2016'], blocks: [
      facts(
        ['Preparatory surgery first: before any lengthening, the joints above and below must be stable. A hip with a centre-edge angle under 20° needs a pelvic osteotomy; congenital cases are often cruciate deficient, and in fibular hemimelia the ankle may need spanning against equinus.', 'Staying Out of Trouble ch. 28.'],
        ['Expect a process, not a procedure: surgery, weeks of distraction, months of consolidation. For congenital deficiency, about 20% of length is where pain and complications become overwhelming; soft-tissue tension rises after 10%. Several small lengthenings are better than one big one.', 'Staying Out of Trouble ch. 28.'],
        ['With an external fixator the families should expect a 100% complication rate and extra surgery: one to apply, one between for a complication, and one to remove. A magnetic intramedullary nail has far fewer pin problems, and may lower the discrepancy at which lengthening is offered.', 'Staying Out of Trouble ch. 28.'],
        ['Check the family: they will help with fixator or nail adjustment, pin care, weight-bearing, daily physiotherapy and weekly visits. Bring in a psychologist if you are unsure.', 'Staying Out of Trouble ch. 28.'],
        ['Example life plan for a congenital 20 cm discrepancy (one author): stabilise the joints at 2 years; lengthen 4 to 5 cm at 4 years; 5 cm at 8 years; combine a third lengthening with an epiphysiodesis at 12, or a fourth lengthening at maturity.', 'Staying Out of Trouble ch. 28 (Iobst).'],
        ['Femur lengthening to about 10 cm and tibia to 7 cm is the top; beyond 15 to 20 cm in total combine with shortening of the other leg. Do not lengthen when knee flexion is under 60° (Wagner) or a flexion contracture is over 10°.', 'Essential Orthopedics ch. 29, p. 741.'],
        ['Over 20 cm, or with severe joint instability, think about amputation. Syme amputation in childhood showed no difference from normal adults in psychological tests and walking (Birch). Offer second opinions before this irreversible step.', 'Staying Out of Trouble ch. 28.']
      ),
      fig('paeds-lld-lengthening-nail-case', 'A 14-year-old, 5 ft 2 in, with 4.2 cm LLD who refused a growth arrest. At 16 he had a femoral lengthening with a magnetic nail; the leg lengths ended equal.', S(28, '13'))
    ] },
    { id: 'fixator', title: 'External fixator lengthening: pitfalls', refs: ['sootp-ch28'], blocks: [
      how(
        ['Femur', 'Start in some valgus (it drifts into varus). Consider releasing the iliotibial band. After applying the frame, flex the knee through a full range to free the pins. Expect poor knee movement and keep extension.', 'Staying Out of Trouble ch. 28.'],
        ['Tibia', 'Remove 1 cm of fibula to stop consolidation. Fix across the syndesmosis to stop the distal fibula migrating. The tibia drifts into valgus and procurvatum: over-lengthen 1 to 1.5 cm and manipulate, or add the deformity parameters to a hexapod programme.', 'Staying Out of Trouble ch. 28.'],
        ['First X-ray', 'A week after starting distraction, confirm the bone is lengthening. Be sure the osteotomy is complete before leaving the operating room.', 'Staying Out of Trouble ch. 28.'],
        ['Joints', 'Avoid bifocal and ipsilateral lengthening. Look at the joint above and below at every visit. Loss of knee extension always comes before knee subluxation. Stop at persistent loss.', 'Staying Out of Trouble ch. 28.'],
        ['Nerves', 'Peroneal neuropraxia: stop lengthening at once; early decompression improves recovery.', 'Staying Out of Trouble ch. 28.'],
        ['Pin sites', 'Expect infection; a reasonable first treatment is 10 days of an oral antibiotic (the book names cephalexin). Avoid caustic agents. Periarticular pin infections can cause septic arthritis.', 'Staying Out of Trouble ch. 28.'],
        ['Regenerate', 'Should be visible by week 3; do not continue into a “black hole”. Remove the fixator only when cortices are visible in two planes. Lengthen through the metaphysis when possible. Protect afterwards with a brace and crutches, or nail the femur with flexible nails.', 'Staying Out of Trouble ch. 28.']
      ),
      fig('paeds-lld-fixator-iliotibial', 'After femoral fixator placement, take the knee through a full range of motion to free the pins from the iliotibial band.', S(28, '15')),
      fig('paeds-lld-fixator-knee-flexion', 'A modest 3 cm femoral lengthening with a maximum knee flexion of 30° under anaesthesia; with physical therapy flexion returned to near normal in 6 months.', S(28, '16')),
      fig('paeds-lld-tibial-fixator', 'Tibial lengthening: bent pins and healed fibula raised suspicion; the proximal fibular physis had separated.', S(28, '17')),
      fig('paeds-lld-hip-knee-subluxation', 'Joints at risk: a hip dislocated after a femoral lengthening in an abnormal hip, and posterior knee subluxation after 3.5 cm of lengthening.', S(28, '14')),
      fig('paeds-lld-pin-site-infection', 'Pin tract infection (A) and osteomyelitis changes after pin removal (B).', S(28, '18')),
      fig('paeds-lld-pin-site-drainage', 'Pin sites with drainage and inflammatory tissue: consider antibiotics and irrigation.', S(28, '19')),
      fig('paeds-lld-regenerate-fracture', 'Fracture through regenerate bone after a femoral lengthening, with deformity.', S(28, '20')),
      fig('paeds-lld-fracture-pin-hole', 'Fracture through a pin hole after device removal, and a distal femoral metaphyseal fracture through osteopenic bone.', S(28, '21'))
    ] },
    { id: 'nail', title: 'Magnetic intramedullary lengthening nail', refs: ['sootp-ch28'], blocks: [
      facts(
        ['Still limb lengthening: joint subluxation and contracture can occur, and a nail cannot span the joints, so watch them even more.', 'Staying Out of Trouble ch. 28.'],
        ['The canal must take at least 10 mm. Vent the femur to avoid fat embolism and to leave reamings as graft at the osteotomy. Entry through the very medial tip of the greater trochanter (more lateral gives proximal varus); never through the piriformis fossa in an immature femur, to avoid AVN.', 'Staying Out of Trouble ch. 28.'],
        ['Distraction rate about 0.25 mm three or four times a day (the device in the book gives 0.33 mm three times a day). For a tibial nail extend the latency and start at 0.66 to 0.75 mm a day, because tibial regenerate forms more slowly.', 'Staying Out of Trouble ch. 28.'],
        ['Touch-down weight-bearing during distraction and the first month of consolidation; advance monthly with the callus. The nail can be exchanged for a trauma nail after distraction. It is removed after 9 to 12 months.', 'Staying Out of Trouble ch. 28.']
      ),
      fig('paeds-lld-magnetic-nail', 'A magnetic lengthening nail is distracted by an external magnet, at home, a few times a day.', S(28, '22'))
    ] },
    { id: 'which', title: 'Which one, and when', refs: ['sootp-ch28', 'varshney-2016'], blocks: [
      ifthen('Which one, and when', [
        ['Under 2 cm predicted', 'Observe; lift if the child wants it', 'Staying Out of Trouble ch. 28.'],
        ['Under 5 cm, child reluctant or not a surgical candidate', 'Shoe lift (1 to 2 cm less than the standing film)', 'Staying Out of Trouble ch. 28; Essential Orthopedics ch. 29.'],
        ['2 to 6 cm with growth left', 'Percutaneous drill epiphysiodesis; screws or staples in brittle bone', 'Staying Out of Trouble ch. 28.'],
        ['Mature, 2 to 6 cm', 'Femoral shortening at the proximal femur', 'Staying Out of Trouble ch. 28.'],
        ['Over 6 cm, or a deformity needing osteotomy', 'Lengthening (nail where possible), after stabilising joints', 'Staying Out of Trouble ch. 28.'],
        ['A very short bone and an unstable or useless foot', 'Consider amputation or rotationplasty with expert advice', 'Staying Out of Trouble ch. 28; Essential Orthopedics ch. 29.']
      ], 'Staying Out of Trouble ch. 28; Essential Orthopedics ch. 29. The steps are the authors’ practice, not a rule.'),
      link('/topic/paeds-lld-assess-guide', 'Leg length: measure, predict, decide')
    ] }
  ],
  refs: ['sootp-ch28', 'varshney-2016'],
  verify: [
    'The books agree on the principles but differ on numbers: a lift is “1 to 2 cm less than the film” (Staying Out of Trouble) and “up to 2 cm inside the shoe” (Essential Orthopedics).',
    'The nail distraction rate and the stop rules are from one book. No drug doses are given; the book names cephalexin for 10 days for pin sites, and that is shown as a class of treatment only.',
    'Lengthening and amputation thresholds differ between Staying Out of Trouble (20 cm) and Essential Orthopedics (17 cm).',
    'Fig. 28-20 and 28-21 were identified by their captions and image content; the two figures sit on adjacent pages.'
  ]
});
