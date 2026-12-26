import { APLEY_FIG as APLEY, CAMPBELL_FIG as CAMPBELL, INSALL_FIG as INSALL, MEASURE_FIG as MEASURE } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, p, pack, pearl, quickFig, remember, sequence, table, warn } from './kit';

export const kneeXray = pack({
  id: 'knee-xray-guide', title: 'Knee X-ray', place: 'kneeBasics', updated: '2026-12-22',
  summary: 'Which views to ask for, how to read them in one minute, and how to draw each measurement',
  aliases: ['knee radiograph', 'standing AP', 'Rosenberg view', 'skyline view', 'Merchant view', 'tunnel view', 'long leg film', 'scanogram', 'Insall-Salvati ratio', 'Caton-Deschamps', 'Blackburne-Peel', 'patella alta', 'patella baja', 'sulcus angle', 'congruence angle', 'tibial slope', 'joint space width', 'TT-TG', 'mechanical axis', 'fabella', 'bipartite patella', 'lipohaemarthrosis', 'Blumensaat line', 'weight bearing film', 'standing film', 'PA flexion view', 'Rosenberg', 'Merchant', 'Blumensaat', 'fat fluid level', 'posterior tibial slope', 'joint space narrowing', 'osteophyte', 'sclerosis', 'subchondral cyst'],
  badges: ['Insall & Scott', 'Measurements in MSK Radiology', 'Apley'],
  basis: 'Insall & Scott 6th ed. ch. 5 · Measurements in Musculoskeletal Radiology ch. 13 and 14',
  tagline: 'An X-ray lying down shows the bones. An X-ray standing up shows the disease.',
  stats: [
    ['Standing', 'The only AP view that shows the true cartilage loss', 'op', 'Lying down, the worn surfaces fall apart and the gap looks normal. Body weight closes it.'],
    ['4 and 6 mm', 'Average joint space: medial and lateral', 'info', 'The lateral side is naturally wider. A lateral gap that is a little larger is normal.'],
    ['0.8–1.2', 'Insall–Salvati ratio: normal patellar height', 'info', 'The patellar tendon and the patella have about the same length. A longer tendon means a high patella.'],
    ['5–6°', 'Posterior tibial slope, measured on X-ray', 'warn', 'Books differ, from about 5 to 10 degrees. It depends on the line that you use as the axis.']
  ],
  look: ['Joint space, osteophytes, sclerosis, cysts, then alignment.', 'Bone loss, old metal, bowing of the shafts.'],
  act: [
    ['Before a TKR ask for four films: standing AP, lateral, skyline, and a long-leg film.', 'Each one answers a different question: cartilage, slope and patellar height, patellofemoral joint, and the axis of the whole limb.'],
    ['AP looks better than the pain? Ask for a standing view with the knee bent 45 degrees.', 'Cartilage often wears first at the posterior condyle. That part touches the tibia only when the knee is bent.'],
    ['Compare the film with the finger of the patient.', 'Pain on the medial side with a lateral problem on the film means that you have not found the cause yet.']
  ],
  flags: [
    ['Fat–fluid level on a lateral film taken lying down: there is a fracture into the joint.', 'Marrow fat has leaked into the joint. Fat is lighter than blood, so it floats on top and makes a straight line.'],
    ['Normal knee film but real pain: X-ray the hip.', 'Hip disease can hurt only at the knee.']
  ],
  numbers: ['Normal tibiofemoral angle: 6 to 7 degrees of valgus.', 'Sulcus angle: normal under 145 degrees. A larger angle means a shallow groove.'],
  key: [
    ['A supine film can hide severe arthritis.', 'Without load, the bones separate and the lost cartilage does not show.'],
    ['On a lateral film the medial plateau is square posteriorly. The lateral plateau is round.', 'It tells you which side is worn, broken or tilted.'],
    ['The long-leg film shows what the short film cannot: bowing, old fractures, and the hip.', 'A bowed femur changes the valgus angle of the cut. A stiff or worn hip changes the whole plan.'],
    ['Patellar height is a ratio, not a distance.', 'A ratio cancels out the magnification of the film and the size of the patient.'],
    ['Rotation of the leg can fake a deformity.', 'If the patella does not point forward, a bent knee looks like varus or valgus. Repeat the film.'],
    ['MRI is not needed to diagnose osteoarthritis or to plan a routine knee replacement.', 'It shows many changes that are common at that age and do not change the plan.']
  ],
  glance: [
    cards('Four films, four questions', ['ScanLine', 'Standing AP', 'How much cartilage is left?', 'op'], ['ScanLine', 'Lateral', 'Slope, patellar height, osteophytes posteriorly.', 'info'], ['ScanLine', 'Skyline', 'Is the patella central?', 'info'], ['Ruler', 'Long leg', 'Where does the weight go?', 'warn']),
    sequence('Read in this order', 'Name, side, standing or not', 'Patella pointing forward?', 'Joint space', 'Osteophytes, sclerosis, cysts', 'Alignment', 'Bone loss', 'Soft tissues'),
    dodont(['Ask for weight-bearing films', 'Check the rotation first', 'Look at the whole limb'], ['Judge cartilage on a supine film', 'Order an MRI for routine OA', 'Operate on the X-ray alone'])
  ],
  mistakes: [
    ['Accepting a supine AP film', 'Severe wear looks mild.', 'Write “standing” on every request.'],
    ['Measuring alignment on a rotated film', 'You find a deformity that is not there.', 'The patella must point forward, in the centre of the femur.'],
    ['Calling a bipartite patella a fracture', 'Unnecessary treatment.', 'It lies at the upper outer corner and has smooth, dense edges. Look at the other knee.']
  ],
  from: 'Insall & Scott ch. 5, pp. 86–93; Measurements in Musculoskeletal Radiology ch. 13 and 14; Apley ch. 20.',
  refs: ['insall-6e-ch5', 'measure-msk-ch13', 'measure-msk-ch14', 'apley10-knee-oa', 'campbell-2021-ch7', 'hkb-knee-xrays'],
  verify: [
    'Tibial slope: 5 to 6 degrees in the measurement textbook (range 0 to 18), about 10 degrees in Insall & Scott chapter 1.',
    'Congruence angle: normal is −6 ± 11 degrees (Merchant, quoted in the measurement textbook). Insall & Scott prints “6 degrees (±11)” without the minus sign. We use −6.',
    'Caton–Deschamps: the measurement textbook gives a normal range of 0.6 to 1.3 and, at the same time, patella alta above 1.2. We show below 0.6 as low and above 1.2 as high.',
    'Sulcus angle: normal below 145 degrees in the measurement textbook, 138 ± 6 degrees in Insall & Scott.',
    'Upper limit of the Insall–Salvati ratio is 1.2 in most sources. Others use 1.25 to 1.33.'
  ],
  parts: [
    { id: 'views', title: 'Which view shows what', blocks: [
      p('Choose the view for the question. One good standing film is worth more than five films lying down.'),
      table('The views', ['View', 'How', 'Best for'], [
        ['Standing AP', 'Weight on both legs, knees straight', 'Joint space, alignment'],
        ['Rosenberg (standing PA)', 'Knees bent 45 degrees, beam 10 degrees downward', 'Early wear at the posterior condyles'],
        ['Lateral', 'Knee bent 30 degrees', 'Slope, patellar height, effusion'],
        ['Skyline (Merchant)', 'Knees bent 45 degrees, beam 30 degrees', 'Patellofemoral joint'],
        ['Tunnel', 'Knee bent 60 degrees', 'Notch, loose bodies'],
        ['Long-leg standing', 'Hip to ankle on one film', 'Mechanical axis, bowing']
      ], 'Insall & Scott ch. 5, pp. 86–93.'),
      quickFig('apley-20-32-knee-oa-standing', 'The same knees. Lying down (a, b) the wear looks mild. Standing (c, d) the medial space is gone.', APLEY('20.32', '596')),
      fig('insall-5-1', 'Standing (A) and lying down (B). Only the standing film shows the narrow medial space.', INSALL('5.1', '87')),
      fig('insall-5-6', 'Standing straight (A) shows moderate wear. Standing with the knees bent (B) shows more.', INSALL('5.6', '89')),
      fig('insall-5-4', 'Merchant view: how it is taken, and a normal result.', INSALL('5.4', '88')),
      fig('insall-5-5', 'Tunnel view. It opens the notch and the posterior condyles.', INSALL('5.5', '89'))
    ] },
    { id: 'normal', title: 'A normal knee, and normal things that fool you', blocks: [
      fig('insall-5-2', 'Normal knee. The lateral space is slightly wider than the medial one.', INSALL('5.2', '87')),
      fig('insall-1-12-normal-xray', 'Medial and lateral plateau on the two views. Learn these two outlines, and you can read any lateral film.', INSALL('1.12', '7')),
      facts(
        ['Medial tubercle: higher on the AP view, in front on the lateral view.', 'The spines are not symmetrical. This helps you to name the sides on a lateral film.'],
        ['The roof of the notch is a straight line on the lateral film: Blumensaat’s line.', 'With the knee bent 30 degrees, the lower tip of the patella should lie near it. A patella far above it is high.']
      ),
      table('Normal, not disease', ['Finding', 'How you know'], [
        ['Fabella', 'Smooth round bone posterior to the lateral condyle'],
        ['Bipartite patella', 'Upper outer corner, smooth edges, in about 1% of people'],
        ['Dorsal defect of the patella', 'Round clear spot at the upper outer part, on the back surface'],
        ['Cyamella', 'Small bone in the popliteus tendon']
      ], 'Insall & Scott ch. 5, pp. 90–92.'),
      fig('insall-5-8', 'Fabella and cyamella.', INSALL('5.8', '91')),
      fig('insall-5-9', 'Bipartite patella: a smooth line at the upper outer corner.', INSALL('5.9', '91')),
      fig('insall-5-3', 'Effusion. An oval shadow above the patella on the lateral film. B and C show the same on other images.', INSALL('5.3', '88'))
    ] },
    { id: 'arthritis', title: 'Reading an arthritic knee', blocks: [
      p('Four signs make osteoarthritis: less space, more edges, whiter bone, and holes. Then look at the direction of the deformity.'),
      remember(['L-O-S-S', 'Loss of joint space, Osteophytes, Subchondral sclerosis, Subchondral cysts.']),
      table('Which arthritis is it?', ['', 'Osteoarthritis', 'Rheumatoid arthritis'], [
        ['Joint space', 'Lost on one side', 'Lost everywhere'], ['Osteophytes', 'Many', 'Few or none'], ['Bone', 'White (sclerosis)', 'Thin (osteopenia), erosions'], ['Deformity', 'Usually varus', 'Often valgus']
      ], 'Apley ch. 20, pp. 594–596.'),
      fig('apley-20-30', 'Rheumatoid arthritis. Valgus, thin bone, and few osteophytes.', APLEY('20.30', '594')),
      fig('apley-20-33', 'Osteonecrosis of the medial condyle. The joint space is still there, but the bone under it has collapsed.', APLEY('20.33', '597')),
      ifthen('What the film tells the surgeon', [
        ['Tibia has moved laterally under the femur', 'Expect medial osteophytes and a stretched lateral side'],
        ['Osteophytes at the posterior condyles', 'Remove them before you cut more distal femur'],
        ['Deep medial defect', 'Measure it. Order an augment if needed'],
        ['Bowed femur or tibia', 'Plan a different entry point, or an extramedullary guide or navigation'],
        ['Low patella (baja)', 'Exposure will be hard']
      ], 'Campbell ch. 7, pp. 434 and 439; Scott ch. 3 and 7.'),
      link('/classifications', 'Kellgren–Lawrence and Ahlbäck grades', 'In Tools, Classifications'),
      link('/topic/knee-osteoarthritis', 'How the deformity grows'),
    ] },
    { id: 'axis', title: 'Measure: alignment', blocks: [
      p('All lines need points. Mark the points first, then draw. The film must be taken standing, with the patella pointing forward.'),
      how(
        ['Mark the centre of the femoral head', 'Use a circle that fits the head.'],
        ['Mark the centre of the knee', 'Middle of the notch for the femur, middle of the tibial spines for the tibia.'],
        ['Mark the centre of the ankle', 'Middle of the talus or the tibial plafond.'],
        ['Join hip and ankle: this is the weight-bearing line', 'It should pass close to the centre of the knee, or just medial to it.', 'If it passes far medially, the knee is in varus and the medial side is overloaded.'],
        ['Draw the shaft axes', 'Midpoints of the shaft at two levels.', 'The angle between the shaft and the mechanical axis of the femur is the valgus angle for your distal cut, usually 5 to 7 degrees.']
      ),
      fig('insall-5-13', 'Long-leg film. Long lines: mechanical axis. Short lines: anatomic axis.', INSALL('5.13', '93')),
      fig('campbell-7-34', 'Axes drawn before a TKR (one side) and after it (other side).', CAMPBELL('7.34', '434')),
      table('Normal angles', ['Angle', 'Normal'], [
        ['Tibiofemoral, shaft to shaft', '6 to 7 degrees of valgus'], ['Medial tibial angle', '87 to 88 degrees'], ['Lateral distal femoral angle, mechanical', '87 to 88 degrees'], ['Femoral shaft to mechanical axis', 'About 6 degrees']
      ], 'Insall & Scott ch. 5, p. 87; Measurements in MSK Radiology ch. 13, pp. 519 and 527–528.'),
      link('/tools/cpak', 'CPAK calculator', 'Knee type from these two angles')
    ] },
    { id: 'space-slope', title: 'Measure: joint space and tibial slope', blocks: [
      how(
        ['Joint space: find the middle of each plateau', 'Half-way between the tibial spine and the edge.'],
        ['Joint space: measure bone to bone', 'Average 4 mm medially and 6 mm laterally. In arthritis, the average loss is about 0.13 mm a year.', 'The loss is slower than the error of one film. Do not repeat the film every few months.']
      ),
      fig('measure-13-6', 'Joint space, measured in the middle of each side.', MEASURE('13.6', '530')),
      how(
        ['Slope: draw the axis of the tibia on the lateral film', 'Midpoints of the shaft.'],
        ['Slope: draw a line along the medial plateau', 'Anterior edge to posterior edge.'],
        ['Slope: measure the angle between them', 'Its difference from 90 degrees is the slope. Usually 5 to 6 degrees backward.', 'Always use the same axis. A line along the anterior bone gives a different number from a line down the middle.']
      ),
      fig('measure-13-9-tibial-slope', 'Posterior tibial slope: shaft axis (a) and plateau line (b).', MEASURE('13.9', '534')),
      facts(['More slope loosens the flexion gap.', 'The posterior tibia is cut lower, and in flexion the femur sits there.'])
    ] },
    { id: 'patella', title: 'Measure: patella', blocks: [
      p('Two questions. Is the patella too high or too low? Is it in the centre of its groove?'),
      table('Height, on the lateral film', ['Ratio', 'What you divide', 'Low / high'], [
        ['Insall–Salvati', 'Tendon length ÷ patella length', 'Under 0.8 / over 1.2'],
        ['Caton–Deschamps', 'Patella to tibia ÷ joint surface of the patella', 'Under 0.6 / over 1.2'],
        ['Blackburne–Peel', 'Height above the plateau line ÷ joint surface', 'Under 0.8 / over 1.0']
      ], 'Measurements in MSK Radiology ch. 14, pp. 579–581.'),
      fig('measure-14-23-insall-salvati', 'Insall–Salvati: B (tendon) divided by A (patella). Normal is about 1.', MEASURE('14.23', '578')),
      fig('measure-14-24-caton-deschamps', 'Caton–Deschamps: from the lower edge of the joint surface to the front corner of the tibia (B), divided by the joint surface (A).', MEASURE('14.24', '580')),
      fig('measure-14-26-blackburne-peel', 'Blackburne–Peel: height above the plateau line (A), divided by the joint surface (B).', MEASURE('14.26', '581')),
      facts(['After a TKR, Insall–Salvati can stay normal while the patella sits too low.', 'It does not look at the joint line. If the joint line has been raised, the tendon is unchanged, but the patella is nearer to the plastic. Use Caton–Deschamps or Blackburne–Peel.']),
      link('/tools/insall-salvati', 'Patellar height calculator'),
      table('Position, on the skyline film', ['Angle', 'Normal', 'Abnormal'], [
        ['Sulcus angle', 'Under 145 degrees', 'Larger: shallow groove'],
        ['Congruence angle', '−6 ± 11 degrees', 'Over +16: patella too lateral'],
        ['Lateral patellofemoral angle', 'Opens laterally', 'Parallel or opens medially: tilt']
      ], 'Measurements in MSK Radiology ch. 14, pp. 561–574; Insall & Scott ch. 5, p. 92.'),
      fig('measure-14-5-sulcus-angle', 'Sulcus angle: from the deepest point to the top of each edge.', MEASURE('14.5', '560')),
      fig('measure-14-10-congruence-angle', 'Congruence angle: halve the sulcus angle (BE), then draw a line to the ridge of the patella (BD).', MEASURE('14.10', '566')),
      fig('measure-14-17-lateral-pf-angle', 'Lateral patellofemoral angle. It should open to the lateral side.', MEASURE('14.17', '573')),
      pearl('Congruence angle: medial is minus, lateral is plus. Plus is the problem.'),
      warn('These angles change with the bend of the knee. Compare only films that were taken in the same way.')
    ] }
  ]
});
