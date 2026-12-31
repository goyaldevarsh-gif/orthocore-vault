import { KOVAL_CH, MCRAE_FIG, RG10_CH } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, p, pack, quickFig, sequence, table, warn } from './kit';

const C = (fig: string, page: string) => MCRAE_FIG(9, 'Humerus', fig, page);

export const traumaProxHumerus = pack({
  id: 'trauma-prox-humerus-guide', title: 'Proximal Humerus Fracture: Neer, Sling or Surgery', place: 'traumaHumerus', updated: '2026-12-24',
  summary: 'Neer parts, who needs a collar and cuff, who needs a plate or replacement, the deltopectoral and deltoid-split approaches, calcar screw, follow-up',
  aliases: ['proximal humerus fracture', 'shoulder fracture', 'Neer classification', 'surgical neck fracture', 'greater tuberosity fracture', 'collar and cuff', 'PHILOS plate', 'reverse shoulder arthroplasty fracture', 'hemiarthroplasty', 'deltopectoral approach', 'deltoid split', 'axillary nerve', 'calcar screw', 'four-part fracture', 'head split'],
  badges: ['Rockwood ch. 36', 'McRae ch. 9'],
  basis: 'McRae 4e ch. 9 (Humerus: proximal humeral fractures). Cross-checked against Rockwood and Green 10e ch. 36 and the Handbook of Fractures 6e (see the cross-check sections)',
  tagline: 'Most (about 90%) need only a sling. Count displaced parts: more than 1 cm or 45°.',
  stats: [
    ['5%', 'Of adult fractures', 'info', 'McRae ch. 9: usually stable fractures after low-energy falls in osteoporotic bone.'],
    ['90%', 'Can be treated without surgery', 'ok', 'McRae ch. 9.'],
    ['1 cm / 45°', 'A part is displaced if over 1 cm or 45°', 'op', 'McRae ch. 9: Neer definition.'],
    ['About 10%', 'Likely to benefit from reconstruction or replacement', 'warn', 'McRae ch. 9.']
  ],
  look: [
    ['Arm held to the chest; swelling and bruising may track to the elbow and hand later.', 'McRae ch. 9.'],
    ['Skin puckering: the deltoid or a fragment may be pressing on the skin.', 'McRae ch. 9.'],
    'Axillary nerve (regimental badge area) and radial pulse'
  ],
  act: [
    ['AP and modified axial (or Velpeau) views. CT or CTA if the fracture is complex or a vessel is in doubt.', 'McRae ch. 9.'],
    ['Do not manipulate a dislocation with a fracture of the surgical neck. Refer.', 'McRae ch. 9.'],
    ['Collar and cuff: the weight of the arm realigns the fragments. Pendular exercises from day 1.', 'McRae ch. 9, Fig. 9.7.']
  ],
  flags: [
    ['Absent pulse, expanding swelling, or a fracture-dislocation: vascular injury and urgent referral.', 'McRae ch. 9.'],
    ['Open fracture, or articular surface displaced over 30°: surgery.', 'McRae ch. 9.']
  ],
  numbers: ['Part displaced: over 1 cm or 45°', 'Surgery: tuberosity over 1 cm, articular surface over 30°', 'Union about 8 weeks; X-ray at 1, 6 and 12 weeks'],
  key: [
    ['Operative results rarely give a normal shoulder: stiffness, weakness and pain are common. The indications for surgery remain contentious.', 'McRae ch. 9.'],
    ['A tuberosity displaced over 1 cm, or an off-ended surgical neck fracture, may not heal in a good position.', 'McRae ch. 9.'],
    ['Plate low: a plate proud of the greater tuberosity impinges under the acromion.', 'McRae ch. 9, internal fixation.']
  ],
  glance: [
    sequence('Decide in order', 'Open, fracture-dislocation or vascular injury?', 'Count displaced parts (over 1 cm or 45°)', 'Head angulation over 30° or tuberosity over 1 cm?', 'Young, active: plate or nail', 'Old, poor bone: replacement or sling'),
    dodont(['Check axillary nerve and pulse first', 'Start pendular exercises early', 'Warn about bruising down to the hand'], ['Manipulate a dislocation with a surgical neck fracture', 'Leave the arm immobile for weeks', 'Put a plate above the greater tuberosity']),
    cards('Follow-up', ['Wk 1', 'Nerves, wound, skin; AP + axial', 'Pendular exercises', 'info'], ['Wk 6', 'Cuff check; AP + axial', 'Active exercises when tuberosities have united', 'info'], ['Wk 12', 'AP + axial', 'Discharge to physio if united', 'ok'])
  ],
  mistakes: [
    ['Treating all displaced fractures with surgery', 'Many conservatively treated fractures recover well and operated shoulders are often stiff.', 'Count displaced parts and consider patient factors (McRae ch. 9).'],
    ['Missing an axillary nerve or vascular injury', 'Deltoid palsy or a limb at risk is found late.', 'Test the regimental badge area and pulses before and after treatment (McRae ch. 9).'],
    ['Stopping movement for weeks in a sling', 'Stiffness and a frozen shoulder follow.', 'Pendular exercises from day 1; elbow, wrist and hand free (McRae ch. 9).']
  ],
  from: 'McRae 4e ch. 9.',
  refs: ['rg10-ch36', 'koval-hof6', 'mcrae4-c9'],
  verify: ['ATLS is not among our sources.', 'Rockwood and Green 10e ch. 36 was read for the key facts in the Rockwood section; where it differs from McRae both numbers are shown. Not every sentence of the chapter was compared.'],
  parts: [
    { id: 'anatomy', title: 'Anatomy and blood supply', refs: ['mcrae4-c9'], blocks: [
      fig('tr-ph-osteo', 'Osteology of the proximal humerus: head, anatomical neck, greater and lesser tuberosities, bicipital groove, surgical neck, deltoid tuberosity. The four parts: 1 head, 2 greater tuberosity, 3 lesser tuberosity, 4 shaft.', C('9.1', '160')),
      fig('tr-ph-vascular', 'Blood supply to the humeral head: arcuate artery, anterior and posterior circumflex humeral arteries, and rotator cuff insertions.', C('9.4', '161')),
      facts(
        ['The arcuate artery (from the anterior circumflex artery) was thought most important; the posterior circumflex artery may be predominant.', 'McRae ch. 9.'],
        ['The axillary nerve passes at the surgical neck. The brachial plexus and axillary artery lie medial to the coracoid and conjoint tendon.', 'McRae ch. 9.']
      )
    ] },
    { id: 'classify', title: 'Neer classification and first care', refs: ['mcrae4-c9'], blocks: [
      quickFig('tr-ph-neer', 'Neer classification of proximal humeral fractures: minimally displaced, two-part, three-part and four-part; fracture-dislocations, head splitting and valgus impacted.', C('9.6', '164')),
      facts(
        ['A part is displaced only if it is separated more than 1 cm or angulated more than 45°. A fracture can be broken but not displaced.', 'McRae ch. 9.'],
        ['One-part fractures: not classified as displaced, even if several lines show.', 'McRae ch. 9.'],
        ['Valgus impacted and head-splitting patterns are listed in the same figure.', 'McRae ch. 9.']
      ),
      link('/classifications/neer', 'Neer classification: live tool'),
      fig('tr-ph-collar', 'Closed reduction with collar and cuff: A, the initial alignment. B, realignment from the weight of the arm when the wrist is supported.', C('9.7', '165')),
      p('Formal closed reduction is not needed. Fractures of the surgical neck tend to realign by themselves under the weight of the arm. Take the wrist out of the cuff several times a day for pendular exercises; sleeping in a chair for the first two weeks may be most comfortable (McRae ch. 9).')
    ] },
    { id: 'decide', title: 'Who needs surgery?', refs: ['mcrae4-c9'], blocks: [
      table('Operative or not', ['Group', 'Features'], [
        ['Absolute surgery', 'Open fracture; fracture-dislocation; vascular injury'],
        ['Relative surgery (about 10%)', 'Two- or three-part fracture with a tuberosity displaced over 1 cm; off-ended two-part surgical neck; articular surface displaced over 30°; head-splitting (may need replacement)'],
        ['Non-operative (about 90%)', 'One-part; impacted surgical neck without severe angulation; two-, three- and four-part with under 30° articular angulation and good cortical contact; any pattern where age or function favours a sling']
      ], 'Courtesy: McRae 4e ch. 9, Proximal humeral fractures.'),
      warn('Only a minority of fractures benefit from reconstruction. Operatively treated, anatomically reduced fractures often still have stiffness, weakness and discomfort (McRae ch. 9).'),
      table('Which fixation or replacement, by pattern and age', ['Pattern', 'Younger, good bone', 'Older, poor bone'], [
        ['Displaced surgical neck, two-part', 'Plate or nail; pins or cannulated screws only with very good bone', 'Locking plate; replacement only in extreme osteopenia'],
        ['Greater tuberosity displaced over 5 to 10 mm (5 mm if upward)', 'Fix, with or without cuff repair', 'Same if fit; otherwise it may heal badly and impinge'],
        ['Three-part', 'Plate and screws; save the blood supply', 'Locking plate, but be ready to replace (reverse arthroplasty is used more now)'],
        ['Four-part', 'Locking plate if the head sits in the glenoid with soft tissue attached', 'Reverse shoulder arthroplasty; hemiarthroplasty has fallen out of favour'],
        ['Four-part valgus-impacted', 'Plate: lower rate of necrosis, excellent results', 'Plate'],
        ['Anatomic neck, fracture-dislocation with a long-standing dislocation', 'Fix if possible', 'Replacement (high necrosis risk)']
      ], 'Courtesy: Egol et al., Handbook of Fractures 6e, ch. 15 (Proximal humerus), Treatment by pattern. McRae ch. 9 agrees: locking plates for reducible fractures, replacement when fixation is not possible.'),
      ifthen('Which operation?', [
        ['Reducible fracture, reasonable bone', 'Percutaneous wires or screws, locking plate, or nail', 'McRae ch. 9: locking plates give a powerful hold in osteoporotic bone.'],
        ['Articular comminution or poor bone, older patient', 'Hemiarthroplasty or reverse total shoulder arthroplasty', 'McRae ch. 9: not amenable to fixation.']
      ]),
      fig('tr-ph-orif', 'Open reduction and plate fixation: A, displaced four-part fracture. B, anatomical reduction and internal fixation.', C('9.8', '167')),
      fig('tr-ph-arthro', 'Shoulder arthroplasty for trauma: A, displaced four-part fracture with poor bone stock. B, hemiarthroplasty. C, reverse geometry total shoulder arthroplasty.', C('9.9', '167'))
    ] },
    { id: 'plating', title: 'Plating: approaches and tips', refs: ['mcrae4-c9'], blocks: [
      table('Two approaches', ['', 'Deltopectoral', 'Deltoid split'], [
        ['Plane', 'Internervous: deltoid (axillary) and pectoralis major (pectoral nerves)', 'No internervous plane'],
        ['Good for', 'Extensile; front of the head', 'Greater tuberosity and fracture'],
        ['Danger', 'Conjoint tendon marks the safe edge: plexus and axillary artery lie medial; musculocutaneous nerve enters it 5 cm below the coracoid tip', 'Axillary nerve 5 to 6 cm below the acromion: find and protect it'],
        ['Incision', '15 cm from the coracoid to the deltoid tuberosity', 'Sabre incision over the acromion; split the raphe 5 cm']
      ], 'Courtesy: McRae 4e ch. 9, surgical techniques.'),
      fig('tr-ph-deltsplit', 'Deltoid split approach: A, the raphe and axillary nerve. B, greater and lesser tuberosity exposed.', C('9.17', '172')),
      fig('tr-ph-calcar', 'Internal fixation of a proximal humerus fracture: head/neck angle 135°; the inferior (calcar) screw lies in the inferior third of the head; the plate sits 5 to 8 mm below the top of the greater tuberosity.', C('9.15', '170')),
      facts(
        ['Reduce a valgus impacted fracture by opening the tuberosities like doors on transosseous sutures, elevate the head, and fill any defect with graft.', 'McRae ch. 9.'],
        ['Varus fracture: a joystick wire in the head through the greater tuberosity; lever distally and abduct the arm. A correct reduction restores the gothic arch.', 'McRae ch. 9.'],
        ['The inferior screws support the calcar. Plate placement too high impinges under the acromion.', 'McRae ch. 9.']
      ),
      p('After operation, only pendular exercises for 2 to 4 weeks; full active movement at the elbow, wrist and fingers; no lifting until union (McRae ch. 9).')
    ] },
    { id: 'after', title: 'Follow-up and complications', refs: ['mcrae4-c9'], blocks: [
      table('Follow-up, non-operative', ['Week', 'Examine', 'X-ray'], [
        ['1', 'Nerves, wound, skin puckering; start pendular exercises', 'AP + modified axial'],
        ['6', 'Rotator cuff; start active exercises when tuberosities have united', 'AP + modified axial'],
        ['12', 'If united, discharge to physiotherapy', 'AP + modified axial']
      ], 'Courtesy: McRae 4e ch. 9, outpatient management. Average time to union 8 weeks; review every 4 weeks if delayed.'),
      table('Complications', ['Complication', 'Note'], [
        ['Neurovascular', 'Brachial plexus, axillary artery and branches at risk'],
        ['Loss of reduction', 'Osteoporotic bone collapses; screws can sit proud in the joint'],
        ['Axillary nerve injury', 'Regimental badge numbness, weak elevation; risk with deltoid split'],
        ['Wire or drill too deep', 'Lung apex (pneumothorax), axillary vessels, plexus'],
        ['Non-union', 'Two-part surgical neck with soft tissue interposition'],
        ['Malunion', 'Displaced greater tuberosity blocks the cuff and causes impingement'],
        ['Avascular necrosis', 'Often an asymptomatic X-ray finding; arthroplasty if the head collapses'],
        ['Stiff shoulder', 'Common; early movement; stretching or distension arthrogram if it persists']
      ], 'Courtesy: McRae 4e ch. 9, Complications.')
    ] },
    { id: 'rg-steps', title: 'The operation, step by step (Rockwood)', refs: ['rg10-ch36'], blocks: [
      p('Locking Plating. Key surgical steps from Rockwood and Green 10e, ch. 36.'),
      how([ 'Tuberosity identification and control with traction sutures' ],[ 'Head to shaft reduction and provisional wire fixation ± bone grafting' ],[ 'Tuberosity reduction and suture fixation' ],[ 'Provisional plate positioning' ],[ 'Plate fixation into the diaphysis' ],[ 'Plate fixation into the humeral head' ],[ 'Suture fixation of the tuberosities to the plate' ],[ 'Selective cement augmentation' ]),
      p('Intramedullary Nailing. Key surgical steps from Rockwood and Green 10e, ch. 36.'),
      how([ 'Confirm adequate fluoroscopic visualization of fracture and humeral shaft' ],[ 'Expose subdeltoid space through deltoid split' ],[ 'Identify biceps tendon and further understand fracture pattern' ],[ 'Reduce fracture using a combination of: Arm manipulation' ],[ 'Traction sutures in rotator cuff,' ],[ 'Steinmann or Schantz pins or Kirschner wires' ],[ 'Elevator introduced percutaneously if needed' ],[ 'Confirm reduction fluoroscopically in two views' ],[ 'Prepare nail as required per implant-specific technique (sizing, width, entry point, intramedullary canal preparation)' ],[ 'Introduce nail and verify position under fluoroscopy' ],[ 'Proximal fixation' ],[ 'Distal fixation' ],[ 'Incorporate tuberosity sutures into construct' ],[ 'Confirm adequate screw length with live fluoroscopy' ]),
      p('Closed Reduction and Percutaneous Fixation. Key surgical steps from Rockwood and Green 10e, ch. 36.'),
      how([ 'Obtain AP external rotation and axillary fluoroscopic views of unaffected shoulder for intraoperative referencing' ],[ 'Confirm adequate visualization of the fracture in AP, axillary, and Neer views prior to draping' ],[ 'Perform reduction maneuvers before draping, confirming adequate positioning. Care must be taken when draping the field because the fracture can be displaced.' ],[ 'After draping, identify and draw major landmarks on skin, including expected location of the axillary nerve' ],[ 'Perform close reduction of surgical neck fracture component' ],[ 'Establish anterior reduction portal if required' ],[ 'Create distal entry portals for retrograde pins and dissect bluntly onto bone' ],[ 'Fix surgical neck fracture with two lateral pins and one anterior if required' ],[ 'Fluoroscopically confirm adequate reduction and fixation' ],[ 'Reduce tuberosities and fix with pins' ],[ 'Confirm reduction and fixation' ],[ 'Replace pins for cannulated screws if planned' ],[ 'Cut pins short to leave subcutaneously' ],[ 'Close reduction portal' ],[ 'Immobilize in sling' ]),
      p('Reverse Shoulder Arthroplasty for Fracture. Key surgical steps from Rockwood and Green 10e, ch. 36.'),
      how([ 'Tendon of the long head of the biceps used to identify the main fracture plane between the head and the tuberosities lateral to the bicipital grove; biceps tenotomy (and tenodesis)' ],[ 'Mobilization and control of the lesser tuberosity with sutures around the tuberosity and through the subscapularis' ],[ 'Remove the fractured humeral head and save it for bone grafting' ],[ 'Mobilization and control of the greater tuberosity and pass four sutures around the tuberosity and through the posterior rotator cuff for later tuberosity reconstruction' ],[ 'Glenoid baseplate and glenosphere implantation' ],[ 'Humeral trialing to select version and height' ],[ 'Placement of a cement restrictor just distal to the tip of the humeral component' ],[ 'Placement of sutures through the shaft for vertical tuberosity fixation' ],[ 'Placement of two of the posterior cuff/tuberosity sutures through holes in the humeral component' ],[ 'Passage of the other two posterior cuff/tuberosity sutures around the lesser tuberosity and through the subscapularis' ],[ 'Retrograde filling of the canal with poly(methyl methacrylate), packing the top 1–1.5 cm of the canal with autograft chips' ],[ 'Insertion of the humeral component at the planned height and version' ],[ 'Joint relocation once poly(methyl methacrylate) is hard' ],[ 'Autograft bone chips packed under the tuberosities' ],[ 'Horizontal sutures around the greater tuberosity stem are tied' ],[ 'Posterior vertical suture is passed and tied' ],[ 'Horizontal sutures around both tuberosities are tied' ],[ 'Anterior vertical suture is passed and tied' ],[ 'Long head of the biceps tendon is sutured to the conjoined tendon' ]),
      p('Hemiarthroplasty (Humeral Head Replacement) for Fracture. Key surgical steps from Rockwood and Green 10e, ch. 36.'),
      how([ 'Tendon of the long head of the biceps used to identify the main fracture plane between the head and the tuberosities lateral to the bicipital grove; biceps tenotomy (and tenodesis)' ],[ 'Mobilization and control of the lesser tuberosity with sutures around the tuberosity and through the subscapularis' ],[ 'Remove the fractured humeral head and save it for bone grafting' ],[ 'Mobilization and control of the greater tuberosity and pass four sutures around the tuberosity and through the posterior rotator cuff for later tuberosity reconstruction' ],[ 'Humeral trialing to select version and height' ],[ 'Placement of a cement restrictor just distal to the tip of the humeral component' ],[ 'Placement of sutures through the shaft for vertical tuberosity fixation' ],[ 'Placement of two of the posterior cuff/tuberosity sutures through holes in the humeral component' ],[ 'Passage of the other two posterior cuff/tuberosity sutures around the lesser tuberosity and through the subscapularis' ],[ 'Retrograde filling of the canal with poly(methyl methacrylate), packing the top 1–1.5 cm of the canal with autograft chips' ],[ 'Insertion of the humeral component at the planned height and version' ],[ 'Joint relocation once poly(methyl methacrylate) is hard' ],[ 'Autograft bone chips packed under the tuberosities' ],[ 'Horizontal sutures around the greater tuberosity stem are tied' ],[ 'Posterior vertical suture is passed and tied' ],[ 'Horizontal sutures around both tuberosities are tied' ],[ 'Anterior vertical suture is passed and tied' ],[ 'Long head of the biceps tendon is sutured to the conjoined tendon' ])
    ] },
    { id: 'rockwood', title: 'Cross-check: Rockwood and Green 10e', refs: ['rg10-ch36', 'koval-hof6'], blocks: [
      table('Rockwood and Green against this page', ['Point', 'Rockwood and Green 10e', 'This page (McRae)'], [
        ['Neer 1 cm and 45°', 'Keeps the Neer four-segment system. The 1 cm and 45° limits were set arbitrarily and are NOT meant to dictate treatment; reliability between surgeons is poor and CT improves it', 'Neer, 1 cm or 45°. Same, but they define a "part", not an operation'],
        ['Non-operative is right for', 'Surgical neck fracture with contact and no gross instability; tuberosity displacement under 1 cm and overlap with the head under 20%; varus under 45°; valgus with the head not pointing up or out; frail elderly (Charlson over 5)', 'About 90% non-operative; under 30° articular angulation with good contact. Similar'],
        ['Operate (fit, active patient)', 'Fracture-dislocation, head-split, head depression over 20% of the surface, dislocated neck (no contact), open, vascular injury, floating shoulder; tuberosity displacement over 1 cm', 'Open, articular surface displaced over 30°, tuberosity over 1 cm. Similar; Rockwood adds head depression over 20% and head-split'],
        ['Greater tuberosity', 'Over 1 cm impinges and weakens. Authors do not consider surgery unless the tuberosity sits 10 to 15 mm above the head level; one series used under 5 mm for nonoperative', 'Over 1 cm. Handbook uses 5 to 10 mm (5 mm if displaced up)'],
        ['Does surgery beat a sling?', 'PROFHER (250 patients, displaced surgical neck fractures): no clinically relevant difference at 2 and 5 years. The trial excluded fracture-dislocations, isolated tuberosity fractures and fractures the surgeon wanted to operate. Cochrane review: surgery gives no better outcome at 1 and 2 years', 'Most can be treated without surgery. Same'],
        ['Plate position', 'Plate flat on the lateral humerus, top at least 5 mm below the greater tuberosity; low locking screws support the calcar', '5 to 8 mm below the tip; calcar screw. Same'],
        ['Nail', 'Indicated mainly for displaced surgical neck fractures without tuberosity involvement; seat the nail 5 to 10 mm below the articular surface and use head screws 5 mm shorter than measured', 'Not on this page'],
        ['Elderly displaced', 'Hemiarthroplasty limited by tuberosity failure in the elderly; reverse shoulder replacement increasingly used', 'Hemiarthroplasty or reverse. Rockwood leans to reverse']
      ], RG10_CH(36, 'Proximal Humeral Fractures', 'Antonio M. Foruria, Natalia Martinez-Catalan, and Joaquin Sanchez-Sotelo')),
      warn('Not compared: Rockwood tabulates the Hertel and Mayo FJD systems as well; this page uses Neer only.')
    ] },
    { id: 'koval', title: 'Cross-check: Handbook of Fractures 6e', refs: ['koval-hof6', 'mcrae4-c9'], blocks: [
      table('Handbook of Fractures against McRae', ['Point', 'Handbook of Fractures', 'McRae'], [
        ['Share of fractures', '4% to 5% of all fractures; 85% nondisplaced; 2:1 female', '5% of adult fractures; most stable'],
        ['Neer part', 'Displaced if over 1 cm or 45°', 'Same'],
        ['Greater tuberosity', 'Operate if displaced over 5 to 10 mm (5 mm superior translation) or it may impinge or not unite', 'Tuberosity displaced over 1 cm is a relative indication'],
        ['Early movement', 'Pendulum and passive motion at 7 to 10 days; active at 6 weeks; resistive 6 to 12 weeks', 'Pendular from day 1; active at about 6 weeks when united'],
        ['Elderly displaced', 'Reverse shoulder replacement preferred; hemiarthroplasty has fallen out of favour in the elderly', 'Hemiarthroplasty or reverse replacement both named'],
        ['Four-part', 'Osteonecrosis 4% to 35%; valgus-impacted does well with ORIF', 'Segmental necrosis; head collapse may need arthroplasty'],
        ['Complications', 'Vascular injury 5% to 6% (axillary artery); plexus 6%; explore a complete axillary nerve injury not improving in 2 to 3 months', 'Axillary and musculocutaneous nerve risks listed; no figures given'],
        ['MRI', 'Not usually needed; only for cuff integrity', 'CT or CTA for complex fractures or vascular doubt']
      ], KOVAL_CH(15, 'Proximal Humerus Fractures'))
    ] }
  ]
});

export const traumaHumeralShaft = pack({
  id: 'trauma-humeral-shaft-guide', title: 'Humeral Shaft Fracture: Brace First, Check the Radial Nerve', place: 'traumaHumerus', updated: '2026-12-24',
  summary: 'Radial nerve and Holstein-Lewis, U-slab, hanging cast, Sarmiento brace, when to plate or nail, posterior and anterolateral approaches, follow-up',
  aliases: ['humeral shaft fracture', 'humerus shaft', 'Holstein-Lewis', 'radial nerve palsy', 'functional brace', 'Sarmiento brace', 'hanging cast', 'U-slab', 'humerus plating', 'humerus nail', 'spiral groove', 'wrist drop', 'long head of biceps rupture', 'Popeye sign'],
  badges: ['Rockwood ch. 37', 'McRae ch. 9'],
  basis: 'McRae 4e ch. 9 (Humerus: humeral shaft fractures). Cross-checked against Rockwood and Green 10e ch. 37 and the Handbook of Fractures 6e (see the cross-check sections)',
  tagline: 'Most heal in a brace in about 9 weeks. Test the radial nerve before anything else.',
  stats: [
    ['10%', 'Radial nerve injured overall', 'warn', 'McRae ch. 9.'],
    ['25%', 'Radial nerve injured in Holstein-Lewis (distal third)', 'warn', 'McRae ch. 9: the nerve crosses the lateral intermuscular septum and cannot yield.'],
    ['15° to 20° / 2 to 3 cm', 'Acceptable angulation / shortening: Rockwood 15° to 20° and 2 to 3 cm; McRae allows 30° and 3 cm', 'ok', 'Rockwood ch. 37; McRae ch. 9.'],
    ['9 weeks', 'Average union', 'info', 'McRae ch. 9.']
  ],
  look: [
    ['Arm supported, deformed, swollen and shortened; bruising may be absent at first.', 'McRae ch. 9.'],
    ['Exclude an open fracture. Check the shoulder and elbow.', 'McRae ch. 9.'],
    'Wrist and finger extension and the first web space (radial nerve)'
  ],
  act: [
    ['AP and lateral including the shoulder and elbow.', 'McRae ch. 9.'],
    ['U-slab for comfort, or a functional brace from the start. Repeat nerve and vascular check and X-ray after.', 'McRae ch. 9.'],
    ['Clinic within a week.', 'McRae ch. 9.']
  ],
  flags: [
    ['Open fracture, multiple trauma, dysvascular limb or expanding haematoma: surgery.', 'McRae ch. 9.'],
    ['Radial nerve palsy that develops later or after surgery: usually explore.', 'McRae ch. 9.']
  ],
  numbers: ['Acceptable: Rockwood 15° to 20° angulation and 2 to 3 cm shortening (McRae: 30° and 3 cm)', 'Brace at 2 weeks; X-ray at 2, 8 and 12 weeks', 'Radial palsy at presentation: not an indication to explore; most recover in 3 to 4 months'],
  key: [
    ['The humerus is well covered by muscle, not weight-bearing and mostly twisted, so management differs from the femur and tibia.', 'McRae ch. 9.'],
    ['A radial palsy present at the start is not an indication for exploration. Most are lesions in continuity.', 'McRae ch. 9.'],
    ['Malunion is usually functionally irrelevant because the shoulder compensates.', 'McRae ch. 9.']
  ],
  glance: [
    sequence('First hour', 'Open? Skin and wounds', 'Radial nerve: wrist and finger extension', 'Pulse and swelling', 'U-slab or brace', 'Repeat nerve check and X-ray'),
    dodont(['Record the radial nerve before and after splinting', 'Allow elbow, wrist and hand movement', 'Review within a week'], ['Explore a radial palsy found at presentation', 'Rely on a hanging cast without compliance', 'Plate for a small angulation'])
  ],
  mistakes: [
    ['Not testing the radial nerve before the slab', 'A new palsy after splinting is blamed on the treatment.', 'Test and document first (McRae ch. 9).'],
    ['Exploring an early radial palsy', 'Most are neurapraxia or axonotmesis and recover.', 'Observe; explore only if it evolves or appears after surgery (McRae ch. 9).'],
    ['Posterior approach without finding the radial nerve', 'It runs with the profunda artery in the spiral groove.', 'Identify and protect it before splitting the medial head (McRae ch. 9).']
  ],
  from: 'McRae 4e ch. 9.',
  refs: ['rg10-ch37', 'koval-hof6', 'mcrae4-c9'],
  verify: ['ATLS is not among our sources.', 'McRae 4e ch. 9 and Handbook of Fractures 6e ch. 16 were used; differences are in the last section.', 'Rockwood and Green 10e ch. 37 was read for the key facts in the Rockwood section; where it differs from McRae both numbers are shown. Not every sentence of the chapter was compared.'],
  parts: [
    { id: 'first', title: 'Emergency department and immobilisation', refs: ['mcrae4-c9'], blocks: [
      fig('tr-hs-anat', 'Neurovascular anatomy of the upper arm: the radial nerve winds round the shaft and pierces the lateral intermuscular septum (Handbook Fig. 16.1).', KOVAL_CH(16, 'Humeral Shaft Fractures')),
      fig('tr-hs-brace', 'Functional brace for a humeral shaft fracture, worn at least 8 weeks or until union on X-ray (Handbook Fig. 16.2).', KOVAL_CH(16, 'Humeral Shaft Fractures')),
      quickFig('tr-hs-immob', 'Humeral shaft immobilisation: A, U-slab. B, hanging cast. C, functional brace.', C('9.19', '175')),
      table('Three options', ['Option', 'Use'], [
        ['U-slab', 'Protects the fracture in the first days'],
        ['Hanging cast', 'Gravity traction for definitive care; now rarely used (awkward, needs compliance)'],
        ['Functional (Sarmiento) brace', 'Preferred for most fractures; may be fitted at presentation. Removable for washing and adjustable as swelling falls']
      ], 'Courtesy: McRae 4e ch. 9, Immobilization and reassessment.'),
      facts(
        ['Proximal to the deltoid insertion, the proximal fragment is adducted (pectoralis major, latissimus dorsi) and the distal fragment lateralised and shortened.', 'McRae ch. 9.'],
        ['Distal to the deltoid insertion, the proximal fragment is abducted by the deltoid and the distal fragment medialised and shortened.', 'McRae ch. 9.'],
        ['Refer: open fracture or neurovascular compromise.', 'McRae ch. 9, inpatient referral.']
      )
    ] },
    { id: 'surgery', title: 'When to operate and how', refs: ['mcrae4-c9'], blocks: [
      fig('tr-hs-plate', 'Plate and screw fixation of a distal third humeral shaft fracture (Handbook Fig. 16.3).', KOVAL_CH(16, 'Humeral Shaft Fractures')),
      fig('tr-hs-nail', 'Intramedullary nail fixation of a humeral shaft fracture; mind the axillary nerve at proximal locking screws (Handbook Fig. 16.4).', KOVAL_CH(16, 'Humeral Shaft Fractures')),
      facts(
        ['Surgery for: open fracture, multiple trauma, dysvascular limb or expanding haematoma, severe displacement, segmental or intra-articular fracture. About 10% in total.', 'McRae ch. 9.']
      ),
      table('Which operation, and when', ['Situation', 'Choice', 'Source'], [
        ['Most displaced shaft fractures needing surgery', 'Plate and screws: best functional results, no damage to the rotator cuff or elbow', 'McRae; Handbook'],
        ['Considerable comminution', 'Bridge plate (spans the injury, little dissection); locked plate in osteopenic bone', 'Handbook'],
        ['Segmental fracture where plating needs wide dissection', 'Intramedullary nail', 'Handbook; McRae'],
        ['Very osteopenic bone, or pathological fracture', 'Intramedullary nail', 'Handbook; McRae'],
        ['Fracture reaches the shoulder: proximal third', 'Anterolateral approach (extends to the shoulder); beach chair', 'Handbook'],
        ['Fracture reaches the elbow: distal third', 'Posterior approach (cannot extend to the shoulder); lateral or prone', 'Handbook; McRae']
      ], 'Courtesy: McRae 4e ch. 9; Egol et al., Handbook of Fractures 6e, ch. 16 (Humeral shaft). Choice of plate or nail in general is not settled in either book; both show plate as the common choice.'),
      table('Three operations', ['Operation', 'Notes'], [
        ['Plate and screws', 'Most common. Direct reduction and compression; does not disturb shoulder or elbow. Aim for 6 to 8 cortices above and below'],
        ['Antegrade nail', 'Segmental or pathological fractures. Shoulder pain from cuff irritation is the main complication. Proximal screws near the axillary nerve, distal near the median nerve and brachial artery'],
        ['Retrograde nail', 'Entry at the olecranon fossa. Risk of fracture propagation and elbow pain']
      ], 'Courtesy: McRae 4e ch. 9, Surgical techniques.'),
      fig('tr-hs-post', 'Posterior approach for plating: A, the radial nerve and profunda brachii artery between the long and lateral heads of triceps. B, the nerve mobilised so the medial head can be split.', C('9.23', '178')),
      fig('tr-hs-antlat', 'Anterolateral approach: A, the radial nerve between brachialis and brachioradialis. B, the humerus exposed with the brachialis split.', C('9.24', '179')),
      facts(
        ['Posterior approach: lateral decubitus; excellent for the distal humerus; no proximal extension. Protect the radial nerve in the spiral groove.', 'McRae ch. 9.'],
        ['Anterolateral approach: extends the deltopectoral approach. Brachialis is split between its lateral third (radial nerve) and medial two-thirds. Protect the lateral cutaneous nerve of the forearm.', 'McRae ch. 9.'],
        ['After surgery: early free shoulder and elbow movement, hand use for feeding, no lifting until union.', 'McRae ch. 9.']
      )
    ] },
    { id: 'after', title: 'Follow-up, complications, biceps rupture', refs: ['mcrae4-c9'], blocks: [
      table('Follow-up', ['Week', 'Non-operative', 'Operative'], [
        ['1 to 2', 'Neurovascular check; remove U-slab; brace; pendular shoulder, full elbow', 'Neurovascular check; wound; no limit to active movement, restrict weight'],
        ['8', 'X-ray; start physiotherapy', ''],
        ['10 to 12', 'X-ray; if united, discharge', 'X-ray at 10 weeks; if united, discharge']
      ], 'Courtesy: McRae 4e ch. 9, outpatient management. Average union 9 weeks; review every 4 weeks if delayed.'),
      table('Complications', ['Complication', 'Note'], [
        ['Radial nerve', 'Palsy at presentation: observe, most recover in 3 to 4 months. Evolving or after surgery: usually explore'],
        ['Vascular', 'Rare; rich collateral flow. Pulsatile expanding haematoma is the sign'],
        ['Non-union', 'Up to 10%; may need plating'],
        ['Malunion', 'Usually functionally irrelevant']
      ], 'Courtesy: McRae 4e ch. 9, Complications.'),
      p('Long head of biceps rupture: attritional in the elderly (often relieves pain) or traumatic in weight-lifters. The Popeye sign is a bulging muscle belly in the mid-arm. Check the distal biceps insertion and test for a subscapularis tear (belly press). Collar and cuff for comfort (McRae ch. 9).')
    ] },
    { id: 'rg-steps', title: 'The operation, step by step (Rockwood)', refs: ['rg10-ch37'], blocks: [
      p('ORIF of Diaphyseal Humeral Fractures. Key surgical steps from Rockwood and Green 10e, ch. 37.'),
      how([ 'Expose the humeral fracture through the selected approach' ],[ 'Identify and protect neurovascular structures that are nearby or crossing the surgical field' ],[ 'Avoid excessive soft tissue or periosteal stripping' ],[ 'Reduce the fracture manually by gentle traction' ],[ 'Reduce the fracture and provisionally stabilize with reduction forceps, interfragmentary compression screws or K-wires. A plate may be used as indirect reduction tool.' ],[ 'Avoid iatrogenic damage to the nerves and vessels with the reduction forceps' ],[ 'Traditional implant of choice is the 4.5-mm narrow dynamic compression plate (DCP) or the 4.5-mm low-contact plate. Orthogonal dual-plating using 3.5-mm or mini-locking plates are less bulky and offer better rotation stiffness. Periarticular 3.5-mm locking plates may be chosen if the fracture is adjacent to a joint.' ],[ 'Secure the plate provisionally with one or two screws in each main fragment, check reduction and alignment, then proceed to insert the remainder of the screws' ],[ 'Avoid screws in areas of comminution' ],[ 'Number and types of screws vary according to fracture pattern and bone quality. Eight cortices proximal and distal to the fracture is the classic method. Biomechanical studies support the addition of 1 or 2 locking screws on each side of the fracture in osteopenic bone or high comminution.' ],[ 'Confirm fracture reduction and plate/screw length with image intensifier prior to wound closure' ]),
      p('Minimally Invasive Plate Osteosynthesis of Diaphyseal Humeral Fracture. Key surgical steps from Rockwood and Green 10e, ch. 37.'),
      how([ 'Expose the “windows” of the approach (anterolateral or posterior)' ],[ 'Identify and protect neurovascular structures that are nearby or crossing the surgical field (musculocutaneous nerve anteriorly, radial nerve laterally or posteriorly)' ],[ 'Reduce the fracture manually by traction' ],[ 'If necessary, apply external fixator or distractor across the fracture to maintain reduction' ],[ 'Create an extraperiosteal tunnel alongside the surface of the humerus' ],[ 'Use the tunneling instrument to align and position the plate on the humerus' ],[ 'Avoid iatrogenic damage to the nerves and vessels with the tunneling instrument or the plate' ],[ 'Implant of choice is the 4.5-mm narrow DCP or the 4.5-mm low-contact plate' ],[ 'Secure the plate provisionally with one screw in one main fragment, reduce fracture, and secure the plate with a screw to the other main fragment.' ],[ 'Check reduction and alignment, then proceed to insertion of the remainder of the screws' ],[ 'Check screw insertion and screw length with the image intensifier regularly' ],[ 'Avoid screws in areas of comminution' ],[ 'Confirm fracture reduction and plate/screw lengths with image intensifier prior to wound closure' ]),
      p('Antegrade IMN of Diaphyseal Humeral Fracture. Key surgical steps from Rockwood and Green 10e, ch. 37.'),
      how([ 'Determine entry point by manual palpation of the humeral head and orthogonal fluoroscopy' ],[ 'Expose the subacromial bursa and the rotator cuff 1-cm stab incision to the rotator cuff as medial as possible at the apex of the humeral head' ],[ 'Open the entry portal of the nail with a hand awl' ],[ 'Reduce the fracture under image intensifier control' ],[ 'Pass the guidewire through the fracture to the distal fragment' ],[ 'Ream the canal, if necessary' ],[ 'Start reaming when the reamer is within the humeral head' ],[ 'Avoid injury to the radial nerve with the reamer whenever the fracture is located at the middle/distal humeral diaphysis by stopping the reaming and manually pushing the reamer across the fracture when the reamer tip is crossing the fracture.' ],[ 'On withdrawal, stop reaming while the reamer tip is still within the humeral head' ],[ 'Meticulous washing out the reaming debris from underneath the rotator cuff at the end of the reaming procedure' ],[ 'Introduce the selected nail to its final position' ],[ 'Maintain fracture reduction during the insertion of the nail' ],[ 'Do not allow distraction at the fracture site' ],[ 'Do not allow protrusion of the nail from the humeral head' ],[ 'Lock the nail proximally with the use of a targeting device and distally according to the nail design' ],[ 'Long targeting devices for the distal locking screws are not reliable' ],[ 'Never leave a nail unlocked' ],[ 'Avoid neurologic injury with the use of proximal or distal locking screws' ],[ 'Always perform open rather than percutaneous distal locking' ]),
      p('Retrograde IMN of Diaphyseal Humeral Fracture. Key surgical steps from Rockwood and Green 10e, ch. 37.'),
      how([ 'Expose the posterior supracondylar humeral cortex' ],[ 'Open a 1 × 2 cm entry portal by connecting multiple drill holes with an osteotome' ],[ 'Reduce the fracture under image intensifier control (usually with manual traction)' ],[ 'Pass the guidewire through the fracture to the proximal fragment' ],[ 'Ream the distal humeral canal to reduce the risk of iatrogenic fracture during the insertion of the nail' ],[ 'Take care not to create a fracture at the supracondylar area with the reamers. Hand reaming is preferred' ],[ 'Avoid injuring the radial nerve with the reamer whenever the fracture is located at the middle/distal humeral diaphysis' ],[ 'Introduce the selected nail to its final position' ],[ 'Take care not to create a fracture at the supracondylar area' ],[ 'Maintain fracture reduction during the insertion of the nail' ],[ 'Do not allow distraction at the fracture site' ],[ 'Lock the nail distally with the use of a targeting device and proximally in a freehand fashion' ],[ 'Long targeting devices are not reliable' ],[ 'Never leave a nail unlocked' ],[ 'Avoid neurologic injury from the use of locking screws. Percutaneous locking should be avoided' ])
    ] },
    { id: 'rockwood', title: 'Cross-check: Rockwood and Green 10e', refs: ['rg10-ch37', 'koval-hof6'], blocks: [
      table('Rockwood and Green against this page', ['Point', 'Rockwood and Green 10e', 'This page (McRae)'], [
        ['Radial nerve', 'Palsy in 10% to 12% of closed shaft fractures. Expectant treatment is preferred to early exploration; a primary palsy in a closed fracture is not on its own an indication for surgery. EMG at about 6 weeks if still present', '10% overall, most recover in 3 to 4 months. Same'],
        ['Acceptable alignment', 'Angulation 20° or less, malrotation 30° or less, shortening 3 cm or less, some bone contact; Rockwood says all these numbers are "highly debatable"', 'Up to 30° in any direction and 3 cm. Rockwood gives 20°, Handbook 10° anterior, 25° varus, 10° valgus'],
        ['Strong indication for brace', 'Acute, closed, isolated fracture in a cooperative, walking patient with acceptable alignment', 'Most heal in a brace. Same'],
        ['Contraindications to brace', 'Open fracture, significant vascular injury, pathological or ununited fracture; relative: multiple injuries, other injury to the same arm, nerve deficit that is increasing, bilateral fractures, need for early weight bearing', 'Surgery for open, multiple trauma, vascular, severe displacement, segmental, intra-articular. Similar'],
        ['Union', 'Overall union 94.5% with a brace; non-union 15.4% in AO type A (transverse) fractures; risk factors: proximal third, wide gap, no bridging callus at 6 weeks', 'About 90%, union about 9 weeks. Rockwood warns of higher non-union in transverse fractures'],
        ['Temporary splint', 'Velpeau, U-slab, hanging cast; replace the U-slab with a functional brace as soon as possible; sling meanwhile to stop elbow movement', 'U-slab, hanging cast, then brace at 2 weeks. Same']
      ], RG10_CH(37, 'Humeral Shaft Fractures', 'Dominique M. Rouleau, Claire Bastard, Rocio Branes, and Julien Chapleau')),
      warn('Not compared: Plate against nail choice: Rockwood chapter 37 discusses it at length; the numbers were not compared here.')
    ] },
    { id: 'koval', title: 'Cross-check: Handbook of Fractures 6e', refs: ['koval-hof6', 'mcrae4-c9'], blocks: [
      table('Handbook of Fractures against McRae', ['Point', 'Handbook of Fractures', 'McRae'], [
        ['Share and open rate', '3% to 5% of fractures; 2% to 10% open', 'Under 5% open'],
        ['Acceptable alignment', '10° anterior, 25° varus, 10° valgus, up to 3 cm bayonet apposition', 'Up to 30° in any direction and 3 cm shortening'],
        ['Non-operative share', 'Over 90%; brace at least 8 weeks or until union', 'About 90%; average union 9 weeks'],
        ['Initial splint', 'Coaptation splint or hanging cast, brace after 1 to 2 weeks; sling can cause varus', 'U-slab, hanging cast rarely, brace from presentation'],
        ['Surgery indications', 'Also floating elbow, bilateral, brachial plexus injury, segmental, pathological, intra-articular, obesity', 'Open, multiple trauma, vascular, severe displacement, segmental, intra-articular'],
        ['Radial nerve', 'Found 14 to 15 cm above the lateral epicondyle; palsy after manipulation is a controversial indication', 'Palsy at presentation: observe 3 to 4 months; evolving or after surgery: explore']
      ], KOVAL_CH(16, 'Humeral Shaft Fractures'))
    ] },
    { id: 'which', title: 'Which one, and when', blocks: [
      ifthen('Which one, and when', [
        ['Most closed shaft fractures', 'Functional (Sarmiento) brace', 'Preferred for most; may be fitted at presentation. U-slab for the first days. Hanging cast is now rarely used.'],
        ['Open fracture, multiple trauma, dysvascular limb, expanding haematoma, segmental or intra-articular fracture', 'Surgery', 'McRae ch. 9: about 10% of all.'],
        ['Most displaced fractures needing surgery', 'Plate and screws', 'Best functional results; the shoulder and elbow are not disturbed.'],
        ['Considerable comminution', 'Bridge plate; locked plate in osteopenic bone', 'Handbook.'],
        ['Segmental, very osteopenic or pathological', 'Intramedullary nail', 'Antegrade: cuff irritation. Retrograde: elbow pain, risk of propagation.'],
        ['Radial palsy present at the start', 'Observe', 'Most recover in 3 to 4 months. Explore if it evolves or appears after surgery.'],
        ['Plate against nail for ordinary fractures', 'Not settled by these pages', 'McRae and the Handbook favour the plate for most; they give no head-to-head numbers here.']
      ], 'McRae ch. 9; Handbook of Fractures 6e.')
    ] }
  ]
});
