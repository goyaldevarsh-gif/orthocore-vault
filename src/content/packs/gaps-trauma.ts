import { MCRAE_FIG } from '../courtesy';
import { cards, dodont, facts, how, ifthen, link, p, pack, pearl, quickFig, sequence, table, warn } from './kit';

export const dislocationReduction = pack({
  id: 'trauma-dislocation-reduction-guide', title: 'Dislocated Joint: Common Rules of Reduction', place: 'traumaReduction', updated: '2026-12-27',
  summary: 'What is the same for every dislocation, and which joint page to open for the method',
  aliases: ['dislocation reduction', 'reduce dislocation', 'closed reduction principles', 'joint dislocation', 'reduction under sedation', 'irreducible dislocation', 'post reduction check', 'neurovascular check after reduction', 'dislocation emergency'],
  badges: ['McRae ch. 4 and joint chapters', 'Handbook of Fractures 6e'],
  basis: 'Common points drawn from the joint pages of this app (McRae 4e chapters 8, 10, 12, 17, 19, 21; Handbook of Fractures 6e). No separate chapter on general principles was in our sources, so each line names the joint it comes from',
  tagline: 'Look at the limb first, reduce early with good relaxation, then look again and X-ray. A cold foot after a knee dislocation is a vascular emergency.',
  stats: [
    ['Before and after', 'Check pulses and nerves, write them down, repeat after reduction', 'warn', 'Every joint page in this app.'],
    ['Hip: 10%', 'Sciatic nerve palsy with a posterior hip dislocation', 'info', 'McRae ch. 17, hip dislocation page.'],
    ['Knee: no X-ray first', 'Reduce at once if the limb is deformed or ischaemic', 'warn', 'McRae ch. 19, knee dislocation page.']
  ],
  look: [
    ['Deformity, skin tenting or pallor, pulses, and the nerve of that joint, written down before you touch it.', 'Joint pages: shoulder (axillary nerve), elbow, hip (sciatic), knee (popliteal artery, peroneal nerve), ankle (skin and circulation).'],
    ['Is there a fracture with it? A head or neck fracture changes the plan.', 'McRae ch. 8: do not reduce a humeral neck fracture in casualty. Ch. 17: femoral neck fracture with hip dislocation goes to theatre.'],
    'X-ray in two planes unless the limb is threatened'
  ],
  act: [
    ['Analgesia and sedation, then reduce early and gently. Slow steady traction beats force.', 'McRae ch. 8 (shoulder), ch. 10 (elbow), ch. 17 (hip, full relaxation).'],
    ['Repeat the neurovascular check, then X-ray, then splint.', 'Every joint page.'],
    ['Cannot reduce, or the joint is not congruent after reduction: stop and plan theatre.', 'McRae ch. 17 and 19.']
  ],
  flags: [
    ['Knee dislocation with an absent pulse: emergency exploration.', 'McRae ch. 19 and ch. 3.'],
    ['Skin tenting, dimple sign or open wound over the joint: do not wait.', 'McRae ch. 19 (dimple sign: irreducible knee); talus and subtalar pages.']
  ],
  numbers: ['Hip: CT after reduction', 'Elbow: backslab at 90°', 'Knee: splint about 30°'],
  key: [
    ['Reduce early. The longer a joint stays out, the harder it is to reduce and the worse for skin, cartilage and nerve.', 'Joint pages.'],
    ['Pulses and nerves before and after. The check is part of the reduction, not an extra.', 'Joint pages.'],
    ['A reduction that is not stable or not congruent on X-ray is an operative problem.', 'McRae ch. 17, 19, 10.']
  ],
  glance: [
    sequence('Any dislocation, in order', 'Look, pulses, nerve, skin', 'X-ray (not for a knee that is cold)', 'Analgesia and sedation', 'Reduce gently', 'Recheck pulses, nerve, X-ray', 'Splint, plan follow-up'),
    cards('The joint where it goes wrong', ['Hip', 'Do not re-dislocate to test stability; CT after', 'Open if fracture or loose body', 'warn'], ['Knee', 'Pulses are the test', 'Absent pulse: explore', 'warn'], ['Talus, subtalar', 'Skin at risk', 'Reduce now', 'warn'], ['Elbow', 'Look for coronoid and radial head', 'Complex: inpatient', 'info']),
    dodont(['Check and note pulses and nerve before and after', 'Sedate so the muscles relax', 'Immobilise and repeat the X-ray'], ['Wait for X-ray with a cold foot', 'Pull hard against spasm', 'Reduce a fracture-dislocation of the humeral neck in casualty'])
  ],
  mistakes: [
    ['Reducing without a neurovascular note', 'A palsy found afterwards is blamed on the reduction.', 'Write pulses and the joint nerve before and after (joint pages).'],
    ['Waiting for the X-ray with a dislocated knee and a cold foot', 'Time ticks on the artery.', 'Gentle longitudinal traction at once, then pulses (McRae ch. 19).'],
    ['Accepting a joint that is not congruent after reduction', 'A bone fragment or fracture is blocking it.', 'CT and theatre (McRae ch. 17 for the hip).']
  ],
  from: 'McRae 4e ch. 8, 10, 12, 17, 19, 21 through the joint pages of this app.',
  refs: ['mcrae4-c8', 'mcrae4-c10', 'mcrae4-c17', 'mcrae4-c19', 'mcrae4-c3'],
  verify: [
    'This page collects points that repeat across the joint pages. It adds no new numbers.',
    'No sedation drug doses are given: our sources do not list doses (see the analgesia page).',
    'ATLS is not among our sources.'
  ],
  parts: [
    { id: 'rules', title: 'The common rules', refs: ['mcrae4-c8', 'mcrae4-c17', 'mcrae4-c19'], blocks: [
      p('The method differs by joint. The frame around it does not.'),
      quickFig('tr-sd-clin', 'Anterior shoulder dislocation: squared-off shoulder and the regimental badge area, where you check the axillary nerve before reducing.', MCRAE_FIG(8, 'Shoulder girdle', '8.20', '148')),
      how(
        ['1. Look and record', 'Deformity, skin, colour, pulses, and the nerve that runs by that joint. Note the time.', 'Joint pages.'],
        ['2. Image', 'X-ray in two planes. If the limb is cold, do not wait: knee dislocation is reduced at once.', 'McRae ch. 19.'],
        ['3. Relax the patient', 'Analgesia and sedation. A hip needs full relaxation.', 'McRae ch. 8 and 17.'],
        ['4. Reduce', 'Slow, steady traction in the line of the limb. Stop if there is a block and re-think.', 'Joint pages.'],
        ['5. Check again', 'Pulses and nerve first, then the X-ray for congruence and for fractures you could not see.', 'Joint pages.'],
        ['6. Immobilise', 'Position depends on the joint (table below).', 'Joint pages.']
      ),
      warn('Do not re-dislocate a native hip to test its stability (McRae ch. 17).')
    ] },
    { id: 'joints', title: 'Joint by joint: where to look', refs: ['mcrae4-c8', 'mcrae4-c10', 'mcrae4-c12', 'mcrae4-c17', 'mcrae4-c19', 'mcrae4-c21'], blocks: [
      table('What to know before you reduce, and after', ['Joint', 'Before', 'After'], [
        ['Shoulder, anterior', 'Axillary nerve. Humeral neck fracture: do not reduce in casualty', 'Repeat X-ray and nerve check. Sling about 2 weeks. Stimson (4 kg, 10 to 15 min) is one method'],
        ['Elbow', 'AP and lateral views, nerve and pulse', 'Backslab at 90°. Repeat X-ray. Coronoid and radial head fractures, or neurovascular problem: inpatient'],
        ['Hip, posterior', 'Sciatic nerve (about 10% palsy). Femoral neck fracture means theatre', 'CT. Knee extension splint. Loose body or incongruent joint: open'],
        ['Knee', 'Pulses. Do not wait for X-ray if deformed or ischaemic', 'Splint about 30°. Absent pulse: explore. Present: ABPI and serial exams. Dimple sign: open'],
        ['Perilunate and lunate', 'Tavernier manoeuvre', 'Closed reduction of a lunate often fails: early open repair'],
        ['Ankle', 'Skin and circulation', 'Backslab. Recheck circulation'],
        ['Patella', 'See the patella page', 'Push the patella medially and anteriorly'],
        ['Talus (Hawkins 3 and 4), subtalar', 'Skin at risk', 'Reduce now; skin emergency']
      ], 'Summarised from the joint pages of this app (McRae 4e ch. 8, 10, 12, 17, 19, 21).'),
      ifthen('Which page, and when', [
        ['Shoulder', 'Anterior shoulder dislocation page', 'Methods and nerves'],
        ['Elbow', 'Elbow dislocation and terrible triad page', 'Coronoid and ligaments'],
        ['Hip', 'Hip dislocation page', 'Reduction, CT, Pipkin'],
        ['Knee', 'Knee dislocation page and the cold limb page', 'Popliteal artery'],
        ['Wrist', 'Perilunate page', 'Carpal instability'],
        ['Ankle and foot', 'Ankle fracture, talus pages', 'Skin and avascular necrosis']
      ]),
      link('/topic/trauma-shoulder-dislocation-guide', 'Anterior shoulder dislocation'),
      link('/topic/trauma-elbow-dislocation-guide', 'Elbow dislocation'),
      link('/topic/trauma-hip-dislocation-guide', 'Hip dislocation'),
      link('/topic/trauma-knee-dislocation-guide', 'Knee dislocation'),
      link('/topic/trauma-perilunate-guide', 'Perilunate dislocation'),
      link('/topic/trauma-patella-guide', 'Patellar dislocation'),
      link('/topic/trauma-talus-guide', 'Talus and subtalar dislocation'),
      link('/topic/trauma-limb-threat-guide', 'Cold limb: when pulses are lost')
    ] },
    { id: 'after', title: 'After reduction', refs: ['mcrae4-c3'], blocks: [
      p('The reduction is not finished at the click. Four things close it.'),
      facts(
        ['Pulses and nerve again, written next to the first note.', 'Joint pages.'],
        ['X-ray: is the joint congruent, and is there a fracture now visible?', 'Joint pages.'],
        ['Immobilise in the joint-specific position, and say how long.', 'Joint pages.'],
        ['A pulse that was present can be lost later (intimal tear). Re-examine regularly.', 'McRae ch. 3.']
      ),
      pearl('If the neurovascular status changes after reduction, treat it as a new emergency and call the senior (joint pages).')
    ] }
  ]
});

const H = (fig: string, page: string) => MCRAE_FIG(17, 'Hip', fig, page);

export const implantBySite = pack({
  id: 'trauma-implant-by-fracture-guide', title: 'Which Implant for Which Fracture: By Site', place: 'traumaFixStability', updated: '2026-12-27',
  summary: 'One table per region: fracture pattern, usual implant, and the page that gives the steps',
  aliases: ['implant choice by fracture', 'which implant for which fracture', 'fracture fixation table', 'DHS or nail', 'plate or nail', 'implant selection', 'fracture implant cheat sheet', 'tension band or plate', 'cannulated screws or arthroplasty'],
  badges: ['McRae ch. 10 to 21', 'Handbook of Fractures 6e'],
  basis: 'Collected from the "Which one, and when" blocks of the fracture pages in this app (McRae 4e ch. 9 to 21; Handbook of Fractures 6e). The principles of choosing are on the fixation principles page. Nothing new is added here',
  tagline: 'First the pattern, then the implant. Where books differ, the fracture page shows both.',
  stats: [
    ['Hip: DHS or nail', 'Simple trochanteric: DHS. Comminuted, reverse oblique or subtrochanteric: nail', 'info', 'McRae ch. 17, Box 17.1; Handbook.'],
    ['Shaft femur', 'Intramedullary nail for most closed shafts', 'ok', 'McRae ch. 18; Handbook ch. 32.'],
    ['Olecranon', 'Tension band for a simple 2A, plate for comminuted or 3', 'info', 'McRae ch. 10; Rockwood.']
  ],
  look: [
    ['Name the fracture pattern first (site, joint involvement, comminution, bone quality).', 'Fixation principles page; McRae ch. 5.'],
    ['Check what the soft tissue allows: swollen skin or an open fracture changes the implant.', 'McRae ch. 21 (fibular nail if swollen skin), ch. 5.']
  ],
  act: [
    ['Find the site in the table below, read the row, open the page for the steps.', 'This page.'],
    ['Do not choose from the table alone: the page for the fracture lists the exceptions.', 'Joint pages.']
  ],
  flags: [
    ['Where McRae and the Handbook differ, both are on the fracture page.', 'Fracture pages (cross-check parts).'],
    ['Distal radius: McRae says no technique is clearly best, so use the pattern.', 'McRae ch. 12.']
  ],
  numbers: ['DHS: tip-apex under 25 mm', 'Plateau: gap over 2 mm: operate', 'Posterior malleolus over 25%: fix'],
  key: [
    ['A table is a starting point. The fracture page has the reason and the exceptions.', 'Fracture pages.'],
    ['Surgeon preference and local kit matter. Some tables simply say that either is acceptable.', 'Rockwood, olecranon.']
  ],
  glance: [
    cards('Common picks', ['Femoral shaft', 'Intramedullary nail', 'Antegrade or retrograde', 'op'], ['Trochanteric', 'DHS or nail', 'By pattern', 'op'], ['Wrist', 'Volar locked plate', 'Or wires, fixator by pattern', 'info'], ['Humeral shaft', 'Brace first; plate if surgery', 'Nail for segmental or pathological', 'info']),
    dodont(['Name the pattern before the implant', 'Read the fracture page for the exceptions', 'Keep the soft tissue in mind'], ['Pick an implant from a table alone', 'Plate every fracture the same way', 'Ignore the skin'])
  ],
  mistakes: [
    ['Choosing by habit', 'The pattern, bone quality and skin can change the best implant.', 'Use the fracture page choice block.'],
    ['Cannulated screws in a displaced neck of femur in an older patient', 'McRae and the Handbook prefer arthroplasty in that setting.', 'See the hip fracture page.'],
    ['Treating a table as a rule', 'The books disagree in places.', 'Both views are shown on each fracture page.']
  ],
  from: 'McRae 4e ch. 9 to 21 and Handbook of Fractures 6e, through the "Which one, and when" blocks of the fracture pages in this app.',
  refs: ['mcrae4-c17', 'mcrae4-c18', 'mcrae4-c20', 'mcrae4-c21', 'mcrae4-c10', 'mcrae4-c12', 'mcrae4-c5'],
  verify: [
    'Every row repeats what a fracture page already says. If a row disagrees with that page, the page is the one to follow and this table should be corrected.',
    'Not yet covered by a row: proximal humerus, forearm, spine, pelvis and acetabulum, calcaneus. Use their own pages.',
    'AO Principles of Fracture Management and Rockwood were not re-opened for this page.'
  ],
  parts: [
    { id: 'lower', title: 'Hip, femur, tibia, ankle', refs: ['mcrae4-c17', 'mcrae4-c18', 'mcrae4-c20', 'mcrae4-c21'], blocks: [
      quickFig('tr-hp-arthro', 'Arthroplasty for hip fracture: total hip replacement (A), unipolar (B) and bipolar (C) hemiarthroplasty.', H('17.10', '361')),
      table('Lower limb', ['Fracture', 'Usual implant', 'Page'], [
        ['Neck of femur: undisplaced or valgus impacted', 'Fix in situ: cannulated screws or DHS (or arthroplasty by preference)', 'Hip fracture'],
        ['Simple trochanteric (Evans 2)', 'Dynamic hip screw', 'Hip fracture'],
        ['Basicervical (Evans 1)', 'DHS plus an anti-rotation screw or wire', 'Hip fracture'],
        ['Comminuted trochanteric (Evans 3)', 'DHS, or nail to limit shortening', 'Hip fracture'],
        ['Femoral shaft, most closed', 'Intramedullary nail, antegrade or retrograde', 'Femoral shaft'],
        ['Very proximal shaft, or elderly with high risk of later hip fracture', 'Cephalomedullary nail', 'Femoral shaft'],
        ['Distal femur: extra-articular or simple intra-articular, good canal', 'Retrograde nail (lag the joint first)', 'Distal femur'],
        ['Distal femur: small or split distal fragment, canal blocked', 'Angle-stable lateral locked plate', 'Distal femur'],
        ['Tibial plateau, pattern I', 'Cannulated screws; lateral buttress plate if open', 'Tibial plateau'],
        ['Tibial plateau IV', 'Medial buttress plate (posteromedial approach)', 'Tibial plateau'],
        ['Tibial plateau V and VI', 'Keystone plate, lag screws, lateral locked plate', 'Tibial plateau'],
        ['Tibial shaft, displaced or unstable', 'Intramedullary nail (see page for reamed, approach)', 'Tibial shaft'],
        ['Lateral malleolus, simple', 'Lag screw plus 1/3 tubular neutralisation plate, or antiglide plate', 'Ankle fracture'],
        ['Fibula in osteoporotic bone, diabetes or swollen skin', 'Fibular nail', 'Ankle fracture'],
        ['Medial malleolus', 'One or two lag screws or tension band wire', 'Ankle fracture'],
        ['Posterior malleolus over 25% or talus subluxed', 'Fix: AP screws, buttress plate for a large fragment', 'Ankle fracture']
      ], 'Courtesy: McRae 4e ch. 17, 18, 20, 21; Handbook of Fractures 6e (as summarised on the fracture pages).'),
      link('/topic/trauma-hip-fracture-guide', 'Hip fracture'),
      link('/topic/trauma-femoral-shaft-guide', 'Femoral shaft'),
      link('/topic/trauma-distal-femur-guide', 'Distal femur'),
      link('/topic/trauma-tibial-plateau-guide', 'Tibial plateau'),
      link('/topic/trauma-tibial-shaft-guide', 'Tibial shaft'),
      link('/topic/trauma-ankle-fracture-guide', 'Ankle fracture')
    ] },
    { id: 'upper', title: 'Humerus, elbow, wrist', refs: ['mcrae4-c9', 'mcrae4-c10', 'mcrae4-c12'], blocks: [
      table('Upper limb', ['Fracture', 'Usual implant', 'Page'], [
        ['Humeral shaft, most closed', 'Functional brace', 'Humeral shaft'],
        ['Humeral shaft needing surgery', 'Plate and screws; bridge plate if comminuted', 'Humeral shaft'],
        ['Humeral shaft: segmental, very osteopenic or pathological', 'Intramedullary nail', 'Humeral shaft'],
        ['Olecranon Mayo 2A (simple transverse)', 'Tension band wire; a plate is equally acceptable', 'Olecranon'],
        ['Olecranon Mayo 2B (comminuted joint surface) or 3', 'Plate', 'Olecranon'],
        ['Distal radius, extra-articular or simple two-part', 'K-wires', 'Distal radius treatment'],
        ['Distal radius with dorsal comminution that collapses', 'Volar locked plate', 'Distal radius treatment'],
        ['Smith or volar Barton', 'Buttress (anti-glide) plate', 'Distal radius treatment'],
        ['Distal radius, intra-articular or comminuted, cannot be plated', 'Bridging fixator (add K-wires)', 'Distal radius treatment']
      ], 'Courtesy: McRae 4e ch. 9, 10, 12; Rockwood and Green 10e; Handbook of Fractures 6e.'),
      link('/topic/trauma-humeral-shaft-guide', 'Humeral shaft'),
      link('/topic/trauma-olecranon-guide', 'Olecranon'),
      link('/topic/trauma-dr-treatment-guide', 'Distal radius treatment')
    ] },
    { id: 'principles', title: 'Choosing by principle', refs: ['mcrae4-c5'], blocks: [
      p('When the site is not in the table, go back to the pattern. The fixation principles page lists the implants by mechanical job.'),
      link('/topic/trauma-fixation-stability-guide', 'Fixation principles: stability, reduction, which implant'),
      link('/topic/trauma-fixation-plates-guide', 'Plates'),
      link('/topic/trauma-fixation-nails-guide', 'Nails, fixators and tension band wires')
    ] },
    { id: 'how', title: 'Once you have chosen: how to put it in', refs: ['mcrae4-c5'], blocks: [
      p('Each implant has its own steps and instruments page, with a picture for each step.'),
      table('Implant and its steps page', ['Implant', 'Steps and instruments'], [
        ['DHS or DCS', 'DHS and DCS: instruments and steps'],
        ['Cephalomedullary nail (PFN, Gamma, PFNA2, TFNA)', 'Proximal femoral nails compared; nail steps'],
        ['Femoral or tibial nail', 'Nailing technique and checks'],
        ['Plate', 'Plating step by step'],
        ['Plate through small incisions', 'Minimally invasive plating (MIPO)'],
        ['External fixator', 'External fixator: pins, clamps, frame and pin care'],
        ['Pins, K-wires, tension band', 'Pins and wires'],
        ['Screws', 'Screws: types, sizes, the lag screw steps'],
        ['Bone instruments (benders, clamps, mallet)', 'Fracture surgery instruments one by one']
      ], 'Links to pages in this app.'),
      link('/topic/trauma-dhs-dcs-guide', 'DHS and DCS'),
      link('/topic/trauma-pfn-compared-guide', 'Proximal femoral nails compared'),
      link('/topic/trauma-cmn-steps-guide', 'Cephalomedullary nail steps'),
      link('/topic/trauma-nail-technique-guide', 'Nailing technique and checks'),
      link('/topic/trauma-plating-steps-guide', 'Plating step by step'),
      link('/topic/trauma-mipo-guide', 'Minimally invasive plating'),
      link('/topic/trauma-exfix-steps-guide', 'External fixator'),
      link('/topic/trauma-pins-wires-guide', 'Pins and wires'),
      link('/topic/trauma-fixation-screws-guide', 'Screws'),
      link('/topic/trauma-fracture-instruments-guide', 'Bone instruments')
    ] }
  ]
});
