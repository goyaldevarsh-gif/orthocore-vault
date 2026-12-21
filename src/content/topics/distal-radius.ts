import type { Topic } from '../types';

export const distalRadius: Topic = {
  id: 'distal-radius-fracture',
  title: 'Distal Radius Fracture',
  area: 'trauma',
  category: 'upper-limb',
  region: 'Wrist & Hand',
  crumb: 'Trauma / Upper Limb / Wrist',
  summary: 'Clinical pathway · AAOS/ASSH 2020 and BOAST recommendations',
  aliases: ['DRF', 'Colles', 'Smith', 'Barton', 'wrist fracture', 'distal radial fracture', 'volar plate', 'VLP'],
  status: 'full',
  review: { status: 'draft' },
  updated: '2026-12-10',
  badges: ['Clinical pathway', 'Evidence-linked'],
  quickCard: {
    basis: "AAOS/ASSH Distal Radius CPG (2020) · BOAST Distal Radius Fracture standard (2017)",
    figure: "figures/apley-26-1-drf-normal-angles.webp",
    act: [
      "Stable and undisplaced: removable support or cast, early movement.",
      { text: "Displaced: closed reduction under regional anaesthesia (not a haematoma block), moulded cast, then check film.", ev: "BOAST 2017" },
      { text: "Under 65: fix if shortening >3 mm, dorsal tilt >10° or articular step >2 mm.", ev: "AAOS/ASSH 2020 · Moderate" },
      { text: "65 and over: fixation does not improve long-term outcome.", ev: "AAOS/ASSH 2020 · Strong" },
      { text: "Volar-displaced is unstable: consider plating. Fracture clinic within 72 h.", ev: "BOAST 2017" }
    ],
    flags: [
      "Increasing median nerve symptoms after injury or reduction: acute carpal tunnel. Urgent senior review and decompression.",
      "Later: cannot lift the thumb (EPL rupture); pain out of proportion (CRPS)."
    ],
    numbers: [
      "Normal: radial inclination ~23°, radial height ~12 mm, volar tilt ~11°, ulnar variance about neutral.",
      "Operate within 72 h for intra-articular and within 1 week for extra-articular fractures (BOAST)."
    ],
    look: [
      "Fall on outstretched hand. Check skin (a wound means open fracture), median nerve and pulse before and after reduction; look at scaphoid, elbow, DRUJ.",
      "PA and true lateral wrist; CT if the joint surface is unclear. Repeat X-ray at 1–2 weeks if the pattern is unstable."
    ]
  },
  keyPoints: [
    'Measure four things on the X-ray: radial height, radial inclination, volar (palmar) tilt and articular step.',
    'Under 65: operate if shortening >3 mm, dorsal tilt >10° or step-off >2 mm (AAOS/ASSH, moderate).',
    '65 and over: surgery does not improve long-term patient-reported outcome (AAOS/ASSH, strong).',
    'Volar-displaced (Smith) fractures are unstable: think plate.',
    'Every fragility wrist fracture is a bone-health and falls referral.'
  ],
  refs: ['aaos-drf-2020', 'boast-drf-2017', 'drafft-2014', 'crossfire-2021', 'ao-sr-distal-forearm', 'apley10-wrist'],
  sections: [
    {
      kind: 'fundamentals',
      quick: [
        { t: 'figure', src: 'figures/apley-26-1-drf-normal-angles.webp', caption: 'Normal angles: (a) PA view, radial inclination about 23° and radial height about 12 mm; (b) lateral view, volar tilt about 11°.', credit: 'Courtesy: Apley & Solomon’s System of Orthopaedics and Trauma, 10th ed. (CRC Press, 2018), Figure 26.1, p. 797.' },
        {
          t: 'table', head: ['Parameter', 'View', 'Normal (approx.)'],
          rows: [
            ['Radial inclination', 'PA', '~23°'],
            ['Radial height', 'PA', '~12 mm'],
            ['Volar (palmar) tilt', 'Lateral', '~11°'],
            ['Ulnar variance', 'PA', 'Neutral (about ±1 mm)'],
            ['Articular step / gap', 'PA, lateral, CT', '0 mm']
          ],
          credit: 'Values: Apley & Solomon 10e, ch. 26.'
        },
        { t: 'why', text: 'The radius carries most of the load across the wrist. Shortening shifts load onto the ulna (ulnar-sided pain, DRUJ trouble); dorsal tilt shifts load dorsally onto the scaphoid and lunate. That is why the decision thresholds below are about length, tilt and the joint line.' }
      ],
      detailed: [
        { t: 'p', text: 'The common low-energy pattern breaks at the corticocancellous junction about 2–3 cm above the joint. The distal fragment collapses into dorsal tilt, dorsal displacement, radial deviation and shortening: the "dinner-fork" deformity. In young adults the same region fails through high-energy axial loading, so the joint surface (lunate and scaphoid facets, sigmoid notch) is more often split or impacted.' },
        { t: 'p', text: 'Think of the wrist as three columns. The radial column (radial styloid) is the buttress for the carpus; the intermediate column (lunate facet and sigmoid notch) carries load and forms the DRUJ; the ulnar column (ulna, TFCC) is the pivot for rotation. A volar-ulnar lunate facet fragment is small but critical: if it is not captured, the carpus subluxes volarly.' },
        { t: 'pearl', text: 'Ligament injuries (scapholunate, TFCC) travel with distal radius fractures and are easily missed because the radiographs may look normal once the fracture is reduced. Re-examine the carpus on every check film.' }
      ],
      refs: ['apley10-wrist', 'ao-sr-distal-forearm']
    },
    {
      kind: 'evaluation',
      quick: [
        { t: 'list', items: [
          'Mechanism: fall on outstretched hand (low energy) vs fall from height / road traffic accident (high energy).',
          'Hand dominance, occupation, functional demands, osteoporosis risk.',
          'Skin: any wound over the fracture = open fracture.',
          'Median nerve: sensation in the index fingertip, before and after reduction.',
          'Circulation: radial pulse, capillary refill.',
          'Look for associated injury: scaphoid, elbow, shoulder.'
        ] },
        { t: 'warn', always: true, text: 'Increasing median nerve symptoms after injury or reduction suggest acute carpal tunnel syndrome: needs urgent senior review and decompression, not observation.' },
        { t: 'rec', org: 'BOAST', strength: 'Standard', ref: 'boast-drf-2017', text: 'Document mechanism, skin integrity, circulation and sensation at presentation.' }
      ],
      detailed: [
        { t: 'p', text: 'Ask about previous wrist injury, anticoagulants, steroid use and falls history. In older patients the fall itself needs explaining (syncope, postural drop, medication). Examine the elbow and DRUJ: tenderness over the ulnar head or instability of the DRUJ changes the plan.' }
      ],
      refs: ['boast-drf-2017', 'apley10-wrist']
    },
    {
      kind: 'imaging',
      quick: [
        { t: 'list', items: [
          'PA and true lateral of the wrist, centred on the wrist.',
          'Check films after any manipulation.',
          'CT when the joint surface is unclear or for surgical planning of intra-articular fractures.',
          'Unstable pattern treated in cast: repeat X-ray at 1–2 weeks.'
        ] },
        { t: 'figure', src: 'figures/apley-26-2-drf-xray-reduction.webp', caption: '(a, b) Low-energy fracture displaced and angulated dorsally and radially. (c, d) After reduction the articular surface again faces distally and slightly volarwards.', credit: 'Courtesy: Apley & Solomon’s System of Orthopaedics and Trauma, 10th ed. (CRC Press, 2018), Figure 26.2, p. 798.' },
        { t: 'rec', org: 'BOAST', strength: 'Standard', ref: 'boast-drf-2017', text: 'Repeat radiographs 1–2 weeks after injury or manipulation when the pattern is unstable and further displacement would change management. No routine X-ray at cast removal unless there is a clinical concern.' },
        { t: 'rec', org: 'AAOS/ASSH', strength: 'Limited', ref: 'aaos-drf-2020', text: 'How often radiographs are taken during follow-up makes no measurable difference to outcome.' }
      ],
      detailed: [
        { t: 'p', text: 'A "true" lateral superimposes the radial styloid over the centre of the lunate and the pisiform sits between the distal pole of the scaphoid and the capitate. A rotated lateral hides dorsal tilt and articular steps. Look specifically for the teardrop (volar rim of the lunate facet) and the sigmoid notch.' }
      ],
      refs: ['boast-drf-2017', 'aaos-drf-2020', 'apley10-wrist']
    },
    {
      kind: 'classification',
      quick: [
        {
          t: 'table', caption: 'AO/OTA 2R3 (distal radius)',
          head: ['Type', 'Meaning', 'Example'],
          rows: [
            ['2R3A', 'Extra-articular', 'Classic dorsally displaced metaphyseal fracture'],
            ['2R3B', 'Partial articular (part of the joint still attached to the shaft)', 'Radial styloid (chauffeur), volar or dorsal shear (Barton)'],
            ['2R3C', 'Complete articular (joint separated from the shaft)', 'Simple to multifragmentary articular fractures']
          ],
          credit: 'Classification: AO/OTA Fracture and Dislocation Classification Compendium 2018, via AO Surgery Reference.'
        },
        { t: 'p', text: 'Describe it in words too: extra- or intra-articular, direction of displacement (dorsal or volar), shortening, comminution, and associated ulnar styloid fracture.' },
        { t: 'figure', src: 'figures/bergvall-2021-ao-2r3-classification.webp', caption: 'AO/OTA classification of distal radius fractures: A extra-articular, B partial articular, C complete articular. Within each type, groups 1 to 3 run from simpler to more complex (green, orange, red). The diagram uses the 2007 code 23; the 2018 compendium writes the distal radius as 2R3.', credit: 'Courtesy: Bergvall M, Bergdahl C, Ekholm C, Wennergren D. Validity of classification of distal radial fractures in the Swedish fracture register. BMC Musculoskelet Disord. 2021. Figure 1, as shown in the Swedish Fracture Register. doi:10.1186/s12891-021-04473-5. CC BY 4.0, resized.' }
      ],
      detailed: [
        { t: 'p', text: 'Eponyms are still common in handover: Colles (dorsal angulation, extra-articular), Smith (volar angulation), Barton (volar or dorsal rim shear with carpal subluxation), chauffeur (radial styloid). They are imprecise, so add the AO code or a clear description in notes.' },
        { t: 'p', text: 'No classification fully predicts outcome or dictates treatment; use it to communicate and to plan the approach, then decide on displacement, stability and the patient.' }
      ],
      refs: ['ao-sr-distal-forearm', 'apley10-wrist']
    },
    {
      kind: 'decision',
      quick: [
        { t: 'pathway', id: 'drf-decision', label: 'Open the Distal Radius treatment pathway' },
        { t: 'rec', org: 'AAOS/ASSH', strength: 'Moderate', ref: 'aaos-drf-2020', text: 'Under 65: operative treatment when post-reduction radial shortening is >3 mm, dorsal tilt >10°, or intra-articular step-off >2 mm improves radiographic and patient-reported outcomes.' },
        { t: 'rec', org: 'AAOS/ASSH', strength: 'Strong', ref: 'aaos-drf-2020', text: '65 and over: operative fixation does not improve long-term patient-reported outcomes compared with non-operative treatment.' },
        { t: 'rec', org: 'BOAST', strength: 'Standard', ref: 'boast-drf-2017', text: 'Volar-displaced fractures should be treated as unstable; consider open reduction and plate fixation.' },
        { t: 'rec', org: 'BOAST', strength: 'Standard', ref: 'boast-drf-2017', text: 'Manipulate under regional anaesthesia by a trained practitioner rather than a haematoma block.' }
      ],
      detailed: [
        { t: 'why', text: 'Age is a proxy, not a rule. The evidence in older patients (e.g. CROSSFIRE, age 60 and over) shows similar 12-month function with cast and plate, but a 66-year-old working surgeon and a frail 90-year-old are not the same patient. Weigh demand, handedness, bone quality and the joint surface.' },
        { t: 'p', text: 'Stable, undisplaced fractures: removable support or cast and early movement once comfortable. Displaced fractures: closed reduction and moulded cast first, then decide on fixation from the check film and the 1–2 week film.' },
        { t: 'rec', org: 'BOAST', strength: 'Standard', ref: 'boast-drf-2017', text: 'In patients 65 and over, non-operative treatment can be considered for dorsally displaced fractures unless there is significant deformity or neurological compromise.' }
      ],
      refs: ['aaos-drf-2020', 'boast-drf-2017', 'crossfire-2021']
    },
    {
      kind: 'surgical',
      quick: [
        { t: 'table', head: ['Option', 'Best for', 'Watch for'],
          rows: [
            ['K-wires (± Kapandji) + cast', 'Extra-articular dorsally displaced fracture that reduces closed', 'Pin-site infection, superficial radial nerve, loss of position in osteoporotic bone'],
            ['Volar locking plate', 'Volar-displaced, intra-articular, or fracture that cannot be held closed', 'Flexor (FPL) irritation if plate sits distal to the watershed; dorsal screw prominence (EPL)'],
            ['External fixation / bridge plate', 'Severe comminution, open fractures, polytrauma', 'Stiffness, overdistraction']
          ] },
        { t: 'figure', src: 'figures/apley-26-3-drf-fixation.webp', caption: 'Dorsally angulated fracture (left) fixed with a volar locking plate (PA and lateral).', credit: 'Courtesy: Apley & Solomon’s System of Orthopaedics and Trauma, 10th ed. (CRC Press, 2018), Figure 26.3 (d–f), p. 798.' },
        { t: 'rec', org: 'AAOS/ASSH', strength: 'Strong', ref: 'aaos-drf-2020', text: 'No fixation technique is clearly superior for unstable or complete articular fractures; volar locking plates give faster early recovery (about 3 months) only.' },
        { t: 'rec', org: 'BOAST', strength: 'Standard', ref: 'boast-drf-2017', text: 'If closed manipulation reduces the radiocarpal joint, offer K-wire fixation; if not, consider open reduction and internal fixation.' },
        { t: 'rec', org: 'BOAST', strength: 'Standard', ref: 'boast-drf-2017', text: 'Timing: intra-articular fractures within 72 hours; extra-articular within 1 week; redisplacement within 72 hours of the decision to operate.' }
      ],
      detailed: [
        { t: 'steps', items: [
          { title: 'Approach (modified Henry)', text: 'Through the floor of the FCR sheath, radial artery retracted radially, median nerve and palmar cutaneous branch protected ulnarly. Release pronator quadratus from its radial border.' },
          { title: 'Reduce', text: 'Restore length and radial inclination first (traction, radial styloid), then volar tilt (plate as reduction tool or intrafocal wire).' },
          { title: 'Fix', text: 'Plate proximal to the watershed line; distal locking screws just under subchondral bone; check lengths on tangential (skyline) dorsal views so screw tips do not breach the dorsal cortex.' },
          { title: 'Check', text: 'DRUJ stability after fixation; true lateral and 20°-tilted lateral to clear the joint.' }
        ] },
        { t: 'rec', org: 'AAOS/ASSH', strength: 'Moderate', ref: 'aaos-drf-2020', text: 'Arthroscopic assistance during fixation does not improve outcomes.' },
        { t: 'p', text: 'DRAFFT (461 adults aged 18 and over) found no clinically relevant difference in PRWE at 12 months between K-wires and volar locking plates, with K-wires cheaper and quicker. This underpins the AAOS "no technique is superior" finding.' }
      ],
      refs: ['aaos-drf-2020', 'boast-drf-2017', 'drafft-2014', 'apley10-wrist']
    },
    {
      kind: 'postop',
      quick: [
        { t: 'list', items: [
          'Elevate; finger, elbow and shoulder movement from day 1.',
          'Plate: early wrist motion in a removable splint as comfort allows.',
          'K-wires: cast for about 4–6 weeks, then remove wires and mobilise.',
          'Cast: neutral wrist with 3-point mould; consider removal and mobilisation at 4 weeks.'
        ] },
        { t: 'rec', org: 'AAOS/ASSH', strength: 'Consensus', ref: 'aaos-drf-2020', text: 'Use opioid-sparing, multimodal analgesia.' },
        { t: 'rec', org: 'BOAST', strength: 'Standard', ref: 'boast-drf-2017', text: 'Hold casts in neutral flexion with a 3-point mould, not forced palmar flexion; consider cast removal and mobilisation at 4 weeks.' }
      ],
      refs: ['aaos-drf-2020', 'boast-drf-2017']
    },
    {
      kind: 'rehab',
      quick: [
        { t: 'rec', org: 'AAOS/ASSH', strength: 'Limited', ref: 'aaos-drf-2020', text: 'A home exercise programme gives outcomes similar to supervised therapy; refer to a therapist for stiffness or slow progress.' },
        { t: 'list', items: [
          'Weeks 0–6: tendon gliding, finger and thumb ROM, forearm rotation as allowed.',
          'After union or plate stability: wrist ROM, then grip strengthening.',
          'Return to driving, work and sport depends on fixation and grip; explain expected recovery.'
        ] },
        { t: 'rec', org: 'BOAST', strength: 'Standard', ref: 'boast-drf-2017', text: 'Explain expected recovery (work, education, driving) and give a route to self-refer back if progress is slow.' }
      ],
      refs: ['aaos-drf-2020', 'boast-drf-2017']
    },
    {
      kind: 'complications',
      quick: [
        { t: 'table', head: ['Complication', 'Clue', 'Action'],
          rows: [
            ['Acute carpal tunnel syndrome', 'Progressive median nerve numbness', 'Urgent senior review, decompression'],
            ['EPL rupture', 'Cannot lift thumb off table, weeks after (often undisplaced) fracture', 'Tendon transfer (EIP to EPL)'],
            ['Malunion', 'Ulnar-sided pain, reduced rotation, deformity', 'Corrective osteotomy before arthritis sets in'],
            ['Complex regional pain syndrome', 'Pain out of proportion, swelling, stiffness, skin changes', 'Early recognition, hand therapy, pain team'],
            ['Loss of reduction', 'Slip on 1–2 week film', 'Decide on fixation within 72 h of decision'],
            ['Flexor tendon irritation / rupture (FPL)', 'Plate prominent beyond the watershed line', 'Plate removal if symptomatic']
          ] }
      ],
      detailed: [
        { t: 'p', text: 'Malunion matters most in younger, high-demand patients; older patients often function well despite radiographic deformity. Poor outcomes are associated with loss of radial length beyond about 3 mm and marked dorsal or palmar tilt.' }
      ],
      refs: ['apley10-wrist']
    },
    {
      kind: 'guidelines',
      quick: [
        { t: 'rec', org: 'BOAST', strength: 'Standard', ref: 'boast-drf-2017', text: 'Assess falls risk and bone health; refer to fracture liaison and/or falls services where appropriate.' },
        { t: 'rec', org: 'BOAST', strength: 'Standard', ref: 'boast-drf-2017', text: 'Fracture clinic review within 72 hours of presentation.' },
        { t: 'rec', org: 'CROSSFIRE trial', ref: 'crossfire-2021', text: 'In patients 60 and over with displaced fractures, plate fixation and closed reduction plus cast gave similar 12-month wrist function (PRWE).' },
        { t: 'rec', org: 'DRAFFT trial', ref: 'drafft-2014', text: 'K-wires and volar locking plates gave similar 12-month function in dorsally displaced fractures; K-wires were cheaper and quicker.' }
      ],
      refs: ['aaos-drf-2020', 'boast-drf-2017', 'crossfire-2021', 'drafft-2014']
    },
    { kind: 'references', quick: [] }
  ]
};
