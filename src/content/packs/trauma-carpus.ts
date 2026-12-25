import { KOVAL_CH, MCRAE_FIG, RG10_CH } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, p, pack, quickFig, sequence, table, warn } from './kit';

const C = (fig: string, page: string) => MCRAE_FIG(12, 'Wrist and carpus', fig, page);

export const traumaPerilunate = pack({
  id: 'trauma-perilunate-guide', title: 'Carpal Instability: Scapholunate, Perilunate and Lunate Dislocation', place: 'traumaWrist', updated: '2026-12-24',
  summary: 'Scapholunate dissociation, lunotriquetral injury, Mayfield perilunate sequence, lunate dislocation, Tavernier reduction, operative steps, SLAC wrist',
  aliases: ['scapholunate dissociation', 'Terry Thomas sign', 'DISI', 'VISI', 'perilunate dislocation', 'lunate dislocation', 'Mayfield', 'Tavernier', 'SLAC wrist', 'Watson shift', 'carpal instability', 'greater arc', 'lesser arc', 'trans-scaphoid perilunate'],
  badges: ['Rockwood ch. 44', 'McRae ch. 12', 'Handbook ch. 23'],
  basis: 'McRae 4e ch. 12 (Wrist and carpus: carpal instability) and Handbook of Fractures 6e ch. 23. Cross-checked against Rockwood and Green 10e ch. 44 and the Handbook of Fractures 6e (see the cross-check sections)',
  tagline: 'Look at the lateral X-ray. Reduce a dislocated carpus early, then fix it: this injury is easy to miss and does badly if missed.',
  stats: [
    ['>3 mm', 'Scapholunate gap on the PA view (Terry Thomas sign; normal under 2 mm)', 'warn', 'McRae ch. 12, carpal instability, Handbook ch. 23.'],
    ['>70°', 'Scapholunate angle on the lateral view: dorsal intercalated segment instability (DISI)', 'warn', 'McRae ch. 12, carpal instability.'],
    ['<30°', 'Scapholunate angle: volar intercalated segment instability (VISI), lunotriquetral injury', 'info', 'McRae ch. 12, carpal instability.'],
    ['10 weeks', 'Usual time to remove the k-wires after operative repair', 'op', 'McRae ch. 12, operative technique.']
  ],
  look: [
    ['Swollen wrist after a high-energy fall on the extended hand; tenderness just distal to Lister tubercle suggests scapholunate injury.', 'McRae ch. 12, Handbook ch. 23.'],
    ['Ask for paraesthesia and check the median nerve: a lunate dislocation can compress it in the carpal tunnel.', 'McRae ch. 12, perilunate injuries.'],
    'Lateral X-ray: is the capitate sitting in the cup of the lunate? A tipped lunate is the "spilled teacup"'
  ],
  act: [
    ['Take PA, lateral and oblique views; CT helps define the injury pattern.', 'Handbook ch. 23.'],
    ['Reduce under sedation with the Tavernier manoeuvre; closed reduction of a lunate dislocation often fails.', 'McRae ch. 12; Handbook ch. 23.'],
    ['Refer for early open reduction and repair; do not leave a dislocated carpus in a cast.', 'McRae ch. 12, Handbook ch. 23.']
  ],
  flags: [
    ['Increasing median nerve signs after reduction need urgent decompression and surgery.', 'McRae ch. 12, Handbook ch. 23.'],
    ['Delayed repair over 1 to 2 months may need a salvage operation instead.', 'Handbook ch. 23.']
  ],
  numbers: ['SL gap over 3 mm, SL angle over 70° (DISI) or under 30° (VISI)', 'Mayfield stages I to IV', 'K-wires out at about 10 weeks'],
  key: [
    ['A normal carpal chain on the lateral X-ray runs in a straight line: radius, lunate, capitate, third metacarpal.', 'McRae ch. 12, Fig. 12.33.'],
    ['Perilunate injuries come in stages: the damage runs from the radial side round the lunate to the ulnar side.', 'McRae ch. 12, Fig. 12.36.'],
    ['A trans-scaphoid perilunate fracture-dislocation is the most common pattern: fix the scaphoid first.', 'Handbook ch. 23.']
  ],
  glance: [
    sequence('Mayfield stages', 'I: scapholunate joint torn', 'II: capitolunate (midcarpal) joint torn', 'III: lunotriquetral joint torn', 'IV: lunate dislocates volar'),
    cards('Injury', ['Scapholunate', 'Terry Thomas, DISI', 'Most common ligament injury', 'warn'], ['Lunotriquetral', 'Lunate tips volar: VISI', 'SL angle under 30°', 'info'], ['Perilunate', 'Capitate off the lunate', 'Reduce then repair', 'op'], ['Lunate dislocation', 'Lunate in the carpal tunnel', 'Median nerve at risk', 'warn']),
    dodont(['Read the lateral X-ray', 'Reduce under sedation', 'Refer early for repair'], ['Call it a sprain without a lateral view', 'Leave a dislocation in plaster', 'Ignore new median nerve symptoms'])
  ],
  mistakes: [
    ['Calling it a sprain', 'The PA view can look near normal; the instability is on the lateral view.', 'Always read a true lateral and look at the lunate and capitate (McRae ch. 12).'],
    ['Delaying repair', 'Ligament repair works early; after 1 to 2 months salvage may be the only option.', 'Refer a perilunate injury for early open reduction (Handbook ch. 23).'],
    ['Missing the median nerve', 'The lunate sits in the carpal tunnel and the nerve is compressed.', 'Examine the nerve before and after reduction; progressive loss needs decompression (McRae ch. 12).']
  ],
  from: 'McRae 4e ch. 12; Handbook of Fractures 6e ch. 23.',
  refs: ['rg10-ch44', 'koval-hof6', 'mcrae4-c12'],
  verify: ['ATLS is not among our sources.', 'McRae ch. 12 and Handbook of Fractures 6e ch. 23 were used. Mayfield staging is on /classifications/mayfield. Outcome rates were not given in either source.', 'Rockwood and Green 10e ch. 44 was read for the key facts in the Rockwood section; where it differs from McRae both numbers are shown. Not every sentence of the chapter was compared.'],
  parts: [
    { id: 'read', title: 'Reading the X-ray', refs: ['mcrae4-c12', 'koval-hof6'], blocks: [
      quickFig('tr-cp-chain', 'Normal longitudinal chain, perilunate dislocation, lunate dislocation and the full wrist dislocation, lateral views.', C('12.33', '258')),
      fig('tr-cp-terry', 'Terry Thomas sign: scapholunate gap over 3 mm on the PA view.', C('12.34', '258')),
      fig('tr-cp-disi', 'Dorsal intercalated segment instability: the lunate tilts dorsally and the scapholunate angle passes 70°.', C('12.35', '258')),
      facts(
        ['The Terry Thomas sign is a scapholunate gap over 3 mm (normal under 2 mm).', 'McRae ch. 12, carpal instability; Handbook ch. 23.'],
        ['The cortical ring sign is the end-on, flexed scaphoid.', 'McRae ch. 12, carpal instability.'],
        ['Lunotriquetral tears leave the lunate tilted volar: scapholunate angle under 30° (VISI).', 'McRae ch. 12, carpal instability.'],
        ['A clenched-fist PA view after reduction checks for residual scapholunate or lunotriquetral gaps.', 'Handbook ch. 23.']
      ),
      link('/classifications/mayfield', 'Mayfield classification')
    ] },
    { id: 'mayfield', title: 'Mayfield sequence and arcs', refs: ['mcrae4-c12'], blocks: [
      fig('tr-cp-mayfield', 'Mayfield progression (stages I to IV) and the greater and lesser arcs.', C('12.36', '259')),
      table('Mayfield stages', ['Stage', 'What is torn'], [
        ['I', 'Scapholunate ligament (the scaphoid is pulled off the lunate)'],
        ['II', 'Capitolunate joint: the capitate is dislocated off the lunate (perilunate dislocation)'],
        ['III', 'Lunotriquetral ligament'],
        ['IV', 'Dorsal radiolunotriquetral ligament: the lunate is extruded volar into the carpal tunnel (lunate dislocation)']
      ], C('12.36', '259')),
      facts(
        ['Lesser arc injuries are purely ligamentous and run round the lunate.', 'McRae ch. 12, Mayfield.'],
        ['Greater arc injuries go through bone (scaphoid, capitate, triquetrum, radial styloid); a trans-scaphoid perilunate pattern is the commonest.', 'McRae ch. 12; Handbook ch. 23.']
      )
    ] },
    { id: 'reduce', title: 'Closed reduction', refs: ['mcrae4-c12', 'koval-hof6'], blocks: [
      fig('tr-cp-tav-hand', 'Hand position for reduction: assistant pulls on the fingers while the thumbs press on the lunate.', C('12.37', '260')),
      fig('tr-cp-tav', 'Tavernier manoeuvre: traction and thumb pressure, then extension, then flexion.', C('12.38', '260')),
      how(['Procedural sedation; traction for 5 to 10 minutes'], ['Thumb pressure on the lunate with traction'], ['Extend the wrist while pressure continues'], ['Flex the wrist: the capitate returns into the lunate cup'], ['Split slab and repeat the X-rays and nerve check']),
      p('Closed reduction of a lunate dislocation is often unsuccessful (Handbook ch. 23). Pin the lunate to the radius in neutral only for patients who cannot tolerate open surgery.')
    ] },
    { id: 'surgery', title: 'Operative repair and complications', refs: ['mcrae4-c12', 'koval-hof6'], blocks: [
      fig('tr-cp-sl-steps', 'Scapholunate dissociation: operative steps (A to D).', C('12.39', '262')),
      facts(
        ['Most perilunate injuries are best treated by open volar and dorsal repair; the fractured scaphoid is fixed first.', 'Handbook ch. 23.'],
        ['The ligament is reattached with suture anchors and the carpus held with k-wires, usually removed at 10 weeks.', 'McRae ch. 12, operative technique.'],
        ['If the median nerve is worsening, open the carpal tunnel at the same operation.', 'McRae ch. 12; Handbook ch. 23.'],
        ['Persisting instability leads to a scapholunate advanced collapse (SLAC) wrist; the Watson stages run from the radial styloid to the scaphoid fossa, then the midcarpal joint.', 'McRae ch. 12, complications.'],
        ['Salvage options are proximal row carpectomy or radiocarpal fusion.', 'Handbook ch. 23.']
      ),
      ifthen('Which one, and when', [['Reduces closed and stable on repeat X-ray, patient cannot have open surgery', 'Closed reduction and pinning of the lunate to the radius', 'Handbook ch. 23: limited indication.'], ['Trans-scaphoid perilunate or lunate dislocation, fit for surgery', 'Open volar and dorsal reduction and repair, scaphoid fixed first', 'Handbook ch. 23: best treatment for most.'], ['Presentation delayed 1 to 2 months', 'Reconstruction or salvage (proximal row carpectomy, radiocarpal fusion)', 'Handbook ch. 23.'], ['Median nerve worse', 'Add carpal tunnel release at the same operation', 'McRae ch. 12.']]),
      ifthen('After reduction', [['Median nerve worse', 'Urgent decompression and repair', 'The lunate or swelling is compressing the nerve.'], ['Swelling too great for surgery today', 'Split slab, elevate, recheck, early surgery', 'McRae: repair is early if swelling allows.']])
    ] },
    { id: 'rockwood', title: 'Cross-check: Rockwood and Green 10e', refs: ['rg10-ch44', 'koval-hof6'], blocks: [
      table('Rockwood and Green against this page', ['Point', 'Rockwood and Green 10e', 'This page (McRae)'], [
        ['Gilula arcs', 'Three smooth arcs on the neutral PA view; a broken arc suggests fracture or instability, particularly perilunate dislocation; in lunotriquetral dissociation the gap may be absent but the arc breaks', 'Name every carpal bone and check the Gilula lines. Same'],
        ['Scapholunate angle', 'Normal 45° (range 30° to 60°); over 60° is DISI, under 30° is VISI', 'Page: over 70° DISI, under 30° VISI. Rockwood and the wrist X-ray page use over 60°'],
        ['Missed', '16% to 25% of perilunate dislocations are missed initially; lesser-arc injuries are often overlooked', 'Always read a true lateral. Same'],
        ['Reduction', 'Closed reduction by the Tavernier manoeuvre under sedation or block; if not reduced, urgent surgery; fix with open repair and K-wires; K-wires out at about 8 weeks and a scaphoid cast for a total of 12 weeks after reduction', 'Traction 5 to 10 minutes; K-wires out at about 10 weeks. Rockwood gives 8 weeks for pins and 12 weeks of immobilisation'],
        ['Late presentation', 'Within 3 months still treatable by open reduction if no cartilage degeneration, though results are worse; some advise no ORIF beyond 6 weeks; check traction films; late cases can still do surprisingly well', 'Delayed 1 to 2 months may need salvage. Rockwood gives a longer window for open reduction'],
        ['Cast alone', 'Closed reduction and cast alone are unpredictable; loss of reduction is common', 'Refer for early open reduction (Handbook). Same']
      ], RG10_CH(44, 'Carpal Fractures and Dislocations', 'Eric R. Wagner, Sanjeev Kakar, and Michael B. Gottschalk')),
      warn('Not compared: The 70° SL angle and 3 mm gap quoted on the page come from McRae; Rockwood quotes 60° for DISI.')
    ] },
    { id: 'koval', title: 'Cross-check: Handbook of Fractures 6e', refs: ['koval-hof6', 'mcrae4-c12'], blocks: [
      table('Handbook of Fractures against McRae', ['Point', 'Handbook of Fractures', 'McRae'], [
        ['Mechanism', 'Axial load on the thenar eminence with the wrist in extension; most common is trans-scaphoid perilunate', 'High-energy fall on the outstretched hand'],
        ['Key view', 'Lateral view most important; spilled teacup sign; clenched-fist view after reduction', 'Lateral view; dorsal intercalated segment angle over 70°'],
        ['Closed reduction', 'Tavernier technique, traction 5 to 10 minutes; lunate dislocation often fails', 'Tavernier manoeuvre in three steps'],
        ['Delay', 'Reconstruction or salvage may be needed after 1 to 2 months', 'Early repair if swelling allows'],
        ['Complications', 'Median neuropathy, post-traumatic arthritis, chronic perilunate injury with tendon rupture', 'Acute carpal tunnel syndrome, persistent instability, SLAC wrist']
      ], KOVAL_CH(23, 'Carpal Fractures and Dislocations'))
    ] }
  ]
});

export const traumaCarpalOther = pack({
  id: 'trauma-carpal-tunnel-guide', title: 'Acute Carpal Tunnel, Hamate and Other Carpal Injuries', place: 'traumaWrist', updated: '2026-12-24',
  summary: 'Acute carpal tunnel syndrome and decompression, hamate fractures, avulsion flake, ulnar styloid, De Quervain, wrist sprain, trapeziometacarpal arthritis',
  aliases: ['acute carpal tunnel', 'carpal tunnel release', 'hook of hamate', 'hamate dorsal rim', 'avulsion flake', 'ulnar styloid', 'De Quervain', 'Finkelstein test', 'wrist sprain', 'trapeziometacarpal arthritis', 'Guyon canal', 'Kaplan cardinal line', 'triquetral fracture'],
  badges: ['Rockwood ch. 44', 'McRae ch. 12', 'Handbook ch. 23'],
  basis: 'McRae 4e ch. 12 (Wrist and carpus) and Handbook of Fractures 6e ch. 23. Cross-checked against Rockwood and Green 10e ch. 44 and the Handbook of Fractures 6e (see the cross-check sections)',
  tagline: 'A swollen wrist with a numb median nerve is an emergency. Split the cast, elevate, reduce the bones, and decompress if it keeps worsening.',
  stats: [
    ['2 to 4 cm', 'Carpal tunnel incision, in line with the ulnar border of the ring finger', 'op', 'McRae ch. 12, surgical technique.'],
    ['4 layers', 'Skin, fat, palmar fascia, transverse carpal ligament', 'info', 'McRae ch. 12, surgical technique.'],
    ['4 weeks', 'K-wires in a displaced hamate dorsal rim shear fracture', 'op', 'McRae ch. 12, other carpal fractures.'],
    ['6 weeks', 'Short arm cast for a non-displaced triquetral or pisiform fracture', 'info', 'Handbook ch. 23.']
  ],
  look: [
    ['After a wrist injury or infection: swelling, pain, paraesthesia and numbness in the median distribution.', 'McRae ch. 12, carpal tunnel syndrome.'],
    ['Weak thumb opposition and abduction with a normal "OK" sign and finger spread means the median nerve, not the anterior interosseous or ulnar.', 'McRae ch. 12, carpal tunnel syndrome.'],
    'Localised tenderness over a carpal bone with normal X-rays: think hamate, triquetrum or scaphoid'
  ],
  act: [
    ['Split any cast or bandage to the skin; splint for comfort, elevate in a high sling.', 'McRae ch. 12, carpal tunnel syndrome.'],
    ['Reduce a displaced wrist fracture or dislocation with a dense or worsening palsy urgently, under sedation.', 'McRae ch. 12, carpal tunnel syndrome.'],
    ['Refer: a persistent or worsening palsy usually needs surgical decompression.', 'McRae ch. 12, carpal tunnel syndrome.']
  ],
  flags: [
    ['Phalen and Tinel are uncomfortable and impractical in the emergency setting.', 'McRae ch. 12, carpal tunnel syndrome.'],
    ['Hook of hamate: CT is usually needed; the ulnar nerve can be bruised in Guyon canal.', 'McRae ch. 12, other carpal fractures.']
  ],
  numbers: ['Incision in line with ring finger ulnar border, starting at Kaplan line', 'Divide four layers; protect the recurrent motor branch', 'Repeat the nerve check after every change'],
  key: [
    ['The cause is usually tissue swelling in the carpal tunnel, sometimes an extruded lunate or a tented nerve over a displaced fracture.', 'McRae ch. 12, carpal tunnel syndrome.'],
    ['Most non-scaphoid carpal fractures are small avulsion or impaction injuries, found because of well-localised carpal tenderness.', 'McRae ch. 12, other carpal fractures.'],
    ['Wrist sprain is a diagnosis of exclusion.', 'McRae ch. 12, differential diagnoses.']
  ],
  glance: [
    sequence('Acute carpal tunnel', 'Numb median nerve after wrist injury', 'Split cast, elevate, splint for comfort', 'Reduce the fracture or dislocation', 'Reassess the nerve', 'Worse or persistent: open release'),
    cards('Other carpal injuries', ['Hamate dorsal rim', 'Bases of 4th and 5th metacarpals shift', 'Reduce, two k-wires 4 weeks', 'op'], ['Hook of hamate', 'Volar tenderness, CT', 'Splint until union', 'info'], ['Avulsion flake', 'Small dorsal flake, no instability', 'Soft tissue care, move early', 'info'], ['De Quervain', 'First dorsal compartment', 'Splint, stretch, injection', 'info']),
    dodont(['Split the cast to skin', 'Examine the nerve again after reduction', 'Protect the recurrent motor branch'], ['Leave a tight cast on', 'Wait for Phalen or Tinel in casualty', 'Cut the ligament blindly'])
  ],
  mistakes: [
    ['Leaving a tight cast on', 'Circumferential constriction adds to the swelling inside the carpal tunnel.', 'Split to skin along the whole length (McRae ch. 12).'],
    ['Not reducing a displaced fracture with a palsy', 'The deformity keeps pressing on the nerve.', 'Reduce urgently under sedation, then recheck (McRae ch. 12).'],
    ['Calling a swollen wrist a sprain', 'Sprain is a diagnosis of exclusion; small carpal fractures hide.', 'Localise the tenderness and obtain extra views or CT (McRae ch. 12).']
  ],
  from: 'McRae 4e ch. 12; Handbook of Fractures 6e ch. 23.',
  refs: ['rg10-ch44', 'koval-hof6', 'mcrae4-c12'],
  verify: ['ATLS is not among our sources.', 'McRae ch. 12 and Handbook of Fractures 6e ch. 23 were used. McRae gives no timing for how long to wait before decompression: this is a clinical judgement.', 'Rockwood and Green 10e ch. 44 was read for the key facts in the Rockwood section; where it differs from McRae both numbers are shown. Not every sentence of the chapter was compared.'],
  parts: [
    { id: 'act', title: 'Acute carpal tunnel syndrome', refs: ['mcrae4-c12'], blocks: [
      facts(
        ['Median numbness and weak thumb opposition with a normal OK sign point to the carpal tunnel.', 'McRae ch. 12, carpal tunnel syndrome.'],
        ['Check the X-rays to exclude a displaced fracture or dislocation.', 'McRae ch. 12, carpal tunnel syndrome.'],
        ['If a bandage or cast is already on, split it along its whole length to skin.', 'McRae ch. 12, carpal tunnel syndrome.'],
        ['Patients who are clearly improving, especially after reduction, can be kept in high elevation and watched closely.', 'McRae ch. 12, orthopaedic management.']
      ),
      ifthen('Which one, and when', [['Dense or progressive palsy with displaced wrist injury', 'Urgent closed reduction under sedation', 'The bone is pushing on the nerve.'], ['Persistent or worsening palsy', 'Surgical decompression', 'Swelling in a closed space.'], ['Clearly improving', 'High elevation and close observation', 'Reduction has addressed the cause.']])
    ] },
    { id: 'release', title: 'Carpal tunnel decompression', refs: ['mcrae4-c12'], blocks: [
      quickFig('tr-cp-ctr', 'Carpal tunnel decompression: incision and the structures to protect.', C('12.40', '264')),
      how(['Skin: sharp division'], ['Subcutaneous fat: split and retract'], ['Palmar fascia: sharp division'], ['Transverse carpal ligament: small cut, dissector, then cut upward']),
      facts(
        ['Incision 2 to 4 cm, in line with the ulnar border of the flexed ring finger, from just proximal to Kaplan line towards the distal wrist crease.', 'McRae ch. 12, surgical technique.'],
        ['The recurrent motor branch may lie over or even pierce the ligament: look for it before cutting.', 'McRae ch. 12, surgical technique.'],
        ['The palmar cutaneous branch lies superficial to the retinaculum: dissect bluntly around it.', 'McRae ch. 12, surgical technique.'],
        ['Check the release proximally and distally, inspect the nerve, close the skin only, bandage lightly and elevate.', 'McRae ch. 12, surgical technique.']
      )
    ] },
    { id: 'carpals', title: 'Other carpal fractures', refs: ['mcrae4-c12', 'koval-hof6'], blocks: [
      fig('tr-cp-hamate', 'Hamate dorsal rim shear fracture: before and after reduction and two k-wires.', C('12.32', '256')),
      ifthen('Which one, and when', [['Hamate dorsal rim shear, displaced', 'Closed reduction and two k-wires for 4 weeks', 'McRae ch. 12: significantly displaced fractures.'], ['Small avulsion flake or undisplaced carpal fracture', 'Soft tissue care, splint for comfort, early motion', 'McRae ch. 12: usually too small to fix.'], ['Hook of hamate', 'Splint until union; excise a painful non-union', 'McRae ch. 12.'], ['Trapezium with articular step-off over 1 mm', 'Open reduction and fixation', 'Handbook ch. 23.']]),
      facts(
        ['Hamate dorsal rim: bases of the fourth and fifth metacarpals shift dorsally after a punch; if displaced, closed reduction and k-wires for 4 weeks.', 'McRae ch. 12, other carpal fractures.'],
        ['Avulsion flake: ligament pulls off a small dorsal flake, often triquetral; treat as a soft tissue injury with early mobilisation.', 'McRae ch. 12, other carpal fractures.'],
        ['Hook of hamate: direct impact; volar tenderness; CT usually confirms; splint until union and excise a painful non-union.', 'McRae ch. 12, other carpal fractures.'],
        ['Distal ulna: styloid fractures usually reduce with the radius and are not fixed; isolated cases get a splint for comfort.', 'McRae ch. 12, distal ulnar fractures.'],
        ['Triquetrum is the carpal bone most often fractured after the scaphoid; a dorsal chip usually heals fibrous and stays tender for months.', 'Handbook ch. 23.'],
        ['Pisiform: use a supinated lateral or carpal tunnel view; a short arm cast for 6 weeks.', 'Handbook ch. 23.']
      )
    ] },
    { id: 'diff', title: 'Differentials for acute wrist pain', refs: ['mcrae4-c12'], blocks: [
      fig('tr-cp-finkel', 'Finkelstein test (fist round the thumb, ulnar deviation) and injection of the first dorsal compartment.', C('12.41', '265')),
      table('Acute wrist pain', ['Condition', 'Key sign', 'Treatment'], [
        ['De Quervain tenosynovitis', 'Tender first dorsal compartment (EPB and APL); Finkelstein test hurts', 'Wrist and thumb splint, mobilisation, steroid injection, release only if it fails'],
        ['Wrist sprain', 'Localised tenderness, no deformity, normal X-ray (diagnosis of exclusion)', 'Rest, ice, compression, elevation, splint'],
        ['Trapeziometacarpal arthritis', 'Pain at the thumb base with arthritis on X-ray', 'Reassurance, splint, analgesia, injection or trapeziectomy']
      ], C('12.41 and 12.42', '265'))
    ] },
    { id: 'rockwood', title: 'Cross-check: Rockwood and Green 10e', refs: ['rg10-ch44', 'koval-hof6'], blocks: [
      table('Rockwood and Green against this page', ['Point', 'Rockwood and Green 10e', 'This page (McRae)'], [
        ['Hamate and pisiform', 'Hook of hamate and pisiform are listed with the transverse carpal ligament; carpal tunnel views help diagnose them', 'Pisiform: short arm cast 6 weeks. Same direction'],
        ['Capitate and lunate', 'Capitate 1% to 2% of carpal fractures, usually with a perilunate injury; lunate under 1%, mostly part of a perilunate injury', 'Not given'],
        ['Scaphoid and triquetrum', 'Scaphoid and triquetrum fractures are over 90% of all carpal fractures', 'Hamate is the second most fractured after the scaphoid (Handbook). Rockwood counts scaphoid plus triquetrum together as over 90%']
      ], RG10_CH(44, 'Carpal Fractures and Dislocations', 'Eric R. Wagner, Sanjeev Kakar, and Michael B. Gottschalk')),
      warn('Not compared: Acute carpal tunnel decompression and trapezium step-off figures are not in the Rockwood chapter text we searched; they stay with McRae and the Handbook.')
    ] },
    { id: 'koval', title: 'Cross-check: Handbook of Fractures 6e', refs: ['koval-hof6', 'mcrae4-c12'], blocks: [
      table('Handbook of Fractures against McRae', ['Point', 'Handbook of Fractures', 'McRae'], [
        ['Triquetrum', 'Second most commonly fractured carpal bone after the scaphoid; short arm splint 6 weeks; ORIF of displaced body', 'Mostly dorsal avulsion flake; soft tissue care'],
        ['Pisiform', 'Splint 6 weeks; excise fragment if painful non-union at 2 to 3 months', 'Not covered'],
        ['Trapezium', 'About 3% to 5% of carpal fractures; operate if articular step-off over 1 mm', 'Not covered']
      ], KOVAL_CH(23, 'Carpal Fractures and Dislocations'))
    ] }
  ]
});
