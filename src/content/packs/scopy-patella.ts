import { AANA_KNEE_FIG, ATLAS_KNEE_FIG } from '../courtesy';
import { cards, dodont, facts, fig, how, link, pack, pearl, quickFig, sequence, table, warn } from './kit';

const A11 = (f: string, pg: string) => AANA_KNEE_FIG(11, 'Halbrecht J', f, pg);
const A12 = (f: string, pg: string) => AANA_KNEE_FIG(12, 'Carney J, Pifer MA, Suzuki KP, Fithian DC', f, pg);
const A13 = (f: string, pg: string) => AANA_KNEE_FIG(13, 'Spang JT, Parker BR, Fulkerson JP', f, pg);
const AT8 = (f: string, pg: string) => ATLAS_KNEE_FIG(8, 'Ramadani F, Haragus H', f, pg);

/* ------------------------------------------------------------------ K34 */
export const scopyPatella = pack({
  id: 'scopy-patella-surgery-guide', title: 'Patellar Instability Surgery', place: 'scopyKneePatella', updated: '2026-12-23',
  summary: 'Who needs surgery after a kneecap dislocation, the limits of lateral release, MPFL repair, reefing and reconstruction, tibial tubercle transfer, and rehabilitation',
  aliases: ['patellar dislocation', 'MPFL reconstruction', 'MPFL reefing', 'arthroscopic patellar realignment', 'medial retinaculum plication', 'lateral release', 'lateral retinacular lengthening', 'tibial tubercle osteotomy', 'tibial tubercle transfer', 'anteromedialization', 'TT-TG', 'trochlear dysplasia', 'trochleoplasty', 'patella alta', 'J sign', 'apprehension test', 'Schottle point', 'recurrent patellar instability', 'osteochondral fracture patella', 'Caton-Deschamps'],
  badges: ['AANA Knee ch. 11, 12, 13', 'Atlas ch. 8', 'DeLee & Drez ch. 104, 105'],
  basis: 'AANA Knee ch. 11 (Halbrecht), ch. 12 (Carney, Pifer, Suzuki, Fithian), ch. 13 (Spang, Parker, Fulkerson) · Atlas ch. 8 (Ramadani, Haragus) · DeLee & Drez ch. 104 (Tan, Cosgarea) and ch. 105',
  tagline: 'First dislocation: usually no surgery. Repeated dislocation: restore the medial ligament (MPFL), and treat any bone problem with it. A lateral release alone does not fix instability.',
  stats: [
    ['2 or more', 'Instability events, plus a lax exam, for MPFL reconstruction', 'info', 'AANA Knee ch. 12.'],
    ['Over 20 mm', 'TT-TG: consider moving the tibial tubercle', 'warn', 'AANA Knee ch. 11 and 12; Atlas ch. 8 says MPFL surgery can work with TT-TG over 20 mm when dysplasia is mild.'],
    ['1.2 or more', 'Caton-Deschamps ratio: patella alta', 'warn', 'AANA Knee ch. 11 and 12: consider distalization.']
  ],
  look: [
    ['Lateral glide of more than 2 quadrants (about 10 mm) at 30°, no firm end point, apprehension. Check the J sign.', 'AANA Knee ch. 12 and Atlas ch. 8: these are the best tests for MPFL laxity.'],
    ['Merchant and lateral X-ray, then MRI or CT for TT-TG, trochlea and cartilage.', 'AANA Knee ch. 11 and 12.']
  ],
  act: [
    ['First dislocation: no surgery, unless there is a loose osteochondral fragment.', 'AANA Knee ch. 12; Atlas ch. 8; DeLee ch. 104.'],
    ['Recurrent: fix the MPFL (reef if tissue is good, graft if poor), and add the bone fix when needed.', 'AANA Knee ch. 11, 12; DeLee ch. 104.'],
    ['Do not treat instability with a lateral release alone.', 'DeLee ch. 104; Atlas ch. 8.']
  ],
  flags: [
    ['Overtightening the graft gives a painful, overconstrained kneecap.', 'AANA Knee ch. 12.'],
    ['Severe trochlear dysplasia or a severe J sign: reefing is likely to fail.', 'AANA Knee ch. 11.'],
    ['Wrong femoral point: the graft behaves wrongly in flexion.', 'AANA Knee ch. 12: it is one of the most critical steps.']
  ],
  numbers: ['Graft set so the kneecap still glides 7–9 mm at 30° (AANA Knee ch. 12), and less than 10 mm in extension (Atlas ch. 8).', 'Femoral point: 1 mm in front of the back cortex line, 2.5 mm below the back of the medial condyle (AANA Knee ch. 12; Atlas ch. 8).', 'After non-operative care of a first dislocation, 15–44% dislocate again; after reconstruction 10–20% (Atlas ch. 8).'],
  key: [
    ['The MPFL is the main passive restraint to lateral glide. It gives about 50–60% of the medial soft tissue resistance.', 'AANA Knee ch. 12 and Atlas ch. 8.'],
    ['Check the bone before the soft tissue: height, TT-TG and the trochlea.', 'AANA Knee ch. 11, 12, 13. A soft tissue repair alone does not fix a bone problem.'],
    ['Do the tubercle transfer before the MPFL if both are needed. Fix the cartilage before the stabilisation.', 'DeLee ch. 104; AANA Knee ch. 11 and 13.']
  ],
  glance: [
    cards('Match the fix to the problem', ['Link', 'Lax MPFL, good tissue', 'Arthroscopic reefing or repair', 'op'], ['Anchor', 'Poor tissue or dysplasia', 'MPFL graft reconstruction', 'info'], ['ArrowDown', 'High patella (1.2 or more)', 'Consider tubercle distalization', 'warn'], ['Ruler', 'TT-TG over 20 mm', 'Consider tubercle medialization', 'warn']),
    sequence('Recurrent dislocation', 'Exam under anaesthesia and diagnostic scope', 'Treat the cartilage and loose bodies', 'Bone factors: tubercle transfer first', 'MPFL: reef or graft', 'Check tracking and tension on the scope'),
    dodont(['Check height, TT-TG and trochlea', 'Leave a lax graft with a checkrein'], ['Do a lateral release alone for instability', 'Pull the graft tight to "fix" the kneecap'])
  ],
  mistakes: [
    ['Lateral release alone for instability', 'It lowers tilt but not instability, and too much release raises recurrence.', 'Use it only for a tight retinaculum, with a medial stabilisation.'],
    ['Overtightening the MPFL graft', 'The kneecap becomes overconstrained and painful (AANA Knee ch. 12).', 'Leave the graft lax through the range of motion. Check with the knee at 30°.'],
    ['Treating only the soft tissue', 'A high patella, a big TT-TG or a bad trochlea overloads the new ligament.', 'Measure all three before you plan, and add the bone fix when needed.']
  ],
  from: 'Halbrecht J, AANA Knee ch. 11; Carney J et al, ch. 12; Spang JT et al, ch. 13; Ramadani F, Haragus H, Atlas ch. 8; Tan EW, Cosgarea AJ, DeLee & Drez ch. 104.',
  refs: ['aana-knee-ch11', 'aana-knee-ch12', 'aana-knee-ch13', 'atlas-knee-ch8', 'delee-4e-ch104', 'delee-4e-ch105'],
  verify: [
    'Reefing or reconstruction: ch. 11 (arthroscopic reefing) says most mild or moderate cases do well with reefing, with success over 90% in cited series and less morbidity than reconstruction (up to 26% complications). Ch. 12, Atlas ch. 8 and DeLee ch. 104 treat MPFL reconstruction as the standard for recurrent instability. The trials ch. 11 cites were not opened. Both views are shown.',
    'Recurrence after a first dislocation treated without surgery: Atlas ch. 8 says 15–44%; DeLee ch. 104 says 15–60%.',
    'Graft tension: ch. 12 leaves 7–9 mm of lateral glide at 30°; Atlas ch. 8 less than 2 quadrants or 10 mm in extension; DeLee ch. 104 sets tension at 60° with the patella centred and says to avoid overtightening; ch. 11 aims to centre the patella in the groove at 20–25° of flexion.',
    'Femoral point: ch. 12 gives 9 mm proximal and 5 mm posterior to the medial epicondyle, then confirms on a lateral X-ray (1 mm anterior to the back cortex line, 2.5 mm distal to the posterior origin of the medial condyle). Atlas ch. 8 gives 10 mm proximal and 2 mm posterior, and the same X-ray point. We show both.',
    'TT-TG: ch. 12 says 20 mm or more, ch. 11 and Atlas ch. 8 say over 20 mm. Atlas ch. 8 says MPFL surgery can reduce tilt even with TT-TG over 20 mm and mild dysplasia. Measure on the MRI page: MRI may underestimate the CT value (ch. 12).',
    'Tubercle transfer rehab: the text of ch. 13 says no running before 6 months; its Table 13-1 lists the start of straight running at 3–5 months. We show the text and flag the table.',
    'DeLee ch. 104 says high-quality outcome data are limited. We found no registry data in the books opened.'
  ],
  parts: [
    { id: 'who', title: 'Who needs surgery', blocks: [
      quickFig('scopy-pat-a8_6', 'Arthroscopic view through the anterolateral portal before and after MPFL reconstruction.', AT8('8.6', '168')),
      facts(
        ['A first dislocation is treated without surgery: a knee immobiliser for several days, then range of motion once the quadriceps works, then strengthening. Recurrence is common (15–44% in Atlas ch. 8, 15–60% in DeLee ch. 104).', 'Atlas ch. 8; DeLee ch. 104.'],
        ['Operate early only for an irreducible dislocation, or a large or displaced osteochondral fracture or loose body. Also consider it with injury to the quadriceps or vastus medialis, or with another ligament, meniscus or cartilage injury.', 'DeLee ch. 104; AANA Knee ch. 12.'],
        ['Recurrent instability: at least 2 events and an exam that shows lax lateral glide. MPFL reconstruction is the usual choice.', 'AANA Knee ch. 12.'],
        ['Reefing is for mild or moderate laxity, a good native MPFL, and children with open growth plates. Reconstruction is for severe instability, dysplasia, poor tissue, or a failed reefing.', 'AANA Knee ch. 11.'],
        ['The MPFL heals long after a dislocation, which is why it is lax. After about 6 weeks it is usually reattached. An acute avulsion seen on MRI in the first 6 weeks needs open reattachment.', 'AANA Knee ch. 11.']
      ),
      link('/topic/scopy-patella-classify-guide', 'Classify and measure: Dejour A to D, height, TT-TG, tilt'),
      link('/topic/scopy-mri-patella-guide', 'Patella on imaging: TT-TG, height, trochlea'),
      link('/topic/scopy-ligament-exam-guide', 'Knee exam')
    ], more: [
      warn('A permanent lateral dislocation needs more than an MPFL graft (Atlas ch. 8).')
    ] },
    { id: 'release', title: 'Lateral release: when and when not', blocks: [
      fig('scopy-pat-a8_2', 'Arthroscopic view with the knee in extension: the patella is not centred. After lateral retinacular release with scissors, tracking improves. The patellar cartilage is fragmented.', AT8('8.2', '165')),
      facts(
        ['Isolated release lowers patellar tilt, but it does not treat recurrent instability. Too much release is linked to more recurrent instability.', 'DeLee ch. 104.'],
        ['The main indication is tilt and lateral facet pressure from a tight retinaculum. It is mostly an adjunct to a proximal or distal procedure.', 'Atlas ch. 8; DeLee ch. 104.'],
        ['In other cases it may make instability worse in early flexion.', 'Atlas ch. 8.'],
        ['Lateral compression after failed non-operative care is one of the few indications for an isolated release. DeLee ch. 105: arthroscopic, electrocautery, from about 1 cm above the patella down to the anterolateral portal. If the patella is hypermobile, use an open lengthening.', 'DeLee ch. 105.'],
        ['Release only when the retinaculum is tight (tilt test positive). In less chronic instability it is usually not tight. Do not extend the release too far into the vastus lateralis. Some authors prefer lengthening.', 'AANA Knee ch. 11.']
      ),
      pearl('A positive tilt test (patella cannot be lifted above neutral) means a tight retinaculum. That is the sign to release or lengthen it.')
    ] },
    { id: 'reef', title: 'Arthroscopic medial reefing', blocks: [
      fig('scopy-pat-k11_5', 'Verifying patellar tilt (A) and lateral translation (B) on the scope before realignment.', A11('11-5', '152')),
      fig('scopy-pat-k11_6', 'Healing response: the medial retinaculum is abraded with a ball-tip rasp, with a skin view of the instrument.', A11('11-6', '153')),
      how(
        ['Exam under anaesthesia', 'Compare with the other knee for tilt and translation. See whether the patella dislocates or only subluxates, and whether it jumps with passive motion.'],
        ['Diagnostic scope', 'Treat cartilage lesions first. Remove loose bodies and lateral osteophytes. Look at tracking.'],
        ['Healing response', 'Abrade the medial retinaculum with a ball-tip rasp or whisker blade.'],
        ['Superolateral cannula', 'About 1 cm proximal and 1 cm posterior to the lateral patella. Check the angle with a spinal needle.'],
        ['Pass sutures', 'Epidural needle, polydioxanone sutures, 4 on average (3–6), from top to bottom at 5–10 mm, taking big bites.'],
        ['Lateral release only if tight', 'Based on the tilt and the chronicity.'],
        ['Tie and check', 'Patella centred in the groove at 20–25° and no lateral overhang. Add sutures if needed.']
      ),
      fig('scopy-pat-k11_8b', 'Arthroscopic view of the suture being passed through the epidural needle.', A11('11-8B', '155')),
      fig('scopy-pat-k11_10', 'Final arthroscopic appearance of the tied sutures after all-inside medial reefing.', A11('11-10', '156')),
      fig('scopy-pat-k11_12', 'Final view of the patella centred in the trochlear groove after arthroscopic realignment.', A11('11-12', '157')),
      fig('scopy-pat-k11_13', 'Corrected lateral overhang and translation of the patella relative to the trochlear edge.', A11('11-13', '158')),
      facts(
        ['Indications: mild or moderate instability, lateral subluxation, and children with open growth plates. Relative: lateral compression syndrome and early lateral arthritis.', 'AANA Knee ch. 11.'],
        ['Contraindications: poor tissue (old scar, collagen disease), failed earlier reefing, severe trochlear dysplasia, an acute MPFL avulsion in the first 6 weeks.', 'AANA Knee ch. 11.'],
        ['The tension is set under direct vision with the number of sutures, so overcorrection is unlikely. The author had no overcorrection and low recurrence.', 'AANA Knee ch. 11.'],
        ['Pearls: create a healing response, take big bites, use an epidural needle, add sutures if needed, release only for a tethered patella.', 'AANA Knee ch. 11.']
      )
    ] },
    { id: 'mpfl', title: 'MPFL reconstruction: principles', blocks: [
      fig('scopy-pat-k12_1', 'Axial MRI after a lateral patellar dislocation: an osteochondral loose fragment (star) and injury to the MPFL (arrow) with a large effusion.', A12('12-1', '163')),
      facts(
        ['Graft: the hamstring tendon is the preferred graft in most patients (semitendinosus, gracilis if short). Allograft is mainly for revision or connective tissue disease. Size a semitendinosus to 240 mm and double it to at least 120 mm.', 'AANA Knee ch. 12; DeLee ch. 104.'],
        ['Patella: two tunnels or anchors near the articular margin, about 1 cm apart, advanced to a depth of about 1 cm. Avoid drilling through the lateral cortex: this lowers fracture risk.', 'AANA Knee ch. 12; Atlas ch. 8.'],
        ['Femur: the attachment is in the saddle between the medial epicondyle and the adductor tubercle. Check the pin on a true lateral view with the C-arm. This is one of the most critical steps.', 'AANA Knee ch. 12; Atlas ch. 8.'],
        ['Check the graft for isometry with a suture around the pin. If it lengthens in flexion, move the point distal; if it lengthens in extension, move it proximal.', 'AANA Knee ch. 12.'],
        ['Layer: pass the graft between layers 2 and 3, outside the joint, so it does not rub and so the native MPFL can be sewn to it.', 'AANA Knee ch. 12.'],
        ['Tension: leave the graft lax through the whole range. It should only tighten when the patella is pushed laterally.', 'AANA Knee ch. 12.'],
        ['In a skeletally immature knee the isometric femoral point is near the growth plate. Atlas ch. 8 describes a sling around the adductor tendon instead.', 'Atlas ch. 8.']
      ),
      fig('scopy-pat-k12_5', 'Lateral fluoroscopy of the distal femur with the guide pin on the femoral MPFL point: 1 mm anterior to the posterior cortex line, 2.5 mm distal to the posterior origin of the medial condyle, and proximal to the level of the posterior point of the Blumensaat line.', A12('12-5', '168')),
      fig('scopy-pat-a8_5', 'Radiographic landmarks of the femoral insertion (Schöttle): a pin in the insertion is checked with the C-arm.', AT8('8.5', '168'))
    ], more: [
      table('Two techniques side by side', ['', 'AANA Knee ch. 12', 'Atlas ch. 8'], [
        ['Graft', 'Semitendinosus, 240 mm doubled to 120 mm', 'Semitendinosus, cleaned and sized single and doubled'],
        ['Patella', 'Two 4.5 mm tunnels, graft doubles on itself', 'Two tunnels or anchors, graft attached at the loop'],
        ['Femur', 'Blind tunnel 6–7 mm, 20–25 mm deep, interference screw', 'Blind tunnel about 20 mm, interference screw'],
        ['Check', '7–9 mm lateral glide at 30°', 'Under 2 quadrants (10 mm) in extension']
      ], 'Source: AANA Knee ch. 12 and Atlas ch. 8. Brand names left out.'),
      facts(
        ['Complications: short graft (get allograft ready), patellar bone bridge break, wrong femoral point, overconstraint, proud screw, patellar fracture and stiffness.', 'AANA Knee ch. 12.'],
        ['MPFL reconstruction is described with complications in up to 26% of patients, including patellar fracture, overtightening and wrong graft position.', 'AANA Knee ch. 11 (citing two reviews).']
      )
    ] },
    { id: 'combo', title: 'Tubercle transfer and other combined procedures', blocks: [
      fig('scopy-pat-k13_1', 'Arthroscopic views of the patellofemoral joint before tubercle transfer at 0°, 30° and 90°. The patella has high pressure on the lateral trochlea, and tilts because the medial tissue is weak.', A13('13-1', '176')),
      fig('scopy-pat-k13_2', 'The same knee after the transfer: the patella re-engages the trochlea evenly through the range.', A13('13-2', '176')),
      facts(
        ['Indications for tubercle transfer: instability with a poorly balanced patella and trochlea, lateral compression, and distal or lateral patellar cartilage lesions. It is often done with soft tissue stabilisation.', 'AANA Knee ch. 13.'],
        ['Contraindications: significant arthritis at the top of the patella or in the medial trochlea, complex regional pain syndrome.', 'AANA Knee ch. 13.'],
        ['Move the tubercle only as far as needed, often about 1 cm. Too much medialisation causes medial instability.', 'AANA Knee ch. 13.'],
        ['Distalization is for a high patella with instability. Little outcome data support it. Loading may rise and fixation can fail.', 'AANA Knee ch. 13.'],
        ['Correct tracking with the tubercle first, then the medial work. Do the tubercle before the MPFL.', 'AANA Knee ch. 13; DeLee ch. 104.'],
        ['Trochleoplasty (deepening the groove) is for severe dysplasia, mostly in Europe. It improves X-ray indices but may leave stiffness and arthritis.', 'DeLee ch. 104; AANA Knee ch. 11.'],
        ['No randomised trial compares tubercle transfer with other stabilisation techniques.', 'DeLee ch. 104.']
      )
    ], more: [
      facts(
        ['Problems or repeat surgery after a tubercle transfer: up to 37% when hardware removal is counted. Metaphyseal fractures 0–9.5%. Arthrofibrosis about 8.5%.', 'AANA Knee ch. 13.'],
        ['Vessels are close: the popliteal artery bifurcation was 8.3 mm from the exit point of the upper screw and the tibial artery 9.0 mm from the lower. Do not plunge past the back cortex.', 'AANA Knee ch. 13.'],
        ['Avoid a notched tibia at the distal end of the cut, and protect the peroneal nerve and the skin.', 'AANA Knee ch. 13.']
      )
    ] },
    { id: 'after', title: 'After surgery', blocks: [
      table('Rehabilitation as written in each chapter', ['', 'Reefing (ch. 11)', 'MPFL graft (ch. 12)', 'Tubercle transfer (ch. 13)'], [
        ['Weight', 'Partial, with crutches', 'As tolerated, drop-lock brace', 'None for 0–6 weeks; as tolerated 6–8 weeks; no crutches at 8 weeks'],
        ['Brace', 'Locked in extension; off at 4 weeks', 'Up to 6 weeks while walking, until quadriceps control', 'Locked at first, then unlocked 0–90°'],
        ['Motion', 'Heel slides 0–30° at 1 week, 90° by 3–4 weeks', 'Passive motion and closed chain work early', '90° by 4 weeks; 100–120° by 6 weeks'],
        ['Back to sport', 'About 4 months', 'Full motion and at least 80% quadriceps strength', 'Running not before 6 months, and the bone must be healed']
      ], 'Source: AANA Knee ch. 11, 12 and 13.'),
      facts(
        ['MPFL graft: if 90° of flexion is not reached by 6 weeks, step up the therapy. Manipulation may be needed at 9–12 weeks. Stiffness is more likely when motion is protected.', 'AANA Knee ch. 12.'],
        ['After a tubercle transfer, the patient should have clot prevention, and early motion with the wound protected.', 'AANA Knee ch. 13.']
      )
    ] }
  ]
});
