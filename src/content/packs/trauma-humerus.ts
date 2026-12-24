import { MCRAE_FIG } from '../courtesy';
import { cards, dodont, facts, fig, ifthen, link, p, pack, quickFig, sequence, table, warn } from './kit';

const C = (fig: string, page: string) => MCRAE_FIG(9, 'Humerus', fig, page);

export const traumaProxHumerus = pack({
  id: 'trauma-prox-humerus-guide', title: 'Proximal Humerus Fracture: Neer, Sling or Surgery', place: 'traumaHumerus', updated: '2026-12-24',
  summary: 'Neer parts, who needs a collar and cuff, who needs a plate or replacement, the deltopectoral and deltoid-split approaches, calcar screw, follow-up',
  aliases: ['proximal humerus fracture', 'shoulder fracture', 'Neer classification', 'surgical neck fracture', 'greater tuberosity fracture', 'collar and cuff', 'PHILOS plate', 'reverse shoulder arthroplasty fracture', 'hemiarthroplasty', 'deltopectoral approach', 'deltoid split', 'axillary nerve', 'calcar screw', 'four-part fracture', 'head split'],
  badges: ['McRae ch. 9'],
  basis: 'McRae 4e ch. 9 (Humerus: proximal humeral fractures)',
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
  refs: ['mcrae4-c9'],
  verify: ['ATLS is not among our sources.', 'Only McRae 4e ch. 9 was used. Rockwood and AO chapters on the proximal humerus were not yet read for this page.'],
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
    ] }
  ]
});
