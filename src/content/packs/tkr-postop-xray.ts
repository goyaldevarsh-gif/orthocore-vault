import { HKB_FIG as HKB, INSALL_FIG as INSALL } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, p, pack, quickFig, remember, sequence, table, warn } from './kit';

export const tkrPostopXray = pack({
  id: 'tkr-postop-xray-guide', title: 'X-ray After TKR: How to Read It', place: 'kneeAfter', updated: '2026-12-23',
  summary: 'Seven steps for every X-ray after a knee replacement: view, axis, femur, tibia, patella, lines and bone',
  aliases: ['patellar thickness', 'overstuffed patella', 'radiolucent lines 2 mm', 'tibial component loosening X-ray', 'postoperative X-ray TKR', 'component position', 'tibial slope', 'notching', 'joint line', 'patella baja', 'radiolucent line', 'Knee Society zones', 'patellar tilt', 'overhang', 'loosening X-ray', 'follow-up X-ray knee replacement'],
  badges: ['Insall & Scott', 'Campbell'],
  basis: 'Insall & Scott 6th ed. ch. 13 and 169 · Campbell (2021) ch. 7',
  tagline: 'Same seven steps, every film, every visit.',
  stats: [
    ['3 films', 'Front, side, patella', 'info', 'One film misses half of the problems. The side view shows slope and notch. The patella view shows tilt.'],
    ['Standing', 'to judge the axis', 'ok', 'Films on the bed do not load the knee. Alignment and wear show only under body weight.'],
    ['2 mm', 'Line under the implant: worry', 'danger', 'Under 2 mm and not growing is common and harmless. Wider, or growing, means that it may be loose.'],
    ['8 mm', 'Most that the joint line may move', 'warn', 'Within 8 mm knees had better scores, better bend and no patellar pain (Figgie, PS knees).']
  ],
  look: ['Right patient, right side, date, standing?', 'Old film beside the new one.', ['Whole stem and all cement on the film.', 'The first sign of loosening is often at the tip.']],
  act: [['Compare with the first good standing film.', 'Change over time says more than one picture.'], ['Line seen? Turn the beam exactly along the tray (fluoroscopy).', 'Four degrees of bend can hide a line under the tray.']],
  flags: [['Component has moved.', 'Movement is loosening, even without pain.'], ['Line around the whole implant, or a hole in the bone.', 'Think of infection first, then of wear.']],
  numbers: ['Tray: 90 degrees to the tibia on the AP view.', 'Femur: 5 to 8 degrees valgus to its shaft.'],
  key: [
    ['Look at the axis first, then at the parts.', 'Each part can look good, and the leg can still be crooked.'],
    ['The first film on the bed is only for emergencies.', 'Fracture, dislocation, wrong size. Judge alignment later, on a standing film.'],
    ['Thin line, not moving: leave it.', 'Bone and cement often have a thin fibre layer between them.'],
    ['An X-ray shows only part of the bone loss.', 'In one study plain films saw 8 of 48 holes that CT showed.']
  ],
  glance: [
    sequence('Seven steps', '1 Film', '2 Axis', '3 Femur', '4 Tibia', '5 Patella', '6 Lines', '7 Bone'),
    cards('Four signs that need action', ['Move', 'It moved', 'Tilt or sinking since the last film', 'danger'], ['Circle', 'Full line', 'All around, or over 2 mm', 'danger'], ['Bone', 'Hole', 'Osteolysis, often bigger than it looks', 'warn'], ['Scissors', 'Break', 'Bone, cement or metal', 'danger']),
    dodont(['Standing film at the first visit', 'Same position every time', 'Write numbers in the notes'], ['Judge alignment on a bed film', 'Call every thin line “loose”', 'Forget the patella view'])
  ],
  mistakes: [
    ['Only a front view', 'Notch, slope and a femur that has bent forwards are missed.', 'Always front, side and patella.'],
    ['Thin line called loosening', 'A happy patient gets a scan, fear and maybe an operation.', 'Under 2 mm, no change, no pain: repeat the film later.'],
    ['No old film', 'Slow sinking of the tray is not seen.', 'Put the first standing film next to today’s film.']
  ],
  from: 'Insall & Scott ch. 13, pp. 243–253, and ch. 169; Campbell ch. 7, pp. 470–471.',
  refs: ['insall-6e-ch13', 'insall-6e-ch169', 'campbell-2021-ch7'],
  verify: [
    'The books opened here give no fixed calendar for films. So we name none: compare each film with the first standing film.',
    'Normal ranges depend on the implant. A CR knee may have more slope than a PS knee. Read the technique guide.',
    'Limits for joint line (4 or 8 mm) come from two different ways of measuring. Both are shown.',
    'Hip & Knee Book figure: joint line 25 mm below the lateral epicondyle, 35 mm below the medial one and 10 mm above the fibular head. The Revision TKR page gives 25, 30 and 15 mm from another book. Both are averages; compare with the other knee.',
    'Whether a small deviation from the straight axis shortens implant life is debated. The book says so itself.'
  ],
  parts: [
    { id: 'axis', title: 'Steps 1 and 2: film and axis', refs: ['insall-6e-ch13'], blocks: [
      p('Draw one line on the standing long film: from the centre of the hip to the centre of the ankle. It should cross the centre of the new knee.'),
      quickFig('insall-13-2', 'Right side: the line crosses the centre of the new knee. Left side: it passes through the inner knee, because this leg is bow.', INSALL('13.2', '244')),
      ifthen('Read the line', [
        ['Through the centre, up to 3 degrees off', 'Good', 'This is the accepted range.'],
        ['Passes on the inner side', 'Knee is in varus', 'The inner plastic and bone carry too much.'],
        ['Passes on the outer side', 'Knee is in valgus', 'The inner ligament is stretched.']
      ], 'Insall & Scott ch. 13, pp. 243–244.'),
      facts(
        ['No long film? Use the short standing film.', 'Tray at 90 degrees and femur in 5 to 8 degrees of valgus together make a straight leg.'],
        ['The foot must point forward.', 'A turned leg looks bow or knock on the film.'])
    ] },
    { id: 'parts', title: 'Steps 3 to 5: femur, tibia, patella', refs: ['insall-6e-ch13'], blocks: [
      quickFig('insall-13-1', 'A, femur against its shaft. B, tray at 90 degrees. C, femur in line on the side view. D, slope of the tray.', INSALL('13.1', '244')),
      table('Read each part', ['Part', 'Good', 'Bad'], [
        ['Femur, front', '5 to 8 degrees valgus', 'Varus, or edge over the bone'],
        ['Femur, side', 'In line with the shaft, no step anteriorly', 'Notch. Bent up or down. Too big posteriorly'],
        ['Tray, front', '90 degrees, covers the bone', 'Varus, overhang on the inner side'],
        ['Tray, side', '90 degrees or a small posterior slope', 'Anterior slope. Too much posterior slope'],
        ['Patella, tangent view', 'In the groove, flat', 'Tilt over 5 degrees, sliding out'],
        ['Patella, side', '10 to 30 mm above the joint line', 'Low patella (baja)'],
        ['Thickness', 'Not more than the old patella', 'Over 26 to 28 mm: too thick']
      ], 'Insall & Scott ch. 13, pp. 243–246.'),
      fig('insall-13-6', 'A, how to measure tilt and shift. B, a tilted patella that touches on its inner side.', INSALL('13.6', '246')),
      fig('hkb-tka-joint-line-references', 'Joint line landmarks on a normal knee: about 25 mm below the lateral epicondyle, about 35 mm below the medial epicondyle and just above the fibular head. This author’s numbers differ a little from other books, so use them as a rough guide and compare with the other knee. Right: raise the joint line and the patella sits low (baja); lower it and the patella sits high (alta).', HKB('https://hipandkneebook.com/tja-publication-blog/2017/3/1/knee-basics-tka-kinematics', 'Knee basics, TKA kinematics')),
      fig('insall-13-4', 'Joint line: distance from the adductor tubercle, compared with the other knee. Here 40.1 and 38.3 mm.', INSALL('13.4', '245'))
    ], more: [
      facts(
        ['Joint line: within 4 mm (from the adductor tubercle) or 8 mm (from the tibial tubercle).', 'A high line makes a low patella, less bend and a knee that is loose half way.'],
        ['Rotation is not seen on an X-ray.', 'Anterior knee pain or a sliding patella: ask for a CT to measure femur and tray rotation.'],
        ['Too much posterior slope: loose in flexion in a CR knee.', 'The tibia slides forward on its own ramp.']
      ),
      fig('hkb-tka-cr-vs-ps-lateral', 'Which knee is it, on the side view? Cruciate-retaining: no box in the femur, only pegs. Posterior-stabilised: a box in the femur makes room for the post.', HKB('https://hipandkneebook.com/tka-implants/2017/3/15/tka-primary-design', 'TKA implants, Primary designs')),
      fig('insall-169-27', 'CT: the femoral component is turned 3 degrees inwards compared with the epicondyles.', INSALL('169.27', '1881')),
      fig('insall-173-8', 'Slope of 16 degrees. The knee was unstable when bent.', INSALL('173.8', '1932'))
    ] },
    { id: 'lines', title: 'Step 6: the lines around the implant', refs: ['insall-6e-ch13', 'insall-6e-ch169', 'campbell-2021-ch7'], blocks: [
      p('Look at every edge where metal, cement and bone meet. Say where the line is, how wide it is, and if it has grown.'),
      quickFig('insall-13-5', 'Numbered areas (Knee Society). Name the area, so that the next doctor looks at the same place.', INSALL('13.5', '245')),
      ifthen('What does the line mean?', [
        ['Under 2 mm, one part only, no change', 'Normal. Film at the next visit', 'Cemented: often there within 6 months. Cementless: within 1 to 2 years.'],
        ['Growing, or 2 mm and more', 'May be loose. CRP, ESR and more films', 'The fibre layer gets thicker because the implant moves.'],
        ['All around the implant', 'Infection until shown otherwise', 'Insall & Scott say this about the cemented total condylar knee.'],
        ['Cement cracked, or implant tilted', 'Loose', 'A fixed implant does not move.']
      ], 'Insall & Scott ch. 13, pp. 245–251, and ch. 169, p. 1872; Campbell ch. 7, p. 470.'),
      fig('insall-169-15', 'Thin line under the inner tray at 1 year. Ten years later it is hardly seen. Harmless.', INSALL('169.15', '1872')),
      fig('insall-13-12', 'A, lines along the femur: it was loose. B, wide lines under the tray, and it has sunk.', INSALL('13.12', '251')),
      facts(['Loose tray: sinks into varus. Loose femur: bends into flexion.', 'The inner tibia and the posterior femur are the first bone to give way.'])
    ] },
    { id: 'bone', title: 'Step 7: bone, plastic, fracture', refs: ['insall-6e-ch13', 'insall-6e-ch169'], blocks: [
      p('Plastic is not white on the film. The gap between femur and tray is the plastic. If the gap gets smaller, the plastic is worn.'),
      quickFig('insall-13-10', 'Same knee, 3 years apart, standing. The inner gap is smaller: the plastic has worn.', INSALL('13.10', '250')),
      table('What the bone shows', ['You see', 'It is', 'So'], [
        ['Even grey bone posterior to the anterior flange', 'Stress shielding', 'Bone rests there. Leave it'],
        ['Hole with a clear edge', 'Osteolysis from plastic dust', 'CT, then plan'],
        ['White line around a swollen joint', 'Metal dust. Metal rubs on metal', 'Revision soon'],
        ['Patella in pieces', 'Fracture', 'Can the patient lift the leg?'],
        ['Swelling in soft tissue, new bone on the surface', 'Infection possible', 'Aspirate']
      ], 'Insall & Scott ch. 13, pp. 246–253.'),
      fig('insall-13-11', 'White line posterior to the joint: metal dust in a cyst. Black arrow: hole in the tibia.', INSALL('13.11', '250')),
      fig('insall-13-9', 'A, the plastic button has come off. B, fracture of the patella.', INSALL('13.9', '249'))
    ], more: [
      fig('insall-13-13', 'A bone hole looks small on X-ray (A, B). CT and MRI show its true size (C to F).', INSALL('13.13', '252')),
      fig('insall-169-19', 'Loose femur. In the side view it has moved forward and bent.', INSALL('169.19', '1874')),
      facts(['X-ray for loosening: finds about 83% of loose trays and 77% of loose femurs.', 'So a normal film does not rule it out (23 operated knees, Marx).'])
    ] },
    { id: 'followup', title: 'Say it in one minute', refs: ['insall-6e-ch13'], blocks: [
      p('This is a full report. Learn it once and use it in every follow-up.'),
      how(
        ['Film', '“Standing AP, lateral and patella views, compared with the first film.”'],
        ['Axis', '“Hip to ankle line crosses the centre.”'],
        ['Femur', '“5 degrees valgus, no notch.”'],
        ['Tibia', '“Tray at 90 degrees, covers the bone, small posterior slope.”'],
        ['Patella', '“Central, no tilt, normal height.”'],
        ['Lines and bone', '“No line over 2 mm, no hole, plastic height unchanged.”'],
        ['Answer', '“Well fixed, well placed. See again as planned.”']
      ),
      remember(['F-A-F-T-P-L-B', 'Film, Axis, Femur, Tibia, Patella, Lines, Bone.']),
      warn('Pain with a normal X-ray is not the end of the search. Go to the painful knee page.'),
      link('/checklists/knee-followup', 'Follow-up checklist'),
      link('/topic/painful-arthroplasty-guide', 'Painful knee or hip replacement')
    ] }
  ]
});
