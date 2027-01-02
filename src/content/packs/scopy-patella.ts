import { AANA_KNEE_FIG, ATLAS_KNEE_FIG, INSALL_FIG } from '../courtesy';
import { cards, dodont, facts, fig, how, link, p, pack, pearl, quickFig, sequence, table, warn } from './kit';

const A11 = (f: string, pg: string) => AANA_KNEE_FIG(11, 'Halbrecht J', f, pg);
const A12 = (f: string, pg: string) => AANA_KNEE_FIG(12, 'Carney J, Pifer MA, Suzuki KP, Fithian DC', f, pg);
const A13 = (f: string, pg: string) => AANA_KNEE_FIG(13, 'Spang JT, Parker BR, Fulkerson JP', f, pg);
const IN65 = (f: string, pg: string) => INSALL_FIG(f, pg, 'Dejour D, Saggin PRF, Kuhn VC.');
const AT8 = (f: string, pg: string) => ATLAS_KNEE_FIG(8, 'Ramadani F, Haragus H', f, pg);

/* ------------------------------------------------------------------ K34 */
export const scopyPatella = pack({
  id: 'scopy-patella-surgery-guide', title: 'Patellar Instability Surgery', place: 'scopyKneePatella', updated: '2026-12-23',
  summary: 'Who needs surgery after a patellar dislocation, the limits of lateral release, MPFL repair, reefing and reconstruction, tibial tubercle transfer, and rehabilitation',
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
    ['Overtightening the graft gives a painful, overconstrained patella.', 'AANA Knee ch. 12.'],
    ['Severe trochlear dysplasia or a severe J sign: reefing is likely to fail.', 'AANA Knee ch. 11.'],
    ['Wrong femoral point: the graft behaves wrongly in flexion.', 'AANA Knee ch. 12: it is one of the most critical steps.']
  ],
  numbers: [['Graft set so the patella still glides 7–9 mm at 30° (AANA Knee ch. 12), and less than 10 mm in extension (Atlas ch. 8).', 'The graft is a check-rein and not a tight band. Some glide keeps the patella mobile, and a graft set tight overloads the medial cartilage and stiffens the knee. Reasoning from the page text.'], ['Femoral point: 1 mm in front of the back cortex line, 2.5 mm below the back of the medial condyle (AANA Knee ch. 12; Atlas ch. 8).', 'At this point the graft stays the same length from extension to flexion (isometric). A point too far forward makes it tight in flexion, and one too far back makes it slack. Our reasoning from the isometry step on the page.'], ['After non-operative care of a first dislocation, 15–44% dislocate again; after reconstruction 10–20% (Atlas ch. 8).', 'The torn medial restraint heals loose, and a shallow groove or high tubercle remains. So the patella can leave again. Reconstruction restores the restraint, which is why the rate is lower.']],
  key: [
    ['The MPFL is the main passive restraint to lateral glide. It gives about 50–60% of the medial soft tissue resistance.', 'AANA Knee ch. 12 and Atlas ch. 8.'],
    ['Check the bone before the soft tissue: height, TT-TG and the trochlea.', 'AANA Knee ch. 11, 12, 13. A soft tissue repair alone does not fix a bone problem.'],
    ['Do the tubercle transfer before the MPFL if both are needed. Fix the cartilage before the stabilisation.', 'DeLee ch. 104; AANA Knee ch. 11 and 13.']
  ],
  glance: [
    cards('Match the fix to the problem', ['Link', 'Lax MPFL, good tissue', 'Arthroscopic reefing or repair', 'op'], ['Anchor', 'Poor tissue or dysplasia', 'MPFL graft reconstruction', 'info'], ['ArrowDown', 'High patella (1.2 or more)', 'Consider tubercle distalization', 'warn'], ['Ruler', 'TT-TG over 20 mm', 'Consider tubercle medialization', 'warn']),
    sequence('Recurrent dislocation', 'Exam under anaesthesia and diagnostic scope', 'Treat the cartilage and loose bodies', 'Bone factors: tubercle transfer first', 'MPFL: reef or graft', 'Check tracking and tension on the scope'),
    dodont(['Check height, TT-TG and trochlea', 'Leave a lax graft with a checkrein'], ['Do a lateral release alone for instability', 'Pull the graft tight to "fix" the patella'])
  ],
  mistakes: [
    ['Lateral release alone for instability', 'It lowers tilt but not instability, and too much release raises recurrence.', 'Use it only for a tight retinaculum, with a medial stabilisation.'],
    ['Overtightening the MPFL graft', 'The patella becomes overconstrained and painful (AANA Knee ch. 12).', 'Leave the graft lax through the range of motion. Check with the knee at 30°.'],
    ['Treating only the soft tissue', 'A high patella, a big TT-TG or a bad trochlea overloads the new ligament.', 'Measure all three before you plan, and add the bone fix when needed.']
  ],
  from: 'Halbrecht J, AANA Knee ch. 11; Carney J et al, ch. 12; Spang JT et al, ch. 13; Ramadani F, Haragus H, Atlas ch. 8; Tan EW, Cosgarea AJ, DeLee & Drez ch. 104.',
  refs: ['aana-knee-ch11', 'aana-knee-ch12', 'aana-knee-ch13', 'atlas-knee-ch8', 'delee-4e-ch104', 'delee-4e-ch105', 'insall-6e-ch65'],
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
        ['Exam under anaesthesia', 'Compare with the other knee for tilt and translation. See whether the patella dislocates or only subluxates, and whether it jumps with passive motion.', 'Awake, the apprehensive patient guards the knee and hides the laxity. Under anaesthesia the muscles relax and the real laxity shows (DeLee, AANA Knee ch. 11).'],
        ['Diagnostic scope', 'Treat cartilage lesions first. Remove loose bodies and lateral osteophytes. Look at tracking.', 'Cartilage fractures are common when the patella dislocates, and loose bodies can lock the knee. Tracking seen on the scope decides whether the tubercle needs moving.'],
        ['Healing response', 'Abrade the medial retinaculum with a ball-tip rasp or whisker blade.', 'Tissue tied to tissue heals only if the surface bleeds. Abrading makes the bed raw so the reefed retinaculum can stick to itself (AANA Knee ch. 11).'],
        ['Superolateral cannula', 'About 1 cm proximal and 1 cm posterior to the lateral patella. Check the angle with a spinal needle.', 'The sutures are passed through this cannula, so its angle decides how they reach the medial retinaculum. The needle shows the line before you cut.'],
        ['Pass sutures', 'Epidural needle, polydioxanone sutures, 4 on average (3–6), from top to bottom at 5–10 mm, taking big bites.', 'Big bites hold thick tissue and do not cut out. Several sutures spread the pull along the retinaculum. The slow-absorbing thread holds long enough for the tissue to heal. Reasoning from the page text.'],
        ['Lateral release only if tight', 'Based on the tilt and the chronicity.', 'A tight lateral retinaculum pulls the patella out even after the medial side is fixed. But a release of a normal one makes the patella more unstable, so it is done only when tight.'],
        ['Tie and check', 'Patella centred in the groove at 20–25° and no lateral overhang. Add sutures if needed.', 'The patella engages the groove at about 20 to 25 degrees. If it sits centred there, the restraint is right. An overhang means the pull is still too weak on the medial side.']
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
      fig('scopy-pat-a8_5', 'Radiographic landmarks of the femoral insertion (Schöttle): a pin in the insertion is checked with the C-arm.', AT8('8.5', '168')),
      fig('scopy-pat-k12_6', 'Isometry check: a suture is passed around the pin at the planned femoral point, through the soft-tissue tunnel and into the patellar tunnel. The ends are clamped at the front of the patella and watched through a range of motion. If the suture gets longer as the knee bends, the pin is too proximal (move it distal); if longer in extension, move it proximal. A loose point is a loose graft (AANA text).', A12('12-6', '169')),
      fig('scopy-pat-a8_4', 'Patellar side with two anchors: the graft is attached to the patella with two anchors. Leader sutures are then passed with a small forceps between layers 2 and 3 of the medial knee, so the graft lies outside the joint.', AT8('8.4', '168'))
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
    { id: 'which', title: 'Which operation, and when', blocks: [
      fig('insall-65-59-algorithm', 'Algorithm for patellar instability. After more than 2 or 3 dislocations, or a failed non-operative course, treat each abnormal factor: trochlea, TT-TG, tilt, patella height.', IN65('65.59', '870')),
      table('Match the operation to the abnormal factor', ['What is abnormal', 'Operation', 'Why this one'], [
        ['Lax medial restraint, tilt over 20°, no big bone problem', 'MPFL reconstruction (or reefing if tissue is good)', 'The MPFL is the check-rein in early flexion, so restoring it stops the lateral slide.'],
        ['TT-TG over 20 mm', 'Medial tibial tubercle transfer, aim for TT-TG 10 to 15 mm', 'The pull of the patellar tendon is too far lateral, and a ligament alone is then loaded all the time.'],
        ['High patella, Caton-Deschamps over 1.2', 'Distal tubercle transfer, aim for 1.0', 'A high patella engages the groove late, so it can slip out before it is held.'],
        ['Trochlear dysplasia type B or D', 'Sulcus-deepening trochleoplasty', 'Without a groove nothing holds the patella, whatever is done to the soft tissue.'],
        ['Type C, flat trochlea without a bump', 'Lateral-facet elevating trochleoplasty (debated)', 'A raised lateral wall blocks the slide, but it raises contact pressure.'],
        ['Type A', 'No trochlear procedure', 'The groove is nearly normal, so it is not the cause.']
      ], 'Source: Insall & Scott 6e ch. 65 (Dejour, Saggin, Kuhn), Fig. 65.59, pp. 869–870. The "Why this one" column is the reasoning from the same page.'),
      facts(
        ['Operate when there are more than 2 or 3 dislocations, or when non-operative care fails.', 'Insall & Scott ch. 65, Fig. 65.59.'],
        ['Fix every abnormal factor, each with its own procedure, and do not rely on one soft tissue operation.', 'Insall & Scott ch. 65. One factor left untreated keeps loading the new ligament.'],
        ['Isolated MPFL reconstruction is an excellent choice for mild instability with no major abnormality.', 'Insall & Scott ch. 65.'],
        ['The graft must not pull all the time. A ligament that is always tight to hold the patella will probably fail later, so unload it by fixing the bone factor.', 'Insall & Scott ch. 65.']
      ),
      link('/topic/scopy-patella-classify-guide', 'Measure the four factors first: Dejour type, TT-TG, tilt, height')
    ] },
    { id: 'tto', title: 'Tibial tubercle osteotomy: which type', blocks: [
      fig('insall-65-67-tt-medial-distal', 'Medial and distal tubercle transfer with two screws. Screws go perpendicular to the tibial shaft.', IN65('65.67', '873')),
      table('Tubercle transfer types', ['Type', 'Use it for', 'Key technical points'], [
        ['Medial transfer', 'TT-TG over 20 mm', 'Cut the block on 3 sides and leave a distal bone hinge. One screw, drilled 3.2 mm then 4.5 mm in the near cortex so it lags.'],
        ['Distal transfer', 'Patella alta', 'Cut the tubercle free, make the block longer by the distance you lower it, two screws 2 cm apart.'],
        ['Medial and distal', 'Both TT-TG and alta', 'Lowering alone moves the tubercle medially by 3 to 4 mm, so do not add too much extra medial shift.'],
        ['Patellar tendon tenodesis (Neyret)', 'Added to distal transfer when the patellar tendon is over 52 mm', 'Two anchors about 29 mm below the joint line shorten the tendon.']
      ], 'Source: Insall & Scott 6e ch. 65, pp. 871–873.'),
      facts(
        ['Aim for TT-TG 10 to 15 mm, not zero. A deep trochlea is less tolerant: too much medial shift makes the patella hit the medial facet.', 'Insall & Scott ch. 65 (Goutallier, Figs 65.63 and 65.64). Overmedialisation is a known cause of medial cartilage damage.'],
        ['Use a block about 6 cm long and cut deep enough into cancellous bone.', 'Insall & Scott ch. 65. It lowers the risk of nonunion.'],
        ['Screws must go perpendicular to the tibial shaft and through both cortices.', 'Insall & Scott ch. 65. A slanted screw lets the block slide back up while it is tightened, and the correction is lost.'],
        ['The distal end of a distalised block must sit flush with the bone bed.', 'Insall & Scott ch. 65. A prominent block hurts when the patient kneels.'],
        ['Use an anteromedial incision.', 'Insall & Scott ch. 65. It allows an MPFL graft through the same incision.'],
        ['After any tubercle transfer: straight-leg splint, full weight on the leg, motion from day 1 but flexion limited to 100° for 45 days, sport at 6 months.', 'Insall & Scott ch. 65. The limit protects the screws from the pull of the quadriceps. AANA ch. 13 in the table above is more cautious: use the surgeon\'s own protocol and the bone healing on X-ray.']
      ),
      warn('Be careful with a lateral release at the same time as a distal tubercle procedure: the risk of iatrogenic medial dislocation rises (Insall & Scott ch. 65).')
    ] },
    { id: 'troch', title: 'Trochleoplasty: types and who needs it', blocks: [
      fig('insall-65-69-sulcus-deepening-schema', 'Sulcus-deepening trochleoplasty. A: cancellous bone is removed from under the trochlea. B: the osteochondral flaps are modelled and fixed, with a deeper central groove.', IN65('65.69', '874')),
      fig('insall-65-70-trochlea-before-after', 'Trochlea before (top) and after (bottom) sulcus-deepening trochleoplasty: the bump is gone and a true groove is made.', IN65('65.70', '874')),
      fig('insall-65-68-albee-trochleoplasty', 'Lateral-facet elevating trochleoplasty (Albee): the lateral condyle is hinged open and a wedge is placed.', IN65('65.68', '873')),
      table('Two trochleoplasties', ['', 'Sulcus-deepening', 'Lateral-facet elevating'], [
        ['Use in', 'Severe dysplasia, Dejour B or D, with a prominent spur and the patella hitting the trochlea. Best when the J-sign shows abnormal tracking.', 'Flat or shallow trochlea with no prominence (type C).'],
        ['Idea', 'Remove the bump and make a groove of the right depth.', 'Lift the lateral facet so it blocks lateral slide.'],
        ['Steps', 'Remove cancellous bone under the trochlea, make two osteochondral flaps (lateral, medial), fix them to make a deeper groove.', 'Osteotomy of the lateral condyle 5 mm from the cartilage, open a 5 mm gap, put in a wedge of bone.'],
        ['Risk', 'Technically demanding. It lowers TT-TG, so count that before adding a distal transfer.', 'Can increase patellofemoral contact pressure and cause arthritis. Do not make the trochlea more prominent.'],
        ['After', 'Weight bearing at once, no limit on motion.', 'Not given.']
      ], 'Source: Insall & Scott 6e ch. 65, pp. 873–874.'),
      facts(
        ['Motion is started at once after sulcus-deepening.', 'Insall & Scott ch. 65. Movement feeds the cartilage and lets the patella mould the new groove.'],
        ['Other trochleoplasty types are Bereiter (a thinner, more flexible flap fixed with sutures) and Bilton Polar then Masse then Dejour (the sulcus-deepening ancestor).', 'Insall & Scott ch. 65.'],
        ['Trochleoplasty is mostly done in Europe and the results are less known than for MPFL.', 'DeLee ch. 104; already on this page.']
      ),
      pearl('Count the TT-TG after the trochleoplasty. Deepening moves the groove, so the TT-TG falls and a tubercle transfer may no longer be needed.')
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
    ] },
{ id: 'aana-steps', title: 'The operation, step by step (AANA)', refs: ['aana-knee-book'], blocks: [
      p('Arthroscopic Treatment of Patellar Instability. Steps from AANA Knee ch. 11 (Courtesy: AANA Advanced Arthroscopic Surgical Techniques, The Knee, Ryu and Angelo eds, SLACK 2015).'),
      p('Examination Under Anesthesia'),
      how([ 'Examination under anesthesia is an important part of the procedure because patients with patellar instability are often apprehensive, and their examinations while awake can be limited.', 'The involved knee should be compared to the opposite knee for patellar tilt and translation. Verify whether the patella can be fully dislocated with manual pressure or simply subluxated. Evaluate whether the patella subluxates or dislocates with passive range of motion (ROM) from 90 to 0 degrees (a passive J sign).' ]),
      p('Diagnostic Arthroscopy'),
      how([ 'A diagnostic arthroscopy is performed.', 'Evaluate the integrity of the articular cartilage and look for loose bodies, which are removed or fixed in rare cases. Acute chondral fractures are common with patellar dislocation. Treatment of chondral injuries should be performed prior to the stabilization procedure. Grade 4 chondral defects are typically treated with microfracture. Lesser degrees of chondromalacia should be debrided. Lateral facet osteophytes should be removed. The remainder of the knee is evaluated for any additional pathology that may require treatment. Patellar tracking is evaluated under direct visualization. Confirmation is made of patellar tilt and translation (Figure 11-5).' ]),
      p('Create a Healing Response (Figure 11-6)'),
      how([ 'The medial retinaculum is abraded with an arthroscopic ball tip rasp in order to create a healing response to facilitate healing of the tissue to itself after reefing is performed.', 'An arthroscopic whisker blade attached to the shaver can also be used.' ]),
      p('Superolateral Cannula (Figure 11-7)'),
      how([ 'A cannula is inserted using a superolateral portal.', 'This cannula should be placed approximately 1 cm proximal and 1 cm posterior to the lateral patella. The angle is important because this cannula is used for arthroscopic knot tying, and a more direct angle will facilitate knot tying. The angle should be checked with a spinal needle and should allow direct access beneath the patella to the medial retinaculum.' ]),
      p('Passage of Sutures (Figure 11-8)'),
      how([ 'The scope is in the anterolateral portal for easiest viewing of the medial retinaculum.', 'A Tuohy needle is then used to pass suture percutaneously along the medial retinaculum. Unlike a spinal needle, the Tuohy needle is an epidural needle with a distal curve and a beveled medial edge that prevents the suture from being inadvertently cut during passage. The average number of sutures used is 4 but can range from 3 to 6. Sutures are placed from proximal to distal beginning at the superior edge of the patella at 5- to 10-mm intervals. Anatomically, these sutures incorporate the MPFL as well as a portion of the medial patella tibial ligament. It is important to take adequate bites of tissue. The Tuohy needle is inserted just adjacent to the patella into the joint. A #1 polydioxanone (PDS) suture is manually passed through the needle (Figure 11-9A). The passed end is retrieved from the supralateral cannula and clamped. The needle is then withdrawn to the subcutaneous tissue and passed posteriorly 2 to 4 cm depending on the amount of tightening necessary for that particular patient (Figure 11-9B). The needle will appear back in the joint with a loop of suture. This loop is then retrieved out of the supralateral cannula, having now created an all-inside stitch. Both limbs of the PDS will now be clamped together for later tying (Figure 11-9C). Knot tying is usually performed using an arthroscopic knot pusher and multiple alternating half hitches, although a Duncan loop or other sliding knot can also be used. This procedure is repeated 3 to 6 times until the desired number of sutures have been placed (Figure 11-10). The author prefers using PDS sutures because of concerns about chronic knot irritation to the patient. The surgeon may choose to shuttle a permanent suture as an alternative.' ]),
      p('Lateral Retinacular Release'),
      how([ 'A lateral release or lengthening may be performed at this time.', 'The need for a lateral release is based on the presence of a tight retinaculum. In more chronic cases of instability, the lateral retinaculum is usually extremely tight and, unless it is released, the patella will not be able to translate medially, even with a medial reefing. In these cases, the author recommends performing a lateral release or lengthening. In more acute cases of instability, or if the lateral retinaculum is not felt to be tethering the patella, a lateral release is not necessary.' ]),
      p('Knot Tying'),
      how([ 'The arthroscope is in the anterolateral portal.', 'All sutures are currently located in the superolateral cannula. The author then retrieves the most inferior sets of sutures out through the anteromedial portal to get them out of the way, leaving just the most proximal of the sutures in the superolateral cannula. Arthroscopic knot tying is then performed of this suture. Simple sutures or a sliding knot (Duncan loop) may be used. The next most proximal suture is then retrieved back through the cannula and tied (Figure 11-11). This process is repeated until all sutures are tied.' ]),
      p('Assessment'),
      how([ 'The knee is then flexed, and patellar tracking and stability are evaluated.', 'The goal is to have the patella centered in the trochlear groove at 20 to 25 degrees of knee flexion (Figure 11-12). Verification is also made that lateral patella overhang has been eliminated (Figure 11-13). Gentle manual translation can also be checked to verify that the MPFL is snug and that all excess lateral translation has been eliminated. If necessary, additional sutures may be added at this time. One of the major advantages of this technique is that the medial reefing is titrated under direct arthroscopic vision. Only the necessary number of sutures are placed to achieve neutral tracking, which eliminates any risk of overcorrection.' ]),
      p('Reconstruction of the Medial Patellofemoral Ligament for Instability. Steps from AANA Knee ch. 12 (Courtesy: AANA Advanced Arthroscopic Surgical Techniques, The Knee, Ryu and Angelo eds, SLACK 2015).'),
      p('Examination Under Anesthesia'),
      how([ 'Perform an examination under anesthesia to confirm excessive lateral patellar mobility. Increased laxity is signified by more than 10 mm of lateral translation and the absence of an endpoint with the knee at 30 degrees of flexion.' ]),
      p('Semitendinosus Tendon Graft Harvest and Preparation'),
      how([ 'The sartorial fascia is exposed through a 2- to 3-cm skin incision made 2 cm medial and distal to the medial border of the tibial tubercle.' ],[ 'The sartorial fascia is incised in line with the palpable gracilis tendon.', 'Avoid making this incision too deep to avoid injury to the underlying superficial medial collateral ligament.' ],[ 'Identify and isolate the gracilis (proximal) and semitendinosus (distal) tendons from their deep aspect (ie, from within the bursal layer).' ],[ 'Apply tension to the semitendinosus while freeing it from the crural fascia at the posteromedial corner with tissue scissors.' ],[ 'Place stay sutures of #0 or #1 absorbable suture on a tapered needle, and then divide the tendon from the tibial insertion.' ],[ 'Once all tendinous slips have been freed, harvest the semitendinosus tendon using a closed (preferred) or open tendon stripper.' ],[ 'Baseball stitches are placed on both free ends with #2 nonabsorbable suture for later graft passage through the 2 patellar tunnels.' ],[ 'The graft is prepared on the back table by first sizing the graft to 240 mm and then folding it in half, leaving a doubled graft of 120 mm. It is recommended to make the doubled graft length no less than 120 mm to ensure adequate graft length.' ],[ 'A #5 polyethylene suture is placed through the loop to be used for pulling the doubled graft into the blind femoral tunnel.' ],[ 'A baseball stitch 25 mm in length with #0 or #1 absorbable suture is placed in the looped end of the graft to sew together the 2 graft strands that will be in the femoral tunnel.' ]),
      p('Patellar Tunnel Placement'),
      how([ 'A longitudinal incision the length of the patella is made at the junction of the medial and middle thirds of the patella (in line with the medial border of the patellar tendon at the distal patellar pole).' ],[ 'The medial 8 to 10 mm of the patella is exposed by subperiosteal dissection with a #15 scalpel.' ],[ 'The dissection extends medially and dorsally around the patella through layers 1 (longitudinal retinaculum) and 2 (native MPFL), stopping after the transverse fibers of the native MPFL have been cut. The capsule (layer 3) is left intact (Figure 12-2).' ],[ 'A 4.5-mm drill hole is placed on the medial side of the upper pole of the patella adjacent to the articular margin (Figure 12-3).', 'A corresponding drill hole is placed on the anterior surface of the patella approximately 8 mm from the medial border. (This point corresponds to the lateral edge of the original retinacular dissection.) The 2 drill holes are connected with a curved curette.' ],[ 'A second 4.5-mm drill hole is placed on the medial side of the patella at a point two-thirds down the length of the patella.', 'A corresponding drill hole is placed on the anterior surface of the patella about 8 mm from the medial border, and the 2 holes are connected with a curved curette.' ],[ 'If the semitendinosus graft is more than 4.5 mm in diameter, the drill holes are enlarged slightly to facilitate graft passage.' ],[ 'It is important to avoid placing the distal patellar tunnel distal to the native insertion of the MPFL to avoid constraining the distal pole of the patella.' ]),
      p('Femoral Tunnel Placement and Checking Isometry'),
      how([ 'A skin incision is made just anterior to the palpable ridge connecting the medial femoral epicondyle and the adductor tubercle.', 'The knee is flexed slightly to facilitate palpation of this landmark (flexion moves the hamstrings posteriorly away from the medial epicondyle). If the landmarks are difficult to palpate, a small skin incision is made, and palpation is done through the wound to identify the ridge.' ],[ 'The graft may be placed between layers 1 and 2 or between layers 2 and 3 (joint capsule) (ie, it may lie superficial or deep to the native MPFL).', 'Placing the graft between layers 2 and 3 is preferred because blind dissection superficial to the native MPFL may disrupt the insertion of the vastus medialis oblique into the anterior portion of the MPFL; in addition, by placing the graft deep to the native MPFL, the latter may be repaired to the graft during wound closure. The graft should not be placed deep to the capsule because it should remain extra-articular to avoid graft abrasion and facilitate complete healing.' ],[ 'Using a long, curved clamp, the selected interval is developed (preferably between layers 2 and 3) from the patellar incision anteriorly to the medial femoral epicondyle posteriorly (Figure 12-4).' ],[ 'With the tip of the clamp overlying the ridge between the medial epicondyle and adductor tubercle, layers 1 and 2 are incised using a #15 blade.' ],[ 'The tip of a Beath pin is placed at a point approximately 9 mm proximal and 5 mm posterior to the medial epicondyle; the pin is then passed toward the lateral side of the femur. Accuracy of pin placement should be confirmed by lateral fluoroscopic imaging, with ideal tunnel location approximately 1 mm anterior to the posterior cortex extension line, 2.5 mm distal to the posterior origin of the medial femoral condyle, and proximal to the level of the posterior point of the Blumensaat line on a lateral x-ray with both posterior condyles projected in the same plane (Figure 12-5).16' ],[ 'A loop of #5 braided polyethylene suture is passed around the Beath pin, through the dissected retinacular tunnel, and then through one of the patellar tunnels.' ],[ 'The knee is taken through ROM to evaluate isometry while holding the suture at the anterior aspect of the patellar tunnel to evaluate for length changes of the suture during ROM (Figure 12-6).', 'If lengthening occurs in flexion, a second Beath pin is placed more distally toward the medial epicondyle. The first pin is left in place to facilitate repositioning while drilling the second Beath pin. The loop of #5 suture is passed around the second Beath pin, and the knee is put through ROM again. If isometry is acceptable, the first Beath pin is removed. If lengthening occurs in extension, a second Beath pin is placed more proximally toward the adductor tubercle. The first pin is left in place to facilitate repositioning while drilling the second Beath pin. The loop of #5 suture is passed around the second Beath pin, and the knee is put through ROM again. If isometry is acceptable, the first Beath pin is removed.' ],[ 'Once the femoral pin site is accepted, a blind tunnel is reamed into the femur the size of the doubled graft. For a semitendinosus graft, this usually is 6 to 7 mm in diameter.' ],[ 'The femur is reamed to a depth of at least 20 mm, with a preferred depth of 25 mm.' ]),
      p('Graft Passage and Fixation'),
      how([ 'The #5 suture placed through the loop of the graft is passed through the Beath pin, and the pin is then advanced out the lateral femoral cortex to pass the graft into the femoral tunnel.' ],[ 'Fixation to the femur may be achieved reliably with a 20- to 25-mm interference screw.' ],[ 'The looped isometry suture, if left in place in the retinacular tunnel, may be used to pass the free ends of the graft through the retinacular interval created previously.' ],[ 'The free graft arms are passed individually through their respective patellar tunnels using double 18-gauge stainless steel wire or a curved suture passer.' ],[ 'The graft arms enter the medial border of the patella and exit anteriorly to be doubled over themselves for suture fixation (Figure 12-7).' ],[ 'The free graft arms are doubled back and sutured on themselves just medial to the patella using 2 figure-8 mattress sutures of #2 nonabsorbable suture on a tapered needle.' ],[ 'Patellar mobility is checked after the first suture is placed. There should be a good endpoint, or checkrein, with the knee in full extension and at 30 degrees of flexion, full knee ROM, and 7 to 9 mm of lateral patellar displacement from the centered position at 30 degrees of flexion.' ],[ 'Excess graft is sharply removed.' ],[ 'The native MPFL is sutured to the graft, and then the retinaculum is closed over the graft.' ],[ 'The wounds are closed in standard fashion.' ]),
      p('Tibial Tubercle Transfer. Steps from AANA Knee ch. 13 (Courtesy: AANA Advanced Arthroscopic Surgical Techniques, The Knee, Ryu and Angelo eds, SLACK 2015).'),
      p('Medialization'),
      how([ 'A complete examination under anesthesia should confirm significant patellar lateralization and possibly dislocation.', 'A full diagnostic arthroscopy should be performed to assess the articular cartilage and view the trochlear/patellar interface throughout a ROM (Figure 13-1). If the lateral soft tissues appear to be tethering the patella, an arthroscopic lateral release can be performed at this stage. A longitudinal incision can be made beginning approximately 2 cm above the tibial' ]),
      p('Kamath, MD.)'),
      how([ 'Depending on surgeon preference, the osteotomy can begin with a cut transverse to the long axis of the tibia just proximal to the patellar tendon insertion.', 'This can be done with small osteotomes or a small fine oscillating saw while protecting the patellar tendon. This transverse proximal cut may also be performed after the long sloping longitudinal cut (Figure 13-5).' ],[ 'With the patella oriented anteriorly, protective retractors are used retract the tibialis anterior and expose the entire proximal anterior tibia for the extent of the incision.', 'A fine tooth oscillating saw blade is used to create an approximately 5- to 7-cm longitudinal osteotomy (Figure 13-6).' ]),
      p('Ganesh Kamath, MD.)'),
      how([ 'With the knee held in a straight anteroposterior orientation, the saw blade is placed about 5 mm behind the insertion of the medial patellar tendon into the tibial tuberosity, oriented in a transverse plane, and then rotated slightly such that the blade, upon making the cut, will move anteriorly as it proceeds distally.', 'Place a target point approximately 5 cm distal to the tibial tuberosity directly at the anterior crest of the tibia. By raising the saw anteriorly, the steepness' ],[ 'An oblique connecting cut is needed on the lateral side to connect the longitudinal and the transverse cuts to allow release of the osteotomized tubercle (Figure 13-7).', 'The proximal cut above the patellar tendon insertion provides a shelf upon which the transferred osteotomy fragment may rest securely after transfer in the medial direction, supplementing screw fixation (Figure 13-8).' ],[ 'In many cases, the tibial tuberosity will be moved about 1 cm medially.', 'The tibial tuberosity should be moved only as far medially as is necessary to create better tracking of the patella into the trochlea, avoiding excessive medialization (Figure 13-9).' ],[ 'Excessive medialization may lead to medial patellar instability, which is a serious postoperative complication.', 'The goal is to recreate a more normal tracking pattern in which the patella goes slightly laterally in extension and then moves proximally into the center of the trochlea with knee f lexion. A K-wire can be used to hold the osteotomy in place as patellar tracking is evaluated. Arthroscopic and open evaluation of patellar tracking can be used to evaluate dynamic patellar tracking (Figures 13-2, 13-9, and 13-10). Once proper tracking of the patella is established, two 4.5 screws or three 3.5 screws should be used to stabilize the transferred tibial tubercle. The screws are placed through the osteotomy fragment and countersunk, and then appropriately sized drill holes are made into the posterior cortex to create lag fixation. In many cases, a small amount of bone may be removed from the medial aspect of the transferred bone fragment if overly prominent.' ],[ 'In patients with instability who have insufficient medial retinacular anatomy, some arthroscopic or open imbrication may be appropriate to reestablish normal length of medial patellofemoral and medial quadriceps femoral restraints.', 'For proper restoration of patellofemoral stability in the presence of lateral patellar tracking, it is important to correct the alignment of the patellofemoral joint by TTT before doing any medial reconstruction.' ]),
      p('Anteromedialization'),
      how([ 'Exposure is the same as for medial TTT.', 'To perform anteromedial TTT, the entire lateral tibia must be exposed by elevating the tibialis anterior. This becomes particularly important with anteromedial TTT because of the obliquity of the cut, which determines the amount of anteriorization. In order to perform a steep anteromedial TTT, the saw blade is placed immediately adjacent to the medial patellar tendon and then angled posterolaterally such that the saw blade will exit the lateral tibial cortex. Again, the osteotomy is tapered toward the anterior tibial crest distally. In many cases, a 6- to 8-cm longitudinal cut is created. The length is determined by marking the periosteum, starting at the medial patellar tendon insertion and creating a straight line exiting at the anterior tibial crest distally with the desired distance from the proximal tibial tubercle.' ],[ 'When unloading of the distal and lateral patella is of utmost importance, a steeper osteotomy is created.', 'The saw blade must be watched carefully as it exits the lateral tibia cortex, first at the distal aspect and then followed as the cut is brought anteriorly and distally. The saw blade must never exit posteriorly or be out of direct vision of the surgeon. Osteotomes may be used to finetune the osteotomy distally to ensure sufficient release while maintaining distal bone continuity.' ]),
      p('Distalization'),
      how([ 'One technique is to bevel the most distal transverse osteotomy so as to lock in the tibial tubercle after the transfer.', 'Finally, the tuberosity is mobilized by making a coronal plane cut and freeing the tibial tubercle fragment with an osteotome. The patellar tendon is dissected in order to allow distal excursion of the tibial tubercle.' ],[ 'Next, the tuberosity is shifted distally and locked into the most distal transverse tibial cut.', 'The tuberosity is then fixed in a lag-time fashion as previously noted.6,8 Little clinical outcome data exist to support distalization, and some increasing evidence shows that the loads created by altering the Blix curve and retinacular alignment with tubercle distalization can lead to failure of fixation and/or patellofemoral overload and result articular cartilage damage. The best place for tubercle distalization remains to be determined.' ])
    ] }
  ]
});
