import { AANA_KNEE_FIG, RANDELLI_FIG } from '../courtesy';
import { cards, dodont, facts, fig, how, p, pack, pearl, quickFig, sequence, table } from './kit';

const A4 = (f: string, pg: string) => AANA_KNEE_FIG(4, 'Gilmer BB, Lubowitz JH', f, pg);
const R31 = (f: string, pg: string) => RANDELLI_FIG(31, 'Randelli P, Cucchi D, Randelli F, Fossati C, Cabitza P', f, pg);

/* ------------------------------------------------------------------ K45 */
export const scopyKneeFracture = pack({
  id: 'scopy-knee-fracture-guide', title: 'Arthroscopy for Fractures Around the Knee', place: 'scopyKneeFracture', updated: '2026-12-24',
  summary: 'Tibial plateau fractures (arthroscopically reduced and fixed) and tibial eminence avulsions (the ACL fragment): who is suited, the steps, fixation choices, rehab and the fluid danger. AANA first, ESSKA Basic to Advanced beside it',
  aliases: ['ARIF', 'arthroscopic reduction internal fixation', 'tibial plateau fracture arthroscopy', 'Schatzker', 'tibial eminence fracture', 'tibial spine avulsion', 'ACL avulsion', 'Meyers and McKeever', 'arthroscopically assisted fixation', 'depressed plateau', 'bone tamp', 'compartment syndrome fluid'],
  badges: ['AANA Knee ch. 4', 'Randelli, Basic to Advanced ch. 31'],
  basis: 'AANA Knee ch. 4 (Gilmer, Lubowitz) · Randelli et al (eds), Arthroscopy: Basic to Advanced (ESSKA, 2016) ch. 31',
  tagline: 'The scope shows the joint surface and the soft-tissue injuries while you reduce and fix the fracture. Reduce the split first, lift the depressed bone, then compress. Keep the fluid out of the calf.',
  stats: [
    ['> 4 mm', 'Articular depression or step that calls for fixation', 'op', 'AANA Knee ch. 4, indications.'],
    ['42–45%', 'of plateau fractures have a lateral meniscus injury', 'warn', 'AANA Knee ch. 4. One series: 91%. Randelli ch. 31 quotes 2–47% across studies.'],
    ['> 90%', 'Good or excellent results after arthroscopic fixation', 'ok', 'AANA ch. 4 (short-term series). Randelli ch. 31: 90.5% in a review of 609 patients.']
  ],
  look: [
    ['Plateau: CT for the pattern and the depression; MRI for meniscus and ligaments.', 'AANA Knee ch. 4. Randelli ch. 31: CT is routine.'],
    ['Eminence: X-rays; CT or MRI if the size or type is unclear.', 'AANA Knee ch. 4.']
  ],
  act: [
    ['Plateau: arthroscopy suits Schatzker III and some I, II and IV. Types V and VI: arthroscopically assisted open fixation.', 'AANA Knee ch. 4. Randelli ch. 31: V and VI may not suit arthroscopy.'],
    ['Reduce the major split first, lift the depressed bone, then compress.', 'AANA Knee ch. 4, pearl 3.'],
    ['Eminence: displaced types (most III, and II with a trapped anterior horn) go to arthroscopic fixation.', 'AANA Knee ch. 4. Randelli ch. 31: arthroscopy is the standard.']
  ],
  flags: [
    ['Fluid in the calf can cause a compartment syndrome. Feel the calf throughout, use dry arthroscopy, avoid high pump pressure.', 'AANA Knee ch. 4; Randelli ch. 31. AANA: eminence fractures are not immune.'],
    ['Check pulses and compartments first. An ankle-brachial index under 0.9 needs a vascular opinion.', 'AANA Knee ch. 4.'],
    ['An eminence bed full of clot, callus or trapped meniscus will not reduce.', 'AANA Knee ch. 4, pearl 4.']
  ],
  numbers: ['The lateral plateau sits 2–3 mm higher than the medial, so lift to that level, not to the medial side (AANA ch. 4).', 'Tibial slope averages 9°, which matters for the X-ray view (AANA ch. 4).', 'Plateau weight-bearing delayed 12 weeks (AANA) or 6–12 weeks (Randelli).'],
  key: [
    ['Arthroscopy shows the surface and the associated injuries, with less exposure.', 'AANA Knee ch. 4; Randelli ch. 31.'],
    ['The books differ on how to fix the eminence: sutures (AANA) or a screw (one of several options in Randelli).', 'Both are shown in the table.'],
    ['Most results are from case series.', 'Randelli ch. 31 and AANA ch. 4.']
  ],
  glance: [
    cards('Which fracture', ['Layers', 'Plateau', 'Schatzker III best; V and VI assisted open', 'op'], ['Link', 'Tibial eminence', 'The ACL attachment fragment', 'info'], ['AlertTriangle', 'Danger', 'Fluid in the calf', 'danger']),
    sequence('Plateau fixation', 'Dissect first if plating, so fluid drains', 'Lavage and look', 'Reduce the big split', 'Lift the depressed bone', 'Fix with screws or plate', 'Treat the meniscus and ligaments'),
    dodont(['Feel the calf often', 'Clear the eminence bed', 'Dry arthroscopy if you can'], ['Compress before you lift', 'Run high pump pressure', 'Leave the meniscus in the fracture'])
  ],
  mistakes: [
    ['Letting fluid run into the leg', 'Fluid leaks through the fracture and can cause a compartment syndrome.', 'Dry arthroscopy where possible, low pressure, and feel the calf throughout.'],
    ['Compressing before elevating', 'Screws then lock a depressed fragment in a bad position.', 'Reduce the big split, raise the depressed bone, and only then compress.'],
    ['Trying to reduce an eminence fragment over clot or trapped meniscus', 'The fragment cannot seat and the ACL stays slack.', 'Clear the bed of callus, clot and entrapped meniscus before reducing.']
  ],
  from: 'Gilmer BB, Lubowitz JH. Arthroscopic management of tibial plateau fractures. AANA Knee, ch. 4. Randelli P et al. Arthroscopic fixation of fractures around the knee. In: Randelli P et al, eds. Arthroscopy: Basic to Advanced. ESSKA, Springer; 2016: chapter 31.',
  refs: ['aana-knee-ch4', 'randelli-2016-ch31'],
  verify: [
    'AANA Knee ch. 4 is the first source. Randelli ch. 31 is shown beside it. Where they differ, both are listed in the table.',
    'Weight-bearing after plateau fixation: AANA says delayed generally for 12 weeks or until the X-ray shows healing, then built up over 4 weeks. Randelli says restricted for 6–12 weeks, by pattern and bone quality. Motion: AANA 0–90° at 2 weeks; Randelli 0–90° in week 1; both full at 6 weeks.',
    'Eminence fixation: AANA prefers sutures over the tibial tubercle and lists the risks of screws (comminution, posterior neurovascular injury, removal). Randelli lists screw, suture, anchor, wire and other options and notes that studies disagree. We show both and do not choose.',
    'Randelli ch. 31 quotes systematic reviews (353 and 609 patients) without our having opened them. The AANA “over 90%” is from short-term series cited in the chapter.',
    'Fracture classification and open fixation belong to the trauma section. This page is about the arthroscopic part only.',
    'No brand names are used. Both books name instruments and implants; we describe them by type.'
  ],
  parts: [
    { id: 'what', title: 'Which fracture, which operation', blocks: [
      quickFig('scopy-aana-k4_5', 'A Schatzker type III (lateral central depression) fracture seen from the anterolateral portal of a left knee: (a) before reduction; (b) after a tamp has raised the depressed surface.', A4('4-5', '58')),
      table('Who is suited, in the two books', ['', 'AANA ch. 4', 'Randelli ch. 31'], [
        ['Plateau', 'Depression or step over 4 mm. Schatzker III, and selected I, II and IV. V and VI: arthroscopically assisted open fixation.', 'No surgery for undisplaced stable fractures. Arthroscopy for I–IV. V and VI may not suit; open fixation, with arthroscopy to check the reduction.'],
        ['Eminence, type I', 'Only with a meniscal tear or other problem that needs the scope.', 'Cast or brace in extension; check X-rays every 2 weeks for displacement.'],
        ['Eminence, type II', 'Usually arthroscopic fixation, because the anterior horn of the medial meniscus is often trapped.', 'Controversial. Try closed reduction in extension after aspiration. If the front stays displaced, arthroscopic fixation.'],
        ['Eminence, type III', 'Most displaced ones. Some IIIB may reduce closed.', 'Closed reduction often fails. Arthroscopic fixation is the gold standard; open fixation never, unless other lesions need it.'],
        ['Timing (eminence)', 'Not covered', 'Acute definitive treatment gave an earlier return to activity.']
      ], 'Source: AANA Knee ch. 4; Randelli ch. 31.'),
      fig('scopy-aana-k4_1', 'The Schatzker classification, types I to VI.', A4('4-1', '54')),
      fig('scopy-aana-k4_2', 'The Meyers and McKeever classification of tibial eminence avulsion of the ACL.', A4('4-2', '55')),
      facts(
        ['The lateral plateau is convex and 2–3 mm higher than the medial one. Raising a depressed lateral fragment only to the medial level will not restore the surface.', 'AANA Knee ch. 4.'],
        ['Widening of the plateau is common. Not closing the width gives abnormal contact with the femoral condyles.', 'AANA Knee ch. 4.'],
        ['Not fully reducing an eminence fragment changes the ACL length and tension, and leaves the knee unstable.', 'AANA Knee ch. 4.']
      )
    ] },
    { id: 'plateau', title: 'Plateau: the steps', blocks: [
      how(
        ['Set up.', 'Supine, circumferential leg holder and tourniquet, knee at 90° over the table end. The C-arm can be inverted so its flat plate is the table under the proximal tibia. If open plating is planned, dissect first so fluid drains out through the wound.', 'AANA Knee ch. 4.'],
        ['Look.', 'Wash out the haemarthrosis, assess the fracture, then do a full survey for meniscus and ligament injury. An accessory lateral portal at joint-line level helps to retract the meniscus and see the front of the plateau.', 'AANA ch. 4; Randelli ch. 31.'],
        ['Type I (split).', 'Reduce, hold with wires about 1 cm below the surface, then percutaneous cannulated lag screws with washers.', 'AANA ch. 4; Randelli ch. 31.'],
        ['Types II to IV (depression).', 'Aim a guide pin at the middle of the depressed fragment. A coring reamer opens a small cortical window. Raise the surface with a cannulated tamp under the scope. The bone from the window serves as graft. Randelli: raise a little high, then flex the knee so the femoral condyle moulds the surface.', 'AANA ch. 4; Randelli ch. 31.'],
        ['Fix.', 'AANA: a large cannulated bioabsorbable interference screw through the window holds the raised surface (type III). Randelli: two or three large cannulated screws with washers under the surface. A buttress screw or plate for splits and comminution.', 'AANA ch. 4; Randelli ch. 31.'],
        ['Types V and VI.', 'Reduce the big splits first, optimise the surface, hold with smooth wires, then apply the plate to compress and close the widening.', 'AANA ch. 4.']
      ),
      fig('scopy-rand31_7', 'Aiming guide: the pin is placed in the middle of the depressed fragment (outside view and arthroscopic view).', R31('31.7', '411')),
      fig('scopy-rand31_9', 'Fixing a Schatzker III fracture: a Kirschner wire holds the raised fragment for the moment (top left), then two cannulated screws with washers go directly under the subchondral plate (bottom left, and the healed result on the right). The washers spread the load so the screws do not pull through thin bone (our reasoning).', R31('31.9', '412')),
      table('Fixation and graft: the two books', ['', 'AANA ch. 4', 'Randelli ch. 31'], [
        ['Screws', 'Bioabsorbable interference screw through the window', 'Large cannulated screws with washers; replace a first screw that is too long and prominent'],
        ['Medial plateau', 'Not covered', 'Carries more load; a plate with screws was more stable in the lab, but no clinical comparison'],
        ['Graft', 'Metaphyseal bone from the window', 'Autograft, allograft, bone-substitute options. Cement can cause trouble if infected or revised.']
      ], 'Source: AANA Knee ch. 4; Randelli ch. 31.')
    ] },
    { id: 'eminence', title: 'Tibial eminence: the steps', blocks: [
      how(
        ['Look and clear.', 'Standard portals, lavage, survey. Remove callus, clot and trapped meniscus (often the front horn or the intermeniscal ligament) from the bed. A probe or hook, or a temporary stitch, holds the meniscus away.', 'AANA ch. 4; Randelli ch. 31.'],
        ['AANA: suture fixation.', 'A 90° suture hook passes a heavy high-strength suture through the ACL fibres close to the fragment. An ACL guide makes two tunnels, medial and lateral to the fragment, from a small incision over the tibial tubercle. Pull the suture ends down to reduce, and tie them over the tubercle while an assistant does a reverse Lachman. One suture is usually enough.', 'AANA Knee ch. 4.'],
        ['Randelli: other options.', 'A single anterograde screw (3.5–4.0 mm, not wider than one third of the fragment), suture pull-out through two tunnels 1–2 cm apart, suture anchors, wires or staples. For a growing child, keep tunnels and screws away from the growth plate.', 'Randelli ch. 31.'],
        ['Finish.', 'Check the full range of motion for impingement before you close. A screw may be removed at 8–12 weeks.', 'Randelli ch. 31.']
      ),
      fig('scopy-aana-k4_8', 'Suture fixation of an eminence fracture: (a) the raised fragment; (b) the drill lateral to the fragment with the suture medial; (c) the fragment reduced by pulling down on the suture.', A4('4-8', '60')),
      pearl('Clear the bed, reduce, and tie under tension while the assistant pushes the tibia back (AANA Knee ch. 4).')
    ] },
    { id: 'after', title: 'After, and results', blocks: [
      table('Rehab and risks: the two books', ['', 'AANA ch. 4', 'Randelli ch. 31'], [
        ['Plateau: weight', 'Delayed generally 12 weeks or until healed on X-ray, then build up over 4 weeks. Hinged brace 6 weeks if collateral injury.', 'Restricted 6–12 weeks by pattern and bone. Hinged brace. Thromboprophylaxis until weight-bearing.'],
        ['Plateau: motion', '0–90° at 2 weeks, full at 6 weeks. Continuous passive motion can help.', '0–90° in the first week, full at 6 weeks.'],
        ['Eminence', 'Home on the day. Full weight with the knee locked in extension. 0–90° by 2 weeks and full by 6. No resisted terminal extension for 12 weeks.', 'Locked brace in extension, then unlock to full motion by 6 weeks. Resisted extension 30–90° after 6 weeks. No pivoting for 12 weeks; no terminal resisted extension for 3 months. Some authors use a cast for 3–6 weeks.'],
        ['Risks', 'Compartment syndrome from fluid. Hidden fracture lines that displace if not fixed.', 'Compartment syndrome, DVT, infection, malunion, stiffness. Eminence: some laxity (usually well tolerated), screw pain, extension loss, rarely arthrofibrosis, growth disturbance in children.']
      ], 'Source: AANA Knee ch. 4; Randelli ch. 31.'),
      facts(
        ['Reviews quoted by Randelli: 80% or more of 353 patients had good or excellent scores; 90.5% of 609 patients. Later arthritis ranged from 0 to 47.6% and from 3.2 to 63%.', 'Randelli ch. 31, quoting two systematic reviews. Not opened by us.'],
        ['Adult eminence fractures have no systematic review. In children, arthroscopic fixation did better than open.', 'Randelli ch. 31.']
      )
    ] },
{ id: 'aana-steps', title: 'The operation, step by step (AANA)', refs: ['aana-knee-book'], blocks: [
      p('Arthroscopic Management of Tibial Plateau Fractures. Steps from AANA Knee ch. 4 (Courtesy: AANA Advanced Arthroscopic Surgical Techniques, The Knee, Ryu and Angelo eds, SLACK 2015).'),
      p('Tibial Plateau Arthroscopic Reduction Internal Fixation'),
      how([ 'If open plating is anticipated (ARIF without capsulotomy), the surgical dissection should be performed prior to arthroscopy to allow fluid to drain through the incision rather than into leg compartments.', 'An initial arthroscopic lavage evacuates the hemarthrosis and allows arthroscopic assessment of the fracture. Diagnostic arthroscopy evaluates associated ligamentous and meniscal injuries.' ],[ 'For type I fractures, percutaneous, cannulated lag screws may be placed over guide wires after arthroscopic reduction is confirmed.', 'In type II, III, and IV patterns, depressed fragments are first elevated using an angled tamp placed over a guide wire (Figure 4-4) before application of cannulated lag screws to prevent malreduction of the depressed fragments.' ],[ 'An ACL guide with a modified spoon-shaped tip to mimic the curve of the femoral condyle directs the guide pin in the center of the depressed fragments through a small incision in the proximal anteromedial tibial metaphysis.', 'A coring reamer circumferentially penetrates the tibial cortex' ],[ 'For isolated or predominantly depression (type III) fractures, the screw obviates the need for percutaneous placement of subchondral, metal, cannulated buttress screws.', 'For split depression (types II and IV) with significant metaphyseal displacement and more complex patterns (types V and VI) requiring open plating, major split fragments are reduced first, articular reduction is optimized and provisionally fixed with smooth K-wires. Finally, plate application can then compress the reduced articular surface, reduce condylar widening, and rigidly fix the fracture fragments.' ],[ 'Techniques for tibial plateau ARIF are demonstrated in the Video.' ]),
      p('Tibial Eminence Arthroscopic Reduction Internal Fixation'),
      how([ 'ARIF of ACL avulsions with screws were described in 1993 by Lubowitz and Grauer, 27 but the authors now acknowledge disadvantages, including risks of comminution of the fracture fragment, posterior neurovascular injury, and the need for hardware removal.', 'Because of these risks, ARIF using nonabsorbable sutures passed through drill holes and tied over the tibial tubercle is the authors’ current preferred technique.' ],[ 'Initial lavage and diagnostic arthroscopy are performed.', 'Standard anterolateral and anteromedial portals are used. Cannulas can be helpful in preventing soft tissue interposition during suture passage.' ],[ 'Early fracture callous, clot, and any entrapped meniscal tissue must be removed from the fracture bed before fracture reduction.', 'A dental pick can be helpful for provisional stabilization during ensuing steps.' ],[ 'A 90-degree suture hook is introduced percutaneously and passed through the fibers of the ACL in its mid-coronal plane as close to the bony fragment (distal) as possible.', 'The wire loop within the hook is secured with an arthroscopic grasper (Figure 4-7) and pulled via a cannula through either portal and loaded with a #2 high-strength suture. The high-strength suture is pulled back through the ligament fibers and out through the accessory portal.' ],[ 'An ACL guide is used to place medial and lateral drill holes on either side of the fragment through the intact bone adjacent to the fracture under arthroscopic visualization.', 'A longitudinal incision is centered over the tibial tubercle, which allows subcutaneous access to the medial and lateral entry points. The medial pin enters the tibia just medial to the tubercle and the lateral pin just lateral.' ],[ 'A nitinol wire loop is passed up through the drill holes medially and laterally.', 'Routine suture passage brings the suture ends out the medial and lateral drill holes. Distal traction on the suture ends reduces the fracture (Figure 4-8). The sutures are tied under tension while an assistant performs a reverse Lachman maneuver (Figure 4-9). Only one suture is required in most cases, but additional sutures can be added as described above.' ],[ 'Tibial eminence fractures, even after complete reduction and fixation, may demonstrate a few millimeters of superior displacement.', 'Functional outcome remains excellent.14' ],[ 'Techniques for tibial eminence avulsion ARIF are demonstrated in the Video.' ])
    ] }
  ]
});
