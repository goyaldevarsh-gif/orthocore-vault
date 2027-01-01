import { KOVAL_CH, MCRAE_FIG, RG10_CH } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, p, pack, quickFig, sequence, table, warn } from './kit';

const C = (fig: string, page: string) => MCRAE_FIG(17, 'Hip', fig, page);

export const traumaHipFracture = pack({
  id: 'trauma-hip-fracture-guide', title: 'Hip Fracture: Neck of Femur, Trochanteric, Subtrochanteric', place: 'traumaHip', updated: '2026-12-24',
  summary: 'Painful hip assessment, Shenton line, occult fracture, Garden and Pauwels, Evans, intracapsular choice (screws, hemiarthroplasty, total hip replacement), DHS versus nail, tip-apex distance',
  aliases: ['neck of femur', 'NOF', 'femoral neck fracture', 'intertrochanteric', 'subtrochanteric', 'Garden classification', 'Pauwels', 'Evans classification', 'dynamic hip screw', 'DHS', 'cephalomedullary nail', 'hemiarthroplasty', 'tip apex distance', 'cannulated screws', 'occult hip fracture', 'Shenton line', 'reverse oblique', 'basicervical', 'hip fracture elderly'],
  badges: ['Rockwood ch. 53', 'McRae ch. 17', 'Handbook ch. 29 to 31'],
  basis: 'McRae 4e ch. 17 (Hip) and Handbook of Fractures 6e ch. 29 to 31. Cross-checked against Rockwood and Green 10e ch. 53 and the Handbook of Fractures 6e (see the cross-check sections)',
  tagline: 'Displaced neck in the elderly: replace. Trochanteric: sliding screw or nail by stability. Operate within 24 to 48 hours.',
  stats: [
    ['24 to 48 h', 'Single definitive operation, after optimising the patient', 'op', 'McRae ch. 17, orthopaedic management.'],
    ['30%', 'Of elderly hip fracture patients die within a year; 25% of the rest do not return to independent living', 'warn', 'McRae ch. 17, hip fractures.'],
    ['Under 25 mm', 'Tip-apex distance (AP plus lateral) to prevent lag-screw cut-out', 'op', 'McRae ch. 17, dynamic hip screw.'],
    ['>10°', 'Posterior tilt on the lateral view: treat as displaced', 'warn', 'McRae ch. 17, Garden classification.']
  ],
  look: [
    ['Shortened, externally rotated leg, groin tenderness, pain on pin-rolling, cannot straight-leg raise.', 'McRae ch. 17, Fig. 17.8.'],
    ['Why did they fall? Look for infection, cardiac or neurological cause, and previous hip surgery.', 'McRae ch. 17, emergency department management.'],
    'Check Shenton line on the AP pelvis and displacement on the lateral view'
  ],
  act: [
    ['AP pelvis and lateral hip; if the AP is poor, repeat with the foot internally rotated (coned view). If nothing shows and the patient cannot walk: MRI or CT.', 'McRae ch. 17, radiology.'],
    ['No traction or splint is needed for most hip fractures.', 'McRae ch. 17, immobilisation.'],
    ['Plan one definitive operation within 24 to 48 hours.', 'McRae ch. 17, orthopaedic management.']
  ],
  flags: [
    ['Intracapsular displaced fractures threaten the head blood supply: avascular necrosis and non-union.', 'McRae ch. 17, anatomy and vascular supply.'],
    ['Metastases favour the lesser trochanter and subtrochanteric region; take AP and lateral femur if suspicious.', 'McRae ch. 17, radiology.']
  ],
  numbers: ['Garden 1 and 2 undisplaced; 3 and 4 displaced', 'Pauwels 3 is a shear fracture (about 70° in McRae, over 50° in the Handbook): use fixed-angle fixation', 'TAD under 25 mm'],
  key: [
    ['Intracapsular fractures disrupt retinacular vessels; extracapsular fractures rarely do.', 'McRae ch. 17, Fig. 17.4 and 17.5.'],
    ['Garden is unreliable between types: reduce it to undisplaced (1, 2) versus displaced (3, 4).', 'McRae ch. 17, Garden classification.'],
    ['Reverse oblique and subtrochanteric fractures need a nail; a sliding screw will collapse them.', 'McRae ch. 17, Evans classification.']
  ],
  glance: [
    cards('Regions', ['Intracapsular', 'Head blood supply at risk', 'Fix or replace', 'warn'], ['Intertrochanteric', 'Most common', 'DHS or nail', 'info'], ['Subtrochanteric', 'Within 5 cm of the lesser trochanter', 'Nail', 'info'], ['Basicervical', 'Extracapsular, base of neck', 'DHS with anti-rotation screw', 'info']),
    sequence('Hip fracture pathway', 'Analgesia, AP pelvis and lateral', 'Medical optimisation, find the cause of the fall', 'Classify: region, displacement, stability', 'Choose implant (decision table)', 'Surgery 24 to 48 hours, full weight-bearing'),
    dodont(['Check Shenton line', 'Repeat a poor AP with internal rotation', 'Look for the cause of the fall'], ['Fix a displaced neck in an elderly patient', 'Put a DHS in a reverse oblique fracture', 'Place a lag screw high or anterior in the head'])
  ],
  mistakes: [
    ['Fixing a displaced neck fracture in an elderly patient', 'Avascular necrosis, non-union and construct failure are much commoner.', 'Replace the joint (McRae ch. 17; Handbook ch. 29).'],
    ['Using a sliding hip screw for a reverse oblique fracture', 'The fracture line is unstable and keeps displacing.', 'Use a cephalomedullary nail (McRae ch. 17).'],
    ['Accepting a bad AP film', 'External rotation hides a fracture line.', 'Analgesia, internally rotate the foot and repeat (McRae ch. 17).']
  ],
  from: 'McRae 4e ch. 17; Handbook of Fractures 6e ch. 29 to 31.',
  refs: ['rg10-ch53', 'rg10-ch54', 'koval-hof6', 'mcrae4-c17'],
  verify: ['ATLS is not among our sources.', 'McRae ch. 17 and Handbook of Fractures 6e ch. 29 to 31 were used. Garden is also on /classifications. Surgical steps for hemiarthroplasty, DHS and nailing are not copied here; they will go on a technique page. Time to surgery and mortality figures are McRae wording.', 'Rockwood and Green 10e ch. 53 was read for the key facts in the Rockwood section; where it differs from McRae both numbers are shown. Not every sentence of the chapter was compared.'],
  parts: [
    { id: 'read', title: 'Assess and image', refs: ['mcrae4-c17'], blocks: [
      quickFig('tr-hp-exam', 'Clinical signs of a displaced hip fracture: short, externally rotated leg (a), groin tenderness (b), pain on pin-rolling (c).', C('17.8', '358')),
      fig('tr-hp-shenton', 'AP pelvis: Shenton arcs (A); lateral view: head aligned centrally on the neck (B).', C('17.2', '354')),
      fig('tr-hp-xr', 'A subtle valgus-impacted fracture on AP (A); the lateral view shows displacement better (B).', C('17.3', '355')),
      facts(
        ['Comfortable active hip movement usually excludes a hip or acetabular fracture.', 'McRae ch. 17, move.'],
        ['Pin-rolling and axial loading hurt in a hip fracture and much less in a ramus fracture.', 'McRae ch. 17, move.'],
        ['MRI and CT are highly sensitive for occult fracture; bone scan is unreliable in the first 3 days.', 'McRae ch. 17, occult hip fracture.'],
        ['An ambulant patient with normal films may go home with return advice; a non-ambulant one needs MRI or CT.', 'McRae ch. 17, occult hip fracture.']
      ),
      link('/topic/trauma-hip-dislocation-guide', 'Hip dislocation and femoral head fracture')
    ] },
    { id: 'classify', title: 'Classify', refs: ['mcrae4-c17', 'koval-hof6'], blocks: [
      fig('tr-hp-vasc', 'Blood supply of the femoral head: circumflex arteries (a, b), ring (c), retinacular vessels (d), ligamentum teres (e).', C('17.4', '355')),
      fig('tr-hp-regions', 'Regions of the proximal femur: intracapsular, basicervical, intertrochanteric, subtrochanteric (within 5 cm of the lesser trochanter).', C('17.5', '356')),
      fig('tr-hp-garden', 'Garden classification: 1 impacted, 2 complete undisplaced, 3 partly displaced, 4 fully displaced.', C('17.6', '356')),
      fig('tr-hp-pauwel', 'Pauwels classification: 30°, 50°, 70° from the horizontal.', C('17.7', '357')),
      fig('tr-hp-evans', 'Modified Evans classification of extracapsular fractures (1 to 5).', C('17.19', '368')),
      table('Classifications', ['System', 'Types', 'Use'], [
        ['Garden', '1 valgus impacted; 2 undisplaced; 3 partly displaced; 4 displaced', 'Group as undisplaced or displaced'],
        ['Pauwels', '1 under 30°; 2 about 50°; 3 about 70°', 'Type 3 shears: fixed-angle device (McRae); Handbook uses 30, 31 to 50, over 50'],
        ['Modified Evans', '1 basicervical; 2 simple intertrochanteric; 3 comminuted; 4 reverse oblique; 5 subtrochanteric', 'Guides DHS versus nail'],
        ['AO', 'A1 simple, A2 comminuted, A3 reverse oblique and subtrochanteric', 'Grouping']
      ], C('17.6, 17.7, 17.19', '356 to 368'))
    ] },
    { id: 'choose', title: 'Which one, and when', refs: ['mcrae4-c17', 'koval-hof6'], blocks: [
      fig('tr-hp-cann', 'Cannulated screws: low guide wire above the calcar, posterior wire, and an anterosuperior wire; start at the upper lesser trochanter.', C('17.9', '360')),
      fig('tr-hp-arthro', 'Arthroplasty for hip fracture: total hip replacement (A), unipolar (B) and bipolar (C) hemiarthroplasty.', C('17.10', '361')),
      ifthen('Intracapsular fractures', [['Undisplaced or valgus impacted', 'Fix in situ: cannulated screws or DHS (or arthroplasty by preference)', 'McRae ch. 17; Handbook: 3 screws, up to 40% displace if not fixed.'], ['Undisplaced but poor bone (rheumatoid, renal failure, osteomalacia) or painful hip arthritis', 'Arthroplasty, not screws', 'McRae ch. 17; Handbook ch. 29 (pathological, arthritis, Paget).'], ['Displaced, under 55, high energy', 'Urgent reduction and fixation: DHS plus anti-rotation screw for Pauwels 3', 'McRae ch. 17; Handbook ch. 29.'], ['Displaced, elderly, active and independent', 'Total hip replacement', 'McRae ch. 17; Handbook ch. 29.'], ['Displaced, elderly, low demand, dependent', 'Cemented hemiarthroplasty', 'McRae ch. 17; Handbook ch. 29.'], ['Severely ill, bedridden, demented', 'Consider non-operative care or replacement for pain', 'Handbook ch. 29.']]),
      ifthen('Extracapsular fractures', [['Simple intertrochanteric (Evans 2)', 'Dynamic hip screw', 'McRae ch. 17, Box 17.1.'], ['Basicervical (Evans 1)', 'DHS plus an anti-rotation screw or wire', 'McRae ch. 17.'], ['Comminuted intertrochanteric (Evans 3)', 'DHS, or nail to limit shortening', 'McRae ch. 17.'], ['Reverse oblique (Evans 4)', 'Cephalomedullary nail (Handbook: 95° fixed-angle device or nail)', 'McRae ch. 17; Handbook ch. 30.'], ['Subtrochanteric (Evans 5)', 'Cephalomedullary nail', 'McRae ch. 17.']]),
      table('DHS or nail', ['', 'Dynamic hip screw', 'Cephalomedullary nail'], [
        ['Lever arm', 'Long', 'Short: better for comminuted or subtrochanteric fractures'],
        ['Sliding of the lag screw', 'Larger: more neck shortening', 'Reduced'],
        ['Incision', 'Open, muscle-splitting', 'Can be percutaneous'],
        ['Downsides', 'Collapse in unstable patterns', 'More implant-related fracture at the nail tip (short nails), more expensive, technically harder'],
        ['Evidence', 'Lowest cost implant (Handbook)', 'Not shown to be better for stable intertrochanteric fractures']
      ], C('17.24', '369')),
      facts(
        ['A lag screw sits centrally near the apex of the head; keep tip-apex distance (Xap plus Xlat) under 25 mm. A slightly inferior and posterior tip is acceptable; superior or anterior is not.', 'McRae ch. 17, DHS.'],
        ['Cannulated screws: start at the upper lesser trochanter level; distal to it creates a stress riser.', 'McRae ch. 17; Handbook ch. 29.'],
        ['Cemented stems are preferred in hip fracture: survival is higher; uncemented stems carry a fracture risk in weak bone.', 'McRae ch. 17; Handbook ch. 29 (cemented: less thigh pain, hypotension risk with pressurisation).'],
        ['Full weight-bearing is allowed after DHS, nail, screws or hemiarthroplasty; toe-touch for 6 weeks after fixation of a displaced neck in the young.', 'McRae ch. 17.']
      )
    ] },
    { id: 'tech', title: 'Implants and set-up', refs: ['rg10-ch54', 'rg10-ch53', 'mcrae4-c17'], blocks: [
      p('Two implants cover almost all trochanteric fractures. The sliding hip screw (SHS, also called DHS) is a big screw into the head, sliding in a barrel on a side plate. The cephalomedullary nail (CMN) is a nail up the shaft with a screw or blade into the head. Both let the fracture collapse a little as the patient walks. The surgeon decides one thing above all: where the screw tip ends up in the head.'),
      table('Where the lag screw tip should be', ['View', 'Aim', 'Why'], [
        ['AP (front)', 'Low or in the centre of the head', 'High placement is linked to cut-out'],
        ['Lateral (side)', 'Centre', 'Front or back placement also cuts out'],
        ['Depth', 'About 5 mm from the joint line (5 to 7 mm)', 'Further away raises cut-out risk. The tip-apex distance is the sum of the tip to apex distances on both views: aim for under 25 mm (about twice the screw diameter).']
      ], 'Rockwood ch. 54; McRae ch. 17 (Baumgaertner tip-apex distance).'),
      how(
        ['Table and reduction', 'Supine on the fracture table, secure the patient before you apply traction. Reduce under image intensifier on AP and lateral: traction, then internal rotation until the patella points up. For a nail in an obese patient, adduct the leg so you can reach the trochanter.', 'Too much traction or rotation can give a bad (varus or valgus) reduction. Check on both views.'],
        ['Sliding hip screw: incision', '5 to 7 cm lateral cut starting just below the greater trochanter. Split the fascia lata, then lift vastus lateralis forward (or split it) to reach the femur.'],
        ['Sliding hip screw: guidewire', 'Use the angle guide with a 130 or 135 degree plate. Wire low or central on AP and central on lateral, ending about 5 mm from the joint line. A "marking" wire placed just above the final wire shows the line before you drill.', 'A smaller angle jams the screw. A bigger angle puts the screw high and raises cut-out risk.'],
        ['Sliding hip screw: screw and plate', 'Read the length from the wire. Insert the lag screw so the tip is 5 to 7 mm from the joint line. Do not let the head turn: put a finger on the anterior neck, tap the head first, or use an anti-rotation wire. Attach a four-hole plate (the usual size) and fix it with cortical screws.', 'The head can spin on the screw in a comminuted or basal fracture because nothing holds it.'],
        ['Nail: incision and entry', 'About 3 cm cut, about 5 cm above the trochanter. Split the muscle, put the pin in the tip of the trochanter, just lateral to the medial edge of the trochanter on the true AP and in the centre or just behind the centre of the neck on the lateral. Open the femur with the reamer, then insert the nail.'],
        ['Nail: lag screw', 'Wire low or central on AP and central on lateral, tip about 5 mm from the joint line, then the lag screw or blade. Compress the fracture after you take the traction off.'],
        ['Nail: length and locking', 'A short nail (about 200 mm) is the usual choice. Use a long nail if the fracture goes below the lesser trochanter. Lock distally in every unstable fracture and with every long nail. A short nail must always be locked.', 'Short nails: no difference in refracture (1.6% vs 0.95%) in one pooled review, and less blood loss and operating time (Rockwood ch. 54).'],
        ['Close', 'Let vastus fall back (or suture if split). Close the fascia lata, then skin. Pressure dressing. Move the patient to a pressure-relieving mattress.']
      ),
      warn('Lateral wall trap: if the lateral wall of the trochanter is broken, a sliding hip screw alone can slide too far and medialise the shaft. Add a trochanteric stabilising plate or use a nail (Rockwood ch. 54).'),
      fig('tr-hp-young', 'Surgery for a displaced intracapsular fracture in the young: reduction, joystick wires, DHS with anti-rotation screw.', C('17.18', '367')),
      fig('tr-hp-dhs', 'Dynamic hip screw on X-ray.', C('17.20', '368')),
      fig('tr-hp-dhsparts', 'DHS: lag screw and barrel plate components.', C('17.21', '369')),
      fig('tr-hp-tad', 'Tip-apex distance of Baumgaertner: Xap plus Xlat under 25 mm.', C('17.22', '369')),
      fig('tr-hp-cmn', 'Cephalomedullary nail.', C('17.23', '369')),
      fig('tr-hp-dhsnail', 'DHS (left) against nail (right): shorter lever arm (a) and sliding distance (b).', C('17.24', '369')),
      fig('tr-hp-setup', 'Set-up on a radiolucent traction table; uninjured limb out of the beam.', C('17.25', '370')),
      fig('tr-hp-fluoro', 'Image intensifier positioning: AP and true lateral.', C('17.26', '371')),
      facts(
        ['Extracapsular reduction: traction then internal rotation of the foot until the patella points up.', 'McRae ch. 17, DHS technique.'],
        ['For nailing, the "banana position" brings the trunk away from the hip to reach the entry point.', 'McRae ch. 17, set-up.']
      )
    ] },
    { id: 'rockwood', title: 'Cross-check: Rockwood and Green 10e', refs: ['rg10-ch53', 'rg10-ch54', 'koval-hof6'], blocks: [
      table('Rockwood and Green against this page', ['Point', 'Rockwood and Green 10e', 'This page (McRae)'], [
        ['Timing of surgery', 'Early surgery reduces complications, delirium above all. Very early surgery is as safe as surgery at 24 hours; delay is linked to worse outcomes and a longer stay; the Association of Anaesthetists advises that 36 hours or less is enough to correct medical problems. Trochanteric chapter: as soon as possible once optimised, preferably within 24 hours', '24 to 48 hours. Rockwood prefers within 24 hours and no later than 36 hours'],
        ['One-year mortality', '20% to 25% at 1 year (trochanteric chapter)', 'Page: of elderly hip fracture patients die within a year (figure on the page from McRae)'],
        ['Garden classification', 'Garden I impacted, II complete undisplaced, III partly displaced, IV fully displaced. Agreement is high for undisplaced (I, II) against displaced (III, IV) and low between the four types', 'Same: group as undisplaced or displaced'],
        ['Pauwels', 'Angle of the fracture line from the horizontal; vertical (Pauwels III) fractures are rare in the elderly and common in younger adults after high-energy trauma', 'Pauwels 3 over 70°: fixed-angle device. Same'],
        ['Fix or replace?', 'Options: reduction and fixation, cemented hemiarthroplasty, total hip replacement. FAITH (SHS against cannulated screws, 1,108 patients): same non-union, reoperation and infection; AVN 9% with SHS and 5% with screws. Fixation of displaced fractures in older adults has more reoperations than replacement', 'Elderly displaced: replace. Same'],
        ['After fixation of undisplaced neck', 'Union above 90% but non-union about 7% overall; a definite risk of late AVN', 'Not given'],
        ['Trochanteric: implant', 'Sliding hip screw is still standard for stable A1; cephalomedullary nail is the modern gold standard for unstable fractures (A2, A3). In reverse oblique A3 fractures a sliding hip screw gave medialisation over 50% in 7% against 1% with nails', 'Cephalomedullary nail (McRae). DHS plus anti-rotation screw for Pauwels 3. Rockwood: nail for A2 and A3'],
        ['Trochanteric classification', 'OTA/AO 31.A1, A2, A3 is the broad classification and acceptably reliable; detailed older systems (including Evans) were found unreliable', 'Modified Evans 1 to 5 and AO A1 to A3. Rockwood prefers the AO groups']
      ], RG10_CH(53, 'Femoral Neck Fractures (and ch. 54, Trochanteric Hip Fractures)', 'Xavier L. Griffin, Jennifer C. E. Lane, Iain Moppett, and Hannah Seymour')),
      warn('Not compared: Mortality and function figures after fixation against replacement come from single studies quoted in Rockwood and were not repeated on the page.')
    ] },
    { id: 'koval', title: 'Cross-check: Handbook of Fractures 6e', refs: ['koval-hof6', 'mcrae4-c17'], blocks: [
      table('Handbook of Fractures against McRae', ['Point', 'Handbook of Fractures', 'McRae'], [
        ['Classification use', 'Poor reliability: describe as nondisplaced or displaced', 'Same: undisplaced (Garden 1, 2) or displaced (3, 4)'],
        ['Pauwels', 'Under 30°, 31 to 50°, over 50°', 'Types 1 to 3 at about 30°, 50°, 70°'],
        ['Nondisplaced neck', 'In situ 2 to 3 cancellous screws; up to 40% displace if unfixed; 5% to 15% osteonecrosis', 'Cannulated screws or DHS, or arthroplasty'],
        ['Displaced, young', 'Urgent closed or open reduction and fixation; fixed angle may help', 'Urgent reduction and fixation; DHS with anti-rotation screw for Pauwels 3'],
        ['Displaced, elderly', 'High demand: nearly all total hip replacement; ORIF has about 40% reoperation; low demand: cemented unipolar hemiarthroplasty', 'High demand total hip replacement; low demand hemiarthroplasty'],
        ['Bipolar head', 'No proven benefit over unipolar; unipolar cheaper', 'Bipolar theoretically reduces acetabular wear, not proven'],
        ['Complications of ORIF', 'Non-union up to 5% (undisplaced) and 25% (displaced); osteonecrosis up to 10% and 30%', 'AVN and non-union higher in displaced fractures'],
        ['Reverse oblique', 'Treat as subtrochanteric: 95° fixed-angle device or nail', 'Cephalomedullary nail']
      ], KOVAL_CH(29, 'Femoral Neck Fractures'))
    ] }
  ]
});

export const traumaHipDislocation = pack({
  id: 'trauma-hip-dislocation-guide', title: 'Hip Dislocation, Femoral Head and Periprosthetic Fractures', place: 'traumaHip', updated: '2026-12-24',
  summary: 'Posterior and anterior hip dislocation, closed reduction, dislocated hip replacement, Pipkin femoral head fractures, Vancouver periprosthetic hip fractures',
  aliases: ['hip dislocation', 'posterior dislocation hip', 'dashboard injury', 'hip reduction', 'Allis', 'Pipkin', 'femoral head fracture', 'dislocated hip replacement', 'dislocated THR', 'Vancouver classification', 'periprosthetic fracture hip', 'sciatic nerve palsy'],
  badges: ['Rockwood ch. 52', 'McRae ch. 17', 'Handbook ch. 27 and 28'],
  basis: 'McRae 4e ch. 17 (Hip: dislocation, Pipkin, periprosthetic) and Handbook of Fractures 6e ch. 27 and 28. Cross-checked against Rockwood and Green 10e ch. 52 and the Handbook of Fractures 6e (see the cross-check sections)',
  tagline: 'Reduce a native hip as soon as it is recognised, with full relaxation. Then CT, check the nerve, and look for a head fracture.',
  stats: [
    ['6 hours', 'Reduction within 6 hours lowers avascular necrosis', 'warn', 'McRae ch. 17, complications.'],
    ['10%', 'Sciatic nerve palsy after a native hip dislocation (Handbook: 10% to 20%)', 'warn', 'McRae ch. 17, complications; Handbook ch. 27.'],
    ['Up to 10%', 'Avascular necrosis after native dislocation (Handbook: 2% to 17%)', 'info', 'McRae ch. 17, complications; Handbook ch. 27.'],
    ['6 weeks', 'Flexion limited to 90° in neutral rotation after native dislocation', 'op', 'McRae ch. 17, outpatient management.']
  ],
  look: [
    ['Native hip: high-energy injury; shortened, flexed, internally rotated limb in the common posterior type.', 'McRae ch. 17, Fig. 17.35.'],
    ['Dashboard injury: look for patella, femoral shaft, hip and posterior wall injury, and the sciatic nerve.', 'McRae ch. 17, Fig. 17.33.'],
    'Hip replacement: low energy, flexion and internal rotation (shoes, low seat)'
  ],
  act: [
    ['AP pelvis diagnoses; look for associated acetabular, head or neck fractures.', 'McRae ch. 17, radiological features.'],
    ['Reduce native hip on recognition under full muscle relaxation; check stability after.', 'McRae ch. 17, closed reduction.'],
    ['CT after reduction for the head, socket and loose bodies; knee extension splint until awake.', 'McRae ch. 17.']
  ],
  flags: [
    ['Femoral neck or shaft fracture, large posterior wall fragment, loose body or incongruent reduction: open reduction.', 'McRae ch. 17, open reduction.'],
    ['Do not dislocate the hip again while testing stability; it scuffs the cartilage.', 'McRae ch. 17, closed reduction.']
  ],
  numbers: ['Pipkin 1 below the fovea, 2 above, 3 with neck fracture, 4 with acetabular fracture', 'Vancouver A trochanter, B around stem, C below stem', 'Native dislocation 10% sciatic palsy'],
  key: [
    ['Posterior is the common direction; the femoral head looks small and the lesser trochanter small on the AP pelvis.', 'McRae ch. 17, Fig. 17.36.'],
    ['A "clunk" after reducing a hip replacement may only be the head touching the cup rim: check limb length and position.', 'McRae ch. 17, dislocated THR.'],
    ['Periprosthetic fractures: classify first by position and implant stability.', 'McRae ch. 17, Vancouver classification.']
  ],
  glance: [
    cards('Pipkin', ['Type 1', 'Head fracture below the fovea', 'Non-weight-bearing part', 'info'], ['Type 2', 'Above the fovea', 'Weight-bearing: fix', 'warn'], ['Type 3', 'With neck fracture', 'Poor outlook', 'warn'], ['Type 4', 'With acetabular fracture', 'Treat both', 'info']),
    sequence('Dislocated native hip', 'Resuscitate, full survey', 'AP pelvis', 'Reduce under relaxation', 'Stability and nerve check, repeat X-ray', 'CT, refer to orthopaedics'),
    dodont(['Reduce early with full relaxation', 'CT after reduction', 'Record sciatic nerve before and after'], ['Leave a native hip out overnight', 'Re-dislocate to test stability', 'Treat a clunk as proof of reduction in a replacement'])
  ],
  mistakes: [
    ['Delay to reduction', 'Avascular necrosis is lower if reduced within 6 hours.', 'Reduce on recognition (McRae ch. 17).'],
    ['No CT after reduction', 'Loose bodies and head fractures are missed.', 'CT every reduced native hip (McRae ch. 17).'],
    ['Nailing a Vancouver C fracture', 'The stem is in the canal; two implants close together create a stress riser.', 'Plate it with overlap of the stem (McRae ch. 17).']
  ],
  from: 'McRae 4e ch. 17; Handbook of Fractures 6e ch. 27 and 28.',
  refs: ['rg10-ch52', 'koval-hof6', 'mcrae4-c17'],
  verify: ['ATLS is not among our sources.', 'McRae ch. 17 and Handbook of Fractures 6e ch. 27 and 28 were used. Sedation drugs and doses are not given in either source and are not included. Anterior dislocation reduction is described only briefly in McRae.', 'Rockwood and Green 10e ch. 52 was read for the key facts in the Rockwood section; where it differs from McRae both numbers are shown. Not every sentence of the chapter was compared.'],
  parts: [
    { id: 'native', title: 'Native hip dislocation', refs: ['mcrae4-c17', 'koval-hof6'], blocks: [
      fig('tr-hp-dash', 'Dashboard injury: knee strike can break the patella (a), femur (b), hip (c), posterior wall (d) and injure the sciatic nerve (e).', C('17.33', '378')),
      quickFig('tr-hp-postapp', 'Posterior dislocation: shortened, internally rotated leg; less evident if the femur is broken (a).', C('17.35', '378')),
      fig('tr-hp-dislxr', 'AP pelvis of a posterior dislocation.', C('17.36', '379')),
      fig('tr-hp-reduce', 'Closed reduction of a posterior dislocation: flex to 90° and lift (1), or use the floor and knees for leverage (2).', C('17.37', '379')),
      facts(
        ['Up to 50% have a fracture elsewhere; most are men aged 16 to 40 in road crashes.', 'Handbook ch. 27, epidemiology.'],
        ['Anterior dislocations are 10% to 15%; reduce with flexion and correcting abduction and external rotation, which can convert to posterior.', 'McRae ch. 17; Handbook ch. 27.'],
        ['After reduction, bring the hip slowly back toward 90° and press down on the knee to test stability; instability suggests posterior wall fixation.', 'McRae ch. 17, closed reduction.'],
        ['A small fragment in the cotyloid fossa with soft tissue attachment may be left; loose fragments need exploration.', 'McRae ch. 17, radiological features.'],
        ['Full weight-bearing but active flexion to 90° in neutral rotation for 6 weeks; protected weight-bearing 6 weeks if a posterior wall was fixed.', 'McRae ch. 17, outpatient management.']
      ),
      ifthen('Which one, and when', [['Congruent after closed reduction, stable', 'Closed management, restricted flexion for 6 weeks', 'McRae ch. 17.'], ['Cannot reduce, incongruent, loose body, or associated head, neck or posterior wall fracture', 'Open reduction (Kocher-Langenbeck exposes the head, wall and sciatic nerve)', 'McRae ch. 17.'], ['Femoral neck or shaft fracture also present', 'Fix the femoral fracture first, then reduce the head', 'McRae ch. 17.'], ['New sciatic palsy after reduction', 'Urgent exploration (Handbook: surgical urgency)', 'Handbook ch. 26.']]),
      link('/topic/trauma-acetabulum-guide', 'Acetabular fractures (posterior wall)')
    ] },
    { id: 'pipkin', title: 'Femoral head fractures (Pipkin)', refs: ['mcrae4-c17', 'koval-hof6'], blocks: [
      fig('tr-hp-pipkin', 'Pipkin classification of femoral head fractures (1 to 4).', C('17.38', '381')),
      facts(
        ['Small or comminuted fragments are excised; large suprafoveal fragments are reduced and fixed.', 'McRae ch. 17, orthopaedic management.'],
        ['Approach: Smith-Peterson, trochanteric osteotomy or surgical dislocation; fix with 2-mm titanium or headless screws.', 'McRae ch. 17.'],
        ['Pipkin 1 and 2 have the prognosis of a simple dislocation; type 3 has about 50% osteonecrosis; type 4 follows the acetabular fracture.', 'Handbook ch. 28.'],
        ['Type 2 can only be treated non-operatively if CT and repeat films show an anatomic reduction.', 'Handbook ch. 28.']
      ),
      ifthen('Which one, and when', [['Pipkin 1, anatomic or small fragment', 'Non-operative if reduction is congruent; excise small fragments that do not lose stability', 'Handbook ch. 28.'], ['Pipkin 2', 'Open reduction and internal fixation, anterior approach', 'Handbook ch. 28; McRae ch. 17.'], ['Pipkin 3', 'Treat the neck fracture and head together; poor prognosis', 'Handbook ch. 28.'], ['Pipkin 4', 'Treat in tandem with the acetabular fracture', 'Handbook ch. 28.']])
    ] },
    { id: 'thr', title: 'Dislocated hip replacement', refs: ['mcrae4-c17'], blocks: [
      fig('tr-hp-thrdis', 'Dislocated total hip replacement.', C('17.34', '378')),
      facts(
        ['Reduce under procedural sedation; complete relaxation is not normally needed.', 'McRae ch. 17, dislocated THR.'],
        ['Perseverance usually works; if not, general anaesthesia with relaxation; rarely open reduction, where malposition can be revised.', 'McRae ch. 17, dislocated THR.'],
        ['Knee extension splint while recovering from sedation; check the components are seated on repeat X-ray.', 'McRae ch. 17.'],
        ['Teach at-risk positions (flexion, internal rotation); recurrent instability: consider revision.', 'McRae ch. 17, outpatient management.']
      )
    ] },
    { id: 'peri', title: 'Periprosthetic fractures (Vancouver)', refs: ['mcrae4-c17'], blocks: [
      fig('tr-hp-vancouver', 'Vancouver classification: A (trochanters), B1, B2, B3 (around the stem), C (below the stem).', C('17.39', '382')),
      table('Vancouver management', ['Type', 'Implant and bone', 'Treatment'], [
        ['A', 'Stable', 'Conservative'],
        ['B1', 'Stable, well fixed', 'Open reduction and internal fixation; be cautious of transverse fractures at the tip; consider revision, double plates or allograft'],
        ['B2', 'Loose, good bone', 'Revision, usually a long stem; a loose polished tapered cemented stem may be reconstructed'],
        ['B3', 'Loose, poor bone', 'Long-stem revision with graft, or proximal femoral endoprosthesis'],
        ['C', 'Shaft fracture below a stable stem', 'Plate overlapping the stem; avoid a nail ("kissing implants")']
      ], C('Table 17.1', '383')),
      facts(
        ['History of thigh pain before the fall suggests a loose stem.', 'McRae ch. 17, clinical features.'],
        ['Fixation: cerclage wires then a lateral plate; screws through the cement mantle give better grip; if cement or bone is deficient, revision is more appropriate.', 'McRae ch. 17, surgical technique.'],
        ['Aim for one operation that allows full weight-bearing without delay.', 'McRae ch. 17.']
      )
    ] },
    { id: 'rg-steps', title: 'The operation, step by step (Rockwood)', refs: ['rg10-ch52'], blocks: [
      p('Arthroscopic Debridement of the Dislocated Hip. Key surgical steps from Rockwood and Green 10e, ch. 52.'),
      how([ 'Distract the hip approximately 10 mm to allow access to the hip' ],[ 'Establish anterolateral and midanterior portals' ],[ 'Assess the central and peripheral compartments of the hip' ],[ 'Identify loose fragments' ],[ 'Evacuate loose fragments through the anterolateral portal or posterolateral portal' ],[ 'Debride and/or repair labral injuries' ],[ 'Debride and/or repair chondral injuries' ]),
      p('Direct Anterior (Smith-Petersen or Heuter Interval) Approach to the Hip. Key surgical steps from Rockwood and Green 10e, ch. 52.'),
      how([ 'Determine if traction on a fracture table is needed or adequate assistance is available to perform on radiolucent table' ],[ 'Incise the skin down to fascia and of tensor fascia lata (TFL) and iliotibial band (ITB)' ],[ 'Identify the perforating vessels and incise fascia laterally on the TFL to avoid getting into intramuscular septum to protect the lateral femoral cutaneous nerve (LFCN)' ],[ 'Retract TFL laterally and sartorius with intramuscular septum medially' ],[ 'Identify the lateral circumflex vessels and coagulate or ligate them' ],[ 'If more anterior and medial exposure is needed, tag and release both the heads of the rectus off the ileum' ],[ 'If required, release sartorius from ilium or perform an osteotomy of ASIS' ],[ 'Incise the capsule in a T- or H-shaped manner, and include any capsular disruption into the capsulotomy to free up the femoral head, use of a no. 12 blade scalpel can help protect the labrum (Fig. 52-35)' ],[ 'Use of a bone hook around the femoral neck can assist in reduction' ],[ 'A T-handle on a Schanz pin placed into the femoral neck from vastus ridge can also be used to control the proximal femur' ],[ 'External rotation, abduction, and some flexion facilitate access to the inferior medial portion of the femoral head (typical location of Pipkin fragment)' ],[ 'If associated femoral neck fracture, then a separate lateral incision may be required to place implants such as screws or plate' ],[ 'Alternatively, use of a Watson-Jones approach will allow for reduction of the neck and placement of fixation through a single incision' ],[ 'Reduction of head fragments or femoral neck can be done, digitally, with clamps, K-wires, or the use of pins as joysticks' ],[ 'Headless screws are used to secure the Pipkin fragment' ],[ 'Fluoroscopy is used to check congruency and stability of the joint' ],[ 'The capsule is closed, and the rectus is repaired to the ASIS through drill holes or with suture anchors' ],[ 'Drains are optional. If placing a drain, it should be on top of capsule and exit distal and lateral to the TFL' ]),
      p('Open Reduction, Debridement, and Fixation of the Hip Through a Posterior (Kocher–Langenbeck) Approach. Key surgical steps from Rockwood and Green 10e, ch. 52.'),
      how([ 'Expose iliotibial band and split distally' ],[ 'Split the gluteus maximus proximally (feel for femoral head)' ],[ 'Keep knee flexed to relieve pressure on sciatic nerve' ],[ 'Identify sciatic nerve distally' ],[ 'May need to release the insertion of gluteus maximus' ],[ 'Follow piriformis tendon to sciatic notch' ],[ 'Identify and remove the obstructing anatomy' ],[ 'Piriformis tendon, obturator internis' ],[ 'Gluteus maximus muscle' ],[ 'Ligamentum teres' ],[ 'Labrum' ],[ 'Capsular attachments' ],[ 'Bony fragments' ]),
      p('Surgical Dislocation of the Hip. Key surgical steps from Rockwood and Green 10e, ch. 52.'),
      how([ 'Expose iliotibial band and split proximally between the TFL and gluteus maximus.' ],[ 'Use the perforating vessels to identify this plane.' ],[ 'Go as proximally as possible to create a large flap of gluteus maximus.' ],[ 'Go distally past the femoral insertion of the gluteus maximus tendon.' ],[ 'If the hip is still dislocated, feel for the femoral head under maximus superiorly and posteriorly.' ],[ 'If the hip is reduced by slightly abducting, internally rotating and extending the hip provides adequate exposure of the posterior portion of the trochanter.' ],[ 'Keep knee flexed to relieve pressure on sciatic nerve.' ],[ 'Mark out plan for osteotomy to go through the tip of the trochanter and distally exit below the vastus ridge to create a trigastric osteotomy.' ],[ 'The hip should be in extension and internal rotation when performing osteotomy.' ],[ 'If a straight osteotomy is performed, try cracking the anterior portion to leave an anterior ridge of bone for the fragment to interdigitate when repaired.' ],[ 'Elevate the gluteus minimus and medius proximally off the capsule with the leg in abduction, can use large rectangular bump to help support leg.' ],[ 'Anteriorly elevate the vastus off the femur and the anteroinferior minimus off the capsule as the abducted hip is flexed and externally rotated.' ],[ 'Perform Z-shaped capsulotomy. If hip is buttonholed through the capsule, incorporate the capsular defect into the capsulotomy.' ],[ 'Usually the hip cannot be freed up or moved until the capsule is released. In the irreducible hips, the capsule entraps the femoral head and neck and care should be taken when releasing the capsule.' ],[ 'Once the capsulotomy is performed, the hip is dislocated. The leg is flexed and externally rotated. The leg in placed in a sterile bag anteriorly.' ],[ 'Femoral head is exposed and the acetabulum is debrided. If an anterior labral repair is required, this can be performed at this time.' ],[ 'Femoral head fractures are reduced and K-wires and clamps are used to hold fragments in place.' ],[ 'The fovea can be used to place antegrade K-wires or the tine of bone forceps when provisionally fixing fragments.' ],[ 'Usually, inferior Pipkin fragments have the ligament of Weitbrecht still attached and every attempt should be made to keep this intact to maintain a blood supply to this fragment. This comes from a branch of the MFCA.' ],[ 'Once the femoral head is repaired and/or acetabulum is debrided, then the hip is reduced. The superior and posterior labrum can be rechecked at this time and repaired along with any posterior wall fragments.' ],[ 'Small posterior wall fragments can be fixed with small antiglide plates or debrided.' ],[ 'A loose capsular repair is performed to prevent increased intracapsular pressure from hematoma that could occlude the femoral head blood supply.' ],[ 'The trochanteric fragment is placed back into the osteotomy bed and fixed with either 3.5- or 4.5-mm lag screws. These should aim toward the lesser trochanter.' ],[ 'Fixation of trochanteric fragment requires a 6-week course of foot flat partial weight bearing to protect the repair.' ])
    ] },
    { id: 'rockwood', title: 'Cross-check: Rockwood and Green 10e', refs: ['rg10-ch52', 'koval-hof6'], blocks: [
      table('Rockwood and Green against this page', ['Point', 'Rockwood and Green 10e', 'This page (McRae)'], [
        ['Reduction time and AVN', 'Reduced within 6 hours: AVN 0% to 10%; reduction after 12 hours multiplies the risk of AVN 5.6 times; treat as an emergency', 'Reduction within 6 hours lowers AVN. Same; 12 hours is the second cut-off'],
        ['Long-term outcome', 'Even without AVN or loose bodies, long-term results are not predictably good; unsatisfactory results as high as 50%, mainly arthritis. In one 6-month to 19-year series 40% developed arthritis', 'AVN 2% to 17% and about 25% arthritis within 8 years (Handbook). Same direction; Rockwood says the arthritis figure can reach 50%'],
        ['After reduction', 'Toe-touch or foot-flat partial weight bearing puts the least force through the hip; a fixed trochanteric fragment needs 6 weeks foot-flat', 'Flexion limited to 90°, weight-bearing as comfortable for a simple dislocation (McRae). Rockwood is stricter'],
        ['Pipkin', 'Type I below the fovea: does not affect the weight-bearing surface and can be treated non-operatively if reduced; type II above the fovea needs reduction and fixation; type IV is transchondral', 'Pipkin 1 to 4 as the page. Same, with the anatomic reduction rule'],
        ['Sciatic nerve', 'The nerve is single in 84% to 85% of people; posterior dislocations can injure it', '10% to 20% (Handbook). Not compared'],
        ['Sedation', 'Conscious sedation was less effective if the hip was dislocated over 6 hours (58% needed general anaesthesia)', 'Not on this page']
      ], RG10_CH(52, 'Hip Dislocations and Femoral Head Fractures', 'Michael S. Kain and Paul Tornetta III')),
      warn('Not compared: Sciatic nerve injury percentage and heterotopic ossification percentages are not given here; check chapter 52 text before quoting.')
    ] },
    { id: 'koval', title: 'Cross-check: Handbook of Fractures 6e', refs: ['koval-hof6', 'mcrae4-c17'], blocks: [
      table('Handbook of Fractures against McRae', ['Point', 'Handbook of Fractures', 'McRae'], [
        ['Sciatic nerve palsy', '10% to 20% of posterior dislocations', 'About 10% of native dislocations; one third recover fully, one third partly, one third not'],
        ['Avascular necrosis', '2% to 17%', 'Up to 10%; reduction within 6 hours lowers it'],
        ['Osteoarthritis', '16% after dislocation', 'About 25% within 8 years'],
        ['Pipkin prognosis', 'Types 1 and 2 as simple dislocation (1% to 10% osteonecrosis if reduced under 6 hours); type 3 about 50%', 'Not quantified']
      ], KOVAL_CH(27, 'Hip Dislocations'))
    ] }
  ]
});
