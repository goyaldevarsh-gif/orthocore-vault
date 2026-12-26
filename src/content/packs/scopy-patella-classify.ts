import { RANDELLI_FIG } from '../courtesy';
import { cards, dodont, facts, fig, link, pack, pearl, quickFig, table } from './kit';

const R28 = (f: string, pg: string) => RANDELLI_FIG(28, 'Ferrua P, Ntagiopoulos PG, Mader R, Dejour D', f, pg);

/* ------------------------------------------------------------------ K46 */
export const scopyPatellaClassify = pack({
  id: 'scopy-patella-classify-guide', title: 'Patellar Instability: Classify, Measure, Then Choose', place: 'scopyKneePatella', updated: '2026-12-24',
  summary: 'The four groups of patellofemoral problems, the four trochlear dysplasia types (Dejour A to D), the crossing sign, patellar height indices, TT-TG and tilt, and the à-la-carte algorithm that turns the findings into an operation',
  aliases: ['Dejour classification', 'trochlear dysplasia', 'trochlear dysplasia A B C D', 'crossing sign', 'supratrochlear spur', 'double contour sign', 'Caton-Deschamps', 'Blackburne-Peel', 'Insall-Salvati', 'patella alta', 'TT-TG', 'patellar tilt', 'objective patellar instability', 'potential patellar instability', 'J sign', 'trochleoplasty', 'tibial tubercle osteotomy', 'MPFL graft tension', 'menu a la carte', 'grasshopper patella'],
  badges: ['AANA Knee ch. 11 first', 'Randelli, Basic to Advanced ch. 28', 'Kim 2021 ch. 27 and 28'],
  basis: 'AANA Knee ch. 11 (Halbrecht), ch. 12 (Carney et al) · Randelli et al (eds), Arthroscopy: Basic to Advanced (ESSKA, 2016) ch. 28 (Ferrua, Ntagiopoulos, Mader, Dejour) · Kim (ed), Knee Arthroscopy (Springer, 2021) ch. 27 (Jang) and ch. 28 (Kim, Moon)',
  tagline: 'Do not pick the operation first. Put the patient in a group, grade the trochlea, and measure height, TT-TG and tilt. The numbers decide whether the MPFL is enough.',
  stats: [
    ['96% / 3%', 'Crossing sign in objective instability / in healthy controls', 'info', 'Randelli ch. 28 (Dejour).'],
    ['> 1.2', 'Caton-Deschamps ratio: patella alta. Below 0.6 is patella infera.', 'warn', 'Randelli ch. 28; AANA Knee ch. 11 and 12 give 1.2 too.'],
    ['> 20 mm', 'TT-TG on CT: abnormal (56% of instability, 3% of controls)', 'warn', 'Randelli ch. 28 (Dejour).']
  ],
  look: [
    ['Ask whether a true dislocation happened, how it was reduced, and whether the family has it. A dislocation the patient reduced alone and painlessly means serious underlying pathology.', 'Randelli ch. 28.'],
    ['True lateral X-ray with the condyles superimposed (15 to 20° flexion), axial at 30°. Then CT or MRI.', 'Randelli ch. 28; AANA Knee ch. 11.']
  ],
  act: [
    ['Grade the trochlea (A to D), then measure height, TT-TG and tilt.', 'Randelli ch. 28 and AANA Knee ch. 11.'],
    ['First dislocation: no surgery unless a loose osteochondral fragment. AANA: a knee immobiliser for several days, then motion. Randelli: a soft brace, not immobilisation.', 'AANA Knee ch. 12; Randelli ch. 28.'],
    ['Treat every abnormal factor you find: the “menu à la carte”.', 'Randelli ch. 28.']
  ],
  flags: [
    ['Medial soft tissue surgery alone is for instability without high-grade dysplasia and with normal height and TT-TG.', 'Randelli ch. 28. AANA Knee ch. 11: severe dysplasia needs a graft, not reefing.'],
    ['Surgery treats instability, not anterior knee pain.', 'Randelli ch. 28.'],
    ['Do not rely on a lateral release alone.', 'Randelli ch. 28: 26 recurrences in 274 patients against 12 in 220 with a medial procedure.']
  ],
  numbers: ['TT-TG over 20 mm on CT (Randelli ch. 28; AANA Knee ch. 11 and 12).', 'Tilt on CT over 20° (83% of instability, 3% of controls with quadriceps contraction).', 'Trochlear depth under 5 mm is dysplastic. Brattström angle over 150°.'],
  key: [
    ['Three major factors: trochlear dysplasia, patella alta and a high TT-TG. Tilt is mostly the result of the other three plus an MPFL tear.', 'Randelli ch. 28.'],
    ['Recurrence after a first dislocation is 15 to 44% with conservative care, and about 50% in 5 years once it has recurred.', 'Randelli ch. 28.'],
    ['Kim says an isolated MPFL reconstruction is for TT-TG under 20 mm, Caton-Deschamps under 1.2 and a normal or grade A trochlea.', 'Kim ch. 28.']
  ],
  glance: [
    cards('Four groups (Dejour 1994)', ['Check', 'Objective (OPI)', 'At least one true dislocation', 'warn'], ['Eye', 'Potential (PPI)', 'Pain and a risk factor, no dislocation', 'info'], ['Activity', 'Pain only (PFPS)', 'No risk factor, no dislocation', 'op'], ['AlertTriangle', 'Major (MPI)', 'Habitual or permanent dislocation', 'warn']),
    dodont(['Grade the trochlea and measure all three numbers', 'Correct every factor that is abnormal', 'Use a soft brace after the first dislocation'], ['Pick the operation before the imaging', 'Treat pain as if it were instability', 'Do an isolated lateral release'])
  ],
  mistakes: [
    ['Skipping the trochlea', 'The crossing sign is in 96% of objective instability. High-grade dysplasia changes the plan.', 'Look at a true lateral view and grade A to D before you decide.'],
    ['Measuring on a bad X-ray', 'If the condyles are not superimposed, height and the crossing sign are wrong. Quadriceps contraction or recurvatum also shifts height.', 'Repeat the lateral view with the posterior condyles superimposed at 15 to 20° flexion.'],
    ['One number decides everything', 'TT-TG has a wide spread and has to be read with the trochlea. The authors say the values should be confronted with trochlear morphology.', 'Read height, TT-TG, tilt and trochlear grade together.']
  ],
  from: 'Ferrua P, Ntagiopoulos PG, Mader R, Dejour D. Patellofemoral instability: classification, indications for surgery and results. In: Randelli P et al, eds. Arthroscopy: Basic to Advanced. ESSKA, Springer; 2016: chapter 28. AANA Knee ch. 11 and 12. Kim S-H, Moon H-S. Surgical reconstruction of the MPFL. In: Kim JG, ed. Knee Arthroscopy. Springer; 2021: chapter 28.',
  refs: ['aana-knee-ch11', 'aana-knee-ch12', 'randelli-2016-ch28', 'kim-2021-ch27', 'kim-2021-ch28'],
  verify: [
    'AANA Knee ch. 11 names the crossing sign, supratrochlear spur and double contour as signs of a dysplastic trochlea but does not give the A to D grades. Kim ch. 27 and Randelli ch. 28 both give Dejour A to D. The percentages, the CT shapes and the algorithm are from Randelli ch. 28, written by the group that created the system.',
    'Type C: Randelli describes a hypoplastic medial facet and a convex lateral facet. Kim describes the double contour as a hypoplastic medial femoral condyle. We use Randelli’s wording.',
    'TT-TG: Randelli ch. 28, AANA Knee ch. 11 and Kim all use over 20 mm as abnormal. Kim ch. 27 quotes normal means of 13.6 ± 8.8 mm (Alemparte) and 12.7 ± 3.4 mm (Dejour controls). The Randelli algorithm figure shows a target of 10 to 15 mm after medialising the tubercle and a Caton-Deschamps target of 0.8 after distalisation. We show it as printed.',
    'First dislocation: the AANA view is a short period in a knee immobiliser, then motion. Randelli says immobilisation is not advised and prefers a soft brace. Both are shown.',
    'Graft tension: AANA Knee ch. 12 leaves 7 to 9 mm of lateral glide at 30°. Kim ch. 28 gives one quarter to one half quadrant at 30° and lists published fixation angles from 20° to 70°, with one study favouring 60°.',
    'Femoral point: AANA Knee ch. 12 says 9 mm proximal and 5 mm posterior to the medial epicondyle. Kim gives the anatomical means as 9.5 ± 1.8 mm proximal and 5.0 ± 1.7 mm posterior and confirms with a lateral fluoroscopy image. These are close.',
    'Randelli ch. 28 is a single-group review. Recurrence and outcome figures are as printed. We did not open the primary papers.',
    'Normal ranges for TT-TG and trochlear depth on MRI are on the patella imaging page.'
  ],
  parts: [
    { id: 'groups', title: 'Who is the patient', blocks: [
      quickFig('scopy-rand28_39', 'Therapeutic algorithm for recurrent patellar dislocation. After 1 or 2 episodes treat without surgery. After more than 2 or 3 episodes, or a failure, operate and correct each abnormal factor: trochlear dysplasia (type A: no trochlear surgery; B to D: sulcus-deepening trochleoplasty; C: lateral facet-elevating trochleoplasty), TT-TG over 20 mm (tubercle medialisation), height with Caton-Deschamps over 1.2 (distalisation), and tilt over 20° (medial soft tissue surgery).', R28('28.39', '369')),
      table('The four groups', ['Group', 'Who they are'], [
        ['Objective (OPI)', 'At least one true dislocation. Most have at least one major risk factor.'],
        ['Potential (PPI)', 'Patellofemoral pain with at least one risk factor and no dislocation. Often recurrent subluxation.'],
        ['Pain syndrome (PFPS)', 'Anterior knee pain, no risk factor, never dislocated.'],
        ['Major (MPI)', 'Habitual (dislocates in early flexion, below 30°, every time) or permanent dislocation. Stiffness and a short quadriceps are common.']
      ], 'Source: Randelli ch. 28 (Dejour et al, 1994).'),
      facts(
        ['Dislocation is complete loss of contact with the trochlea. “Subluxation” is hard to document and the chapter advises against the term.', 'Randelli ch. 28.'],
        ['Subjective instability is giving way without a true dislocation or a haemarthrosis, from quadriceps inhibition.', 'Randelli ch. 28.'],
        ['Recurrence after a first dislocation: 15 to 44% with conservative care. Fithian: only 17% had a second episode in 2 to 5 years. After recurrent instability about 50% re-dislocate within 5 years.', 'Randelli ch. 28.'],
        ['MPFL injury in acute dislocation: 96%. Cartilage injury in 95% of first and 96% of recurrent dislocations.', 'Kim ch. 28.']
      ),
      pearl('The patellofemoral problem is usually bone shape first, ligament second. The ligament tears because the shape lets it.'),
      link('/topic/scopy-patella-surgery-guide', 'Patellar instability surgery: reefing, MPFL graft, tubercle transfer'),
      link('/topic/scopy-meniscus-pf-exam-guide', 'Examination: apprehension, glide, tilt')
    ] },
    { id: 'exam', title: 'Examination signs', blocks: [
      facts(
        ['Apprehension (Smillie): positive in a chronic case means the medial restraint, the MPFL, is lax. Avoid it in the acute knee.', 'Randelli ch. 28.'],
        ['Fithian test: push the patella laterally at 30° flexion. No firm end point means MPFL insufficiency.', 'Randelli ch. 28.'],
        ['J-sign: the patella slips laterally near full extension and jumps back in. It points to a patella that does not engage, and almost always to high-grade dysplasia.', 'Randelli ch. 28.'],
        ['Divergent patellar squint (“grasshopper”): a high, laterally placed patella at 90° flexion.', 'Randelli ch. 28.'],
        ['Different tracking in passive flexion points to a tight extensor mechanism rather than dysplasia alone.', 'Randelli ch. 28.']
      ),
      table('AANA and Randelli agree on the exam', ['Source', 'Best tests for MPFL laxity'], [
        ['AANA Knee ch. 12 and Atlas ch. 8', 'Lateral glide of more than 2 quadrants (about 10 mm) at 30° with no firm end point, apprehension, J sign.'],
        ['Randelli ch. 28', 'Fithian and apprehension, J-sign, patellar squint, lateral tilt test.']
      ], 'Sources as named.')
    ] },
    { id: 'trochlea', title: 'The trochlea: Dejour A to D', blocks: [
      quickFig('scopy-rand28_9', 'Dejour classification of trochlear dysplasia on the lateral X-ray with the CT shape. (a) Type A. (b) Type B. (c) Type C. (d) Type D.', R28('28.9', '350')),
      table('Dejour trochlear dysplasia', ['Type', 'Lateral X-ray', 'CT shape', 'What is wrong'], [
        ['A', 'Crossing sign only', 'Shallower but still concave. Sulcus angle over 145°.', 'Mild.'],
        ['B', 'Crossing sign and supratrochlear spur', 'Flat trochlea', 'The groove is elevated.'],
        ['C', 'Crossing sign and double contour', 'Medial facet hypoplastic, lateral facet convex', 'The facets are too small.'],
        ['D', 'Crossing sign, spur and double contour', 'Clear asymmetry, steep “cliff” between the facets', 'Elevated groove and small facets.']
      ], 'Source: Randelli ch. 28, Fig. 28.9 and text. The first version had three stages; the four-type version came from 177 patients with objective instability.'),
      fig('scopy-rand28_6', 'The crossing sign on a true lateral view: where the groove line crosses the front of the femoral condyles, the trochlea is flat.', R28('28.6', '347')),
      fig('scopy-rand28_8', 'Supratrochlear spur (a prominence of the upper trochlea) and the double contour (the projection of the hypoplastic medial facet).', R28('28.8', '348')),
      facts(
        ['AANA Knee ch. 11 gives the same three signs (crossing sign, supratrochlear spur, double contour) as proof of a shallow trochlea. It does not grade them.', 'AANA Knee ch. 11.'],
        ['Normal: the groove sits 0.8 mm behind the front cortex. Dysplastic: 3.2 mm in front of it (the anti-Maquet effect).', 'Randelli ch. 28.'],
        ['Other measures: depth under 5 mm 1 cm below the top of the trochlea (mean 6 ± 1.5 mm normally). Brattström angle over 150° on a 30° axial, with the risk of false negatives if the view is taken in deeper flexion.', 'Randelli ch. 28.'],
        ['A crossing sign is not the whole answer: it appears in 96% of objective instability and in 3% of healthy knees.', 'Randelli ch. 28.']
      ),
      link('/topic/scopy-mri-patella-guide', 'Trochlear depth and TT-TG on MRI')
    ] },
    { id: 'measure', title: 'Height, TT-TG and tilt', blocks: [
      table('Patellar height indices (true lateral view)', ['Index', 'Normal', 'Infera', 'Alta'], [
        ['Caton-Deschamps (AT/AP)', '—', 'Under 0.6', 'Over 1.2'],
        ['Blackburne-Peel (A/B)', '0.8', 'Under 0.5', 'Over 1'],
        ['Insall-Salvati (LT/LP)', '—', 'Under 0.8', 'Over 1.2']
      ], 'Source: Randelli ch. 28. The authors prefer Caton-Deschamps as the easiest and most useful for planning. Blackburne-Peel needs a perfect superimposition of both tibial plateaux.'),
      fig('scopy-rand28_10', 'The three height indices. Left: Caton-Deschamps (AT/AP). Middle: Blackburne-Peel (A/B). Right: Insall-Salvati (LT/LP).', R28('28.10 to 28.12', '351')),
      fig('scopy-rand28_19', 'TT-TG on two superimposed CT cuts: the first through the proximal trochlea where the notch looks like a roman arch, the second through the centre of the anterior tibial tuberosity.', R28('28.19', '353')),
      fig('scopy-rand28_20', 'Patellar tilt on CT: the angle between the transverse axis of the patella and the line tangent to the posterior femoral condyles.', R28('28.20', '354')),
      facts(
        ['TT-TG over 20 mm on CT is abnormal. It was seen in 56% of patellar instability and 3% of controls. The spread is high, so read it with the trochlea.', 'Randelli ch. 28.'],
        ['Tilt on CT: control mean 10 to 20°. Over 20° in 83% of objective instability. Averaging measures with and without quadriceps contraction raises the accuracy: over 20° in more than 90% of patients and 3% of controls.', 'Randelli ch. 28.'],
        ['The more dysplastic the trochlea (B, C, D), the more tilt.', 'Randelli ch. 28.'],
        ['Secondary factors (anteversion, tibial external rotation, recurvatum, valgus) are rarely corrected alone, because no clear thresholds exist.', 'Randelli ch. 28.']
      )
    ] },
    { id: 'choose', title: 'From numbers to operation', blocks: [
      table('Who says what', ['Question', 'AANA first', 'Randelli ch. 28', 'Kim ch. 28'], [
        ['When is MPFL alone enough?', 'Ch. 11: reefing for mild to moderate laxity and no severe dysplasia. Ch. 12: reconstruct for severe instability, dysplasia or poor tissue.', 'Only with no high-grade dysplasia, normal height, normal TT-TG. Tilt over 20° is treated with medial soft tissue surgery.', 'Isolated MPFL if TT-TG under 20 mm, Caton-Deschamps under 1.2 and a normal or grade A trochlea.'],
        ['Tubercle', 'TT-TG over 20 mm: consider moving it (ch. 11, 12).', 'TT-TG over 20 mm: medialise. Height over 1.2: distalise.', 'Not the focus.'],
        ['Graft tension', '7 to 9 mm lateral glide at 30° (ch. 12).', 'Tight in extension and early flexion. Not over-constrained.', 'One quarter to one half quadrant at 30°. Published angles run from 20° to 70°.'],
        ['Femoral point', '9 mm proximal and 5 mm posterior to the epicondyle (ch. 12).', 'Fluoroscopy recommended; the femoral point is more controversial than the patellar one.', 'About 9.5 mm proximal and 5 mm posterior. Check on a true lateral image.']
      ], 'Sources as named. They agree on direction. The numbers differ in the details.'),
      facts(
        ['First dislocation: conservative, with a soft brace and early motion. Six weeks of rehab lets the medial tissue heal. Surgery for loose osteochondral fragments or avulsion that blocks the knee. Repair of medial structures is argued after a first episode, but it is not settled.', 'Randelli ch. 28.'],
        ['Recurrent dislocation: surgery, and the combination of procedures is tailored to each patient.', 'Randelli ch. 28.'],
        ['Lateral release alone fails because it corrects none of the causes. Combined with a medial procedure, recurrence was 12 in 220 against 26 in 274 with release alone.', 'Randelli ch. 28 (Ricchetti review).'],
        ['Osteotomies of the femur or tibia are only for severe cases. A valgus over 10° is excessive and is corrected at the femur. Patellar osteotomy is rarely used and risks fracture and necrosis.', 'Randelli ch. 28.'],
        ['Graft choice has no clear winner: semitendinosus autograft is the most used, a double-limb graft did better in one review, and autografts were not better than allografts in another.', 'Kim ch. 28.']
      )
    ] }
  ]
});
